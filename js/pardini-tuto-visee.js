/* Page Pardini : « Régler ses visées en 7 étapes », le tutoriel en animation parlée, 6 langues. Chargé par pardini-visees.html.
   Conteneur : <div id="pardini-tuto-anim"></div>. Une scène = une étape ; une phrase = un moment du dessin, dit et écrit en même temps.
   Voix : synthèse vocale de l'appareil ; test, vitesse et volume dans « La voix » (js/voix-commune.js). Rien ne part sans un appui sur « Démarrer ».
   Exemple : K12, 9 mm trop haut et 5,4 mm trop à droite, 1 clic = 1,8 mm. */
(function () {
  'use strict';
  var box = document.getElementById('pardini-tuto-anim'); if (!box) return;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  /* s : [titre, [phrases]] ; le nombre de phrases par scène est le même dans toutes les langues */
  var TX = {
    fr: { loc: 'fr-FR', h: 'Le tutoriel animé, avec la voix', go: 'Démarrer', pa: 'Pause', re: 'Reprendre', en: 'Recommencer', pv: 'Étape précédente', nx: 'Étape suivante', von: 'Voix', vof: 'Voix coupée', et: 'Étape', sec: 'Sécurité', vis: 'Vis', cl: 'clic', zo: 'zone', cs: 'clics', n: 'Dessins de principe, mouvements exagérés. La voix se règle dans « La voix », en bas de page.', no: 'Ce navigateur ne propose pas de voix : suivez le texte sous le dessin.',
      s: [['Sécurité d’abord', ['Avant tout réglage, déchargez l’arme et gardez le canon vers les cibles.', 'Sur la K12, ouvrez la culasse et vérifiez qu’il n’y a pas de plomb.', 'Sur les SP, HP et FPM : culasse ouverte, chambre vide, et chargeur retiré s’il y en a un.']],
        ['Préparez la séance', ['Notez la position de départ des visées, ou prenez-les en photo.', 'Gardez l’éclairage, la position et la munition de vos matchs.']],
        ['Réglez le cran de mire', ['Bras tendu, regardez le guidon sous le visuel. Il doit paraître aussi large que le visuel noir.', 'Cran trop serré : la lumière disparaît.', 'Cran trop large : le guidon flotte.', 'La bonne fenêtre : une demi-largeur de guidon de chaque côté. La profondeur du cran vaut une largeur de guidon.', 'Entre le guidon et le visuel, laissez une marge de blanc d’une demi-largeur de guidon.', 'Sur la K12, c’est la vis 3. Sur la FPM, c’est la vis 11.']],
        ['Choisissez la ligne de mire', ['Sur la K12 et la FPM, la longueur de la ligne de mire se règle.', 'Longue, elle montre mieux les erreurs d’alignement.', 'Courte, elle paraît plus calme, mais un clic déplace davantage l’impact.', 'Faites ce choix avant de compter les clics.']],
        ['Tirez cinq coups, arme posée', ['Posez les mains ou la poignée sur un appui stable, jamais le canon : l’arme bouge moins et le groupement est plus précis.', 'Tirez cinq coups sur la même zone, sans toucher aux vis.', 'Repérez le centre du groupement.', 'Groupement étalé : ne réglez rien, vérifiez d’abord l’appui, la munition et le lâcher.', 'Un coup isolé : ignorez-le.']],
        ['Comptez les clics', ['Mesurez l’écart avec le centre de la cible. Ici, 9 millimètres trop haut : un peu plus d’une zone.', 'Sur la K12, un clic vaut 1,8 millimètre. 9 divisé par 1,8, cela fait 5 clics.', 'Sur le côté : 5,4 millimètres trop à droite, environ deux tiers de zone. Donc 3 clics.', 'Selon la cible, une zone demande : à 10 mètres, 4 à 5 clics ; à 25 mètres, 5 clics en précision et 8 en vitesse ; à 50 mètres, 3 clics.']],
        ['Tournez les vis', ['La hauteur d’abord. Impacts trop hauts : vis 2, 5 clics dans le sens horaire. Le groupement descend.', 'Le côté ensuite. Impacts trop à droite : vis 1, 3 clics dans le sens antihoraire. Le groupement va à gauche.', 'Ne forcez jamais en fin de course.']],
        ['Contrôlez, puis notez', ['Tirez cinq nouveaux coups, arme posée.', 'S’il reste moins d’un clic d’écart, c’est réglé. Sinon, mesurez à nouveau.', 'Terminez bras tendu, dans votre position de match. L’impact peut changer un peu : c’est ce réglage-là qui compte.', 'Notez dans votre carnet la date, le stand, la munition et les clics donnés.']]] },
    en: { loc: 'en-GB', h: 'The animated tutorial, with voice', go: 'Start', pa: 'Pause', re: 'Resume', en: 'Start again', pv: 'Previous step', nx: 'Next step', von: 'Voice', vof: 'Voice off', et: 'Step', sec: 'Safety', vis: 'Screw', cl: 'click', zo: 'ring', cs: 'clicks', n: 'Schematic drawings, movements exaggerated. Voice settings are in “The voice”, at the bottom of the page.', no: 'This browser has no voice: follow the text below the drawing.',
      s: [['Safety first', ['Before any adjustment, unload the pistol and keep the muzzle towards the targets.', 'On the K12, open the breech and check that there is no pellet.', 'On the SP, HP and FPM: bolt open, chamber empty, and magazine removed if there is one.']],
        ['Prepare the session', ['Write down the starting position of the sights, or take a photo.', 'Keep the lighting, stance and ammunition you use in matches.']],
        ['Set the rear sight notch', ['With your arm extended, look at the front sight under the bull. It should look as wide as the black bull.', 'Notch too narrow: the light disappears.', 'Notch too wide: the front sight floats.', 'The right gap: half a front sight width on each side. The notch is one front sight width deep.', 'Between the front sight and the bull, leave a white gap of half a front sight width.', 'On the K12, it is screw 3. On the FPM, it is screw 11.']],
        ['Choose the sight radius', ['On the K12 and FPM, the sight radius can be adjusted.', 'Long, it shows alignment errors better.', 'Short, it looks calmer, but one click moves the hit further.', 'Make this choice before counting clicks.']],
        ['Fire five shots from a rest', ['Rest your hands or the grip on a steady support, never the barrel: the pistol moves less and the group is more precise.', 'Fire five shots at the same area, without touching the screws.', 'Find the centre of the group.', 'Group spread out: adjust nothing; first check the support, the ammunition and your trigger release.', 'One stray shot: ignore it.']],
        ['Count the clicks', ['Measure the gap to the centre of the target. Here, 9 millimetres too high: a little more than one ring.', 'On the K12, one click is 1.8 millimetres. 9 divided by 1.8 makes 5 clicks.', 'For the side: 5.4 millimetres too far right, about two thirds of a ring. So 3 clicks.', 'Depending on the target, one ring takes: at 10 metres, 4 to 5 clicks; at 25 metres, 5 clicks for precision and 8 for rapid fire; at 50 metres, 3 clicks.']],
        ['Turn the screws', ['Height first. Shots too high: screw 2, 5 clicks clockwise. The group moves down.', 'Then the side. Shots too far right: screw 1, 3 clicks anticlockwise. The group moves left.', 'Never force a screw at the end of its travel.']],
        ['Check, then write it down', ['Fire five more shots from the rest.', 'If the gap is less than one click, you are done. If not, measure again.', 'Finish with your arm extended, in your match position. The hits may shift a little: this is the setting that counts.', 'In your diary, note the date, the range, the ammunition and the clicks.']]] },
    de: { loc: 'de-DE', h: 'Die animierte Anleitung, mit Stimme', go: 'Starten', pa: 'Pause', re: 'Fortsetzen', en: 'Noch einmal', pv: 'Vorheriger Schritt', nx: 'Nächster Schritt', von: 'Stimme', vof: 'Stimme aus', et: 'Schritt', sec: 'Sicherheit', vis: 'Schraube', cl: 'Klick', zo: 'Ring', cs: 'Klicks', n: 'Prinzipzeichnungen, Bewegungen übertrieben. Die Stimme lässt sich unter „Die Stimme“ am Seitenende einstellen.', no: 'Dieser Browser bietet keine Stimme: Folge dem Text unter der Zeichnung.',
      s: [['Sicherheit zuerst', ['Entlade die Waffe vor jeder Einstellung und halte die Mündung zu den Scheiben.', 'Öffne bei der K12 den Verschluss und prüfe, dass kein Diabolo geladen ist.', 'Bei SP, HP und FPM: Verschluss offen, Patronenlager leer und, falls vorhanden, Magazin entnommen.']],
        ['Das Training vorbereiten', ['Notiere die Ausgangsstellung der Visierung oder mach ein Foto.', 'Behalte das Licht, die Stellung und die Munition deiner Wettkämpfe bei.']],
        ['Die Kimme einstellen', ['Schau mit gestrecktem Arm auf das Korn unter dem Spiegel. Es soll so breit wirken wie der schwarze Spiegel.', 'Kimme zu eng: Das Licht verschwindet.', 'Kimme zu breit: Das Korn schwimmt.', 'Der richtige Lichtspalt: auf jeder Seite eine halbe Kornbreite. Die Kimme ist eine Kornbreite tief.', 'Lass zwischen Korn und Spiegel einen weißen Streifen von einer halben Kornbreite.', 'Bei der K12 ist es Schraube 3. Bei der FPM ist es Schraube 11.']],
        ['Die Visierlänge wählen', ['Bei der K12 und der FPM lässt sich die Visierlänge einstellen.', 'Lang zeigt sie Ausrichtfehler besser.', 'Kurz wirkt sie ruhiger, aber ein Klick verschiebt den Treffer weiter.', 'Entscheide dich, bevor du die Klicks zählst.']],
        ['Fünf Schuss aufgelegt abgeben', ['Leg die Hände oder den Griff auf eine stabile Auflage, nie den Lauf: Die Waffe bewegt sich weniger und die Schussgruppe wird präziser.', 'Gib fünf Schuss auf denselben Bereich ab, ohne die Schrauben zu berühren.', 'Suche die Mitte der Schussgruppe.', 'Weite Streuung: nichts verstellen, prüfe erst die Auflage, die Munition und das Abziehen.', 'Ein Ausreißer: nicht beachten.']],
        ['Die Klicks zählen', ['Miss die Abweichung von der Scheibenmitte. Hier sind es 9 Millimeter zu hoch: etwas mehr als ein Ring.', 'Bei der K12 ist ein Klick 1,8 Millimeter. 9 geteilt durch 1,8 ergibt 5 Klicks.', 'Zur Seite: 5,4 Millimeter zu weit rechts, etwa zwei Drittel eines Rings. Also 3 Klicks.', 'Je nach Scheibe braucht ein Ring: auf 10 Meter 4 bis 5 Klicks; auf 25 Meter 5 Klicks bei Präzision und 8 bei Schnellfeuer; auf 50 Meter 3 Klicks.']],
        ['Die Schrauben drehen', ['Zuerst die Höhe. Treffer zu hoch: Schraube 2, 5 Klicks im Uhrzeigersinn. Die Gruppe wandert nach unten.', 'Dann die Seite. Treffer zu weit rechts: Schraube 1, 3 Klicks gegen den Uhrzeigersinn. Die Gruppe wandert nach links.', 'Drehe am Anschlag nie mit Gewalt weiter.']],
        ['Kontrollieren und notieren', ['Gib aufgelegt fünf weitere Schüsse ab.', 'Bleibt weniger als ein Klick Abweichung, bist du fertig. Sonst miss noch einmal.', 'Schließe mit gestrecktem Arm ab, in deiner Wettkampfstellung. Die Trefferlage kann sich etwas ändern: Diese Einstellung zählt.', 'Notiere Datum, Schießstand, Munition und Klicks in deinem Schießbuch.']]] },
    es: { loc: 'es-ES', h: 'El tutorial animado, con voz', go: 'Empezar', pa: 'Pausa', re: 'Continuar', en: 'Volver a empezar', pv: 'Paso anterior', nx: 'Paso siguiente', von: 'Voz', vof: 'Voz apagada', et: 'Paso', sec: 'Seguridad', vis: 'Tornillo', cl: 'clic', zo: 'anillo', cs: 'clics', n: 'Dibujos esquemáticos, movimientos exagerados. La voz se ajusta en «La voz», al final de la página.', no: 'Este navegador no ofrece voz: sigue el texto bajo el dibujo.',
      s: [['Primero, la seguridad', ['Antes de cualquier ajuste, descarga el arma y mantén el cañón hacia los blancos.', 'En la K12, abre el cierre y comprueba que no hay balín.', 'En las SP, HP y FPM: cierre abierto, recámara vacía y cargador retirado si lo hay.']],
        ['Prepara la sesión', ['Anota la posición inicial de las miras o haz una foto.', 'Mantén la luz, la posición y la munición de tus competiciones.']],
        ['Ajusta la muesca del alza', ['Con el brazo extendido, mira el punto de mira bajo el negro del blanco. Debe parecer igual de ancho que el negro.', 'Muesca demasiado estrecha: la luz desaparece.', 'Muesca demasiado ancha: el punto de mira flota.', 'La ventana correcta: media anchura del punto de mira a cada lado. La muesca tiene de profundidad una anchura del punto de mira.', 'Entre el punto de mira y el negro, deja un margen de blanco de media anchura del punto de mira.', 'En la K12 es el tornillo 3. En la FPM es el tornillo 11.']],
        ['Elige la línea de mira', ['En la K12 y la FPM, la longitud de la línea de mira se ajusta.', 'Larga, muestra mejor los errores de alineación.', 'Corta, parece más tranquila, pero un clic desplaza más el impacto.', 'Decídelo antes de contar los clics.']],
        ['Haz cinco disparos con apoyo', ['Apoya las manos o la empuñadura en un soporte estable, nunca el cañón: el arma se mueve menos y la agrupación es más precisa.', 'Haz cinco disparos a la misma zona, sin tocar los tornillos.', 'Localiza el centro de la agrupación.', 'Agrupación dispersa: no ajustes nada; comprueba antes el apoyo, la munición y el disparo.', 'Un disparo aislado: ignóralo.']],
        ['Cuenta los clics', ['Mide la desviación respecto al centro del blanco. Aquí, 9 milímetros demasiado alto: algo más de un anillo.', 'En la K12, un clic vale 1,8 milímetros. 9 dividido por 1,8 son 5 clics.', 'En lateral: 5,4 milímetros demasiado a la derecha, unos dos tercios de anillo. Es decir, 3 clics.', 'Según el blanco, un anillo necesita: a 10 metros, de 4 a 5 clics; a 25 metros, 5 clics en precisión y 8 en velocidad; a 50 metros, 3 clics.']],
        ['Gira los tornillos', ['Primero la altura. Impactos demasiado altos: tornillo 2, 5 clics en sentido horario. La agrupación baja.', 'Después el lateral. Impactos demasiado a la derecha: tornillo 1, 3 clics en sentido antihorario. La agrupación va a la izquierda.', 'No fuerces nunca al final del recorrido.']],
        ['Comprueba y anota', ['Haz otros cinco disparos con apoyo.', 'Si queda menos de un clic de desviación, ya está. Si no, mide de nuevo.', 'Termina con el brazo extendido, en tu posición de competición. El impacto puede cambiar un poco: ese ajuste es el que cuenta.', 'Anota en tu cuaderno la fecha, el campo de tiro, la munición y los clics.']]] },
    it: { loc: 'it-IT', h: 'Il tutorial animato, con la voce', go: 'Avvia', pa: 'Pausa', re: 'Riprendi', en: 'Ricomincia', pv: 'Passo precedente', nx: 'Passo successivo', von: 'Voce', vof: 'Voce disattivata', et: 'Passo', sec: 'Sicurezza', vis: 'Vite', cl: 'clic', zo: 'cerchio', cs: 'clic', n: 'Disegni schematici, movimenti esagerati. La voce si regola in «La voce», in fondo alla pagina.', no: 'Questo browser non offre una voce: segui il testo sotto il disegno.',
      s: [['Prima la sicurezza', ['Prima di ogni regolazione, scarica l’arma e tieni la canna verso i bersagli.', 'Sulla K12, apri l’otturatore e controlla che non ci sia un pallino.', 'Su SP, HP e FPM: otturatore aperto, camera vuota e caricatore tolto, se c’è.']],
        ['Prepara la seduta', ['Annota la posizione iniziale delle mire o fai una foto.', 'Mantieni la luce, la posizione e le munizioni delle tue gare.']],
        ['Regola la tacca di mira', ['A braccio teso, guarda il mirino sotto il visuale. Deve sembrare largo quanto il visuale nero.', 'Tacca troppo stretta: la luce sparisce.', 'Tacca troppo larga: il mirino galleggia.', 'La finestra giusta: mezza larghezza del mirino su ogni lato. La tacca è profonda una larghezza del mirino.', 'Tra il mirino e il visuale, lascia uno spazio bianco di mezza larghezza del mirino.', 'Sulla K12 è la vite 3. Sulla FPM è la vite 11.']],
        ['Scegli la linea di mira', ['Su K12 e FPM, la lunghezza della linea di mira si regola.', 'Lunga, mostra meglio gli errori di allineamento.', 'Corta, sembra più calma, ma un clic sposta di più il colpo.', 'Decidi prima di contare i clic.']],
        ['Spara cinque colpi in appoggio', ['Appoggia le mani o l’impugnatura su un sostegno stabile, mai la canna: l’arma si muove meno e la rosata è più precisa.', 'Spara cinque colpi sulla stessa zona, senza toccare le viti.', 'Trova il centro della rosata.', 'Rosata dispersa: non regolare nulla, verifica prima l’appoggio, le munizioni e lo scatto.', 'Un colpo isolato: ignoralo.']],
        ['Conta i clic', ['Misura lo scarto dal centro del bersaglio. Qui, 9 millimetri troppo in alto: poco più di un cerchio.', 'Sulla K12, un clic vale 1,8 millimetri. 9 diviso 1,8 fa 5 clic.', 'Di lato: 5,4 millimetri troppo a destra, circa due terzi di cerchio. Quindi 3 clic.', 'Secondo il bersaglio, un cerchio richiede: a 10 metri, da 4 a 5 clic; a 25 metri, 5 clic in precisione e 8 in celere; a 50 metri, 3 clic.']],
        ['Gira le viti', ['Prima l’altezza. Colpi troppo alti: vite 2, 5 clic in senso orario. La rosata scende.', 'Poi il lato. Colpi troppo a destra: vite 1, 3 clic in senso antiorario. La rosata va a sinistra.', 'Non forzare mai a fine corsa.']],
        ['Controlla e annota', ['Spara altri cinque colpi in appoggio.', 'Se resta meno di un clic di scarto, hai finito. Altrimenti misura di nuovo.', 'Finisci a braccio teso, nella tua posizione di gara. I colpi possono spostarsi un po’: è questa la regolazione che conta.', 'Annota nel diario la data, il poligono, le munizioni e i clic.']]] },
    pt: { loc: 'pt-PT', h: 'O tutorial animado, com voz', go: 'Começar', pa: 'Pausa', re: 'Continuar', en: 'Recomeçar', pv: 'Passo anterior', nx: 'Passo seguinte', von: 'Voz', vof: 'Voz desligada', et: 'Passo', sec: 'Segurança', vis: 'Parafuso', cl: 'clique', zo: 'anel', cs: 'cliques', n: 'Desenhos esquemáticos, movimentos exagerados. A voz regula-se em «A voz», no fundo da página.', no: 'Este navegador não tem voz: segue o texto por baixo do desenho.',
      s: [['Primeiro, a segurança', ['Antes de qualquer afinação, descarrega a arma e mantém o cano virado para os alvos.', 'Na K12, abre a culatra e verifica que não há chumbo.', 'Nas SP, HP e FPM: culatra aberta, câmara vazia e carregador retirado, se houver.']],
        ['Prepara a sessão', ['Anota a posição inicial das miras ou tira uma fotografia.', 'Mantém a luz, a posição e a munição das tuas provas.']],
        ['Afina o entalhe da alça', ['De braço estendido, olha para o ponto de mira por baixo do visual. Deve parecer tão largo como o visual preto.', 'Entalhe demasiado estreito: a luz desaparece.', 'Entalhe demasiado largo: o ponto de mira flutua.', 'A janela certa: meia largura do ponto de mira de cada lado. O entalhe tem de profundidade uma largura do ponto de mira.', 'Entre o ponto de mira e o visual, deixa um espaço branco de meia largura do ponto de mira.', 'Na K12, é o parafuso 3. Na FPM, é o parafuso 11.']],
        ['Escolhe a linha de mira', ['Na K12 e na FPM, o comprimento da linha de mira regula-se.', 'Longa, mostra melhor os erros de alinhamento.', 'Curta, parece mais calma, mas um clique desloca mais o impacto.', 'Decide antes de contar os cliques.']],
        ['Dá cinco tiros com apoio', ['Apoia as mãos ou o punho num suporte estável, nunca o cano: a arma mexe menos e o agrupamento é mais preciso.', 'Dá cinco tiros na mesma zona, sem mexer nos parafusos.', 'Encontra o centro do agrupamento.', 'Agrupamento disperso: não afines nada; verifica primeiro o apoio, a munição e o disparo.', 'Um tiro isolado: ignora-o.']],
        ['Conta os cliques', ['Mede o desvio em relação ao centro do alvo. Aqui, 9 milímetros demasiado alto: um pouco mais de um anel.', 'Na K12, um clique vale 1,8 milímetros. 9 a dividir por 1,8 são 5 cliques.', 'De lado: 5,4 milímetros demasiado à direita, cerca de dois terços de anel. Ou seja, 3 cliques.', 'Conforme o alvo, um anel precisa de: a 10 metros, 4 a 5 cliques; a 25 metros, 5 cliques em precisão e 8 em velocidade; a 50 metros, 3 cliques.']],
        ['Roda os parafusos', ['Primeiro a altura. Impactos demasiado altos: parafuso 2, 5 cliques no sentido horário. O agrupamento desce.', 'Depois o lado. Impactos demasiado à direita: parafuso 1, 3 cliques no sentido anti-horário. O agrupamento vai para a esquerda.', 'Nunca forces no fim do curso.']],
        ['Verifica e anota', ['Dá mais cinco tiros com apoio.', 'Se restar menos de um clique de desvio, está afinado. Se não, mede outra vez.', 'Acaba de braço estendido, na tua posição de prova. O impacto pode mudar um pouco: é essa afinação que conta.', 'Anota no caderno a data, a carreira de tiro, a munição e os cliques.']]] }
  };
  var t = TX[LG] || TX.fr, N = t.s.length, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var C = 'currentColor', A = 'var(--acc,#12938a)', R = '#e5473d', V = '#1f8a4c', NO = '#23272d', DEC = LG === 'en' ? '.' : ',';
  function nb(x) { return String(x).replace('.', DEC); }

  var st = document.createElement('style');
  st.textContent = '.pta{border:1px solid var(--line,#d5dbe3);border-radius:14px;background:var(--card,#fff);padding:1rem;margin:1rem 0;max-width:640px;scroll-margin-top:130px}.pta h4{margin:0 0 .6rem}.pta svg.pta-d{display:block;width:100%;max-width:460px;height:auto;margin:auto;font-family:inherit}.pta-h{font-weight:700;margin:.2rem 0 .5rem}.pta-x{min-height:7.2em;margin:.6rem 0;font-size:1.05rem}.pta-b{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0}.pta-b button{font:inherit;font-weight:700;color:inherit;background:transparent;border:1px solid currentColor;border-radius:10px;min-height:44px;min-width:44px;padding:.4rem .8rem;cursor:pointer}.pta-b .pta-go{background:#0e756e;border-color:#0e756e;color:#fff;flex:1 1 9rem}.pta-e{display:grid;grid-template-columns:repeat(4,minmax(44px,1fr));gap:.4rem}.pta-e .pta-g{grid-column:1/-1}.pta-e button{min-width:0;padding:.2rem}.pta-e button[aria-current]{background:#0e756e;border-color:#0e756e;color:#fff}.pta button:focus-visible{outline:3px solid currentColor;outline-offset:2px}.pta .note{margin:.6rem 0 0}@media(min-width:480px){.pta-e{grid-template-columns:repeat(8,minmax(44px,1fr))}}@media(min-width:560px){.pta-x{min-height:4.6em}}@media print{.pta{display:none}}';
  document.head.appendChild(st);
  box.className = 'pta';
  box.innerHTML = '<h4>' + t.h + '</h4><p class="pta-h" id="ptaH"></p><svg class="pta-d" id="ptaS" viewBox="0 0 340 230" role="img"></svg><p class="pta-x" id="ptaT"></p>' +
    '<div class="pta-b"><button type="button" class="pta-go" id="ptaGo"></button><button type="button" id="ptaP" aria-label="' + t.pv + '" title="' + t.pv + '">⏮</button><button type="button" id="ptaN" aria-label="' + t.nx + '" title="' + t.nx + '">⏭</button><button type="button" id="ptaV"></button>' + (window.MTS_PLEIN ? '<button type="button" id="ptaF"></button>' : '') + '</div>' +
    '<div class="pta-b pta-e" id="ptaE">' + (window.MTS_BARRE ? '<div class="pta-g" id="ptaG"></div>' : '') + t.s.map(function (s, i) { return '<button type="button" aria-label="' + (i ? t.et + ' ' + i : t.sec) + (LG === 'fr' ? ' : ' : ': ') + s[0] + '">' + (i || '!') + '</button>'; }).join('') + '</div><p class="note">' + t.n + '</p>';
  function $(i) { return document.getElementById(i); }

  /* ---------- outils de dessin ---------- */
  /* typographie française à l'écran : espaces insécables (la voix garde le texte simple) */
  function esp(x) { return LG !== 'fr' ? x : x.replace(/ ([;:!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=(?:millimètres?|mètres?|grammes|clics?|mm|m|g)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/(vis|étape) (?=\d)/gi, '$1\u00a0'); }
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o) { return '<text x="' + x + '" y="' + y + '" font-size="16.5" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ';
  function P(d, o) { return '<path d="' + d + '" fill="none" stroke="' + C + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' + (o || '') + '/>'; }
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + R + '"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0 -12l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function fl(x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return Math.abs(x2 - x1) + Math.abs(y2 - y1) < 2 ? '' : '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + c + '" stroke-width="3"/><path d="M0 0L-9 -5V5Z" fill="' + c + '" transform="translate(' + x2 + ' ' + y2 + ') rotate(' + a + ')"/>'; }
  /* la cible 10 m à l'échelle : K px par mm */
  var K = 2.9, X0 = 104, Y0 = 118, G = [[-8, -5], [9, -4], [2, 9], [-9, 6], [6, -6]];
  function trou(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="' + R + '" stroke="#fff" stroke-width="1.5"/>'); }
  function cible() { return '<circle cx="' + X0 + '" cy="' + Y0 + '" r="' + 37.75 * K * .93 + '" fill="#f5f1e4" stroke="#8b8b8b"/><circle cx="' + X0 + '" cy="' + Y0 + '" r="' + 29.75 * K + '" fill="' + NO + '"/>' + [5.75, 13.75, 21.75].map(function (r) { return '<circle cx="' + X0 + '" cy="' + Y0 + '" r="' + r * K + '" fill="none" stroke="#aab0b8"/>'; }).join(''); }
  /* groupement dont le centre est à x mm à droite et y mm au-dessus ; n = coups déjà tirés */
  function grp(x, y, n) { return G.map(function (g, i) { return trou(X0 + x * K + g[0], Y0 - y * K + g[1], n === undefined ? 1 : (n - i) * 3); }).join(''); }
  function croix(x, y, c) { return '<path d="M' + (x - 8) + ' ' + y + 'h16M' + x + ' ' + (y - 8) + 'v16" stroke="' + c + '" stroke-width="3"/>'; }
  function vis(x, y, rot, nom, r) { r = r || 24; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + A + '" fill-opacity=".2" stroke="' + C + '" stroke-width="2"/><path d="M' + (x - r * .7) + ' ' + y + 'H' + (x + r * .7) + '" stroke="' + C + '" stroke-width="5" transform="rotate(' + rot + ' ' + x + ' ' + y + ')"/>' + T(x, y + r + 19, nom, MID + GR); }
  function sens(x, y, d, a) { return op(a, '<g transform="translate(' + x + ' ' + y + ') scale(' + d + ' 1)"><path d="M-23 -23A32.5 32.5 0 0 1 23 -23" fill="none" stroke="' + R + '" stroke-width="3"/><path d="M29 -16L17 -21L27 -29Z" fill="' + R + '"/></g>'); }
  function carnet(x, y, n) { var s = '<rect x="' + x + '" y="' + y + '" width="92" height="116" rx="7" fill="' + A + '" fill-opacity=".12" stroke="' + C + '" stroke-width="2"/>', i; for (i = 0; i < 5; i++) s += '<path d="M' + (x - 5) + ' ' + (y + 16 + i * 21) + 'h10" stroke="' + C + '" stroke-width="3"/>'; for (i = 0; i < 4; i++) { var a = lim(n - i); if (a > 0) s += '<path d="M' + (x + 18) + ' ' + (y + 25 + i * 23) + 'h' + 58 * a + '" stroke="' + A + '" stroke-width="5" stroke-linecap="round"/>'; } return s; }
  /* harmonie de la visée : guidon = visuel = profondeur du cran = w ; fenêtres et marge de blanc = w / 2 */
  function mire(cx, y, g) { var w = 40, a = cx - w / 2 - g, b = cx + w / 2 + g; return '<circle cx="' + cx + '" cy="' + (y - w) + '" r="' + w / 2 + '" fill="' + NO + '" stroke="' + C + '"/><path d="M' + (cx - 98) + ' ' + y + 'H' + a + 'V' + (y + w) + 'H' + b + 'V' + y + 'H' + (cx + 98) + 'V' + (y + w + 26) + 'H' + (cx - 98) + 'Z" fill="' + NO + '" stroke="' + C + '"/><rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="#12938a" stroke="' + NO + '"/>'; }

  /* pistolet tenu à deux mains sur un coussin, canon libre (même dessin que dans la page) */
  var APPUI = '<path d="M96 74H282V86H168L160 94H142L130 146H98L108 94L96 86Z" fill="#12938a" fill-opacity=".25" stroke="currentColor" stroke-width="2"/><path d="M148 94q2 20 20 18q9 -3 8 -18" fill="none" stroke="currentColor" stroke-width="2"/><path d="M268 74V62H277V74ZM98 74V60H108V74Z" fill="currentColor"/><path d="M8 128Q50 104 100 100Q124 96 136 104Q144 112 136 122Q144 130 134 138Q130 150 112 150Q58 152 8 164Z" fill="#f0c9a8" stroke="currentColor" stroke-width="2"/><path d="M44 184Q36 152 66 154Q104 150 146 154Q172 152 166 184Z" fill="#c9a227" stroke="currentColor" stroke-width="2"/><path d="M62 164H150" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M8 187H332" stroke="currentColor" stroke-width="6"/>';

  /* ---------- les scènes ; u : numéro de la phrase + avancement (0 à 1) ---------- */
  var D = [
    function (u) { /* sécurité */
      var c = doux((u - 1) * 2), s = '';
      s += '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M92 124q2 22 22 20q10 -4 8 -20" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M214 104V92H222V104Z" fill="' + C + '"/><path d="M42 104V90H52V104Z" fill="' + C + '"/>';
      s += '<path d="M58 104H112V97H58Z" fill="' + A + '" stroke="' + C + '" stroke-width="2" transform="rotate(' + (-52 * c) + ' 58 104)"/>';
      s += '<path d="M304 62V158" stroke="' + C + '" stroke-width="5"/><circle cx="292" cy="110" r="4" fill="' + R + '"/>' + op(u * 3, fl(234, 110, 234 + 48 * doux(u * 1.6), 110, R));
      s += op((u - 1.4) * 3, '<g transform="translate(170 66)"><path d="M-9 8V-2q0 -8 9 -8t9 8V8q-9 -6 -18 0Z" fill="none" stroke="' + C + '" stroke-width="2"/></g>' + '<path d="M152 84L188 48" stroke="' + R + '" stroke-width="4"/>');
      return s + ok(170, 200, (u - 2.3) * 3);
    },
    function (u) { /* préparation */
      var s = carnet(24, 50, u * 4.6), f = lim((u - .55) * 4) * lim((.95 - u) * 6);
      s += '<rect x="146" y="70" width="74" height="54" rx="8" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M168 70l5 -9h20l5 9" fill="none" stroke="' + C + '" stroke-width="2"/><circle cx="183" cy="98" r="16" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/>' + op(f, '<path d="M183 46V34M206 52l8 -9M160 52l-8 -9" stroke="' + R + '" stroke-width="4" stroke-linecap="round"/>');
      var b = u - 1; /* lumière, position, munition */
      s += op(b * 5, '<circle cx="286" cy="54" r="15" fill="#ffd60a" stroke="' + C + '" stroke-width="2"/><path d="M280 70h12v8h-12z" fill="' + C + '"/><path d="M262 54h-7M317 54h-7M269 36l-5 -5M303 36l5 -5" stroke="' + C + '" stroke-width="2"/>');
      s += op((b - .3) * 5, '<circle cx="280" cy="100" r="8" fill="' + C + '"/>' + P('M280 110V140M280 140L268 166M280 140L292 166M280 118H312M280 118L270 136', 'stroke-width="4"'));
      s += op((b - .6) * 5, '<path d="M268 206v-8q0 -14 12 -14t12 14v8q-12 -7 -24 0Z" fill="' + A + '" stroke="' + C + '" stroke-width="2"/>');
      return s;
    },
    function (u) { /* cran de mire */
      var g = 20 - 18 * doux((u - 1) * 2.5) + 44 * doux((u - 2) * 2.5) - 26 * doux((u - 3) * 2), s = mire(112, 100, g), B = GR + MID + 'style="fill:#fff"', J = GR + MID + 'style="fill:' + NO + '"';
      if (u < 1) s += op((u - .5) * 4, P('M92 34H132M92 29v10M132 29v10M92 152H132M92 147v10M132 147v10', 'style="stroke:' + R + '"'));
      s += op((u - 3.4) * 4, '<rect x="' + (92 - g) + '" y="100" width="' + g + '" height="40" fill="#ffd60a"/><rect x="132" y="100" width="' + g + '" height="40" fill="#ffd60a"/>' + T(112, 126, '1', B) + T(82, 126, '½', J) + T(142, 126, '½', J) + T(112, 65, '1', B));
      s += op((u - 3.7) * 4, '<path d="M168 100V140M162 100h12M162 140h12" stroke="' + R + '" stroke-width="3"/>' + T(184, 126, '1', B));
      s += op((u - 4.2) * 4, '<path d="M150 80V99M144 80h12M144 99h12" stroke="' + R + '" stroke-width="3"/>' + T(168, 95, '½', GR + MID));
      if (u >= 1 && u < 3) s += non(112, 198, (u % 1 - .4) * 4); s += ok(112, 198, (u - 4.6) * 4);
      s += vis(276, 98, g * 14, u >= 5 ? 'K12' + (LG === 'fr' ? ' : ' : ': ') + '3' : t.vis);
      return s + (u >= 5 ? op((u - 5.4) * 4, T(276, 162, 'FPM' + (LG === 'fr' ? ' : ' : ': ') + '11', MID + GR)) : '');
    },
    function (u) { /* ligne de mire */
      var L = 170 + 60 * doux((u - 1) * 2) - 130 * doux((u - 2) * 2) + 50 * doux((u - 3) * 2), a = 196 - L / 2, b = 196 + L / 2, k = 5200 / L, s = '';
      s += P('M14 84Q32 64 50 84Q32 104 14 84Z') + '<circle cx="32" cy="84" r="7" fill="' + C + '"/>' + P('M54 84H330', 'stroke-dasharray="5 5" opacity=".6"');
      s += '<path d="M' + (a - 7) + ' 84h14v34h-14z" fill="' + A + '" stroke="' + C + '" stroke-width="2"/><path d="M' + (b - 4) + ' 84h8v34h-8z" fill="' + C + '"/>';
      s += P('M' + a + ' 128v12M' + b + ' 128v12M' + a + ' 134H' + b, 'style="stroke:' + R + '"');
      s += T(20, 190, '1 ' + t.cl, GR) + '<circle cx="110" cy="185" r="6.5" fill="none" stroke="' + C + '" stroke-width="2" stroke-dasharray="3 3"/>' + fl(120, 185, 124 + k, 185, R) + '<circle cx="' + (134 + k) + '" cy="185" r="6.5" fill="' + R + '"/>';
      return s + ok(300, 184, (u - 3.5) * 4);
    },
    function (u) { /* arme posée, puis cinq coups */
      if (u < 1) return '<g transform="translate(0 8)">' + APPUI + '</g>' + ok(290, 150, (u - .6) * 4); u -= 1;
      var s = cible() + grp(5.4, 9, u * 5.6), x = X0 + 5.4 * K, y = Y0 - 9 * K, a = doux((u - 1) * 2);
      s += op((u - 1) * 3, '<circle cx="' + x + '" cy="' + y + '" r="' + (40 - 17 * a) + '" fill="none" stroke="#ffd60a" stroke-width="3"/>') + op((u - 1.5) * 3, croix(x, y, '#ffd60a'));
      function mini(cy, L, o) { return '<circle cx="256" cy="' + cy + '" r="42" fill="#f5f1e4" stroke="#8b8b8b"/><circle cx="256" cy="' + cy + '" r="29" fill="' + NO + '"/><circle cx="256" cy="' + cy + '" r="12" fill="none" stroke="#aab0b8"/>' + L.map(function (p, i) { return '<circle cx="' + (256 + p[0]) + '" cy="' + (cy + p[1]) + '" r="4.5" fill="' + R + '" stroke="#fff" ' + (o === i ? 'opacity="' + (1 - .7 * doux((u - 3.4) * 2)) + '"' : '') + '/>'; }).join(''); }
      s += op((u - 2) * 4, mini(58, [[-22, -20], [25, -8], [-3, 27], [-27, 10], [16, 18]]) + non(320, 58, (u - 2.4) * 4));
      return s + op((u - 3) * 4, mini(166, [[-4, -3], [5, 1], [-2, 5], [3, -5], [27, 25]], 4));
    },
    function (u) { /* mesure et calcul */
      var x = X0 + 5.4 * K, y = Y0 - 9 * K, h = doux(u * 1.7 - .5), l = doux((u - 2) * 2), s = cible() + grp(5.4, 9) + croix(x, y, '#ffd60a') + croix(X0, Y0, '#fff');
      s += op(u * 3 - .8, '<path d="M' + x + ' ' + y + 'H' + (X0 - 34) + 'M' + X0 + ' ' + Y0 + 'H' + (X0 - 34) + '" stroke="#fff" stroke-dasharray="3 3"/>' + fl(X0 - 28, Y0, X0 - 28, Y0 - 9 * K * h, '#ffd60a'));
      s += op((u - 2) * 4, '<path d="M' + x + ' ' + y + 'V' + (Y0 + 34) + 'M' + X0 + ' ' + Y0 + 'V' + (Y0 + 34) + '" stroke="#fff" stroke-dasharray="3 3"/>' + (l > .15 ? '<path d="M' + X0 + ' ' + (Y0 + 28) + 'H' + (X0 + 5.4 * K * l) + '" stroke="#ffd60a" stroke-width="5"/>' : ''));
      if (u < 3) {
        s += op((u - .4) * 4, T(216, 42, '↑ 9 mm', GR)) + op((u - .7) * 4, T(216, 62, '≈ ' + nb(1.1) + ' ' + t.zo)) + op((u - 1.2) * 4, T(216, 82, '9 ÷ ' + nb(1.8))) + op((u - 1.6) * 4, T(216, 102, '= 5 ' + t.cs, GR + 'style="fill:' + A + '"'));
        s += op((u - 2.1) * 4, T(216, 142, '→ ' + nb(5.4) + ' mm', GR)) + op((u - 2.3) * 4, T(216, 162, '≈ ' + nb(.7) + ' ' + t.zo)) + op((u - 2.5) * 4, T(216, 182, nb(5.4) + ' ÷ ' + nb(1.8))) + op((u - 2.65) * 4, T(216, 202, '= 3 ' + t.cs, GR + 'style="fill:' + A + '"'));
      } else s += T(214, 24, '1 ' + t.zo + ' =', GR) + [['10 m', nb(4.4)], ['25 m', '5'], ['25 m ⚡', '8'], ['50 m', nb(3.1)]].map(function (q, i) { return op((u - 3 - i * .2) * 5, T(214, 54 + i * 46, q[0]) + T(214, 73 + i * 46, q[1] + ' ' + t.cs, GR + 'style="fill:' + A + '"')); }).join('');
      return s;
    },
    function (u) { /* les vis */
      var a = doux((u - .45) * 2.2), b = doux((u - 1.45) * 2.2), n = Math.round(5 * a), m = Math.round(3 * b), s = cible();
      function g(x, y, o) { return '<g opacity="' + o + '">' + grp(x, y) + '</g>'; }
      s += g(5.4, 9, .25) + grp(5.4 - 1.8 * m, 9 - 1.8 * n) + croix(X0, Y0, '#ffd60a');
      s += vis(272, 48, 36 * n, t.vis + ' 2') + sens(272, 48, 1, u < 1 ? u * 4 : 0) + T(272, 110, n + ' / 5', MID + GR);
      s += vis(272, 156, -36 * m, t.vis + ' 1') + sens(272, 156, -1, u >= 1 && u < 2 ? (u - 1) * 4 : 0) + T(272, 218, m + ' / 3', MID + GR);
      return s;
    },
    function (u) { /* contrôle */
      return cible() + grp(.3, -.2, u * 5.6) + op((u - 1) * 3, '<circle cx="' + (X0 + 1) + '" cy="' + Y0 + '" r="23" fill="none" stroke="#ffd60a" stroke-width="3"/>') + (u < 3 ? op((u - 2) * 4, '<circle cx="262" cy="46" r="11" fill="' + C + '"/>' + P('M262 58V104M262 104L244 146M262 104L280 146M262 66H316M262 66L248 98', 'style="stroke-width:5px"') + P('M314 66V56H332')) : carnet(234, 26, (u - 3) * 4.8)) + ok(280, 180, (u - 1.4) * 4);
    }
  ];

  /* ---------- lecteur : la voix mène, le dessin suit ---------- */
  var S = window.speechSynthesis, PARLE = !!(S && window.SpeechSynthesisUtterance), voixOn = PARLE;
  var sc = 0, ph = 0, joue = false, fini = false, commence = false, tour = 0, tm = 0, garde = null;
  function reg(k) { try { var v = +(JSON.parse(localStorage.getItem('mts-voix') || '{}') || {})[k]; return v > 0 ? v : 1; } catch (e) { return 1; } }
  function voix() { var L = S.getVoices().filter(function (v) { return v.lang.slice(0, 2).toLowerCase() === LG; }); return L.filter(function (v) { return v.lang.replace('_', '-') === t.loc; })[0] || L[0] || null; }
  function duree(x) { return Math.max(2600, x.length * 72 / (voixOn ? reg('vit') : 1)); }
  var boutE = [].slice.call($('ptaE').querySelectorAll('button')), jauge = window.MTS_BARRE ? window.MTS_BARRE($('ptaG'), N) : null;
  function avance(a) { if (jauge) jauge(sc, t.s[sc][1], ph, a); }
  function dessin(u) { $('ptaS').innerHTML = D[sc](u); }
  function boutons() {
    $('ptaGo').textContent = joue ? '⏸ ' + t.pa : fini ? '↺ ' + t.en : '▶ ' + (commence ? t.re : t.go);
    $('ptaV').textContent = voixOn ? '🔊 ' + t.von : '🔇 ' + t.vof; $('ptaV').disabled = !PARLE;
    $('ptaT').setAttribute('aria-live', voixOn ? 'off' : 'polite');
    boutE.forEach(function (b, i) { if (i === sc) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    $('ptaP').disabled = !sc; $('ptaN').disabled = sc === N - 1;
  }
  function texte() { var x = t.s[sc]; $('ptaH').textContent = (sc ? sc + '. ' : '') + x[0]; $('ptaT').textContent = esp(x[1][ph]); $('ptaS').setAttribute('aria-label', x[0]); }
  function couper() { tour++; clearTimeout(tm); if (PARLE) try { S.cancel(); } catch (e) {} }
  function pause() { if (!joue) return; joue = false; couper(); boutons(); }
  /* une autre lecture de la page est en cours : on l'arrête */
  function autres() { [].forEach.call(document.querySelectorAll('.mts-vx-b[aria-pressed="true"]'), function (b) { b.click(); }); if (document.querySelector('.lis-btn[aria-pressed="true"]')) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); }
  function phrase() {
    couper(); var me = tour, x = t.s[sc][1][ph], d = duree(x), t0 = null, passe = false;
    texte(); boutons();
    (function pas(q) { if (me !== tour) return; if (still) { dessin(ph + 1 - 1e-6); avance(1); return; } if (t0 === null) t0 = q; var a = Math.min(1 - 1e-6, (q - t0) / d); dessin(ph + a); avance(a); if (a < 1 - 1e-6) requestAnimationFrame(pas); })(performance.now());
    function suite() {
      if (passe || me !== tour) return; passe = true; clearTimeout(tm);
      tm = setTimeout(function () {
        if (me !== tour) return;
        if (ph < t.s[sc][1].length - 1) ph++; else if (sc < N - 1) { sc++; ph = 0; } else { joue = false; fini = true; tour++; boutons(); avance(1); return; }
        phrase();
      }, ph === t.s[sc][1].length - 1 ? 900 : 350);
    }
    function muet() { clearTimeout(tm); tm = setTimeout(suite, d); }
    if (!voixOn) { muet(); return; }
    try {
      var u = garde = new SpeechSynthesisUtterance(x), v = voix(); u.lang = v ? v.lang : t.loc; if (v) u.voice = v;
      u.onend = suite;
      u.onerror = function (e) { if (me !== tour) return; if (/interrupted|canceled/.test(e.error)) pause(); else muet(); };
      S.speak(u); tm = setTimeout(suite, 5000 + x.length * 230);
    } catch (e) { muet(); }
  }
  function lancer() { autres(); document.dispatchEvent(new CustomEvent('mts-tuto', { detail: box })); joue = true; commence = true; fini = false; phrase(); }
  function aller(i) { sc = Math.max(0, Math.min(N - 1, i)); ph = 0; fini = false; if (joue) phrase(); else { couper(); texte(); boutons(); dessin(t.s[sc][1].length - 1e-6); avance(0); } }
  $('ptaGo').onclick = function () { if (joue) { pause(); return; } if (fini) { sc = 0; ph = 0; } lancer(); };
  $('ptaP').onclick = function () { aller(sc - 1); }; $('ptaN').onclick = function () { aller(sc + 1); };
  $('ptaV').onclick = function () { voixOn = !voixOn; if (joue) phrase(); else boutons(); };
  boutE.forEach(function (b, i) { b.onclick = function () { aller(i); }; });
  document.addEventListener('mts-tuto', function (e) { if (e.detail !== box) pause(); }); /* un seul tutoriel parle à la fois */
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); }); window.addEventListener('pagehide', pause);
  if (!PARLE) box.querySelector('.note').textContent = t.no;
  if (window.MTS_PLEIN) window.MTS_PLEIN(box, $('ptaF'));
  aller(0);
  if (location.hash === '#pardini-tuto-anim') box.scrollIntoView();
})();
