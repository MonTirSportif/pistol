/* Page Pardini : « Comment régler mon Pardini ? », l'animation parlée qui présente les réglages et mène aux trois sous-pages
   (visées, détente, utiliser et entretenir). Français pour l'instant.
   Conteneur : <div id="pardini-intro-anim"></div>, suivi de <nav id="pardini-intro-liens"> (la page dont parle la voix est mise en avant).
   À charger après js/tuto-anime.js. Les réglages eux-mêmes sont expliqués dans les sous-pages : garder les deux d'accord. */
(function () {
  'use strict';
  var box = document.getElementById('pardini-intro-anim'); if (!box || !window.MTS_TUTO) return;
  var L = [].slice.call(document.querySelectorAll('#pardini-intro-liens a'));
  var S = [
    ['Sécurité d’abord', ['Avant de toucher à une vis, déchargez l’arme et gardez le canon vers les cibles.', 'K12 : culasse ouverte, aucun plomb. SP, HP et FPM : culasse ouverte, chambre vide, et chargeur retiré s’il y en a un.']],
    ['Trois endroits à connaître', ['Régler son Pardini, c’est agir à trois endroits.', 'Un : les visées, pour placer les tirs au centre.', 'Deux : la détente, pour lâcher sans bouger l’arme.', 'Trois : l’équilibre et l’entretien, pour que l’arme reste la même à chaque séance.']],
    ['Vos tirs sont groupés, mais à côté ?', ['Cinq tirs serrés, mais loin du centre : ce sont les visées qu’il faut régler.', 'Une vis pour la hauteur, une vis pour le côté. On mesure l’écart, puis on compte les clics.', 'Suivez la page « Régler les visées » : 7 étapes, pour la K12, les SP, HP et FPM.']],
    ['Le départ du coup vous gêne ?', ['Trop dur, trop long, ou le doigt entraîne l’arme : regardez la détente.', 'Une seule vis à la fois, un quart de tour au plus, jamais serrée à fond.', 'Pesez après chaque réglage : au moins 500 grammes à 10 mètres, et 1000 grammes à 25 mètres.', 'Suivez la page « Régler la détente » : 7 étapes, pour la K12, les SP et HP. Pour la FPM, suivez son manuel.']],
    ['Et au quotidien ?', ['Armer, charger, tirer à sec, équilibrer l’arme, la nettoyer : ces gestes s’apprennent aussi.', 'Un exemple : le canon de la K12 se nettoie tous les 500 coups.', 'Tout est dans la page « Utiliser et entretenir », avec des vidéos.']],
    ['À vous de choisir', ['Changez un seul réglage à la fois, et notez-le dans votre carnet : vous pourrez toujours revenir en arrière.', 'Un doute ? Arrêtez, et montrez l’arme à un armurier.', 'Choisissez maintenant votre page, juste sous l’animation. Bon réglage !']]
  ];
  var C = 'currentColor', A = 'var(--acc,#12938a)', R = '#e5473d', V = '#1f8a4c', MID = 'text-anchor="middle" ', GR = 'font-weight="700" ';
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o) { return '<text x="' + x + '" y="' + y + '" font-size="16.5" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  /* le pistolet, de côté, canon à droite : même dessin que dans les tutoriels ; c : ouverture du capot ; d : recul de la détente */
  function pistolet(c, d) {
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M92 124q2 22 22 20q10 -4 8 -20" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M' + (106 - 6 * (d || 0)) + ' 124q-7 8 1 15" fill="none" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>' +
      '<path d="M58 104H112V97H58Z" fill="' + A + '" stroke="' + C + '" stroke-width="2" transform="rotate(' + (-52 * c) + ' 58 104)"/>';
  }
  function rond(x, y, n, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#0e756e" stroke="#fff" stroke-width="2"/>' + T(x, y + 6, n, MID + GR + 'style="fill:#fff"')); }
  function cible(x, y, r) { var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + C + '" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + r * .55 + '" fill="#23272d"/>'; [.8, .38, .2].forEach(function (k) { s += '<circle cx="' + x + '" cy="' + y + '" r="' + r * k + '" fill="none" stroke="' + (k > .55 ? '#23272d' : '#fff') + '" stroke-width="1.2"/>'; }); return s; }
  var TIRS = [[-7, -4], [6, -8], [2, 5], [-5, 8], [9, 3]];
  function groupe(x, y, n) { return TIRS.map(function (p, i) { return op((n - i) * 2, '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="6" fill="#ffd60a" stroke="' + R + '" stroke-width="2"/>'); }).join(''); }
  function vis(x, y, rot, sens, n) {
    return '<circle cx="' + x + '" cy="' + y + '" r="22" fill="' + A + '" fill-opacity=".2" stroke="' + C + '" stroke-width="2"/><path d="M' + (x - 15) + ' ' + y + 'H' + (x + 15) + '" stroke="' + C + '" stroke-width="5" transform="rotate(' + rot.toFixed(1) + ' ' + x + ' ' + y + ')"/>' +
      (sens ? '<g transform="translate(' + x + ' ' + y + ') scale(' + sens + ' 1)"><path d="M-21 -21A30 30 0 0 1 21 -21" fill="none" stroke="' + R + '" stroke-width="3"/><path d="M27 -15L15 -20L25 -27Z" fill="' + R + '"/></g>' : '') + T(x, y + 42, n, MID + GR);
  }
  function carnet(x, y, n) { var s = '<rect x="' + x + '" y="' + y + '" width="92" height="116" rx="7" fill="' + A + '" fill-opacity=".12" stroke="' + C + '" stroke-width="2"/>', i; for (i = 0; i < 5; i++) s += '<path d="M' + (x - 5) + ' ' + (y + 16 + i * 21) + 'h10" stroke="' + C + '" stroke-width="3"/>'; for (i = 0; i < 4; i++) { var a = lim(n - i); if (a > 0) s += '<path d="M' + (x + 18) + ' ' + (y + 25 + i * 23) + 'h' + 58 * a + '" stroke="' + A + '" stroke-width="5" stroke-linecap="round"/>'; } return s; }
  /* une page du site, en petit ; a : apparition ; k : dessin */
  function page(x, y, n, l1, l2, a) { return op(a, '<g transform="translate(0 ' + (14 * (1 - doux(a))).toFixed(1) + ')"><rect x="' + x + '" y="' + y + '" width="96" height="112" rx="9" fill="' + A + '" fill-opacity=".12" stroke="' + C + '" stroke-width="2"/><path d="M' + x + ' ' + (y + 20) + 'h96" stroke="' + C + '" stroke-width="1.5"/><circle cx="' + (x + 11) + '" cy="' + (y + 10) + '" r="3.5" fill="' + R + '"/>' + rond(x + 48, y + 45, n, 1) + T(x + 48, y + 84, l1, MID + GR + 'style="font-size:15px"') + (l2 ? T(x + 48, y + 102, l2, MID + GR + 'style="font-size:15px"') : '') + '</g>'); }
  function halo(x, y, r, u) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 3 * Math.sin(u * Math.PI * 4)).toFixed(1) + '" fill="none" stroke="' + R + '" stroke-width="3.5"/>'; }

  var D = [
    function (u) { /* sécurité */
      return pistolet(doux((u - 1) * 2)) + '<path d="M304 62V158" stroke="' + C + '" stroke-width="5"/>' + op(u * 3, '<path d="M234 110H' + (234 + 48 * doux(u * 1.6)) + '" stroke="' + R + '" stroke-width="3"/><path d="M292 110l-11 -6v12z" fill="' + R + '"/>') + ok(170, 200, (u - 1.6) * 4);
    },
    function (u) { /* les trois endroits */
      var k = Math.floor(u), f = u - k;
      return '<g transform="translate(24 0)">' + pistolet(0) + (k === 1 ? halo(47, 92, 17, f) + halo(218, 92, 17, f) : k === 2 ? halo(106, 134, 22, f) : k === 3 ? halo(170, 110, 19, f) + halo(60, 152, 24, f) : '') + '</g>' +
        rond(71, 56, 1, (u - 1) * 4) + op((u - 1) * 4, T(94, 62, 'Visées', GR)) + rond(182, 150, 2, (u - 2) * 4) + op((u - 2) * 4, T(205, 156, 'Détente', GR)) + rond(130, 200, 3, (u - 3) * 4) + op((u - 3) * 4, T(153, 206, 'Équilibre, entretien', GR));
    },
    function (u) { /* les visées */
      var h = doux((u - 1.1) * 2.6), c = doux((u - 1.55) * 2.6), x = 112 + 42 * (1 - c), y = 112 - 44 * (1 - h);
      return cible(112, 112, 92) + groupe(x, y, u * 4 + (u >= 1 ? 9 : 0)) + (u >= 1 ? vis(276, 62, 180 * h, h < 1 ? 1 : 0, 'Hauteur') + vis(276, 158, -180 * c, h >= 1 && c < 1 ? -1 : 0, 'Côté') : op((u - .55) * 4, T(276, 104, 'Groupés,', MID + GR) + T(276, 126, 'mais à côté', MID + GR))) + ok(204, 196, (u - 2.1) * 4);
    },
    function (u) { /* la détente */
      if (u >= 2 && u < 3) {
        var m = doux((u - 2.2) * 2.2), y = -26 * m;
        return '<g transform="translate(76 ' + (188 + y) + ') rotate(-90) scale(.72) translate(-40 -110)">' + pistolet(0) + '</g><path d="M95 ' + (143 + y) + 'V' + (174 + y) + '" stroke="' + C + '" stroke-width="2.5"/><path d="M77 ' + (174 + y) + 'h36l5 28h-46Z" fill="' + R + '" stroke="' + C + '" stroke-width="2"/>' + T(95, 194 + y, '500', MID + GR + 'style="fill:#fff"') + '<path d="M50 206H154" stroke="' + C + '" stroke-width="5"/>' +
          op((u - 2.3) * 4, T(186, 92, '10 m : 500 g', GR)) + op((u - 2.6) * 4, T(186, 124, '25 m : 1000 g', GR)) + ok(200, 160, (u - 2.75) * 5);
      }
      if (u >= 1 && u < 2) return '<g transform="translate(-10 0)">' + pistolet(0) + halo(106, 134, 22, u - 1) + '</g>' + vis(276, 100, 90 * doux((u - 1.2) * 1.6), 1, '¼ de tour') + op((u - 1.6) * 4, T(276, 176, 'une à la fois', MID));
      var d = u < 1 ? .5 - .5 * Math.cos(u * Math.PI * 4) : 0;
      return '<g transform="translate(-26 -52) scale(1.45)">' + pistolet(0, d) + '</g>' + op(u < 1 ? 1 : 0, '<path d="M200 148H' + (182 - 10 * d) + '" stroke="' + R + '" stroke-width="4"/><path d="M' + (170 - 10 * d) + ' 148l13 -8v16z" fill="' + R + '"/>') + ok(270, 190, (u - 3.2) * 4);
    },
    function (u) { /* le quotidien */
      var a = u < 1 ? .5 - .5 * Math.cos(u * Math.PI * 4) : 0, b = u >= 1 && u < 2 ? Math.sin((u - 1) * Math.PI * 5) : 0;
      return pistolet(u < 1 ? a : doux((u - 1) * 5)) + op(u >= 1 ? 1 : 0, '<path d="M' + (236 + 22 * b) + ' 110H330" stroke="' + C + '" stroke-width="3"/><rect x="' + (232 + 22 * b) + '" y="103" width="34" height="14" rx="6" fill="' + R + '" stroke="' + C + '" stroke-width="1.5"/>') +
        op(u >= 1 ? (u - 1) * 4 : 0, T(210, 62, '500 coups', MID + GR)) + ok(170, 200, (u - 2.1) * 4);
    },
    function (u) { /* le carnet, puis les trois pages */
      if (u < 2) return carnet(60, 50, u * 4.4) + vis(246, 96, 90 * doux(u * 1.6), u < 1 ? 1 : 0, u < 1 ? '1 seul' : '') + op((u - 1) * 4, '<circle cx="246" cy="96" r="38" fill="none" stroke="' + R + '" stroke-width="4"/><path d="M219 123L273 69" stroke="' + R + '" stroke-width="4"/>');
      var v = (u - 2) * 5; return page(14, 58, 1, 'Visées', '', v) + page(122, 58, 2, 'Détente', '', v - .8) + page(230, 58, 3, 'Utiliser,', 'entretenir', v - 1.6);
    }
  ];
  /* met en avant le lien de la page dont on parle */
  var vu = -2;
  function avant(k) { if (k === vu) return; vu = k; L.forEach(function (a, i) { a.classList.toggle('pi-on', k === i || k === 9); }); }
  [-1, -1, 0, 1, 2, 9].forEach(function (k, i) { var f = D[i]; D[i] = function (u) { avant(k); return f(u); }; });
  window.MTS_TUTO(box, { titre: 'Voir et écouter la présentation', note: 'Dessins de principe. La voix se règle dans «\u00a0La voix\u00a0», en bas de page.', scenes: S, dessins: D });
})();
