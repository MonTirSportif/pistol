/* Page Pardini : « Régler sa détente en 7 étapes », le tutoriel en animation parlée, 6 langues.
   Conteneur : <div id="pardini-tuto-detente-anim"></div>. À charger après js/tuto-anime.js.
   Courses et poids : valeurs d'illustration (K12, 270 g + 250 g = 520 g). */
(function () {
  'use strict';
  var box = document.getElementById('pardini-tuto-detente-anim'); if (!box || !window.MTS_TUTO) return;
  /* h titre, n note, q quart de tour, v vis, pd point dur, sec « à sec » ; s : [titre, [phrases]], même nombre de phrases par scène dans toutes les langues */
  var TX = {
    fr: { h: 'Le tutoriel animé, avec la voix', n: 'Dessins de principe : courses et poids sont des valeurs d’illustration. La voix se règle dans «\u00a0La voix\u00a0», en bas de page.', q: '¼ de tour', v: 'Vis', pd: 'Point dur', sec: 'à sec', s: [
      ['Sécurité d’abord', ['Avant tout réglage, déchargez l’arme et gardez le canon vers les cibles.', 'K12 : culasse ouverte, aucun plomb. SP et HP : chargeur retiré, culasse ouverte, chambre vide.', 'Une seule vis à la fois, un quart de tour au plus. Ne serrez jamais une vis à fond.']],
      ['Pesez et notez le départ', ['Préparez le tir à sec. K12 : vis SS sur le repère S. SP et HP : percuteur de protection en plastique, aucune cartouche à proximité.', 'Pesez la détente : arme armée, canon à la verticale, elle doit soulever le poids sans partir.', 'Notez ce poids, puis chaque quart de tour donné, et son sens. Vous pourrez toujours revenir en arrière.']],
      ['Placez la queue de détente', ['Desserrez la vis RG, puis avancez ou reculez la queue de détente.', 'La pulpe de la première phalange doit se poser au milieu de la queue de détente.', 'Le doigt recule tout droit, sans frotter la poignée. Resserrez la vis RG.']],
      ['Réglez la course de la bossette', ['Donnez d’abord un peu de jeu au triggerstop : vis TS, un quart de tour dans le sens antihoraire. Il se réglera en dernier.', 'La bossette, c’est le chemin du doigt jusqu’au point dur, l’endroit où il sent l’appui. Elle se règle avec la vis CP.', 'Dans le sens horaire, la course raccourcit : le point dur arrive plus tôt.', 'Sur les SP et HP, reprenez ensuite la vis PG, qui enlève le jeu avant la bossette.', 'Attention : avec CP trop serrée, la détente ne raccroche plus. Dévissez.']],
      ['Réglez la dureté de la bossette', ['C’est le poids que le doigt prend avant le point dur. Vis PT sur la K12, vis PP sur les SP et HP.', 'Dans le sens horaire, la bossette durcit, et le poids de départ augmente aussi.', 'Dans le sens antihoraire, elle s’adoucit, et le poids de départ peut passer sous le minimum.', 'Pesez après chaque réglage.']],
      ['Réglez le poids du second temps', ['C’est le poids à ajouter, après le point dur, pour faire partir le coup. Vis PA sur la K12, vis PS sur les SP et HP.', 'Dans le sens horaire, il augmente.', 'Dans le sens antihoraire, il diminue. Sous le minimum, l’arme est refusée au contrôle.', 'Le total doit rester au-dessus de 500 grammes à 10 mètres, et de 1000 grammes à 25 mètres. Gardez une petite marge.']],
      ['Réglez le triggerstop en dernier', ['La vis TS arrête le doigt après le départ du coup. Trop loin, le doigt continue et peut entraîner l’arme.', 'Vissez par petites touches, dans le sens horaire, en vérifiant à sec que le coup part librement.', 'Trop serrée, le doigt bute avant le départ et le coup ne part plus. Dévissez.']],
      ['Vérifiez tout', ['Pesez à nouveau, plusieurs fois : l’arme doit soulever le poids à chaque essai.', 'Faites dix départs à sec, en prenant bien la bossette à chaque fois.', 'La détente doit raccrocher à chaque fois. Au moindre doute, arrêtez et montrez l’arme à un armurier.', 'Remettez l’arme en tir réel : vis SS sur F pour la K12, percuteur d’origine pour les SP et HP. Tirez cinq coups, puis notez vos réglages.']]] },
    en: { h: 'The animated tutorial, with voice', n: 'Schematic drawings: travels and weights are illustrative values. Voice settings are in “The voice”, at the bottom of the page.', q: '¼ turn', v: 'Screw', pd: 'Pressure point', sec: 'dry', s: [
      ['Safety first', ['Before any adjustment, unload the pistol and keep the muzzle towards the targets.', 'K12: breech open, no pellet. SP and HP: magazine removed, bolt open, chamber empty.', 'One screw at a time, a quarter turn at most. Never screw one all the way in.']],
      ['Weigh and note the starting point', ['Prepare for dry firing. K12: screw SS on mark S. SP and HP: plastic safety firing pin, no cartridge nearby.', 'Weigh the trigger: with the pistol cocked and the muzzle pointing straight up, it must lift the weight without firing.', 'Note this weight, then every quarter turn you give, and its direction. You will always be able to go back.']],
      ['Position the trigger blade', ['Loosen screw RG, then move the trigger blade forward or back.', 'The pad of the fingertip should rest in the middle of the trigger blade.', 'The finger moves straight back, without rubbing the grip. Tighten screw RG again.']],
      ['Set the first stage travel', ['First give the triggerstop a little play: screw TS, a quarter turn anticlockwise. It will be set last.', 'The first stage is the finger’s travel up to the pressure point, where it feels the stop. It is set with screw CP.', 'Clockwise, the travel gets shorter: the pressure point comes sooner.', 'On the SP and HP, then readjust screw PG, which takes up the play before the first stage.', 'Warning: with CP too tight, the sear no longer re-engages. Unscrew.']],
      ['Set the first stage weight', ['This is the weight the finger takes up before the pressure point. Screw PT on the K12, screw PP on the SP and HP.', 'Clockwise, the first stage gets firmer, and the trigger weight increases too.', 'Anticlockwise, it gets lighter, and the trigger weight may fall below the minimum.', 'Weigh after each adjustment.']],
      ['Set the second stage weight', ['This is the weight you add, after the pressure point, to fire the shot. Screw PA on the K12, screw PS on the SP and HP.', 'Clockwise, it increases.', 'Anticlockwise, it decreases. Below the minimum, the pistol is refused at equipment control.', 'The total must stay above 500 grams at 10 metres, and 1000 grams at 25 metres. Keep a small margin.']],
      ['Set the triggerstop last', ['Screw TS halts the finger after the shot. Too far out, the finger carries on and may pull the pistol.', 'Turn it in small steps, clockwise, checking in dry firing that the shot breaks freely.', 'If it is too tight, the finger hits the stop before the shot and the shot no longer fires. Unscrew.']],
      ['Check everything', ['Weigh again, several times: the pistol must lift the weight every time.', 'Fire ten dry shots, taking up the first stage properly each time.', 'The sear must re-engage every time. If in any doubt, stop and show the pistol to a gunsmith.', 'Set the pistol back to live firing: screw SS on F for the K12, original firing pin for the SP and HP. Fire five shots, then note your settings.']]] },
    de: { h: 'Die animierte Anleitung, mit Stimme', n: 'Prinzipzeichnungen: Wege und Gewichte sind Beispielwerte. Die Stimme lässt sich unter „Die Stimme“ am Seitenende einstellen.', q: '¼ Drehung', v: 'Schraube', pd: 'Druckpunkt', sec: 'trocken', s: [
      ['Sicherheit zuerst', ['Entlade die Waffe vor jeder Einstellung und halte die Mündung zu den Scheiben.', 'K12: Verschluss offen, kein Diabolo. SP und HP: Magazin entnommen, Verschluss offen, Patronenlager leer.', 'Immer nur eine Schraube, höchstens eine Vierteldrehung. Drehe eine Schraube nie ganz hinein.']],
      ['Wiegen und den Ausgangswert notieren', ['Bereite das Trockentraining vor. K12: Schraube SS auf Markierung S. SP und HP: Schutz-Schlagbolzen aus Kunststoff, keine Patronen in der Nähe.', 'Wiege den Abzug: Waffe gespannt, Lauf senkrecht, sie muss das Gewicht anheben, ohne auszulösen.', 'Notiere dieses Gewicht, dann jede Vierteldrehung und ihre Richtung. So kannst du jederzeit alles rückgängig machen.']],
      ['Das Züngel einstellen', ['Löse die Schraube RG und schiebe das Züngel vor oder zurück.', 'Die Kuppe des ersten Fingerglieds soll in der Mitte des Züngels liegen.', 'Der Finger geht gerade zurück, ohne am Griff zu reiben. Ziehe die Schraube RG wieder fest.']],
      ['Den Vorzugsweg einstellen', ['Gib dem Triggerstop zuerst etwas Spiel: Schraube TS, eine Vierteldrehung gegen den Uhrzeigersinn. Er wird zuletzt eingestellt.', 'Der Vorzug ist der Fingerweg bis zum Druckpunkt, der Stelle, an der der Finger den Widerstand spürt. Eingestellt wird er mit der Schraube CP.', 'Im Uhrzeigersinn wird der Weg kürzer: Der Druckpunkt kommt früher.', 'Stelle bei SP und HP danach die Schraube PG nach, die das Spiel vor dem Vorzug beseitigt.', 'Achtung: Ist CP zu fest, rastet der Abzug nicht mehr ein. Schraube herausdrehen.']],
      ['Das Vorzugsgewicht einstellen', ['Das ist das Gewicht, das der Finger vor dem Druckpunkt aufnimmt. Schraube PT bei der K12, Schraube PP bei SP und HP.', 'Im Uhrzeigersinn wird der Vorzug härter, und auch das Abzugsgewicht steigt.', 'Gegen den Uhrzeigersinn wird er weicher, und das Abzugsgewicht kann unter das Minimum fallen.', 'Wiege nach jeder Einstellung.']],
      ['Das Gewicht der zweiten Stufe einstellen', ['Das ist das Gewicht, das nach dem Druckpunkt bis zum Schuss dazukommt. Schraube PA bei der K12, Schraube PS bei SP und HP.', 'Im Uhrzeigersinn steigt es.', 'Gegen den Uhrzeigersinn sinkt es. Unter dem Minimum wird die Waffe bei der Waffenkontrolle abgelehnt.', 'Die Summe muss auf 10 Meter über 500 Gramm bleiben, auf 25 Meter über 1000 Gramm. Behalte etwas Reserve.']],
      ['Den Triggerstop zuletzt einstellen', ['Die Schraube TS hält den Finger nach dem Schuss an. Steht sie zu weit draußen, geht der Finger weiter und kann die Waffe mitziehen.', 'Drehe sie in kleinen Schritten im Uhrzeigersinn hinein und prüfe trocken, dass der Schuss frei auslöst.', 'Ist sie zu fest, stößt der Finger vor der Auslösung an und der Schuss löst nicht mehr aus. Schraube herausdrehen.']],
      ['Alles prüfen', ['Wiege noch einmal, mehrmals: Die Waffe muss das Gewicht jedes Mal anheben.', 'Gib zehn Trockenschüsse ab und nimm dabei jedes Mal sauber den Vorzug.', 'Der Abzug muss jedes Mal wieder einrasten. Beim kleinsten Zweifel aufhören und die Waffe einem Büchsenmacher zeigen.', 'Stell die Waffe wieder auf scharfen Schuss: Schraube SS auf F bei der K12, Original-Schlagbolzen bei SP und HP. Gib fünf Schuss ab und notiere deine Einstellungen.']]] },
    es: { h: 'El tutorial animado, con voz', n: 'Dibujos esquemáticos: recorridos y pesos son valores ilustrativos. La voz se ajusta en «La voz», al final de la página.', q: '¼ de vuelta', v: 'Tornillo', pd: 'Punto duro', sec: 'en seco', s: [
      ['Primero, la seguridad', ['Antes de cualquier ajuste, descarga el arma y mantén el cañón hacia los blancos.', 'K12: cierre abierto, sin balín. SP y HP: cargador retirado, cierre abierto, recámara vacía.', 'Un solo tornillo cada vez, un cuarto de vuelta como máximo. No aprietes nunca un tornillo a fondo.']],
      ['Pesa y anota el punto de partida', ['Prepara el tiro en seco. K12: tornillo SS en la marca S. SP y HP: percutor de protección de plástico, ningún cartucho cerca.', 'Pesa el disparador: con el arma montada y el cañón en vertical, debe levantar la pesa sin dispararse.', 'Anota ese peso y luego cada cuarto de vuelta que des, y su sentido. Siempre podrás volver atrás.']],
      ['Coloca la cola del disparador', ['Afloja el tornillo RG y adelanta o retrasa la cola del disparador.', 'La yema de la primera falange debe apoyarse en el centro de la cola del disparador.', 'El dedo retrocede recto, sin rozar la empuñadura. Vuelve a apretar el tornillo RG.']],
      ['Ajusta el recorrido del primer tiempo', ['Primero da un poco de holgura al triggerstop: tornillo TS, un cuarto de vuelta en sentido antihorario. Se ajustará al final.', 'El primer tiempo es el camino del dedo hasta el punto duro, el lugar donde nota el apoyo. Se ajusta con el tornillo CP.', 'En sentido horario, el recorrido se acorta: el punto duro llega antes.', 'En las SP y HP, vuelve a ajustar después el tornillo PG, que quita la holgura antes del primer tiempo.', 'Atención: con CP demasiado apretado, el disparador ya no engancha. Afloja.']],
      ['Ajusta la dureza del primer tiempo', ['Es el peso que el dedo toma antes del punto duro. Tornillo PT en la K12, tornillo PP en las SP y HP.', 'En sentido horario, el primer tiempo se endurece y el peso de disparo también aumenta.', 'En sentido antihorario, se suaviza y el peso de disparo puede quedar por debajo del mínimo.', 'Pesa después de cada ajuste.']],
      ['Ajusta el peso del segundo tiempo', ['Es el peso que se añade, después del punto duro, para que salga el disparo. Tornillo PA en la K12, tornillo PS en las SP y HP.', 'En sentido horario, aumenta.', 'En sentido antihorario, disminuye. Por debajo del mínimo, el arma es rechazada en el control.', 'El total debe quedar por encima de 500 gramos a 10 metros, y de 1000 gramos a 25 metros. Conserva un pequeño margen.']],
      ['Ajusta el triggerstop al final', ['El tornillo TS detiene el dedo después del disparo. Demasiado lejos, el dedo continúa y puede arrastrar el arma.', 'Enrosca poco a poco, en sentido horario, comprobando en seco que el disparo sale libremente.', 'Demasiado apretado, el dedo topa antes de la salida y el disparo ya no sale. Afloja.']],
      ['Compruébalo todo', ['Pesa de nuevo, varias veces: el arma debe levantar la pesa en cada intento.', 'Haz diez disparos en seco, tomando bien el primer tiempo cada vez.', 'El disparador debe enganchar todas las veces. Ante la menor duda, para y enseña el arma a un armero.', 'Vuelve a poner el arma en tiro real: tornillo SS en F para la K12, percutor original para las SP y HP. Haz cinco disparos y anota tus ajustes.']]] },
    it: { h: 'Il tutorial animato, con la voce', n: 'Disegni schematici: corse e pesi sono valori illustrativi. La voce si regola in «La voce», in fondo alla pagina.', q: '¼ di giro', v: 'Vite', pd: 'Punto duro', sec: 'a secco', s: [
      ['Prima la sicurezza', ['Prima di ogni regolazione, scarica l’arma e tieni la canna verso i bersagli.', 'K12: otturatore aperto, nessun pallino. SP e HP: caricatore tolto, otturatore aperto, camera vuota.', 'Una sola vite alla volta, un quarto di giro al massimo. Non stringere mai una vite a fondo.']],
      ['Pesa e annota il punto di partenza', ['Prepara il tiro a secco. K12: vite SS sul riferimento S. SP e HP: percussore di protezione in plastica, nessuna cartuccia vicino.', 'Pesa lo scatto: con l’arma armata e la canna in verticale, deve sollevare il peso senza scattare.', 'Annota questo peso, poi ogni quarto di giro dato e il suo senso. Potrai sempre tornare indietro.']],
      ['Posiziona il grilletto', ['Allenta la vite RG, poi sposta avanti o indietro il grilletto.', 'Il polpastrello della prima falange deve appoggiarsi al centro del grilletto.', 'Il dito arretra diritto, senza sfregare l’impugnatura. Stringi di nuovo la vite RG.']],
      ['Regola la corsa del primo tempo', ['Prima dai un po’ di gioco al triggerstop: vite TS, un quarto di giro in senso antiorario. Si regolerà per ultimo.', 'Il primo tempo è il percorso del dito fino al punto duro, dove sente l’appoggio. Si regola con la vite CP.', 'In senso orario la corsa si accorcia: il punto duro arriva prima.', 'Su SP e HP, riprendi poi la vite PG, che elimina il gioco prima del primo tempo.', 'Attenzione: con CP troppo stretta, lo scatto non si riaggancia più. Svita.']],
      ['Regola la durezza del primo tempo', ['È il peso che il dito prende prima del punto duro. Vite PT sulla K12, vite PP su SP e HP.', 'In senso orario il primo tempo si indurisce, e aumenta anche il peso di sgancio.', 'In senso antiorario si ammorbidisce, e il peso di sgancio può scendere sotto il minimo.', 'Pesa dopo ogni regolazione.']],
      ['Regola il peso del secondo tempo', ['È il peso da aggiungere, dopo il punto duro, per far partire il colpo. Vite PA sulla K12, vite PS su SP e HP.', 'In senso orario aumenta.', 'In senso antiorario diminuisce. Sotto il minimo, l’arma è rifiutata al controllo.', 'Il totale deve restare sopra i 500 grammi a 10 metri, e sopra i 1000 grammi a 25 metri. Tieni un piccolo margine.']],
      ['Regola il triggerstop per ultimo', ['La vite TS ferma il dito dopo la partenza del colpo. Troppo lontana, il dito continua e può trascinare l’arma.', 'Avvita a piccoli passi, in senso orario, verificando a secco che il colpo parta liberamente.', 'Troppo stretta, il dito tocca il fermo prima della partenza e il colpo non parte più. Svita.']],
      ['Verifica tutto', ['Pesa di nuovo, più volte: l’arma deve sollevare il peso a ogni prova.', 'Fai dieci scatti a secco, prendendo bene il primo tempo ogni volta.', 'Lo scatto deve riagganciarsi ogni volta. Al minimo dubbio, fermati e fai vedere l’arma a un armaiolo.', 'Riporta l’arma al tiro reale: vite SS su F per la K12, percussore originale per SP e HP. Spara cinque colpi, poi annota le regolazioni.']]] },
    pt: { h: 'O tutorial animado, com voz', n: 'Desenhos esquemáticos: cursos e pesos são valores ilustrativos. A voz regula-se em «A voz», no fundo da página.', q: '¼ de volta', v: 'Parafuso', pd: 'Ponto duro', sec: 'em seco', s: [
      ['Primeiro, a segurança', ['Antes de qualquer afinação, descarrega a arma e mantém o cano virado para os alvos.', 'K12: culatra aberta, sem chumbo. SP e HP: carregador retirado, culatra aberta, câmara vazia.', 'Um só parafuso de cada vez, um quarto de volta no máximo. Nunca apertes um parafuso até ao fundo.']],
      ['Pesa e anota o ponto de partida', ['Prepara o tiro em seco. K12: parafuso SS na marca S. SP e HP: percutor de proteção em plástico, sem munições por perto.', 'Pesa o gatilho: com a arma armada e o cano na vertical, tem de levantar o peso sem disparar.', 'Anota esse peso e depois cada quarto de volta dado, e o seu sentido. Poderás sempre voltar atrás.']],
      ['Posiciona a cauda do gatilho', ['Desaperta o parafuso RG e avança ou recua a cauda do gatilho.', 'A polpa da primeira falange deve apoiar-se no meio da cauda do gatilho.', 'O dedo recua a direito, sem roçar no punho. Volta a apertar o parafuso RG.']],
      ['Afina o curso do primeiro tempo', ['Primeiro dá um pouco de folga ao triggerstop: parafuso TS, um quarto de volta no sentido anti-horário. Será afinado no fim.', 'O primeiro tempo é o caminho do dedo até ao ponto duro, o sítio onde sente o apoio. Regula-se com o parafuso CP.', 'No sentido horário, o curso encurta: o ponto duro chega mais cedo.', 'Nas SP e HP, volta depois a afinar o parafuso PG, que tira a folga antes do primeiro tempo.', 'Atenção: com CP demasiado apertado, o gatilho já não engata. Desaperta.']],
      ['Afina a dureza do primeiro tempo', ['É o peso que o dedo toma antes do ponto duro. Parafuso PT na K12, parafuso PP nas SP e HP.', 'No sentido horário, o primeiro tempo endurece e o peso de disparo também aumenta.', 'No sentido anti-horário, suaviza e o peso de disparo pode ficar abaixo do mínimo.', 'Pesa depois de cada afinação.']],
      ['Afina o peso do segundo tempo', ['É o peso a acrescentar, depois do ponto duro, para o tiro partir. Parafuso PA na K12, parafuso PS nas SP e HP.', 'No sentido horário, aumenta.', 'No sentido anti-horário, diminui. Abaixo do mínimo, a arma é recusada no controlo.', 'O total tem de ficar acima de 500 gramas a 10 metros, e de 1000 gramas a 25 metros. Mantém uma pequena margem.']],
      ['Afina o triggerstop no fim', ['O parafuso TS para o dedo depois do tiro. Demasiado longe, o dedo continua e pode arrastar a arma.', 'Aperta aos poucos, no sentido horário, verificando em seco que o tiro parte livremente.', 'Demasiado apertado, o dedo bate no batente antes da partida e o tiro já não sai. Desaperta.']],
      ['Verifica tudo', ['Pesa de novo, várias vezes: a arma tem de levantar o peso em cada tentativa.', 'Faz dez disparos em seco, tomando bem o primeiro tempo de cada vez.', 'O gatilho tem de engatar todas as vezes. À menor dúvida, para e mostra a arma a um armeiro.', 'Volta a pôr a arma em tiro real: parafuso SS em F na K12, percutor original nas SP e HP. Dá cinco tiros e anota as tuas afinações.']]] }
  };
  var LG = (document.documentElement.lang || 'fr').slice(0, 2), t = TX[LG] || TX.fr, DP = TX[LG] && LG !== 'fr' ? ': ' : ' : ';
  var C = 'currentColor', A = 'var(--acc,#12938a)', R = '#e5473d', V = '#1f8a4c', F = ['#0e756e', '#a85f00', '#5b6673'];
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o) { return '<text x="' + x + '" y="' + y + '" font-size="16.5" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', FIN = 'text-anchor="end" ';
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + R + '"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0 -12l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  /* rot en degrés ; sens : 1 horaire, -1 antihoraire, 0 rien */
  function vis(x, y, rot, sens, n1, n2) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="24" fill="' + A + '" fill-opacity=".2" stroke="' + C + '" stroke-width="2"/><path d="M' + (x - 17) + ' ' + y + 'H' + (x + 17) + '" stroke="' + C + '" stroke-width="5" transform="rotate(' + rot.toFixed(1) + ' ' + x + ' ' + y + ')"/>';
    if (sens) s += '<g transform="translate(' + x + ' ' + y + ') scale(' + sens + ' 1)"><path d="M-23 -23A32.5 32.5 0 0 1 23 -23" fill="none" stroke="' + R + '" stroke-width="3"/><path d="M29 -16L17 -21L27 -29Z" fill="' + R + '"/></g>';
    return s + T(x, y + 43, n1, MID + GR) + (n2 ? T(x, y + 61, n2, MID + GR) : '');
  }
  function carnet(x, y, n) { var s = '<rect x="' + x + '" y="' + y + '" width="92" height="116" rx="7" fill="' + A + '" fill-opacity=".12" stroke="' + C + '" stroke-width="2"/>', i; for (i = 0; i < 5; i++) s += '<path d="M' + (x - 5) + ' ' + (y + 16 + i * 21) + 'h10" stroke="' + C + '" stroke-width="3"/>'; for (i = 0; i < 4; i++) { var a = lim(n - i); if (a > 0) s += '<path d="M' + (x + 18) + ' ' + (y + 25 + i * 23) + 'h' + 58 * a + '" stroke="' + A + '" stroke-width="5" stroke-linecap="round"/>'; } return s; }
  /* le pistolet, de côté ; c : ouverture du capot */
  function pistolet(c) {
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M92 124q2 22 22 20q10 -4 8 -20" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M102 124q-7 8 1 15" fill="none" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>' +
      '<path d="M58 104H112V97H58Z" fill="' + A + '" stroke="' + C + '" stroke-width="2" transform="rotate(' + (-52 * c) + ' 58 104)"/>';
  }
  /* la pesée : canon à la verticale, le poids pend à la queue de détente ; m : hauteur soulevée */
  function pesee(x, m, g) {
    var y = -26 * m;
    return '<g transform="translate(' + x + ' ' + (188 + y) + ') rotate(-90) scale(.72) translate(-40 -110)">' + pistolet(0) + '</g>' +
      '<path d="M' + (x + 19) + ' ' + (143 + y) + 'V' + (174 + y) + '" stroke="' + C + '" stroke-width="2.5"/><path d="M' + (x + 1) + ' ' + (174 + y) + 'h36l5 28h-46Z" fill="' + R + '" stroke="' + C + '" stroke-width="2"/>' + T(x + 19, 194 + y, g, MID + GR + 'style="fill:#fff"') + '<path d="M' + (x - 26) + ' 206H' + (x + 78) + '" stroke="' + C + '" stroke-width="5"/>';
  }

  /* ---------- la détente : trois moments, une courbe ---------- */
  var B = { l1: 84, l2: 38, l3: 62, w: 270, p: 250 };
  function plus(d) { var r = {}; for (var k in B) r[k] = B[k] + (d[k] || 0); return r; }
  function Y(g) { return 212 - g * .2; }
  function geo(e) { var a = 34 + e.l1, b = a + e.l2; return { a: a, b: b, c: b + e.l3, t: e.w + e.p }; }
  function trace(e) { var k = geo(e); return 'M34 212L44 ' + Y(e.w * .93) + 'L' + k.a + ' ' + Y(e.w) + 'L' + k.b + ' ' + Y(k.t); }
  /* e : réglage ; m : moment mis en avant (0, 1, 2 ou -1) ; f : position du doigt (0 à 1) ; x : options */
  function courbe(e, m, f, x) {
    x = x || {}; var k = geo(e), p = 34 + (k.c - 34) * f, s = '', bas = k.t < 500;
    if (x.bute) p = Math.min(p, k.b - 5);
    s += '<rect x="' + (p - 66) + '" y="16" width="62" height="24" rx="12" fill="#f0c9a8" stroke="' + C + '" stroke-width="1.5"/><path d="M' + (p - 5) + ' 0q14 27 0 54h9q14 -27 0 -54Z" fill="' + A + '" stroke="' + C + '" stroke-width="1.5"/>';
    var bt = x.bute ? k.b + 6 : k.c + 11; s += '<path d="M' + bt + ' 20h16v16h-16Z" fill="' + (m === 2 ? R : 'none') + '" stroke="' + C + '" stroke-width="1.5"/>';
    [[34, k.a], [k.a, k.b], [k.b, k.c]].forEach(function (z, i) { s += '<rect x="' + z[0] + '" y="60" width="' + Math.max(0, z[1] - z[0]) + '" height="20" fill="' + F[i] + '" fill-opacity="' + (m < 0 || m === i ? 1 : .4) + '"/>' + (z[1] - z[0] > 14 ? T((z[0] + z[1]) / 2, 75, i + 1, MID + GR + 'style="fill:#fff"') : ''); });
    s += '<path d="M34 88V212H238" fill="none" stroke="' + C + '"/><path d="M34 ' + Y(500) + 'H238" stroke="' + R + '" stroke-dasharray="4 4"/>' + T(6, Y(500) - 5, '500 g', 'style="fill:' + R + '"');
    if (x.ref) s += '<path d="' + trace(B) + '" fill="none" stroke="' + C + '" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>';
    s += '<path d="' + trace(e) + '" fill="none" stroke="' + A + '" stroke-width="4" stroke-linejoin="round"/>' + (x.bute ? '' : '<path d="M' + k.b + ' ' + Y(k.t) + 'V212H' + k.c + '" fill="none" stroke="' + A + '" stroke-width="2.5"/>');
    /* le point dur : fin de la bossette, début du second temps */
    s += '<circle cx="' + k.a + '" cy="' + Y(e.w) + '" r="8" fill="#ffd60a" stroke="' + C + '" stroke-width="2"/>' + T(Math.max(k.a + 6, 106, t.pd.length * 9 + 8), Y(e.w) - 14, t.pd, FIN + GR + 'style="paint-order:stroke;stroke:var(--card,#fff);stroke-width:4px"');
    var g; if (p <= 44) g = e.w * .93 * (p - 34) / 10; else if (p <= k.a) g = e.w * (.93 + .07 * (p - 44) / (k.a - 44)); else if (p <= k.b) g = e.w + e.p * (p - k.a) / (k.b - k.a); else g = 0;
    s += '<circle cx="' + p + '" cy="' + Y(g) + '" r="6.5" fill="' + R + '" stroke="#fff"/>';
    if (x.poids) s += T(k.b + 9, bas ? Y(k.t) + 22 : Math.max(98, Y(k.t) - 2), Math.round(k.t) + ' g', GR + 'style="paint-order:stroke;stroke:var(--card,#fff);stroke-width:4px;fill:' + (bas ? R : V) + '"');
    return s;
  }
  /* le doigt vu de dessus, tireur droitier ; x : position de la détente ; r : recul */
  function doigt(x, r, a, b) {
    var p = x - 30 * r;
    return '<path d="M20 52H120Q134 52 134 66V96Q134 108 120 108H20Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M134 66H318V94H134" fill="' + A + '" fill-opacity=".12" stroke="' + C + '" stroke-width="2"/>' +
      '<path d="M20 128Q60 118 96 130Q124 140 ' + (p - 2) + ' 172L' + (p + 30) + ' 158Q150 112 98 102Q60 96 20 112" fill="#f0c9a8" stroke="none" opacity="0"/>' +
      '<rect x="' + (p + 6) + '" y="62" width="30" height="118" rx="15" fill="#f0c9a8" stroke="' + C + '" stroke-width="2"/><path d="M' + (p + 10) + ' 108h22" stroke="' + C + '" stroke-width="1.5"/><path d="M' + (p + 21) + ' 180Q' + (p + 10) + ' 208 60 210H20V170H70Q' + (p + 2) + ' 170 ' + (p + 6) + ' 150" fill="#f0c9a8" stroke="' + C + '" stroke-width="2"/>' +
      '<rect x="' + (p - 5) + '" y="66" width="10" height="32" rx="4" fill="' + C + '"/>' + op(a, '<circle cx="' + (p + 6) + '" cy="82" r="19" fill="none" stroke="' + R + '" stroke-width="3.5"/>') + op(b, '<path d="M250 82H222" stroke="' + R + '" stroke-width="4"/><path d="M212 82l12 -7v14z" fill="' + R + '"/>');
  }
  function va(u) { return doux((u % 1) * 1.6 - .25); } /* un geste du doigt pendant une phrase */

  var D = [
    function (u) { /* sécurité */
      if (u >= 2) return vis(120, 104, 90 * doux((u - 2) * 1.6), 1, t.q) + ok(232, 104, (u - 2.5) * 4);
      var c = doux((u - 1) * 2);
      return pistolet(c) + '<path d="M304 62V158" stroke="' + C + '" stroke-width="5"/>' + op(u * 3, '<path d="M234 110H' + (234 + 48 * doux(u * 1.6)) + '" stroke="' + R + '" stroke-width="3"/><path d="M292 110l-11 -6v12z" fill="' + R + '"/>') + ok(170, 200, (u - 1.5) * 4);
    },
    function (u) { /* préparer le tir à sec, puis peser et noter */
      u = u < 1 ? u + 2 : u - 1;
      if (u >= 2) { var r = -60 * doux((u - 2) * 2 - .3); return vis(96, 100, 30 + r, -1, 'K12' + DP + 'SS') + T(52, 84, 'S', GR + 'style="font-size:20px;fill:' + V + '"') + T(140, 84, 'F', MID + GR + 'style="font-size:20px"') + op((u - 2.45) * 4, '<path d="M204 88H256V112H204Z" fill="#ffd60a" stroke="' + C + '" stroke-width="2"/><path d="M256 95H288V105H256Z" fill="#ffd60a" stroke="' + C + '" stroke-width="2"/>' + T(246, 143, 'SP, HP', MID + GR)) + ok(170, 196, (u - 2.7) * 5); }
      return pesee(82, doux((u - .3) * 2), '500') + (u >= 1 ? carnet(228, 50, (u - 1) * 4.4) : '') + ok(176, 60, (u - .75) * 5);
    },
    function (u) { /* RG */
      var x = 170 + (u < 1 ? 26 * Math.sin(lim(u * 1.2) * Math.PI * 2) : 0);
      return doigt(x, u >= 2 ? va(u) * (u % 1 < .98 ? 1 : 1) : 0, (u - 1.2) * 4, (u - 2) * 4) + T(282, 40, t.v + ' RG', MID + GR) + ok(290, 190, (u - 2.7) * 5);
    },
    function (u) { /* TS desserrée, puis CP, PG */
      if (u < 1) return courbe(plus({ l3: 22 * doux(u * 1.6 - .3) }), 2, 0, { ref: 1 }) + vis(286, 104, -90 * doux(u * 1.6 - .3), -1, 'TS');
      var a = doux((u - 2) * 1.8 - .2), pg = u >= 3 && u < 4;
      if (u >= 4) return courbe(plus({ l1: -72 * doux((u - 4) * 1.6), l3: 22 }), 0, 0, { ref: 1 }) + vis(286, 104, 90 + 330 * doux((u - 4) * 1.6), 1, 'CP') + non(286, 190, (u - 4.6) * 5);
      return courbe(plus({ l1: -40 * a, l3: 22 }), 0, u < 2 ? .42 * va(u) : pg ? .25 * va(u) : 0, { ref: 1 }) + vis(286, 104, pg ? 90 * doux((u - 3) * 1.6 - .2) : 90 * a, u >= 2 ? 1 : 0, pg ? 'PG' : 'CP', pg ? 'SP, HP' : '');
    },
    function (u) { /* PT ou PP */
      var h = doux((u - 1) * 2.2), b = doux((u - 2) * 2.2), w = 80 * h - 130 * b;
      return courbe(plus({ w: w, l3: 22 }), 0, u < 1 ? .42 * va(u) : 0, { ref: 1, poids: u >= 1 }) + vis(286, 96, 90 * h - 180 * b, u < 1 ? 0 : u < 2 ? 1 : u < 3 ? -1 : 0, 'K12' + DP + 'PT', 'SP, HP' + DP + 'PP') + non(286, 200, u >= 3 ? 0 : (u - 2.6) * 5) + (u >= 3 ? op((u - 3) * 4, T(286, 194, '⚖', MID + 'style="font-size:34px"')) : '');
    },
    function (u) { /* PA ou PS */
      var h = doux((u - 1) * 2.2), b = doux((u - 2) * 2), r = doux((u - 3) * 2), p = 90 * h - 170 * b + 80 * r;
      return courbe(plus({ p: p, l3: 22 }), 1, u < 1 ? .72 * va(u) : 0, { ref: 1, poids: u >= 1 }) + vis(286, 96, 90 * h - 180 * b + 90 * r, u < 1 ? 0 : u < 2 ? 1 : u < 3 ? -1 : 1, 'K12' + DP + 'PA', 'SP, HP' + DP + 'PS') + non(286, 200, u >= 3 ? 0 : (u - 2.6) * 5) + ok(286, 200, (u - 3.5) * 5);
    },
    function (u) { /* TS */
      var a = doux((u - 1) * 1.8 - .2), z = u >= 2;
      return courbe(plus({ l3: 22 - 66 * a }), 2, u < 1 ? va(u) : z ? .98 * doux((u - 2) * 2.4) : a >= 1 ? 1 : 0, { bute: z }) + vis(286, 104, 180 * a + (z ? 90 * doux((u - 2) * 3) : 0), u < 1 ? 0 : 1, 'TS') + ok(286, 190, z ? 0 : (u - 1.7) * 5) + non(286, 190, (u - 2.5) * 5);
    },
    function (u) { /* contrôle */
      if (u < 1) return pesee(110, doux(u * 2 - .4), '500') + ok(250, 110, (u - .75) * 5);
      if (u < 3) { var n = u < 2 ? Math.min(10, Math.floor((u - 1) * 12)) : 10; return courbe(plus({ l3: -44 }), -1, u < 2 ? ((u - 1) * 10) % 1 : 0, {}) + T(286, 76, n + ' / 10', MID + GR + 'style="font-size:22px"') + T(286, 100, t.sec, MID) + ok(286, 150, (u - 2.3) * 4); }
      var c = '<circle cx="104" cy="112" r="92" fill="#f5f1e4" stroke="#8b8b8b"/><circle cx="104" cy="112" r="68" fill="#23272d"/><circle cx="104" cy="112" r="40" fill="none" stroke="#aab0b8"/><circle cx="104" cy="112" r="16" fill="none" stroke="#aab0b8"/>';
      [[-8, -5], [9, -4], [2, 9], [-9, 6], [6, -6]].forEach(function (g, i) { c += op(((u - 3) * 7 - i) * 3, '<circle cx="' + (104 + g[0]) + '" cy="' + (112 + g[1]) + '" r="6.5" fill="' + R + '" stroke="#fff" stroke-width="1.5"/>'); });
      return c + carnet(232, 50, (u - 3.5) * 8);
    }
  ];
  var tuto = { titre: t.h, note: t.n, dessins: D, scenes: t.s };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
