/* MonTirSportif – Mon annonce : application commune aux 6 langues (fr, en, de, es, it, pt).
   Textes : [français, anglais, allemand, espagnol, italien, portugais] ; {0}, {1}… = valeurs insérées.
   Règle du site : toute nouvelle phrase s'ajoute ici dans les 6 langues. Données gardées dans le navigateur
   (mts-annonce-cur, mts-annonce-hist), compatibles avec l'ancienne version de la page. */
(function () {
'use strict';
var root = document.getElementById('an');
if (!root) return;
var LG = (document.documentElement.lang || 'fr').slice(0, 2);
var LI = { en: 1, de: 2, es: 3, it: 4, pt: 5 }[LG] || 0;
var LOC = ['fr-FR', 'en-GB', 'de-DE', 'es-ES', 'it-IT', 'pt-PT'][LI];
var TR = [
['Pistolet 10 m', '10 m air pistol', 'Luftpistole 10 m', 'Pistola de aire 10 m', 'Pistola ad aria 10 m', 'Pistola de ar 10 m'],
['Pistolet 25 m précision / 50 m', '25 m precision / 50 m pistol', 'Pistole 25 m Präzision / 50 m', 'Pistola 25 m precisión / 50 m', 'Pistola 25 m precisione / 50 m', 'Pistola 25 m precisão / 50 m'],
['Pistolet vitesse 25 m', '25 m rapid fire pistol', 'Schnellfeuerpistole 25 m', 'Pistola velocidad 25 m', 'Pistola automatica 25 m', 'Pistola tiro rápido 25 m'],
['Carabine 10 m', '10 m air rifle', 'Luftgewehr 10 m', 'Carabina de aire 10 m', 'Carabina ad aria 10 m', 'Carabina de ar 10 m'],
['Haut ou bas', 'High or low', 'Hoch oder tief', 'Arriba o abajo', 'Alto o basso', 'Cima ou baixo'],
['Haut, bas, gauche ou droite', 'High, low, left or right', 'Hoch, tief, links oder rechts', 'Arriba, abajo, izquierda o derecha', 'Alto, basso, sinistra o destra', 'Cima, baixo, esquerda ou direita'],
['Le quart de cible', 'Quarter of the target', 'Viertel der Scheibe', 'El cuarto de blanco', 'Il quarto di bersaglio', 'O quarto de alvo'],
['L’heure', 'Clock position', 'Uhrzeit', 'La hora', 'L’ora', 'A hora'],
['L’heure et la valeur', 'Clock position and value', 'Uhrzeit und Wert', 'La hora y el valor', 'L’ora e il valore', 'A hora e o valor'],
['Haut / bas', 'High / low', 'Hoch / tief', 'Arriba / abajo', 'Alto / basso', 'Cima / baixo'],
['4 directions', '4 directions', '4 Richtungen', '4 direcciones', '4 direzioni', '4 direções'],
['Quart', 'Quarter', 'Viertel', 'Cuarto', 'Quarto', 'Quarto'],
['Heure', 'Clock', 'Uhrzeit', 'Hora', 'Ora', 'Hora'],
['Heure + valeur', 'Clock + value', 'Uhrzeit + Wert', 'Hora + valor', 'Ora + valore', 'Hora + valor'],
['Bon lâcher', 'Good release', 'Gute Schussabgabe', 'Buen disparo', 'Buono sgancio', 'Bom disparo'],
['Coup de doigt', 'Jerked trigger', 'Abzug gerissen', 'Golpe de dedo', 'Strappo', 'Golpe de dedo'],
['Poignet', 'Wrist', 'Handgelenk', 'Muñeca', 'Polso', 'Pulso'],
['Regard parti', 'Eye moved', 'Blick weg', 'Mirada desviada', 'Sguardo spostato', 'Olhar desviado'],
['Pas de tenue', 'No follow-through', 'Kein Nachhalten', 'Sin mantenimiento', 'Nessuna tenuta', 'Sem acompanhamento'],
['Serrage de crosse', 'Grip squeeze', 'Griff zugedrückt', 'Apretar la empuñadura', 'Stretta dell’impugnatura', 'Apertar a coronha'],
['Doigt de bois', 'Stiff finger', 'Steifer Finger', 'Dedo rígido', 'Dito rigido', 'Dedo rígido'],
['Instabilité du bras', 'Arm unstable', 'Arm instabil', 'Brazo inestable', 'Braccio instabile', 'Braço instável'],
['Instabilité du corps', 'Body unstable', 'Körper instabil', 'Cuerpo inestable', 'Corpo instabile', 'Corpo instável'],
['Ressenti flou', 'Unclear feeling', 'Unklares Gefühl', 'Sensación poco clara', 'Sensazione confusa', 'Sensação pouco clara'],
['à 3 heures près', 'within 3 hours', 'auf 3 Stunden genau', 'con 3 horas de margen', 'entro 3 ore', 'com 3 horas de margem'],
['à 2 heures près', 'within 2 hours', 'auf 2 Stunden genau', 'con 2 horas de margen', 'entro 2 ore', 'com 2 horas de margem'],
['à 1 heure près', 'within 1 hour', 'auf 1 Stunde genau', 'con 1 hora de margen', 'entro 1 ora', 'com 1 hora de margem'],
['à l’heure exacte', 'exact clock position', 'exakte Uhrzeit', 'hora exacta', 'ora esatta', 'hora exata'],
['à 3 points près', 'within 3 points', 'auf 3 Ringe genau', 'con 3 puntos de margen', 'entro 3 punti', 'com 3 pontos de margem'],
['à 2 points près', 'within 2 points', 'auf 2 Ringe genau', 'con 2 puntos de margen', 'entro 2 punti', 'com 2 pontos de margem'],
['à 1 point près', 'within 1 point', 'auf 1 Ring genau', 'con 1 punto de margen', 'entro 1 punto', 'com 1 ponto de margem'],
['valeur exacte', 'exact value', 'exakter Wert', 'valor exacto', 'valore esatto', 'valor exato'],
['3 h', '3 h', '3 Std.', '3 h', '3 ore', '3 h'], ['2 h', '2 h', '2 Std.', '2 h', '2 ore', '2 h'], ['1 h', '1 h', '1 Std.', '1 h', '1 ora', '1 h'],
['Exacte', 'Exact', 'Exakt', 'Exacta', 'Esatta', 'Exata'],
['3 pts', '3 pts', '3 Ringe', '3 ptos', '3 pt', '3 pts'], ['2 pts', '2 pts', '2 Ringe', '2 ptos', '2 pt', '2 pts'], ['1 pt', '1 pt', '1 Ring', '1 pto', '1 pt', '1 pt'],
['haut', 'high', 'hoch', 'arriba', 'alto', 'cima'], ['bas', 'low', 'tief', 'abajo', 'basso', 'baixo'],
['gauche', 'left', 'links', 'izquierda', 'sinistra', 'esquerda'], ['droite', 'right', 'rechts', 'derecha', 'destra', 'direita'],
['haut-gauche', 'high-left', 'links oben', 'arriba-izquierda', 'alto-sinistra', 'cima-esquerda'], ['haut-droite', 'high-right', 'rechts oben', 'arriba-derecha', 'alto-destra', 'cima-direita'],
['bas-gauche', 'low-left', 'links unten', 'abajo-izquierda', 'basso-sinistra', 'baixo-esquerda'], ['bas-droite', 'low-right', 'rechts unten', 'abajo-derecha', 'basso-destra', 'baixo-direita'],
['10 (centre)', '10 (centre)', '10 (Mitte)', '10 (centro)', '10 (centro)', '10 (centro)'],
['{0} à {1} h', '{0} at {1} o’clock', '{0} auf {1} Uhr', '{0} a las {1}', '{0} a ore {1}', '{0} às {1} h'],
['Juste si l’impact est du même côté (haut ou bas) que l’annonce.', 'Correct if the shot is on the same side (high or low) as the call.', 'Richtig, wenn der Treffer auf derselben Seite (hoch oder tief) liegt wie die Ansage.', 'Correcto si el impacto está del mismo lado (arriba o abajo) que el anuncio.', 'Giusta se il colpo è dallo stesso lato (alto o basso) della chiamata.', 'Certo se o impacto estiver do mesmo lado (cima ou baixo) que o anúncio.'],
['Juste si l’impact part dans la même direction principale (haut, bas, gauche ou droite).', 'Correct if the shot goes in the same main direction (high, low, left or right).', 'Richtig, wenn der Treffer in dieselbe Hauptrichtung geht (hoch, tief, links oder rechts).', 'Correcto si el impacto va en la misma dirección principal (arriba, abajo, izquierda o derecha).', 'Giusta se il colpo va nella stessa direzione principale (alto, basso, sinistra o destra).', 'Certo se o impacto for na mesma direção principal (cima, baixo, esquerda ou direita).'],
['Juste si l’impact est dans le même quart de cible (haut-gauche, haut-droite…).', 'Correct if the shot is in the same quarter of the target (high-left, high-right…).', 'Richtig, wenn der Treffer im selben Viertel der Scheibe liegt (links oben, rechts oben…).', 'Correcto si el impacto está en el mismo cuarto de blanco (arriba-izquierda, arriba-derecha…).', 'Giusta se il colpo è nello stesso quarto di bersaglio (alto-sinistra, alto-destra…).', 'Certo se o impacto estiver no mesmo quarto de alvo (cima-esquerda, cima-direita…).'],
['Juste si l’impact est dans la même heure que l’annonce (annonce « 9 h » : 9 h).', 'Correct if the shot is at the same clock position as the call (call “9 o’clock”: 9).', 'Richtig, wenn der Treffer auf derselben Uhrzeit liegt wie die Ansage (Ansage „9 Uhr“: 9).', 'Correcto si el impacto está en la misma hora que el anuncio (anuncio «las 9»: las 9).', 'Giusta se il colpo è alla stessa ora della chiamata (chiamata «ore 9»: 9).', 'Certo se o impacto estiver na mesma hora que o anúncio (anúncio «9 h»: 9 h).'],
['Juste si l’impact est à {0} h au plus de l’annonce (annonce « 9 h » : de {1} h à {2} h).', 'Correct if the shot is at most {0} h from the call (call “9 o’clock”: from {1} to {2}).', 'Richtig, wenn der Treffer höchstens {0} Std. von der Ansage entfernt ist (Ansage „9 Uhr“: {1} bis {2} Uhr).', 'Correcto si el impacto está como mucho a {0} h del anuncio (anuncio «las 9»: de las {1} a las {2}).', 'Giusta se il colpo è al massimo a {0} ore dalla chiamata (chiamata «ore 9»: dalle {1} alle {2}).', 'Certo se o impacto estiver no máximo a {0} h do anúncio (anúncio «9 h»: das {1} h às {2} h).'],
[' Et la valeur doit être la même que celle annoncée.', ' And the value must be the one called.', ' Und der Wert muss der angesagte sein.', ' Y el valor debe ser el anunciado.', ' E il valore deve essere quello chiamato.', ' E o valor tem de ser o anunciado.'],
[' Et la valeur doit être à {0} point(s) au plus de celle annoncée.', ' And the value must be at most {0} point(s) from the one called.', ' Und der Wert darf höchstens {0} Ring(e) vom angesagten abweichen.', ' Y el valor debe estar como mucho a {0} punto(s) del anunciado.', ' E il valore deve essere al massimo a {0} punto/i da quello chiamato.', ' E o valor tem de estar no máximo a {0} ponto(s) do anunciado.'],
['Cible', 'Target', 'Scheibe', 'Blanco', 'Bersaglio', 'Alvo'],
['Étape d’annonce', 'Calling stage', 'Ansagestufe', 'Etapa de anuncio', 'Livello di chiamata', 'Etapa de anúncio'],
['Précision de la direction', 'Direction precision', 'Genauigkeit der Richtung', 'Precisión de la dirección', 'Precisione della direzione', 'Precisão da direção'],
['Précision de la valeur', 'Value precision', 'Genauigkeit des Werts', 'Precisión del valor', 'Precisione del valore', 'Precisão do valor'],
['Nom de la séance (facultatif)', 'Session name (optional)', 'Name der Einheit (optional)', 'Nombre de la sesión (opcional)', 'Nome della sessione (facoltativo)', 'Nome da sessão (opcional)'],
['Ex. : entraînement du mardi', 'E.g. Tuesday training', 'Z. B. Training am Dienstag', 'Ej.: entrenamiento del martes', 'Es.: allenamento del martedì', 'Ex.: treino de terça-feira'],
['🔍 Grand affichage', '🔍 Large display', '🔍 Große Anzeige', '🔍 Vista grande', '🔍 Visualizzazione grande', '🔍 Visualização grande'],
['🔍 Affichage normal', '🔍 Normal display', '🔍 Normale Anzeige', '🔍 Vista normal', '🔍 Visualizzazione normale', '🔍 Visualização normal'],
['Texte, boutons, cible et repères plus grands', 'Larger text, buttons, target and markers', 'Größere Schrift, Schaltflächen, Scheibe und Markierungen', 'Texto, botones, blanco y marcas más grandes', 'Testo, pulsanti, bersaglio e segni più grandi', 'Texto, botões, alvo e marcas maiores'],
['Mode d’emploi', 'How to use it', 'Anleitung', 'Modo de empleo', 'Istruzioni', 'Modo de usar'],
['Étape {0}', 'Stage {0}', 'Stufe {0}', 'Etapa {0}', 'Livello {0}', 'Etapa {0}'],
['Coup n° {0}', 'Shot {0}', 'Schuss {0}', 'Disparo n.º {0}', 'Colpo n. {0}', 'Tiro n.º {0}'],
['Annonce', 'Call', 'Ansage', 'Anuncio', 'Chiamata', 'Anúncio'],
['Impact', 'Shot', 'Treffer', 'Impacto', 'Colpo', 'Impacto'],
['Sans regarder la cible, touchez l’endroit où vous pensez que le coup est parti.', 'Without looking at the target, tap where you think the shot went.', 'Ohne auf die Scheibe zu schauen: Tippe dorthin, wo du den Schuss vermutest.', 'Sin mirar el blanco, toca donde crees que ha ido el disparo.', 'Senza guardare il bersaglio, tocca il punto in cui pensi sia andato il colpo.', 'Sem olhar para o alvo, toque no sítio onde acha que o tiro foi parar.'],
['Regardez maintenant la cible et touchez l’impact réel.', 'Now look at the target and tap the real shot.', 'Schau jetzt auf die Scheibe und tippe den tatsächlichen Treffer an.', 'Ahora mira el blanco y toca el impacto real.', 'Ora guarda il bersaglio e tocca il colpo reale.', 'Agora olhe para o alvo e toque no impacto real.'],
['Pas d’annonce pour ce coup : touchez l’impact réel.', 'No call for this shot: tap the real shot.', 'Keine Ansage für diesen Schuss: Tippe den tatsächlichen Treffer an.', 'Sin anuncio para este disparo: toca el impacto real.', 'Nessuna chiamata per questo colpo: tocca il colpo reale.', 'Sem anúncio para este tiro: toque no impacto real.'],
['Cible : touchez pour placer l’annonce puis l’impact', 'Target: tap to place the call, then the shot', 'Scheibe: tippen, um Ansage und dann Treffer zu setzen', 'Blanco: toca para colocar el anuncio y luego el impacto', 'Bersaglio: tocca per posizionare la chiamata e poi il colpo', 'Alvo: toque para colocar o anúncio e depois o impacto'],
['Je ne sais pas', 'I don’t know', 'Weiß nicht', 'No lo sé', 'Non lo so', 'Não sei'],
['Je ne sais pas où le coup est parti : pas d’annonce pour ce coup', 'I don’t know where the shot went: no call for this shot', 'Ich weiß nicht, wohin der Schuss ging: keine Ansage für diesen Schuss', 'No sé dónde ha ido el disparo: sin anuncio para este disparo', 'Non so dove sia andato il colpo: nessuna chiamata per questo colpo', 'Não sei onde foi parar o tiro: sem anúncio para este tiro'],
['Loupe', 'Zoom', 'Lupe', 'Lupa', 'Lente', 'Lupa'],
['Annuler le dernier', 'Undo last', 'Letzten zurücknehmen', 'Deshacer el último', 'Annulla l’ultimo', 'Anular o último'],
['Ce coup-là :', 'That shot:', 'Dieser Schuss:', 'Ese disparo:', 'Quel colpo:', 'Esse tiro:'],
['Annonce juste ✓', 'Correct call ✓', 'Richtige Ansage ✓', 'Anuncio correcto ✓', 'Chiamata giusta ✓', 'Anúncio certo ✓'],
['Annonce fausse ✗', 'Wrong call ✗', 'Falsche Ansage ✗', 'Anuncio erróneo ✗', 'Chiamata sbagliata ✗', 'Anúncio errado ✗'],
['Pas d’annonce', 'No call', 'Keine Ansage', 'Sin anuncio', 'Nessuna chiamata', 'Sem anúncio'],
['annoncé : {0} · réel : {1}', 'called: {0} · real: {1}', 'angesagt: {0} · tatsächlich: {1}', 'anunciado: {0} · real: {1}', 'chiamato: {0} · reale: {1}', 'anunciado: {0} · real: {1}'],
[' · écart {0} mm', ' · gap {0} mm', ' · Abstand {0} mm', ' · desviación {0} mm', ' · scarto {0} mm', ' · desvio {0} mm'],
['Ma séance', 'My session', 'Meine Einheit', 'Mi sesión', 'La mia sessione', 'A minha sessão'],
['Vos résultats s’afficheront ici dès le premier coup.', 'Your results will appear here from the first shot.', 'Deine Ergebnisse erscheinen hier ab dem ersten Schuss.', 'Tus resultados aparecerán aquí desde el primer disparo.', 'I tuoi risultati compariranno qui dal primo colpo.', 'Os seus resultados aparecem aqui a partir do primeiro tiro.'],
['coups', 'shots', 'Schüsse', 'disparos', 'colpi', 'tiros'],
['annonces justes', 'correct calls', 'richtige Ansagen', 'anuncios correctos', 'chiamate giuste', 'anúncios certos'],
['écart moyen', 'average gap', 'mittlerer Abstand', 'desviación media', 'scarto medio', 'desvio médio'],
['valeur exacte', 'exact value', 'exakter Wert', 'valor exacto', 'valore esatto', 'valor exato'],
['valeur annoncée (moy.)', 'called value (avg.)', 'angesagter Wert (Ø)', 'valor anunciado (media)', 'valore chiamato (media)', 'valor anunciado (média)'],
['valeur réelle (moy.)', 'real value (avg.)', 'tatsächlicher Wert (Ø)', 'valor real (media)', 'valore reale (media)', 'valor real (média)'],
['Tendance :', 'Trend:', 'Tendenz:', 'Tendencia:', 'Tendenza:', 'Tendência:'],
['vos impacts tombent en moyenne <b>{0} mm {1}</b> et <b>{2} mm {3}</b> que vos annonces.', 'your shots land on average <b>{0} mm {1}</b> and <b>{2} mm {3}</b> than your calls.', 'deine Treffer liegen im Schnitt <b>{0} mm {1}</b> und <b>{2} mm {3}</b> als deine Ansagen.', 'tus impactos caen de media <b>{0} mm {1}</b> y <b>{2} mm {3}</b> que tus anuncios.', 'i tuoi colpi cadono in media <b>{0} mm {1}</b> e <b>{2} mm {3}</b> rispetto alle chiamate.', 'os seus impactos ficam em média <b>{0} mm {1}</b> e <b>{2} mm {3}</b> do que os anúncios.'],
['plus haut', 'higher', 'höher', 'más arriba', 'più in alto', 'mais acima'], ['plus bas', 'lower', 'tiefer', 'más abajo', 'più in basso', 'mais abaixo'],
['plus à droite', 'further right', 'weiter rechts', 'más a la derecha', 'più a destra', 'mais à direita'], ['plus à gauche', 'further left', 'weiter links', 'más a la izquierda', 'più a sinistra', 'mais à esquerda'],
['<b>Un écart toujours dans le même sens</b> (plus d’une demi-zone) : votre annonce est sans doute bonne, c’est le réglage qu’il faut revoir.', '<b>A gap always in the same direction</b> (more than half a ring): your call is probably right, it is the sight setting that needs checking.', '<b>Eine Abweichung immer in dieselbe Richtung</b> (mehr als ein halber Ring): Deine Ansage stimmt wohl, die Visiereinstellung muss geprüft werden.', '<b>Una desviación siempre en el mismo sentido</b> (más de media zona): tu anuncio probablemente es bueno, lo que hay que revisar es el ajuste.', '<b>Uno scarto sempre nello stesso senso</b> (più di mezza zona): la chiamata è probabilmente giusta, è la regolazione che va rivista.', '<b>Um desvio sempre no mesmo sentido</b> (mais de meia zona): o anúncio está provavelmente certo, é o ajuste da mira que deve ser revisto.'],
['Mes clics de réglage →', 'My sight clicks →', 'Meine Visierklicks →', 'Mis clics de ajuste →', 'I miei clic di regolazione →', 'Os meus cliques de ajuste →'],
['{0} coup(s) sans annonce (« Je ne sais pas »).', '{0} shot(s) without a call (“I don’t know”).', '{0} Schuss/Schüsse ohne Ansage („Weiß nicht“).', '{0} disparo(s) sin anuncio («No lo sé»).', '{0} colpo/i senza chiamata («Non lo so»).', '{0} tiro(s) sem anúncio («Não sei»).'],
['Selon vos notes :', 'According to your notes:', 'Laut deinen Notizen:', 'Según tus notas:', 'Secondo le tue note:', 'Segundo as suas notas:'],
['{0} : {1} % justes ({2} coup(s))', '{0}: {1}% correct ({2} shot(s))', '{0}: {1} % richtig ({2} Schuss/Schüsse)', '{0}: {1} % correctos ({2} disparo(s))', '{0}: {1} % giuste ({2} colpo/i)', '{0}: {1} % certos ({2} tiro(s))'],
['Annonces justes par tranche de 10 coups', 'Correct calls per block of 10 shots', 'Richtige Ansagen je 10 Schüsse', 'Anuncios correctos por bloque de 10 disparos', 'Chiamate giuste per blocco di 10 colpi', 'Anúncios certos por bloco de 10 tiros'],
['<b>Bravo : {0} % d’annonces justes sur {1} coups.</b> Resserrez la précision : {2}.', '<b>Well done: {0}% correct calls over {1} shots.</b> Tighten the precision: {2}.', '<b>Bravo: {0} % richtige Ansagen bei {1} Schüssen.</b> Erhöhe die Genauigkeit: {2}.', '<b>Bravo: {0} % de anuncios correctos en {1} disparos.</b> Afina la precisión: {2}.', '<b>Bravo: {0} % di chiamate giuste su {1} colpi.</b> Stringi la precisione: {2}.', '<b>Parabéns: {0} % de anúncios certos em {1} tiros.</b> Aperte a precisão: {2}.'],
['direction « {0} »', 'direction “{0}”', 'Richtung „{0}“', 'dirección «{0}»', 'direzione «{0}»', 'direção «{0}»'],
['valeur « {0} »', 'value “{0}”', 'Wert „{0}“', 'valor «{0}»', 'valore «{0}»', 'valor «{0}»'],
['<b>Bravo : {0} % d’annonces justes sur {1} coups.</b> Vous pouvez passer à l’étape {2} : « {3} ».', '<b>Well done: {0}% correct calls over {1} shots.</b> You can move on to stage {2}: “{3}”.', '<b>Bravo: {0} % richtige Ansagen bei {1} Schüssen.</b> Du kannst zu Stufe {2} wechseln: „{3}“.', '<b>Bravo: {0} % de anuncios correctos en {1} disparos.</b> Puedes pasar a la etapa {2}: «{3}».', '<b>Bravo: {0} % di chiamate giuste su {1} colpi.</b> Puoi passare al livello {2}: «{3}».', '<b>Parabéns: {0} % de anúncios certos em {1} tiros.</b> Pode passar à etapa {2}: «{3}».'],
['<b>{0} % à l’étape la plus fine :</b> votre annonce est un vrai outil d’analyse. Gardez-la à chaque coup, en match aussi.', '<b>{0}% at the finest stage:</b> your calling is a real analysis tool. Keep it on every shot, in matches too.', '<b>{0} % auf der feinsten Stufe:</b> Deine Ansage ist ein echtes Analysewerkzeug. Behalte sie bei jedem Schuss bei, auch im Wettkampf.', '<b>{0} % en la etapa más fina:</b> tu anuncio es una verdadera herramienta de análisis. Mantenlo en cada disparo, también en competición.', '<b>{0} % al livello più fine:</b> la tua chiamata è un vero strumento di analisi. Mantienila a ogni colpo, anche in gara.', '<b>{0} % na etapa mais fina:</b> o seu anúncio é uma verdadeira ferramenta de análise. Mantenha-o em cada tiro, também em prova.'],
['<b>Moins d’une annonce sur deux est juste.</b> Revenez à une étape plus simple, et concentrez-vous sur l’image du guidon au départ du coup plutôt que sur le score.', '<b>Fewer than half of your calls are correct.</b> Go back to a simpler stage, and focus on the front sight picture as the shot breaks rather than on the score.', '<b>Weniger als jede zweite Ansage ist richtig.</b> Geh auf eine einfachere Stufe zurück und achte auf das Kornbild beim Schussbrechen statt auf das Ergebnis.', '<b>Menos de un anuncio de cada dos es correcto.</b> Vuelve a una etapa más sencilla y céntrate en la imagen del punto de mira al salir el disparo, no en la puntuación.', '<b>Meno di una chiamata su due è giusta.</b> Torna a un livello più semplice e concentrati sull’immagine del mirino alla partenza del colpo, non sul punteggio.', '<b>Menos de metade dos anúncios estão certos.</b> Volte a uma etapa mais simples e concentre-se na imagem do ponto de mira à saída do tiro, não na pontuação.'],
['Terminer et enregistrer la séance', 'Finish and save the session', 'Einheit beenden und speichern', 'Terminar y guardar la sesión', 'Termina e salva la sessione', 'Terminar e guardar a sessão'],
['Exporter ▾', 'Export ▾', 'Exportieren ▾', 'Exportar ▾', 'Esporta ▾', 'Exportar ▾'],
['Copier le résumé', 'Copy the summary', 'Zusammenfassung kopieren', 'Copiar el resumen', 'Copia il riepilogo', 'Copiar o resumo'],
['Fichier CSV (tableur)', 'CSV file (spreadsheet)', 'CSV-Datei (Tabelle)', 'Archivo CSV (hoja de cálculo)', 'File CSV (foglio di calcolo)', 'Ficheiro CSV (folha de cálculo)'],
['PDF / imprimer', 'PDF / print', 'PDF / drucken', 'PDF / imprimir', 'PDF / stampa', 'PDF / imprimir'],
['Effacer la séance en cours', 'Clear the current session', 'Laufende Einheit löschen', 'Borrar la sesión en curso', 'Cancella la sessione in corso', 'Apagar a sessão em curso'],
['Copié ✓', 'Copied ✓', 'Kopiert ✓', 'Copiado ✓', 'Copiato ✓', 'Copiado ✓'],
['Copiez le résumé :', 'Copy the summary:', 'Zusammenfassung kopieren:', 'Copia el resumen:', 'Copia il riepilogo:', 'Copie o resumo:'],
['Coup par coup', 'Shot by shot', 'Schuss für Schuss', 'Disparo a disparo', 'Colpo per colpo', 'Tiro a tiro'],
['Écart', 'Gap', 'Abstand', 'Desviación', 'Scarto', 'Desvio'],
['Verdict', 'Verdict', 'Ergebnis', 'Veredicto', 'Esito', 'Veredicto'],
['Note', 'Note', 'Notiz', 'Nota', 'Nota', 'Nota'],
['juste', 'correct', 'richtig', 'correcto', 'giusta', 'certo'],
['fausse', 'wrong', 'falsch', 'erróneo', 'sbagliata', 'errado'],
['Aucun coup pour l’instant.', 'No shots yet.', 'Noch keine Schüsse.', 'Ningún disparo por ahora.', 'Nessun colpo per ora.', 'Nenhum tiro por agora.'],
['Mes séances', 'My sessions', 'Meine Einheiten', 'Mis sesiones', 'Le mie sessioni', 'As minhas sessões'],
['Le pourcentage d’annonces justes de chaque séance enregistrée, à l’étape choisie ce jour-là.', 'The percentage of correct calls for each saved session, at the stage chosen that day.', 'Der Anteil richtiger Ansagen jeder gespeicherten Einheit, auf der an diesem Tag gewählten Stufe.', 'El porcentaje de anuncios correctos de cada sesión guardada, en la etapa elegida ese día.', 'La percentuale di chiamate giuste di ogni sessione salvata, al livello scelto quel giorno.', 'A percentagem de anúncios certos de cada sessão guardada, na etapa escolhida nesse dia.'],
['Aucune séance enregistrée pour l’instant : touchez « Terminer et enregistrer la séance » à la fin de votre entraînement.', 'No saved session yet: tap “Finish and save the session” at the end of your training.', 'Noch keine gespeicherte Einheit: Tippe am Ende des Trainings auf „Einheit beenden und speichern“.', 'Ninguna sesión guardada por ahora: toca «Terminar y guardar la sesión» al final del entrenamiento.', 'Nessuna sessione salvata per ora: tocca «Termina e salva la sessione» alla fine dell’allenamento.', 'Nenhuma sessão guardada por agora: toque em «Terminar e guardar a sessão» no fim do treino.'],
['Progression des annonces justes', 'Progress of correct calls', 'Entwicklung der richtigen Ansagen', 'Progresión de los anuncios correctos', 'Progressione delle chiamate giuste', 'Progressão dos anúncios certos'],
['{0} coups · <b>{1}</b> justes · écart {2}', '{0} shots · <b>{1}</b> correct · gap {2}', '{0} Schüsse · <b>{1}</b> richtig · Abstand {2}', '{0} disparos · <b>{1}</b> correctos · desviación {2}', '{0} colpi · <b>{1}</b> giuste · scarto {2}', '{0} tiros · <b>{1}</b> certos · desvio {2}'],
['étape {0}', 'stage {0}', 'Stufe {0}', 'etapa {0}', 'livello {0}', 'etapa {0}'],
[' · direction {0}', ' · direction {0}', ' · Richtung {0}', ' · dirección {0}', ' · direzione {0}', ' · direção {0}'],
[', valeur {0}', ', value {0}', ', Wert {0}', ', valor {0}', ', valore {0}', ', valor {0}'],
['Supprimer cette séance', 'Delete this session', 'Diese Einheit löschen', 'Borrar esta sesión', 'Elimina questa sessione', 'Apagar esta sessão'],
['Supprimer cette séance ?', 'Delete this session?', 'Diese Einheit löschen?', '¿Borrar esta sesión?', 'Eliminare questa sessione?', 'Apagar esta sessão?'],
['Changer de cible efface les coups de la séance en cours. Continuer ?', 'Changing the target clears the shots of the current session. Continue?', 'Ein Wechsel der Scheibe löscht die Schüsse der laufenden Einheit. Weiter?', 'Cambiar de blanco borra los disparos de la sesión en curso. ¿Continuar?', 'Cambiare bersaglio cancella i colpi della sessione in corso. Continuare?', 'Mudar de alvo apaga os tiros da sessão em curso. Continuar?'],
['Aucun coup dans la séance.', 'No shots in the session.', 'Keine Schüsse in der Einheit.', 'Ningún disparo en la sesión.', 'Nessun colpo nella sessione.', 'Nenhum tiro na sessão.'],
['Effacer tous les coups de la séance en cours ?', 'Clear all shots of the current session?', 'Alle Schüsse der laufenden Einheit löschen?', '¿Borrar todos los disparos de la sesión en curso?', 'Cancellare tutti i colpi della sessione in corso?', 'Apagar todos os tiros da sessão em curso?'],
['Mon annonce', 'Shot calling', 'Schussansage', 'Anuncio del disparo', 'Chiamata del colpo', 'Anúncio do tiro'],
['Cible : {0} · étape {1} (« {2} »)', 'Target: {0} · stage {1} (“{2}”)', 'Scheibe: {0} · Stufe {1} („{2}“)', 'Blanco: {0} · etapa {1} («{2}»)', 'Bersaglio: {0} · livello {1} («{2}»)', 'Alvo: {0} · etapa {1} («{2}»)'],
['{0} coups, {1} annoncés', '{0} shots, {1} called', '{0} Schüsse, {1} angesagt', '{0} disparos, {1} anunciados', '{0} colpi, {1} chiamati', '{0} tiros, {1} anunciados'],
['Annonces justes : {0} %', 'Correct calls: {0}%', 'Richtige Ansagen: {0} %', 'Anuncios correctos: {0} %', 'Chiamate giuste: {0} %', 'Anúncios certos: {0} %'],
['Écart moyen annonce / impact : {0} mm', 'Average call / shot gap: {0} mm', 'Mittlerer Abstand Ansage / Treffer: {0} mm', 'Desviación media anuncio / impacto: {0} mm', 'Scarto medio chiamata / colpo: {0} mm', 'Desvio médio anúncio / impacto: {0} mm'],
['Valeur exacte : {0} %', 'Exact value: {0}%', 'Exakter Wert: {0} %', 'Valor exacto: {0} %', 'Valore esatto: {0} %', 'Valor exato: {0} %'],
['Tendance : impacts {0} mm {1}, {2} mm {3} des annonces', 'Trend: shots {0} mm {1}, {2} mm {3} than the calls', 'Tendenz: Treffer {0} mm {1}, {2} mm {3} als die Ansagen', 'Tendencia: impactos {0} mm {1}, {2} mm {3} que los anuncios', 'Tendenza: colpi {0} mm {1}, {2} mm {3} rispetto alle chiamate', 'Tendência: impactos {0} mm {1}, {2} mm {3} do que os anúncios'],
['(en cours)', '(in progress)', '(laufend)', '(en curso)', '(in corso)', '(em curso)'],
['sans annonce', 'no call', 'ohne Ansage', 'sin anuncio', 'senza chiamata', 'sem anúncio']
];
var D = {}; TR.forEach(function (r) { D[r[0]] = r; });
function P(s, n) { return s.replace(/\((s|e)\)/g, n > 1 ? '$1' : '').replace('Schuss/Schüsse', n > 1 ? 'Schüsse' : 'Schuss').replace(/(colp|punt)o\/i/g, n > 1 ? '$1i' : '$1o'); }
function T(fr) { var a = arguments, r = D[fr], s = (LI && r && r[LI]) || fr; return s.replace(/\{(\d)\}/g, function (_, k) { var v = a[+k + 1]; return v == null ? '' : v; }); }
var DEC = LI === 1 ? '.' : ',';
function nf(n, d) { return (d == null ? n.toFixed(1) : n.toFixed(d)).replace('.', DEC); }
function pc(n) { return LI === 1 ? n + '%' : n + ' %'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function get(k, d) { try { var x = localStorage.getItem(k); return x === null ? d : JSON.parse(x); } catch (e) { return d; } }
function set(k, x) { try { localStorage.setItem(k, JSON.stringify(x)); } catch (e) {} }

/* Cartons ISSF (règle 6.3.4) : diamètres en mm */
var TG = { p10: { n: 'Pistolet 10 m', ten: 11.5, step: 16, black: 59.5, last: 1, cal: 4.5, card: 170, inner: 5, lw: 0.2 },
  p50: { n: 'Pistolet 25 m précision / 50 m', ten: 50, step: 50, black: 200, last: 1, cal: 5.6, card: 550, inner: 25, lw: 0.5 },
  vo: { n: 'Pistolet vitesse 25 m', ten: 100, step: 80, black: 500, last: 5, cal: 5.6, card: 550, inner: 50, lw: 1 },
  c10: { n: 'Carabine 10 m', ten: 0.5, step: 5, black: 30.5, last: 1, cal: 4.5, card: 80, inner: 0, lw: 0.15 } };
var LV = { 1: 'Haut ou bas', 2: 'Haut, bas, gauche ou droite', 3: 'Le quart de cible', 4: 'L’heure', 5: 'L’heure et la valeur' };
var LVS = { 1: 'Haut / bas', 2: '4 directions', 3: 'Quart', 4: 'Heure', 5: 'Heure + valeur' };
var TAGS = { bon: 'Bon lâcher', doigt: 'Coup de doigt', poignet: 'Poignet', regard: 'Regard parti', tenue: 'Pas de tenue', serrage: 'Serrage de crosse', bois: 'Doigt de bois', bras: 'Instabilité du bras', corps: 'Instabilité du corps', nsp: 'Ressenti flou' };
var PD = { 3: 'à 3 heures près', 2: 'à 2 heures près', 1: 'à 1 heure près', 0: 'à l’heure exacte' };
var PV = { 3: 'à 3 points près', 2: 'à 2 points près', 1: 'à 1 point près', 0: 'valeur exacte' };
var PDS = { 3: '3 h', 2: '2 h', 1: '1 h', 0: 'Exacte' }, PVS = { 3: '3 pts', 2: '2 pts', 1: '1 pt', 0: 'Exacte' };
function pdv(x, d) { return x == null ? d : x; }
function rule(l, pd, pv) {
  var R = { 1: 'Juste si l’impact est du même côté (haut ou bas) que l’annonce.', 2: 'Juste si l’impact part dans la même direction principale (haut, bas, gauche ou droite).', 3: 'Juste si l’impact est dans le même quart de cible (haut-gauche, haut-droite…).' };
  if (l < 4) return T(R[l]);
  var s = pd === 0 ? T('Juste si l’impact est dans la même heure que l’annonce (annonce « 9 h » : 9 h).') : T('Juste si l’impact est à {0} h au plus de l’annonce (annonce « 9 h » : de {1} h à {2} h).', pd, (9 - pd + 11) % 12 + 1, (9 + pd - 1) % 12 + 1);
  if (l === 5) s += pv === 0 ? T(' Et la valeur doit être la même que celle annoncée.') : P(T(' Et la valeur doit être à {0} point(s) au plus de celle annoncée.', pv), pv);
  return s;
}
function precTxt(o) { return o.l >= 4 ? T(' · direction {0}', T(PD[pdv(o.pd, 1)])) + (o.l === 5 ? T(', valeur {0}', T(PV[pdv(o.pv, 1)])) : '') : ''; }

var cur = get('mts-annonce-cur', null);
if (!cur || !cur.shots) cur = { t: 'p10', l: 1, pd: 1, pv: 1, name: '', start: Date.now(), shots: [] };
if (cur.pd == null) cur.pd = 1; if (cur.pv == null) cur.pv = 1; if (!TG[cur.t]) cur.t = 'p10';
var hist = get('mts-annonce-hist', []);
var pend = null, zoom = false, big = false;
function save() { set('mts-annonce-cur', cur); }

/* ---------- géométrie ---------- */
function C() { return TG[cur.t]; }
function Rmax() { var c = C(); return c.ten / 2 + (10 - c.last) * c.step / 2; }
function Rview() { var c = C(); return zoom ? (c.ten / 2 + 4 * c.step / 2) : Math.min(c.card / 2, Rmax() * 1.2); }
function val(p) { var c = C(), d = Math.sqrt(p.x * p.x + p.y * p.y) - c.cal / 2; for (var n = 10; n >= c.last; n--) { if (d <= (c.ten + (10 - n) * c.step) / 2) return n; } return 0; }
function hour(p) { var a = Math.atan2(p.x, p.y) * 180 / Math.PI; if (a < 0) a += 360; var h = Math.round(a / 30) % 12; return h === 0 ? 12 : h; }
function hdiff(a, b) { var d = Math.abs(a - b) % 12; return Math.min(d, 12 - d); }
function dir4(p) { return Math.abs(p.x) > Math.abs(p.y) ? (p.x > 0 ? 'droite' : 'gauche') : (p.y > 0 ? 'haut' : 'bas'); }
function quad(p) { return (p.y >= 0 ? 'haut' : 'bas') + '-' + (p.x >= 0 ? 'droite' : 'gauche'); }
function desc(p, l) { if (!p) return '—'; var v = val(p); if (v === 10) return T('10 (centre)');
  if (l <= 1) return T(p.y >= 0 ? 'haut' : 'bas') + ' · ' + v; if (l === 2) return T(dir4(p)) + ' · ' + v; if (l === 3) return T(quad(p)) + ' · ' + v; return T('{0} à {1} h', v, hour(p)); }
function arrow(p, col) { if (!p) return ''; var a = Math.atan2(p.x, p.y) * 180 / Math.PI;
  if (val(p) === 10) return '<svg class="arr" viewBox="-6 -6 12 12" aria-hidden="true"><circle r="3.2" fill="' + col + '"/></svg>';
  return '<svg class="arr" viewBox="-6 -6 12 12" aria-hidden="true"><g transform="rotate(' + a.toFixed(0) + ')"><line x1="0" y1="4.5" x2="0" y2="-3" stroke="' + col + '" stroke-width="1.6" stroke-linecap="round"/><path d="M-3.2 -1.2 L0 -5 L3.2 -1.2 Z" fill="' + col + '"/></g></svg>'; }
function judge(a, i, l) {
  if (!a) return null; var va = val(a), vi = val(i), c = C(), pd = cur.pd, pv = cur.pv, vok = Math.abs(va - vi) <= pv;
  if (va === 10 || vi === 10) { if (va === 10 && vi === 10) return true; var dx = a.x - i.x, dy = a.y - i.y; return Math.sqrt(dx * dx + dy * dy) <= c.step / 2 && (l < 5 || vok); }
  if (l === 1) return (a.y >= 0) === (i.y >= 0);
  if (l === 2) return dir4(a) === dir4(i);
  if (l === 3) return quad(a) === quad(i);
  var hok = hdiff(hour(a), hour(i)) <= pd; if (l === 4) return hok;
  return hok && vok;
}

/* ---------- structure ---------- */
function seg(id, items, on) { return '<div class="seg" id="' + id + '" role="group">' + items.map(function (x) { return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(on)) + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
root.innerHTML =
 '<div class="card set">' +
  '<div class="row top"><label class="tgtsel">' + T('Cible') + ' <select id="anT">' + ['p10', 'p50', 'vo', 'c10'].map(function (k) { return '<option value="' + k + '">' + T(TG[k].n) + '</option>'; }).join('') + '</select></label>' +
  '<a class="helpl" href="#mode-d-emploi">ⓘ ' + T('Mode d’emploi') + '</a><button type="button" id="anBig" aria-pressed="false" title="' + T('Texte, boutons, cible et repères plus grands') + '"></button></div>' +
  '<div class="fld"><span class="lab">' + T('Étape d’annonce') + '</span><div id="anLw"></div></div>' +
  '<div class="fld" id="anPDw"><span class="lab">' + T('Précision de la direction') + '</span><div id="anPDs"></div></div>' +
  '<div class="fld" id="anPVw"><span class="lab">' + T('Précision de la valeur') + '</span><div id="anPVs"></div></div>' +
  '<p class="rule" id="anRule"></p>' +
  '<label class="nm">' + T('Nom de la séance (facultatif)') + ' <input id="anN" type="text" placeholder="' + T('Ex. : entraînement du mardi') + '" autocomplete="off"></label>' +
 '</div>' +
 '<div class="two"><div class="card">' +
  '<div class="flow" aria-live="polite"><div class="fl-h" id="anNo"></div><div class="fl-p"><span id="anP1">① ' + T('Annonce') + '</span><span class="fl-sep">→</span><span id="anP2">② ' + T('Impact') + '</span></div><p id="anStep"></p></div>' +
  '<svg id="anSvg" class="tgt" viewBox="-101 -101 202 202" role="img" aria-label="' + T('Cible : touchez pour placer l’annonce puis l’impact') + '"></svg>' +
  '<div class="row"><button type="button" id="anNoA" title="' + T('Je ne sais pas où le coup est parti : pas d’annonce pour ce coup') + '">' + T('Je ne sais pas') + '</button><button type="button" id="anZoom" aria-pressed="false">' + T('Loupe') + '</button><button type="button" id="anUndo" class="undo">↶ ' + T('Annuler le dernier') + '</button></div>' +
  '<div id="anLast" aria-live="polite"></div>' +
  '<div class="tags" id="anTags" hidden><span class="muted">' + T('Ce coup-là :') + '</span>' + Object.keys(TAGS).map(function (k) { return '<button type="button" data-tag="' + k + '">' + T(TAGS[k]) + '</button>'; }).join('') + '</div>' +
 '</div><div class="card" id="anStats"><h2 id="ma-seance">' + T('Ma séance') + '</h2><div id="anEmpty" class="empty"></div><div id="anRes"><div class="kpis" id="anKpi"></div><div id="anBias"></div><svg id="anBars" class="chart" viewBox="0 0 320 110" role="img" aria-label="' + T('Annonces justes par tranche de 10 coups') + '"></svg></div><div id="anAdvice"></div>' +
  '<div class="row acts"><button type="button" class="primary" id="anEnd">' + T('Terminer et enregistrer la séance') + '</button>' +
  '<details class="exp" id="anExp"><summary>' + T('Exporter ▾') + '</summary><div class="menu"><button type="button" id="anCopy">' + T('Copier le résumé') + '</button><button type="button" id="anCsv">' + T('Fichier CSV (tableur)') + '</button><button type="button" id="anPrint">' + T('PDF / imprimer') + '</button></div></details></div>' +
  '<p class="clr"><button type="button" class="lnk" id="anClear">' + T('Effacer la séance en cours') + '</button></p>' +
 '</div></div>' +
 '<div class="card"><h2 id="coup-par-coup">' + T('Coup par coup') + '</h2><div id="anTbl"></div></div>' +
 '<div class="card" id="an-hist"><h2 id="mes-seances">' + T('Mes séances') + '</h2><p class="muted">' + T('Le pourcentage d’annonces justes de chaque séance enregistrée, à l’étape choisie ce jour-là.') + '</p><svg id="anProg" class="chart" viewBox="0 0 420 130" role="img" aria-label="' + T('Progression des annonces justes') + '"></svg><div class="hist" id="anHist"></div></div>';
var $ = function (i) { return document.getElementById(i); };

/* ---------- dessin de la cible ---------- */
var sv = $('anSvg');
function px(v) { return v * 100 / Rview(); }
function draw() {
  var c = C(), k = 100 / Rview(), hc = c.card / 2 * k, h = '';
  h += '<rect x="' + (-hc) + '" y="' + (-hc) + '" width="' + (2 * hc) + '" height="' + (2 * hc) + '" fill="#fff" stroke="#c9c3b6" stroke-width=".5"/>';
  h += '<circle r="' + (c.black / 2 * k) + '" fill="#111"/>';
  var sw = Math.max(c.lw * k, .3), fs = Math.min(c.step / 2 * k * .62, 7);
  for (var ring = c.last; ring <= 10; ring++) {
    var d = c.ten + (10 - ring) * c.step, rr = d / 2 * k, inb = d <= c.black + 0.01, col = inb ? '#fff' : '#111'; if (rr > 160) continue;
    if (ring === 10 && c.ten < 1) { h += '<circle r="' + Math.max(rr, .6) + '" fill="#fff"/>'; continue; }
    h += '<circle r="' + rr + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '"/>';
    /* chiffres de 1 à 8 seulement à droite et en bas : la cible reste lisible */
    if (ring <= 8) { var m = rr - (c.step / 4 * k); if (m < hc - fs * .4) [[m, 0], [0, m]].forEach(function (q) {
      h += '<text x="' + q[0] + '" y="' + q[1] + '" dy=".35em" font-size="' + fs + '" font-family="Arial,Helvetica,sans-serif" text-anchor="middle" fill="' + col + '">' + ring + '</text>'; }); }
  }
  if (c.inner) h += '<circle r="' + (c.inner / 2 * k) + '" fill="none" stroke="#fff" stroke-width="' + sw + '"/>';
  var last = cur.shots.length - 1, z = big ? 1.7 : 1, mr = 3.2 * z;
  cur.shots.forEach(function (s, n) { var ip = { x: px(s.i.x), y: -px(s.i.y) }, o = (n === last) ? 1 : .55;
    if (s.a) { var ap = { x: px(s.a.x), y: -px(s.a.y) }; h += '<line x1="' + ap.x + '" y1="' + ap.y + '" x2="' + ip.x + '" y2="' + ip.y + '" stroke="' + (s.ok ? '#2e7d32' : '#c41e3a') + '" stroke-width="' + (.7 * z) + '" opacity="' + o + '"/>';
      h += '<circle cx="' + ap.x + '" cy="' + ap.y + '" r="' + mr + '" fill="none" stroke="#e0601f" stroke-width="' + (1.1 * z) + '" opacity="' + o + '"/>'; }
    h += '<circle cx="' + ip.x + '" cy="' + ip.y + '" r="' + mr + '" fill="' + (s.ok === false ? '#c41e3a' : (s.ok ? '#2e7d32' : '#8a94a3')) + '" stroke="#fff" stroke-width="' + (.6 * z) + '" opacity="' + o + '"/>';
    if (n === last) h += '<text x="' + (ip.x + mr + 1.3) + '" y="' + (ip.y - mr) + '" font-size="' + (6 * z) + '" font-weight="700" fill="#e0601f" stroke="#fff" stroke-width="' + (.5 * z) + '" paint-order="stroke">' + (n + 1) + '</text>'; });
  if (pend && !pend.none) { var pp = { x: px(pend.x), y: -px(pend.y) }; h += '<circle cx="' + pp.x + '" cy="' + pp.y + '" r="' + (4 * z) + '" fill="rgba(224,96,31,.25)" stroke="#e0601f" stroke-width="' + (1.4 * z) + '"/><text x="' + (pp.x + 5 * z) + '" y="' + (pp.y - 4 * z) + '" font-size="' + (6 * z) + '" font-weight="700" fill="#e0601f" stroke="#fff" stroke-width="' + (.5 * z) + '" paint-order="stroke">A</text>'; }
  sv.innerHTML = h;
  $('anNo').textContent = T('Coup n° {0}', cur.shots.length + 1);
  $('anP1').className = pend ? 'done' : 'on'; $('anP2').className = pend ? 'on' : '';
  $('anStep').textContent = pend ? (pend.none ? T('Pas d’annonce pour ce coup : touchez l’impact réel.') : T('Regardez maintenant la cible et touchez l’impact réel.')) : T('Sans regarder la cible, touchez l’endroit où vous pensez que le coup est parti.');
  $('anStep').parentNode.classList.toggle('imp', !!pend);
  $('anNoA').hidden = !!pend;
}
sv.addEventListener('click', function (e) { var p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var q = p.matrixTransform(sv.getScreenCTM().inverse());
  var pt = { x: +(q.x * Rview() / 100).toFixed(1), y: +(-q.y * Rview() / 100).toFixed(1) };
  if (!pend) { pend = pt; draw(); return; }
  var a = pend.none ? null : pend, s = { a: a, i: pt, tags: [] }; s.ok = judge(a, pt, cur.l); cur.shots.push(s); pend = null; save(); render(); });
$('anNoA').addEventListener('click', function () { pend = { none: true }; draw(); });
$('anUndo').addEventListener('click', function () { if (pend) pend = null; else { cur.shots.pop(); save(); } render(); });
function applyBig() { big = document.documentElement.classList.contains('mts-big'); $('anBig').setAttribute('aria-pressed', big); $('anBig').textContent = T(big ? '🔍 Affichage normal' : '🔍 Grand affichage'); draw(); }
$('anBig').addEventListener('click', function () { if (window.mtsBig) window.mtsBig.set(!big); else { document.documentElement.classList.toggle('mts-big'); applyBig(); } });
document.addEventListener('mts-big', applyBig);
$('anZoom').addEventListener('click', function () { zoom = !zoom; this.setAttribute('aria-pressed', zoom); draw(); });
root.querySelectorAll('#anTags button').forEach(function (b) { b.addEventListener('click', function () { var s = cur.shots[cur.shots.length - 1]; if (!s) return;
  var t = b.dataset.tag, i = s.tags.indexOf(t); if (i < 0) s.tags.push(t); else s.tags.splice(i, 1); save(); render(); }); });

/* ---------- statistiques ---------- */
function stats(sh) { var r = { n: sh.length, ann: 0, ok: 0, dist: 0, bx: 0, by: 0, va: 0, vi: 0, veq: 0, none: 0 };
  sh.forEach(function (s) { var vi = val(s.i); r.vi += vi; if (!s.a) { r.none++; return; }
    r.ann++; if (s.ok) r.ok++; var dx = s.i.x - s.a.x, dy = s.i.y - s.a.y; r.dist += Math.sqrt(dx * dx + dy * dy); r.bx += dx; r.by += dy; var va = val(s.a); r.va += va; if (va === vi) r.veq++; });
  if (r.ann) { r.pct = Math.round(100 * r.ok / r.ann); r.dist /= r.ann; r.bx /= r.ann; r.by /= r.ann; }
  return r; }
function settings() {
  $('anT').value = cur.t; $('anN').value = cur.name || '';
  $('anLw').innerHTML = seg('anL', [1, 2, 3, 4, 5].map(function (n) { return [n, '<b>' + n + '</b><small>' + T(LVS[n]) + '</small>']; }), cur.l);
  $('anPDs').innerHTML = seg('anPD', [3, 2, 1, 0].map(function (n) { return [n, T(PDS[n])]; }), cur.pd);
  $('anPVs').innerHTML = seg('anPV', [3, 2, 1, 0].map(function (n) { return [n, T(PVS[n])]; }), cur.pv);
  $('anPDw').hidden = cur.l < 4; $('anPVw').hidden = cur.l < 5;
  $('anRule').innerHTML = '<b>' + T('Étape {0}', cur.l) + ' · ' + T(LV[cur.l]) + '</b> — ' + rule(cur.l, cur.pd, cur.pv);
  [['anL', 'l'], ['anPD', 'pd'], ['anPV', 'pv']].forEach(function (x) { $(x[0]).querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () {
    cur[x[1]] = +b.dataset.v; cur.shots.forEach(function (s) { s.ok = judge(s.a, s.i, cur.l); }); save(); render(); }); }); });
}
function render() {
  settings(); draw();
  var c = C(), st = stats(cur.shots), last = cur.shots[cur.shots.length - 1], L = $('anLast');
  if (last) { var v = last.ok === null ? '<span class="na">' + T('Pas d’annonce') + '</span>' : (last.ok ? '<span class="ok">' + T('Annonce juste ✓') + '</span>' : '<span class="ko">' + T('Annonce fausse ✗') + '</span>');
    L.innerHTML = '<div class="verdict">' + v + ' — ' + T('annoncé : {0} · réel : {1}', desc(last.a, cur.l), desc(last.i, cur.l)) + (last.a ? T(' · écart {0} mm', nf(Math.hypot(last.i.x - last.a.x, last.i.y - last.a.y))) : '') + '</div>';
    $('anTags').hidden = false; root.querySelectorAll('#anTags button').forEach(function (b) { b.classList.toggle('on', last.tags.indexOf(b.dataset.tag) >= 0); }); }
  else { L.innerHTML = ''; $('anTags').hidden = true; }
  var has = cur.shots.length > 0;
  $('anEmpty').hidden = has; $('anEmpty').textContent = T('Vos résultats s’afficheront ici dès le premier coup.'); $('anRes').hidden = !has;
  $('anEnd').disabled = !has; $('anClear').parentNode.hidden = !has;
  var k = ''; function kp(v, t) { k += '<div class="kpi"><b>' + v + '</b><span>' + T(t) + '</span></div>'; }
  kp(st.n, 'coups'); kp(st.ann ? pc(st.pct) : '—', 'annonces justes'); kp(st.ann ? nf(st.dist) + ' mm' : '—', 'écart moyen');
  kp(st.ann ? pc(Math.round(100 * st.veq / st.ann)) : '—', 'valeur exacte'); kp(st.ann ? nf(st.va / st.ann, 2) : '—', 'valeur annoncée (moy.)'); kp(st.n ? nf(st.vi / st.n, 2) : '—', 'valeur réelle (moy.)');
  $('anKpi').innerHTML = k;
  var b = '';
  if (st.ann >= 3) { var bl = Math.hypot(st.bx, st.by);
    b = '<p><b>' + T('Tendance :') + '</b> ' + T('vos impacts tombent en moyenne <b>{0} mm {1}</b> et <b>{2} mm {3}</b> que vos annonces.', nf(Math.abs(st.by)), T(st.by >= 0 ? 'plus haut' : 'plus bas'), nf(Math.abs(st.bx)), T(st.bx >= 0 ? 'plus à droite' : 'plus à gauche')) + '</p>';
    if (st.ann >= 5 && bl >= c.step / 2 && bl >= 0.6 * st.dist) b += '<div class="tip">' + T('<b>Un écart toujours dans le même sens</b> (plus d’une demi-zone) : votre annonce est sans doute bonne, c’est le réglage qu’il faut revoir.') + ' <a href="reglage-clics.html">' + T('Mes clics de réglage →') + '</a></div>'; }
  if (st.none) b += '<p class="muted">' + P(T('{0} coup(s) sans annonce (« Je ne sais pas »).', st.none), st.none) + '</p>';
  var tg = ''; Object.keys(TAGS).forEach(function (t) { var s = cur.shots.filter(function (x) { return x.a && x.tags.indexOf(t) >= 0; }); if (s.length) tg += '<li>' + P(T('{0} : {1} % justes ({2} coup(s))', T(TAGS[t]), Math.round(100 * s.filter(function (x) { return x.ok; }).length / s.length), s.length), s.length) + '</li>'; });
  if (tg) b += '<p><b>' + T('Selon vos notes :') + '</b></p><ul style="margin:0;padding-left:1.2rem">' + tg + '</ul>';
  $('anBias').innerHTML = b;
  var sl = []; for (var i = 0; i < cur.shots.length; i += 10) { var p = stats(cur.shots.slice(i, i + 10)); if (p.ann) sl.push({ lab: (i + 1) + '-' + Math.min(i + 10, cur.shots.length), v: p.pct }); }
  var g = '<line x1="30" y1="10" x2="310" y2="10" stroke="var(--line)" stroke-dasharray="3 3"/><text x="2" y="14" font-size="9" fill="var(--mut)">' + pc(100) + '</text><line x1="30" y1="26" x2="310" y2="26" stroke="#2e7d32" stroke-dasharray="2 3"/><text x="2" y="30" font-size="9" fill="#2e7d32">' + pc(80) + '</text><line x1="30" y1="90" x2="310" y2="90" stroke="var(--line)"/>';
  if (sl.length) { var w = Math.min(48, 260 / sl.length); sl.forEach(function (s, n) { var x = 34 + n * (w + 6), hh = s.v * 0.8; g += '<rect x="' + x + '" y="' + (90 - hh) + '" width="' + w + '" height="' + hh + '" rx="3" fill="' + (s.v >= 80 ? '#2e7d32' : '#e0601f') + '"/><text x="' + (x + w / 2) + '" y="' + (86 - hh) + '" font-size="9" text-anchor="middle" fill="var(--txt)">' + pc(s.v) + '</text><text x="' + (x + w / 2) + '" y="103" font-size="8" text-anchor="middle" fill="var(--mut)">' + s.lab + '</text>'; }); }
  $('anBars').innerHTML = g; $('anBars').style.display = sl.length ? '' : 'none';
  var ad = '', finer = cur.l === 5 && (cur.pd > 0 || cur.pv > 0);
  if (st.ann >= 20 && st.pct >= 80 && finer) ad = '<div class="tip">' + T('<b>Bravo : {0} % d’annonces justes sur {1} coups.</b> Resserrez la précision : {2}.', st.pct, st.ann, cur.pd > 0 ? T('direction « {0} »', T(PD[cur.pd - 1])) : T('valeur « {0} »', T(PV[cur.pv - 1]))) + '</div>';
  else if (st.ann >= 20 && st.pct >= 80) ad = '<div class="tip">' + (cur.l < 5 ? T('<b>Bravo : {0} % d’annonces justes sur {1} coups.</b> Vous pouvez passer à l’étape {2} : « {3} ».', st.pct, st.ann, cur.l + 1, T(LV[cur.l + 1])) : T('<b>{0} % à l’étape la plus fine :</b> votre annonce est un vrai outil d’analyse. Gardez-la à chaque coup, en match aussi.', st.pct)) + '</div>';
  else if (st.ann >= 10 && st.pct < 50) ad = '<div class="tip">' + T('<b>Moins d’une annonce sur deux est juste.</b> Revenez à une étape plus simple, et concentrez-vous sur l’image du guidon au départ du coup plutôt que sur le score.') + '</div>';
  $('anAdvice').innerHTML = ad;
  var tb = ''; cur.shots.forEach(function (s, n) {
    tb = '<tr><td data-l="#">' + (n + 1) + '</td><td data-l="' + T('Annonce') + '">' + arrow(s.a, '#e0601f') + desc(s.a, cur.l) + '</td><td data-l="' + T('Impact') + '">' + arrow(s.i, 'currentColor') + desc(s.i, cur.l) + '</td><td data-l="' + T('Écart') + '">' + (s.a ? nf(Math.hypot(s.i.x - s.a.x, s.i.y - s.a.y)) + ' mm' : '—') + '</td><td data-l="' + T('Verdict') + '">' + (s.ok === null ? '<span class="na">—</span>' : (s.ok ? '<span class="ok">' + T('juste') + '</span>' : '<span class="ko">' + T('fausse') + '</span>')) + '</td><td data-l="' + T('Note') + '">' + s.tags.map(function (t) { return T(TAGS[t] || t); }).join(', ') + '</td></tr>' + tb; });
  $('anTbl').innerHTML = tb ? '<div class="tblw"><table><thead><tr><th>#</th><th>' + T('Annonce') + '</th><th>' + T('Impact') + '</th><th>' + T('Écart') + '</th><th>' + T('Verdict') + '</th><th>' + T('Note') + '</th></tr></thead><tbody>' + tb + '</tbody></table></div>' : '<p class="muted">' + T('Aucun coup pour l’instant.') + '</p>';
  renderHist();
}
function dstr(d) { try { return new Date(d).toLocaleDateString(LOC); } catch (e) { return ''; } }
function renderHist() {
  var H = $('anHist'), h = ''; hist.slice().reverse().forEach(function (s, n) { var idx = hist.length - 1 - n;
    h += '<div><span><b>' + dstr(s.date) + '</b> · ' + esc(s.name || T((TG[s.t] || TG.p10).n)) + ' · ' + T('étape {0}', s.l) + precTxt(s) + '</span><span>' + T('{0} coups · <b>{1}</b> justes · écart {2}', s.n, s.pct == null ? '—' : pc(s.pct), s.dist == null ? '—' : nf(s.dist) + ' mm') + ' <button type="button" data-del="' + idx + '" title="' + T('Supprimer cette séance') + '" aria-label="' + T('Supprimer cette séance') + '">✕</button></span></div>'; });
  H.innerHTML = h || '<p class="muted">' + T('Aucune séance enregistrée pour l’instant : touchez « Terminer et enregistrer la séance » à la fin de votre entraînement.') + '</p>';
  H.querySelectorAll('[data-del]').forEach(function (b) { b.addEventListener('click', function () { if (confirm(T('Supprimer cette séance ?'))) { hist.splice(+b.dataset.del, 1); set('mts-annonce-hist', hist); renderHist(); } }); });
  var P = $('anProg'), pts = hist.filter(function (s) { return s.pct != null; });
  P.style.display = pts.length ? '' : 'none'; if (!pts.length) return;
  var g = '<line x1="34" y1="12" x2="410" y2="12" stroke="var(--line)" stroke-dasharray="3 3"/><text x="2" y="16" font-size="9" fill="var(--mut)">' + pc(100) + '</text><line x1="34" y1="31.6" x2="410" y2="31.6" stroke="#2e7d32" stroke-dasharray="2 3"/><text x="2" y="35" font-size="9" fill="#2e7d32">' + pc(80) + '</text><line x1="34" y1="110" x2="410" y2="110" stroke="var(--line)"/><text x="2" y="113" font-size="9" fill="var(--mut)">' + pc(0) + '</text>';
  var step = pts.length > 1 ? 370 / (pts.length - 1) : 0, d = '';
  pts.forEach(function (s, n) { var x = pts.length > 1 ? 36 + n * step : 220, y = 110 - s.pct * 0.98; d += (n ? 'L' : 'M') + x + ' ' + y; g += '<circle cx="' + x + '" cy="' + y + '" r="3.5" fill="#e0601f"><title>' + dstr(s.date) + ' · ' + T('étape {0}', s.l) + ' · ' + pc(s.pct) + '</title></circle><text x="' + x + '" y="' + (y - 7) + '" font-size="8" text-anchor="middle" fill="var(--txt)">' + pc(s.pct) + '</text>'; });
  P.innerHTML = '<path d="' + d + '" fill="none" stroke="#e0601f" stroke-width="1.6"/>' + g;
}
function summary() { var st = stats(cur.shots), c = C();
  var t = T('Mon annonce') + ' – ' + (cur.name || T(c.n)) + ' – ' + dstr(cur.start) + '\n' + T('Cible : {0} · étape {1} (« {2} »)', T(c.n), cur.l, T(LV[cur.l])) + precTxt(cur) + '\n' + T('{0} coups, {1} annoncés', st.n, st.ann);
  if (st.ann) t += '\n' + T('Annonces justes : {0} %', st.pct) + '\n' + T('Écart moyen annonce / impact : {0} mm', nf(st.dist)) + '\n' + T('Valeur exacte : {0} %', Math.round(100 * st.veq / st.ann)) + '\n' + T('Tendance : impacts {0} mm {1}, {2} mm {3} des annonces', nf(Math.abs(st.by)), T(st.by >= 0 ? 'plus haut' : 'plus bas'), nf(Math.abs(st.bx)), T(st.bx >= 0 ? 'plus à droite' : 'plus à gauche'));
  return t + '\n' + location.href.split('#')[0]; }

/* ---------- réglages et actions ---------- */
$('anT').addEventListener('change', function () { if (cur.shots.length && !confirm(T('Changer de cible efface les coups de la séance en cours. Continuer ?'))) { this.value = cur.t; return; } cur.t = this.value; cur.shots = []; pend = null; save(); render(); });
$('anN').addEventListener('input', function () { cur.name = this.value; save(); });
$('anEnd').addEventListener('click', function () { if (!cur.shots.length) { alert(T('Aucun coup dans la séance.')); return; }
  var st = stats(cur.shots); hist.push({ date: cur.start, name: cur.name, t: cur.t, l: cur.l, pd: cur.pd, pv: cur.pv, n: st.n, pct: st.ann ? st.pct : null, dist: st.ann ? +st.dist.toFixed(1) : null, shots: cur.shots });
  set('mts-annonce-hist', hist); cur = { t: cur.t, l: cur.l, pd: cur.pd, pv: cur.pv, name: '', start: Date.now(), shots: [] }; pend = null; save(); render();
  $('an-hist').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
$('anClear').addEventListener('click', function () { if (cur.shots.length && !confirm(T('Effacer tous les coups de la séance en cours ?'))) return; cur.shots = []; cur.start = Date.now(); pend = null; save(); render(); });
function closeExp() { $('anExp').open = false; }
document.addEventListener('click', function (e) { if (!$('anExp').contains(e.target)) closeExp(); });
$('anPrint').addEventListener('click', function () { closeExp(); window.print(); });
$('anCopy').addEventListener('click', function () { var t = summary(), b = this; function ok() { b.textContent = T('Copié ✓'); setTimeout(function () { b.textContent = T('Copier le résumé'); closeExp(); }, 1300); }
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { prompt(T('Copiez le résumé :'), t); }); else prompt(T('Copiez le résumé :'), t); });
$('anCsv').addEventListener('click', function () { closeExp();
  var rows = [['seance', 'date', 'cible', 'etape', 'precision_direction', 'precision_valeur', 'coup', 'annonce_x_mm', 'annonce_y_mm', 'annonce_valeur', 'annonce_heure', 'impact_x_mm', 'impact_y_mm', 'impact_valeur', 'impact_heure', 'ecart_mm', 'verdict', 'notes']];
  function add(s, name, date, t, l) { var pd = l >= 4 ? T(PD[pdv(s.pd, 1)]) : '', pv = l === 5 ? T(PV[pdv(s.pv, 1)]) : '', keep = cur.t; cur.t = t;
    s.shots.forEach(function (x, n) { rows.push([name, new Date(date).toISOString().slice(0, 10), T(TG[t].n), l, pd, pv, n + 1, x.a ? x.a.x : '', x.a ? x.a.y : '', x.a ? val(x.a) : '', x.a ? hour(x.a) : '', x.i.x, x.i.y, val(x.i), hour(x.i), x.a ? Math.hypot(x.i.x - x.a.x, x.i.y - x.a.y).toFixed(1) : '', x.ok === null ? T('sans annonce') : (x.ok ? T('juste') : T('fausse')), (x.tags || []).map(function (g) { return T(TAGS[g] || g); }).join(', ')]); });
    cur.t = keep; }
  hist.forEach(function (h) { add(h, h.name || '', h.date, h.t, h.l); }); if (cur.shots.length) add(cur, (cur.name || '') + ' ' + T('(en cours)'), cur.start, cur.t, cur.l);
  var sep = LI === 1 ? ',' : ';';
  var csv = '﻿' + rows.map(function (r) { return r.map(function (v) { v = String(v); if (LI !== 1) v = v.replace(/^(-?\d+)\.(\d+)$/, '$1,$2'); return (v.indexOf(sep) >= 0 || /["\n]/.test(v)) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(sep); }).join('\n');
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = 'mon-annonce.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); });
render(); applyBig();
})();
