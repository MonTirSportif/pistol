/*
  TriggerPressure — programme de la carte Seeed Studio XIAO nRF52840 Sense
  MonTirSportif — https://pistol.montirsportif.com/triggerpressure-direct.html

  Ce que fait la carte :
    - lit 5 capteurs de pression FSR (index sur la détente + 4 doigts sur la crosse)
    - lit la centrale inertielle intégrée (accéléromètre + gyroscope LSM6DS3)
    - envoie les mesures brutes en Bluetooth Low Energy, 200 fois par seconde par défaut
    - donne le niveau de batterie (service Bluetooth standard « Battery »)
  La conversion en grammes (tare, étalonnage) et le calcul de l'angle du bras
  sont faits par la page web : on peut tout régler sans reprogrammer la carte.

  Câblage (pour chaque capteur) :
    une patte du FSR -> 3V3
    l'autre patte    -> entrée analogique (A0 à A4)
    une résistance de 10 kΩ entre l'entrée analogique et GND
      A0 = index (queue de détente)
      A1 = paume (sous le pouce)
      A2 = majeur
      A3 = annulaire
      A4 = auriculaire

  Installation (Arduino IDE) :
    1. Préférences > URL de gestionnaire de cartes :
       https://files.seeedstudio.com/arduino/package_seeeduino_boards_index.json
    2. Gestionnaire de cartes : installer « Seeed nRF52 Boards »
       (PAS la version « mbed-enabled »), puis choisir la carte
       « Seeed XIAO nRF52840 Sense ».
    3. Gestionnaire de bibliothèques : installer « Seeed Arduino LSM6DS3 ».
    4. Téléverser ce programme.

  Format d'une notification Bluetooth (petit-boutiste / little-endian) :
    octet 0      : nombre d'échantillons N dans le paquet
    octet 1      : numéro de paquet (0-255, pour repérer les pertes)
    puis N fois 26 octets :
      uint32  temps en microsecondes depuis le démarrage de la carte
      uint16  x5  valeurs brutes des FSR (0-4095, référence = alimentation)
      int16   x3  accélération X, Y, Z en milli-g
      int16   x3  rotation X, Y, Z en dixièmes de degré par seconde

  Commandes (écriture sur la caractéristique de contrôle) :
    0x00                 arrêter l'envoi
    0x01                 démarrer l'envoi
    0x02 Lo Hi           fréquence de mesure en Hz (uint16, de 25 à 400)
*/

#include <bluefruit.h>
#include <Wire.h>
#include "LSM6DS3.h"

// ---------- Réglages ----------
#define NB_CAPTEURS      5
#define FREQ_DEFAUT_HZ   200
#define TAILLE_ECH       26
const uint8_t PINS_FSR[NB_CAPTEURS] = {A0, A1, A2, A3, A4};

// Identifiants Bluetooth (les mêmes que dans la page web)
// service  7e1f0001-5c2b-4b8e-9a1d-6d3f2b9c0a01
// mesures  7e1f0002-5c2b-4b8e-9a1d-6d3f2b9c0a01
// contrôle 7e1f0003-5c2b-4b8e-9a1d-6d3f2b9c0a01
const uint8_t UUID_SERVICE[16]  = {0x01, 0x0A, 0x9C, 0x2B, 0x3F, 0x6D, 0x1D, 0x9A, 0x8E, 0x4B, 0x2B, 0x5C, 0x01, 0x00, 0x1F, 0x7E};
const uint8_t UUID_MESURES[16]  = {0x01, 0x0A, 0x9C, 0x2B, 0x3F, 0x6D, 0x1D, 0x9A, 0x8E, 0x4B, 0x2B, 0x5C, 0x02, 0x00, 0x1F, 0x7E};
const uint8_t UUID_CONTROLE[16] = {0x01, 0x0A, 0x9C, 0x2B, 0x3F, 0x6D, 0x1D, 0x9A, 0x8E, 0x4B, 0x2B, 0x5C, 0x03, 0x00, 0x1F, 0x7E};

BLEService        tpService(UUID_SERVICE);
BLECharacteristic chrMesures(UUID_MESURES);
BLECharacteristic chrControle(UUID_CONTROLE);
BLEBas            blebas;

LSM6DS3 imu(I2C_MODE, 0x6A);
bool imuOk = false;

volatile bool envoi = false;
volatile uint16_t freqHz = FREQ_DEFAUT_HZ;
uint16_t connHandle = BLE_CONN_HANDLE_INVALID;
uint8_t  echParPaquet = 1;

uint8_t  paquet[2 + 9 * TAILLE_ECH];
uint8_t  nDansPaquet = 0;
uint8_t  numPaquet = 0;
uint32_t prochain = 0;
uint32_t pertes = 0;

// ---------- Batterie ----------
uint8_t niveauBatterie() {
#ifdef PIN_VBAT
  analogReference(AR_INTERNAL_3_0);          // référence interne 3,0 V
  delayMicroseconds(50);
  uint32_t s = 0;
  for (int i = 0; i < 8; i++) s += analogRead(PIN_VBAT);
  analogReference(AR_VDD4);                  // retour à la référence = alimentation
  float v = (s / 8.0f) * 3.0f / 4095.0f * (1510.0f / 510.0f);  // pont 1 MΩ / 510 kΩ
  int pct = (int)((v - 3.30f) / (4.20f - 3.30f) * 100.0f);
  if (pct < 0) pct = 0;
  if (pct > 100) pct = 100;
  return (uint8_t)pct;
#else
  return 100;
#endif
}

// ---------- Bluetooth ----------
void calculerEchParPaquet() {
  uint16_t mtu = 23;
  BLEConnection* c = Bluefruit.Connection(connHandle);
  if (c) mtu = c->getMtu();
  int n = (int)(mtu - 3 - 2) / TAILLE_ECH;
  if (n < 1) n = 1;
  if (n > 9) n = 9;
  echParPaquet = (uint8_t)n;
}

void connecte(uint16_t h) {
  connHandle = h;
  BLEConnection* c = Bluefruit.Connection(h);
  c->requestPHY();                 // 2 Mbit/s si possible
  c->requestDataLengthUpdate();
  c->requestMtuExchange(247);
  delay(300);
  calculerEchParPaquet();
  Serial.print("Connecté, MTU = "); Serial.println(c->getMtu());
}

void deconnecte(uint16_t h, uint8_t raison) {
  (void)h; (void)raison;
  envoi = false;
  connHandle = BLE_CONN_HANDLE_INVALID;
  nDansPaquet = 0;
  Serial.println("Déconnecté");
}

void commande(uint16_t h, BLECharacteristic* chr, uint8_t* d, uint16_t len) {
  (void)h; (void)chr;
  if (len < 1) return;
  if (d[0] == 0x00) { envoi = false; nDansPaquet = 0; }
  else if (d[0] == 0x01) { calculerEchParPaquet(); nDansPaquet = 0; prochain = micros(); envoi = true; }
  else if (d[0] == 0x02 && len >= 3) {
    uint16_t f = d[1] | (d[2] << 8);
    if (f < 25) f = 25;
    if (f > 400) f = 400;
    freqHz = f;
  }
}

void demarrerPublicite() {
  Bluefruit.Advertising.addFlags(BLE_GAP_ADV_FLAGS_LE_ONLY_GENERAL_DISC_MODE);
  Bluefruit.Advertising.addTxPower();
  Bluefruit.Advertising.addService(tpService);
  Bluefruit.ScanResponse.addName();
  Bluefruit.Advertising.restartOnDisconnect(true);
  Bluefruit.Advertising.setInterval(32, 244);
  Bluefruit.Advertising.setFastTimeout(30);
  Bluefruit.Advertising.start(0);
}

// ---------- Mesure ----------
inline void put16(uint8_t* p, uint16_t v) { p[0] = v & 0xFF; p[1] = v >> 8; }
inline void put32(uint8_t* p, uint32_t v) { p[0] = v; p[1] = v >> 8; p[2] = v >> 16; p[3] = v >> 24; }
inline int16_t borne16(float v) { if (v > 32767) return 32767; if (v < -32768) return -32768; return (int16_t)v; }

void mesurer(uint32_t t) {
  uint8_t* p = paquet + 2 + nDansPaquet * TAILLE_ECH;
  put32(p, t);
  for (int i = 0; i < NB_CAPTEURS; i++) put16(p + 4 + i * 2, (uint16_t)analogRead(PINS_FSR[i]));
  float ax = 0, ay = 0, az = 0, gx = 0, gy = 0, gz = 0;
  if (imuOk) {
    ax = imu.readFloatAccelX(); ay = imu.readFloatAccelY(); az = imu.readFloatAccelZ();
    gx = imu.readFloatGyroX();  gy = imu.readFloatGyroY();  gz = imu.readFloatGyroZ();
  }
  put16(p + 14, (uint16_t)borne16(ax * 1000.0f));
  put16(p + 16, (uint16_t)borne16(ay * 1000.0f));
  put16(p + 18, (uint16_t)borne16(az * 1000.0f));
  put16(p + 20, (uint16_t)borne16(gx * 10.0f));
  put16(p + 22, (uint16_t)borne16(gy * 10.0f));
  put16(p + 24, (uint16_t)borne16(gz * 10.0f));
  nDansPaquet++;
  if (nDansPaquet >= echParPaquet) {
    paquet[0] = nDansPaquet;
    paquet[1] = numPaquet++;
    if (!chrMesures.notify(connHandle, paquet, 2 + nDansPaquet * TAILLE_ECH)) pertes++;
    nDansPaquet = 0;
  }
}

// ---------- Démarrage ----------
void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
  analogReference(AR_VDD4);        // mesure proportionnelle à l'alimentation (pont diviseur)

#ifdef VBAT_ENABLE
  pinMode(VBAT_ENABLE, OUTPUT);
  digitalWrite(VBAT_ENABLE, LOW);  // active la mesure de la batterie (à laisser à LOW)
#endif
#ifdef PIN_LSM6DS3TR_C_POWER
  pinMode(PIN_LSM6DS3TR_C_POWER, OUTPUT);
  digitalWrite(PIN_LSM6DS3TR_C_POWER, HIGH);   // alimente la centrale inertielle
  delay(20);
#endif
  imuOk = (imu.begin() == 0);
  Wire.setClock(400000);
  Serial.println(imuOk ? "Centrale inertielle OK" : "Centrale inertielle introuvable");

  Bluefruit.configPrphBandwidth(BANDWIDTH_MAX);
  Bluefruit.begin();
  Bluefruit.setTxPower(4);
  Bluefruit.setName("TriggerPressure");
  Bluefruit.Periph.setConnectCallback(connecte);
  Bluefruit.Periph.setDisconnectCallback(deconnecte);
  Bluefruit.Periph.setConnInterval(6, 12);     // 7,5 à 15 ms

  tpService.begin();
  chrMesures.setProperties(CHR_PROPS_NOTIFY);
  chrMesures.setPermission(SECMODE_OPEN, SECMODE_NO_ACCESS);
  chrMesures.setMaxLen(sizeof(paquet));
  chrMesures.begin();
  chrControle.setProperties(CHR_PROPS_WRITE | CHR_PROPS_WRITE_WO_RESP);
  chrControle.setPermission(SECMODE_NO_ACCESS, SECMODE_OPEN);
  chrControle.setMaxLen(4);
  chrControle.setWriteCallback(commande);
  chrControle.begin();

  blebas.begin();
  blebas.write(niveauBatterie());

  demarrerPublicite();
  Serial.println("TriggerPressure prêt : en attente de connexion Bluetooth");
}

// ---------- Boucle ----------
void loop() {
  static uint32_t dernierBatt = 0;
  uint32_t ms = millis();
  if (ms - dernierBatt > 10000) {               // batterie toutes les 10 s
    dernierBatt = ms;
    blebas.notify(niveauBatterie());
  }
  if (!envoi || connHandle == BLE_CONN_HANDLE_INVALID) { delay(5); return; }

  uint32_t periode = 1000000UL / freqHz;
  uint32_t now = micros();
  if ((int32_t)(now - prochain) < 0) return;
  prochain += periode;
  if ((int32_t)(now - prochain) > (int32_t)(periode * 5)) prochain = now + periode;  // rattrapage
  mesurer(now);
}
