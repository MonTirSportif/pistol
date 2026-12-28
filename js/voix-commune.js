/* MonTirSportif – la voix commune des outils, pour TOUS les sites (chargée par js/footer-commun.js sur les pages de PAGES).
   Charte vocale : https://guide.montirsportif.com/chartes.html#charte-vocale
   - « Écouter » : lit à voix haute une zone de résultat, une fiche ou une liste (le bouton devient « Arrêter la lecture ») ;
   - « La voix » : bouton de test avec la phrase de la charte, vitesse et volume, gardés sur l'appareil ;
   - voix automatique pour les outils qui guident.
   Pour ajouter un outil : une ligne dans PAGES, puis son nom dans la liste VOIX de js/footer-commun.js. Clé = site/page, sans la langue.
     lire  : zones lues, chacune avec son bouton. Chaîne = sélecteur, ou { z: sélecteur, pause: ms entre les phrases, champs: 1 (champs remplis), chaque: 1 (un bouton par élément) }
     auto  : 'annonce', 'mlaic-minuterie', 'mlaic-commandements' ou 'sequence'
     Un bouton n'est pas lu, sauf s'il porte data-lire (les réponses d'un quiz).
     parle : 1 = l'outil a déjà sa propre voix, on ajoute seulement le test et les réglages ; vol: 0 = il a déjà son volume */
(function () {
  'use strict';
  if (window.MTS_VOIX) return; window.MTS_VOIX = true;
  var AN = { lire: ['#anLast', '#anStats'], auto: 'annonce' };
  var AM = ['#an-info', '#an-score', '#an-group', '#an-phase', '#an-time', '#an-plan'];
  var FM = ['#fmtInfo', '#blkShow', '#stResume', '#hist'];
  var SQ = { lire: [{ z: '#sq-list', pause: 1500 }, { z: '#sq-rate', pause: 1500 }, '#sq-histlist'], auto: 'sequence' };
  var PAGES = {
    'pistol/chrono-tsv': { parle: 1 }, 'pistol/minuteries-de-tir': { parle: 1 }, 'pistol/timer-match': { parle: 1, vol: 0 }, 'pistol/platine-detente': { parle: 1 }, 'pistol/pardini-visees': { lire: ['#pvT2', '#pvT1', '#prHm'] }, 'pistol/pardini-detente': { lire: ['#pdT', '#prDm'] }, 'pistol/marque-pardini': { lire: ['#pvT2', '#pvT1', '#prHm', '#pdT', '#prDm'] }, 'pistol/steyr-visees': { lire: ['#prHm'] }, 'pistol/steyr-detente': { lire: ['#prDm'] }, 'pistol/morini-visees': { lire: [] }, 'pistol/regler-son-pistolet': { lire: [] }, 'pistol/morini-detente': { lire: [] }, 'pistol/walther-visees': { lire: [] }, 'pistol/walther-detente': { lire: [] }, 'pistol/hammerli-visees': { lire: [] }, 'pistol/hammerli-detente': { lire: [] }, 'pistol/feinwerkbau-reglages': { lire: [] }, 'pistol/marque-steyr': { lire: ['#prHm', '#prDm'] },
    'rifle/timer-match': { parle: 1, vol: 0 }, 'tar/commandements': { parle: 1 }, 'tar/sequenceur': { parle: 1 }, 'prep/simulateur-visee': { parle: 1 }, 'qcm/index': { parle: 1 },
    'mlaic/minuterie': { auto: 'mlaic-minuterie' }, 'mlaic/commandements': { auto: 'mlaic-commandements', lire: ['#cd-avant ul', '#cd-avant-pl ul'] },
    'mlaic/carnet-de-match': { lire: ['#cm-res', '#cm-hist'] },
    'pistol/annonce': AN, 'rifle/annonce': AN, 'sq/annonce': AN, 'tar/annonce': AN, 'handi/annonce': AN,
    'pistol/sequence-de-tir': SQ, 'pistol/sequence-exercice': SQ,
    'pistol/carnet-de-seance': { lire: ['#cs-hist'] }, 'pistol/feuille-de-match': { lire: FM }, 'pistol/analyse-match': { lire: AM },
    'pistol/test-reactivite': { lire: ['#rx .stats'] }, 'pistol/ma-progression': { lire: ['#pgT', '#pgL'] }, 'pistol/mon-plan-de-saison': { lire: ['#psList', '#psDetail'] },
    'pistol/reglage-clics': { lire: ['#rcOut', '#czOut'] }, 'pistol/ma-categorie': { lire: ['#cc-out'] }, 'pistol/faire-le-point': { lire: ['#reco'] },
    'pistol/lecteur-scatt': { lire: ['#ls-tiles', '#ls-series', '#ls-shot'] }, 'pistol/triggerpressure-direct': { lire: ['#tpd-rinfo'] },
    'sq/analyser-seance': { lire: ['#an-info', '#an-score', '#an-group', '#an-time', '#an-plan'] }, 'sq/analyse-match': { lire: ['#an-info', '#blkShow', '#an-score', '#an-group', '#an-plan'] },
    'sq/enregistrer-match': { lire: FM.concat(['#bList']) }, 'sq/mes-matchs': { lire: FM }, 'sq/comparer-matchs': { lire: ['#cCards', '#cTab'] }, 'sq/reglage-clics': { lire: ['#rcOut', '#rc'] },
    'tar/controle-avant-match': { lire: ['#ct-liste', '#ct-perso'] }, 'tar/mes-scores': { lire: ['#sc-bilan', '#sc-liste'] }, 'tar/reglages': { lire: ['#rg-liste'] },
    'tar/seance-initiation': { lire: ['#se-secu', '#se-deroule', '#se-liste'] }, 'tar/suivi-moniteur': { lire: ['#mo-pre', '#mo-seances', '#mo-bilan'] },
    'handi/accessibilite-du-stand': { lire: ['#dg-liste', '#dg-bilan .dg-res'] }, 'handi/quiz-encadrant': { lire: [{ z: '#qz-list .qz-q', chaque: 1 }, '#qz-end'] },
    'handi/fiche-premier-accueil': { lire: ['#fa-qui', '#fa-situation', '#fa-securite', '#fa-poste', '#fa-observation', '#fa-suite'].map(function (z) { return { z: z, champs: 1 }; }) },
    'iau/carnet': { lire: ['#cs-stats', '#cs-list'] }, 'iau/feuille-de-marque': { lire: ['#fm-t', '#fm-bilan', '#fm-liste'] }, 'iau/plan-de-saison': { lire: ['#ps-proch', '#ps-list'] }, 'iau/ma-categorie': { lire: ['#cat-out'] },
    'prep/cibles-hauteur': { lire: ['#hc-out'] }, 'prep/fiche-evaluation': { lire: [{ z: '#fe-app', champs: 1 }, '#fe-mes-fiches-zone'] }, 'prep/fiche-observation': { lire: [{ z: '#fo-app', champs: 1 }, '#fo-mes-fiches-zone'] },
    'prep/materiel-arme-detente': { lire: [] }, 'prep/ras-le-cut': { lire: ['#rlcO-out'] }, 'actu/41e-cdf-edt-ras-le-cut': { lire: ['#rlc-app'] }, 'actu/49e-cdf-ras-le-cut': { lire: ['#rlc-app'] }, 'actu/mode-d-emploi-calendrier': { lire: [] }, 'actu/49e-cdf-plan-de-tir': { lire: ['#pdt-app'] },
    'juge/quiz': { lire: ['#qz'] },
    'secu/check-lists': { lire: [{ z: 'main ul.cl', chaque: 1 }] }, 'secu/fiche-presque-accident': { lire: [{ z: '#fiche-pa', champs: 1 }] },
    'rifle/ma-categorie': { lire: ['#cc-out'] }, 'qcm/qcm-fftir': { lire: [{ z: '#qcm fieldset.qq', chaque: 1 }, '#qcm-resultat'] }
  };
  var cle = location.hostname.split('.')[0] + '/' + (location.pathname.split('/').pop().replace(/\.html$/, '') || 'index'), C = PAGES[cle], main = document.querySelector('main');
  if (!C || !main) return;
  /* pages de marque découpées en sous-pages : plus d'animation ici, donc pas de panneau « La voix » */
  if (/^pistol\/marque-/.test(cle) && !document.querySelector('#pardini-anim,#steyr-anim')) return;

  /* ---------- textes ---------- */
  var LG = (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase();
  var T = {
    fr: ['La voix', '🔊 Écouter', '■ Arrêter la lecture', '🔊 Tester la voix', 'Vitesse de la voix', 'Volume', 'Pour une écoute confortable, testez avec une enceinte Bluetooth. Sur iPhone, désactivez le mode silencieux.', 'Ce navigateur ne propose pas de voix. Tout reste affiché à l’écran.', 'Il n’y a rien à lire pour le moment.', 'Dire le résultat après chaque coup', 'Au pas de tir, mettez des écouteurs pour ne pas gêner les autres.', 'Dire les étapes à chaque nouveau tir', 'fait', 'Bonjour, ceci est la voix de Mon Tir Sportif, elle me guide dans mon entraînement. Mon Tir Sportif vous remercie de votre confiance.', 'fr-FR'],
    en: ['The voice', '🔊 Listen', '■ Stop reading', '🔊 Test the voice', 'Voice speed', 'Volume', 'For comfortable listening, try a Bluetooth speaker. On iPhone, turn off silent mode.', 'This browser has no voice. Everything remains on screen.', 'There is nothing to read yet.', 'Say the result after each shot', 'On the range, wear earphones so as not to disturb others.', 'Say the steps at each new shot', 'done', 'Hello, this is the voice of Mon Tir Sportif. It guides me in my training. Mon Tir Sportif thanks you for your trust.', 'en-GB'],
    de: ['Die Stimme', '🔊 Anhören', '■ Vorlesen stoppen', '🔊 Stimme testen', 'Sprechtempo', 'Lautstärke', 'Für angenehmes Zuhören testen Sie es mit einem Bluetooth-Lautsprecher. Auf dem iPhone den Stummmodus ausschalten.', 'Dieser Browser bietet keine Stimme. Alles bleibt auf dem Bildschirm sichtbar.', 'Im Moment gibt es nichts vorzulesen.', 'Das Ergebnis nach jedem Schuss ansagen', 'Tragen Sie auf dem Schießstand Kopfhörer, um andere nicht zu stören.', 'Die Schritte bei jedem neuen Schuss ansagen', 'erledigt', 'Guten Tag, dies ist die Stimme von Mon Tir Sportif. Sie begleitet mich in meinem Training. Mon Tir Sportif dankt Ihnen für Ihr Vertrauen.', 'de-DE'],
    es: ['La voz', '🔊 Escuchar', '■ Detener la lectura', '🔊 Probar la voz', 'Velocidad de la voz', 'Volumen', 'Para escuchar con comodidad, pruebe con un altavoz Bluetooth. En iPhone, desactive el modo silencio.', 'Este navegador no ofrece voz. Todo sigue visible en la pantalla.', 'Por ahora no hay nada que leer.', 'Decir el resultado después de cada disparo', 'En la línea de tiro, use auriculares para no molestar a los demás.', 'Decir los pasos en cada nuevo disparo', 'hecho', 'Hola, esta es la voz de Mon Tir Sportif, que me guía en mi entrenamiento. Mon Tir Sportif le agradece su confianza.', 'es-ES'],
    it: ['La voce', '🔊 Ascolta', '■ Ferma la lettura', '🔊 Prova la voce', 'Velocità della voce', 'Volume', 'Per un ascolto confortevole, provi con un altoparlante Bluetooth. Su iPhone, disattivi la modalità silenziosa.', 'Questo browser non offre una voce. Tutto resta visibile sullo schermo.', 'Per ora non c’è nulla da leggere.', 'Dire il risultato dopo ogni colpo', 'Sulla linea di tiro, usi gli auricolari per non disturbare gli altri.', 'Dire le tappe a ogni nuovo colpo', 'fatto', 'Buongiorno, questa è la voce di Mon Tir Sportif, che mi guida nel mio allenamento. Mon Tir Sportif la ringrazia per la fiducia.', 'it-IT'],
    pt: ['A voz', '🔊 Ouvir', '■ Parar a leitura', '🔊 Testar a voz', 'Velocidade da voz', 'Volume', 'Para ouvir com conforto, teste com uma coluna Bluetooth. No iPhone, desative o modo silencioso.', 'Este navegador não tem voz. Tudo continua visível no ecrã.', 'De momento não há nada para ler.', 'Dizer o resultado após cada tiro', 'Na linha de tiro, use auscultadores para não incomodar os outros.', 'Dizer as etapas em cada novo tiro', 'feito', 'Olá, esta é a voz de Mon Tir Sportif, que me guia no meu treino. Mon Tir Sportif agradece a sua confiança.', 'pt-PT']
  };
  var t = T[LG] || T.fr; if (!T[LG]) LG = 'fr';
  var R = {}; try { R = JSON.parse(localStorage.getItem('mts-voix') || '{}') || {}; } catch (e) {}
  function regler(k, v) { R[k] = v; try { localStorage.setItem('mts-voix', JSON.stringify(R)); } catch (e) {} }
  var S = window.speechSynthesis, PARLE = !!(S && window.SpeechSynthesisUtterance);
  function el(n, a, x) { var e = document.createElement(n); Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); }); if (x) e.textContent = x; return e; }

  /* ---------- voix ---------- */
  function nb(v, d, a, b) { v = +v; return v >= a && v <= b ? v : d; }
  if (PARLE) { /* la vitesse et le volume valent aussi pour la voix propre de l'outil */
    var parler = S.speak.bind(S);
    try { S.speak = function (u) { try { u.rate = Math.max(0.5, Math.min(2, u.rate * nb(R.vit, 1, 0.7, 1.3))); if (C.vol !== 0) u.volume = u.volume * nb(R.vol, 1, 0.1, 1); } catch (e) {} parler(u); }; } catch (e) {}
    try { S.getVoices(); } catch (e) {}
  }
  function voix() { var L = S.getVoices(), v = L.filter(function (x) { return x.lang.slice(0, 2).toLowerCase() === LG; }); return v.filter(function (x) { return x.lang.replace('_', '-') === t[14]; })[0] || v[0] || null; }
  var tour = 0, actif = null, mt = 0, garde = null;
  function relacher() { if (actif) { actif.textContent = actif.getAttribute('data-lib'); actif.setAttribute('aria-pressed', 'false'); actif = null; } }
  function taire() { tour++; clearTimeout(mt); relacher(); try { S.cancel(); } catch (e) {} }
  function lire(L, pause) {
    if (!PARLE) return; taire(); var n = tour, i = 0;
    L = L.map(propre).filter(Boolean);
    (function suite() {
      if (n !== tour) return; clearTimeout(mt); if (i >= L.length) { relacher(); return; }
      var x = L[i++], fait = false, apres = function () { if (fait || n !== tour) return; fait = true; clearTimeout(mt); if (pause && i < L.length) mt = setTimeout(suite, pause); else suite(); };
      try { var u = garde = new SpeechSynthesisUtterance(x), v = voix(); u.lang = v ? v.lang : t[14]; if (v) u.voice = v; u.onend = u.onerror = apres; S.speak(u); mt = setTimeout(apres, 4000 + x.length * 230); } catch (e) { apres(); }
    })();
  }
  var MOINS = { fr: 'moins ', en: 'minus ', de: 'minus ', es: 'menos ', it: 'meno ', pt: 'menos ' }[LG];
  function propre(x) { return String(x).replace(/−(?=\s?\d)/g, MOINS).replace(/[\u2190-\u2211\u2213-\u2bff\ufe0f]|[\ud83c-\ud83e][\udc00-\udfff]/g, ' ').replace(/ [·|] /g, ', ').replace(/\s+/g, ' ').replace(/\s+([,.])/g, '$1').replace(/^[\s,;:.–—-]+$/, '').trim(); }
  window.addEventListener('pagehide', taire);

  /* ---------- ce qui est écrit à l'écran, en phrases ---------- */
  var MUET = 'button:not([data-lire]),svg,script,style,canvas,iframe,img,noscript,[aria-hidden=true],.mts-vx', BLOC = /^(block|flex|grid|list-item|table|table-row|table-caption|flow-root)/;
  function visible(e) { return e.getClientRects().length > 0; }
  function phrases(zone) {
    var L = [], c = '', pre = '';
    function fin() { var x = propre(c); if (x) { x = pre + x; pre = ''; } if (x) (x.match(/.{1,200}(?:[.!?;](?=\s)|,(?=\s)|$)|.{200}/g) || [x]).forEach(function (y) { L.push(y.trim()); }); c = ''; }
    (function va(e) {
      if (e.nodeType === 3) { c += e.nodeValue; return; }
      if (e.nodeType !== 1 || e.matches(MUET) || !visible(e)) return;
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) {
        if (/^(checkbox|radio)$/.test(e.type)) { if (e.checked && e.type === 'checkbox') pre = t[12] + ' : '; }
        else { var v = valeur(e); if (v) c += ' : ' + v + ' '; } return;
      }
      if (e.tagName === 'TR') {
        fin(); var tb = e.closest('table'), th = tb && tb.tHead && tb.tHead.contains(e) ? null : tb && tb.tHead && tb.tHead.rows.length ? tb.tHead.rows[tb.tHead.rows.length - 1].cells : null;
        if (tb && tb.tHead && tb.tHead.contains(e)) return;
        c = [].map.call(e.cells, function (d, i) { if (!visible(d)) return ''; var k = c; c = ''; var n = L.length; [].forEach.call(d.childNodes, va); fin(); var x = L.splice(n).join(', '); c = k; var h = th && th.length === e.cells.length && i ? propre(th[i].textContent) : ''; return x && !/^[–—-]$/.test(x) ? (h && h !== '#' ? h + ' : ' : '') + x : ''; }).filter(Boolean).join(', ');
        fin(); return;
      }
      /* petit bloc « chiffre + légende » : une seule phrase */
      var pt = e.children.length > 1 && e.children.length < 4 && e.textContent.length < 70 && !e.querySelector('input,select,textarea,button,tr,li,h1,h2,h3,h4') && !/[.!?]\s/.test(e.textContent) && [].every.call(e.children, visible);
      if (pt) { fin(); L.push([].map.call(e.childNodes, function (x) { return propre(x.textContent); }).filter(Boolean).reduce(function (a, x) { return a + (/^[\d.,:/%\s+−-]+$/.test(a) ? ' ' : ', ') + x; })); return; }
      var d = getComputedStyle(e).display, b = BLOC.test(d) || e.tagName === 'BR'; if (b) fin(); else c += ' ';
      [].forEach.call(e.childNodes, va); if (b) fin(); else c += ' ';
    })(zone); fin();
    return L.slice(0, 120);
  }
  function valeur(e) { if (/^(password|hidden|file|range|color)$/.test(e.type)) return ''; if (e.tagName === 'SELECT') return e.value && e.selectedOptions[0] ? e.selectedOptions[0].textContent.trim() : ''; if (e.type === 'date' && /^\d{4}-\d\d-\d\d$/.test(e.value)) return new Date(e.value + 'T12:00:00').toLocaleDateString(t[14], { day: 'numeric', month: 'long', year: 'numeric' }); return e.value.trim(); }
  function champs(zone) {
    return [].map.call(zone.querySelectorAll('input,select,textarea'), function (e) {
      if (!visible(e)) return ''; var l = e.labels && e.labels[0], x = '';
      if (l) { var k = l.cloneNode(true); [].forEach.call(k.querySelectorAll('input,select,textarea,button,svg'), function (y) { y.remove(); }); x = propre(k.textContent).replace(/\s*[:*]$/, ''); } else x = e.getAttribute('aria-label') || '';
      if (/^(checkbox|radio)$/.test(e.type)) { if (!e.checked) return ''; var f = e.closest('fieldset'), g = f && f.querySelector('legend'); return (g ? propre(g.textContent) + ' : ' : '') + x; }
      var v = valeur(e); return v ? (x ? x + ' : ' : '') + v : '';
    }).filter(Boolean);
  }

  /* ---------- boutons « Écouter » ---------- */
  document.head.appendChild(el('style', {}, '.mts-vx-b{font:inherit;font-weight:700;font-size:1rem;color:inherit;background:transparent;border:1px solid currentColor;border-radius:8px;padding:.5rem .9rem;min-height:44px;min-width:44px;cursor:pointer;margin:.6rem 0;display:inline-block;width:auto}.mts-vx-b[hidden]{display:none}.mts-vx-b:focus-visible{outline:3px solid currentColor;outline-offset:2px}html.mts-big .mts-vx-b{min-height:58px}.mts-vx-p{border:1px solid var(--line,#c9ced6);border-radius:12px;padding:1rem;background:var(--card,transparent)}.mts-vx-p label{display:block;font-weight:700;margin:0 0 .8rem}.mts-vx-p input[type=range]{display:block;width:100%;max-width:22rem;min-height:44px;accent-color:var(--mts-lien,currentColor)}.mts-vx-p label.mts-vx-c{display:flex;flex-flow:row nowrap;align-items:center;gap:.6rem;font-weight:400;min-height:44px}.mts-vx-c input{width:1.4rem;height:1.4rem;flex:none;margin:0;accent-color:var(--mts-lien,currentColor)}.mts-vx-p p{font-size:.95rem;margin:.3rem 0}@media print{.mts-vx,.mts-vx-b{display:none!important}}'));
  function bouton(zone, o) {
    var b = el('button', { type: 'button', 'class': 'mts-vx mts-vx-b', 'aria-pressed': 'false', 'data-lib': t[1] }, t[1]);
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation(); if (actif === b) { taire(); return; }
      var L = o.champs ? champs(zone) : phrases(zone); lire(L.length ? L : [t[8]], o.pause); actif = b; b.textContent = t[2]; b.setAttribute('aria-pressed', 'true');
    });
    return b;
  }
  var poses = [];
  function poser() {
    (C.lire || []).forEach(function (o) {
      if (typeof o === 'string') o = { z: o }; var Z = [].slice.call(document.querySelectorAll(o.z)); if (!o.chaque) Z = Z.slice(0, 1);
      Z.forEach(function (z) {
        var p = poses.filter(function (x) { return x.z === z; })[0];
        if (!p || !p.b.isConnected) {
          if (cle === 'sq/reglage-clics' && o.z === '#rc' && document.querySelector('#rcOut')) return;
          if (p) poses.splice(poses.indexOf(p), 1); p = { z: z, b: bouton(z, o), o: o }; poses.push(p);
          if (z.tagName === 'FIELDSET' || z.tagName === 'SECTION' || z.tagName === 'FORM') z.appendChild(p.b);
          else { var tb = z.closest('table'), a = tb || z; if (tb && /auto|scroll/.test(getComputedStyle(tb.parentNode).overflowX)) a = tb.parentNode; a.insertAdjacentElement('afterend', p.b); }
        }
        var h = !visible(z) || (!o.champs && !propre(z.textContent)); if (p.b.hidden !== h) p.b.hidden = h;
      });
    });
  }

  /* ---------- panneau « La voix » ---------- */
  var auto = {};
  function panneau() {
    var s = el('section', { 'class': 'mts-vx', id: 'la-voix' }), p = el('div', { 'class': 'mts-vx-p' }); s.appendChild(el('h2', {}, t[0])); s.appendChild(p);
    if (!PARLE) p.appendChild(el('p', {}, t[7]));
    else {
      var c = { annonce: [t[9], false, t[10]], sequence: [t[11], false, t[10]], 'mlaic-minuterie': ['Voix', true], 'mlaic-commandements': ['Voix', true] }[C.auto];
      if (c) {
        var l = el('label', { 'class': 'mts-vx-c' }), i = el('input', { type: 'checkbox' }), k = 'auto-' + cle; auto = i; i.checked = R[k] === undefined ? c[1] : !!R[k];
        i.addEventListener('change', function () { regler(k, i.checked); if (!i.checked) taire(); }); l.appendChild(i); l.appendChild(el('span', {}, c[0])); p.appendChild(l); if (c[2]) p.appendChild(el('p', {}, c[2]));
      }
      [['vit', t[4], 0.7, 1.3], ['vol', t[5], 0.1, 1]].forEach(function (x) {
        if (x[0] === 'vol' && C.vol === 0) return; var l = el('label', {}, x[1]), i = el('input', { type: 'range', min: x[2], max: x[3], step: 0.1 }); i.value = nb(R[x[0]], 1, x[2], x[3]);
        i.addEventListener('input', function () { regler(x[0], +i.value); }); l.appendChild(i); p.appendChild(l);
      });
      var b = el('button', { type: 'button', 'class': 'mts-vx-b' }, t[3]); b.addEventListener('click', function () { lire([t[13]]); }); p.appendChild(b); /* enceinte Bluetooth : seulement pour les timers et outils qui parlent ; pour la lecture d'une page, juste le conseil iPhone */
      p.appendChild(el('p', {}, (C.auto || C.parle) && cle !== 'qcm/index' ? t[6] : t[6].replace(/^.*?\.\s*/, '')));
    }
    var av = [].filter.call(main.children, function (x) { return x.matches('.nextnav,.haut-page,.print-src,.haut'); })[0]; main.insertBefore(s, av || null);
  }

  /* ---------- voix automatique ---------- */
  function suivre(e, f) { if (e) new MutationObserver(f).observe(e, { childList: true, characterData: true, subtree: true }); }
  function q(s) { return document.querySelector(s); }
  function brancher() {
    if (C.auto === 'annonce') {
      var K = q('#anKpi'); if (!K) return false; var n = function () { var b = K.querySelector('b'); return b ? parseInt(b.textContent, 10) || 0 : 0; }, a = n();
      suivre(K, function () { var m = n(); if (m > a && auto.checked) lire(phrases(q('#anLast'))); a = m; });
    } else if (C.auto === 'sequence') {
      var N = q('#sq-shotn'); if (!N) return false; var d = N.textContent, vu = !q('#sq-run').hidden;
      var f = function () { var r = !q('#sq-run').hidden, x = N.textContent; if (auto.checked && r && (x !== d || !vu)) { var L = phrases(q('#sq-rate')); lire([x].concat(L), 1500); } d = x; vu = r; };
      suivre(N, f); new MutationObserver(f).observe(q('#sq-run'), { attributes: true, attributeFilter: ['hidden'] });
    } else if (C.auto === 'mlaic-minuterie') {
      var ph = q('#mn-ph'), tp = q('#mn-t'), inf = q('#mn-i'), p0 = ph.textContent, i0 = inf.textContent, s0 = 1e9;
      var sec = function () { return tp.textContent.split(':').reduce(function (x, y) { return x * 60 + +y; }, 0); };
      new MutationObserver(function () {
        var p = ph.textContent, i = inf.textContent, s = sec(), run = q('#mn-go').disabled, ch = p !== p0, L = [];
        if (ch && p === 'Préparation') L.push('Préparation, 5 minutes.');
        else if (ch && p !== 'Prêt') L.push(p + '.');
        else if (!ch && p === 'Commencez le tir' && i !== i0 && /^Coup /.test(i)) L.push(i + '.');
        else if (!ch && run && s < s0) { if (s0 > 300 && s <= 300 && p !== 'Préparation') L.push('Il reste 5 minutes.'); else if (s0 > 60 && s <= 60) L.push('Il reste une minute.'); }
        if (ch && p === 'Prêt') taire(); p0 = p; i0 = i; s0 = s;
        if (L.length && auto.checked) setTimeout(function () { if (auto.checked) lire(L); }, ch && q('#mn-son').checked && p !== 'Préparation' ? (p === 'Cessez le tir temporairement' ? 1800 : p === 'Cessez le tir' ? 1500 : 800) : 0);
      }).observe(q('#mn-disp'), { childList: true, characterData: true, subtree: true });
    } else if (C.auto === 'mlaic-commandements') {
      var tc = 0; main.addEventListener('click', function (e) { var b = e.target.closest('button.cd'); if (!b || !auto.checked) return; clearTimeout(tc); taire(); tc = setTimeout(function () { lire([b.querySelector('b').textContent.replace(/[«»]/g, '')]); }, { deux: 900, serie: 1900, long: 1600 }[b.getAttribute('data-s')] || 900); });
    }
    return true;
  }

  function demarrer() {
    panneau(); if (!PARLE) return; poser();
    if (C.lire) { var m = 0; new MutationObserver(function () { if (!m) m = setTimeout(function () { m = 0; poser(); }, 250); }).observe(main, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'class', 'style', 'open'] }); }
    if (C.auto && !brancher()) { var k = 0, r = setInterval(function () { if (brancher() || ++k > 40) clearInterval(r); }, 250); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
