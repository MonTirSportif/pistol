/* Page « Mes clics de réglage » : combien de clics pour une zone ? (français d'abord ; traductions à venir)
   Conteneurs : <div id="clics-zones"></div> (l'outil) et <div id="clics-zones-anim"></div> (l'animation parlée, à charger après js/tuto-anime.js).
   Une zone = la distance d'un cercle au suivant. Clics = zones x taille d'une zone / valeur d'un clic.
   La cible et la valeur d'un clic restent les mêmes que dans le calculateur en mm de la page (champs rcT et rcV).
   Voix : js/voix-commune.js (zone #czOut) ; l'animation a sa propre voix. */
(function () {
  'use strict';
  var C = 'currentColor', A = 'var(--mts-lien,var(--acc,#2c6fb7))', R = '#e5473d', V = '#1f8a4c';
  function $(i) { return document.getElementById(i); }
  function fr(n, d) { return String(+n.toFixed(d === undefined ? 1 : d)).replace('.', ','); }
  function pl(n, m) { return n + ' ' + m + (n > 1 ? 's' : ''); }
  function zo(n) { return fr(n) + ' zone' + (n >= 2 ? 's' : ''); }
  /* espaces insécables : ponctuation, unités, signes du calcul */
  function ins(t) { return t.replace(/ (?=[:;?!÷×=])/g, '\u00a0').replace(/([÷×]) /g, '$1\u00a0').replace(/(\d) (?=mm|m\b|clic|zone|mètre|millim)/g, '$1\u00a0'); }
  function arr(x) { return Math.round(x + 1e-9); }

  /* ================= l'outil ================= */
  /* ten : diamètre du 10 ; z : une zone, en mm ; noir : diamètre du visuel ; der : dernière zone ; rc : la même cible dans le calculateur en mm */
  var CI = {
    p10: { n: 'Pistolet 10 m', ten: 11.5, z: 8, noir: 59.5, der: 1, rc: 'p10' },
    p25: { n: 'Pistolet 25 m précision', ten: 50, z: 25, noir: 200, der: 1, rc: 'p50' },
    v25: { n: 'Pistolet 25 m vitesse', ten: 100, z: 40, noir: 500, der: 5, rc: 'vo' },
    p50: { n: 'Pistolet 50 m', ten: 50, z: 25, noir: 200, der: 1, rc: 'p50' },
    c10: { n: 'Carabine 10 m', ten: .5, z: 2.5, noir: 30.5, der: 1, rc: 'c10' },
    c50: { n: 'Carabine 50 m', ten: 10.4, z: 8, noir: 112.4, der: 1, rc: 'c50' }
  };
  /* mêmes valeurs que les pages marque-pardini.html et marque-steyr.html ; vis : [trop haut, trop bas, trop à droite, trop à gauche] */
  var PV = ['vis de hauteur, sens horaire ↻', 'vis de hauteur, sens antihoraire ↺', 'vis latérale, sens antihoraire ↺', 'vis latérale, sens horaire ↻'];
  var SV = ['vis de hauteur, vers H', 'vis de hauteur, vers T', 'vis latérale, vers R', 'vis latérale, vers L'];
  var AR = {
    k12: { n: 'Pardini K12 (10 m)', c: ['p10'], v: 1.8, vis: PV }, sp: { n: 'Pardini SP ou HP (25 m)', c: ['p25', 'v25'], v: 5, vis: PV },
    fpm: { n: 'Pardini FPM (50 m)', c: ['p50'], v: 8, vis: PV }, st: { n: 'Steyr (10 m)', c: ['p10'], v: 1.2, vis: SV }
  };
  function outil(box) {
    var K = 'mts-clics-zones', m = {}; try { m = JSON.parse(localStorage.getItem(K) || '{}') || {}; } catch (e) {}
    var rt = $('rcT'), rv = $('rcV'), arme = AR[m.arme] ? m.arme : '', cible = CI[m.cible] ? m.cible : 'p10', val = m.val && typeof m.val === 'object' ? m.val : {};
    var x = 0, y = 0, suit = false, film = 0, bouge = null, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function opts(o) { return Object.keys(o).map(function (k) { return '<option value="' + k + '">' + o[k].n + '</option>'; }).join(''); }
    box.innerHTML = '<div class="card"><div class="row"><label class="cz-l">Mon arme<select id="czA"><option value="">Autre arme</option>' + opts(AR) + '</select></label><label>Cible<select id="czC">' + opts(CI) + '</select></label>' +
      '<label>Valeur d’un clic (mm à la cible)<input id="czV" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 1,5"></label></div><p class="cz-une" id="czUne" aria-live="polite"></p></div>' +
      '<div class="grid"><div class="card"><p style="margin:0 0 .5rem"><b>1. Où est le centre de votre groupement ?</b> Touchez la cible, ou comptez avec les flèches : une demi-zone par appui.</p>' +
      '<svg id="czSvg" viewBox="-110 -110 220 220" role="img"></svg><div class="cz-pad"><button type="button" data-x="0" data-y="1" aria-label="Une demi-zone plus haut">↑ Haut</button><button type="button" data-x="0" data-y="-1" aria-label="Une demi-zone plus bas">↓ Bas</button><button type="button" data-x="-1" data-y="0" aria-label="Une demi-zone plus à gauche">← Gauche</button><button type="button" data-x="1" data-y="0" aria-label="Une demi-zone plus à droite">→ Droite</button></div></div>' +
      '<div class="card out"><p style="margin:0"><b>2. Les clics à donner</b></p><div id="czOut" aria-live="polite"></div><div class="cz-act"><button type="button" id="czFilm" class="primary">▶ Voir les clics</button><button type="button" id="czRaz">Remettre au centre</button></div></div></div>' +
      '<div class="card"><p style="margin:0 0 .5rem"><b>Mon aide-mémoire</b></p><div id="czTab"></div></div>';
    var sv = $('czSvg'), out = $('czOut'), sa = $('czA'), sc = $('czC'), iv = $('czV');
    function lire(e) { var n = parseFloat(String(e.value).replace(/\s/g, '').replace(',', '.')); return n > 0 && isFinite(n) ? n : 0; }
    function garder() { try { localStorage.setItem(K, JSON.stringify({ arme: arme, cible: cible, val: val })); } catch (e) {} }
    function ray() { var c = CI[cible]; return c.ten / 2 + (10 - c.der) * c.z; }
    function maxi() { return Math.floor(ray() / CI[cible].z * 2) / 2; }
    function dessin(px, py, txt) {
      var c = CI[cible], k = 100 / ray(), noir = c.noir / 2 * k, h = '<rect x="-110" y="-110" width="220" height="220" rx="8" fill="#f3efe6"/><circle r="' + noir + '" fill="#1b2430"/>', n, r, i;
      for (n = c.der; n <= 10; n++) { r = (c.ten / 2 + (10 - n) * c.z) * k; h += '<circle r="' + Math.max(r, .8) + '" fill="none" stroke="' + (r <= noir + .1 ? '#fff' : '#1b2430') + '" stroke-width=".6"/>'; if (n < 9) h += '<text x="' + (-r + c.z * k / 2) + '" y="2.6" font-size="7.5" text-anchor="middle" fill="' + (r <= noir + .1 ? '#fff' : '#1b2430') + '">' + n + '</text>'; }
      var X = px * c.z * k, Y = -py * c.z * k, pas = c.z * k;
      /* le chemin, zone par zone : un trait d'équerre par zone */
      if (px || py) {
        h += '<path d="M' + X + ' ' + Y + 'V0H0" fill="none" stroke="#ffd60a" stroke-width="2.4" stroke-linejoin="round"/>';
        for (i = 1; i <= Math.abs(py) + 1e-6; i++) h += '<path d="M' + (X - 4) + ' ' + (Y + (py > 0 ? 1 : -1) * i * pas) + 'h8" stroke="#ffd60a" stroke-width="2"/>';
        for (i = 1; i <= Math.abs(px) + 1e-6; i++) h += '<path d="M' + (X - (px > 0 ? 1 : -1) * i * pas) + ' -4v8" stroke="#ffd60a" stroke-width="2"/>';
      }
      h += '<circle r="2" fill="' + V + '" stroke="#fff" stroke-width=".8"/>';
      [[-4, -3], [4, -2], [-2, 4], [3, 4], [0, 0]].forEach(function (p) { h += '<circle cx="' + (X + p[0]) + '" cy="' + (Y + p[1]) + '" r="3" fill="' + R + '" stroke="#fff" stroke-width=".7"/>'; });
      if (txt) h += '<rect x="-104" y="-106" width="208" height="21" rx="6" fill="#1b2430" stroke="#fff"/><text y="-91" font-size="12" font-weight="700" text-anchor="middle" fill="#fff">' + txt + '</text>';
      sv.innerHTML = h;
    }
    function calcul() { var v = val[cible] || 0, z = CI[cible].z, a = Math.abs(y) * z, b = Math.abs(x) * z; return { v: v, z: z, a: a, b: b, h: v ? arr(a / v) : 0, d: v ? arr(b / v) : 0 }; }
    function cote() {
      var L = []; if (y) L.push(zo(Math.abs(y)) + ' trop ' + (y > 0 ? 'haut' : 'bas')); if (x) L.push(zo(Math.abs(x)) + ' trop à ' + (x > 0 ? 'droite' : 'gauche'));
      return L.join(' et ');
    }
    function resultat() {
      var r = calcul(), c = CI[cible], g = AR[arme];
      sv.setAttribute('aria-label', 'Cible ' + c.n + ' : groupement ' + (cote() || 'au centre'));
      $('czUne').innerHTML = r.v ? 'Une zone = ' + fr(r.z) + ' mm = <b>' + fr(r.z / r.v) + ' clic' + (r.z / r.v >= 2 ? 's' : '') + '</b>' : 'Une zone = ' + fr(r.z) + ' mm. <b>Indiquez la valeur d’un clic</b> : elle est dans la notice de votre arme, ou se mesure avec le <a href="#calibrage">calibrage</a>.';
      $('czFilm').disabled = !r.v || !(r.h || r.d);
      if (r.v) {
        var li = [.5, 1, 1.5, 2, 3, 4].map(function (n) { return '<tr><td>' + fr(n) + '</td><td>' + fr(n * r.z) + ' mm</td><td><b>' + arr(n * r.z / r.v) + '</b></td></tr>'; }).join('');
        $('czTab').innerHTML = '<div class="tbl-wrap"><table class="tbl" style="min-width:0;width:100%"><caption>' + (g ? g.n.replace(/ \(.*/, '') + ', ' : '') + c.n.toLowerCase() + ', un clic = ' + fr(r.v, 2) + ' mm</caption><thead><tr><th scope="col">Zones</th><th scope="col">Écart</th><th scope="col">Clics</th></tr></thead><tbody>' + li + '</tbody></table></div>';
      } else $('czTab').innerHTML = '<p class="muted">Le tableau s’affiche dès que la valeur d’un clic est connue.</p>';
      if (!x && !y) { out.innerHTML = '<p class="muted">Le groupement est au centre : rien à régler.</p>'; return; }
      var h = '<p style="margin:.4rem 0 0">' + ins('Groupement ' + cote()) + '.</p>';
      if (!r.v) { out.innerHTML = h + '<p><b>Indiquez la valeur d’un clic</b> pour obtenir le nombre de clics.</p>'; return; }
      function bloc(t, n, e, q, sens, vis) { return '<div><span class="muted">' + t + '</span><b>' + (n ? pl(n, 'clic') : '0 clic') + '</b>' + (n ? sens + (vis ? '<br><span class="muted">' + vis + '</span>' : '') : e ? 'moins d’un demi-clic d’écart' : 'rien à changer') + '</div>'; }
      h += '<div class="big">' + bloc('Hausse', r.h, y, 0, y > 0 ? 'vers le <strong>bas</strong> ↓' : 'vers le <strong>haut</strong> ↑', g && g.vis[y > 0 ? 0 : 1]) + bloc('Dérive', r.d, x, 0, x > 0 ? 'vers la <strong>gauche</strong> ←' : 'vers la <strong>droite</strong> →', g && g.vis[x > 0 ? 2 : 3]) + '</div><p class="muted">Le calcul :</p><ul class="cz-calc">';
      [['Hauteur', y, r.a, r.h], ['Côté', x, r.b, r.d]].forEach(function (l) { if (l[1]) h += '<li>' + l[0] + ' : ' + zo(Math.abs(l[1])) + ' × ' + fr(r.z) + ' mm = ' + fr(l[2], 2) + ' mm ; ' + fr(l[2], 2) + ' ÷ ' + fr(r.v, 2) + ' = ' + fr(l[2] / r.v) + ', donc ' + pl(l[3], 'clic') + '.</li>'; });
      out.innerHTML = ins(h + '</ul>');
    }
    function stop() { film++; clearTimeout(bouge); $('czFilm').textContent = '▶ Voir les clics'; $('czFilm').setAttribute('aria-pressed', 'false'); suit = false; }
    function tout() { stop(); dessin(x, y); resultat(); }
    /* le groupement revient au centre, clic par clic : la hauteur, puis le côté */
    function jouer() {
      if (suit) { tout(); return; }
      var r = calcul(), i = 0, n = r.h + r.d, me; if (!n) return; stop(); suit = true; me = film; $('czFilm').textContent = '■ Arrêter'; $('czFilm').setAttribute('aria-pressed', 'true');
      if (still) i = n - 1;
      var d = Math.max(110, Math.min(450, 7000 / n));
      (function pas() {
        if (me !== film) return; var a = Math.min(i, r.h), b = i - a, q = r.v / r.z;
        dessin(x - (x > 0 ? 1 : -1) * b * q * (x ? 1 : 0), y - (y > 0 ? 1 : -1) * a * q * (y ? 1 : 0), i === 0 ? 'Départ' : i <= r.h ? 'Hausse : clic ' + a + ' sur ' + r.h : 'Dérive : clic ' + b + ' sur ' + r.d);
        if (i < n) { i++; bouge = setTimeout(pas, i === 1 || i === r.h + 1 ? 800 : d); return; }
        bouge = setTimeout(function () { if (me !== film) return; dessin(x - (x > 0 ? 1 : -1) * r.d * q * (x ? 1 : 0), y - (y > 0 ? 1 : -1) * r.h * q * (y ? 1 : 0), 'Réglé en ' + pl(n, 'clic')); $('czFilm').textContent = '↺ Revoir les clics'; $('czFilm').setAttribute('aria-pressed', 'false'); suit = false; }, 900);
      })();
    }
    /* la valeur et la cible sont partagées avec le calculateur en mm */
    var lien = false;
    function versRc() {
      if (!rt || !rv || lien) return; lien = true; var c = CI[cible].rc;
      if (rt.value !== c) { rt.value = c; rt.dispatchEvent(new Event('change')); }
      if (val[cible] && lire(rv) !== val[cible]) { rv.value = fr(val[cible], 2); rv.dispatchEvent(new Event('input')); }
      lien = false;
    }
    function champs() { sa.value = arme; sc.value = cible; iv.value = val[cible] ? fr(val[cible], 2) : ''; }
    function borne() { var M = maxi(); x = Math.max(-M, Math.min(M, x)); y = Math.max(-M, Math.min(M, y)); }
    function depuisRc() { if (lien) return; var c = rt.value, v = lire(rv); if (CI[cible].rc !== c) cible = Object.keys(CI).filter(function (k) { return CI[k].rc === c; })[0]; if (v) val[cible] = v; if (arme && (AR[arme].c.indexOf(cible) < 0 || AR[arme].v !== val[cible])) arme = ''; borne(); champs(); garder(); tout(); }
    sa.addEventListener('change', function () { arme = sa.value; var g = AR[arme]; if (g) { if (g.c.indexOf(cible) < 0) cible = g.c[0]; g.c.forEach(function (c) { val[c] = g.v; }); } borne(); champs(); garder(); versRc(); tout(); });
    sc.addEventListener('change', function () { cible = sc.value; if (arme && AR[arme].c.indexOf(cible) < 0) arme = ''; if (arme) val[cible] = AR[arme].v; if (!val[cible]) { try { var o = JSON.parse(localStorage.getItem('mts-clics') || '{}')[CI[cible].rc]; if (o > 0 && CI[cible].rc !== 'p50') val[cible] = o; } catch (e) {} } borne(); champs(); garder(); versRc(); tout(); });
    iv.addEventListener('input', function () { var v = lire(iv); if (v) val[cible] = v; else delete val[cible]; if (arme && v !== AR[arme].v) { arme = ''; sa.value = ''; } garder(); versRc(); tout(); });
    if (rt && rv) { rt.addEventListener('change', depuisRc); rv.addEventListener('input', depuisRc); var cal = $('rcCalc'); if (cal) cal.addEventListener('click', depuisRc); }
    box.querySelector('.cz-pad').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; x = Math.round((x + b.getAttribute('data-x') / 2) * 10) / 10; y = Math.round((y + b.getAttribute('data-y') / 2) * 10) / 10; borne(); tout(); });
    sv.addEventListener('click', function (e) { var p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var q = p.matrixTransform(sv.getScreenCTM().inverse()), u = CI[cible].z * 100 / ray(); x = Math.round(q.x / u * 10) / 10 || 0; y = Math.round(-q.y / u * 10) / 10 || 0; borne(); tout(); });
    $('czRaz').addEventListener('click', function () { x = 0; y = 0; tout(); }); $('czFilm').addEventListener('click', jouer);
    window.addEventListener('pagehide', stop);
    /* départ : la cible et la valeur du calculateur en mm, si elles sont déjà connues */
    if (rt && CI[cible].rc !== rt.value) { cible = Object.keys(CI).filter(function (k) { return CI[k].rc === rt.value; })[0] || 'p10'; }
    if (rv && lire(rv)) val[cible] = lire(rv);
    if (arme && (AR[arme].c.indexOf(cible) < 0 || AR[arme].v !== val[cible])) arme = '';
    x = 1; y = 2; borne(); champs(); tout();
  }
  if ($('clics-zones')) outil($('clics-zones'));

  /* ================= l'animation parlée ================= */
  var ba = $('clics-zones-anim'); if (!ba || !window.MTS_TUTO) return;
  function lim(a) { return Math.max(0, Math.min(1, a)); }
  function doux(a) { a = lim(a); return a * a * (3 - 2 * a); }
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function T(a, b, s, o) { return '<text x="' + a + '" y="' + b + '" font-size="15" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', GD = 'text-anchor="middle" font-weight="700" style="font-size:20px" ';
  function ok(a, b, k) { return op(k, '<circle cx="' + a + '" cy="' + b + '" r="16" fill="' + V + '"/><path d="M' + (a - 7) + ' ' + b + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function plomb(a, b, r) { return '<circle cx="' + a + '" cy="' + b + '" r="' + (r || 6) + '" fill="' + R + '" stroke="#fff" stroke-width="1.5"/>'; }
  function fl(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="#ffd60a" stroke-width="4" stroke-linecap="round"/>'; }
  /* la cible, centre (cx, cy) ; une zone = 26 unités */
  var Z = 26, CX = 116, CY = 122;
  function fond() {
    var s = '<rect x="4" y="10" width="224" height="216" rx="8" fill="#f3efe6"/><circle cx="' + CX + '" cy="' + CY + '" r="' + (Z * 3.72) + '" fill="#1b2430"/>', i;
    for (i = 0; i < 4; i++) s += '<circle cx="' + CX + '" cy="' + CY + '" r="' + (Z * (.72 + i)) + '" fill="none" stroke="#fff" stroke-width="1.2"/>';
    ['9', '8', '7'].forEach(function (n, k) { s += '<text x="' + (CX - Z * (1.22 + k)) + '" y="' + (CY + 5) + '" font-size="14" text-anchor="middle" fill="#fff">' + n + '</text>'; });
    return s + '<circle cx="' + CX + '" cy="' + CY + '" r="3" fill="' + V + '" stroke="#fff"/>';
  }
  function groupe(zx, zy) { var a = CX + zx * Z, b = CY - zy * Z; return [[-6, -5], [6, -4], [-4, 6], [5, 6], [0, 0]].map(function (p) { return plomb(a + p[0], b + p[1], 4.5); }).join(''); }
  /* une zone agrandie : 8 mm entre deux cercles, un clic = 1,8 mm */
  var X0 = 50, MM = 30;
  function regle(n, u) {
    var s = '<rect x="4" y="34" width="332" height="96" rx="8" fill="#1b2430"/><path d="M' + X0 + ' 40V124M' + (X0 + 8 * MM) + ' 40V124" stroke="#fff" stroke-width="3"/><path d="M' + X0 + ' 146V160M' + (X0 + 8 * MM) + ' 146V160M' + X0 + ' 153H' + (X0 + 8 * MM) + '" stroke="' + C + '" stroke-width="2"/>' + T(X0 + 4 * MM, 178, 'Une zone = 8 mm', MID + GR), i;
    for (i = 1; i <= 5; i++) { var a = lim(n - i + 1); if (a > 0) { var g = X0 + (i - 1) * 1.8 * MM, w = 1.8 * MM * a; if (i === 5) w = Math.min(w, .8 * MM); s += '<rect x="' + (g + 1) + '" y="100" width="' + Math.max(0, w - 2) + '" height="18" rx="3" fill="#ffd60a"' + (i === 5 ? ' fill-opacity=".55"' : '') + '/>' + (a === 1 && i < 5 ? '<text x="' + (g + .9 * MM) + '" y="114" font-size="14" font-weight="700" text-anchor="middle" fill="#1b2430">' + i + '</text>' : ''); } }
    return s + plomb(X0 + Math.min(8, n * 1.8) * MM, 74, 8) + (u || '');
  }
  function cadre(b, l1, l2, a) { return op(a, '<rect x="236" y="' + b + '" width="100" height="66" rx="8" fill="' + A + '" fill-opacity=".12" stroke="' + A + '" stroke-width="2"/>' + T(286, b + 25, l1, MID) + T(286, b + 52, l2, GD)); }

  var D = [
    function (u) { /* sécurité */
      var c = doux(u * 2 - .4);
      return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/><path d="M92 124q2 22 22 20q10 -4 8 -20" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M101 124q6 8 1 15" fill="none" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/><path d="M58 104H112V97H58Z" fill="' + A + '" stroke="' + C + '" stroke-width="2" transform="rotate(' + (-52 * c) + ' 58 104)"/><path d="M304 62V158" stroke="' + C + '" stroke-width="5"/>' +
        op(u * 3, '<path d="M234 110H' + (234 + 48 * doux(u * 1.6)) + '" stroke="' + R + '" stroke-width="3"/><path d="M292 110l-11 -6v12z" fill="' + R + '"/>') + ok(170, 200, (u - .75) * 5);
    },
    function (u) { /* une zone */
      if (u < 2) { var a = doux(u * 1.6 - .3), x1 = CX + Z * .72; return fond() + fl(x1, CY, x1 + Z * a, CY) + op(u * 4 - 2, '<path d="M' + (x1 + Z / 2) + ' ' + (CY - 6) + 'L246 62" stroke="#8a94a3" stroke-width="1.5"/>') + op(u * 4 - 2, T(286, 54, 'une zone', MID + GR)) + op((u - 1) * 4, T(286, 84, '8 mm', GD) + T(286, 106, 'à 10 m', MID)); }
      return [['Pistolet 10 m', 8, 0], ['25 m précision, 50 m', 25, .1], ['25 m vitesse', 40, .45]].map(function (l, i) { var a = doux((u - 2 - l[2]) * 4), b = 34 + i * 66; return T(20, b, l[0], GR) + '<rect x="20" y="' + (b + 9) + '" width="' + (l[1] * 5.6 * a) + '" height="22" rx="4" fill="' + A + '"/>' + op(a * 2 - 1, T(28 + l[1] * 5.6, b + 26, l[1] + ' mm', GR)); }).join('');
    },
    function (u) { /* un clic, une zone */
      if (u < 1) return regle(doux(u * 1.8 - .3), op((u - .45) * 4, T(170, 212, 'Un clic = 1,8 mm', GD)));
      if (u < 2) return regle(1 + lim((u - 1) * 1.25) * 3, T(170, 212, pl(1 + Math.floor(lim((u - 1) * 1.25) * 3 + 1e-6), 'clic'), GD));
      return regle(4 + .444 * doux((u - 2) * 3), op((u - 2.3) * 4, T(170, 212, '8 ÷ 1,8 = 4,4 clics', GD)));
    },
    function (u) { /* compter les zones */
      var gx = CX + Z, gy = CY - 2 * Z, s = fond(), a = doux((u - 1) * 1.8 - .1), b = doux((u - 2) * 1.8 - .1), i;
      if (u >= 1) { s += fl(gx, gy, gx, gy + 2 * Z * a); for (i = 1; i <= 2; i++) if (a >= i / 2) s += '<path d="M' + (gx - 6) + ' ' + (gy + i * Z) + 'h12" stroke="#ffd60a" stroke-width="3"/>'; }
      if (u >= 2) s += fl(gx, CY, gx - Z * b, CY);
      s += groupe(1, 2) + (u < 1 ? op(u * 3 - .8, '<circle cx="' + gx + '" cy="' + gy + '" r="17" fill="none" stroke="#ffd60a" stroke-width="3"/>') + op(u * 3 - .8, T(286, 74, 'le centre', MID + GR)) : '');
      return s + cadre(36, 'Hauteur', zo(2), (u - 1.5) * 4) + cadre(122, 'Côté', zo(1), (u - 2.5) * 4);
    },
    function (u) { /* le calcul */
      function ligne(b, t, z, mm, e, n, a) { return op(a * 4, T(14, b, t, GR) + T(14, b + 26, z + ' × 8 mm = ' + mm + ' mm')) + op(a * 4 - 1.4, T(14, b + 50, mm + ' ÷ 1,8 = ' + e)) + op(a * 4 - 2.6, '<rect x="222" y="' + (b + 4) + '" width="106" height="50" rx="10" fill="' + A + '" fill-opacity=".12" stroke="' + A + '" stroke-width="2"/>' + T(275, b + 36, pl(n, 'clic'), GD)); }
      return ligne(36, 'Hauteur : 2 zones', 2, 16, '8,9', 9, u) + (u >= 1 ? ligne(120, 'Côté : 1 zone', 1, 8, '4,4', 4, u - 1) : '') + (u >= 2 ? op((u - 2) * 4, T(170, 212, '8,9 → 9 et 4,4 → 4', GD)) : '');
    },
    function (u) { /* les clics */
      var a = u < 1 ? Math.floor(lim(u * 1.25 - .15) * 9 + 1e-6) : 9, b = u < 1 ? 0 : u < 2 ? Math.floor(lim((u - 1) * 1.25 - .15) * 4 + 1e-6) : 4;
      return fond() + groupe(1 - b * 1.8 / 8, 2 - a * 1.8 / 8) + cadre(28, 'Hausse ↓', a + ' / 9', 1) + (u >= 1 ? cadre(106, 'Dérive ←', b + ' / 4', (u - 1) * 5) : '') + ok(286, 204, (u - 2.2) * 4);
    }
  ];
  var S = [
    ['Sécurité d’abord', ['Avant de toucher aux vis, déchargez l’arme et gardez le canon vers les cibles.']],
    ['Une zone, qu’est-ce que c’est ?', ['Une zone, c’est la distance d’un cercle au suivant.', 'Au pistolet à 10 mètres, une zone mesure 8 millimètres.', 'Sur la cible de précision, à 25 et 50 mètres, elle mesure 25 millimètres. Sur la cible de vitesse, 40 millimètres.']],
    ['Combien de clics pour une zone ?', ['Un clic déplace toujours l’impact de la même distance. Dans notre exemple, 1,8 millimètre à 10 mètres.', 'Avançons clic par clic. Après 4 clics, la zone est presque franchie.', '8 divisé par 1,8 : une zone vaut 4,4 clics.']],
    ['Comptez les zones', ['Repérez le centre du groupement, pas un coup isolé.', 'En hauteur, comptez les zones jusqu’au centre de la cible. Ici, 2 zones trop haut.', 'Faites pareil sur le côté. Ici, 1 zone trop à droite.']],
    ['Calculez les clics', ['En hauteur : 2 fois 8, 16 millimètres. 16 divisé par 1,8, cela fait 8,9 : donnez 9 clics.', 'Sur le côté : 8 divisé par 1,8, cela fait 4,4 : donnez 4 clics.', 'Arrondissez au clic le plus proche, une fois le calcul fini.']],
    ['Donnez les clics', ['La hauteur d’abord : 9 clics, hausse vers le bas. Le groupement descend.', 'Le côté ensuite : 4 clics, hausse vers la gauche. Le groupement va à gauche.', 'Tirez cinq coups de contrôle, puis notez les clics dans votre carnet.']]
  ];
  window.MTS_TUTO(ba, { titre: 'Des zones aux clics, en 5 étapes', note: 'Exemple : pistolet à 10 m, un clic = 1,8 mm. La voix se règle dans « La voix », en bas de page.', scenes: S.map(function (s) { return [ins(s[0]), s[1].map(ins)]; }), dessins: D });
})();
