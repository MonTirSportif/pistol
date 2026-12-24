/* Pages Steyr, Morini, Walther, Hämmerli et Feinwerkbau : les tutoriels animés et parlés « régler ses visées » et « régler sa détente » (textes français ici, traductions dans js/marques-tuto-i18n.js).
   Conteneurs : <div id="tuto-visee-anim" data-marque="steyr"></div> et <div id="tuto-detente-anim" data-marque="morini"></div>. À charger après js/tuto-anime.js.
   Mêmes dessins que les tutoriels Pardini ; ce qui change d'une marque à l'autre (vis, repères, valeur des clics, phrases) est dans MARQUES, en bas du fichier.
   Courses et poids de la détente : valeurs d'illustration. */
(function () {
  'use strict';
  if (!window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#12938a)', R = '#e5473d', V = '#1f8a4c', NO = '#23272d', F = ['#0e756e', '#a85f00', '#5b6673'];
  var LG = (document.documentElement.lang || 'fr').slice(0, 2), TR = (window.MTS_MARQUES_TX || {})[LG];
  var t = TR ? TR.t : { vis: 'Vis', cl: 'clic', cs: 'clics', zo: 'zone', pd: 'Point dur', q: '¼ de tour', sec: 'à sec', led: ['1 éclair', '3 éclairs'], titre: 'Le tutoriel animé, avec la voix', nv: 'Dessins de principe, mouvements exagérés. ', nd: 'Dessins de principe : courses et poids sont des valeurs d’illustration. ', bas: 'La voix se règle dans «\u00a0La voix\u00a0», en bas de page.' };
  function nb(x) { return LG === 'en' ? String(x) : String(x).replace('.', ','); }

  /* ========== les visées : 8 scènes ; b : la marque ========== */
  function visees(b) {
  var e = b.ex;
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
  return [
    function (u) { /* sécurité */
      var c = doux((u - 1) * 2), s = '';
      s += '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M92 124q2 22 22 20q10 -4 8 -20" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M214 104V92H222V104Z" fill="' + C + '"/><path d="M42 104V90H52V104Z" fill="' + C + '"/>';
      s += '<path d="M58 104H112V97H58Z" fill="' + A + '" stroke="' + C + '" stroke-width="2" transform="rotate(' + (-b.lev * c) + ' 58 104)"/>';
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
      s += vis(276, 98, g * 14, u >= 5 && b.cran[0] ? b.cran[0] : t.vis);
      return s + (u >= 5 && b.cran[1] ? op((u - 5.4) * 4, T(276, 162, b.cran[1], MID + GR)) : '');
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
      var s = cible() + grp(e.x, e.y, u * 5.6), x = X0 + e.x * K, y = Y0 - e.y * K, a = doux((u - 1) * 2);
      s += op((u - 1) * 3, '<circle cx="' + x + '" cy="' + y + '" r="' + (40 - 17 * a) + '" fill="none" stroke="#ffd60a" stroke-width="3"/>') + op((u - 1.5) * 3, croix(x, y, '#ffd60a'));
      function mini(cy, L, o) { return '<circle cx="256" cy="' + cy + '" r="42" fill="#f5f1e4" stroke="#8b8b8b"/><circle cx="256" cy="' + cy + '" r="29" fill="' + NO + '"/><circle cx="256" cy="' + cy + '" r="12" fill="none" stroke="#aab0b8"/>' + L.map(function (p, i) { return '<circle cx="' + (256 + p[0]) + '" cy="' + (cy + p[1]) + '" r="4.5" fill="' + R + '" stroke="#fff" ' + (o === i ? 'opacity="' + (1 - .7 * doux((u - 3.4) * 2)) + '"' : '') + '/>'; }).join(''); }
      s += op((u - 2) * 4, mini(58, [[-22, -20], [25, -8], [-3, 27], [-27, 10], [16, 18]]) + non(320, 58, (u - 2.4) * 4));
      return s + op((u - 3) * 4, mini(166, [[-4, -3], [5, 1], [-2, 5], [3, -5], [27, 25]], 4));
    },
    function (u) { /* mesure et calcul */
      var x = X0 + e.x * K, y = Y0 - e.y * K, h = doux(u * 1.7 - .5), l = doux((u - 2) * 2), s = cible() + grp(e.x, e.y) + croix(x, y, '#ffd60a') + croix(X0, Y0, '#fff');
      s += op(u * 3 - .8, '<path d="M' + x + ' ' + y + 'H' + (X0 - 34) + 'M' + X0 + ' ' + Y0 + 'H' + (X0 - 34) + '" stroke="#fff" stroke-dasharray="3 3"/>' + fl(X0 - 28, Y0, X0 - 28, Y0 - e.y * K * h, '#ffd60a'));
      s += op((u - 2) * 4, '<path d="M' + x + ' ' + y + 'V' + (Y0 + 34) + 'M' + X0 + ' ' + Y0 + 'V' + (Y0 + 34) + '" stroke="#fff" stroke-dasharray="3 3"/>' + (l > .15 ? '<path d="M' + X0 + ' ' + (Y0 + 28) + 'H' + (X0 + e.x * K * l) + '" stroke="#ffd60a" stroke-width="5"/>' : ''));
      if (u < 3) {
        s += op((u - .4) * 4, T(216, 42, '↑ ' + nb(e.y) + ' mm', GR)) + op((u - .7) * 4, T(216, 62, '≈ ' + nb(e.zy) + ' ' + t.zo)) + op((u - 1.2) * 4, T(216, 82, nb(e.y) + ' ÷ ' + nb(e.cy))) + op((u - 1.6) * 4, T(216, 102, '= ' + e.ny + ' ' + t.cs, GR + 'style="fill:' + A + '"'));
        s += op((u - 2.1) * 4, T(216, 142, '→ ' + nb(e.x) + ' mm', GR)) + op((u - 2.3) * 4, T(216, 162, '≈ ' + nb(e.zx) + ' ' + t.zo)) + op((u - 2.5) * 4, T(216, 182, nb(e.x) + ' ÷ ' + nb(e.cx))) + op((u - 2.65) * 4, T(216, 202, '= ' + e.nx + ' ' + t.cs, GR + 'style="fill:' + A + '"'));
      } else s += T(214, 30, '1 ' + t.zo + ' =', GR) + b.zone.map(function (q, i) { return op((u - 3 - i * .2) * 5, T(214, 64 + i * 56, q[0]) + T(214, 85 + i * 56, q[1], GR + 'style="fill:' + A + '"')); }).join('');
      return s;
    },
    function (u) { /* les vis */
      var a = doux((u - .45) * 2.2), c = doux((u - 1.45) * 2.2), n = Math.round(e.ny * a), m = Math.round(e.nx * c), s = cible(), L = b.lettres;
      s += '<g opacity=".25">' + grp(e.x, e.y) + '</g>' + grp(e.x - e.cx * m, e.y - e.cy * n) + croix(X0, Y0, '#ffd60a');
      function bouton(y, nom, rot, d, on, l, k) { return (l ? '<circle cx="272" cy="' + y + '" r="24" fill="' + A + '" fill-opacity=".2" stroke="' + C + '" stroke-width="2"/>' + T(272, y + 9, l, MID + GR + 'style="font-size:26px;fill:' + R + '"') + T(272, y + 43, nom, MID + GR) : vis(272, y, rot, nom) + sens(272, y, d, on)) + T(272, y + 62, k, MID + GR); }
      s += bouton(48, b.vis[0], 36 * n, 1, u < 1 ? u * 4 : 0, L && L[0], n + ' / ' + e.ny) + bouton(156, b.vis[1], (b.hx ? 36 : -36) * m, b.hx ? 1 : -1, u >= 1 && u < 2 ? (u - 1) * 4 : 0, L && L[1], m + ' / ' + e.nx);
      return s;
    },
    function (u) { /* contrôle */
      return cible() + grp(.3, -.2, u * 5.6) + op((u - 1) * 3, '<circle cx="' + (X0 + 1) + '" cy="' + Y0 + '" r="23" fill="none" stroke="#ffd60a" stroke-width="3"/>') + (u < 3 ? op((u - 2) * 4, '<circle cx="262" cy="46" r="11" fill="' + C + '"/>' + P('M262 58V104M262 104L244 146M262 104L280 146M262 66H316M262 66L248 98', 'style="stroke-width:5px"') + P('M314 66V56H332')) : carnet(234, 26, (u - 3) * 4.8)) + ok(280, 180, (u - 1.4) * 4);
    }
  ];
  }

  /* ========== la détente : une petite fonction par phrase ; a : avancement de 0 à 1 ========== */
  function detente(b) {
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
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M92 124q2 22 22 20q10 -4 8 -20" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M101 124q6 8 1 15" fill="none" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>' +
      '<path d="M58 104H112V97H58Z" fill="' + A + '" stroke="' + C + '" stroke-width="2" transform="rotate(' + (-b.lev * c) + ' 58 104)"/>';
  }
  /* la pesée : canon à la verticale, le poids pend à la queue de détente ; m : hauteur soulevée */
  function pesee(x, m, g) {
    var y = -26 * m;
    return '<g transform="translate(' + x + ' ' + (188 + y) + ') rotate(-90) scale(.72) translate(-40 -110)">' + pistolet(0) + '</g>' +
      '<path d="M' + (x + 19) + ' ' + (143 + y) + 'V' + (174 + y) + '" stroke="' + C + '" stroke-width="2.5"/><path d="M' + (x + 1) + ' ' + (174 + y) + 'h36l5 28h-46Z" fill="' + R + '" stroke="' + C + '" stroke-width="2"/>' + T(x + 19, 194 + y, g, MID + GR + 'style="fill:#fff"') + '<path d="M' + (x - 26) + ' 206H' + (x + 78) + '" stroke="' + C + '" stroke-width="5"/>';
  }

  /* ---------- la détente : trois moments, une courbe ---------- */
  var B = { l1: 84, l2: 38, l3: 62, w: b.w, p: b.p };
  function plus(d) { var r = {}; for (var k in B) r[k] = B[k] + (d[k] || 0); return r; }
  function Y(g) { return 212 - g * .2; }
  function geo(e) { var a = 34 + e.l1, b = a + e.l2; return { a: a, b: b, c: b + e.l3, t: e.w + e.p }; }
  function trace(e) { var k = geo(e); return 'M34 212L44 ' + Y(e.w * .93) + 'L' + k.a + ' ' + Y(e.w) + 'L' + k.b + ' ' + Y(k.t); }
  /* e : réglage ; m : moment mis en avant (0, 1, 2 ou -1) ; f : position du doigt (0 à 1) ; x : options */
  function courbe(e, m, f, x) {
    x = x || {}; var k = geo(e), p = 34 + (k.c - 34) * f, s = '', bas = k.t < 500;
    if (x.bute) p = Math.min(p, k.b - 5);
    s += '<rect x="' + (p - 66) + '" y="16" width="62" height="24" rx="12" fill="#f0c9a8" stroke="' + C + '" stroke-width="1.5"/><path d="M' + p + ' 0q-7 28 2 54h9q-9 -26 0 -54Z" fill="' + A + '" stroke="' + C + '" stroke-width="1.5"/>';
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
  var VX = 286;
  function va(a) { return doux(a * 1.6 - .25); }
  function L2(n) { return Array.isArray(n) ? n : [n, '']; }
  function v2(y, rot, s, n) { n = L2(n); return vis(VX, y, rot, s, n[0], n[1]); }
  return {
    canon: function (a) { return pistolet(0) + '<path d="M304 62V158" stroke="' + C + '" stroke-width="5"/>' + op(a * 3, '<path d="M234 110H' + (234 + 48 * doux(a * 1.6)) + '" stroke="' + R + '" stroke-width="3"/><path d="M292 110l-11 -6v12z" fill="' + R + '"/>'); },
    vide: function (a) { return pistolet(doux(a * 2)) + '<path d="M304 62V158" stroke="' + C + '" stroke-width="5"/>' + op((a - .3) * 4, '<g transform="translate(180 62)"><path d="M-9 8V-2q0 -8 9 -8t9 8V8q-9 -6 -18 0Z" fill="none" stroke="' + C + '" stroke-width="2"/></g><path d="M162 80L198 44" stroke="' + R + '" stroke-width="4"/>') + ok(170, 200, (a - .6) * 5); },
    quart: function (a) { return vis(120, 104, 90 * doux(a * 1.6), 1, t.q) + ok(232, 104, (a - .5) * 4); },
    sec: function (a) { if (b.point) return pistolet(1 - doux(a * 2)) + T(52, 66, b.sec[0], GR) + op((a - .35) * 4, '<circle cx="272" cy="84" r="15" fill="#3b4350" stroke="' + C + '" stroke-width="2"/><circle cx="272" cy="84" r="7" fill="#fff"/>' + T(272, 124, b.sec[1], MID + GR) + T(272, 144, b.sec[2], MID + GR)) + ok(170, 200, (a - .7) * 5); return pistolet(.5 * doux(a * 2)) + T(52, 66, b.sec[0], GR) + op((a - .35) * 4, (b.signe === undefined ? '<circle cx="272" cy="96" r="13" fill="' + V + '" stroke="' + C + '" stroke-width="2"/><path d="M272 72V62M296 96h10M248 96h-10M289 79l7 -7M255 79l-7 -7" stroke="' + V + '" stroke-width="3" stroke-linecap="round"/>' : b.signe) + T(272, 134, b.sec[1], MID + GR) + T(272, 154, b.sec[2] || '', MID + GR)) + ok(170, 200, (a - .7) * 5); },
    pese: function (a) { return pesee(110, doux(a * 2 - .4), '500') + ok(230, 110, (a - .75) * 5); },
    note: function (a) { return pesee(82, 1, '500') + carnet(228, 50, a * 4.4); },
    queue: function (a) { return doigt(170 + 26 * Math.sin(lim(a * 1.2) * Math.PI * 2), 0, 0, 0) + T(286, 40, b.rg, MID + GR); },
    pulpe: function (a) { return doigt(170, 0, (a - .1) * 4, 0) + T(286, 40, b.rg, MID + GR); },
    axe: function (a) { return doigt(170, va(a), 1, a * 4) + T(286, 40, b.rg, MID + GR) + ok(286, 190, (a - .7) * 5); },
    tsJeu: function (a) { a = doux(a * 1.6 - .3); return courbe(plus({ l3: 22 * a }), 2, 0, { ref: 1 }) + v2(104, -90 * a, -1, b.ts); },
    cp: function (a) { return courbe(plus({}), 0, .42 * va(a), {}) + v2(104, 0, 0, b.cp); },
    cpCourt: function (a) { var k = b.cpS || 1; a = doux(a * 1.8 - .2); return courbe(plus({ l1: -40 * a }), 0, 0, { ref: 1 }) + v2(104, 90 * a * k, k, b.cp); },
    cpPese: function (a) { return courbe(plus({ l1: -40 }), 0, 0, { ref: 1, poids: 1 }) + op(a * 3, T(VX, 130, '⚖', MID + 'style="font-size:40px"')); },
    pt: function (a) { return courbe(plus({}), 0, .42 * va(a), {}) + v2(96, 0, 0, b.pt); },
    ptPlus: function (a) { a = doux(a * 2.2); return courbe(plus({ w: 80 * a }), 0, 0, { ref: 1, poids: 1 }) + v2(96, 90 * a, 1, b.pt); },
    ptMoins: function (a) { var k = doux(a * 2.2); return courbe(plus({ w: -60 * k }), 0, 0, { ref: 1, poids: 1 }) + v2(96, -90 * k, -1, b.pt) + non(VX, 200, (a - .6) * 5); },
    ptPese: function (a) { return courbe(plus({ w: -60 }), 0, 0, { ref: 1, poids: 1 }) + op(a * 3, T(VX, 130, '⚖', MID + 'style="font-size:40px"')); },
    pa: function (a) { return courbe(plus({}), 1, .72 * va(a), {}) + v2(96, 0, 0, b.pa); },
    paPlus: function (a) { a = doux(a * 2.2); return courbe(plus({ p: 90 * a }), 1, 0, { ref: 1, poids: 1 }) + v2(96, 90 * a, 1, b.pa); },
    paMoins: function (a) { var k = doux(a * 2); return courbe(plus({ p: -80 * k }), 1, 0, { ref: 1, poids: 1 }) + v2(96, -90 * k, -1, b.pa) + non(VX, 200, (a - .6) * 5); },
    paOk: function (a) { var k = 1 - doux(a * 2); return courbe(plus({ p: -80 * k }), 1, 0, { ref: 1, poids: 1 }) + v2(96, -90 * k, 1, b.pa) + ok(VX, 200, (a - .5) * 5); },
    ts: function (a) { return courbe(plus({ l3: 22 }), 2, va(a), {}) + v2(104, 0, 0, b.ts); },
    tsVisser: function (a) { var k = doux(a * 1.8 - .2); return courbe(plus({ l3: 22 - 66 * k }), 2, k >= 1 ? 1 : 0, { ref: 1 }) + v2(104, 180 * k, 1, b.ts) + ok(VX, 190, (a - .7) * 5); },
    tsTrop: function (a) { return courbe(plus({ l3: -44 }), 2, .98 * doux(a * 2.4), { bute: 1 }) + v2(104, 180 + 90 * doux(a * 3), 1, b.ts) + non(VX, 190, (a - .5) * 5); },
    ledTest: function (a) { var n = Math.min(4, Math.floor(a * 6.5)), on = a * 6.5 < 5 && (a * 6.5) % 1 < .55; return pistolet(0) + '<circle cx="290" cy="64" r="24" fill="' + (on ? n < 3 ? R : '#2f7de1' : 'none') + '" stroke="' + C + '" stroke-width="2.5"/>' + T(290, 118, '3 rouges', MID + GR) + op((a * 6.5 - 3) * 4, T(290, 140, '2 bleus', MID + GR)) + ok(290, 188, (a - .78) * 6); },
    led1: function (a) { return led((a * 2) % 1 < .5, '1') + non(284, 188, (a - .5) * 5); },
    led3: function (a) { return led((a * 6) % 1 < .5, '3') + ok(284, 188, (a - .6) * 5); },
    dix: function (a) { return courbe(plus({ l3: -44 }), -1, (a * 10) % 1, {}) + T(VX, 76, Math.min(10, Math.floor(a * 12)) + ' / 10', MID + GR + 'style="font-size:22px"') + T(VX, 100, t.sec, MID); },
    tient: function (a) { return courbe(plus({ l3: -44 }), -1, 0, {}) + T(VX, 76, '10 / 10', MID + GR + 'style="font-size:22px"') + T(VX, 100, t.sec, MID) + ok(VX, 150, (a - .3) * 4); },
    cible: function (a) {
      var c = '<circle cx="104" cy="112" r="92" fill="#f5f1e4" stroke="#8b8b8b"/><circle cx="104" cy="112" r="68" fill="#23272d"/><circle cx="104" cy="112" r="40" fill="none" stroke="#aab0b8"/><circle cx="104" cy="112" r="16" fill="none" stroke="#aab0b8"/>';
      [[-8, -5], [9, -4], [2, 9], [-9, 6], [6, -6]].forEach(function (g, i) { c += op((a * 7 - i) * 3, '<circle cx="' + (104 + g[0]) + '" cy="' + (112 + g[1]) + '" r="6.5" fill="' + R + '" stroke="#fff" stroke-width="1.5"/>'); });
      return c + carnet(232, 50, (a - .5) * 8);
    }
  };
  /* éclairs : manuel CM 200EI imprimé en 2026 ; les traductions gardent l'ancien texte et l'ancien dessin (led1, led3) jusqu'à leur mise à jour */
  function led(on, n) { return pistolet(0) + '<circle cx="290" cy="64" r="24" fill="' + (on ? R : 'none') + '" stroke="' + C + '" stroke-width="2.5"/>' + T(284, 152, t.led[n > 1 ? 1 : 0], MID + GR); }
  }

  /* ========== les marques ==========
     ex : l'exemple (x, y : écart en mm ; cx, cy : mm par clic ; nx, ny : clics ; zx, zy : zones) ; lettres : repères gravés sur la hausse à la place du sens
     hx : la vis de côté tourne dans le sens horaire pour des impacts trop à droite (Walther, Hämmerli) ; signe : dessin du tir à sec à la place de la lampe
     visee : [titre, phrases] pour les 8 scènes ; detente : [titre, [[dessin, phrase]…]] */
  var PREP = ['Préparez la séance', ['Notez la position de départ des visées, ou prenez-les en photo.', 'Gardez l’éclairage, la position et la munition de vos matchs.']];
  var LARGE = ['Bras tendu, regardez le guidon sous le visuel. Il doit paraître aussi large que le visuel noir.', 'Cran trop serré : la lumière disparaît.', 'Cran trop large : le guidon flotte.', 'La bonne fenêtre : une demi-largeur de guidon de chaque côté. La profondeur du cran vaut une largeur de guidon.', 'Entre le guidon et le visuel, laissez une marge de blanc d’une demi-largeur de guidon.'];
  var LIGNE = ['Longue, elle montre mieux les erreurs d’alignement.', 'Courte, elle paraît plus calme, mais un clic déplace davantage l’impact.', 'Faites ce choix avant de compter les clics.'];
  var CINQ = ['Tirez cinq coups, arme posée', ['Posez les mains ou la poignée sur un appui stable, jamais le canon : l’arme bouge moins et le groupement est plus précis.', 'Tirez cinq coups sur la même zone, sans toucher aux vis.', 'Repérez le centre du groupement.', 'Groupement étalé : ne réglez rien, vérifiez d’abord l’appui, la munition et le lâcher.', 'Un coup isolé : ignorez-le.']];
  var FIN = ['Contrôlez, puis notez', ['Tirez cinq nouveaux coups, arme posée.', 'S’il reste moins d’un clic d’écart, c’est réglé. Sinon, mesurez à nouveau.', 'Terminez bras tendu, dans votre position de match. L’impact peut changer un peu : c’est ce réglage-là qui compte.', 'Notez dans votre carnet la date, le stand, la munition et les clics donnés.']];
  var CANON = 'Avant tout réglage, déchargez l’arme et gardez le canon vers les cibles.';
  var PULPE = ['pulpe', 'La pulpe de la première phalange doit se poser au milieu de la queue de détente.'];
  var BOSSE = 'La bossette, c’est le chemin du doigt jusqu’au point dur, l’endroit où il sent l’appui. ';
  var TIENT = ['tient', 'La détente doit tenir à chaque fois. Au moindre doute, arrêtez et montrez l’arme à un armurier.'];
  var MARQUES = {
    steyr: {
      lev: 88, vis: ['Hauteur', 'Côté'], lettres: ['H', 'R'], cran: ['evo : 1', 'LP 2 : lame'], zone: [['10 m', '6,7 clics']],
      ex: { x: 4.8, y: 9.6, cx: 1.2, cy: 1.2, nx: 4, ny: 8, zx: .6, zy: 1.2 },
      sec: ['T', 'evo 10 E :', 'allumer'], rg: '2 vis', cp: 'Vis 2', pt: 'Vis 3', pa: 'Vis 4', ts: ['Vis 5', 'Triggerstop'], w: 270, p: 250,
      visee: [
        ['Sécurité d’abord', [CANON, 'Ouvrez le levier à la verticale et vérifiez qu’il n’y a pas de plomb.', 'Sur l’evo 10 E, éteignez l’électronique.']],
        PREP,
        ['Réglez le cran de mire', LARGE.concat('Sur l’evo, la vis 1 règle la largeur et la vis 2 la profondeur. Sur la LP 2, retournez la lame : 3,5 ou 4 millimètres.')],
        ['Choisissez la ligne de mire', ['Desserrez la vis du guidon pour le faire coulisser : la ligne de mire change de longueur.'].concat(LIGNE)],
        CINQ,
        ['Comptez les clics', ['Mesurez l’écart avec le centre de la cible. Ici, 9,6 millimètres trop haut : un peu plus d’une zone.', 'Un clic vaut 1,2 millimètre. 9,6 divisé par 1,2, cela fait 8 clics.', 'Sur le côté : 4,8 millimètres trop à droite, un peu plus d’une demi-zone. Donc 4 clics.', 'Sur la cible à 10 mètres, une zone demande 6 à 7 clics.']],
        ['Tournez les vis', ['La hauteur d’abord. Impacts trop hauts : 8 clics vers la lettre H. Le groupement descend.', 'Le côté ensuite. Impacts trop à droite : 4 clics vers la lettre R. Le groupement va à gauche.', 'Trop bas, tournez vers T. Trop à gauche, tournez vers L. Ne forcez jamais en fin de course.']],
        FIN],
      detente: [
        ['Sécurité d’abord', [['canon', CANON], ['vide', 'Levier ouvert à la verticale, aucun plomb. Sur l’evo 10 E, l’électronique est éteinte.'], ['quart', 'Une seule vis à la fois, un quart de tour au plus. Ne touchez jamais la vis au vernis rouge.']]],
        ['Pesez et notez le départ', [['sec', 'Préparez le tir à sec : levier rabattu jusqu’à la première résistance, la lettre T reste visible. Sur l’evo 10 E, il suffit d’allumer l’électronique.'], ['pese', 'Pesez la détente : canon à la verticale, l’arme doit soulever le poids sans partir.'], ['note', 'Notez ce poids, puis chaque quart de tour donné, et son sens. Vous pourrez toujours revenir en arrière.']]],
        ['Placez la queue de détente', [['queue', 'Une vis règle la hauteur et l’angle, l’autre la longueur et le côté.'], PULPE, ['axe', 'Le doigt recule tout droit, sans frotter la poignée. Resserrez les vis.']]],
        ['Réglez la course de la bossette', [['tsJeu', 'Sur l’evo 10 et la LP 2, dévissez d’abord le triggerstop de plusieurs tours. Il se réglera en dernier.'], ['cp', BOSSE + 'C’est la vis 2.'], ['cpCourt', 'Visser raccourcit la course, dévisser l’allonge.']]],
        ['Réglez la dureté de la bossette', [['pt', 'C’est le poids que le doigt prend avant le point dur. C’est la vis 3.'], ['ptPlus', 'Visser durcit la bossette, et le poids de départ augmente aussi.'], ['ptMoins', 'Dévisser l’adoucit, et le poids de départ peut passer sous le minimum.'], ['ptPese', 'Pesez après chaque réglage.']]],
        ['Réglez le poids de départ', [['pa', 'C’est la vis 4. Sur l’evo 10 et la LP 2, il faut d’abord enlever la poignée.'], ['paPlus', 'Visser augmente le poids à ajouter après le point dur.'], ['paMoins', 'Dévisser le diminue. Sous 500 grammes, l’arme est refusée au contrôle.'], ['paOk', 'Restez au-dessus de 500 grammes, avec une petite marge.']]],
        ['Réglez le triggerstop en dernier', [['ts', 'La vis 5 arrête le doigt après le départ du coup. Trop loin, le doigt continue et peut entraîner l’arme.'], ['tsVisser', 'Vissez par petites touches, en vérifiant à sec que le coup part librement.'], ['tsTrop', 'Trop court, le triggerstop peut dérégler la détente. Dévissez.']]],
        ['Vérifiez tout', [['pese', 'Pesez à nouveau, plusieurs fois : l’arme doit soulever le poids à chaque essai.'], ['dix', 'Faites dix départs à sec, en prenant bien la bossette à chaque fois.'], TIENT, ['cible', 'Tirez cinq coups sur cible, puis notez vos réglages.']]]]
    },
    morini: {
      lev: 70, vis: ['Vis 1', 'Vis 2'], cran: ['Vis 3'], zone: [['10 m, hauteur', '5,3 clics'], ['10 m, côté', '8 clics']],
      ex: { x: 5, y: 9, cx: 1, cy: 1.5, nx: 5, ny: 6, zx: .6, zy: 1.1 },
      sec: ['CM 162MI', 'CM …EI :', 'allumer'], rg: 'Vis 4', cp: 'Vis 1', pt: ['CM 162 : 2', 'CM 200 : 3'], pa: ['CM 162 : 3', 'CM 200 : 2'], ts: '', w: 350, p: 160,
      visee: [
        ['Sécurité d’abord', [CANON, 'À 10 mètres, ouvrez le levier et vérifiez qu’il n’y a pas de plomb. Éteignez l’électronique.', 'Sur la CM 22M : chargeur retiré, culasse ouverte, chambre vide.']],
        PREP,
        ['Réglez le cran de mire', LARGE.concat('La vis 3 élargit le cran d’un dixième de millimètre par clic, dans le sens horaire. Des guidons de 4 à 6 millimètres existent pour les pistolets à 10 mètres.')],
        ['Choisissez la ligne de mire', ['Sur les CM 162, CM 200 et CM 84, la longueur de la ligne de mire se règle.'].concat(LIGNE)],
        CINQ,
        ['Comptez les clics', ['Mesurez l’écart avec le centre de la cible. Ici, 9 millimètres trop haut : un peu plus d’une zone.', 'À 10 mètres, un clic de hauteur vaut 1,5 millimètre. 9 divisé par 1,5, cela fait 6 clics.', 'Sur le côté, un clic vaut 1 millimètre. 5 millimètres trop à droite : 5 clics.', 'Sur la cible à 10 mètres, une zone demande 5 à 6 clics en hauteur, et 8 clics sur le côté.']],
        ['Tournez les vis', ['La hauteur d’abord. Impacts trop hauts : vis 1, 6 clics dans le sens horaire. Le groupement descend.', 'Le côté ensuite. Impacts trop à droite : vis 2, 5 clics dans le sens antihoraire. Le groupement va à gauche.', 'Ne forcez jamais en fin de course.']],
        FIN],
      detente: [
        ['Sécurité d’abord', [['canon', CANON], ['vide', 'Levier ouvert, aucun plomb. Éteignez l’électronique avant de toucher aux vis.'], ['quart', 'Une seule vis à la fois, un quart de tour au plus. Ne serrez jamais une vis à fond.']]],
        ['Pesez et notez le départ', [['sec', 'Préparez le tir à sec. Sur les modèles électroniques, il suffit d’allumer. Sur la CM 162MI, relevez le levier à moitié, puis rabattez-le.'], ['pese', 'Pesez la détente : canon à la verticale, l’arme doit soulever le poids sans partir.'], ['note', 'Notez ce poids, puis chaque quart de tour donné, et son sens. Vous pourrez toujours revenir en arrière.']]],
        ['Placez la queue de détente', [['queue', 'Desserrez la vis 4, puis avancez ou reculez la queue de détente.'], PULPE, ['axe', 'Le doigt recule tout droit, sans frotter la poignée. Resserrez la vis 4.']]],
        ['Réglez la course de la bossette', [['cp', BOSSE + 'C’est la vis 1.'], ['cpCourt', 'Dans le sens horaire, la course raccourcit : le point dur arrive plus tôt.'], ['cpPese', 'Pesez ensuite : ce réglage peut changer le poids de départ.']]],
        ['Réglez la dureté de la bossette', [['pt', 'C’est le poids que le doigt prend avant le point dur. Vis 2 sur les CM 162, vis 3 sur la CM 200.'], ['ptPlus', 'Dans le sens horaire, la bossette durcit, et le poids de départ augmente aussi.'], ['ptMoins', 'Dans le sens antihoraire, elle s’adoucit, et le poids de départ peut passer sous le minimum.'], ['ptPese', 'Pesez après chaque réglage.']]],
        ['Réglez le poids du second temps', [['pa', 'C’est le poids à ajouter, après le point dur, pour faire partir le coup. Vis 3 sur les CM 162, vis 2 sur la CM 200.'], ['paPlus', 'Dans le sens horaire, il augmente.'], ['paMoins', 'Dans le sens antihoraire, il diminue. Sous 500 grammes, l’arme est refusée au contrôle.'], ['paOk', 'Restez au-dessus de 500 grammes, avec une petite marge.']]],
        ['Lisez la LED (électronique)', TR ? [['led1', ''], ['led3', '']] : [['ledTest', 'Rallumez l’électronique, doigt hors de la détente. Sur la CM 200EI récente, trois éclairs rouges puis deux bleus : la carte fonctionne.'], ['led1', 'Ensuite, un seul éclair a deux sens : pile presque vide, ou second temps trop léger. Changez la pile. Si l’éclair revient, durcissez un peu le second temps.']]],
        ['Vérifiez tout', [['pese', 'Pesez à nouveau, plusieurs fois : l’arme doit soulever le poids à chaque essai.'], ['dix', 'Faites dix départs à sec, en prenant bien la bossette à chaque fois.'], TIENT, ['cible', 'Tirez cinq coups sur cible, puis notez vos réglages.']]]]
    },
    /* P 8X et P 85, d'après les notices de mars 2026 ; point : tir à sec signalé par un point blanc ; cpS : sens de la vis qui raccourcit la précourse (P 8X) */
    feinwerkbau: {
      lev: 88, vis: ['Hauteur', 'Côté'], lettres: ['H', 'R'], cran: ['P 8X : 24', 'P 85 : 4.4'], zone: [['P 8X', '4 clics'], ['Canon court', '3,3 clics']],
      ex: { x: 6, y: 10, cx: 2, cy: 2, nx: 3, ny: 5, zx: .8, zy: 1.3 },
      sec: ['À sec', 'P 8X :', 'point blanc'], point: 1, rg: 'Vis 40', cpS: -1, cp: ['P 8X : 48', ''], pt: ['P 8X : 46', 'P 85 : 6.6'], pa: ['P 8X : 45', 'P 85 : 6.5'], ts: ['P 8X : 43', 'Butée'], w: 350, p: 180,
      visee: [
        ['Sécurité d’abord', [CANON, 'Ouvrez le levier et vérifiez qu’il n’y a pas de plomb.', 'Sur le P 85, retirez aussi le chargeur.']],
        PREP,
        ['Réglez le cran de mire', LARGE.concat('Pour la largeur, tournez vers le signe plus pour élargir : vis 24 sur le P 8X, vis 4.4 sur le P 85. Pour la profondeur, vis 25 ou 4.5 : un clic vaut deux dixièmes de millimètre.')],
        ['Choisissez la ligne de mire', ['Desserrez les vis de la hausse ou du guidon pour les faire coulisser. Ne dépassez pas la zone hachurée.'].concat(LIGNE)],
        CINQ,
        ['Comptez les clics', ['Exemple avec le P 8X. Mesurez l’écart avec le centre de la cible. Ici, 10 millimètres trop haut : un peu plus d’une zone.', 'Un clic vaut 2 millimètres. 10 divisé par 2, cela fait 5 clics.', 'Sur le côté : 6 millimètres trop à droite. Donc 3 clics.', 'Sur la cible à 10 mètres, une zone demande 4 clics, ou 3 à 4 clics avec le canon court. Pour le P 85, la notice ne donne pas cette valeur : mesurez-la sur votre arme.']],
        ['Tournez les vis', ['Toujours avec le P 8X. La hauteur d’abord, vis du dessus. Impacts trop hauts : 5 clics vers la lettre H. Le groupement descend.', 'Le côté ensuite, vis latérale. Impacts trop à droite : 3 clics vers la lettre R. Le groupement va à gauche.', 'Trop bas, tournez vers T. Trop à gauche, tournez vers L. Ne forcez jamais en fin de course.']],
        FIN],
      detente: [
        ['Sécurité d’abord', [['canon', CANON], ['vide', 'Levier ouvert, aucun plomb. Sur le P 85, retirez aussi le chargeur.'], ['quart', 'Une seule vis à la fois, un quart de tour au plus.']]],
        ['Pesez et notez le départ', [['sec', 'Sur le P 8X, armez, poussez le curseur à gauche jusqu’au point blanc, puis fermez le levier : l’arme est en tir à sec. Sur le P 85, utilisez le chargeur d’entraînement.'], ['pese', 'Pesez la détente : canon à la verticale, l’arme doit soulever le poids sans partir.'], ['note', 'Notez ce poids, puis chaque quart de tour donné, et son sens. Vous pourrez toujours revenir en arrière.']]],
        ['Placez la queue de détente', [['queue', 'Desserrez la vis 40 du P 8X, ou la vis 6.0 du P 85, puis avancez, reculez ou tournez la queue de détente.'], PULPE, ['axe', 'Le doigt recule tout droit, sans frotter la poignée. Resserrez la vis sans forcer.']]],
        ['Réglez la course de la bossette', [['cp', BOSSE + 'C’est la vis 48 du P 8X, ou la vis 6.8 du P 85.'], ['cpCourt', 'Attention, le sens change avec le modèle. Sur le P 8X, on raccourcit la course en tournant à gauche. Sur le P 85, on la raccourcit en tournant à droite.'], ['cpPese', 'Sur le P 85, gardez toujours un peu de course, sinon l’arme fonctionne mal. Pesez ensuite la détente.']]],
        ['Réglez la dureté de la bossette', [['pt', 'C’est le poids que le doigt prend avant le point dur. Vis 46 sur le P 8X, vis 6.6 sur le P 85.'], ['ptPlus', 'À droite, la bossette durcit, et le poids de départ augmente aussi.'], ['ptMoins', 'À gauche, elle s’adoucit, et le poids de départ peut passer sous le minimum.'], ['ptPese', 'Pesez après chaque réglage. Sur le P 85, un tour complet change le poids d’environ 6 grammes.']]],
        ['Réglez le poids du second temps', [['pa', 'C’est le poids à ajouter, après le point dur, pour faire partir le coup. Vis 45 sur le P 8X, vis 6.5 sur le P 85.'], ['paPlus', 'À droite, il augmente.'], ['paMoins', 'À gauche, il diminue. Sous 500 grammes, l’arme est refusée au contrôle.'], ['paOk', 'Restez au-dessus de 500 grammes, avec une petite marge.']]],
        ['Réglez la butée en dernier', [['ts', 'La butée arrête le doigt après le départ du coup. C’est la vis 43 du P 8X, ou la vis 6.3 du P 85.'], ['tsVisser', 'Sur le P 8X, tournez à droite par petites touches pour raccourcir la course, en vérifiant à sec que le coup part librement.'], ['tsTrop', 'Trop courte, la butée empêche le coup de partir. Dévissez un peu.']]],
        ['Vérifiez tout', [['pese', 'Pesez à nouveau, plusieurs fois : l’arme doit soulever le poids à chaque essai.'], ['dix', 'Faites dix départs à sec, en prenant bien la bossette à chaque fois.'], TIENT, ['cible', 'Tirez cinq coups sur cible, puis notez vos réglages.']]]]
    },
    walther: {
      lev: 70, hx: 1, vis: ['Vis 2', 'Vis 3'], cran: ['Vis', 'du cran'], zone: [['LP500, 10 m', '10 clics'], ['GSP500, 25 m', '5 clics']],
      ex: { x: 4, y: 8, cx: .8, cy: .8, nx: 5, ny: 10, zx: .5, zy: 1 },
      sec: ['', 'Poussoir', 'sur T'], signe: '<rect x="232" y="78" width="80" height="30" rx="7" fill="' + A + '" fill-opacity=".2" stroke="' + C + '" stroke-width="2"/><rect x="278" y="81" width="31" height="24" rx="5" fill="#0e756e"/><text x="293" y="99" font-size="16.5" fill="#fff" text-anchor="middle" font-weight="700">T</text>', rg: '3 vis', cp: 'Vis a', pt: 'Vis b', pa: 'Vis c', ts: ['Vis d', 'Butée'], w: 270, p: 250,
      visee: [
        ['Sécurité d’abord', [CANON, 'Sur le LP500, ouvrez la culasse et vérifiez qu’il n’y a pas de plomb.', 'Sur le GSP500 : chargeur retiré, culasse ouverte, chambre vide.']],
        PREP,
        ['Réglez le cran de mire', LARGE.concat('Une vis élargit le cran, une autre l’agrandit en hauteur, dans le sens horaire. Sur le LP500, faites tourner le guidon pour changer sa largeur.')],
        ['Choisissez la ligne de mire', ['Sur le LP500, le guidon et la hausse coulissent : la ligne de mire change de longueur. Sur le GSP500, elle est fixe.'].concat(LIGNE)],
        CINQ,
        ['Comptez les clics', ['Mesurez l’écart avec le centre de la cible. Ici, 8 millimètres trop haut : une zone.', 'Au LP500, un clic vaut 0,8 millimètre. 8 divisé par 0,8, cela fait 10 clics.', 'Sur le côté : 4 millimètres trop à droite, une demi-zone. Donc 5 clics.', 'Une zone demande 10 clics au LP500, à 10 mètres. Au GSP500, à 25 mètres : 5 clics sur la cible de précision, 8 sur la cible de vitesse.']],
        ['Tournez les vis', ['La hauteur d’abord. Impacts trop hauts : vis 2, 10 clics dans le sens horaire. Le groupement descend.', 'Le côté ensuite. Impacts trop à droite : vis 3, 5 clics, dans le sens horaire aussi. Le groupement va à gauche.', 'Attention, c’est l’inverse d’un Pardini ou d’un Morini. Ne forcez jamais en fin de course.']],
        FIN],
      detente: [
        ['Sécurité d’abord', [['canon', CANON], ['vide', 'Culasse ouverte, aucun plomb, et la cartouche d’air dévissée.'], ['quart', 'Une seule vis à la fois, un quart de tour au plus. Ne touchez pas aux vis d’accrochage : c’est le travail d’un armurier.']]],
        ['Pesez et notez le départ', [['sec', 'Préparez le tir à sec : culasse entièrement ouverte, poussoir vers la droite, sur la lettre T. L’arme se déclenche sans air.'], ['pese', 'Pesez la détente : canon à la verticale, l’arme doit soulever le poids sans partir.'], ['note', 'Notez ce poids, puis chaque quart de tour donné, et son sens. Vous pourrez toujours revenir en arrière.']]],
        ['Placez la queue de détente', [['queue', 'Une vis règle la hauteur et l’inclinaison. Deux autres déplacent le support, en longueur et sur le côté.'], PULPE, ['axe', 'Le doigt recule tout droit, sans frotter la poignée. Resserrez.']]],
        ['Réglez la course de la bossette', [['cp', BOSSE + 'C’est la vis a.'], ['cpCourt', 'Dans le sens horaire, la course raccourcit : le point dur arrive plus tôt.'], ['cpPese', 'Pesez ensuite : ce réglage peut changer le poids de départ.']]],
        ['Réglez la dureté de la bossette', [['pt', 'C’est le poids que le doigt prend avant le point dur. C’est la vis b.'], ['ptPlus', 'Dans le sens horaire, la bossette durcit, et le poids de départ augmente aussi.'], ['ptMoins', 'Dans le sens antihoraire, elle s’adoucit, et le poids de départ peut passer sous le minimum.'], ['ptPese', 'Pesez après chaque réglage.']]],
        ['Réglez le poids du second temps', [['pa', 'C’est la vis c. Enlevez d’abord la poignée. Si vous n’en avez pas l’habitude, demandez à un armurier.'], ['paPlus', 'Dans le sens horaire, le poids à ajouter après le point dur augmente.'], ['paMoins', 'Dans le sens antihoraire, il diminue. Sous 500 grammes, l’arme est refusée au contrôle.'], ['paOk', 'Restez au-dessus de 500 grammes, avec une petite marge.']]],
        ['Réglez la butée en dernier', [['ts', 'La vis d arrête le doigt après le départ du coup. Trop loin, le doigt continue et peut entraîner l’arme.'], ['tsVisser', 'Vissez par petites touches, en vérifiant à sec que le coup part librement.'], ['tsTrop', 'Trop courte, le coup ne part plus. Dévissez.']]],
        ['Vérifiez tout', [['pese', 'Remontez la poignée. Pesez à nouveau, plusieurs fois : l’arme doit soulever le poids à chaque essai.'], ['dix', 'Faites dix départs à sec, en prenant bien la bossette à chaque fois.'], TIENT, ['cible', 'Tirez cinq coups sur cible, puis notez vos réglages.']]]]
    },
    hammerli: {
      lev: 70, hx: 1, vis: ['Molette 3', 'Molette 5'], cran: ['Vis 4'], zone: [['Une zone', '6 clics'], ['½ zone', '3 clics']],
      ex: { x: 4.2, y: 8.4, cx: 1.4, cy: 1.4, nx: 3, ny: 6, zx: .5, zy: 1.1 },
      sec: ['', 'Levier :', '10° au plus'], signe: '', rg: 'Vis a', cp: 'Vis c', pt: 'Vis d', pa: 'Vis g', ts: ['Vis f', 'Butée'], w: 270, p: 250,
      visee: [
        ['Sécurité d’abord', [CANON, 'Ouvrez le levier et vérifiez qu’il n’y a pas de plomb.', 'Ne posez le doigt sur la détente que pour tirer.']],
        PREP,
        ['Réglez le cran de mire', LARGE.concat('La vis 4 règle la largeur du cran. Attention, il s’élargit dans le sens antihoraire. Le guidon a trois largeurs : sortez-le et tournez-le pour en changer.')],
        ['Choisissez la ligne de mire', ['Desserrez la vis 2 et faites coulisser la hausse : 15 millimètres vers le poignet au plus.'].concat(LIGNE)],
        CINQ,
        ['Comptez les clics', ['Mesurez l’écart avec le centre de la cible. Ici, 8,4 millimètres trop haut : un peu plus d’une zone.', 'Un clic vaut 1,4 millimètre. 8,4 divisé par 1,4, cela fait 6 clics.', 'Sur le côté : 4,2 millimètres trop à droite, une demi-zone. Donc 3 clics.', 'Sur la cible à 10 mètres, une zone demande 6 clics.']],
        ['Tournez les molettes', ['La hauteur d’abord. Impacts trop hauts : molette 3, 6 clics dans le sens horaire. Le groupement descend.', 'Le côté ensuite. Impacts trop à droite : molette 5, 3 clics, dans le sens horaire aussi. Le groupement va à gauche.', 'Attention, c’est l’inverse d’un Pardini ou d’un Morini. Ne forcez jamais en fin de course.']],
        FIN],
      detente: [
        ['Sécurité d’abord', [['canon', CANON], ['vide', 'Levier ouvert, aucun plomb, arme non armée.'], ['quart', 'Une seule vis à la fois, un quart de tour au plus. Ne touchez pas à la vis e : c’est l’accrochage, réglé en usine.']]],
        ['Pesez et notez le départ', [['sec', 'Préparez le tir à sec : armez, puis avancez le levier de 10 degrés au plus. La culasse reste vide, l’arme se déclenche sans air.'], ['pese', 'Pesez la détente : canon à la verticale, l’arme doit soulever le poids sans partir.'], ['note', 'Notez ce poids, puis chaque quart de tour donné, et son sens. Vous pourrez toujours revenir en arrière.']]],
        ['Placez la queue de détente', [['queue', 'La vis a tient la queue de détente. Desserrez-la : la queue avance, recule, pivote et change de hauteur.'], PULPE, ['axe', 'Le doigt recule tout droit, sans frotter la poignée. Resserrez.']]],
        ['Réglez la course de la bossette', [['cp', BOSSE + 'C’est la vis c.'], ['cpCourt', 'Dans le sens horaire, la course raccourcit : le point dur arrive plus tôt.'], ['cpPese', 'Pesez ensuite : ce réglage peut changer le poids de départ.']]],
        ['Réglez la dureté de la bossette', [['pt', 'C’est le poids que le doigt prend avant le point dur. C’est la vis d.'], ['ptPlus', 'Dans le sens horaire, la bossette durcit, et le poids de départ augmente aussi.'], ['ptMoins', 'Dans le sens antihoraire, elle s’adoucit, et le poids de départ peut passer sous le minimum.'], ['ptPese', 'Pesez après chaque réglage.']]],
        ['Réglez le poids du second temps', [['pa', 'C’est la vis g. Enlevez d’abord la poignée. Si vous n’en avez pas l’habitude, demandez à un armurier.'], ['paPlus', 'Dans le sens horaire, le poids à ajouter après le point dur augmente.'], ['paMoins', 'Dans le sens antihoraire, il diminue. Sous 500 grammes, l’arme est refusée au contrôle.'], ['paOk', 'Restez au-dessus de 500 grammes, avec une petite marge.']]],
        ['Réglez la butée en dernier', [['ts', 'La vis f arrête le doigt après le départ du coup. Trop loin, le doigt continue et peut entraîner l’arme.'], ['tsVisser', 'Vissez par petites touches, en vérifiant à sec que le coup part librement.'], ['tsTrop', 'Trop courte, les départs deviennent irréguliers. Dévissez.']]],
        ['Vérifiez tout', [['pese', 'Remontez la poignée. Pesez à nouveau, plusieurs fois : l’arme doit soulever le poids à chaque essai.'], ['dix', 'Faites dix départs à sec, en prenant bien la bossette à chaque fois.'], TIENT, ['cible', 'Tirez cinq coups sur cible, puis notez vos réglages.']]]]
    }
  };

  /* pages traduites : les textes de js/marques-tuto-i18n.js remplacent le français, les dessins ne changent pas */
  if (TR) Object.keys(MARQUES).forEach(function (n) { var b = MARQUES[n], x = TR[n]; if (!x) return; Object.keys(x).forEach(function (k) { b[k] = k === 'detente' ? b.detente.map(function (s, i) { return [x.detente[i][0], s[1].map(function (p, j) { return [p[0], x.detente[i][1][j]]; })]; }) : x[k]; }); });
  function poser(id, f) { var x = document.getElementById(id), b = x && MARQUES[x.getAttribute('data-marque')]; if (b) { x.tuto = f(b); window.MTS_TUTO(x, x.tuto); } }
  poser('tuto-visee-anim', function (b) { return { titre: t.titre, note: t.nv + t.bas, scenes: b.visee, dessins: visees(b) }; });
  poser('tuto-detente-anim', function (b) {
    var d = detente(b);
    return { titre: t.titre, note: t.nd + t.bas, scenes: b.detente.map(function (s) { return [s[0], s[1].map(function (p) { return p[1]; })]; }),
      dessins: b.detente.map(function (s) { return function (u) { var i = Math.min(s[1].length - 1, Math.floor(u)); return d[s[1][i][0]](u - i); }; }) };
  });
})();
