/* Page « Régler son pistolet » : l'animation parlée « Trop haut : je règle ? ». Conteneur : <div id="trop-haut-anim"></div>. À charger après js/tuto-anime.js.
   Textes par langue dans TX (français d'abord ; ajouter en, de, es, it, pt : mêmes scènes, même nombre de phrases) ; sans texte dans la langue de la page, rien ne s'affiche.
   mots : les étiquettes du dessin. Le sens de la vis dépend de l'arme : la flèche est une illustration. */
(function () {
  'use strict';
  var box = document.getElementById('trop-haut-anim'); if (!box || !window.MTS_TUTO) return;
  var TX = { fr: {
    titre: 'Trop haut : je règle ? L’animation, avec la voix', note: 'Dessins de principe. La voix se règle dans « La voix », en bas de page.',
    mots: { vis: 'Hauteur', q: 'Je règle ?', ap: 'l’appui', mu: 'la munition', la: 'le lâcher', cinq: '5 coups' },
    scenes: [
      ['Sécurité d’abord', ['Avant tout réglage, déchargez l’arme et gardez le canon vers les cibles.']],
      ['Trop haut !', ['Un impact trop haut. Je tourne la vis ?', 'Pas encore ! Un seul coup ne dit rien.']],
      ['Tirez cinq coups', ['Tirez d’abord cinq coups, sans rien changer.', 'Puis regardez où sont les impacts.']],
      ['Serrés mais décalés', ['Les impacts sont serrés, mais décalés : réglez la hausse.', 'Tournez la vis, clic après clic. Son sens dépend de votre arme : voyez la page de votre marque.', 'Tirez cinq nouveaux coups : le groupement est revenu au centre.']],
      ['Dispersés', ['Les impacts sont dispersés : ne touchez pas aux visées.', 'Vérifiez l’appui, la munition et le lâcher.']],
      ['Un seul à côté', ['Quatre impacts groupés, un seul à côté.', 'Ignorez-le : on ne règle jamais sur un seul coup.']],
      ['À retenir', ['Cinq coups d’abord, la vis ensuite.', 'Et vous, combien de coups tirez-vous avant de régler ?']]] } };
  var x = TX[(document.documentElement.lang || 'fr').slice(0, 2)]; if (!x) return;
  var m = x.mots, C = 'currentColor', A = 'var(--acc,#12938a)', R = '#e5473d', V = '#1f8a4c', NO = '#23272d', J = '#ffd23f', X0 = 106, Y0 = 118;
  function lim(a) { return Math.max(0, Math.min(1, a)); }
  function doux(a) { a = lim(a); return a * a * (3 - 2 * a); }
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function T(a, b, s, o) { return '<text x="' + a + '" y="' + b + '" text-anchor="middle" font-size="16.5" font-weight="700" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  function ok(a, b, k) { return op(k, '<circle cx="' + a + '" cy="' + b + '" r="19" fill="' + V + '"/><path d="M' + (a - 8) + ' ' + b + 'l6 7l11 -13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(a, b, k) { return op(k, '<circle cx="' + a + '" cy="' + b + '" r="19" fill="' + R + '"/><path d="M' + (a - 7) + ' ' + (b - 7) + 'l14 14m0 -14l-14 14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'); }
  function cible() { return '<rect x="6" y="18" width="200" height="200" rx="5" fill="#f8f5ea" stroke="#8b8b8b"/>' + [88, 74, 60].map(function (r) { return '<circle cx="' + X0 + '" cy="' + Y0 + '" r="' + r + '" fill="none" stroke="#7b828b"/>'; }).join('') + '<circle cx="' + X0 + '" cy="' + Y0 + '" r="46" fill="' + NO + '"/>' + [32, 18, 6].map(function (r) { return '<circle cx="' + X0 + '" cy="' + Y0 + '" r="' + r + '" fill="none" stroke="#aab0b8"/>'; }).join(''); }
  function trou(p, a) { return op(a, '<circle cx="' + (X0 + p[0]) + '" cy="' + (Y0 + p[1]) + '" r="7" fill="' + J + '" stroke="' + NO + '" stroke-width="2.5"/>'); }
  function trous(L, f) { return L.map(function (p, i) { return trou(p, f ? f(i) : 1); }).join(''); }
  function cerne(a, b, r, k) { k = doux(k); var l = 2 * Math.PI * r; return k <= 0 ? '' : '<circle cx="' + (X0 + a) + '" cy="' + (Y0 + b) + '" r="' + r + '" fill="none" stroke="' + R + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + l * k + ' ' + l + '" transform="rotate(-90 ' + (X0 + a) + ' ' + (Y0 + b) + ')"/>'; }
  function vis(a, b, r, rot, nom) { return '<circle cx="' + a + '" cy="' + b + '" r="' + r + '" fill="' + A + '" fill-opacity=".22" stroke="' + C + '" stroke-width="2.5"/><path d="M' + (a - r * .7) + ' ' + b + 'H' + (a + r * .7) + '" stroke="' + C + '" stroke-width="6" transform="rotate(' + rot + ' ' + a + ' ' + b + ')"/>' + (nom ? T(a, b + r + 24, nom) : ''); }
  function sens(a, b, k) { return op(k, '<path d="M' + (a - 32) + ' ' + (b - 34) + 'A46 46 0 0 1 ' + (a + 32) + ' ' + (b - 34) + '" fill="none" stroke="' + R + '" stroke-width="4"/><path d="M' + (a + 41) + ' ' + (b - 23) + 'L' + (a + 23) + ' ' + (b - 30) + 'L' + (a + 38) + ' ' + (b - 43) + 'Z" fill="' + R + '"/>'); }
  function compte(n) { var s = ''; for (var i = 0; i < 5; i++) s += '<circle cx="' + (232 + i * 21) + '" cy="126" r="8" fill="' + (n > i ? J : 'none') + '" stroke="' + C + '" stroke-width="2"/>'; return s; }
  /* pictos : crosse sur un sac, plomb, détente */
  function pic(i, k) {
    var y = 46 + i * 66, d = [
      '<path d="M218 ' + (y - 16) + 'h44v9h-24l-4 14h-13l3 -14l-6 -3Z" fill="' + A + '" fill-opacity=".3" stroke="' + C + '" stroke-width="2"/><path d="M214 ' + (y + 20) + 'q0 -13 14 -13h20q14 0 14 13Z" fill="#c9a227" stroke="' + C + '" stroke-width="2"/>',
      '<path d="M218 ' + (y - 15) + 'q14 9 22 9q4 -8 11 -8q12 3 12 14q0 11 -12 14q-7 0 -11 -8q-8 0 -22 9Z" fill="#9aa5b1" stroke="' + C + '" stroke-width="2"/>',
      '<path d="M214 ' + (y - 18) + 'h50M220 ' + (y - 18) + 'q-2 38 20 38q20 -2 18 -38" fill="none" stroke="' + C + '" stroke-width="3"/><path d="M242 ' + (y - 17) + 'q-10 12 1 28" fill="none" stroke="' + R + '" stroke-width="6" stroke-linecap="round"/>'][i];
    return op(k, '<g transform="translate(34 0)">' + d + '</g><text x="' + 273 + '" y="' + (y + 38) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + C + '">' + [m.ap, m.mu, m.la][i] + '</text>');
  }
  var HAUT = [[2, -62], [-9, -54], [11, -53], [-2, -45], [13, -65]], CENTRE = HAUT.map(function (p) { return [p[0], p[1] + 56]; }), EPARS = [[-52, -48], [44, -60], [62, 22], [-30, 46], [14, -14]], SEUL = [[-9, -7], [8, -10], [-3, 9], [12, 7], [62, -56]];
  x.dessins = [
    function (u) { var c = doux(u * 2.2); /* arme déchargée, canon vers la cible */
      return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M92 124q2 22 22 20q10 -4 8 -20" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M214 104V94H224V104ZM42 104V92H54V104Z" fill="' + C + '"/>' +
        op(c, '<path d="M236 110H' + (240 + 52 * c) + '" stroke="' + A + '" stroke-width="4"/><path d="M' + (302 - 8 * (1 - c)) + ' 110l-13 -7v14Z" fill="' + A + '"/>') + '<path d="M318 66V154" stroke="' + C + '" stroke-width="6"/><circle cx="318" cy="110" r="7" fill="' + R + '"/>' + ok(150, 200, (u - .55) * 5); },
    function (u) { var s = cible() + trou(HAUT[0], 1) + cerne(2, -62, 19, u * 2);
      return s + vis(272, 112, 34, 20 + (u < 1 ? 14 * Math.sin(lim(u) * 6.28) : 0), m.vis) + op(u < 1 ? (u - .45) * 5 : 1 - (u - 1) * 5, T(272, 44, m.q)) + non(272, 38, (u - 1.1) * 6); },
    function (u) { var n = u >= 1 ? 5 : 1 + Math.floor(lim((u - .1) / .8) * 4 + .001);
      return cible() + trous(HAUT, function (i) { return i < n ? 1 : 0; }) + T(274, 92, m.cinq) + compte(n) + (u > 1 ? cerne(3, -56, 31, (u - 1) * 2) : ''); },
    function (u) { var k = u < 1 ? 0 : u < 2 ? Math.floor(lim((u - 1.05) / .8) * 4 + .001) : 4, f = u < 2 ? 1 : 1 - (u - 2) * 5;
      return cible() + op(f, trous(HAUT)) + (u < 1 ? cerne(3, -56, 31, u * 2) : '') + (u >= 2 ? trous(CENTRE, function (i) { return (u - 2.2 - i * .09) * 8; }) : '') + vis(272, 128, 34, 20 + 45 * k, m.vis) + sens(272, 128, u < 1 ? (u - .5) * 4 : u < 2 ? 1 : f) + ok(272, 48, (u - 2.72) * 7); },
    function (u) { return cible() + trous(EPARS) + (u < 1 ? vis(272, 112, 34, 20, m.vis) + non(272, 38, (u - .45) * 6) : [0, 1, 2].map(function (i) { return pic(i, (u - 1.12 - i * .24) * 6); }).join('')); },
    function (u) { return cible() + SEUL.map(function (p, i) { return trou(p, i < 4 ? 1 : 1 - .7 * lim((u - 1.3) * 3)); }).join('') + (u < 1 ? cerne(62, -56, 17, (u - .4) * 2.2) : op((u - 1.1) * 6, '<path d="M' + (X0 + 48) + ' ' + (Y0 - 42) + 'l28 -28" stroke="' + R + '" stroke-width="5" stroke-linecap="round"/>')) + vis(272, 112, 34, 20, m.vis) + non(272, 38, (u - 1.35) * 6); },
    function (u) { var n = 1 + Math.floor(lim(u / .5) * 4 + .001); return cible() + trous(CENTRE, function (i) { return i < n ? 1 : 0; }) + T(274, 50, m.cinq) + '<g transform="translate(0 -52)">' + compte(n) + '</g>' + op((u - .5) * 6, vis(272, 142, 34, 20 + 45 * doux((u - .6) * 3), m.vis)); }
  ];
  window.MTS_TUTO(box, x);
})();
