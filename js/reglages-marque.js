/* Pages « Le matériel par marque » : animation « à vous de régler » (hausse, puis détente), 6 langues.
   Conteneur : <div id="pardini-anim"></div> (marque-pardini.html) ou <div id="steyr-anim"></div> (marque-steyr.html).
   Textes communs dans TX ; ce qui change pour Steyr dans SY. Poids de départ et effet d'un quart de tour : valeurs d'illustration, dans M.
   Voix : js/voix-commune.js (zones #prHm et #prDm). */
(function () {
  'use strict';
  var box = document.getElementById('pardini-anim') || document.getElementById('steyr-anim'); if (!box) return;
  var STEYR = box.id === 'steyr-anim', CLIC = STEYR ? 1.2 : 1.8;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  var TX = {
    fr: { loc: 'fr-FR', h1: 'La hausse de la K12 : centrez le groupement', h2: 'La détente : tournez une vis, puis pressez', vis: 'Vis', cw: 'sens horaire', ccw: 'sens antihoraire', nw: 'Nouveau groupement', sol: 'Montrer la solution', press: '▶ Presser la détente', rz: 'Réglage de départ', tgt: 'Cible 10 m avec cinq impacts', crv: 'Courbe du poids sur la détente selon la course du doigt', x: 'Course du doigt', y: 'Poids', min: 'minimum',
      v2: ['hauteur', '↻ plus bas · ↺ plus haut'], v1: ['latéral', '↻ à droite · ↺ à gauche'],
      cp: ['course de la bossette', '↻ raccourcit'], pt: ['dureté de la bossette', '↻ durcit'], pa: ['poids du second temps', '↻ augmente'], ca: ['course d’accrochage', 'à laisser à un spécialiste'], ts: ['triggerstop', '↻ raccourcit la course après le départ'], cpS: '↻ raccourcit, puis reprendre la vis PG', cs: ['course du second temps', '↻ allonge · ↺ jusqu’à la détente directe'],
      ok: 'Groupement centré : la hausse est réglée.', off: 'Le groupement est {a}. Un clic = {c} mm.', and: ' et ', up: '{n} mm trop haut', dn: '{n} mm trop bas', le: '{n} mm trop à gauche', ri: '{n} mm trop à droite',
      w: 'Poids de départ : {g} g. ', mTS: 'Attention : TS trop serrée, le coup ne part plus. Dévissez.', mCP: 'Attention : CP trop serrée, la détente ne raccroche plus. Dévissez.', low: 'Sous le minimum de {m} g : refusé au contrôle des armes.', dir: 'Second temps supprimé : détente directe.', good: 'Conforme au minimum de {m} g.', end: 'Limite de l’animation atteinte pour la vis {v}.',
      go: 'Le doigt prend la bossette, puis monte sur le second temps…', rCP: 'CP trop serrée : la détente n’est pas accrochée. Dévissez et faites contrôler l’arme.', rTS: 'Le doigt bute sur le triggerstop avant le départ : le coup ne part pas. Dévissez TS.', shot: 'Départ du coup à {g} g. ', lng: 'Longue course après le départ : le doigt peut entraîner l’arme.', stp: 'Le doigt s’arrête sur le triggerstop.',
      note: 'Animation de principe : les poids et l’effet de chaque quart de tour sont des valeurs d’illustration. Sur l’arme, un quart de tour à la fois, puis un contrôle au peson.', lk: 'Voir les pièces bouger : le mécanisme de détente' },
    en: { loc: 'en-GB', h1: 'The K12 rear sight: centre the group', h2: 'The trigger: turn a screw, then squeeze', vis: 'Screw', cw: 'clockwise', ccw: 'anticlockwise', nw: 'New group', sol: 'Show the solution', press: '▶ Squeeze the trigger', rz: 'Starting settings', tgt: '10 m target with five hits', crv: 'Curve of trigger weight against finger travel', x: 'Finger travel', y: 'Weight', min: 'minimum',
      v2: ['height', '↻ lower · ↺ higher'], v1: ['side', '↻ right · ↺ left'],
      cp: ['first stage travel', '↻ shortens'], pt: ['first stage weight', '↻ increases'], pa: ['second stage weight', '↻ increases'], ca: ['sear engagement travel', 'leave it to a specialist'], ts: ['triggerstop', '↻ shortens the travel after the shot'], cpS: '↻ shortens, then readjust screw PG', cs: ['second stage travel', '↻ lengthens · ↺ down to single-stage'],
      ok: 'Group centred: the rear sight is set.', off: 'The group is {a}. One click = {c} mm.', and: ' and ', up: '{n} mm too high', dn: '{n} mm too low', le: '{n} mm too far left', ri: '{n} mm too far right',
      w: 'Trigger weight: {g} g. ', mTS: 'Warning: TS too tight, the shot no longer fires. Unscrew it.', mCP: 'Warning: CP too tight, the sear no longer re-engages. Unscrew it.', low: 'Below the {m} g minimum: refused at equipment control.', dir: 'Second stage removed: single-stage trigger.', good: 'Meets the {m} g minimum.', end: 'Limit of the animation reached for screw {v}.',
      go: 'The finger takes up the first stage, then builds on the second stage…', rCP: 'CP too tight: the sear is not engaged. Unscrew it and have the pistol checked.', rTS: 'The finger hits the triggerstop before the shot breaks: no shot. Unscrew TS.', shot: 'The shot breaks at {g} g. ', lng: 'Long travel after the shot: the finger may pull the pistol.', stp: 'The finger stops on the triggerstop.',
      note: 'Schematic animation: the weights and the effect of each quarter turn are illustrative values. On the pistol, turn a quarter turn at a time, then check with a test weight.', lk: 'See the parts move: the trigger mechanism' },
    de: { loc: 'de-DE', h1: 'Die Kimme der K12: die Schussgruppe zentrieren', h2: 'Der Abzug: Schraube drehen, dann abziehen', vis: 'Schraube', cw: 'im Uhrzeigersinn', ccw: 'gegen den Uhrzeigersinn', nw: 'Neue Schussgruppe', sol: 'Lösung zeigen', press: '▶ Abziehen', rz: 'Ausgangseinstellung', tgt: '10-m-Scheibe mit fünf Treffern', crv: 'Kurve des Abzugsgewichts über den Fingerweg', x: 'Fingerweg', y: 'Gewicht', min: 'Minimum',
      v2: ['Höhe', '↻ tiefer · ↺ höher'], v1: ['Seite', '↻ rechts · ↺ links'],
      cp: ['Vorzugsweg', '↻ verkürzt'], pt: ['Vorzugsgewicht', '↻ erhöht'], pa: ['Gewicht der zweiten Stufe', '↻ erhöht'], ca: ['Weg der Abzugsüberdeckung', 'einem Fachmann überlassen'], ts: ['Triggerstop', '↻ verkürzt den Weg nach dem Schuss'], cpS: '↻ verkürzt, danach PG nachstellen', cs: ['Weg der zweiten Stufe', '↻ verlängert · ↺ bis zum einstufigen Abzug'],
      ok: 'Schussgruppe zentriert: Die Kimme ist eingestellt.', off: 'Die Schussgruppe liegt {a}. Ein Klick = {c} mm.', and: ' und ', up: '{n} mm zu hoch', dn: '{n} mm zu tief', le: '{n} mm zu weit links', ri: '{n} mm zu weit rechts',
      w: 'Abzugsgewicht: {g} g. ', mTS: 'Achtung: TS zu fest, der Schuss löst nicht mehr aus. Herausdrehen.', mCP: 'Achtung: CP zu fest, der Abzug rastet nicht mehr ein. Herausdrehen.', low: 'Unter dem Minimum von {m} g: bei der Waffenkontrolle abgelehnt.', dir: 'Zweite Stufe entfernt: einstufiger Abzug.', good: 'Minimum von {m} g eingehalten.', end: 'Grenze der Animation für Schraube {v} erreicht.',
      go: 'Der Finger nimmt den Vorzug auf, dann baut er den Druck auf der zweiten Stufe auf…', rCP: 'CP zu fest: Der Abzug ist nicht eingerastet. Herausdrehen und die Waffe prüfen lassen.', rTS: 'Der Finger stößt vor der Auslösung an den Triggerstop: kein Schuss. TS herausdrehen.', shot: 'Schussauslösung bei {g} g. ', lng: 'Langer Weg nach dem Schuss: Der Finger kann die Waffe mitziehen.', stp: 'Der Finger stoppt am Triggerstop.',
      note: 'Prinzipanimation: Die Gewichte und die Wirkung jeder Vierteldrehung sind Beispielwerte. An der Waffe immer nur eine Vierteldrehung, dann mit dem Prüfgewicht kontrollieren.', lk: 'Die Teile in Bewegung sehen: der Abzugsmechanismus' },
    es: { loc: 'es-ES', h1: 'El alza de la K12: centrar la agrupación', h2: 'El disparador: girar un tornillo y luego presionar', vis: 'Tornillo', cw: 'sentido horario', ccw: 'sentido antihorario', nw: 'Nueva agrupación', sol: 'Mostrar la solución', press: '▶ Presionar el disparador', rz: 'Ajuste inicial', tgt: 'Diana de 10 m con cinco impactos', crv: 'Curva del peso del disparador según el recorrido del dedo', x: 'Recorrido del dedo', y: 'Peso', min: 'mínimo',
      v2: ['altura', '↻ más bajo · ↺ más alto'], v1: ['lateral', '↻ derecha · ↺ izquierda'],
      cp: ['recorrido del primer tiempo', '↻ acorta'], pt: ['dureza del primer tiempo', '↻ endurece'], pa: ['peso del segundo tiempo', '↻ aumenta'], ca: ['recorrido de enganche', 'dejarlo a un especialista'], ts: ['triggerstop', '↻ acorta el recorrido tras el disparo'], cpS: '↻ acorta, luego reajustar el PG', cs: ['recorrido del segundo tiempo', '↻ alarga · ↺ hasta un solo tiempo'],
      ok: 'Agrupación centrada: el alza está ajustada.', off: 'La agrupación está {a}. Un clic = {c} mm.', and: ' y ', up: '{n} mm demasiado alta', dn: '{n} mm demasiado baja', le: '{n} mm demasiado a la izquierda', ri: '{n} mm demasiado a la derecha',
      w: 'Peso de disparo: {g} g. ', mTS: 'Atención: TS demasiado apretado, el disparo ya no sale. Hay que aflojarlo.', mCP: 'Atención: CP demasiado apretado, el disparador ya no engancha. Hay que aflojarlo.', low: 'Por debajo del mínimo de {m} g: rechazada en el control de armas.', dir: 'Segundo tiempo suprimido: disparador de un solo tiempo.', good: 'Cumple el mínimo de {m} g.', end: 'Límite de la animación alcanzado para el tornillo {v}.',
      go: 'El dedo toma el primer tiempo y luego sube en el segundo…', rCP: 'CP demasiado apretado: el disparador no está enganchado. Hay que aflojarlo y hacer revisar el arma.', rTS: 'El dedo topa con el triggerstop antes de la salida: no hay disparo. Hay que aflojar TS.', shot: 'El disparo sale a {g} g. ', lng: 'Recorrido largo tras el disparo: el dedo puede arrastrar el arma.', stp: 'El dedo se detiene en el triggerstop.',
      note: 'Animación de principio: los pesos y el efecto de cada cuarto de vuelta son valores ilustrativos. En el arma, un cuarto de vuelta cada vez y luego un control con la pesa.', lk: 'Ver las piezas en movimiento: el mecanismo del disparador' },
    it: { loc: 'it-IT', h1: 'La tacca di mira della K12: centrare la rosata', h2: 'Lo scatto: girare una vite, poi premere', vis: 'Vite', cw: 'senso orario', ccw: 'senso antiorario', nw: 'Nuova rosata', sol: 'Mostra la soluzione', press: '▶ Premere il grilletto', rz: 'Regolazione iniziale', tgt: 'Bersaglio 10 m con cinque colpi', crv: 'Curva del peso di scatto secondo la corsa del dito', x: 'Corsa del dito', y: 'Peso', min: 'minimo',
      v2: ['altezza', '↻ più basso · ↺ più alto'], v1: ['laterale', '↻ a destra · ↺ a sinistra'],
      cp: ['corsa del primo tempo', '↻ accorcia'], pt: ['durezza del primo tempo', '↻ indurisce'], pa: ['peso del secondo tempo', '↻ aumenta'], ca: ['corsa di aggancio', 'da lasciare a uno specialista'], ts: ['triggerstop', '↻ accorcia la corsa dopo il colpo'], cpS: '↻ accorcia, poi riprendere la vite PG', cs: ['corsa del secondo tempo', '↻ allunga · ↺ fino allo scatto diretto'],
      ok: 'Rosata centrata: la tacca di mira è regolata.', off: 'La rosata è {a}. Un clic = {c} mm.', and: ' e ', up: '{n} mm troppo alta', dn: '{n} mm troppo bassa', le: '{n} mm troppo a sinistra', ri: '{n} mm troppo a destra',
      w: 'Peso di sgancio: {g} g. ', mTS: 'Attenzione: TS troppo stretta, il colpo non parte più. Bisogna svitarla.', mCP: 'Attenzione: CP troppo stretta, lo scatto non si riaggancia più. Bisogna svitarla.', low: 'Sotto il minimo di {m} g: rifiutata al controllo armi.', dir: 'Secondo tempo eliminato: scatto diretto.', good: 'Rispetta il minimo di {m} g.', end: 'Limite dell’animazione raggiunto per la vite {v}.',
      go: 'Il dito prende il primo tempo, poi sale sul secondo…', rCP: 'CP troppo stretta: lo scatto non è agganciato. Bisogna svitarla e far controllare l’arma.', rTS: 'Il dito tocca il triggerstop prima della partenza: nessun colpo. Bisogna svitare TS.', shot: 'Il colpo parte a {g} g. ', lng: 'Corsa lunga dopo il colpo: il dito può trascinare l’arma.', stp: 'Il dito si ferma sul triggerstop.',
      note: 'Animazione di principio: i pesi e l’effetto di ogni quarto di giro sono valori illustrativi. Sull’arma, un quarto di giro alla volta, poi un controllo con il pesascatto.', lk: 'Vedere i pezzi in movimento: il meccanismo di scatto' },
    pt: { loc: 'pt-PT', h1: 'A alça da K12: centrar o agrupamento', h2: 'O gatilho: rodar um parafuso, depois premir', vis: 'Parafuso', cw: 'sentido horário', ccw: 'sentido anti-horário', nw: 'Novo agrupamento', sol: 'Mostrar a solução', press: '▶ Premir o gatilho', rz: 'Afinação inicial', tgt: 'Alvo de 10 m com cinco impactos', crv: 'Curva do peso do gatilho segundo o curso do dedo', x: 'Curso do dedo', y: 'Peso', min: 'mínimo',
      v2: ['altura', '↻ mais baixo · ↺ mais alto'], v1: ['lateral', '↻ à direita · ↺ à esquerda'],
      cp: ['curso do primeiro tempo', '↻ encurta'], pt: ['dureza do primeiro tempo', '↻ endurece'], pa: ['peso do segundo tempo', '↻ aumenta'], ca: ['curso de engate', 'deixar a um especialista'], ts: ['triggerstop', '↻ encurta o curso depois do tiro'], cpS: '↻ encurta, depois reajustar o PG', cs: ['curso do segundo tempo', '↻ alonga · ↺ até um só tempo'],
      ok: 'Agrupamento centrado: a alça está afinada.', off: 'O agrupamento está {a}. Um clique = {c} mm.', and: ' e ', up: '{n} mm demasiado alto', dn: '{n} mm demasiado baixo', le: '{n} mm demasiado à esquerda', ri: '{n} mm demasiado à direita',
      w: 'Peso de disparo: {g} g. ', mTS: 'Atenção: TS demasiado apertado, o tiro já não sai. É preciso desapertar.', mCP: 'Atenção: CP demasiado apertado, o gatilho já não engata. É preciso desapertar.', low: 'Abaixo do mínimo de {m} g: recusada no controlo de armas.', dir: 'Segundo tempo eliminado: gatilho de um só tempo.', good: 'Cumpre o mínimo de {m} g.', end: 'Limite da animação atingido para o parafuso {v}.',
      go: 'O dedo toma o primeiro tempo, depois sobe no segundo…', rCP: 'CP demasiado apertado: o gatilho não está engatado. É preciso desapertar e mandar verificar a arma.', rTS: 'O dedo bate no triggerstop antes da partida: não há tiro. É preciso desapertar TS.', shot: 'O tiro parte a {g} g. ', lng: 'Curso longo depois do tiro: o dedo pode arrastar a arma.', stp: 'O dedo para no triggerstop.',
      note: 'Animação de princípio: os pesos e o efeito de cada quarto de volta são valores ilustrativos. Na arma, um quarto de volta de cada vez, depois um controlo com o peso.', lk: 'Ver as peças em movimento: o mecanismo do gatilho' }
  };
  /* Steyr : ce qui remplace les textes communs */
  var SY = {
    fr: {"h1": "La hausse : centrez le groupement", "v2": ["hauteur", "H : le groupement descend · T : il monte"], "v1": ["latéral", "R : le groupement va à gauche · L : à droite"], "to": "tourner vers {l}", "mk": "evo 10, LP 2 (mécanique)", "me": "evo 10 E (électronique)", "cp": ["course de la bossette", "↻ raccourcit"], "cpM": "↻ raccourcit ; dévisser d’abord le Triggerstop", "pt": ["dureté de la bossette", "↻ durcit"], "pa": ["poids de départ", "↻ augmente"], "paM": "↻ augmente ; poignée à enlever", "ts": ["Triggerstop, en dernier", "↻ raccourcit la course après le départ"], "nom": ["Vernis rouge", "décrochement", "réglé en usine : ne jamais toucher"], "mTS": "Triggerstop trop court : il peut dérégler la détente. Dévissez.", "rTS": "Le doigt bute sur le Triggerstop avant le départ : la détente est déréglée. Dévissez la vis 5."},
    en: {"h1": "The rear sight: centre the group", "v2": ["height", "H: the group moves down · T: it moves up"], "v1": ["side", "R: the group moves left · L: right"], "to": "turn towards {l}", "mk": "evo 10, LP 2 (mechanical)", "me": "evo 10 E (electronic)", "cp": ["first stage travel", "↻ shortens"], "cpM": "↻ shortens; back off the triggerstop first", "pt": ["first stage weight", "↻ firmer"], "pa": ["trigger weight", "↻ increases"], "paM": "↻ increases; remove the grip", "ts": ["triggerstop, last", "↻ shortens the travel after the shot"], "nom": ["Red varnish", "sear engagement", "set at the factory: never touch it"], "mTS": "Triggerstop too short: it can upset the trigger. Unscrew it.", "rTS": "The finger hits the triggerstop before the shot breaks: the trigger is out of adjustment. Unscrew screw 5."},
    de: {"h1": "Die Kimme: die Schussgruppe zentrieren", "v2": ["Höhe", "H: Gruppe wandert nach unten · T: nach oben"], "v1": ["Seite", "R: Gruppe wandert nach links · L: nach rechts"], "to": "Richtung {l} drehen", "mk": "evo 10, LP 2 (mechanisch)", "me": "evo 10 E (elektronisch)", "cp": ["Vorzugsweg", "↻ verkürzt"], "cpM": "↻ verkürzt; zuerst den Triggerstop herausdrehen", "pt": ["Vorzugsgewicht", "↻ härter"], "pa": ["Abzugsgewicht", "↻ erhöht"], "paM": "↻ erhöht; Griff abnehmen", "ts": ["Triggerstop, zuletzt", "↻ verkürzt den Weg nach dem Schuss"], "nom": ["Roter Lack", "Abzugsüberdeckung", "im Werk eingestellt: nie berühren"], "mTS": "Triggerstop zu kurz: Er kann den Abzug verstellen. Herausdrehen.", "rTS": "Der Finger stößt vor der Auslösung an den Triggerstop: Der Abzug ist verstellt. Schraube 5 herausdrehen."},
    es: {"h1": "El alza: centrar la agrupación", "v2": ["altura", "H: la agrupación baja · T: sube"], "v1": ["lateral", "R: la agrupación va a la izquierda · L: a la derecha"], "to": "girar hacia {l}", "mk": "evo 10, LP 2 (mecánico)", "me": "evo 10 E (electrónico)", "cp": ["recorrido del primer tiempo", "↻ acorta"], "cpM": "↻ acorta; aflojar antes el triggerstop", "pt": ["dureza del primer tiempo", "↻ endurece"], "pa": ["peso de disparo", "↻ aumenta"], "paM": "↻ aumenta; hay que quitar la empuñadura", "ts": ["triggerstop, al final", "↻ acorta el recorrido tras el disparo"], "nom": ["Barniz rojo", "desenganche", "ajustado en fábrica: no tocar nunca"], "mTS": "Triggerstop demasiado corto: puede desajustar el disparador. Hay que aflojarlo.", "rTS": "El dedo topa con el triggerstop antes de la salida: el disparador está desajustado. Hay que aflojar el tornillo 5."},
    it: {"h1": "La tacca di mira: centrare la rosata", "v2": ["altezza", "H: la rosata scende · T: sale"], "v1": ["laterale", "R: la rosata va a sinistra · L: a destra"], "to": "girare verso {l}", "mk": "evo 10, LP 2 (meccanico)", "me": "evo 10 E (elettronico)", "cp": ["corsa del primo tempo", "↻ accorcia"], "cpM": "↻ accorcia; prima svitare il triggerstop", "pt": ["durezza del primo tempo", "↻ indurisce"], "pa": ["peso di sgancio", "↻ aumenta"], "paM": "↻ aumenta; togliere l’impugnatura", "ts": ["triggerstop, per ultimo", "↻ accorcia la corsa dopo il colpo"], "nom": ["Vernice rossa", "ingaggio dello scatto", "regolato in fabbrica: non toccare mai"], "mTS": "Triggerstop troppo corto: può sregolare lo scatto. Bisogna svitarlo.", "rTS": "Il dito tocca il triggerstop prima della partenza: lo scatto è sregolato. Bisogna svitare la vite 5."},
    pt: {"h1": "A alça: centrar o agrupamento", "v2": ["altura", "H: o agrupamento desce · T: sobe"], "v1": ["lateral", "R: o agrupamento vai para a esquerda · L: para a direita"], "to": "rodar para {l}", "mk": "evo 10, LP 2 (mecânico)", "me": "evo 10 E (eletrónico)", "cp": ["curso do primeiro tempo", "↻ encurta"], "cpM": "↻ encurta; desapertar antes o triggerstop", "pt": ["dureza do primeiro tempo", "↻ endurece"], "pa": ["peso de disparo", "↻ aumenta"], "paM": "↻ aumenta; é preciso tirar o punho", "ts": ["triggerstop, no fim", "↻ encurta o curso depois do tiro"], "nom": ["Verniz vermelho", "desengate", "afinado de fábrica: nunca tocar"], "mTS": "Triggerstop demasiado curto: pode desafinar o gatilho. É preciso desapertar.", "rTS": "O dedo bate no triggerstop antes da partida: o gatilho está desafinado. É preciso desapertar o parafuso 5."}
  };
  var t = TX[LG] || TX.fr; if (STEYR) { var sy = SY[LG] || SY.fr; for (var cle in sy) t[cle] = sy[cle]; }
  function f(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function n0(v) { return v >= 1000 ? v.toLocaleString(t.loc, { useGrouping: true }) : String(v); }
  function n1(v) { return v.toLocaleString(t.loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ROUGE = '#e5473d', ACC = 'var(--acc,#12938a)';

  var st = document.createElement('style');
  st.textContent = '.pr-a{border:1px solid var(--line,#cdd3da);border-radius:14px;padding:1rem;margin:1rem 0}.pr-a h4{margin:.2rem 0 .8rem;font-size:1.1rem}.pr-a h4.pr-2{margin-top:2rem}.pr-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:1.2rem;align-items:center}.pr-g>*{min-width:0}.pr-g svg.pr-s{display:block;width:100%;max-width:420px;margin:auto;font-family:inherit}' +
    '.pr-v{display:flex;align-items:center;gap:.5rem;padding:.4rem 0;border-bottom:1px solid var(--line,#cdd3da)}.pr-v svg{flex:none}.pr-v span{flex:1;min-width:0;line-height:1.3}.pr-v small{display:block;font-size:.85rem}.pr-a button.pr-b{font:inherit;font-weight:700;color:inherit;background:transparent;border:1px solid currentColor;border-radius:10px;min-height:44px;min-width:44px;padding:.4rem .8rem;cursor:pointer}.pr-v button.pr-b{padding:0;font-size:1.4rem;line-height:1}.pr-a button.pr-b[aria-pressed=true],.pr-a button.pr-go{background:#0e756e;border-color:#0e756e;color:#fff}.pr-a button.pr-b:focus-visible{outline:3px solid currentColor;outline-offset:2px}' +
    '.pr-m{display:flex;flex-wrap:wrap;gap:.5rem;margin:.8rem 0}.pr-r{border-left:4px solid ' + ACC + ';padding:.5rem .8rem;margin:.8rem 0 0;min-height:4.6em}.pr-t{transition:transform .35s}@media (prefers-reduced-motion:reduce){.pr-t{transition:none}}@media (max-width:700px){.pr-v .pr-w{display:none}.pr-v span{hyphens:auto;overflow-wrap:anywhere}.pr-c>div:first-child{display:contents}.pr-c svg.pr-s{position:sticky;top:112px;z-index:2;background:var(--bg,#e9ecf0);max-width:300px}}@media print{.pr-a{display:none}}';
  document.head.appendChild(st);
  box.className = 'pr-a';
  box.innerHTML = '<h4>1. ' + t.h1 + '</h4><div class="pr-g"><svg class="pr-s" id="prC" viewBox="0 0 260 260" role="img" aria-label="' + t.tgt + '" style="max-width:320px"></svg><div><div id="prVh"></div><div class="pr-m"><button type="button" class="pr-b" id="prN">' + t.nw + '</button><button type="button" class="pr-b" id="prS">' + t.sol + '</button></div></div></div><p class="pr-r" id="prHm" aria-live="polite" aria-atomic="true"></p>' +
    '<h4 class="pr-2">2. ' + t.h2 + '</h4><div class="pr-m"><button type="button" class="pr-b" id="prK">' + (STEYR ? t.mk : 'K12 (10 m)') + '</button><button type="button" class="pr-b" id="prP">' + (STEYR ? t.me : 'SP, SP RF, HP (25 m)') + '</button></div><div class="pr-g pr-c"><div><svg class="pr-s" id="prU" viewBox="0 0 340 240" role="img" aria-label="' + t.crv + '"></svg><div class="pr-m"><button type="button" class="pr-b pr-go" id="prG">' + t.press + '</button><button type="button" class="pr-b" id="prZ">' + t.rz + '</button></div></div><div id="prVd"></div></div><p class="pr-r" id="prDm" aria-live="polite" aria-atomic="true"></p>' +
    '<p class="note">' + t.note + '</p><p><a href="platine-detente.html">' + t.lk + '</a></p>';
  function $(i) { return document.getElementById(i); }

  function ligne(z, code, nom, aide, bloque, cb, rep) {
    var d = document.createElement('div'); d.className = 'pr-v';
    d.innerHTML = '<svg width="38" height="38" viewBox="0 0 36 36" aria-hidden="true"><g class="pr-t" style="transform-origin:18px 18px"><circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M18 9l7.8 4.5v9L18 27l-7.8-4.5v-9z" fill="' + ACC + '" fill-opacity=".3" stroke="' + ACC + '" stroke-width="1.5"/>' + (rep ? '' : '<path d="M18 3v5" stroke="' + ROUGE + '" stroke-width="3"/>') + '</g></svg><span><b>' + (code.indexOf(t.vis + ' ') ? code : '<i class="pr-w" style="font-style:normal">' + t.vis + ' </i>' + code.slice(t.vis.length + 1)) + '</b> · ' + nom + '<small>' + aide + '</small></span>' +
      (bloque ? '' : '<button type="button" class="pr-b" aria-label="' + t.vis + ' ' + code + ', ' + (rep ? f(t.to, { l: rep[0] }) : t.ccw) + '">' + (rep ? rep[0] : '↺') + '</button><button type="button" class="pr-b" aria-label="' + t.vis + ' ' + code + ', ' + (rep ? f(t.to, { l: rep[1] }) : t.cw) + '">' + (rep ? rep[1] : '↻') + '</button>');
    if (rep) d.querySelector('.pr-t').innerHTML = '<circle cx="18" cy="18" r="15" fill="' + ACC + '" fill-opacity=".15" stroke="currentColor" stroke-width="1.5"/><text x="18" y="24" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor"></text>';
    z.appendChild(d); var g = d.querySelector('.pr-t'), a = 0;
    if (!bloque) { var b = d.querySelectorAll('button'); b[0].onclick = function () { cb(-1); }; b[1].onclick = function () { cb(1); }; }
    return function (s, k) { if (rep) { g.querySelector('text').textContent = rep[s < 0 ? 0 : 1]; return; } a += s * k; g.style.transform = 'rotate(' + a + 'deg)'; };
  }

  /* ---------- 1. la hausse, à l'échelle de la cible 10 m ---------- */
  var E = 1.45, gx = -7, gy = -9, run = 0, s = '';
  for (var i = 1; i <= 10; i++) s += '<circle cx="130" cy="130" r="' + ((5.75 + (10 - i) * 8) * E).toFixed(1) + '" fill="' + (i === 1 ? '#f5f1e4' : i === 7 ? '#23272d' : 'none') + '" stroke="' + (i > 6 ? '#b3b3b3' : '#777') + '" stroke-width=".7"/>';
  $('prC').innerHTML = s + '<g id="prGp" class="pr-t">' + [[-5, -4], [6, -2], [1, 6], [-6, 4], [3, -7]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + ROUGE + '" stroke="#fff"/>'; }).join('') + '</g>';
  function montrer() {
    $('prGp').style.transform = 'translate(' + (130 + gx * CLIC * E) + 'px,' + (130 + gy * CLIC * E) + 'px)';
    var a = []; if (gy) a.push(f(gy < 0 ? t.up : t.dn, { n: n1(Math.abs(gy) * CLIC) })); if (gx) a.push(f(gx < 0 ? t.le : t.ri, { n: n1(Math.abs(gx) * CLIC) }));
    $('prHm').textContent = a.length ? f(t.off, { a: a.join(t.and), c: n1(CLIC) }) : t.ok;
  }
  function lat(d) { if (Math.abs(gx + d) > 20) return; gx += d; t1(d, 30); montrer(); }
  function haut(d) { if (Math.abs(gy + d) > 20) return; gy += d; t2(d, 30); montrer(); }
  var t2 = ligne($('prVh'), STEYR ? 'T ⟷ H' : t.vis + ' 2', t.v2[0], t.v2[1], 0, function (d) { run++; haut(d); }, STEYR && ['T', 'H']);
  var t1 = ligne($('prVh'), STEYR ? 'R ⟷ L' : t.vis + ' 1', t.v1[0], t.v1[1], 0, function (d) { run++; lat(d); }, STEYR && ['R', 'L']);
  $('prN').onclick = function () { run++; do { gx = Math.round(Math.random() * 24 - 12); gy = Math.round(Math.random() * 24 - 12); } while (Math.abs(gx) < 4 || Math.abs(gy) < 4); montrer(); };
  $('prS').onclick = function () { var me = ++run; (function pas() { if (me !== run) return; if (gy) haut(gy < 0 ? 1 : -1); else if (gx) lat(gx < 0 ? 1 : -1); else return; setTimeout(pas, still ? 0 : 260); })(); };
  montrer();

  /* ---------- 2. la détente : premier temps, second temps, course après le départ ---------- */
  var M = {
    K: { f: 350, s: 200, q: 25, min: 500, cs: 26, e: .22, v: [['cp', 'CP', t.cp], ['pt', 'PT', t.pt], ['pa', 'PA', t.pa], ['cs', 'CA', t.ca, 1], ['ts', 'TS', t.ts]] },
    S: { f: 750, s: 300, q: 50, min: 1000, cs: 30, e: .115, v: [['cp', 'CP', [t.cp[0], t.cpS]], ['pt', 'PP', t.pt], ['pa', 'PS', t.pa], ['cs', 'CS', t.cs], ['ts', 'TS', t.ts]] }
  }, mo = 'K', q, tn, an = 0;
  if (STEYR) M = {
    K: { f: 350, s: 200, q: 25, min: 500, cs: 26, e: .22, v: [['cp', '2', [t.cp[0], t.cpM]], ['pt', '3', t.pt], ['pa', '4', [t.pa[0], t.paM]], ['ts', '5', t.ts], ['cs', '', t.nom, 1]] },
    S: { f: 350, s: 200, q: 25, min: 500, cs: 26, e: .22, v: [['cp', '2', t.cp], ['pt', '3', t.pt], ['pa', '4', t.pa], ['ts', '5', t.ts], ['cs', '', t.nom, 1]] }
  };
  function geo() { var m = M[mo], cp = 130 - q.cp * 32, x2 = 34 + cp, x3 = x2 + Math.max(0, m.cs + q.cs * 10), w = m.f + q.pt * m.q, p = q.cs <= -3 ? 0 : m.s + q.pa * m.q, ov = 80 - q.ts * 20; return { x3: x3, x4: x3 + ov, t: w + p, ov: ov, a: [[34, 0], [Math.min(48, x2), w * .93], [x2, w], [x3, w + p]] }; }
  function Y(v) { return 200 - v * M[mo].e; }
  function dessin() {
    var k = geo(), m = M[mo], bloc = q.ts >= 4, xt = bloc ? k.x3 - 3 : k.x4, T = '<text fill="currentColor" font-size="14" ';
    var c = '<path d="M34 16V200H332" fill="none" stroke="currentColor"/>' + T + 'x="332" y="222" text-anchor="end">' + t.x + ' →</text>' + T + 'x="42" y="24">' + t.y + '</text><path d="M34 ' + Y(m.min) + 'H332" stroke="' + ROUGE + '" stroke-dasharray="4 4"/>' + T + 'x="332" y="' + (Y(m.min) - 6) + '" text-anchor="end">' + t.min + ' ' + n0(m.min) + ' g</text>';
    c += '<path d="M' + k.a.map(function (p) { return p[0].toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join('L') + '" fill="none" stroke="' + ACC + '" stroke-width="3.5" stroke-linejoin="round"/>';
    if (!bloc) c += '<path d="M' + k.x3 + ' ' + Y(k.t) + 'V197H' + k.x4 + '" fill="none" stroke="' + ACC + '" stroke-width="2" stroke-dasharray="4 4"/>';
    $('prU').innerHTML = c + '<path d="M' + xt + ' 150V200" stroke="currentColor" stroke-width="5"/>' + T + 'font-weight="700" x="' + (xt > 300 ? xt - 8 : xt + 8) + '" y="164"' + (xt > 300 ? ' text-anchor="end"' : '') + '>' + (STEYR ? '5' : 'TS') + '</text><circle id="prD" cx="34" cy="200" r="7" fill="' + ROUGE + '" stroke="#fff"/>';
  }
  function dire(x) { $('prDm').textContent = x; }
  function etat() { var k = geo(), m = M[mo]; dire(f(t.w, { g: n0(k.t) }) + (q.ts >= 4 ? t.mTS : q.cp >= 4 ? t.mCP : (q.cs <= -3 ? t.dir + ' ' : '') + f(k.t < m.min ? t.low : t.good, { m: n0(m.min) }))); }
  function debut() {
    an++; q = { cp: 0, pt: 0, pa: 0, cs: 0, ts: 0 }; tn = {}; $('prVd').innerHTML = '';
    M[mo].v.forEach(function (v) {
      tn[v[0]] = ligne($('prVd'), v[1] ? t.vis + ' ' + v[1] : v[2][0], v[1] ? v[2][0] : v[2][1], v[1] ? v[2][1] : v[2][2], v[3], function (d) {
        an++; var n = q[v[0]] + d; if (n < -3 || n > (v[0] === 'cs' || (STEYR && v[0] === 'cp') ? 3 : 4)) { dessin(); dire(f(t.end, { v: v[1] })); return; }
        q[v[0]] = n; tn[v[0]](d, 90); dessin(); etat();
      });
    });
    $('prK').setAttribute('aria-pressed', mo === 'K'); $('prP').setAttribute('aria-pressed', mo === 'S'); dessin(); etat();
  }
  $('prK').onclick = function () { mo = 'K'; debut(); }; $('prP').onclick = function () { mo = 'S'; debut(); }; $('prZ').onclick = debut;
  $('prG').onclick = function () {
    var me = ++an; dessin(); if (q.cp >= 4) { dire(t.rCP); return; }
    var k = geo(), a = k.a, bloc = q.ts >= 4, fin = bloc ? k.x3 - 3 : k.x3, d = $('prD'), t0 = null, duree = still ? 1 : 2600; dire(t.go);
    function image(z) {
      if (me !== an) return; if (t0 === null) t0 = z;
      var u = Math.min(1, (z - t0) / duree), x = 34 + (fin - 34) * u, y = 0;
      for (var i = 1; i < 4; i++) if (x <= a[i][0] || i === 3) { var w = a[i][0] - a[i - 1][0]; y = w ? a[i - 1][1] + (a[i][1] - a[i - 1][1]) * Math.min(1, (x - a[i - 1][0]) / w) : a[i][1]; break; }
      d.setAttribute('cx', x); d.setAttribute('cy', Y(y)); if (u < 1) { requestAnimationFrame(image); return; }
      if (bloc) { dire(t.rTS); return; }
      d.setAttribute('cx', k.x4 - 8); d.setAttribute('cy', 197);
      dire(f(t.shot, { g: n0(k.t) }) + (k.t < M[mo].min ? f(t.low, { m: n0(M[mo].min) }) : k.ov > 100 ? t.lng : t.stp));
    }
    requestAnimationFrame(image);
  };
  debut();
})();
