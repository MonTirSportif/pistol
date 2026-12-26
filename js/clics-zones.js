/* Page « Mes clics de réglage » : combien de clics pour une zone ? 6 langues (TX)
   Conteneurs : <div id="clics-zones"></div> (l'outil) et <div id="clics-zones-anim"></div> (l'animation parlée, à charger après js/tuto-anime.js).
   Une zone = la distance d'un cercle au suivant. Clics = zones x taille d'une zone / valeur d'un clic.
   La cible et la valeur d'un clic restent les mêmes que dans le calculateur en mm de la page (champs rcT et rcV).
   Voix : js/voix-commune.js (zone #czOut) ; l'animation a sa propre voix. */
(function () {
  'use strict';
  var C = 'currentColor', A = 'var(--mts-lien,var(--acc,#2c6fb7))', R = '#e5473d', V = '#1f8a4c';
  /* textes : fr d'abord ; même structure dans les 6 langues. cl et zn : [singulier, pluriel] ; s : [titre, [phrases]], même nombre de phrases par scène */
  var TX = {
    fr: { ci: ['Pistolet 10 m', 'Pistolet 25 m précision', 'Pistolet 25 m vitesse', 'Pistolet 50 m', 'Carabine 10 m', 'Carabine 50 m'], spn: 'Pardini SP ou HP (25 m)',
      /* cm : armes dont le clic n'a pas la même valeur en hauteur et sur le côté (Morini) */
      cm: { n: ['Morini CM 200EI ou CM 162 (10 m)', 'Morini CM 22M (25 m)'], vis: ['vis 1, sens horaire ↻', 'vis 1, sens antihoraire ↺', 'vis 2, sens antihoraire ↺', 'vis 2, sens horaire ↻'], val: 'Valeur d’un clic en hauteur (mm à la cible)', un: 'Un clic', h: 'en hauteur', c: 'sur le côté', col: ['Clics hauteur', 'Clics côté'], mm: 'Le calculateur en millimètres, en haut de page, n’utilise qu’une valeur à la fois : faites-y un calcul pour la hauteur, puis un pour le côté.' },
      pv: ['vis de hauteur, sens horaire ↻', 'vis de hauteur, sens antihoraire ↺', 'vis latérale, sens antihoraire ↺', 'vis latérale, sens horaire ↻'], sv: ['vis de hauteur, vers H', 'vis de hauteur, vers T', 'vis latérale, vers R', 'vis latérale, vers L'],
      cl: ['clic', 'clics'], zn: ['zone', 'zones'], arme: 'Mon arme', autre: 'Autre arme', cible: 'Cible', val: 'Valeur d’un clic (mm à la cible)', ex: 'ex. 1,5',
      q1: 'Où est le centre de votre groupement ?', q1b: 'Touchez la cible, ou comptez avec les flèches : une demi-zone par appui.', pad: ['Haut', 'Bas', 'Gauche', 'Droite'], pada: ['Une demi-zone plus haut', 'Une demi-zone plus bas', 'Une demi-zone plus à gauche', 'Une demi-zone plus à droite'],
      q2: 'Les clics à donner', film: 'Voir les clics', stop: 'Arrêter', revoir: 'Revoir les clics', raz: 'Remettre au centre', memo: 'Mon aide-mémoire', trop: ['trop haut', 'trop bas', 'trop à droite', 'trop à gauche'], et: ' et ', grp: 'Groupement', ctr: 'au centre',
      une: 'Une zone', ind: 'Indiquez la valeur d’un clic', indb: 'elle est dans la notice de votre arme, ou se mesure avec le <a href="#calibrage">calibrage</a>.', indc: 'pour obtenir le nombre de clics.', cap: 'un clic', col: ['Zones', 'Écart', 'Clics'], vide: 'Le tableau s’affiche dès que la valeur d’un clic est connue.', rien: 'Le groupement est au centre : rien à régler.',
      demi: 'moins d’un demi-clic d’écart', chg: 'rien à changer', hd: ['Hausse', 'Dérive'], vers: ['vers le <strong>bas</strong> ↓', 'vers le <strong>haut</strong> ↑', 'vers la <strong>gauche</strong> ←', 'vers la <strong>droite</strong> →'], calc: 'Le calcul', hc: ['Hauteur', 'Côté'], donc: 'donc', dep: 'Départ', sur: 'sur', regle: 'Réglé en',
      a10: 'à 10 m', bar: ['Pistolet 10 m', '25 m précision, 50 m', '25 m vitesse'], centre: 'le centre', ea: 'et', titre: 'Des zones aux clics, en 5 étapes', note: 'Exemple : pistolet à 10 m, un clic = 1,8 mm. La voix se règle dans « La voix », en bas de page.',
      s: [
        ['Sécurité d’abord', ['Avant de toucher aux vis, déchargez l’arme et gardez le canon vers les cibles.']],
        ['Une zone, qu’est-ce que c’est ?', ['Une zone, c’est la distance d’un cercle au suivant.', 'Au pistolet à 10 mètres, une zone mesure 8 millimètres.', 'Sur la cible de précision, à 25 et 50 mètres, elle mesure 25 millimètres. Sur la cible de vitesse, 40 millimètres.']],
        ['Combien de clics pour une zone ?', ['Un clic déplace toujours l’impact de la même distance. Dans notre exemple, 1,8 millimètre à 10 mètres.', 'Avançons clic par clic. Après 4 clics, la zone est presque franchie.', '8 divisé par 1,8 : une zone vaut 4,4 clics.']],
        ['Comptez les zones', ['Repérez le centre du groupement, pas un coup isolé.', 'En hauteur, comptez les zones jusqu’au centre de la cible. Ici, 2 zones trop haut.', 'Faites pareil sur le côté. Ici, 1 zone trop à droite.']],
        ['Calculez les clics', ['En hauteur : 2 fois 8, 16 millimètres. 16 divisé par 1,8, cela fait 8,9 : donnez 9 clics.', 'Sur le côté : 8 divisé par 1,8, cela fait 4,4 : donnez 4 clics.', 'Arrondissez au clic le plus proche, une fois le calcul fini.']],
        ['Donnez les clics', ['La hauteur d’abord : 9 clics, hausse vers le bas. Le groupement descend.', 'Le côté ensuite : 4 clics, hausse vers la gauche. Le groupement va à gauche.', 'Tirez cinq coups de contrôle, puis notez les clics dans votre carnet.']]] },
    en: { ci: ['10 m pistol', '25 m precision pistol', '25 m rapid fire pistol', '50 m pistol', '10 m rifle', '50 m rifle'], spn: 'Pardini SP or HP (25 m)',
      cm: { n: ['Morini CM 200EI or CM 162 (10 m)', 'Morini CM 22M (25 m)'], vis: ['screw 1, clockwise ↻', 'screw 1, anticlockwise ↺', 'screw 2, anticlockwise ↺', 'screw 2, clockwise ↻'], val: 'Value of one height click (mm at the target)', un: 'One click', h: 'in height', c: 'to the side', col: ['Height clicks', 'Side clicks'], mm: 'The millimetre calculator at the top of the page uses only one value at a time: do one calculation for the height, then one for the side.' },
      pv: ['height screw, clockwise ↻', 'height screw, anticlockwise ↺', 'side screw, anticlockwise ↺', 'side screw, clockwise ↻'], sv: ['height screw, towards H', 'height screw, towards T', 'side screw, towards R', 'side screw, towards L'],
      cl: ['click', 'clicks'], zn: ['ring', 'rings'], arme: 'My pistol', autre: 'Other', cible: 'Target', val: 'Value of one click (mm at the target)', ex: 'e.g. 1.5',
      q1: 'Where is the centre of your group?', q1b: 'Tap the target, or count with the arrows: half a ring per tap.', pad: ['Up', 'Down', 'Left', 'Right'], pada: ['Half a ring higher', 'Half a ring lower', 'Half a ring further left', 'Half a ring further right'],
      q2: 'The clicks to set', film: 'See the clicks', stop: 'Stop', revoir: 'See the clicks again', raz: 'Reset to centre', memo: 'My cheat sheet', trop: ['too high', 'too low', 'too far right', 'too far left'], et: ' and ', grp: 'Group', ctr: 'centred',
      une: 'One ring', ind: 'Enter the value of one click', indb: 'it is in your pistol’s manual, or you can measure it with the <a href="#calibrage">calibration</a>.', indc: 'to get the number of clicks.', cap: 'one click', col: ['Rings', 'Offset', 'Clicks'], vide: 'The table appears as soon as the value of one click is known.', rien: 'The group is centred: nothing to adjust.',
      demi: 'less than half a click off', chg: 'nothing to change', hd: ['Elevation', 'Windage'], vers: ['<strong>down</strong> ↓', '<strong>up</strong> ↑', '<strong>left</strong> ←', '<strong>right</strong> →'], calc: 'The calculation', hc: ['Height', 'Side'], donc: 'so', dep: 'Start', sur: 'of', regle: 'Set in',
      a10: 'at 10 m', bar: ['10 m pistol', '25 m precision, 50 m', '25 m rapid fire'], centre: 'the centre', ea: 'and', titre: 'From rings to clicks, in 5 steps', note: 'Example: 10 m pistol, one click = 1.8 mm. Voice settings are in “The voice”, at the bottom of the page.',
      s: [
        ['Safety first', ['Before touching the screws, unload the pistol and keep the muzzle towards the targets.']],
        ['What is a ring?', ['Here, a ring is the distance from one circle to the next.', 'In 10 metre pistol, a ring is 8 millimetres.', 'On the precision target, at 25 and 50 metres, it is 25 millimetres. On the rapid fire target, 40 millimetres.']],
        ['How many clicks for one ring?', ['One click always moves the hit by the same distance. In our example, 1.8 millimetres at 10 metres.', 'Let’s go click by click. After 4 clicks, the ring is almost crossed.', '8 divided by 1.8: one ring is worth 4.4 clicks.']],
        ['Count the rings', ['Find the centre of the group, not a stray shot.', 'For height, count the rings to the centre of the target. Here, 2 rings too high.', 'Do the same for the side. Here, 1 ring too far right.']],
        ['Work out the clicks', ['For height: 2 times 8, 16 millimetres. 16 divided by 1.8 makes 8.9: give 9 clicks.', 'For the side: 8 divided by 1.8 makes 4.4: give 4 clicks.', 'Round to the nearest click, once the calculation is finished.']],
        ['Give the clicks', ['Height first: 9 clicks, rear sight down. The group moves down.', 'Then the side: 4 clicks, rear sight to the left. The group moves left.', 'Fire five check shots, then note the clicks in your diary.']]] },
    de: { ci: ['Luftpistole 10 m', 'Pistole 25 m Präzision', 'Pistole 25 m Schnellfeuer', 'Pistole 50 m', 'Luftgewehr 10 m', 'KK-Gewehr 50 m'], spn: 'Pardini SP oder HP (25 m)',
      cm: { n: ['Morini CM 200EI oder CM 162 (10 m)', 'Morini CM 22M (25 m)'], vis: ['Schraube 1, im Uhrzeigersinn ↻', 'Schraube 1, gegen den Uhrzeigersinn ↺', 'Schraube 2, gegen den Uhrzeigersinn ↺', 'Schraube 2, im Uhrzeigersinn ↻'], val: 'Wert eines Höhenklicks (mm auf der Scheibe)', un: 'Ein Klick', h: 'in der Höhe', c: 'zur Seite', col: ['Klicks Höhe', 'Klicks Seite'], mm: 'Der Millimeter-Rechner oben auf der Seite arbeitet immer nur mit einem Wert: Rechne dort einmal für die Höhe und einmal für die Seite.' },
      pv: ['Höhenschraube, im Uhrzeigersinn ↻', 'Höhenschraube, gegen den Uhrzeigersinn ↺', 'Seitenschraube, gegen den Uhrzeigersinn ↺', 'Seitenschraube, im Uhrzeigersinn ↻'], sv: ['Höhenschraube, Richtung H', 'Höhenschraube, Richtung T', 'Seitenschraube, Richtung R', 'Seitenschraube, Richtung L'],
      cl: ['Klick', 'Klicks'], zn: ['Ring', 'Ringe'], arme: 'Meine Waffe', autre: 'Andere Waffe', cible: 'Scheibe', val: 'Wert eines Klicks (mm auf der Scheibe)', ex: 'z. B. 1,5',
      q1: 'Wo liegt die Mitte deines Trefferbilds?', q1b: 'Tippe auf die Scheibe oder zähle mit den Pfeilen: ein halber Ring pro Druck.', pad: ['Hoch', 'Tief', 'Links', 'Rechts'], pada: ['Einen halben Ring höher', 'Einen halben Ring tiefer', 'Einen halben Ring weiter links', 'Einen halben Ring weiter rechts'],
      q2: 'Die einzustellenden Klicks', film: 'Klicks ansehen', stop: 'Anhalten', revoir: 'Klicks noch einmal ansehen', raz: 'Auf Mitte zurücksetzen', memo: 'Mein Merkzettel', trop: ['zu hoch', 'zu tief', 'zu weit rechts', 'zu weit links'], et: ' und ', grp: 'Trefferbild', ctr: 'in der Mitte',
      une: 'Ein Ring', ind: 'Gib den Wert eines Klicks ein', indb: 'Er steht in der Anleitung deiner Waffe oder lässt sich mit der <a href="#calibrage">Kalibrierung</a> messen.', indc: ', um die Anzahl der Klicks zu erhalten.', cap: 'ein Klick', col: ['Ringe', 'Abstand', 'Klicks'], vide: 'Die Tabelle erscheint, sobald der Wert eines Klicks bekannt ist.', rien: 'Das Trefferbild liegt in der Mitte: nichts einzustellen.',
      demi: 'weniger als ein halber Klick Abweichung', chg: 'nichts zu ändern', hd: ['Höhe', 'Seite'], vers: ['nach <strong>unten</strong> ↓', 'nach <strong>oben</strong> ↑', 'nach <strong>links</strong> ←', 'nach <strong>rechts</strong> →'], calc: 'Die Rechnung', hc: ['Höhe', 'Seite'], donc: 'also', dep: 'Start', sur: 'von', regle: 'Eingestellt mit',
      a10: 'auf 10 m', bar: ['Luftpistole 10 m', '25 m Präzision, 50 m', '25 m Schnellfeuer'], centre: 'die Mitte', ea: 'und', titre: 'Von Ringen zu Klicks, in 5 Schritten', note: 'Beispiel: Pistole auf 10 m, ein Klick = 1,8 mm. Die Stimme lässt sich unter „Die Stimme“ am Seitenende einstellen.',
      s: [
        ['Sicherheit zuerst', ['Bevor du die Schrauben anfasst, entlade die Waffe und halte die Mündung zu den Scheiben.']],
        ['Was ist ein Ring?', ['Ein Ring ist hier der Abstand von einem Kreis zum nächsten.', 'Bei der Luftpistole auf 10 Meter misst ein Ring 8 Millimeter.', 'Auf der Präzisionsscheibe, auf 25 und 50 Meter, sind es 25 Millimeter. Auf der Schnellfeuerscheibe 40 Millimeter.']],
        ['Wie viele Klicks für einen Ring?', ['Ein Klick verschiebt den Treffer immer um dieselbe Strecke. In unserem Beispiel 1,8 Millimeter auf 10 Meter.', 'Gehen wir Klick für Klick vor. Nach 4 Klicks ist der Ring fast überquert.', '8 geteilt durch 1,8: Ein Ring entspricht 4,4 Klicks.']],
        ['Die Ringe zählen', ['Suche die Mitte des Trefferbilds, nicht einen Ausreißer.', 'Zähle in der Höhe die Ringe bis zur Scheibenmitte. Hier sind es 2 Ringe zu hoch.', 'Mach dasselbe zur Seite. Hier ist es 1 Ring zu weit rechts.']],
        ['Die Klicks berechnen', ['In der Höhe: 2 mal 8, 16 Millimeter. 16 geteilt durch 1,8 ergibt 8,9: Gib 9 Klicks.', 'Zur Seite: 8 geteilt durch 1,8 ergibt 4,4: Gib 4 Klicks.', 'Runde erst am Ende der Rechnung auf den nächsten Klick.']],
        ['Die Klicks geben', ['Zuerst die Höhe: 9 Klicks, Kimme nach unten. Das Trefferbild wandert nach unten.', 'Dann die Seite: 4 Klicks, Kimme nach links. Das Trefferbild wandert nach links.', 'Gib fünf Kontrollschüsse ab und notiere dann die Klicks in deinem Schießbuch.']]] },
    es: { ci: ['Pistola 10 m', 'Pistola 25 m precisión', 'Pistola 25 m tiro rápido', 'Pistola 50 m', 'Carabina 10 m', 'Carabina 50 m'], spn: 'Pardini SP o HP (25 m)',
      cm: { n: ['Morini CM 200EI o CM 162 (10 m)', 'Morini CM 22M (25 m)'], vis: ['tornillo 1, sentido horario ↻', 'tornillo 1, sentido antihorario ↺', 'tornillo 2, sentido antihorario ↺', 'tornillo 2, sentido horario ↻'], val: 'Valor de un clic en altura (mm en el blanco)', un: 'Un clic', h: 'en altura', c: 'en lateral', col: ['Clics altura', 'Clics lateral'], mm: 'El cálculo en milímetros, al principio de la página, solo usa un valor a la vez: haz un cálculo para la altura y otro para el lateral.' },
      pv: ['tornillo de altura, sentido horario ↻', 'tornillo de altura, sentido antihorario ↺', 'tornillo lateral, sentido antihorario ↺', 'tornillo lateral, sentido horario ↻'], sv: ['tornillo de altura, hacia H', 'tornillo de altura, hacia T', 'tornillo lateral, hacia R', 'tornillo lateral, hacia L'],
      cl: ['clic', 'clics'], zn: ['anillo', 'anillos'], arme: 'Mi arma', autre: 'Otra arma', cible: 'Blanco', val: 'Valor de un clic (mm en el blanco)', ex: 'p. ej. 1,5',
      q1: '¿Dónde está el centro de tu agrupación?', q1b: 'Toca el blanco o cuenta con las flechas: medio anillo por pulsación.', pad: ['Arriba', 'Abajo', 'Izquierda', 'Derecha'], pada: ['Medio anillo más arriba', 'Medio anillo más abajo', 'Medio anillo más a la izquierda', 'Medio anillo más a la derecha'],
      q2: 'Los clics que poner', film: 'Ver los clics', stop: 'Parar', revoir: 'Volver a ver los clics', raz: 'Volver al centro', memo: 'Mi recordatorio', trop: ['demasiado alto', 'demasiado bajo', 'demasiado a la derecha', 'demasiado a la izquierda'], et: ' y ', grp: 'Agrupación', ctr: 'en el centro',
      une: 'Un anillo', ind: 'Indica el valor de un clic', indb: 'está en el manual de tu arma, o se mide con la <a href="#calibrage">calibración</a>.', indc: 'para obtener el número de clics.', cap: 'un clic', col: ['Anillos', 'Desviación', 'Clics'], vide: 'La tabla aparece en cuanto se conoce el valor de un clic.', rien: 'La agrupación está en el centro: nada que ajustar.',
      demi: 'menos de medio clic de desviación', chg: 'nada que cambiar', hd: ['Altura', 'Deriva'], vers: ['hacia <strong>abajo</strong> ↓', 'hacia <strong>arriba</strong> ↑', 'hacia la <strong>izquierda</strong> ←', 'hacia la <strong>derecha</strong> →'], calc: 'El cálculo', hc: ['Altura', 'Lateral'], donc: 'es decir,', dep: 'Inicio', sur: 'de', regle: 'Ajustado en',
      a10: 'a 10 m', bar: ['Pistola 10 m', '25 m precisión, 50 m', '25 m tiro rápido'], centre: 'el centro', ea: 'y', titre: 'De los anillos a los clics, en 5 pasos', note: 'Ejemplo: pistola a 10 m, un clic = 1,8 mm. La voz se ajusta en «La voz», al final de la página.',
      s: [
        ['Primero, la seguridad', ['Antes de tocar los tornillos, descarga el arma y mantén el cañón hacia los blancos.']],
        ['¿Qué es un anillo?', ['Un anillo es la distancia de un círculo al siguiente.', 'En pistola a 10 metros, un anillo mide 8 milímetros.', 'En el blanco de precisión, a 25 y 50 metros, mide 25 milímetros. En el blanco de tiro rápido, 40 milímetros.']],
        ['¿Cuántos clics para un anillo?', ['Un clic desplaza siempre el impacto la misma distancia. En nuestro ejemplo, 1,8 milímetros a 10 metros.', 'Avancemos clic a clic. Después de 4 clics, el anillo está casi cruzado.', '8 dividido por 1,8: un anillo vale 4,4 clics.']],
        ['Cuenta los anillos', ['Localiza el centro de la agrupación, no un disparo aislado.', 'En altura, cuenta los anillos hasta el centro del blanco. Aquí, 2 anillos demasiado alto.', 'Haz lo mismo en lateral. Aquí, 1 anillo demasiado a la derecha.']],
        ['Calcula los clics', ['En altura: 2 por 8, 16 milímetros. 16 dividido por 1,8 son 8,9: da 9 clics.', 'En lateral: 8 dividido por 1,8 son 4,4: da 4 clics.', 'Redondea al clic más cercano, una vez terminado el cálculo.']],
        ['Da los clics', ['Primero la altura: 9 clics, alza hacia abajo. La agrupación baja.', 'Después el lateral: 4 clics, alza hacia la izquierda. La agrupación va a la izquierda.', 'Haz cinco disparos de control y anota los clics en tu cuaderno.']]] },
    it: { ci: ['Pistola 10 m', 'Pistola 25 m precisione', 'Pistola 25 m celere', 'Pistola 50 m', 'Carabina 10 m', 'Carabina 50 m'], spn: 'Pardini SP o HP (25 m)',
      cm: { n: ['Morini CM 200EI o CM 162 (10 m)', 'Morini CM 22M (25 m)'], vis: ['vite 1, senso orario ↻', 'vite 1, senso antiorario ↺', 'vite 2, senso antiorario ↺', 'vite 2, senso orario ↻'], val: 'Valore di un clic in altezza (mm sul bersaglio)', un: 'Un clic', h: 'in altezza', c: 'di lato', col: ['Clic altezza', 'Clic lato'], mm: 'Il calcolo in millimetri, in cima alla pagina, usa un solo valore alla volta: fai un calcolo per l’altezza, poi uno per il lato.' },
      pv: ['vite dell’altezza, senso orario ↻', 'vite dell’altezza, senso antiorario ↺', 'vite laterale, senso antiorario ↺', 'vite laterale, senso orario ↻'], sv: ['vite dell’altezza, verso H', 'vite dell’altezza, verso T', 'vite laterale, verso R', 'vite laterale, verso L'],
      cl: ['clic', 'clic'], zn: ['cerchio', 'cerchi'], arme: 'La mia arma', autre: 'Altra arma', cible: 'Bersaglio', val: 'Valore di un clic (mm sul bersaglio)', ex: 'es. 1,5',
      q1: 'Dov’è il centro del tuo raggruppamento?', q1b: 'Tocca il bersaglio o conta con le frecce: mezzo cerchio per ogni tocco.', pad: ['Su', 'Giù', 'Sinistra', 'Destra'], pada: ['Mezzo cerchio più in alto', 'Mezzo cerchio più in basso', 'Mezzo cerchio più a sinistra', 'Mezzo cerchio più a destra'],
      q2: 'I clic da impostare', film: 'Vedi i clic', stop: 'Ferma', revoir: 'Rivedi i clic', raz: 'Rimetti al centro', memo: 'Il mio promemoria', trop: ['troppo in alto', 'troppo in basso', 'troppo a destra', 'troppo a sinistra'], et: ' e ', grp: 'Raggruppamento', ctr: 'al centro',
      une: 'Un cerchio', ind: 'Indica il valore di un clic', indb: 'è nel manuale della tua arma, oppure si misura con la <a href="#calibrage">calibrazione</a>.', indc: 'per ottenere il numero di clic.', cap: 'un clic', col: ['Cerchi', 'Scarto', 'Clic'], vide: 'La tabella compare appena si conosce il valore di un clic.', rien: 'Il raggruppamento è al centro: niente da regolare.',
      demi: 'meno di mezzo clic di scarto', chg: 'nulla da cambiare', hd: ['Elevazione', 'Deriva'], vers: ['verso il <strong>basso</strong> ↓', 'verso l’<strong>alto</strong> ↑', 'verso <strong>sinistra</strong> ←', 'verso <strong>destra</strong> →'], calc: 'Il calcolo', hc: ['Altezza', 'Lato'], donc: 'quindi', dep: 'Partenza', sur: 'di', regle: 'Regolato in',
      a10: 'a 10 m', bar: ['Pistola 10 m', '25 m precisione, 50 m', '25 m celere'], centre: 'il centro', ea: 'e', titre: 'Dai cerchi ai clic, in 5 passi', note: 'Esempio: pistola a 10 m, un clic = 1,8 mm. La voce si regola in «La voce», in fondo alla pagina.',
      s: [
        ['Prima la sicurezza', ['Prima di toccare le viti, scarica l’arma e tieni la canna verso i bersagli.']],
        ['Che cos’è un cerchio?', ['Qui, un cerchio è la distanza da una circonferenza alla successiva.', 'Con la pistola a 10 metri, un cerchio misura 8 millimetri.', 'Sul bersaglio di precisione, a 25 e 50 metri, misura 25 millimetri. Sul bersaglio di celere, 40 millimetri.']],
        ['Quanti clic per un cerchio?', ['Un clic sposta sempre il colpo della stessa distanza. Nel nostro esempio, 1,8 millimetri a 10 metri.', 'Avanziamo clic per clic. Dopo 4 clic, il cerchio è quasi superato.', '8 diviso 1,8: un cerchio vale 4,4 clic.']],
        ['Conta i cerchi', ['Trova il centro del raggruppamento, non un colpo isolato.', 'In altezza, conta i cerchi fino al centro del bersaglio. Qui, 2 cerchi troppo in alto.', 'Fai lo stesso di lato. Qui, 1 cerchio troppo a destra.']],
        ['Calcola i clic', ['In altezza: 2 per 8, 16 millimetri. 16 diviso 1,8 fa 8,9: dai 9 clic.', 'Di lato: 8 diviso 1,8 fa 4,4: dai 4 clic.', 'Arrotonda al clic più vicino, una volta finito il calcolo.']],
        ['Dai i clic', ['Prima l’altezza: 9 clic, tacca di mira verso il basso. Il raggruppamento scende.', 'Poi il lato: 4 clic, tacca di mira verso sinistra. Il raggruppamento va a sinistra.', 'Spara cinque colpi di controllo, poi annota i clic nel diario.']]] },
    pt: { ci: ['Pistola 10 m', 'Pistola 25 m precisão', 'Pistola 25 m tiro rápido', 'Pistola 50 m', 'Carabina 10 m', 'Carabina 50 m'], spn: 'Pardini SP ou HP (25 m)',
      cm: { n: ['Morini CM 200EI ou CM 162 (10 m)', 'Morini CM 22M (25 m)'], vis: ['parafuso 1, sentido horário ↻', 'parafuso 1, sentido anti-horário ↺', 'parafuso 2, sentido anti-horário ↺', 'parafuso 2, sentido horário ↻'], val: 'Valor de um clique em altura (mm no alvo)', un: 'Um clique', h: 'em altura', c: 'de lado', col: ['Cliques altura', 'Cliques lado'], mm: 'O cálculo em milímetros, no início da página, usa apenas um valor de cada vez: faça um cálculo para a altura e outro para o lado.' },
      pv: ['parafuso de altura, sentido horário ↻', 'parafuso de altura, sentido anti-horário ↺', 'parafuso lateral, sentido anti-horário ↺', 'parafuso lateral, sentido horário ↻'], sv: ['parafuso de altura, para H', 'parafuso de altura, para T', 'parafuso lateral, para R', 'parafuso lateral, para L'],
      cl: ['clique', 'cliques'], zn: ['anel', 'anéis'], arme: 'A minha arma', autre: 'Outra arma', cible: 'Alvo', val: 'Valor de um clique (mm no alvo)', ex: 'ex. 1,5',
      q1: 'Onde está o centro do seu agrupamento?', q1b: 'Toque no alvo ou conte com as setas: meio anel por toque.', pad: ['Cima', 'Baixo', 'Esquerda', 'Direita'], pada: ['Meio anel mais acima', 'Meio anel mais abaixo', 'Meio anel mais à esquerda', 'Meio anel mais à direita'],
      q2: 'Os cliques a fazer', film: 'Ver os cliques', stop: 'Parar', revoir: 'Rever os cliques', raz: 'Repor ao centro', memo: 'O meu memorando', trop: ['demasiado alto', 'demasiado baixo', 'demasiado à direita', 'demasiado à esquerda'], et: ' e ', grp: 'Agrupamento', ctr: 'ao centro',
      une: 'Um anel', ind: 'Indique o valor de um clique', indb: 'está no manual da sua arma, ou mede-se com a <a href="#calibrage">calibração</a>.', indc: 'para obter o número de cliques.', cap: 'um clique', col: ['Anéis', 'Desvio', 'Cliques'], vide: 'A tabela aparece assim que o valor de um clique for conhecido.', rien: 'O agrupamento está ao centro: nada a regular.',
      demi: 'menos de meio clique de desvio', chg: 'nada a mudar', hd: ['Altura', 'Direção'], vers: ['para <strong>baixo</strong> ↓', 'para <strong>cima</strong> ↑', 'para a <strong>esquerda</strong> ←', 'para a <strong>direita</strong> →'], calc: 'O cálculo', hc: ['Altura', 'Lado'], donc: 'ou seja,', dep: 'Início', sur: 'de', regle: 'Regulado em',
      a10: 'a 10 m', bar: ['Pistola 10 m', '25 m precisão, 50 m', '25 m tiro rápido'], centre: 'o centro', ea: 'e', titre: 'Dos anéis aos cliques, em 5 passos', note: 'Exemplo: pistola a 10 m, um clique = 1,8 mm. A voz regula-se em «A voz», no fundo da página.',
      s: [
        ['Primeiro, a segurança', ['Antes de mexer nos parafusos, descarregue a arma e mantenha o cano virado para os alvos.']],
        ['O que é um anel?', ['Um anel é a distância de um círculo ao seguinte.', 'Na pistola a 10 metros, um anel mede 8 milímetros.', 'No alvo de precisão, a 25 e 50 metros, mede 25 milímetros. No alvo de tiro rápido, 40 milímetros.']],
        ['Quantos cliques para um anel?', ['Um clique desloca sempre o impacto a mesma distância. No nosso exemplo, 1,8 milímetros a 10 metros.', 'Avancemos clique a clique. Depois de 4 cliques, o anel está quase atravessado.', '8 a dividir por 1,8: um anel vale 4,4 cliques.']],
        ['Conte os anéis', ['Encontre o centro do agrupamento, não um tiro isolado.', 'Em altura, conte os anéis até ao centro do alvo. Aqui, 2 anéis demasiado alto.', 'Faça o mesmo de lado. Aqui, 1 anel demasiado à direita.']],
        ['Calcule os cliques', ['Em altura: 2 vezes 8, 16 milímetros. 16 a dividir por 1,8 são 8,9: dê 9 cliques.', 'De lado: 8 a dividir por 1,8 são 4,4: dê 4 cliques.', 'Arredonde para o clique mais próximo, depois de terminar o cálculo.']],
        ['Dê os cliques', ['Primeiro a altura: 9 cliques, alça para baixo. O agrupamento desce.', 'Depois o lado: 4 cliques, alça para a esquerda. O agrupamento vai para a esquerda.', 'Dê cinco tiros de controlo e anote os cliques no seu caderno.']]] }
  };
  var LG = (document.documentElement.lang || 'fr').slice(0, 2); if (!TX[LG]) LG = 'fr';
  var t = TX[LG], DP = LG === 'fr' ? ' : ' : ': ';
  function $(i) { return document.getElementById(i); }
  function fr(n, d) { return String(+n.toFixed(d === undefined ? 1 : d)).replace('.', LG === 'en' ? '.' : ','); }
  function pl(n) { return n + ' ' + t.cl[LG === 'fr' ? +(n > 1) : +(n !== 1)]; }
  function cx(n) { return fr(n) + ' ' + t.cl[LG === 'fr' ? +(n >= 2) : +(fr(n) !== '1')]; }
  function zo(n) { return fr(n) + ' ' + t.zn[LG === 'fr' ? +(n >= 2) : LG === 'en' ? +(n > 1) : +(n !== 1)]; }
  /* espaces insécables : ponctuation, unités, signes du calcul */
  function ins(x) { return (LG === 'fr' ? x.replace(/ (?=[:;?!])/g, '\u00a0') : x).replace(/ (?=[÷×=])/g, '\u00a0').replace(/([÷×]) /g, '$1\u00a0').replace(/(\d) (?=mm|m\b|cli[cq]|Klick|zone|ring|Ring|an[ie]l|anéis|cerchi|m[eè]tr|Meter|mill?[ií]m|Millim)/g, '$1\u00a0'); }
  function arr(x) { return Math.round(x + 1e-9); }

  /* ================= l'outil ================= */
  /* ten : diamètre du 10 ; z : une zone, en mm ; noir : diamètre du visuel ; der : dernière zone ; rc : la même cible dans le calculateur en mm */
  var CI = {
    p10: { n: t.ci[0], ten: 11.5, z: 8, noir: 59.5, der: 1, rc: 'p10' },
    p25: { n: t.ci[1], ten: 50, z: 25, noir: 200, der: 1, rc: 'p50' },
    v25: { n: t.ci[2], ten: 100, z: 40, noir: 500, der: 5, rc: 'vo' },
    p50: { n: t.ci[3], ten: 50, z: 25, noir: 200, der: 1, rc: 'p50' },
    c10: { n: t.ci[4], ten: .5, z: 2.5, noir: 30.5, der: 1, rc: 'c10' },
    c50: { n: t.ci[5], ten: 10.4, z: 8, noir: 112.4, der: 1, rc: 'c50' }
  };
  /* mêmes valeurs que les pages pardini-visees.html et steyr-visees.html ; vis : [trop haut, trop bas, trop à droite, trop à gauche] */
  var PV = t.pv, SV = t.sv;
  var AR = {
    k12: { n: 'Pardini K12 (10 m)', c: ['p10'], v: 1.8, vis: PV }, sp: { n: t.spn, c: ['p25', 'v25'], v: 5, vis: PV },
    fpm: { n: 'Pardini FPM (50 m)', c: ['p50'], v: 8, vis: PV }, st: { n: 'Steyr (10 m)', c: ['p10'], v: 1.2, vis: SV }
  };
  /* v : mm par clic en hauteur ; w : mm par clic sur le côté, s'il est différent (mêmes valeurs que morini-visees.html) */
  if (t.cm) { AR.cm10 = { n: t.cm.n[0], c: ['p10'], v: 1.5, w: 1, vis: t.cm.vis }; AR.cm22 = { n: t.cm.n[1], c: ['p25', 'v25'], v: 7.5, w: 5, vis: t.cm.vis };
    /* Walther et Hämmerli : mêmes phrases que Morini, autres numéros de vis ; côté dans l'autre sens (mêmes valeurs que walther-visees.html et hammerli-visees.html) */
    var num = function (h, c) { return [t.cm.vis[0].replace('1', h), t.cm.vis[1].replace('1', h), t.cm.vis[3].replace('2', c), t.cm.vis[2].replace('2', c)]; };
    AR.lp5 = { n: 'Walther LP500 (10 m)', c: ['p10'], v: .8, vis: num(2, 3) }; AR.gsp = { n: 'Walther GSP500 (25 m)', c: ['p25', 'v25'], v: 5, vis: num(2, 3) }; AR.ap20 = { n: 'Hämmerli AP20 (10 m)', c: ['p10'], v: 1.4, vis: num(3, 5) }; }
  /* Feinwerkbau P 8X : notice de mars 2026 */
  AR.p8x = { n: 'Feinwerkbau P 8X (10 m)', c: ['p10'], v: 2, vis: SV };
  AR.p8xc = { n: {"fr": "Feinwerkbau P 8X canon court (10 m)", "en": "Feinwerkbau P 8X, short barrel (10 m)", "de": "Feinwerkbau P 8X, Kurzlauf (10 m)", "es": "Feinwerkbau P 8X, cañón corto (10 m)", "it": "Feinwerkbau P 8X, canna corta (10 m)", "pt": "Feinwerkbau P 8X, cano curto (10 m)"}[LG], c: ['p10'], v: 2.4, vis: SV };
  function outil(box) {
    var K = 'mts-clics-zones', m = {}; try { m = JSON.parse(localStorage.getItem(K) || '{}') || {}; } catch (e) {}
    var rt = $('rcT'), rv = $('rcV'), arme = AR[m.arme] ? m.arme : '', cible = CI[m.cible] ? m.cible : 'p10', val = m.val && typeof m.val === 'object' ? m.val : {};
    var x = 0, y = 0, suit = false, film = 0, bouge = null, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function opts(o) { return Object.keys(o).map(function (k) { return '<option value="' + k + '">' + o[k].n + '</option>'; }).join(''); }
    box.innerHTML = '<div class="card"><div class="row"><label class="cz-l">' + t.arme + '<select id="czA"><option value="">' + t.autre + '</option>' + opts(AR) + '</select></label><label>' + t.cible + '<select id="czC">' + opts(CI) + '</select></label>' +
      '<label><span id="czVl">' + t.val + '</span><input id="czV" type="text" inputmode="decimal" autocomplete="off" placeholder="' + t.ex + '"></label></div><p class="cz-une" id="czUne" aria-live="polite"></p></div>' +
      '<div class="grid"><div class="card"><p style="margin:0 0 .5rem"><b>1. ' + t.q1 + '</b> ' + t.q1b + '</p>' +
      '<svg id="czSvg" viewBox="-110 -110 220 220" role="img"></svg><div class="cz-pad"><button type="button" data-x="0" data-y="1" aria-label="' + t.pada[0] + '">↑ ' + t.pad[0] + '</button><button type="button" data-x="0" data-y="-1" aria-label="' + t.pada[1] + '">↓ ' + t.pad[1] + '</button><button type="button" data-x="-1" data-y="0" aria-label="' + t.pada[2] + '">← ' + t.pad[2] + '</button><button type="button" data-x="1" data-y="0" aria-label="' + t.pada[3] + '">→ ' + t.pad[3] + '</button></div></div>' +
      '<div class="card out"><p style="margin:0"><b>2. ' + t.q2 + '</b></p><div id="czOut" aria-live="polite"></div><div class="cz-act"><button type="button" id="czFilm" class="primary">▶ ' + t.film + '</button><button type="button" id="czRaz">' + t.raz + '</button></div></div></div>' +
      '<div class="card"><p style="margin:0 0 .5rem"><b>' + t.memo + '</b></p><div id="czTab"></div></div>';
    var sv = $('czSvg'), out = $('czOut'), sa = $('czA'), sc = $('czC'), iv = $('czV');
    function lire(e) { var n = parseFloat(String(e.value).replace(/\s/g, '').replace(',', '.')); return n > 0 && isFinite(n) ? n : 0; }
    function garder() { try { localStorage.setItem(K, JSON.stringify({ arme: arme, cible: cible, val: val })); } catch (e) {} }
    function ray() { var c = CI[cible]; return c.ten / 2 + (10 - c.der) * c.z; }
    function maxi() { return Math.floor(ray() / CI[cible].z * 2) / 2; }
    function dessin(px, py, txt) {
      var c = CI[cible], k = 100 / ray(), noir = c.noir / 2 * k, h = '<rect x="-110" y="-110" width="220" height="220" rx="8" fill="#f3efe6"/><circle r="' + noir + '" fill="#1b2430"/>', n, r, i;
      for (n = c.der; n <= 10; n++) { r = (c.ten / 2 + (10 - n) * c.z) * k; h += '<circle r="' + Math.max(r, .8) + '" fill="none" stroke="' + (r <= noir + .1 ? '#fff' : '#1b2430') + '" stroke-width=".6"/>'; if (n < 9) h += '<text x="' + (-r + c.z * k / 2) + '" y="2.6" font-size="7.5" text-anchor="middle" fill="' + (r <= noir + .1 ? '#fff' : '#1b2430') + '">' + n + '</text>'; }
      var X = px * c.z * k, Y = -py * c.z * k, pas = c.z * k;
      /* le chemin, zone par zone : un trait d'équerre par zone */
      if (px || py) {
        h += '<path d="M' + X + ' ' + Y + 'V0H0" fill="none" stroke="#ffd60a" stroke-width="2.4" stroke-linejoin="round"/>';
        for (i = 1; i <= Math.abs(py) + 1e-6; i++) h += '<path d="M' + (X - 4) + ' ' + (Y + (py > 0 ? 1 : -1) * i * pas) + 'h8" stroke="#ffd60a" stroke-width="2"/>';
        for (i = 1; i <= Math.abs(px) + 1e-6; i++) h += '<path d="M' + (X - (px > 0 ? 1 : -1) * i * pas) + ' -4v8" stroke="#ffd60a" stroke-width="2"/>';
      }
      h += '<circle r="2" fill="' + V + '" stroke="#fff" stroke-width=".8"/>';
      [[-4, -3], [4, -2], [-2, 4], [3, 4], [0, 0]].forEach(function (p) { h += '<circle cx="' + (X + p[0]) + '" cy="' + (Y + p[1]) + '" r="3" fill="' + R + '" stroke="#fff" stroke-width=".7"/>'; });
      if (txt) h += '<rect x="-104" y="-106" width="208" height="21" rx="6" fill="#1b2430" stroke="#fff"/><text y="-91" font-size="12" font-weight="700" text-anchor="middle" fill="#fff">' + txt + '</text>';
      sv.innerHTML = h;
    }
    function calcul() { var v = val[cible] || 0, w = v && arme && AR[arme].w || v, z = CI[cible].z, a = Math.abs(y) * z, b = Math.abs(x) * z; return { v: v, w: w, z: z, a: a, b: b, h: v ? arr(a / v) : 0, d: v ? arr(b / w) : 0 }; }
    function cote() {
      var L = []; if (y) L.push(zo(Math.abs(y)) + ' ' + t.trop[y > 0 ? 0 : 1]); if (x) L.push(zo(Math.abs(x)) + ' ' + t.trop[x > 0 ? 2 : 3]);
      return L.join(t.et);
    }
    function resultat() {
      var r = calcul(), c = CI[cible], g = AR[arme];
      sv.setAttribute('aria-label', t.cible + ' ' + c.n + DP + t.grp + ' ' + (cote() || t.ctr));
      var deux = r.w !== r.v, M = t.cm;
      $('czVl').textContent = deux ? M.val : t.val;
      $('czUne').innerHTML = deux ? ins(M.un + ' = ' + fr(r.v, 2) + ' mm ' + M.h + ', ' + fr(r.w, 2) + ' mm ' + M.c + '.<br>' + t.une + ' = ' + fr(r.z) + ' mm = <b>' + cx(r.z / r.v) + ' ' + M.h + ', ' + cx(r.z / r.w) + ' ' + M.c + '</b>.') + '<br><span class="muted">' + ins(M.mm) + '</span>' : r.v ? t.une + ' = ' + fr(r.z) + ' mm = <b>' + cx(r.z / r.v) + '</b>' : t.une + ' = ' + fr(r.z) + ' mm. <b>' + t.ind + '</b>' + DP + t.indb;
      $('czFilm').disabled = !r.v || !(r.h || r.d);
      if (r.v) {
        var li = [.5, 1, 1.5, 2, 3, 4].map(function (n) { return '<tr><td>' + fr(n) + '</td><td>' + fr(n * r.z) + ' mm</td><td><b>' + arr(n * r.z / r.v) + '</b></td>' + (deux ? '<td><b>' + arr(n * r.z / r.w) + '</b></td>' : '') + '</tr>'; }).join('');
        $('czTab').innerHTML = '<div class="tbl-wrap"><table class="tbl' + (deux ? ' cz-deux' : '') + '" style="min-width:0;width:100%"><caption>' + (g ? g.n.replace(/ \(.*/, '') + ', ' : '') + (LG === 'de' ? c.n : c.n.toLowerCase()) + ', ' + t.cap + ' = ' + fr(r.v, 2) + ' mm' + (deux ? ' ' + M.h + ', ' + fr(r.w, 2) + ' mm ' + M.c : '') + '</caption><thead><tr><th scope="col">' + t.col[0] + '</th><th scope="col">' + t.col[1] + '</th><th scope="col">' + (deux ? M.col[0] + '</th><th scope="col">' + M.col[1] : t.col[2]) + '</th></tr></thead><tbody>' + li + '</tbody></table></div>';
      } else $('czTab').innerHTML = '<p class="muted">' + t.vide + '</p>';
      if (!x && !y) { out.innerHTML = '<p class="muted">' + t.rien + '</p>'; return; }
      var h = '<p style="margin:.4rem 0 0">' + ins(t.grp + (LG === 'fr' ? ' ' : ': ') + cote()) + '.</p>';
      if (!r.v) { out.innerHTML = h + '<p><b>' + t.ind + '</b>' + (t.indc.charAt(0) === ',' ? '' : ' ') + t.indc + '</p>'; return; }
      function bloc(ti, n, e, q, sens, vis) { return '<div><span class="muted">' + ti + '</span><b>' + pl(n) + '</b>' + (n ? sens + (vis ? '<br><span class="muted">' + vis + '</span>' : '') : e ? t.demi : t.chg) + '</div>'; }
      h += '<div class="big">' + bloc(t.hd[0], r.h, y, 0, t.vers[y > 0 ? 0 : 1], g && g.vis[y > 0 ? 0 : 1]) + bloc(t.hd[1], r.d, x, 0, t.vers[x > 0 ? 2 : 3], g && g.vis[x > 0 ? 2 : 3]) + '</div><p class="muted">' + t.calc + DP.replace(/ $/, '') + '</p><ul class="cz-calc">';
      [[t.hc[0], y, r.a, r.h, r.v], [t.hc[1], x, r.b, r.d, r.w]].forEach(function (l) { if (l[1]) h += '<li>' + l[0] + DP + zo(Math.abs(l[1])) + ' × ' + fr(r.z) + ' mm = ' + fr(l[2], 2) + (LG === 'fr' ? ' mm ; ' : ' mm; ') + fr(l[2], 2) + ' ÷ ' + fr(l[4], 2) + ' = ' + fr(l[2] / l[4]) + ', ' + t.donc + ' ' + pl(l[3]) + '.</li>'; });
      out.innerHTML = ins(h + '</ul>');
    }
    function stop() { film++; clearTimeout(bouge); $('czFilm').textContent = '▶ ' + t.film; $('czFilm').setAttribute('aria-pressed', 'false'); suit = false; }
    function tout() { stop(); dessin(x, y); resultat(); }
    /* le groupement revient au centre, clic par clic : la hauteur, puis le côté */
    function jouer() {
      if (suit) { tout(); return; }
      var r = calcul(), i = 0, n = r.h + r.d, me; if (!n) return; stop(); suit = true; me = film; $('czFilm').textContent = '■ ' + t.stop; $('czFilm').setAttribute('aria-pressed', 'true');
      if (still) i = n - 1;
      var d = Math.max(110, Math.min(450, 7000 / n));
      (function pas() {
        if (me !== film) return; var a = Math.min(i, r.h), b = i - a, q = r.v / r.z, qx = r.w / r.z;
        dessin(x - (x > 0 ? 1 : -1) * b * qx * (x ? 1 : 0), y - (y > 0 ? 1 : -1) * a * q * (y ? 1 : 0), i === 0 ? t.dep : i <= r.h ? t.hd[0] + DP + t.cl[0] + ' ' + a + ' ' + t.sur + ' ' + r.h : t.hd[1] + DP + t.cl[0] + ' ' + b + ' ' + t.sur + ' ' + r.d);
        if (i < n) { i++; bouge = setTimeout(pas, i === 1 || i === r.h + 1 ? 800 : d); return; }
        bouge = setTimeout(function () { if (me !== film) return; dessin(x - (x > 0 ? 1 : -1) * r.d * qx * (x ? 1 : 0), y - (y > 0 ? 1 : -1) * r.h * q * (y ? 1 : 0), t.regle + ' ' + pl(n)); $('czFilm').textContent = '↺ ' + t.revoir; $('czFilm').setAttribute('aria-pressed', 'false'); suit = false; }, 900);
      })();
    }
    /* la valeur et la cible sont partagées avec le calculateur en mm */
    var lien = false;
    function versRc() {
      if (!rt || !rv || lien) return; lien = true; var c = CI[cible].rc;
      if (rt.value !== c) { rt.value = c; rt.dispatchEvent(new Event('change')); }
      /* deux valeurs (hauteur, côté) : on n'en impose pas une seule au calculateur en mm */
      if (val[cible] && !(arme && AR[arme].w) && lire(rv) !== val[cible]) { rv.value = fr(val[cible], 2); rv.dispatchEvent(new Event('input')); }
      lien = false;
    }
    function champs() { sa.value = arme; sc.value = cible; iv.value = val[cible] ? fr(val[cible], 2) : ''; }
    function borne() { var M = maxi(); x = Math.max(-M, Math.min(M, x)); y = Math.max(-M, Math.min(M, y)); }
    function depuisRc() { if (lien) return; var c = rt.value, v = lire(rv); if (CI[cible].rc !== c) cible = Object.keys(CI).filter(function (k) { return CI[k].rc === c; })[0]; /* arme à deux valeurs : un calcul en mm avec l'une ou l'autre ne la désélectionne pas */ if (v && !(arme && AR[arme].w && AR[arme].c.indexOf(cible) >= 0)) val[cible] = v; if (arme && (AR[arme].c.indexOf(cible) < 0 || AR[arme].v !== val[cible])) arme = ''; borne(); champs(); garder(); tout(); }
    sa.addEventListener('change', function () { arme = sa.value; var g = AR[arme]; if (g) { if (g.c.indexOf(cible) < 0) cible = g.c[0]; g.c.forEach(function (c) { val[c] = g.v; }); } borne(); champs(); garder(); versRc(); tout(); });
    sc.addEventListener('change', function () { cible = sc.value; if (arme && AR[arme].c.indexOf(cible) < 0) arme = ''; if (arme) val[cible] = AR[arme].v; if (!val[cible]) { try { var o = JSON.parse(localStorage.getItem('mts-clics') || '{}')[CI[cible].rc]; if (o > 0 && CI[cible].rc !== 'p50') val[cible] = o; } catch (e) {} } borne(); champs(); garder(); versRc(); tout(); });
    iv.addEventListener('input', function () { var v = lire(iv); if (v) val[cible] = v; else delete val[cible]; if (arme && v !== AR[arme].v) { arme = ''; sa.value = ''; } garder(); versRc(); tout(); });
    if (rt && rv) { rt.addEventListener('change', depuisRc); rv.addEventListener('input', depuisRc); var cal = $('rcCalc'); if (cal) cal.addEventListener('click', depuisRc); }
    box.querySelector('.cz-pad').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; x = Math.round((x + b.getAttribute('data-x') / 2) * 10) / 10; y = Math.round((y + b.getAttribute('data-y') / 2) * 10) / 10; borne(); tout(); });
    sv.addEventListener('click', function (e) { var p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var q = p.matrixTransform(sv.getScreenCTM().inverse()), u = CI[cible].z * 100 / ray(); x = Math.round(q.x / u * 10) / 10 || 0; y = Math.round(-q.y / u * 10) / 10 || 0; borne(); tout(); });
    $('czRaz').addEventListener('click', function () { x = 0; y = 0; tout(); }); $('czFilm').addEventListener('click', jouer);
    window.addEventListener('pagehide', stop);
    /* départ : la cible et la valeur du calculateur en mm, si elles sont déjà connues */
    if (rt && CI[cible].rc !== rt.value) { cible = Object.keys(CI).filter(function (k) { return CI[k].rc === rt.value; })[0] || 'p10'; }
    if (arme && AR[arme].w && AR[arme].c.indexOf(cible) >= 0) val[cible] = AR[arme].v;
    else if (rv && lire(rv)) val[cible] = lire(rv);
    if (arme && (AR[arme].c.indexOf(cible) < 0 || AR[arme].v !== val[cible])) arme = '';
    x = 1; y = 2; borne(); champs(); tout();
  }
  if ($('clics-zones')) outil($('clics-zones'));

  /* ================= l'animation parlée ================= */
  var ba = $('clics-zones-anim'); if (!ba || !window.MTS_TUTO) return;
  function lim(a) { return Math.max(0, Math.min(1, a)); }
  function doux(a) { a = lim(a); return a * a * (3 - 2 * a); }
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function T(a, b, s, o) { return '<text x="' + a + '" y="' + b + '" font-size="15" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', GD = 'text-anchor="middle" font-weight="700" style="font-size:20px" ';
  function ok(a, b, k) { return op(k, '<circle cx="' + a + '" cy="' + b + '" r="16" fill="' + V + '"/><path d="M' + (a - 7) + ' ' + b + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function plomb(a, b, r) { return '<circle cx="' + a + '" cy="' + b + '" r="' + (r || 6) + '" fill="' + R + '" stroke="#fff" stroke-width="1.5"/>'; }
  function fl(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="#ffd60a" stroke-width="4" stroke-linecap="round"/>'; }
  /* la cible, centre (cx, cy) ; une zone = 26 unités */
  var Z = 26, CX = 116, CY = 122;
  function fond() {
    var s = '<rect x="4" y="10" width="224" height="216" rx="8" fill="#f3efe6"/><circle cx="' + CX + '" cy="' + CY + '" r="' + (Z * 3.72) + '" fill="#1b2430"/>', i;
    for (i = 0; i < 4; i++) s += '<circle cx="' + CX + '" cy="' + CY + '" r="' + (Z * (.72 + i)) + '" fill="none" stroke="#fff" stroke-width="1.2"/>';
    ['9', '8', '7'].forEach(function (n, k) { s += '<text x="' + (CX - Z * (1.22 + k)) + '" y="' + (CY + 5) + '" font-size="14" text-anchor="middle" fill="#fff">' + n + '</text>'; });
    return s + '<circle cx="' + CX + '" cy="' + CY + '" r="3" fill="' + V + '" stroke="#fff"/>';
  }
  function groupe(zx, zy) { var a = CX + zx * Z, b = CY - zy * Z; return [[-6, -5], [6, -4], [-4, 6], [5, 6], [0, 0]].map(function (p) { return plomb(a + p[0], b + p[1], 4.5); }).join(''); }
  /* une zone agrandie : 8 mm entre deux cercles, un clic = 1,8 mm */
  var X0 = 50, MM = 30;
  function regle(n, u) {
    var s = '<rect x="4" y="34" width="332" height="96" rx="8" fill="#1b2430"/><path d="M' + X0 + ' 40V124M' + (X0 + 8 * MM) + ' 40V124" stroke="#fff" stroke-width="3"/><path d="M' + X0 + ' 146V160M' + (X0 + 8 * MM) + ' 146V160M' + X0 + ' 153H' + (X0 + 8 * MM) + '" stroke="' + C + '" stroke-width="2"/>' + T(X0 + 4 * MM, 178, t.une + ' = 8 mm', MID + GR), i;
    for (i = 1; i <= 5; i++) { var a = lim(n - i + 1); if (a > 0) { var g = X0 + (i - 1) * 1.8 * MM, w = 1.8 * MM * a; if (i === 5) w = Math.min(w, .8 * MM); s += '<rect x="' + (g + 1) + '" y="100" width="' + Math.max(0, w - 2) + '" height="18" rx="3" fill="#ffd60a"' + (i === 5 ? ' fill-opacity=".55"' : '') + '/>' + (a === 1 && i < 5 ? '<text x="' + (g + .9 * MM) + '" y="114" font-size="14" font-weight="700" text-anchor="middle" fill="#1b2430">' + i + '</text>' : ''); } }
    return s + plomb(X0 + Math.min(8, n * 1.8) * MM, 74, 8) + (u || '');
  }
  function cadre(b, l1, l2, a) { return op(a, '<rect x="236" y="' + b + '" width="100" height="66" rx="8" fill="' + A + '" fill-opacity=".12" stroke="' + A + '" stroke-width="2"/>' + T(286, b + 25, l1, MID) + T(286, b + 52, l2, GD)); }

  var D = [
    function (u) { /* sécurité */
      var c = doux(u * 2 - .4);
      return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M92 124q2 22 22 20q10 -4 8 -20" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M102 124q-7 8 1 15" fill="none" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/><path d="M58 104H112V97H58Z" fill="' + A + '" stroke="' + C + '" stroke-width="2" transform="rotate(' + (-52 * c) + ' 58 104)"/><path d="M304 62V158" stroke="' + C + '" stroke-width="5"/>' +
        op(u * 3, '<path d="M234 110H' + (234 + 48 * doux(u * 1.6)) + '" stroke="' + R + '" stroke-width="3"/><path d="M292 110l-11 -6v12z" fill="' + R + '"/>') + ok(170, 200, (u - .75) * 5);
    },
    function (u) { /* une zone */
      if (u < 2) { var a = doux(u * 1.6 - .3), x1 = CX + Z * .72; return fond() + fl(x1, CY, x1 + Z * a, CY) + op(u * 4 - 2, '<path d="M' + (x1 + Z / 2) + ' ' + (CY - 6) + 'L246 62" stroke="#8a94a3" stroke-width="1.5"/>') + op(u * 4 - 2, T(286, 54, t.une.charAt(0).toLowerCase() + t.une.slice(1), MID + GR)) + op((u - 1) * 4, T(286, 84, '8 mm', GD) + T(286, 106, t.a10, MID)); }
      return [[t.bar[0], 8, 0], [t.bar[1], 25, .1], [t.bar[2], 40, .45]].map(function (l, i) { var a = doux((u - 2 - l[2]) * 4), b = 34 + i * 66; return T(20, b, l[0], GR) + '<rect x="20" y="' + (b + 9) + '" width="' + (l[1] * 5.6 * a) + '" height="22" rx="4" fill="' + A + '"/>' + op(a * 2 - 1, T(28 + l[1] * 5.6, b + 26, l[1] + ' mm', GR)); }).join('');
    },
    function (u) { /* un clic, une zone */
      if (u < 1) return regle(doux(u * 1.8 - .3), op((u - .45) * 4, T(170, 212, t.cap.charAt(0).toUpperCase() + t.cap.slice(1) + ' = ' + fr(1.8) + ' mm', GD)));
      if (u < 2) return regle(1 + lim((u - 1) * 1.25) * 3, T(170, 212, pl(1 + Math.floor(lim((u - 1) * 1.25) * 3 + 1e-6)), GD));
      return regle(4 + .444 * doux((u - 2) * 3), op((u - 2.3) * 4, T(170, 212, '8 ÷ ' + fr(1.8) + ' = ' + cx(4.4), GD)));
    },
    function (u) { /* compter les zones */
      var gx = CX + Z, gy = CY - 2 * Z, s = fond(), a = doux((u - 1) * 1.8 - .1), b = doux((u - 2) * 1.8 - .1), i;
      if (u >= 1) { s += fl(gx, gy, gx, gy + 2 * Z * a); for (i = 1; i <= 2; i++) if (a >= i / 2) s += '<path d="M' + (gx - 6) + ' ' + (gy + i * Z) + 'h12" stroke="#ffd60a" stroke-width="3"/>'; }
      if (u >= 2) s += fl(gx, CY, gx - Z * b, CY);
      s += groupe(1, 2) + (u < 1 ? op(u * 3 - .8, '<circle cx="' + gx + '" cy="' + gy + '" r="17" fill="none" stroke="#ffd60a" stroke-width="3"/>') + op(u * 3 - .8, T(286, 74, t.centre, MID + GR)) : '');
      return s + cadre(36, t.hc[0], zo(2), (u - 1.5) * 4) + cadre(122, t.hc[1], zo(1), (u - 2.5) * 4);
    },
    function (u) { /* le calcul */
      function ligne(b, t, z, mm, e, n, a) { return op(a * 4, T(14, b, t, GR) + T(14, b + 26, z + ' × 8 mm = ' + mm + ' mm')) + op(a * 4 - 1.4, T(14, b + 50, mm + ' ÷ ' + fr(1.8) + ' = ' + e)) + op(a * 4 - 2.6, '<rect x="222" y="' + (b + 4) + '" width="106" height="50" rx="10" fill="' + A + '" fill-opacity=".12" stroke="' + A + '" stroke-width="2"/>' + T(275, b + 36, pl(n), GD)); }
      return ligne(36, t.hc[0] + DP + zo(2), 2, 16, fr(8.9), 9, u) + (u >= 1 ? ligne(120, t.hc[1] + DP + zo(1), 1, 8, fr(4.4), 4, u - 1) : '') + (u >= 2 ? op((u - 2) * 4, T(170, 212, fr(8.9) + ' → 9 ' + t.ea + ' ' + fr(4.4) + ' → 4', GD)) : '');
    },
    function (u) { /* les clics */
      var a = u < 1 ? Math.floor(lim(u * 1.25 - .15) * 9 + 1e-6) : 9, b = u < 1 ? 0 : u < 2 ? Math.floor(lim((u - 1) * 1.25 - .15) * 4 + 1e-6) : 4;
      return fond() + groupe(1 - b * 1.8 / 8, 2 - a * 1.8 / 8) + cadre(28, t.hd[0] + ' ↓', a + ' / 9', 1) + (u >= 1 ? cadre(106, t.hd[1] + ' ←', b + ' / 4', (u - 1) * 5) : '') + ok(286, 204, (u - 2.2) * 4);
    }
  ];
  window.MTS_TUTO(ba, { titre: t.titre, note: t.note, scenes: t.s.map(function (s) { return [ins(s[0]), s[1].map(ins)]; }), dessins: D });
})();
