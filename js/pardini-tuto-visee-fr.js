/* Page Pardini : « Régler ses visées en 7 étapes », le tutoriel en animation parlée.
   Version française en cours de mise au point, chargée par marque-pardini.html ; les autres langues gardent js/pardini-tuto-visee.js jusqu'à leur traduction.
   Conteneur : <div id="pardini-tuto-anim"></div>. Une scène = une étape ; une phrase = un moment du dessin, dit et écrit en même temps.
   Voix : synthèse vocale de l'appareil ; test, vitesse et volume dans « La voix » (js/voix-commune.js). Rien ne part sans un appui sur « Démarrer ».
   Exemple : K12, 9 mm trop haut et 5,4 mm trop à droite, 1 clic = 1,8 mm. */
(function () {
  'use strict';
  var box = document.getElementById('pardini-tuto-anim'); if (!box) return;
  var LG = 'fr';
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
        ['Contrôlez, puis notez', ['Tirez cinq nouveaux coups, arme posée.', 'S’il reste moins d’un clic d’écart, c’est réglé. Sinon, mesurez à nouveau.', 'Terminez bras tendu, dans votre position de match. L’impact peut changer un peu : c’est ce réglage-là qui compte.', 'Notez dans votre carnet la date, le stand, la munition et les clics donnés.']]] }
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
