/* Platine de détente animée : percuteur, levier de gâchette, gâchette, détente, queue de détente et cinq vis de réglage.
   Départ net ou filant, courbe du poids ressenti. Schéma original, valeurs indicatives. 6 langues. */
(function () {
  'use strict';
  var BOXES = [].slice.call(document.querySelectorAll('#platine-detente, [data-platine]'));
  if (!BOXES.length) return;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  var I = {
    fr: { bands: ['Pré-course · vis 8, 9', 'Point dur · vis 10, 11', 'Après départ · vis 12'], parts: ['Percuteur', 'Levier de gâchette', 'Gâchette', 'Détente', 'Queue de détente', 'Pontet', 'Carcasse', 'Vis de longueur de pré-course', 'Vis de poids de pré-course', 'Vis de poids d’accrochage', 'Vis de longueur d’accrochage', 'Vis de course après départ (trigger stop)', 'Cartouche'],
      sl: ['Longueur de pré-course', 'Poids de pré-course', 'Poids d’accrochage', 'Longueur d’accrochage', 'Course après départ'],
      phase: 'Phase', weight: 'Poids ressenti', net: 'Départ net', fil: 'Départ filant', press: 'Pression du doigt', play: 'Lancer', reset: 'Réarmer',
      rest: 'Repos', pre: '1. Pré-course', direct: '1. Détente directe', hard: '2. Point dur', creep: '2. Décrochage filant', shot: '3. Départ',
      travel: 'Course de la queue de détente', kg: 'Poids', fire: 'Départ',
      help: 'Curseur vers la droite : on serre la vis. Une vis seule règle une course ; une vis avec un ressort règle un poids.',
      w12: 'Vis 12 trop serrée : elle arrête la détente avant le décrochage, le coup ne part pas.',
      wshort: 'Accrochage trop court : risque de départ intempestif.',
      wlong: 'Accrochage trop long : beaucoup de poids, ça gratte, le départ devient filant.',
      wdir: 'Pas de pré-course : la détente est directe.',
      note: 'Schéma de principe, valeurs indicatives : chaque arme a sa notice et son ordre de réglage.',
      legend: 'Ressorts en bleu, axes de rotation en rouge.', svg: 'Platine de détente : percuteur et ressort en haut, levier de gâchette, gâchette à droite, détente et queue de détente en bas, avec les vis de réglage.', curve: 'Poids ressenti selon la course de la queue de détente.' },
    en: { bands: ['First stage · screws 8, 9', 'Second stage · 10, 11', 'Overtravel · 12'], parts: ['Firing pin', 'Sear lever', 'Sear', 'Trigger bar', 'Trigger blade', 'Trigger guard', 'Frame', 'First-stage travel screw', 'First-stage weight screw', 'Second-stage weight screw', 'Sear engagement screw', 'Overtravel screw (trigger stop)', 'Cartridge'],
      sl: ['First-stage travel', 'First-stage weight', 'Second-stage weight', 'Sear engagement', 'Overtravel'],
      phase: 'Phase', weight: 'Felt weight', net: 'Crisp release', fil: 'Creeping release', press: 'Finger pressure', play: 'Play', reset: 'Re-cock',
      rest: 'At rest', pre: '1. First stage', direct: '1. Single-stage trigger', hard: '2. Second stage', creep: '2. Creeping release', shot: '3. Shot',
      travel: 'Trigger travel', kg: 'Weight', fire: 'Shot',
      help: 'Slider to the right: the screw is tightened. A screw on its own sets a travel; a screw with a spring sets a weight.',
      w12: 'Screw 12 too tight: it stops the trigger before the release, the shot does not go.',
      wshort: 'Sear engagement too short: risk of an accidental discharge.',
      wlong: 'Sear engagement too long: heavy, gritty, the release starts to creep.',
      wdir: 'No first stage: single-stage trigger.',
      note: 'Diagram of the principle, indicative values: every gun has its own manual and adjustment order.',
      legend: 'Springs in blue, pivots in red.', svg: 'Trigger mechanism: firing pin and spring at the top, sear lever, sear on the right, trigger bar and blade at the bottom, with the adjustment screws.', curve: 'Felt weight along the trigger travel.' },
    es: { bands: ['Precarrera · tornillos 8, 9', 'Punto duro · 10, 11', 'Tras el disparo · 12'], parts: ['Percutor', 'Palanca del fiador', 'Fiador', 'Barra del disparador', 'Cola del disparador', 'Guardamonte', 'Armazón', 'Tornillo de longitud de precarrera', 'Tornillo de peso de precarrera', 'Tornillo de peso del enganche', 'Tornillo de longitud del enganche', 'Tornillo de recorrido tras el disparo (trigger stop)', 'Cartucho'],
      sl: ['Longitud de precarrera', 'Peso de precarrera', 'Peso del enganche', 'Longitud del enganche', 'Recorrido tras el disparo'],
      phase: 'Fase', weight: 'Peso percibido', net: 'Disparo limpio', fil: 'Disparo arrastrado', press: 'Presión del dedo', play: 'Reproducir', reset: 'Rearmar',
      rest: 'Reposo', pre: '1. Precarrera', direct: '1. Disparador directo', hard: '2. Punto duro', creep: '2. Desenganche arrastrado', shot: '3. Disparo',
      travel: 'Recorrido de la cola del disparador', kg: 'Peso', fire: 'Disparo',
      help: 'Cursor a la derecha: se aprieta el tornillo. Un tornillo solo regula un recorrido; un tornillo con muelle regula un peso.',
      w12: 'Tornillo 12 demasiado apretado: detiene el disparador antes del desenganche, el disparo no sale.',
      wshort: 'Enganche demasiado corto: riesgo de disparo intempestivo.',
      wlong: 'Enganche demasiado largo: mucho peso, raspa, el disparo se vuelve arrastrado.',
      wdir: 'Sin precarrera: disparador directo.',
      note: 'Esquema de principio, valores orientativos: cada arma tiene su manual y su orden de ajuste.',
      legend: 'Muelles en azul, ejes de giro en rojo.', svg: 'Mecanismo de disparo: percutor y muelle arriba, palanca del fiador, fiador a la derecha, barra y cola del disparador abajo, con los tornillos de ajuste.', curve: 'Peso percibido según el recorrido del disparador.' },
    de: { bands: ['Vorzugsweg · Schrauben 8, 9', 'Druckpunkt · 10, 11', 'Nachzugsweg · 12'], parts: ['Schlagbolzen', 'Fanghebel', 'Abzugsstollen', 'Abzugsstange', 'Abzugszüngel', 'Abzugsbügel', 'Gehäuse', 'Schraube Vorzugsweg', 'Schraube Vorzugsgewicht', 'Schraube Druckpunktgewicht', 'Schraube Fanglänge', 'Schraube Nachzugsweg (Triggerstop)', 'Patrone'],
      sl: ['Vorzugsweg', 'Vorzugsgewicht', 'Druckpunktgewicht', 'Fanglänge', 'Nachzugsweg'],
      phase: 'Phase', weight: 'Gefühltes Gewicht', net: 'Trockener Druckpunkt', fil: 'Schleichender Druckpunkt', press: 'Fingerdruck', play: 'Abspielen', reset: 'Spannen',
      rest: 'Ruhe', pre: '1. Vorzugsweg', direct: '1. Direktabzug', hard: '2. Druckpunkt', creep: '2. Schleichendes Auslösen', shot: '3. Schuss',
      travel: 'Weg des Abzugszüngels', kg: 'Gewicht', fire: 'Schuss',
      help: 'Regler nach rechts: Schraube wird angezogen. Eine Schraube allein stellt einen Weg ein, eine Schraube mit Feder ein Gewicht.',
      w12: 'Schraube 12 zu fest: Sie stoppt den Abzug vor dem Auslösen, der Schuss bricht nicht.',
      wshort: 'Fanglänge zu kurz: Gefahr einer ungewollten Schussabgabe.',
      wlong: 'Fanglänge zu lang: viel Gewicht, es kratzt, der Druckpunkt wird schleichend.',
      wdir: 'Kein Vorzugsweg: Direktabzug.',
      note: 'Prinzipskizze, Richtwerte: Jede Waffe hat ihre Anleitung und ihre Einstellreihenfolge.',
      legend: 'Federn blau, Drehachsen rot.', svg: 'Abzugsmechanik: oben Schlagbolzen und Feder, Fanghebel, rechts der Abzugsstollen, unten Abzugsstange und Abzugszüngel mit den Einstellschrauben.', curve: 'Gefühltes Gewicht entlang des Abzugswegs.' },
    pt: { bands: ['Pré-curso · parafusos 8, 9', 'Ponto duro · 10, 11', 'Após o disparo · 12'], parts: ['Percutor', 'Alavanca do retém', 'Retém', 'Barra do gatilho', 'Cauda do gatilho', 'Guarda-mato', 'Armação', 'Parafuso de comprimento do pré-curso', 'Parafuso de peso do pré-curso', 'Parafuso de peso do engate', 'Parafuso de comprimento do engate', 'Parafuso de curso após o disparo (trigger stop)', 'Cartucho'],
      sl: ['Comprimento do pré-curso', 'Peso do pré-curso', 'Peso do engate', 'Comprimento do engate', 'Curso após o disparo'],
      phase: 'Fase', weight: 'Peso sentido', net: 'Disparo seco', fil: 'Disparo arrastado', press: 'Pressão do dedo', play: 'Reproduzir', reset: 'Rearmar',
      rest: 'Repouso', pre: '1. Pré-curso', direct: '1. Gatilho direto', hard: '2. Ponto duro', creep: '2. Desengate arrastado', shot: '3. Disparo',
      travel: 'Curso da cauda do gatilho', kg: 'Peso', fire: 'Disparo',
      help: 'Cursor para a direita: aperta-se o parafuso. Um parafuso sozinho regula um curso; um parafuso com mola regula um peso.',
      w12: 'Parafuso 12 demasiado apertado: trava o gatilho antes do desengate, o tiro não sai.',
      wshort: 'Engate demasiado curto: risco de disparo acidental.',
      wlong: 'Engate demasiado longo: muito peso, raspa, o disparo torna-se arrastado.',
      wdir: 'Sem pré-curso: gatilho direto.',
      note: 'Esquema de princípio, valores indicativos: cada arma tem o seu manual e a sua ordem de afinação.',
      legend: 'Molas a azul, eixos de rotação a vermelho.', svg: 'Mecanismo de gatilho: percutor e mola em cima, alavanca do retém, retém à direita, barra e cauda do gatilho em baixo, com os parafusos de afinação.', curve: 'Peso sentido ao longo do curso do gatilho.' },
    it: { bands: ['Precorsa · viti 8, 9', 'Punto duro · 10, 11', 'Dopo lo sparo · 12'], parts: ['Percussore', 'Leva di sgancio', 'Dente di scatto', 'Leva del grilletto', 'Grilletto', 'Ponticello', 'Carcassa', 'Vite della lunghezza di precorsa', 'Vite del peso di precorsa', 'Vite del peso di sgancio', 'Vite della lunghezza di sgancio', 'Vite della corsa dopo lo sparo (trigger stop)', 'Cartuccia'],
      sl: ['Lunghezza di precorsa', 'Peso di precorsa', 'Peso di sgancio', 'Lunghezza di sgancio', 'Corsa dopo lo sparo'],
      phase: 'Fase', weight: 'Peso percepito', net: 'Sgancio netto', fil: 'Sgancio strisciante', press: 'Pressione del dito', play: 'Avvia', reset: 'Riarmare',
      rest: 'Riposo', pre: '1. Precorsa', direct: '1. Scatto diretto', hard: '2. Punto duro', creep: '2. Sgancio strisciante', shot: '3. Sparo',
      travel: 'Corsa del grilletto', kg: 'Peso', fire: 'Sparo',
      help: 'Cursore a destra: si stringe la vite. Una vite da sola regola una corsa; una vite con molla regola un peso.',
      w12: 'Vite 12 troppo stretta: ferma il grilletto prima dello sgancio, il colpo non parte.',
      wshort: 'Sgancio troppo corto: rischio di sparo accidentale.',
      wlong: 'Sgancio troppo lungo: molto peso, gratta, lo sgancio diventa strisciante.',
      wdir: 'Senza precorsa: scatto diretto.',
      note: 'Schema di principio, valori indicativi: ogni arma ha il suo manuale e il suo ordine di regolazione.',
      legend: 'Molle in blu, assi di rotazione in rosso.', svg: 'Meccanismo di scatto: percussore e molla in alto, leva di sgancio, dente di scatto a destra, leva e grilletto in basso, con le viti di regolazione.', curve: 'Peso percepito lungo la corsa del grilletto.' }
  };
  var ROT = {"fr": "📱 Tournez votre téléphone à l’horizontale : l’animation passe en plein écran.", "en": "📱 Turn your phone sideways: the animation goes full screen.", "es": "📱 Gire el teléfono en horizontal: la animación pasa a pantalla completa.", "de": "📱 Drehen Sie Ihr Handy quer: Die Animation wechselt in den Vollbildmodus.", "pt": "📱 Rode o telemóvel na horizontal: a animação passa a ecrã inteiro.", "it": "📱 Ruota il telefono in orizzontale: l’animazione passa a schermo intero."};
  var FS2 = { fr: 'Plein écran', en: 'Full screen', es: 'Pantalla completa', de: 'Vollbild', pt: 'Ecrã inteiro', it: 'Schermo intero' };
  var FSX = {"fr": "✕ Quitter le plein écran", "en": "✕ Exit full screen", "es": "✕ Salir de pantalla completa", "de": "✕ Vollbild beenden", "pt": "✕ Sair do ecrã inteiro", "it": "✕ Esci dallo schermo intero"};
  var T = I[LG] || I.fr, TR = (window.PD_TR || {})[LG], TUF = LG === 'fr' || !!TR;
  var U = TR ? TR.ui : { tu1: '🎓 Le mécanisme', tu2: '📈 La course de la détente', tu3: '⚠️ Les erreurs de réglage', cmd: 'Afficher les commandes', cmdT: 'Commandes', prev: '◀ Précédent', pause: '⏸ Pause', resume: '▶ Reprendre', next: 'Suivant ▶', speed: '🐢 Vitesse : ', speeds: ['normale', 'lente', 'très lente'], von: '🔊 Voix : oui', voff: '🔇 Voix : non', quit: '✕ Quitter', vlab: 'Voix de lecture', vdef: 'Voix par défaut', step: 'Étape {i} sur {n}', test: 'Voici cette voix.', canon: 'Canon', hand: 'Main' };
  var VL = TR ? TR.voice : 'fr-FR', VRX = new RegExp('^' + VL.slice(0, 2), 'i'), VRX2 = new RegExp('^' + VL, 'i');
  var R = Math.PI / 180;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var css = '.pd-root{max-width:680px;margin:1rem auto 0}' +
    '.pd-root .pd-top{display:flex;gap:10px;margin:0 0 8px}.pd-root .pd-m{flex:1;background:var(--bg2);border:1px solid var(--line);border-radius:10px;padding:6px 12px}' +
    '.pd-root .pd-m small{display:block;color:var(--mut);font-size:.8rem}.pd-root .pd-m b{font-size:1.05rem}' +
    '.pd-root .pd-seg{display:flex;gap:6px;margin:0 0 8px}.pd-root button{font:inherit;font-size:.92rem;padding:.45rem .9rem;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--txt);cursor:pointer;min-height:40px}' +
    '.pd-root .pd-seg button{flex:1}.pd-root button.on{background:var(--acc);border-color:var(--acc);color:#fff}' +
    '.pd-root svg{display:block;width:100%;height:auto}.pd-root .pd-leg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 14px;font-size:.84rem;color:var(--mut);margin:8px 0}' +
    '.pd-root .pd-leg b{display:inline-block;min-width:1.4em;color:var(--txt)}.pd-root .pd-warn{min-height:1.4em;color:#b3261e;font-size:.9rem;margin:.3rem 0 .6rem}' +
    '.pd-root .pd-ctl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 12px;align-items:center;font-size:.9rem}.pd-root .pd-ctl input{width:100%;accent-color:var(--acc)}' +
    '.pd-root .pd-sw{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:0}.pd-root .pd-help{font-size:.86rem;color:var(--mut);margin:.6rem 0}' +
    '.pd-root .pd-act{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.pd-root .pd-act .tut{background:var(--acc);border-color:var(--acc);color:#fff}' +
    '.pd-root .pd-tuto{background:var(--card);border:2px solid var(--acc);border-radius:12px;padding:.7rem .9rem;margin:8px 0}.pd-root .pd-tuto p{margin:.2rem 0 .6rem;font-size:1rem;line-height:1.5}.pd-root .pd-tuto small{color:var(--mut)}' +
    '.pd-root .pd-tuto .pd-act{margin:0}.pd-root .pd-fsx{display:none}' +
    '.pd-root .pd-curve{margin:2px 0 0}@media (max-width:520px){.pd-root .pd-stage .pd-m small{display:none}.pd-root .pd-stage .pd-m{padding:3px 10px}.pd-root .pd-stage .pd-act button{padding:.3rem .6rem;font-size:.82rem;min-height:36px}.pd-root .pd-stage .pd-seg button{min-height:34px;padding:.25rem .6rem}.pd-root .pd-stage .pd-act{gap:5px;margin:5px 0}}' +
    '.pd-root .pd-stage{position:sticky;top:var(--pd-top,62px);z-index:20;background:var(--bg);padding:6px 0 2px;box-shadow:0 8px 10px -10px rgba(0,0,0,.25)}.pd-root .pd-pr{margin:4px 0 0}.pd-root .pd-stage .pd-warn{margin:.2rem 0 0;min-height:1.2em}' +
    '.pd-root.pd-land .pd-stage{display:contents}.pd-root.pd-land .pd-stage>*{grid-column:2;margin-top:0}' +
    '.pd-root.pd-land{position:fixed;inset:0;z-index:2147483000;max-width:none;margin:0;background:var(--bg);overflow:auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,34%);column-gap:10px;align-content:start;padding:6px max(8px,env(safe-area-inset-right)) 8px max(8px,env(safe-area-inset-left))}' +
    '.pd-root.pd-land>*{grid-column:2;margin-top:0}.pd-root.pd-land svg.pd-main{grid-column:1;grid-row:1/span 30;position:sticky;top:0;width:100%;height:calc(100dvh - 14px);align-self:start}' +
    '.pd-root.pd-land .pd-leg,.pd-root.pd-land .pd-help{display:none}.pd-root.pd-land .pd-fsx{display:block;justify-self:end;margin:0 0 6px}' +
    '.pd-root.pd-land .pd-ctl{grid-template-columns:1fr;gap:2px 8px;font-size:.82rem}.pd-root.pd-land .pd-m{padding:4px 8px}.pd-root.pd-land button{min-height:34px;padding:.3rem .7rem;font-size:.85rem}' +
    '.pd-root.pd-land .pd-tuto p{font-size:.9rem}.pd-root.pd-land .pd-top,.pd-root.pd-land .pd-seg{margin-bottom:5px}' +
    '.pd-root .pd-tap{animation:pdt 1s ease-in-out infinite}@keyframes pdt{50%{transform:translate(0,3px)}}' +
    '.pd-root .pd-vx{display:flex;align-items:center;gap:.5rem;font-size:.85rem;color:var(--mut);margin-top:.3rem}.pd-root .pd-vx select{font:inherit;max-width:100%;padding:.3rem .5rem;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--txt)}' +
    '.pd-root.pd-full{position:fixed;inset:0;z-index:2147483000;max-width:none;margin:0;background:var(--bg);display:flex;flex-direction:column;padding:6px max(8px,env(safe-area-inset-right)) 6px max(8px,env(safe-area-inset-left));overflow:hidden}' +
    '.pd-root.pd-full>*:not(.pd-stage){display:none}.pd-root.pd-full .pd-stage{position:static;display:flex;flex-direction:column;flex:1;min-height:0;box-shadow:none;padding:0}' +
    '.pd-root.pd-full .pd-stage>.pd-seg,.pd-root.pd-full .pd-stage>.pd-act,.pd-root.pd-full .pd-pr{display:none}.pd-root.pd-full .pd-tuto{order:-1;margin:0 0 6px;padding:.4rem .6rem;border-width:1px}.pd-root.pd-full .pd-tuto p,.pd-root.pd-full .pd-tuto small,.pd-root.pd-full .pd-top,.pd-root.pd-full .pd-warn{display:none}' +
    '.pd-root.pd-full .pd-tuto{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}.pd-root.pd-full .pd-vx{margin:0}.pd-root.pd-full:not(.pd-cv):not(.pd-free) .pd-curve{display:none}.pd-root.pd-full.pd-cv .pd-curve{max-height:30vh}' +
    '.pd-root.pd-full.pd-free .pd-stage>.pd-act,.pd-root.pd-full.pd-free .pd-pr,.pd-root.pd-full.pd-free .pd-stage>.pd-seg{display:flex}.pd-root.pd-full.pd-free .pd-pr{display:grid}.pd-root.pd-full.pd-free .pd-stage>.pd-act{order:-2}.pd-root.pd-full.pd-free .pd-stage>.pd-seg{order:-1}.pd-root.pd-full.pd-free .pd-curve{max-height:34vh}.pd-root.pd-full.pd-free .pd-tuto{display:none}' +
    '.pd-root .pd-fs2.on{background:var(--txt);color:#fff;border-color:var(--txt)}.pd-root.pd-full .pd-top{margin:0 0 4px}.pd-root.pd-full .pd-m{padding:3px 10px}.pd-root.pd-full svg.pd-main{flex:1 1 auto;min-height:0;width:100%;height:100%}.pd-root.pd-full .pd-curve{flex:0 0 auto;max-height:22vh;width:100%}.pd-root.pd-full button{min-height:34px;padding:.3rem .7rem;font-size:.85rem}' +
    '@media (orientation:landscape) and (max-height:600px){.pd-root.pd-full .pd-stage{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,38%);grid-template-rows:auto auto auto 1fr;column-gap:10px}.pd-root.pd-full .pd-curve{grid-column:2;grid-row:2;max-height:none!important}.pd-root.pd-full.pd-free .pd-stage>.pd-act{grid-column:2;grid-row:1}.pd-root.pd-full.pd-free .pd-pr{grid-column:2;grid-row:3}.pd-root.pd-full.pd-free .pd-stage>.pd-seg{grid-column:2;grid-row:4}.pd-root.pd-full svg.pd-main{grid-column:1;grid-row:1/4}.pd-root.pd-full .pd-tuto{grid-column:2;grid-row:1;overflow:auto;max-height:calc(100dvh - 70px)}.pd-root.pd-full .pd-top{grid-column:2;grid-row:2}.pd-root.pd-full .pd-warn{grid-column:2;grid-row:4}}' +
    '@media (max-width:520px){.pd-root.pd-full .pd-tuto .pd-act{gap:4px}.pd-root.pd-full .pd-tuto button{padding:.2rem .5rem;font-size:.76rem;min-height:32px}.pd-root.pd-full .pd-tuto p{font-size:.9rem}}' +
    '.pd-root .pd-pulse{animation:pdp 1.2s ease-in-out infinite}@keyframes pdp{50%{stroke-opacity:.35}}@media (prefers-reduced-motion:reduce){.pd-root .pd-pulse{animation:none}}@media(max-width:520px){.pd-root .pd-leg{grid-template-columns:1fr}.pd-root .pd-ctl{grid-template-columns:1fr}}';
  var st = document.createElement('style'); st.textContent = css + '.pd-root .pd-pg{display:none}.pd-root.pd-full:not(.pd-free) .pd-stage{padding-bottom:18px;box-sizing:border-box}.pd-root.pd-full:not(.pd-free) .pd-pg:not([hidden]){display:block;position:absolute;left:0;right:0;bottom:0;z-index:4}.pd-root.pd-demo .pd-ctl:not(.pd-pr),.pd-root.pd-demo .pd-help,.pd-root.pd-demo .pd-pr,.pd-root.pd-demo .pd-seg{display:none}.pd-root.pd-full.pd-cvbig .pd-curve{flex:1 1 0;max-height:none}.pd-root.pd-full.pd-cvbig svg.pd-main{flex:1 1 0}.pd-root .pd-cmd{display:none}.pd-root.pd-full:not(.pd-free) .pd-stage{position:relative}.pd-root.pd-full:not(.pd-free) .pd-cmd{display:block;position:absolute;top:6px;right:6px;z-index:6;min-height:40px;min-width:40px;padding:.3rem .7rem;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.85);color:var(--txt);font-size:1rem;box-shadow:0 2px 8px rgba(0,0,0,.15)}.pd-root.pd-full:not(.pd-free):not(.pd-showcmd) .pd-tuto{display:none!important}.pd-root.pd-full.pd-showcmd:not(.pd-free) .pd-tuto{position:absolute;top:0;left:0;right:52px;z-index:5;box-shadow:0 6px 16px rgba(0,0,0,.2);background:var(--card)}.pd-root.pd-full .pd-stage{top:auto!important}.pd-root.pd-full:not(.pd-free) .pd-stage{display:grid!important;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:8px}.pd-root.pd-full.pd-cv:not(.pd-free) .pd-stage{grid-template-rows:minmax(0,1fr) minmax(0,.9fr)}.pd-root.pd-full.pd-cvbig:not(.pd-free) .pd-stage{grid-template-rows:minmax(0,1fr) minmax(0,1.3fr)}.pd-root.pd-full:not(.pd-free) svg.pd-main,.pd-root.pd-full:not(.pd-free) .pd-curve{grid-column:auto;grid-row:auto;width:100%;height:100%;min-height:0;max-height:none!important;margin:0}@media (orientation:landscape) and (max-height:600px){.pd-root.pd-full.pd-cv:not(.pd-free) .pd-stage{grid-template-columns:minmax(0,1fr) minmax(0,.9fr);grid-template-rows:minmax(0,1fr)}.pd-root.pd-full.pd-cvbig:not(.pd-free) .pd-stage{grid-template-columns:minmax(0,1fr) minmax(0,1.25fr)}}.pd-root.pd-full.pd-cvbig:not(.pd-free) .pd-stage{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important}.pd-root.pd-full.pd-cvbig:not(.pd-free) svg.pd-main{grid-row:1;grid-column:1}.pd-root.pd-full.pd-cvbig:not(.pd-free) .pd-curve{grid-row:1;grid-column:2}@media (orientation:portrait){.pd-root.pd-full.pd-cvbig:not(.pd-free) .pd-stage{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr) minmax(0,1fr)!important}.pd-root.pd-full.pd-cvbig:not(.pd-free) svg.pd-main{grid-row:1;grid-column:1}.pd-root.pd-full.pd-cvbig:not(.pd-free) .pd-curve{grid-row:2;grid-column:1}}.pd-root .pd-stage .pd-top{gap:6px;margin:0 0 4px}.pd-root .pd-stage .pd-m{padding:2px 9px;border-radius:8px;display:flex;align-items:baseline;gap:6px}.pd-root .pd-stage .pd-m small{display:inline;font-size:.72rem}.pd-root .pd-stage .pd-m b{font-size:.9rem}.pd-root .pd-stage .pd-seg{margin:0 0 4px;gap:4px}.pd-root .pd-stage .pd-seg button,.pd-root .pd-stage>.pd-act button{min-height:30px;padding:.15rem .6rem;font-size:.78rem}.pd-root .pd-stage>.pd-act{margin:4px 0;gap:4px}.pd-root .pd-pr{font-size:.8rem;margin:2px 0 0}.pd-root .pd-stage .pd-warn{font-size:.8rem}.pd-root .pd-rot{display:none;margin:0 0 6px;padding:.35rem .6rem;border-radius:10px;background:#FEF3C7;color:#78350F;font-size:.82rem;align-items:center;gap:.4rem;justify-content:space-between}.pd-root .pd-rot button{min-height:28px!important;padding:0 .5rem!important;border:0!important;background:transparent!important;font-size:.9rem!important;color:#78350F!important}@media (orientation:portrait) and (pointer:coarse){.pd-root:not(.pd-rotoff) .pd-rot{display:flex}.pd-root.pd-full:not(.pd-rotoff) .pd-rot{position:absolute;left:8px;right:56px;top:6px;z-index:7;box-shadow:0 4px 12px rgba(0,0,0,.15)}}.pd-root.pd-demo .pd-top{display:none}.pd-root .pd-fade{transition:opacity .6s}'; document.head.appendChild(st);
  BOXES.forEach(function (box, BI) {
  var KIND = box.getAttribute('data-platine') || 'manuel', SX = BI ? '-' + BI : '';
  box.classList.add('pd-root'); if (KIND === 'demo') box.classList.add('pd-demo');
  var TU = TUF && (KIND === 'demo' || !document.querySelector('[data-platine="demo"]'));

  function arc(cx, cy, r, dir) { var a0 = -150 * R, a1 = -30 * R, x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), d = 'M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1), ex = dir > 0 ? x1 : x0, ey = dir > 0 ? y1 : y0, t = dir > 0 ? a1 + Math.PI / 2 : a0 - Math.PI / 2, bx = Math.cos(t), by = Math.sin(t);
    return d + ' M ' + (ex - 5 * bx + 3.5 * by).toFixed(1) + ' ' + (ey - 5 * by - 3.5 * bx).toFixed(1) + ' L ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ' L ' + (ex - 5 * bx - 3.5 * by).toFixed(1) + ' ' + (ey - 5 * by + 3.5 * bx).toFixed(1); }
  var C = { frame: '#5B6B7F', bg: '#E8EDF2', red: '#DC2626', redD: '#991B1B', pc: '#8B5CF6', pcD: '#5B21B6', or: '#EA580C', orD: '#9A3412', gr: '#0891B2', grD: '#155E75', spring: '#2563EB', hl: '#DB2777' };
  var PL = 'fill="#93C5FD" stroke="#1E40AF" stroke-width="0.7" stroke-linejoin="round"', PG = 'fill="#FCD34D" stroke="#92400E" stroke-width="0.7" stroke-linejoin="round"', P_ = 'fill="#86EFAC" stroke="#166534" stroke-width="0.7" stroke-linejoin="round"';
  var svg = '<svg class="pd-main" viewBox="-42 0 422 262" role="img" aria-label="' + esc(T.svg) + '">' +
    '<rect x="-42" y="8" width="422" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>' +
    '<rect x="-40" y="35" width="56" height="28" rx="9" fill="#D5DCE5" stroke="#8A99AD" stroke-width="1"/>' +
    '<g data-k="bal"><path d="M -36 49 Q -36 42.5 -27 42.5 L -21 42.5 L -21 55.5 L -27 55.5 Q -36 55.5 -36 49 Z" fill="#B87333" stroke="#7C4A1E" stroke-width="0.7"/></g>' +
    '<rect x="-21" y="41.5" width="31" height="15" rx="2" fill="#E0B341" stroke="#8A6A12" stroke-width="0.7"/><rect x="9" y="40.5" width="3" height="17" rx="1" fill="#C99A2E" stroke="#8A6A12" stroke-width="0.6"/>' +
    '<circle data-k="amorce" cx="12.5" cy="49" r="2.6" fill="#A8B0BA" stroke="#5B6470" stroke-width="0.6"/>' +
    '<g data-k="flash" opacity="0"><path d="M 12 49 L 2 43 L 6 49 L 2 55 Z M 12 49 L 7 38 L 10 49 L 7 60 Z" fill="#FACC15" stroke="#EA580C" stroke-width="0.6"/><circle cx="-44" cy="49" r="0"/></g>' +
    '<path d="M 40 20 L 318 20 Q 348 20 348 50 L 348 186 Q 348 214 320 214 L 212 214 L 212 167 L 40 167 Q 14 167 14 141 L 14 46 Q 14 20 40 20 Z" fill="#EEF2F6"/><path d="M 88 167 L 40 167 Q 14 167 14 141 L 14 46 Q 14 20 40 20 L 318 20 Q 348 20 348 50 L 348 186 Q 348 214 320 214 L 212 214" fill="none" stroke="#8A99AD" stroke-width="1.6" stroke-linecap="round"/>' +
    '<g fill="#D5DCE5" stroke="#8A99AD" stroke-width="1"><rect x="15" y="33" width="51.5" height="30" rx="10"/><rect x="164.6" y="33" width="45.8" height="30" rx="10"/><rect x="87.5" y="110.5" width="114.5" height="19" rx="9.5"/><rect x="322" y="38" width="22" height="170" rx="11"/></g>' +
    '<g fill="none" stroke="#8A99AD" stroke-width="2.4" stroke-linecap="round"><path d="M 40 167 L 112 167 M 123 167 L 152 167 M 167 167 L 175 167 M 189 167 L 194 167"/><path d="M 195.5 167 L 195.5 204 Q 195.5 212 203.5 212 Q 211.5 212 211.5 204 L 211.5 167"/></g>' +
    '<path d="M 88 168 C 68 264 200 264 198 214" fill="none" stroke="#8A99AD" stroke-width="4.5"/>' +
    '<path data-k="sp1" fill="none" stroke="' + C.spring + '" stroke-width="1.4"/>' +
    '<g data-k="perc"><rect x="34" y="47.9" width="69" height="2.4" fill="#111"/><rect x="102.8" y="43.7" width="27.4" height="10.6" fill="#111"/></g>' +
    '<g data-k="lev"><polygon points="82.5,75.3 84,51 100,51 102.8,60 279,82 270,95" ' + PL + '/></g>' +
    '<circle cx="111.2" cy="70.8" r="3.8" fill="' + C.red + '"/>' +
    '<path data-k="sp2" fill="none" stroke="' + C.spring + '" stroke-width="1.4"/>' +
    '<g data-k="vpa"><rect x="312.6" y="113" width="10.4" height="12" fill="none" stroke="' + C.or + '" stroke-width="1.6"/><rect x="323" y="117" width="32" height="4" fill="' + C.or + '"/><rect x="355" y="112.5" width="5" height="13" fill="' + C.orD + '"/></g>' +
    '<g data-k="gach"><polygon points="266.9,70.8 279.1,58.2 306.5,60.8 276,182.2 271.4,182.2 224.5,136.4 235.6,121.9 260.7,146.3 281,82.2 270.7,79.9 268.4,75.3" ' + PG + '/></g>' +
    '<circle cx="264.6" cy="160" r="3.8" fill="' + C.red + '"/>' +
    '<g data-k="vla"><rect x="276" y="176.4" width="79" height="4" fill="' + C.or + '"/><rect x="355" y="171.9" width="5" height="13" fill="' + C.orD + '"/></g>' +
    '<path data-k="sp3" fill="none" stroke="' + C.spring + '" stroke-width="1.4"/>' +
    '<g data-k="vppc"><rect x="201.2" y="176" width="4" height="52" fill="' + C.pc + '"/><rect x="195" y="226" width="16" height="4" fill="' + C.pcD + '"/></g>' +
    '<g data-k="det"><rect data-k="vpc" x="117.6" y="130" width="4.2" height="29" fill="' + C.pc + '"/><rect data-k="vbl" x="179.8" y="139.4" width="3.2" height="29.4" fill="' + C.gr + '"/>' +
    '<polygon points="114.2,140.6 236.3,155.6 236.3,161 114.2,153" ' + P_ + '/><rect x="153" y="151.6" width="6" height="44" ' + P_ + '/><rect x="137.9" y="193.6" width="17" height="5" ' + P_ + '/>' +
    '<path d="M 126 174.5 Q 148 192 128 211 Q 136 192 126 174.5 Z" ' + P_ + '/></g>' +
    '<circle cx="131" cy="147.8" r="3.8" fill="' + C.red + '"/>' +
    '<g data-k="doigt" opacity="0"><path d="M 90 203 L 114 203 M 108 198 L 114 203 L 108 208" fill="none" stroke="' + C.spring + '" stroke-width="2"/></g>' +
    '<text data-k="pan" x="22" y="92" font-size="13" font-weight="600" fill="' + C.redD + '" opacity="0">' + esc(T.fire) + '</text>' +
    '<g data-k="canon" opacity="0" class="pd-fade"><rect x="-41" y="31" width="59" height="36" rx="9" fill="#334155" fill-opacity=".16" stroke="#334155" stroke-width="2.6"/><path d="M -38 27 L -30 22 L -30 32 Z" fill="#334155"/><text x="-27" y="30.5" font-size="11.5" font-weight="700" fill="#334155" stroke="#F8FAFC" stroke-width="3" paint-order="stroke">' + esc(U.canon) + '</text></g>' +
    '<g data-k="hand" opacity="0" class="pd-fade"><path d="M 252 240 L 137 205" stroke="#9A6A4A" stroke-width="12.5" stroke-linecap="round"/><path d="M 252 240 L 137 205" stroke="#F3C6A5" stroke-width="9.5" stroke-linecap="round"/>' +
    '<path d="M 236 246 Q 240 226 266 228 L 304 230 Q 322 232 322 246 Q 322 260 304 260 L 252 260 Q 234 258 236 246 Z" fill="#F3C6A5" stroke="#9A6A4A" stroke-width="1.6"/>' +
    '<path d="M 252 249 Q 260 256 270 250 M 270 251 Q 279 257 288 251 M 288 252 Q 296 257 304 252" fill="none" stroke="#9A6A4A" stroke-width="1.2"/>' +
    '<text x="300" y="224" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7C4A2D" stroke="#F8FAFC" stroke-width="3" paint-order="stroke">' + esc(U.hand) + '</text></g>';
  var N = [[13, -14, 76], [1, 85, 40], [2, 180, 96], [3, 300, 145], [4, 212, 138], [5, 118, 228], [6, 62, 228], [7, 335, 228], [8, 100, 150], [9, 224, 228], [10, 370, 119], [11, 370, 178], [12, 175, 188]];
  svg += '<g data-k="arcs">' + [[111.2, 70.8, -1], [264.6, 160, 1], [131, 147.8, -1]].map(function (a, i) { return '<path data-arc="' + i + '" opacity="0" d="' + arc(a[0], a[1], 15, a[2]) + '" fill="none" stroke="' + C.hl + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('') + '</g>' +
    '<circle data-k="hl" cx="0" cy="0" r="0" fill="none" stroke="' + C.hl + '" stroke-width="3" stroke-dasharray="5 3" opacity="0" class="pd-pulse"/>' +
    '<circle data-k="rip" cx="0" cy="0" r="0" fill="none" stroke="#FACC15" stroke-width="3" opacity="0"/>' +
    '<g data-k="fing" opacity="0" transform="translate(190 240)"><path d="M 0 0 L 0 21 L 5.2 16.2 L 8.9 24.6 L 12.6 23 L 9 14.8 L 16 14.8 Z" transform="scale(1.25)" fill="#111" stroke="#FACC15" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke"/><path d="M 0 0 L 0 21 L 5.2 16.2 L 8.9 24.6 L 12.6 23 L 9 14.8 L 16 14.8 Z" transform="scale(1.25)" fill="#111" stroke="#fff" stroke-width="0.9" stroke-linejoin="round"/></g>';
  N.forEach(function (n) { svg += '<circle data-n="' + n[0] + '" cx="' + n[1] + '" cy="' + n[2] + '" r="7" fill="#fff" stroke="#333" stroke-width="0.5"/><text x="' + n[1] + '" y="' + (n[2] + 3.8) + '" text-anchor="middle" font-size="10.5" fill="#222">' + n[0] + '</text>'; });
  svg += '</svg>';
  var BC = [C.pc, C.or, C.gr];
  var curveSvg = '<svg class="pd-curve" data-k="cvsvg" viewBox="0 0 380 128" role="img" aria-label="' + esc(T.curve) + '">' +
    [0, 1, 2].map(function (i) { return '<rect data-k="bd' + i + '" x="40" y="8" width="0" height="74" fill="' + BC[i] + '" fill-opacity=".1"/><rect data-k="br' + i + '" x="40" y="84" width="0" height="7" rx="2" fill="' + BC[i] + '"/><text data-k="bt' + i + '" x="40" y="' + (i === 1 ? 110 : 101) + '" font-size="8.5" font-weight="600" fill="' + BC[i] + '"></text>'; }).join('') +
    '<line data-k="cl" x1="40" y1="8" x2="40" y2="82" stroke="var(--mut)" stroke-width="0.8" stroke-dasharray="2 2"/>' +
    '<line data-k="ax" x1="40" y1="82" x2="350" y2="82" stroke="var(--line)"/><line data-k="ay" x1="40" y1="8" x2="40" y2="82" stroke="var(--line)"/>' +
    '<text data-k="tlab" x="40" y="123" font-size="9" fill="var(--mut)">' + esc(T.travel) + '</text><text x="44" y="16" font-size="9" fill="var(--mut)">' + esc(T.kg) + '</text>' +
    [0, 1, 2].map(function (i) { return '<path data-k="cv' + i + '" fill="none" stroke="' + BC[i] + '" stroke-width="2.2" stroke-linejoin="round"/>'; }).join('') +
    '<circle data-k="cp" r="4.5" fill="#111827" stroke="#fff" stroke-width="1.5" cx="40" cy="82"/>' +
    '<circle data-k="rip2" cx="0" cy="0" r="0" fill="none" stroke="#FACC15" stroke-width="2.5" opacity="0"/><g data-k="fing2" opacity="0" transform="translate(190 60)"><path d="M 0 0 L 0 21 L 5.2 16.2 L 8.9 24.6 L 12.6 23 L 9 14.8 L 16 14.8 Z" transform="scale(.8)" fill="#111" stroke="#FACC15" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke"/><path d="M 0 0 L 0 21 L 5.2 16.2 L 8.9 24.6 L 12.6 23 L 9 14.8 L 16 14.8 Z" transform="scale(.8)" fill="#111" stroke="#fff" stroke-width="0.9" stroke-linejoin="round"/></g></svg>';
  var cols = [C.pc, C.pc, C.or, C.or, C.gr], defs = [40, 50, 50, 50, 60];
  var ctlP = '<label for="pd-p' + SX + '"><b>' + esc(T.press) + '</b></label><input id="pd-p' + SX + '" type="range" min="0" max="100" step="1" value="0">', ctl = '';
  T.sl.forEach(function (s, i) { ctl += '<label for="pd-s' + i + SX + '"><span class="pd-sw" style="background:' + cols[i] + '"></span>' + (i + 8) + '. ' + esc(s) + '</label><input id="pd-s' + i + SX + '" type="range" min="0" max="100" step="1" value="' + defs[i] + '">'; });
  box.innerHTML = '<button type="button" class="pd-fsx" data-a="fsx">' + esc(FSX[LG] || FSX.fr) + '</button><div class="pd-stage"><p class="pd-rot" data-k="rot">' + esc(ROT[LG] || ROT.fr) + ' <button type="button" data-a="rotx" aria-label="OK">✕</button></p><div class="pd-top"><div class="pd-m"><small>' + esc(T.phase) + '</small><b data-k="ph"></b></div><div class="pd-m"><small>' + esc(T.weight) + '</small><b data-k="kg"></b></div></div>' +
    '<div class="pd-seg"><button type="button" data-m="N" class="on">' + esc(T.net) + '</button><button type="button" data-m="F">' + esc(T.fil) + '</button></div>' + svg +
    '<div class="pd-act"><button type="button" data-a="go">▶ ' + esc(T.play) + '</button><button type="button" data-a="re">↺ ' + esc(T.reset) + '</button><button type="button" class="pd-fs2" data-a="fs2">⛶ ' + esc(FS2[LG] || FS2.fr) + '</button>' + (TU ? '<button type="button" class="tut" data-a="tu">' + esc(U.tu1) + '</button><button type="button" class="tut" data-a="tu2">' + esc(U.tu2) + '</button><button type="button" class="tut" data-a="tu3">' + esc(U.tu3) + '</button>' : '') + '</div>' +
    (TU ? '<button type="button" class="pd-cmd" data-a="cmd" aria-label="' + esc(U.cmd) + '" title="' + esc(U.cmdT) + '">☰</button><div class="pd-tuto" data-k="tu" hidden><div class="pd-act"><button type="button" data-t="prev">' + esc(U.prev) + '</button><button type="button" data-t="pause">' + esc(U.pause) + '</button><button type="button" data-t="next">' + esc(U.next) + '</button><button type="button" data-t="slow">' + esc(U.speed + U.speeds[0]) + '</button><button type="button" data-t="voice">' + esc(U.von) + '</button><button type="button" data-t="quit">' + esc(U.quit) + '</button></div><small data-k="tun"></small><p data-k="tut" aria-live="polite"></p><label class="pd-vx">' + esc(U.vlab) + ' <select data-k="vsel"><option value="">' + esc(U.vdef) + '</option></select></label></div>' : '') +
    '<div class="pd-ctl pd-pr">' + ctlP + '</div>' + curveSvg + '<p class="pd-warn" aria-live="polite" data-k="warn"></p></div>' +
    '<div class="pd-leg">' + T.parts.map(function (p, i) { return '<span><b>' + (i + 1) + '</b>' + esc(p) + '</span>'; }).join('') + '<span>' + esc(T.legend) + '</span></div>' +
    '<div class="pd-ctl">' + ctl + '</div><p class="pd-help">' + esc(T.help) + '</p>' +
    '<p class="pd-help">' + esc(T.note) + '</p>';
  var K = {}; box.querySelectorAll('[data-k]').forEach(function (el) { K[el.getAttribute('data-k')] = el; });
  var P = box.querySelector('#pd-p' + SX), S = [0, 1, 2, 3, 4].map(function (i) { return box.querySelector('#pd-s' + i + SX); });
  var fired = false, anim = null, mode = 'N', OV = {}, G = null, lastCH = 82;
  function chartH() {
    if (!box.classList.contains('pd-cvbig') || !box.classList.contains('pd-full')) return 82;
    var cell = K.cvsvg.getBoundingClientRect(); if (!cell.width || !cell.height) return 82;
    return Math.max(82, Math.min(640, Math.round(380 * cell.height / cell.width) - 46));
  }
  window.addEventListener('resize', function () { requestAnimationFrame(draw); });

  function zz(x0, y0, x1, y1, n, a) { var dx = (x1 - x0) / n, dy = (y1 - y0) / n, L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L * a, ny = (x1 - x0) / L * a, d = 'M ' + x0 + ' ' + y0; for (var i = 1; i < n; i++) { var s = i % 2 ? 1 : -1; d += ' L ' + (x0 + dx * i + nx * s).toFixed(1) + ' ' + (y0 + dy * i + ny * s).toFixed(1); } return d + ' L ' + x1 + ' ' + y1; }
  /* Géométrie : la détente pivote en (131 ; 147,8). Son bout est à 105 de l'axe et doit monter de 8,6 pour toucher le bras de la gâchette (pré-course maxi).
     La gâchette pivote en (264,6 ; 160) ; le bras touché est à 28,6 de l'axe, le bec à 80 au-dessus. Le bec recouvre le levier sur e (accrochage) : départ quand 80 × φ dépasse 11.
     La vis verte est à 50,4 de l'axe de la détente : elle bute sur la carcasse quand 50,4 × sin θ atteint son jeu. */
  function prm() {
    var v = S.map(function (s) { return +s.value / 100; });
    var gap = 8.6 * (1 - v[0]), th0 = Math.asin((8.6 - gap) / 105), e = 2 + 9 * (1 - v[3]), phi0 = (11 - e) / 80, bg = 3 + 10 * (1 - v[4]);
    return { v: v, gap: gap, th0: th0, e: e, phi0: phi0, bg: bg, thStop: Math.asin(Math.min(1, bg / 50.4)), Wpc: gap > 0.2 ? 60 + 340 * v[1] : 0, Wa: 400 + 800 * v[2] };
  }
  function st8(q, th) {
    var lift = 105 * Math.sin(th), push = Math.max(0, lift - 8.6), phi = q.phi0 + push / 28.6, pr = Math.min(1, Math.max(0, (80 * phi - (11 - q.e)) / q.e)), w;
    if (push <= 0) w = q.gap > 0.2 ? q.Wpc * Math.max(0, lift - (8.6 - q.gap)) / q.gap : 0;
    else w = q.Wpc + q.Wa * (mode === 'N' ? 0.93 + 0.07 * pr : 0.5 + 0.5 * pr);
    return { lift: lift, push: push, phi: phi, pr: pr, w: w, rel: 80 * phi >= 11 };
  }
  function relTh(q) { for (var t = q.th0; t < q.th0 + 25 * R; t += 0.02 * R) if (st8(q, t).rel) return t; return null; }
  function spanOf(q, tr, lim, blocked) { return blocked ? Math.max(2 * R, (lim - q.th0) / 0.9) : (tr - q.th0) / 0.85; }
  function vAt(lift) { var q = prm(), tr = relTh(q), lim = Math.max(q.th0, q.thStop), bl = tr === null || tr > lim; return Math.max(0, Math.min(100, (Math.asin(lift / 105) - q.th0) / spanOf(q, tr, lim, bl) * 100)); }
  function draw() {
    var q = prm(), tr = relTh(q), v = +P.value, lim = Math.max(q.th0, q.thStop);
    var blocked = tr === null || tr > lim;
    var SPAN = spanOf(q, tr, lim, blocked);
    var th = Math.min(q.th0 + v / 100 * SPAN, lim);
    if (!fired && !blocked && th >= tr) fired = true;
    if (fired) th = lim;
    var s = st8(q, th), lev = 0, dx = 0;
    if (fired) { lev = -9; dx = -19; } else if (mode === 'F' && s.push > 0) { lev = -2.5 * s.pr; dx = -2.5 * s.pr; }
    var phi = fired ? Math.max(s.phi, 11 / 80 + 0.02) : s.phi;
    if (OV.lev != null) lev = OV.lev; if (OV.dx != null) dx = OV.dx; if (OV.phi != null) phi = OV.phi;
    K.det.setAttribute('transform', 'rotate(' + (-th / R).toFixed(2) + ' 131 147.8)');
    K.gach.setAttribute('transform', 'rotate(' + (phi / R).toFixed(2) + ' 264.6 160)');
    K.lev.setAttribute('transform', 'rotate(' + lev.toFixed(2) + ' 111.2 70.8)');
    K.perc.setAttribute('transform', 'translate(' + dx.toFixed(1) + ' 0)');
    K.sp1.setAttribute('d', zz(130.2 + dx, 49, 164.6, 49, 10, 4.5));
    var cup = -7 * q.v[2]; K.vpa.setAttribute('transform', 'translate(' + cup.toFixed(1) + ' 0)');
    K.sp2.setAttribute('d', zz(289 + 40 * phi, 119, 312.6 + cup, 119, 10, 4.5));
    K.vla.setAttribute('transform', 'translate(' + (-17 * q.phi0).toFixed(1) + ' 0)');
    K.vppc.setAttribute('transform', 'translate(0 ' + (-7 * q.v[1]).toFixed(1) + ')');
    K.sp3.setAttribute('d', zz(203.2, 159.5 - 74 * Math.sin(th), 203.2, 176 - 7 * q.v[1], 8, 4));
    K.vpc.setAttribute('y', (130 + (8.6 - q.gap) * 0.45).toFixed(1));
    K.vbl.setAttribute('y', (130 + q.bg).toFixed(1)); K.vbl.setAttribute('height', (38.8 - q.bg).toFixed(1));
    K.doigt.setAttribute('opacity', v > 0 && !fired ? 1 : 0); K.pan.setAttribute('opacity', fired ? 1 : 0); K.flash.setAttribute('opacity', fired ? 1 : 0); K.bal.setAttribute('transform', fired ? 'translate(-26 0)' : ''); K.bal.setAttribute('opacity', fired ? 0 : 1); K.amorce.setAttribute('fill', fired ? '#F97316' : '#A8B0BA');
    var ph = T.rest;
    if (fired) ph = T.shot; else if (v > 0 && s.push <= 0) ph = q.gap > 0.2 ? T.pre : T.direct; else if (s.push > 0) ph = mode === 'N' ? T.hard : T.creep;
    K.ph.textContent = ph;
    var w = fired ? 0 : s.w;
    K.kg.textContent = w >= 1000 ? (w / 1000).toFixed(2).replace('.', LG === 'en' ? '.' : ',') + ' kg' : Math.round(w / 10) * 10 + ' g';
    var tEnd = Math.max(lim, q.th0 + 0.5 * R), CS = tEnd - q.th0;
    var CH = chartH(), xs = function (t) { return 40 + (t - q.th0) / CS * 300; }, ys = function (ww) { return CH - ww / 1800 * (CH - 14); };
    if (CH !== lastCH) { lastCH = CH; K.cvsvg.setAttribute('viewBox', '0 0 380 ' + (CH + 46)); K.ax.setAttribute('y1', CH); K.ax.setAttribute('y2', CH); K.ay.setAttribute('y2', CH); K.cl.setAttribute('y2', CH); K.tlab.setAttribute('y', CH + 41);
      for (var bi = 0; bi < 3; bi++) { K['bd' + bi].setAttribute('height', CH - 8); K['br' + bi].setAttribute('y', CH + 2); K['bt' + bi].setAttribute('y', CH + (bi === 1 ? 28 : 19)); } }
    var tc = Math.min(tEnd, Math.asin(8.6 / 105)), trr = blocked ? tEnd : tr;
    var lims = [[q.th0, Math.max(q.th0, tc)], [Math.max(q.th0, tc), trr], [trr, tEnd]], dd = ['', '', ''];
    for (var t = q.th0; t <= tEnd + 1e-9; t += 0.04 * R) {
      var ss = st8(q, t), ww = (!blocked && t >= tr) ? 0 : ss.w, pt = xs(t).toFixed(1) + ' ' + ys(ww).toFixed(1);
      for (var b = 0; b < 3; b++) if (t >= lims[b][0] - 1e-9 && t <= lims[b][1] + 0.04 * R) dd[b] += (dd[b] ? ' L ' : 'M ') + pt;
    }
    if (!blocked) dd[1] += ' L ' + xs(tr).toFixed(1) + ' ' + ys(0).toFixed(1);
    for (var b2 = 0; b2 < 3; b2++) {
      var xa = xs(lims[b2][0]), xb = xs(Math.max(lims[b2][0], lims[b2][1])), wd = Math.max(0, xb - xa), show = wd > 1 && !(b2 === 2 && blocked);
      K['cv' + b2].setAttribute('d', show ? dd[b2] : '');
      K['bd' + b2].setAttribute('x', xa.toFixed(1)); K['bd' + b2].setAttribute('width', show ? wd.toFixed(1) : 0);
      K['br' + b2].setAttribute('x', xa.toFixed(1)); K['br' + b2].setAttribute('width', show ? Math.max(0, wd - 1).toFixed(1) : 0);
      var lab = show ? T.bands[b2] : '';
      K['bt' + b2].textContent = lab; var tl = lab && K['bt' + b2].getComputedTextLength ? K['bt' + b2].getComputedTextLength() : 0, tx = Math.min(xa, 350 - tl); K['bt' + b2].setAttribute('x', Math.max(40, tx).toFixed(1));
    }
    K.cl.setAttribute('x1', xs(th).toFixed(1)); K.cl.setAttribute('x2', xs(th).toFixed(1));
    K.cp.setAttribute('cx', xs(th).toFixed(1)); K.cp.setAttribute('cy', ys(w).toFixed(1));
    var wAt = function (t) { return (!blocked && t >= tr) ? 0 : st8(q, t).w; }, tcc = Math.max(q.th0, tc);
    G = { xs: xs, ys: ys, pre: [xs((q.th0 + tcc) / 2), ys(wAt((q.th0 + tcc) / 2))], step: [xs(tcc) + 2, ys(wAt(tcc + 0.02 * R))], plat: [xs((tcc + trr) / 2), ys(wAt((tcc + trr) / 2))],
      rel: [xs(trr), ys(wAt(trr - 0.02 * R))], barV: [xs((q.th0 + tcc) / 2), CH + 6], barO: [xs((tcc + trr) / 2), CH + 6], barT: [xs((trr + tEnd) / 2), CH + 6], xEnd: [346, CH], yTop: [40, 12], zero: [xs(Math.min(tEnd, trr + 0.3 * R)), CH] };
    var wn = '';
    if (blocked) wn = T.w12; else if (q.e < 3.5) wn = T.wshort; else if (q.e > 9) wn = T.wlong; else if (q.gap < 0.2) wn = T.wdir;
    K.warn.textContent = wn;
  }
  function reset() { cancelAnimationFrame(anim); fired = false; P.value = 0; draw(); }
  P.addEventListener('input', function () { if (!fired) draw(); });
  S.forEach(function (s) { s.addEventListener('input', function () { if (fired) { fired = false; P.value = 0; } draw(); }); });
  function setMode(m) { mode = m; box.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-m') === m); }); }
  box.querySelectorAll('[data-m]').forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-m')); reset(); }); });
  var tPend = false, tLast = -1;
  function topOff() {
    tPend = false; var mx = 0;
    document.querySelectorAll('header, body > div, body > nav, main > nav, .somm, [class*="somm"]').forEach(function (el) {
      if (box.contains(el)) return; var cs = getComputedStyle(el); if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
      var r = el.getBoundingClientRect(); if (r.height > 0 && r.top < 140 && r.bottom > 0 && r.bottom < 260 && r.width > window.innerWidth * 0.5) mx = Math.max(mx, r.bottom);
    });
    if (Math.round(mx) !== tLast) { tLast = Math.round(mx); box.style.setProperty('--pd-top', (tLast + 4) + 'px'); }
  }
  function topLater() { if (!tPend) { tPend = true; requestAnimationFrame(topOff); } }
  topOff(); window.addEventListener('resize', topLater); window.addEventListener('scroll', topLater, { passive: true });
  box.querySelector('[data-a="re"]').addEventListener('click', reset);
  box.querySelector('[data-a="go"]').addEventListener('click', function () {
    reset(); var v = 0;
    (function stp() { v += 0.45; P.value = Math.min(100, Math.round(v)); draw(); if (!fired && v < 100) anim = requestAnimationFrame(stp); })();
  });
  if (TU) {
    var TS = [
      { t: "Voici une platine de détente, vue en coupe. Le canon est à gauche, la main du tireur à droite. Les pièces fixes sont en gris. Chaque pièce mobile a sa couleur : le levier en bleu, la gâchette en jaune, la détente en vert. Les axes de rotation sont les points rouges." },
      { n: [7, 6], h: [136, 246, 14], f: [[334, 96], [136, 244]], t: "En gris, la carcasse, qui porte toutes les pièces. En bas, le pontet, qui protège la queue de détente." },
      { n: [1], h: [128, 49, 30], f: [[116, 56], [150, 56]], t: "En haut, le percuteur. Son ressort bleu est comprimé : il pousse le percuteur vers la gauche, vers l’amorce de la cartouche, dans la chambre à gauche. Tant qu’il est retenu, l’arme est armée. Regardez-le seul : il ne peut aller que vers l’avant ou vers l’arrière.", run: function () { return seq([function () { return wait(2500); }, function () { return twO('dx', -12, 700); }, function () { return twO('dx', 0, 700); }, function () { return twO('dx', -12, 700); }, function () { return twO('dx', 0, 700); }, function () { OV.dx = null; draw(); return true; }]); } },
      { n: [2], h: [111, 71, 22], f: [[92, 60], [262, 96], [111, 78]], a: [0], t: "Voici le levier de gâchette, en bleu. Regardez-le basculer seul autour de son axe rouge. À gauche, son talon retient le percuteur. À droite, son extrémité est bloquée par le bec de la gâchette.", run: function () { return seq([function () { return wait(3000); }, function () { return twO('lev', -8, 900); }, function () { return twO('lev', 0, 900); }, function () { return twO('lev', -8, 900); }, function () { return twO('lev', 0, 900); }, function () { OV.lev = null; draw(); return true; }]); } },
      { n: [3], h: [272, 78, 16], f: [[265, 168], [274, 86], [296, 126]], a: [1], t: "La gâchette, en jaune, tourne autour de son axe, en bas : regardez son bec s’écarter puis revenir. Son ressort, à droite, la pousse vers la gauche : son bec recouvre le bout du levier. C’est l’accrochage.", run: function () { var p0 = prm().phi0; return seq([function () { return wait(3000); }, function () { return twO('phi', p0 + 0.12, 900, p0); }, function () { return twO('phi', p0, 900); }, function () { return twO('phi', p0 + 0.12, 900); }, function () { return twO('phi', p0, 900); }, function () { OV.phi = null; draw(); return true; }]); } },
      { n: [4, 5], h: [131, 148, 22], f: [[131, 156], [138, 212], [232, 164]], a: [2], t: "La détente, en vert, tourne elle aussi autour de son axe. Quand le doigt pousse la queue de détente vers l’arrière, l’avant de la détente monte vers la gâchette.", run: function () { return seq([function () { return tw(P, vAt(6), 1600); }, function () { return wait(500); }, function () { return tw(P, 0, 1200); }]); } },
      { n: [8], h: [120, 140, 16], f: [[119.7, 162]], t: "Vis 8 : la longueur de pré-course. C’est la vis violette de gauche, une butée, sans ressort : elle règle donc une course. Son rôle est de choisir la distance que le doigt parcourt avant d’arriver au point dur. Une pré-course suffisante laisse le temps de prendre la détente en douceur ; trop longue, elle fait perdre du temps. En serrant, la détente part de plus près de la gâchette. Serrée à fond, il n’y a plus de pré-course : la détente devient directe.", run: function () { return seq([function () { return tw(S[0], 100, 1800); }, function () { return wait(700); }, function () { return tw(S[0], 40, 1500); }]); } },
      { n: [9], h: [203, 190, 22], f: [[203, 234], [203, 182]], t: "Vis 9 : le poids de pré-course. C’est la vis violette du bas. Elle comprime le ressort placé sous la détente : elle règle donc un poids. Son rôle est de donner la résistance de la première phase, celle que le tireur prend avant de s’installer sur le point dur. On partage souvent le poids total entre la pré-course et le point dur, par exemple moitié-moitié.", run: function () { return seq([function () { return tw(S[1], 100, 1800); }, function () { return wait(600); }, function () { return tw(S[1], 50, 1500); }]); } },
      { n: [4, 9], h: [190, 160, 24], cv: 1, f: [[140, 212], [203, 182]], t: "Pressons la détente. Première phase : la pré-course. La détente tourne, le ressort de pré-course se comprime, et le poids monte doucement, jusqu’au contact avec la gâchette.", run: function () { return tw(P, vAt(8.4), 3500); } },
      { n: [3, 4], h: [233, 152, 14], cv: 1, f: [[234, 160]], t: "La détente touche la gâchette : c’est le point dur. Le poids augmente d’un coup, car il faut maintenant vaincre le ressort de la gâchette.", run: function () { return tw(P, vAt(9.4), 1500); } },
      { n: [10], h: [330, 119, 22], cv: 1, f: [[357, 128], [300, 124]], t: "Vis 10 : le poids d’accrochage. Elle comprime le ressort de la gâchette : elle règle le poids du point dur, la dernière résistance avant le départ. Avec la vis 9, elle fixe le poids de départ total, qui doit respecter le minimum du règlement de votre discipline. Regardez la courbe sous le schéma monter et descendre.", run: function () { return seq([function () { return tw(P, vAt(9.4), 900); }, function () { return tw(S[2], 95, 1800); }, function () { return wait(600); }, function () { return tw(S[2], 50, 1500); }]); } },
      { n: [11], h: [272, 80, 16], cv: 1, f: [[357, 187], [272, 88]], t: "Vis 11 : la longueur d’accrochage. C’est une vis seule : elle règle une course, celle du bec de la gâchette sur le levier. C’est elle qui rend le départ net ou filant. Trop longue, le départ gratte et traîne. Trop courte, le coup peut partir tout seul, au moindre choc. Elle se règle avec soin, en suivant la notice de l’arme, puis on vérifie que l’arme reste sûre.", run: function () { return seq([function () { return tw(P, vAt(9.4), 900); }, function () { return tw(S[3], 0, 1800); }, function () { return wait(900); }, function () { return tw(S[3], 95, 1800); }, function () { return wait(900); }, function () { return tw(S[3], 50, 1400); }]); } },
      { n: [2, 3, 1], h: [272, 80, 18], cv: 1, a: [1, 0], t: "Continuons d’appuyer. La gâchette tourne, et son bec glisse sur le levier. Quand il le quitte, c’est le décrochage : le levier bascule, le percuteur est libéré et part frapper l’amorce.", run: function () { return tw(P, 100, 3200); } },
      { n: [12], h: [181, 150, 16], cv: 1, f: [[181, 172], [181, 134]], t: "Vis 12 : la course après départ, ou trigger stop. Encore une vis seule : elle règle une course. Son rôle est d’arrêter la détente juste après le départ, pour que le doigt ne continue pas son mouvement et ne dévie pas le coup. On la règle au plus court, sans jamais bloquer. Regardez : trop serrée, elle empêche le décrochage, et le coup ne part pas.", run: function () { return seq([function () { return tw(P, 100, 900); }, function () { return wait(4600); }, function () { return tw(S[4], 100, 1600); }, function () { return wait(2500); }, function () { return tw(S[4], 60, 1400); }]); } },
      { n: [3, 2], h: [272, 80, 18], cv: 1, t: "Comparons maintenant deux sensations. Voici un départ net : après le point dur, le coup part d’un seul coup, sans que la détente semble bouger. Le bec de la gâchette quitte le levier sur une toute petite course. C’est la sensation recherchée : on dit que la détente casse comme du verre.", run: function () { setMode('N'); fired = false; P.value = 0; draw(); return seq([function () { return wait(1500); }, function () { return tw(P, 100, 3500); }]); } },
      { n: [3, 2, 1], h: [272, 80, 18], cv: 1, t: "Et voici un départ filant : après le point dur, la détente continue de glisser avant le départ. Le bec frotte longtemps sur le levier, et le levier et le percuteur commencent déjà à bouger. On a l’impression de ne jamais en finir d’appuyer, et le coup part à un moment qu’on ne maîtrise pas.", run: function () { setMode('F'); fired = false; P.value = 0; draw(); return seq([function () { return wait(1500); }, function () { return tw(P, vAt(9.4), 1500); }, function () { return tw(P, 100, 5500); }]); } },
      { n: [11], h: [272, 80, 18], cv: 1, t: "Comment rendre un départ plus net ? D’abord en réduisant la longueur d’accrochage avec la vis 11, un peu à la fois, sans jamais aller jusqu’au départ tout seul, et en vérifiant ensuite que l’arme reste sûre. Si le départ reste filant, les surfaces d’accrochage sont peut-être sales, huilées ou usées : on les nettoie, ou on confie l’arme à un armurier.", run: function () { setMode('F'); fired = false; P.value = 0; draw(); return seq([function () { return tw(P, vAt(9.6), 1200); }, function () { return tw(S[3], 85, 2500); }, function () { setMode('N'); draw(); return wait(1200); }, function () { return tw(P, 100, 1500); }, function () { return wait(800); }, function () { S[3].value = 50; fired = false; P.value = 0; draw(); return true; }]); } },
      { t: "C’est fini. Retenez : une vis seule règle une course, une vis avec un ressort règle un poids. Les réglages agissent les uns sur les autres : suivez la notice de votre arme, et vérifiez le poids de départ au peson après chaque réglage. À vous de jouer avec les curseurs !", run: function () { reset(); return wait(10); } }
    ];
    var TS2 = [
      { g: ['xEnd', 'yTop'], t: "Cette courbe raconte ce que ressent le doigt. De gauche à droite, la course de la queue de détente. De bas en haut, le poids qu’il faut exercer. Le point noir suit le doigt, et la ligne pointillée montre où il en est." },
      { g: ['barV', 'pre'], n: [4], t: "La zone violette, c’est la pré-course. La détente avance sans toucher la gâchette. Seul le petit ressort de pré-course résiste : le poids monte doucement.", run: function () { return seq([function () { return wait(2000); }, function () { return tw(P, vAt(8.4), 4000); }]); } },
      { g: ['barV'], n: [8], t: "La vis 8 règle la longueur de cette zone. En la serrant, la zone violette raccourcit. Serrée à fond, elle disparaît : c’est une détente directe.", run: function () { return seq([function () { return tw(S[0], 100, 2200); }, function () { return wait(1200); }, function () { return tw(S[0], 40, 1800); }]); } },
      { g: ['pre'], n: [9], t: "La vis 9 règle la pente de la pré-course. Plus on la serre, plus la pré-course est lourde, et plus la marche du point dur paraît petite.", run: function () { return seq([function () { return tw(S[1], 100, 2200); }, function () { return wait(1000); }, function () { return tw(S[1], 50, 1800); }]); } },
      { g: ['step'], n: [3, 4], t: "Au bout de la pré-course, la marche : c’est le point dur. Le poids saute d’un coup, car la détente vient de toucher la gâchette.", run: function () { return seq([function () { return wait(1500); }, function () { return tw(P, vAt(9.4), 1500); }]); } },
      { g: ['plat', 'step'], n: [10], t: "La hauteur de la zone orange, c’est le poids d’accrochage, réglé par la vis 10. Le haut de la marche donne le poids de départ total, qui doit rester au-dessus du minimum du règlement.", run: function () { return seq([function () { return tw(P, vAt(9.4), 600); }, function () { return tw(S[2], 95, 2200); }, function () { return wait(1000); }, function () { return tw(S[2], 50, 1800); }]); } },
      { g: ['barO'], n: [11], t: "La largeur de la zone orange, c’est la longueur d’accrochage, réglée par la vis 11 : la course pendant laquelle le bec de la gâchette glisse sur le levier. Courte, le départ est net. Longue, il devient filant.", run: function () { return seq([function () { return tw(P, vAt(9.4), 600); }, function () { return tw(S[3], 0, 2200); }, function () { return wait(1200); }, function () { return tw(S[3], 95, 2200); }, function () { return wait(1200); }, function () { return tw(S[3], 50, 1600); }]); } },
      { g: ['rel', 'zero'], n: [1, 2, 3], t: "Au bout de la zone orange, le poids retombe à zéro : le décrochage a eu lieu, le coup est parti.", run: function () { return seq([function () { return wait(1200); }, function () { return tw(P, 100, 2500); }]); } },
      { g: ['barT'], n: [12], t: "La zone turquoise, c’est la course après départ. La vis 12 la raccourcit. Trop serrée, la zone disparaît, et le coup ne part plus.", run: function () { return seq([function () { return tw(P, 100, 600); }, function () { return wait(3500); }, function () { return tw(S[4], 100, 2000); }, function () { return wait(2500); }, function () { return tw(S[4], 60, 1600); }]); } },
      { g: ['plat', 'rel'], t: "Comparons deux départs. En départ net, le palier orange est court et plat, puis le poids tombe d’un coup.", run: function () { setMode('N'); S[3].value = 70; fired = false; P.value = 0; draw(); return seq([function () { return wait(1000); }, function () { return tw(P, 100, 4000); }]); } },
      { g: ['plat', 'rel'], t: "En départ filant, la zone orange est longue, et le poids continue de monter pendant tout ce temps : c’est la sensation d’une détente qui traîne, et d’un coup qui part sans prévenir.", run: function () { setMode('F'); S[3].value = 10; fired = false; P.value = 0; draw(); return seq([function () { return wait(1000); }, function () { return tw(P, 100, 6000); }]); } },
      { g: ['pre', 'step', 'barO', 'barT'], t: "Une bonne détente se lit sur cette courbe : une pré-course régulière, une marche franche, un palier court, puis un arrêt rapide après le départ. À vous de régler les vis dans le mode manuel !", run: function () { setMode('N'); S.forEach(function (s, k) { s.value = defs[k]; }); P.value = 0; fired = false; draw(); return wait(10); } }
    ], TL = TS;
    if (TR) { TS.forEach(function (x, i) { if (TR.s1[i]) x.t = TR.s1[i]; }); TS2.forEach(function (x, i) { if (TR.s2[i]) x.t = TR.s2[i]; }); }
    TS[0].cn = TS[0].mn = TS[2].cn = TS[5].mn = TS2[0].mn = 1;
    var TS3 = [
      { cv: 1, t: "Voyons maintenant les erreurs de réglage les plus fréquentes, vis par vis. Pour chacune, regardez ce que fait la platine et ce que ressent le doigt sur la courbe.", run: function () { return wait(10); } },
      { cv: 1, n: [8], t: "Erreur 1 : la vis 8 serrée à fond. Il n’y a plus de pré-course : le doigt arrive directement sur le point dur, sans pouvoir se préparer. Si vous cherchez une détente à deux temps, desserrez-la.", run: function () { return seq([function () { return tw(S[0], 100, 1800); }, function () { return wait(600); }, function () { return tw(P, 100, 3200); }]); } },
      { cv: 1, n: [8], t: "À l’inverse, la vis 8 trop desserrée : la pré-course devient très longue. Le doigt fait beaucoup de chemin avant de travailler, et chaque coup prend plus de temps.", run: function () { return seq([function () { return tw(S[0], 0, 1800); }, function () { return wait(600); }, function () { return tw(P, 100, 4200); }]); } },
      { cv: 1, n: [9], t: "Erreur 2 : le poids de pré-course, vis 9. Trop léger, la détente est molle et le point dur arrive par surprise. Trop lourd, la pré-course prend une grande part du poids de départ.", run: function () { return seq([function () { return tw(S[1], 0, 1500); }, function () { return tw(P, vAt(8.4), 2200); }, function () { return wait(900); }, function () { return tw(P, 0, 900); }, function () { return tw(S[1], 100, 1500); }, function () { return tw(P, vAt(8.4), 2200); }]); } },
      { cv: 1, n: [10], t: "Erreur 3 : un poids de départ trop faible. En desserrant la vis 10, le point dur s’allège. Si le total passe sous le minimum de votre discipline, l’arme est refusée au contrôle. Vérifiez toujours au peson, avec une petite marge.", run: function () { return seq([function () { return tw(P, vAt(9.4), 1500); }, function () { return tw(S[2], 0, 2200); }, function () { return wait(1500); }]); } },
      { cv: 1, n: [11], t: "Erreur 4, la plus dangereuse : l’accrochage trop court, vis 11. Le bec de la gâchette ne retient presque plus le levier : le coup peut partir tout seul, sur un simple choc. On ne va jamais jusque-là.", run: function () { return seq([function () { return tw(P, vAt(9.4), 1500); }, function () { return tw(S[3], 100, 2200); }, function () { return wait(1500); }]); } },
      { cv: 1, n: [11], t: "À l’inverse, l’accrochage trop long : le bec frotte longtemps sur le levier. Le départ gratte, traîne et devient filant.", run: function () { setMode('F'); draw(); return seq([function () { return tw(S[3], 0, 1500); }, function () { return wait(400); }, function () { return tw(P, 100, 5500); }]); } },
      { cv: 1, n: [12], t: "Erreur 5 : la vis 12 trop serrée. Elle bloque la détente avant le décrochage : le coup ne part pas. Desserrez-la jusqu’à ce que le départ revienne, puis encore un peu.", run: function () { return seq([function () { return tw(S[4], 100, 1800); }, function () { return wait(500); }, function () { return tw(P, 100, 3000); }, function () { return wait(1200); }]); } },
      { cv: 1, n: [12], t: "Et la vis 12 trop desserrée : après le départ, la détente part loin en arrière. Le doigt tombe, et peut emporter l’arme au moment où le coup part.", run: function () { return seq([function () { return tw(S[4], 0, 1500); }, function () { return wait(400); }, function () { return tw(P, 100, 3000); }]); } },
      { cv: 1, t: "Pour éviter ces erreurs : une seule vis à la fois, par petites touches, en notant chaque changement. Après chaque réglage, contrôlez le poids au peson et vérifiez que l’arme ne part pas sur un choc.", run: function () { return wait(10); } }
    ];
    [['pre', 'step', 'barO', 'barT'], ['step'], ['barV'], ['pre'], ['plat'], ['barO'], ['barO', 'plat'], ['barT'], ['barT'], ['pre', 'step', 'barO', 'barT']].forEach(function (g, i) { TS3[i].g = g; });
    if (TR && TR.s3) TS3.forEach(function (x, i) { if (TR.s3[i]) x.t = TR.s3[i]; });
    /* ---------- barre de progression des animations (charte ergonomique du guide) : n étapes ; renvoie regler(étape, avancement de 0 à 1) ---------- */
    function barre(el, n, nom, dire) {
      if (!document.getElementById('mts-pg-css')) { var st = document.createElement('style'); st.id = 'mts-pg-css'; st.textContent = '.mts-pg{position:relative;box-sizing:border-box;width:100%;height:12px;border:1px solid #7b8794;border-radius:99px;overflow:hidden;background:rgba(123,135,148,.18)}.mts-pg i{display:block;height:100%;width:0;background:var(--acc,#12938a)}.mts-pg::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(100% - 1px),#7b8794 0) 0 0/calc(100%/var(--n)) 100%}@media print{.mts-pg{display:none}}'; document.head.appendChild(st); }
      el.classList.add('mts-pg'); el.setAttribute('role', 'progressbar'); el.setAttribute('aria-label', nom); el.setAttribute('aria-valuemin', 0); el.innerHTML = '<i></i>'; var vu = -1;
      function regler(k, f) { el.firstChild.style.width = (100 * Math.min(1, (k + f) / n)).toFixed(2) + '%'; if (k !== vu) { vu = k; el.setAttribute('aria-valuenow', k + 1); el.setAttribute('aria-valuetext', dire(k + 1, n)); } }
      regler.etapes = function (m) { n = m; vu = -1; el.style.setProperty('--n', n); el.setAttribute('aria-valuemax', n); }; regler.etapes(n); return regler;
    }
    var gel = document.createElement('div'); gel.className = 'pd-pg'; gel.hidden = true; box.querySelector('.pd-stage').appendChild(gel);
    var jauge = barre(gel, 1, U.step.replace(/\s*\{i\}.*/, ''), function (k, n) { return U.step.replace('{i}', k).replace('{n}', n); });
    function defile(st) { var my = tok, k = ti, t0 = performance.now(), d = Math.max(2500, st.t.length * 66) * (voiceOn ? 1 / SPD[spd].r : SPD[spd].k); (function f(now) { if (my !== tok) return; var a = Math.min(1, Math.max(0, now - t0) / d); jauge(k, a); if (a < 1) requestAnimationFrame(f); })(t0); }
    var tb = K.tu, ti = 0, tOn = false, tPause = false, voiceOn = true, tok = 0, rafs = [];
    var synth = window.speechSynthesis, frVoice = null;
    var VK = 'mts-pd-voix';
    function lsg(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lss(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function fillVoices() {
      if (!synth) return; var all = synth.getVoices(), fr = all.filter(function (v) { return VRX.test(v.lang); }), list = fr.length ? fr : all, sel = K.vsel, want = lsg(VK) || '';
      sel.innerHTML = '<option value="">' + esc(U.vdef) + '</option>' + list.map(function (v) { return '<option value="' + esc(v.name) + '">' + esc(v.name + ' (' + v.lang + ')') + '</option>'; }).join('');
      sel.value = list.some(function (v) { return v.name === want; }) ? want : '';
      frVoice = sel.value ? list.filter(function (v) { return v.name === sel.value; })[0] : (fr.filter(function (v) { return VRX2.test(v.lang.replace('_', '-')); })[0] || fr[0] || null);
    }
    function pickVoice() { fillVoices(); return; if (!synth) return; var vs = synth.getVoices().filter(function (v) { return /^fr/i.test(v.lang); }); frVoice = vs.filter(function (v) { return /fr-FR/i.test(v.lang); })[0] || vs[0] || null; }
    if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; } else K.vsel.parentNode.hidden = true;
    K.vsel.addEventListener('change', function () { lss(VK, K.vsel.value); fillVoices(); if (tOn && voiceOn) { var t = K.tut.textContent; if (synth) { synth.cancel(); var u = new SpeechSynthesisUtterance(U.test); u.lang = VL; if (frVoice) u.voice = frVoice; u.rate = SPD[spd].r; if (tPause) synth.speak(u); else play(ti); } } });
    var SPD = [{ k: 0.85, r: 1.12, l: U.speeds[0] }, { k: 1.4, r: 0.92, l: U.speeds[1] }, { k: 2, r: 0.78, l: U.speeds[2] }], spd = 0;
    function wait(ms) { var my = tok; ms *= SPD[spd].k; return new Promise(function (res) { setTimeout(function () { res(my === tok); }, ms); }); }
    function tw(el, to, ms) {
      var my = tok, from = +el.value, t0 = performance.now(); ms *= SPD[spd].k;
      return new Promise(function (res) {
        (function f(now) { if (my !== tok) return res(false); var k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; el.value = Math.round(from + (to - from) * e); if (el !== P && fired) fired = false; draw(); if (k < 1) rafs.push(requestAnimationFrame(f)); else res(true); })(t0);
      });
    }
    function twO(key, to, ms, from0) {
      var my = tok, from = OV[key] != null ? OV[key] : (from0 != null ? from0 : 0), t0 = performance.now(); ms *= SPD[spd].k;
      return new Promise(function (res) {
        (function f(now) { if (my !== tok) { OV[key] = null; draw(); return res(false); } var k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; OV[key] = from + (to - from) * e; draw(); if (k < 1) rafs.push(requestAnimationFrame(f)); else res(true); })(t0);
      });
    }
    function seq(fs) { return fs.reduce(function (p, f) { return p.then(function (ok) { return ok === false ? false : f(); }); }, Promise.resolve(true)); }
    function say(txt) {
      var my = tok;
      return new Promise(function (res) {
        var fall = function () { setTimeout(function () { res(my === tok); }, Math.max(2500, txt.length * 62) * SPD[spd].k); };
        if (!voiceOn || !synth || typeof SpeechSynthesisUtterance === 'undefined') return fall();
        synth.cancel(); var u = new SpeechSynthesisUtterance(txt); u.lang = VL; if (frVoice) u.voice = frVoice; u.rate = SPD[spd].r;
        var done = false; u.onend = u.onerror = function () { if (!done) { done = true; res(my === tok); } };
        synth.speak(u); setTimeout(function () { if (!done) { done = true; res(my === tok); } }, (txt.length * 85 + 2500) / SPD[spd].r);
      });
    }
    var curA = [190, 250], curB = [190, 60], FG = null, RP = null;
    var PT = { 1: [116, 49], 2: [205, 82], 3: [292, 118], 4: [200, 155], 5: [128, 196], 6: [136, 244], 7: [334, 96], 8: [119.7, 152], 9: [203, 204], 10: [346, 128], 11: [346, 187], 12: [181, 156], 13: [-12, 49] };
    function moveTo(x, y, my, fg, rp) {
      fg = fg || FG; rp = rp || RP; var cur = fg === K.fing2 ? curB : curA, x0 = cur[0], y0 = cur[1], d = Math.hypot(x - x0, y - y0), ms = (500 + d * 3) * SPD[spd].k, t0 = performance.now(), cx = (x0 + x) / 2 + (y - y0) * 0.18, cy = (y0 + y) / 2 - (x - x0) * 0.18;
      (function f(now) {
        if (my !== tok) return; var k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, u = 1 - e;
        var px = u * u * x0 + 2 * u * e * cx + e * e * x, py = u * u * y0 + 2 * u * e * cy + e * e * y; cur[0] = px; cur[1] = py;
        fg.setAttribute('transform', 'translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ')');
        if (k < 1) requestAnimationFrame(f); else ripple(x, y, my, rp);
      })(t0);
    }
    function ripple(x, y, my, rp) {
      var t0 = performance.now(); rp = rp || RP; rp.setAttribute('cx', x); rp.setAttribute('cy', y);
      (function f(now) { if (my !== tok) { rp.setAttribute('opacity', 0); return; } var k = Math.min(1, (now - t0) / 700); rp.setAttribute('r', (3 + k * 14).toFixed(1)); rp.setAttribute('opacity', (1 - k).toFixed(2)); if (k < 1) requestAnimationFrame(f); })(t0);
    }
    function mark(st) {
      K.canon.setAttribute('opacity', st.cn ? 1 : 0); K.hand.setAttribute('opacity', st.mn ? 1 : 0);
      box.querySelectorAll('[data-n]').forEach(function (c) { var on = st.n && st.n.indexOf(+c.getAttribute('data-n')) >= 0; c.setAttribute('fill', on ? C.hl : '#fff'); c.nextSibling.setAttribute('fill', on ? '#fff' : '#222'); });
      if (st.h) { K.hl.setAttribute('cx', st.h[0]); K.hl.setAttribute('cy', st.h[1]); K.hl.setAttribute('r', st.h[2]); K.hl.setAttribute('opacity', 1); } else K.hl.setAttribute('opacity', 0);
      box.querySelectorAll('[data-arc]').forEach(function (a) { a.setAttribute('opacity', st.a && st.a.indexOf(+a.getAttribute('data-arc')) >= 0 ? 1 : 0); });
      var onC = !!st.g, pts = onC ? null : (st.f || (st.h ? [[st.h[0], st.h[1] + st.h[2] * 0.7]] : null));
      var my = tok;
      function loop(fg, rp, list, get, delay) { var k = 0, n = list.length; fg.setAttribute('opacity', 1); (function nxt() { if (my !== tok) return; var p = get(list[k % n]); if (p) moveTo(p[0], p[1], my, fg, rp); k++; if (n > 1 && k < n * 3) setTimeout(nxt, 2800 * SPD[spd].k); })(); if (delay) {} }
      K.fing.setAttribute('opacity', 0); K.fing2.setAttribute('opacity', 0);
      if (onC) {
        loop(K.fing2, K.rip2, st.g, function (g) { return G[g]; });
        var pp = st.f || (st.n || []).map(function (n) { return PT[n]; }).filter(Boolean);
        if (pp.length) setTimeout(function () { if (my === tok) loop(K.fing, K.rip, pp, function (p) { return p; }); }, 600);
        return;
      }
      if (pts) loop(K.fing, K.rip, pts, function (p) { return p; });
    }
    function stopAll() { tok++; rafs.forEach(cancelAnimationFrame); rafs = []; if (synth) synth.cancel(); OV = {}; }
    function play(i) {
      stopAll(); ti = Math.max(0, Math.min(TL.length - 1, i)); var st = TL[ti], my = tok;
      if (TL === TS3) { S.forEach(function (s, k) { s.value = defs[k]; }); P.value = 0; fired = false; setMode('N'); }
      if (TL === TS2 && ti === 0) { S.forEach(function (s, k) { s.value = defs[k]; }); P.value = 0; fired = false; setMode('N'); }
      if (TL === TS && ti <= 7) { S.forEach(function (s, k) { s.value = defs[k]; }); P.value = 0; fired = false; setMode('N'); }
      box.classList.toggle('pd-cv', !!st.cv || TL !== TS); box.classList.toggle('pd-cvbig', TL !== TS); lastCH = -1; draw(); requestAnimationFrame(function () { lastCH = -1; draw(); setTimeout(function () { lastCH = -1; draw(); }, 350); }); mark(st); K.tun.textContent = U.step.replace('{i}', ti + 1).replace('{n}', TL.length); K.tut.textContent = st.t; defile(st);
      Promise.all([say(st.t), st.run ? st.run() : Promise.resolve(true)]).then(function () {
        if (my !== tok || !tOn || tPause) return;
        if (ti < TL.length - 1) wait(700).then(function (ok) { if (ok && !tPause && tOn) play(ti + 1); }); else jauge(ti, 1);
      });
    }
    function full(on) { box.classList.toggle('pd-full', on); if (on) box.classList.remove('pd-land'); document.documentElement.style.overflow = on ? 'hidden' : ''; if (!on) { land(); box.scrollIntoView({ block: 'start' }); } }
    function start(i, list) { TL = list || TS; tOn = true; tb.hidden = false; gel.hidden = false; jauge.etapes(TL.length); setPause(false); full(true); play(i || 0); }
    function quit() { tOn = false; stopAll(); tb.hidden = true; gel.hidden = true; mark({}); showCmd(false); box.classList.remove('pd-cv', 'pd-cvbig'); full(false); lastCH = -1; reset(); }
    var cmdT = null;
    function showCmd(on) { clearTimeout(cmdT); box.classList.toggle('pd-showcmd', on); if (on) cmdT = setTimeout(function () { box.classList.remove('pd-showcmd'); }, 6000); }
    box.querySelector('[data-a="cmd"]').addEventListener('click', function (e) { e.stopPropagation(); showCmd(!box.classList.contains('pd-showcmd')); });
    tb.addEventListener('click', function () { if (box.classList.contains('pd-showcmd')) showCmd(true); });
    tb.addEventListener('change', function () { showCmd(true); });
    box.querySelector('svg.pd-main').addEventListener('click', function () { if (tOn && box.classList.contains('pd-full')) showCmd(!box.classList.contains('pd-showcmd')); });
    box.querySelector('svg.pd-curve').addEventListener('click', function () { if (tOn && box.classList.contains('pd-full')) showCmd(!box.classList.contains('pd-showcmd')); });
    function setPause(p) { tPause = p; box.querySelector('[data-t="pause"]').textContent = p ? U.resume : U.pause; }
    box.querySelector('[data-a="tu"]').addEventListener('click', function () { start(0, TS); });
    box.querySelector('[data-a="tu2"]').addEventListener('click', function () { start(0, TS2); });
    box.querySelector('[data-a="tu3"]').addEventListener('click', function () { start(0, TS3); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && tOn) quit(); });
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-pd-step]'); if (!b) return; e.preventDefault(); var c = b.getAttribute('data-pd-tuto'); start(+b.getAttribute('data-pd-step'), c === 'course' ? TS2 : c === 'erreurs' ? TS3 : TS); });
    box.querySelector('[data-t="prev"]').addEventListener('click', function () { setPause(false); play(ti - 1); });
    box.querySelector('[data-t="next"]').addEventListener('click', function () { setPause(false); play(ti + 1); });
    box.querySelector('[data-t="quit"]').addEventListener('click', quit);
    box.querySelector('[data-t="pause"]').addEventListener('click', function () { if (tPause) { setPause(false); play(ti); } else { setPause(true); stopAll(); } });
    box.querySelector('[data-t="slow"]').addEventListener('click', function (e) { spd = (spd + 1) % SPD.length; e.target.textContent = U.speed + SPD[spd].l; lss('mts-pd-vit2', spd); if (!tPause) play(ti); });
    (function () { var v = +lsg('mts-pd-vit2'); if (v > 0 && v < SPD.length) { spd = v; box.querySelector('[data-t="slow"]').textContent = U.speed + SPD[spd].l; } })();
    box.querySelector('[data-t="voice"]').addEventListener('click', function (e) { voiceOn = !voiceOn; e.target.textContent = voiceOn ? U.von : U.voff; if (!voiceOn && synth) synth.cancel(); });
  }
  var mq = window.matchMedia ? window.matchMedia('(orientation: landscape) and (max-height: 540px) and (pointer: coarse)') : null, fsOff = false;
  function land() {
    if (box.classList.contains('pd-full')) return;
    var on = !!(mq && mq.matches) && !fsOff && mostVisible() === box;
    if (on === box.classList.contains('pd-land')) return;
    box.classList.toggle('pd-land', on);
    document.documentElement.style.overflow = on ? 'hidden' : '';
    if (!on && mq && mq.matches === false) fsOff = false;
    if (!on) box.scrollIntoView({ block: 'start' });
  }
  if (mq) { var onCh = function () { if (!mq.matches) fsOff = false; land(); }; if (mq.addEventListener) mq.addEventListener('change', onCh); else if (mq.addListener) mq.addListener(onCh); }
  box.querySelector('[data-a="fsx"]').addEventListener('click', function () { fsOff = true; land(); });
  try { if (sessionStorage.getItem('mts-pd-rotoff')) box.classList.add('pd-rotoff'); } catch (e) {}
  box.querySelector('[data-a="rotx"]').addEventListener('click', function () { BOXES.forEach(function (b) { b.classList.add('pd-rotoff'); }); try { sessionStorage.setItem('mts-pd-rotoff', '1'); } catch (e) {} });
  var fs2 = box.querySelector('[data-a="fs2"]');
  function freeFull(on) {
    box.classList.toggle('pd-full', on); box.classList.toggle('pd-free', on); fs2.classList.toggle('on', on);
    fs2.textContent = on ? (FSX[LG] || FSX.fr) : '⛶ ' + (FS2[LG] || FS2.fr);
    if (on) box.classList.remove('pd-land'); document.documentElement.style.overflow = on ? 'hidden' : '';
    if (!on) { land(); box.scrollIntoView({ block: 'start' }); }
  }
  fs2.addEventListener('click', function () { freeFull(!box.classList.contains('pd-free')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('pd-free')) freeFull(false); });
  land();
  draw();
  });
  function mostVisible() {
    var best = null, bv = -1;
    BOXES.forEach(function (b) { if (b.classList.contains('pd-land')) { best = b; bv = 1e9; return; } var r = b.getBoundingClientRect(), v = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)); if (v > bv) { bv = v; best = b; } });
    return best;
  }
})();

