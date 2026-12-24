/* Tutoriel animé et parlé : lecteur commun (scènes, voix, boutons). Une scène = une étape ; une phrase = un moment du dessin, dit et écrit en même temps.
   MTS_TUTO(conteneur, { titre, note, scenes: [[titre, [phrases]]…], dessins: [f(u)…] }) ; u = numéro de la phrase + avancement (0 à 1).
   Voix : synthèse vocale de l'appareil ; test, vitesse et volume dans « La voix » (js/voix-commune.js). Rien ne part sans un appui sur « Démarrer ».
   Textes des boutons en 6 langues (TX). Utilisé par js/pardini-tuto-detente.js.
   MTS_PLEIN(conteneur, bouton) : le bouton « Plein écran », aussi utilisé par js/pardini-tuto-visee.js.
   MTS_BARRE(élément, nombre d'étapes) : la barre de progression, demandée par la charte pour toute animation guidée. */
(function () {
  'use strict';
  if (window.MTS_TUTO) return;
  var TX = { fr: { loc: 'fr-FR', go: 'Démarrer', pa: 'Pause', re: 'Reprendre', en: 'Recommencer', pv: 'Étape précédente', nx: 'Étape suivante', von: 'Voix', vof: 'Voix coupée', et: 'Étape', av: 'Avancement de l’animation', sec: 'Sécurité', pl: 'Plein écran', rd: 'Réduire', no: 'Ce navigateur ne propose pas de voix : suivez le texte sous le dessin.' },
    en: { loc: 'en-GB', go: 'Start', pa: 'Pause', re: 'Resume', en: 'Start again', pv: 'Previous step', nx: 'Next step', von: 'Voice', vof: 'Voice off', et: 'Step', av: 'Animation progress', sec: 'Safety', pl: 'Full screen', rd: 'Exit', no: 'This browser has no voice: follow the text below the drawing.' },
    de: { loc: 'de-DE', go: 'Starten', pa: 'Pause', re: 'Fortsetzen', en: 'Noch einmal', pv: 'Vorheriger Schritt', nx: 'Nächster Schritt', von: 'Stimme', vof: 'Stimme aus', et: 'Schritt', av: 'Fortschritt der Animation', sec: 'Sicherheit', pl: 'Vollbild', rd: 'Verkleinern', no: 'Dieser Browser bietet keine Stimme: Folge dem Text unter der Zeichnung.' },
    es: { loc: 'es-ES', go: 'Empezar', pa: 'Pausa', re: 'Continuar', en: 'Volver a empezar', pv: 'Paso anterior', nx: 'Paso siguiente', von: 'Voz', vof: 'Voz apagada', et: 'Paso', av: 'Avance de la animación', sec: 'Seguridad', pl: 'Pantalla completa', rd: 'Reducir', no: 'Este navegador no ofrece voz: sigue el texto bajo el dibujo.' },
    it: { loc: 'it-IT', go: 'Avvia', pa: 'Pausa', re: 'Riprendi', en: 'Ricomincia', pv: 'Passo precedente', nx: 'Passo successivo', von: 'Voce', vof: 'Voce disattivata', et: 'Passo', av: 'Avanzamento dell’animazione', sec: 'Sicurezza', pl: 'Schermo intero', rd: 'Riduci', no: 'Questo browser non offre una voce: segui il testo sotto il disegno.' },
    pt: { loc: 'pt-PT', go: 'Começar', pa: 'Pausa', re: 'Continuar', en: 'Recomeçar', pv: 'Passo anterior', nx: 'Passo seguinte', von: 'Voz', vof: 'Voz desligada', et: 'Passo', av: 'Progresso da animação', sec: 'Segurança', pl: 'Ecrã inteiro', rd: 'Reduzir', no: 'Este navegador não tem voz: segue o texto por baixo do desenho.' }
  };
  var LG = (document.documentElement.lang || 'fr').slice(0, 2), t = TX[LG] || TX.fr; if (!TX[LG]) LG = 'fr';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var S = window.speechSynthesis, PARLE = !!(S && window.SpeechSynthesisUtterance);
  function reg(k) { try { var v = +(JSON.parse(localStorage.getItem('mts-voix') || '{}') || {})[k]; return v > 0 ? v : 1; } catch (e) { return 1; } }
  function voix() { var L = S.getVoices().filter(function (v) { return v.lang.slice(0, 2).toLowerCase() === LG; }); return L.filter(function (v) { return v.lang.replace('_', '-') === t.loc; })[0] || L[0] || null; }
  /* une autre lecture de la page est en cours : on l'arrête */
  function autres() { [].forEach.call(document.querySelectorAll('.mts-vx-b[aria-pressed="true"]'), function (b) { b.click(); }); if (document.querySelector('.lis-btn[aria-pressed="true"]')) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); }
  /* typographie française à l'écran : espaces insécables (la voix garde le texte simple) */
  function esp(x) { return LG !== 'fr' ? x : x.replace(/ ([;:!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=(?:millimètres?|mètres?|grammes|clics?|mm|m|g)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/(vis|étape) (?=\d)/gi, '$1\u00a0'); }
  var css = false;
  function style() {
    if (css) return; css = true; var st = document.createElement('style');
    st.textContent = '.tua{border:1px solid var(--line,#d5dbe3);border-radius:14px;background:var(--card,#fff);padding:1rem;margin:1rem 0;max-width:640px;scroll-margin-top:130px}.tua h4{margin:0 0 .6rem}.tua svg.tua-d{display:block;width:100%;max-width:460px;height:auto;margin:auto;font-family:inherit}.tua-h{font-weight:700;margin:.2rem 0 .5rem}.tua-x{min-height:8.6em;margin:.6rem 0;font-size:1.05rem}.tua-b{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0}.tua-b button{font:inherit;font-weight:700;color:inherit;background:transparent;border:1px solid currentColor;border-radius:10px;min-height:44px;min-width:44px;padding:.4rem .8rem;cursor:pointer}.tua-b button.tua-go{background:#0e756e;border-color:#0e756e;color:#fff;flex:1 1 9rem}.tua-e{display:grid;grid-template-columns:repeat(4,minmax(44px,1fr));gap:.4rem}.tua-e .tua-g{grid-column:1/-1}.tua-e button{min-width:0;padding:.2rem}.tua-e button[aria-current]{background:#0e756e;border-color:#0e756e;color:#fff}.tua button:focus-visible{outline:3px solid currentColor;outline-offset:2px}.tua .note{margin:.6rem 0 0}@media(min-width:480px){.tua-e{grid-template-columns:repeat(var(--n,8),minmax(44px,1fr))}}@media(min-width:560px){.tua-x{min-height:5.4em}}@media print{.tua{display:none}}';
    document.head.appendChild(st);
  }
  /* ---------- plein écran : celui du navigateur s'il existe, sinon (iPhone) le tutoriel recouvre toute la page ---------- */
  var cssP = false;
  window.MTS_PLEIN = function (box, btn) {
    if (!cssP) {
      cssP = true; var st = document.createElement('style');
      st.textContent = 'html.mts-pl,html.mts-pl body{overflow:hidden}.mts-plein{position:fixed!important;inset:0;z-index:2147483000;width:100%!important;height:100%!important;height:100dvh!important;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;box-sizing:border-box;display:flex;flex-direction:column;overflow:auto;background:var(--card,#fff);padding:max(.8rem,env(safe-area-inset-top)) max(1rem,env(safe-area-inset-right)) max(.8rem,env(safe-area-inset-bottom)) max(1rem,env(safe-area-inset-left))!important}' +
        '.mts-plein>h4,.mts-plein>.note{display:none}.mts-plein>p{flex:none;width:100%;max-width:60rem;margin:.3rem auto;font-size:clamp(1.15rem,3.4vmin,2.4rem);line-height:1.4}.mts-plein>p:nth-of-type(1){font-size:clamp(1.25rem,3.8vmin,2.6rem)}.mts-plein>svg{flex:1 1 0;min-height:160px;width:100%!important;max-width:none!important;height:auto}.mts-plein>div{flex:none;width:100%;max-width:60rem;margin:.3rem auto}' +
        '@media (orientation:landscape) and (max-height:560px){.mts-plein{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);grid-template-rows:auto 1fr auto auto;column-gap:1rem}.mts-plein>*{grid-column:2}.mts-plein>svg{grid-column:1;grid-row:1/5;height:100%;min-height:0}.mts-plein>p{min-height:0;font-size:1.05rem}.mts-plein>p:nth-of-type(1){font-size:1.1rem}}';
      document.head.appendChild(st);
    }
    var on = false, veille = null, R = box.requestFullscreen || box.webkitRequestFullscreen;
    function natif() { return document.fullscreenElement || document.webkitFullscreenElement; }
    function eveil() { try { if (on && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (w) { if (on) veille = w; else w.release(); }, function () {}); } catch (e) {} }
    function etat(v) {
      on = v; box.classList.toggle('mts-plein', v); document.documentElement.classList.toggle('mts-pl', v);
      btn.textContent = v ? '✕ ' + t.rd : '⛶ ' + t.pl; btn.setAttribute('aria-pressed', v);
      if (v) eveil(); else { if (veille) { try { veille.release(); } catch (e) {} veille = null; } box.scrollIntoView({ block: 'nearest' }); }
    }
    function sortir() { if (natif() === box) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} } if (on) etat(false); btn.focus({ preventScroll: true }); }
    btn.textContent = '⛶ ' + t.pl; btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', function () { if (on) { sortir(); return; } etat(true); if (R) try { var p = R.call(box); if (p && p.catch) p.catch(function () {}); } catch (e) {} });
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (n) { document.addEventListener(n, function () { if (on && !natif()) etat(false); }); });
    document.addEventListener('keydown', function (e) { if (on && e.key === 'Escape') sortir(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) eveil(); });
  };

  /* ---------- barre de progression des animations (charte ergonomique du guide) : n étapes ; renvoie regler(étape, avancement de 0 à 1) ---------- */
  function barre(el, n, nom, dire) {
    if (!document.getElementById('mts-pg-css')) { var st = document.createElement('style'); st.id = 'mts-pg-css'; st.textContent = '.mts-pg{position:relative;box-sizing:border-box;width:100%;height:12px;border:1px solid #7b8794;border-radius:99px;overflow:hidden;background:rgba(123,135,148,.18)}.mts-pg i{display:block;height:100%;width:0;background:var(--acc,#12938a)}.mts-pg::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(100% - 1px),#7b8794 0) 0 0/calc(100%/var(--n)) 100%}@media print{.mts-pg{display:none}}'; document.head.appendChild(st); }
    el.classList.add('mts-pg'); el.setAttribute('role', 'progressbar'); el.setAttribute('aria-label', nom); el.setAttribute('aria-valuemin', 0); el.innerHTML = '<i></i>'; var vu = -1;
    function regler(k, f) { el.firstChild.style.width = (100 * Math.min(1, (k + f) / n)).toFixed(2) + '%'; if (k !== vu) { vu = k; el.setAttribute('aria-valuenow', k + 1); el.setAttribute('aria-valuetext', dire(k + 1, n)); } }
    regler.etapes = function (m) { n = m; vu = -1; el.style.setProperty('--n', n); el.setAttribute('aria-valuemax', n); }; regler.etapes(n); return regler;
  }
  function dire(k, n) { return t.et + ' ' + k + ' / ' + n; }
  /* part de chaque phrase dans son étape, selon sa longueur ; L : phrases, ph : numéro, a : avancement (0 à 1) */
  function part(L, ph, a) { var tot = 0, av = 0; L.forEach(function (x, i) { var d = Math.max(36, x.length); tot += d; if (i < ph) av += d; else if (i === ph) av += d * a; }); return av / tot; }
  window.MTS_BARRE = function (el, n) { var r = barre(el, n, t.av, dire); return function (k, L, ph, a) { r(k, part(L, ph, a)); }; };

  window.MTS_TUTO = function (box, o) {
    style(); var N = o.scenes.length, voixOn = PARLE, sc = 0, ph = 0, joue = false, fini = false, commence = false, tour = 0, tm = 0, garde = null;
    box.className = 'tua';
    box.innerHTML = '<h4>' + o.titre + '</h4><p class="tua-h"></p><svg class="tua-d" viewBox="0 0 340 230" role="img"></svg><p class="tua-x"></p><div class="tua-b"><button type="button" class="tua-go"></button><button type="button" class="tua-p" aria-label="' + t.pv + '" title="' + t.pv + '">⏮</button><button type="button" class="tua-n" aria-label="' + t.nx + '" title="' + t.nx + '">⏭</button><button type="button" class="tua-v"></button><button type="button" class="tua-f"></button></div>' +
      '<div class="tua-b tua-e" style="--n:' + N + '"><div class="tua-g"></div>' + o.scenes.map(function (s, i) { return '<button type="button" aria-label="' + (i ? t.et + ' ' + i : t.sec) + (LG === 'fr' ? ' : ' : ': ') + s[0] + '">' + (i || '!') + '</button>'; }).join('') + '</div><p class="note">' + (PARLE ? o.note : t.no) + '</p>';
    function q(c) { return box.querySelector('.tua-' + c); }
    var H = q('h'), D = q('d'), X = q('x'), GO = q('go'), P = q('p'), NX = q('n'), VX = q('v'), E = [].slice.call(q('e').querySelectorAll('button')), G = window.MTS_BARRE(q('g'), N);
    function duree(x) { return Math.max(2600, x.length * 72 / (voixOn ? reg('vit') : 1)); }
    function dessin(u) { D.innerHTML = o.dessins[sc](u); }
    function avance(a) { G(sc, o.scenes[sc][1], ph, a); }
    function boutons() {
      GO.textContent = joue ? '⏸ ' + t.pa : fini ? '↺ ' + t.en : '▶ ' + (commence ? t.re : t.go);
      VX.textContent = voixOn ? '🔊 ' + t.von : '🔇 ' + t.vof; VX.disabled = !PARLE; X.setAttribute('aria-live', voixOn ? 'off' : 'polite');
      E.forEach(function (b, i) { if (i === sc) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      P.disabled = !sc; NX.disabled = sc === N - 1;
    }
    function texte() { var x = o.scenes[sc]; H.textContent = (sc ? sc + '. ' : '') + x[0]; X.textContent = esp(x[1][ph]); D.setAttribute('aria-label', x[0]); }
    function couper() { tour++; clearTimeout(tm); if (PARLE) try { S.cancel(); } catch (e) {} }
    function pause() { if (!joue) return; joue = false; couper(); boutons(); }
    function phrase() {
      couper(); var me = tour, L = o.scenes[sc][1], x = L[ph], d = duree(x), t0 = null, passe = false; texte(); boutons();
      (function pas(n) { if (me !== tour) return; if (still) { dessin(ph + 1 - 1e-6); avance(1); return; } if (t0 === null) t0 = n; var a = Math.min(1 - 1e-6, (n - t0) / d); dessin(ph + a); avance(a); if (a < 1 - 1e-6) requestAnimationFrame(pas); })(performance.now());
      function suite() {
        if (passe || me !== tour) return; passe = true; clearTimeout(tm);
        tm = setTimeout(function () { if (me !== tour) return; if (ph < L.length - 1) ph++; else if (sc < N - 1) { sc++; ph = 0; } else { joue = false; fini = true; tour++; boutons(); avance(1); return; } phrase(); }, ph === L.length - 1 ? 900 : 350);
      }
      function muet() { clearTimeout(tm); tm = setTimeout(suite, d); }
      if (!voixOn) { muet(); return; }
      try {
        var u = garde = new SpeechSynthesisUtterance(x), v = voix(); u.lang = v ? v.lang : t.loc; if (v) u.voice = v; u.onend = suite;
        u.onerror = function (e) { if (me !== tour) return; if (/interrupted|canceled/.test(e.error)) pause(); else muet(); };
        S.speak(u); tm = setTimeout(suite, 5000 + x.length * 230);
      } catch (e) { muet(); }
    }
    function aller(i) { sc = Math.max(0, Math.min(N - 1, i)); ph = 0; fini = false; if (joue) phrase(); else { clearTimeout(tm); tour++; texte(); boutons(); dessin(o.scenes[sc][1].length - 1e-6); avance(0); } }
    GO.onclick = function () { if (joue) { pause(); return; } if (fini) { sc = 0; ph = 0; } autres(); document.dispatchEvent(new CustomEvent('mts-tuto', { detail: box })); joue = true; commence = true; fini = false; phrase(); };
    P.onclick = function () { aller(sc - 1); }; NX.onclick = function () { aller(sc + 1); };
    VX.onclick = function () { voixOn = !voixOn; if (joue) phrase(); else boutons(); };
    E.forEach(function (b, i) { b.onclick = function () { aller(i); }; });
    document.addEventListener('mts-tuto', function (e) { if (e.detail !== box) pause(); }); /* un seul tutoriel parle à la fois */
    document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); }); window.addEventListener('pagehide', pause);
    window.MTS_PLEIN(box, q('f')); aller(0); if (box.id && location.hash === '#' + box.id) box.scrollIntoView();
  };
})();
