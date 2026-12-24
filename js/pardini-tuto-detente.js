/* Page Pardini : « Régler sa détente en 7 étapes », le tutoriel en animation parlée (français d'abord ; traductions à venir).
   Conteneur : <div id="pardini-tuto-detente-anim"></div>. À charger après js/tuto-anime.js.
   Courses et poids : valeurs d'illustration (K12, 270 g + 250 g = 520 g). */
(function () {
  'use strict';
  var box = document.getElementById('pardini-tuto-detente-anim'); if (!box || !window.MTS_TUTO) return;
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
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M92 124q2 22 22 20q10 -4 8 -20" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M101 124q6 8 1 15" fill="none" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>' +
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
    s += '<rect x="' + (p - 66) + '" y="16" width="62" height="24" rx="12" fill="#f0c9a8" stroke="' + C + '" stroke-width="1.5"/><path d="M' + p + ' 0q-7 28 2 54h9q-9 -26 0 -54Z" fill="' + A + '" stroke="' + C + '" stroke-width="1.5"/>';
    var bt = x.bute ? k.b + 6 : k.c + 11; s += '<path d="M' + bt + ' 20h16v16h-16Z" fill="' + (m === 2 ? R : 'none') + '" stroke="' + C + '" stroke-width="1.5"/>';
    [[34, k.a], [k.a, k.b], [k.b, k.c]].forEach(function (z, i) { s += '<rect x="' + z[0] + '" y="60" width="' + Math.max(0, z[1] - z[0]) + '" height="20" fill="' + F[i] + '" fill-opacity="' + (m < 0 || m === i ? 1 : .4) + '"/>' + (z[1] - z[0] > 14 ? T((z[0] + z[1]) / 2, 75, i + 1, MID + GR + 'style="fill:#fff"') : ''); });
    s += '<path d="M34 88V212H238" fill="none" stroke="' + C + '"/><path d="M34 ' + Y(500) + 'H238" stroke="' + R + '" stroke-dasharray="4 4"/>' + T(6, Y(500) - 5, '500 g', 'style="fill:' + R + '"');
    if (x.ref) s += '<path d="' + trace(B) + '" fill="none" stroke="' + C + '" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>';
    s += '<path d="' + trace(e) + '" fill="none" stroke="' + A + '" stroke-width="4" stroke-linejoin="round"/>' + (x.bute ? '' : '<path d="M' + k.b + ' ' + Y(k.t) + 'V212H' + k.c + '" fill="none" stroke="' + A + '" stroke-width="2.5"/>');
    /* le point dur : fin de la bossette, début du second temps */
    s += '<circle cx="' + k.a + '" cy="' + Y(e.w) + '" r="8" fill="#ffd60a" stroke="' + C + '" stroke-width="2"/>' + T(Math.max(k.a + 6, 106), Y(e.w) - 14, 'Point dur', FIN + GR + 'style="paint-order:stroke;stroke:var(--card,#fff);stroke-width:4px"');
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
      if (u >= 2) return vis(120, 104, 90 * doux((u - 2) * 1.6), 1, '¼ de tour') + ok(232, 104, (u - 2.5) * 4);
      var c = doux((u - 1) * 2);
      return pistolet(c) + '<path d="M304 62V158" stroke="' + C + '" stroke-width="5"/>' + op(u * 3, '<path d="M234 110H' + (234 + 48 * doux(u * 1.6)) + '" stroke="' + R + '" stroke-width="3"/><path d="M292 110l-11 -6v12z" fill="' + R + '"/>') + ok(170, 200, (u - 1.5) * 4);
    },
    function (u) { /* préparer le tir à sec, puis peser et noter */
      u = u < 1 ? u + 2 : u - 1;
      if (u >= 2) { var r = -60 * doux((u - 2) * 2 - .3); return vis(96, 100, 30 + r, -1, 'K12 : SS') + T(52, 84, 'S', GR + 'style="font-size:20px;fill:' + V + '"') + T(140, 84, 'F', MID + GR + 'style="font-size:20px"') + op((u - 2.45) * 4, '<path d="M204 88H256V112H204Z" fill="#ffd60a" stroke="' + C + '" stroke-width="2"/><path d="M256 95H288V105H256Z" fill="#ffd60a" stroke="' + C + '" stroke-width="2"/>' + T(246, 143, 'SP, HP', MID + GR)) + ok(170, 196, (u - 2.7) * 5); }
      return pesee(82, doux((u - .3) * 2), '500') + (u >= 1 ? carnet(228, 50, (u - 1) * 4.4) : '') + ok(176, 60, (u - .75) * 5);
    },
    function (u) { /* RG */
      var x = 170 + (u < 1 ? 26 * Math.sin(lim(u * 1.2) * Math.PI * 2) : 0);
      return doigt(x, u >= 2 ? va(u) * (u % 1 < .98 ? 1 : 1) : 0, (u - 1.2) * 4, (u - 2) * 4) + T(290, 40, 'Vis RG', MID + GR) + ok(290, 190, (u - 2.7) * 5);
    },
    function (u) { /* TS desserrée, puis CP, PG */
      if (u < 1) return courbe(plus({ l3: 22 * doux(u * 1.6 - .3) }), 2, 0, { ref: 1 }) + vis(286, 104, -90 * doux(u * 1.6 - .3), -1, 'TS');
      var a = doux((u - 2) * 1.8 - .2), pg = u >= 3 && u < 4;
      if (u >= 4) return courbe(plus({ l1: -72 * doux((u - 4) * 1.6), l3: 22 }), 0, 0, { ref: 1 }) + vis(286, 104, 90 + 330 * doux((u - 4) * 1.6), 1, 'CP') + non(286, 190, (u - 4.6) * 5);
      return courbe(plus({ l1: -40 * a, l3: 22 }), 0, u < 2 ? .42 * va(u) : pg ? .25 * va(u) : 0, { ref: 1 }) + vis(286, 104, pg ? 90 * doux((u - 3) * 1.6 - .2) : 90 * a, u >= 2 ? 1 : 0, pg ? 'PG' : 'CP', pg ? 'SP, HP' : '');
    },
    function (u) { /* PT ou PP */
      var h = doux((u - 1) * 2.2), b = doux((u - 2) * 2.2), w = 80 * h - 130 * b;
      return courbe(plus({ w: w, l3: 22 }), 0, u < 1 ? .42 * va(u) : 0, { ref: 1, poids: u >= 1 }) + vis(286, 96, 90 * h - 180 * b, u < 1 ? 0 : u < 2 ? 1 : u < 3 ? -1 : 0, 'K12 : PT', 'SP, HP : PP') + non(286, 200, u >= 3 ? 0 : (u - 2.6) * 5) + (u >= 3 ? op((u - 3) * 4, T(286, 194, '⚖', MID + 'style="font-size:34px"')) : '');
    },
    function (u) { /* PA ou PS */
      var h = doux((u - 1) * 2.2), b = doux((u - 2) * 2), r = doux((u - 3) * 2), p = 90 * h - 170 * b + 80 * r;
      return courbe(plus({ p: p, l3: 22 }), 1, u < 1 ? .72 * va(u) : 0, { ref: 1, poids: u >= 1 }) + vis(286, 96, 90 * h - 180 * b + 90 * r, u < 1 ? 0 : u < 2 ? 1 : u < 3 ? -1 : 1, 'K12 : PA', 'SP, HP : PS') + non(286, 200, u >= 3 ? 0 : (u - 2.6) * 5) + ok(286, 200, (u - 3.5) * 5);
    },
    function (u) { /* TS */
      var a = doux((u - 1) * 1.8 - .2), z = u >= 2;
      return courbe(plus({ l3: 22 - 66 * a }), 2, u < 1 ? va(u) : z ? .98 * doux((u - 2) * 2.4) : a >= 1 ? 1 : 0, { bute: z }) + vis(286, 104, 180 * a + (z ? 90 * doux((u - 2) * 3) : 0), u < 1 ? 0 : 1, 'TS') + ok(286, 190, z ? 0 : (u - 1.7) * 5) + non(286, 190, (u - 2.5) * 5);
    },
    function (u) { /* contrôle */
      if (u < 1) return pesee(110, doux(u * 2 - .4), '500') + ok(250, 110, (u - .75) * 5);
      if (u < 3) { var n = u < 2 ? Math.min(10, Math.floor((u - 1) * 12)) : 10; return courbe(plus({ l3: -44 }), -1, u < 2 ? ((u - 1) * 10) % 1 : 0, {}) + T(286, 76, n + ' / 10', MID + GR + 'style="font-size:22px"') + T(286, 100, 'à sec', MID) + ok(286, 150, (u - 2.3) * 4); }
      var c = '<circle cx="104" cy="112" r="92" fill="#f5f1e4" stroke="#8b8b8b"/><circle cx="104" cy="112" r="68" fill="#23272d"/><circle cx="104" cy="112" r="40" fill="none" stroke="#aab0b8"/><circle cx="104" cy="112" r="16" fill="none" stroke="#aab0b8"/>';
      [[-8, -5], [9, -4], [2, 9], [-9, 6], [6, -6]].forEach(function (g, i) { c += op(((u - 3) * 7 - i) * 3, '<circle cx="' + (104 + g[0]) + '" cy="' + (112 + g[1]) + '" r="6.5" fill="' + R + '" stroke="#fff" stroke-width="1.5"/>'); });
      return c + carnet(232, 50, (u - 3.5) * 8);
    }
  ];
  var tuto = {
    titre: 'Le tutoriel animé, avec la voix',
    note: 'Dessins de principe : courses et poids sont des valeurs d’illustration. La voix se règle dans «\u00a0La voix\u00a0», en bas de page.',
    dessins: D,
    scenes: [
      ['Sécurité d’abord', ['Avant tout réglage, déchargez l’arme et gardez le canon vers les cibles.', 'K12 : culasse ouverte, aucun plomb. SP et HP : chargeur retiré, culasse ouverte, chambre vide.', 'Une seule vis à la fois, un quart de tour au plus. Ne serrez jamais une vis à fond.']],
      ['Pesez et notez le départ', ['Préparez le tir à sec. K12 : vis SS sur le repère S. SP et HP : percuteur de protection en plastique, aucune cartouche à proximité.', 'Pesez la détente : arme armée, canon à la verticale, elle doit soulever le poids sans partir.', 'Notez ce poids, puis chaque quart de tour donné, et son sens. Vous pourrez toujours revenir en arrière.']],
      ['Placez la queue de détente', ['Desserrez la vis RG, puis avancez ou reculez la queue de détente.', 'La pulpe de la première phalange doit se poser au milieu de la queue de détente.', 'Le doigt recule tout droit, sans frotter la poignée. Resserrez la vis RG.']],
      ['Réglez la course de la bossette', ['Donnez d’abord un peu de jeu au triggerstop : vis TS, un quart de tour dans le sens antihoraire. Il se réglera en dernier.', 'La bossette, c’est le chemin du doigt jusqu’au point dur, l’endroit où il sent l’appui. Elle se règle avec la vis CP.', 'Dans le sens horaire, la course raccourcit : le point dur arrive plus tôt.', 'Sur les SP et HP, reprenez ensuite la vis PG, qui enlève le jeu avant la bossette.', 'Attention : avec CP trop serrée, la détente ne raccroche plus. Dévissez.']],
      ['Réglez la dureté de la bossette', ['C’est le poids que le doigt prend avant le point dur. Vis PT sur la K12, vis PP sur les SP et HP.', 'Dans le sens horaire, la bossette durcit, et le poids de départ augmente aussi.', 'Dans le sens antihoraire, elle s’adoucit, et le poids de départ peut passer sous le minimum.', 'Pesez après chaque réglage.']],
      ['Réglez le poids du second temps', ['C’est le poids à ajouter, après le point dur, pour faire partir le coup. Vis PA sur la K12, vis PS sur les SP et HP.', 'Dans le sens horaire, il augmente.', 'Dans le sens antihoraire, il diminue. Sous le minimum, l’arme est refusée au contrôle.', 'Le total doit rester au-dessus de 500 grammes à 10 mètres, et de 1000 grammes à 25 mètres. Gardez une petite marge.']],
      ['Réglez le triggerstop en dernier', ['La vis TS arrête le doigt après le départ du coup. Trop loin, le doigt continue et peut entraîner l’arme.', 'Vissez par petites touches, dans le sens horaire, en vérifiant à sec que le coup part librement.', 'Trop serrée, le doigt bute avant le départ et le coup ne part plus. Dévissez.']],
      ['Vérifiez tout', ['Pesez à nouveau, plusieurs fois : l’arme doit soulever le poids à chaque essai.', 'Faites dix départs à sec, en prenant bien la bossette à chaque fois.', 'La détente doit raccrocher à chaque fois. Au moindre doute, arrêtez et montrez l’arme à un armurier.', 'Remettez l’arme en tir réel : vis SS sur F pour la K12, percuteur d’origine pour les SP et HP. Tirez cinq coups, puis notez vos réglages.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
