/* Page Pardini : « À quoi servent ces deux vis ? » (vis 2 hauteur, vis 1 latéral), 6 langues.
   S'insère sous le premier titre de l'animation (js/reglages-marque.js, à charger avant).
   Trois étapes : la hausse bouge, le tireur réaligne et le canon change de direction, l'impact suit.
   Exemple chiffré : 9 mm = 5 clics de 1,8 mm (K12 à 10 m). Angles exagérés, c'est écrit sous le dessin. Voix : zones #pvT2 et #pvT1. */
(function () {
  'use strict';
  var h = document.querySelector('#pardini-anim h4'); if (!h) return;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  /* p : [étiquette du bouton, texte lu] pour ↻ puis ↺ ; b : bords de la cible et de la vue */
  var TX = {
    fr: { h: 'À quoi servent ces deux vis ?', i: 'La hausse est l’organe de visée arrière, celui qui porte le cran. Les vis 1 et 2 ne touchent pas au canon : elles déplacent seulement la hausse. Mais quand vous replacez le guidon dans le cran, c’est toute l’arme qui change de direction.',
      r: 'À retenir : l’impact suit la hausse. Hausse plus basse, impact plus bas ; hausse à droite, impact à droite.', vis: 'Vis', s: ['La hausse bouge', 'Vous réalignez : le canon suit', 'L’impact se déplace'], cote: 'vue de côté', dessus: 'vue de dessus', oeil: 'ligne de visée',
      v2: { t: 'elle règle la hauteur', b: ['haut', 'bas'], p: [['Impacts trop hauts', 'Impacts trop hauts : tournez la vis 2 dans le sens horaire. La hausse descend. Vous réalignez le guidon dans le cran : le bout du canon baisse. L’impact descend.'], ['Impacts trop bas', 'Impacts trop bas : tournez la vis 2 dans le sens antihoraire. La hausse monte. Vous réalignez le guidon dans le cran : le bout du canon se relève. L’impact monte.']] },
      v1: { t: 'elle règle le côté', b: ['gauche', 'droite'], p: [['Impacts à gauche', 'Impacts trop à gauche : tournez la vis 1 dans le sens horaire. La hausse va à droite. Vous réalignez le guidon dans le cran : le canon pointe plus à droite. L’impact va à droite.'], ['Impacts à droite', 'Impacts trop à droite : tournez la vis 1 dans le sens antihoraire. La hausse va à gauche. Vous réalignez le guidon dans le cran : le canon pointe plus à gauche. L’impact va à gauche.']] },
      ex: ' Exemple : 9 mm d’écart à 10 m, c’est 5 clics.', n: 'Les mouvements et les angles sont très exagérés pour être visibles. Tirez cinq plombs avant de régler : on corrige un groupement, pas un coup isolé.', a: 'À vous d’essayer' },
    en: { h: 'What are these two screws for?', i: 'The rear sight is the one with the notch. Screws 1 and 2 do not touch the barrel: they only move the rear sight. But when you bring the front sight back into the notch, the whole pistol changes direction.',
      r: 'Remember: the shot follows the rear sight. Rear sight lower, shot lower; rear sight to the right, shot to the right.', vis: 'Screw', s: ['The rear sight moves', 'You realign: the barrel follows', 'The shot moves'], cote: 'side view', dessus: 'top view', oeil: 'line of sight',
      v2: { t: 'it sets the height', b: ['high', 'low'], p: [['Shots too high', 'Shots too high: turn screw 2 clockwise. The rear sight goes down. You realign the front sight in the notch: the muzzle drops. The shot goes down.'], ['Shots too low', 'Shots too low: turn screw 2 anticlockwise. The rear sight goes up. You realign the front sight in the notch: the muzzle rises. The shot goes up.']] },
      v1: { t: 'it sets the side', b: ['left', 'right'], p: [['Shots to the left', 'Shots too far left: turn screw 1 clockwise. The rear sight moves right. You realign the front sight in the notch: the barrel points further right. The shot moves right.'], ['Shots to the right', 'Shots too far right: turn screw 1 anticlockwise. The rear sight moves left. You realign the front sight in the notch: the barrel points further left. The shot moves left.']] },
      ex: ' Example: 9 mm off at 10 m means 5 clicks.', n: 'Movements and angles are greatly exaggerated so you can see them. Fire five pellets before adjusting: you correct a group, not a single shot.', a: 'Now you try' },
    de: { h: 'Wozu dienen diese beiden Schrauben?', i: 'Die Kimme ist der hintere Teil der Visierung, der mit dem Ausschnitt. Die Schrauben 1 und 2 verändern den Lauf nicht: Sie verschieben nur die Kimme. Sobald du aber das Korn wieder in den Ausschnitt bringst, ändert die ganze Waffe ihre Richtung.',
      r: 'Merke: Der Treffer folgt der Kimme. Kimme tiefer, Treffer tiefer; Kimme nach rechts, Treffer nach rechts.', vis: 'Schraube', s: ['Die Kimme bewegt sich', 'Neu ausrichten: Der Lauf folgt', 'Der Treffer wandert'], cote: 'Seitenansicht', dessus: 'Draufsicht', oeil: 'Visierlinie',
      v2: { t: 'sie stellt die Höhe ein', b: ['hoch', 'tief'], p: [['Treffer zu hoch', 'Treffer zu hoch: Schraube 2 im Uhrzeigersinn drehen. Die Kimme geht nach unten. Du richtest das Korn wieder in der Kimme aus: Die Mündung senkt sich. Der Treffer wandert nach unten.'], ['Treffer zu tief', 'Treffer zu tief: Schraube 2 gegen den Uhrzeigersinn drehen. Die Kimme geht nach oben. Du richtest das Korn wieder in der Kimme aus: Die Mündung hebt sich. Der Treffer wandert nach oben.']] },
      v1: { t: 'sie stellt die Seite ein', b: ['links', 'rechts'], p: [['Treffer links', 'Treffer zu weit links: Schraube 1 im Uhrzeigersinn drehen. Die Kimme geht nach rechts. Du richtest das Korn wieder in der Kimme aus: Der Lauf zeigt weiter nach rechts. Der Treffer wandert nach rechts.'], ['Treffer rechts', 'Treffer zu weit rechts: Schraube 1 gegen den Uhrzeigersinn drehen. Die Kimme geht nach links. Du richtest das Korn wieder in der Kimme aus: Der Lauf zeigt weiter nach links. Der Treffer wandert nach links.']] },
      ex: ' Beispiel: 9 mm Abweichung auf 10 m sind 5 Klicks.', n: 'Bewegungen und Winkel sind stark übertrieben, damit man sie sieht. Vor dem Verstellen fünf Schüsse abgeben: Man korrigiert eine Schussgruppe, keinen einzelnen Schuss.', a: 'Jetzt bist du dran' },
    es: { h: '¿Para qué sirven estos dos tornillos?', i: 'El alza es el elemento de puntería trasero, el que lleva la muesca. Los tornillos 1 y 2 no tocan el cañón: solo desplazan el alza. Pero cuando vuelves a colocar el punto de mira en la muesca, toda el arma cambia de dirección.',
      r: 'Para recordar: el impacto sigue al alza. Alza más baja, impacto más bajo; alza a la derecha, impacto a la derecha.', vis: 'Tornillo', s: ['El alza se mueve', 'Realineas: el cañón la sigue', 'El impacto se desplaza'], cote: 'vista lateral', dessus: 'vista desde arriba', oeil: 'línea de mira',
      v2: { t: 'ajusta la altura', b: ['alto', 'bajo'], p: [['Impactos altos', 'Impactos demasiado altos: gira el tornillo 2 en sentido horario. El alza baja. Realineas el punto de mira en la muesca: la boca del cañón baja. El impacto baja.'], ['Impactos bajos', 'Impactos demasiado bajos: gira el tornillo 2 en sentido antihorario. El alza sube. Realineas el punto de mira en la muesca: la boca del cañón sube. El impacto sube.']] },
      v1: { t: 'ajusta la lateralidad', b: ['izquierda', 'derecha'], p: [['Impactos a la izquierda', 'Impactos demasiado a la izquierda: gira el tornillo 1 en sentido horario. El alza va a la derecha. Realineas el punto de mira en la muesca: el cañón apunta más a la derecha. El impacto va a la derecha.'], ['Impactos a la derecha', 'Impactos demasiado a la derecha: gira el tornillo 1 en sentido antihorario. El alza va a la izquierda. Realineas el punto de mira en la muesca: el cañón apunta más a la izquierda. El impacto va a la izquierda.']] },
      ex: ' Ejemplo: 9 mm de desvío a 10 m son 5 clics.', n: 'Los movimientos y los ángulos están muy exagerados para que se vean. Tira cinco balines antes de ajustar: se corrige una agrupación, no un disparo aislado.', a: 'Ahora te toca a ti' },
    it: { h: 'A che cosa servono queste due viti?', i: 'La tacca di mira è l’organo di mira posteriore, quello con l’intaglio. Le viti 1 e 2 non toccano la canna: spostano soltanto la tacca di mira. Ma quando riporti il mirino nell’intaglio, è tutta l’arma che cambia direzione.',
      r: 'Da ricordare: il colpo segue la tacca di mira. Tacca più bassa, colpo più basso; tacca a destra, colpo a destra.', vis: 'Vite', s: ['La tacca di mira si muove', 'Riallinei: la canna la segue', 'Il colpo si sposta'], cote: 'vista laterale', dessus: 'vista dall’alto', oeil: 'linea di mira',
      v2: { t: 'regola l’altezza', b: ['alto', 'basso'], p: [['Colpi troppo alti', 'Colpi troppo alti: gira la vite 2 in senso orario. La tacca di mira scende. Riallinei il mirino nell’intaglio: la volata si abbassa. Il colpo scende.'], ['Colpi troppo bassi', 'Colpi troppo bassi: gira la vite 2 in senso antiorario. La tacca di mira sale. Riallinei il mirino nell’intaglio: la volata si alza. Il colpo sale.']] },
      v1: { t: 'regola il lato', b: ['sinistra', 'destra'], p: [['Colpi a sinistra', 'Colpi troppo a sinistra: gira la vite 1 in senso orario. La tacca di mira va a destra. Riallinei il mirino nell’intaglio: la canna punta più a destra. Il colpo va a destra.'], ['Colpi a destra', 'Colpi troppo a destra: gira la vite 1 in senso antiorario. La tacca di mira va a sinistra. Riallinei il mirino nell’intaglio: la canna punta più a sinistra. Il colpo va a sinistra.']] },
      ex: ' Esempio: 9 mm di scarto a 10 m sono 5 clic.', n: 'I movimenti e gli angoli sono molto esagerati per renderli visibili. Spara cinque pallini prima di regolare: si corregge una rosata, non un colpo isolato.', a: 'Ora tocca a te' },
    pt: { h: 'Para que servem estes dois parafusos?', i: 'A alça é o aparelho de pontaria traseiro, o que tem o entalhe. Os parafusos 1 e 2 não mexem no cano: apenas deslocam a alça. Mas quando voltas a colocar a mira no entalhe, é toda a arma que muda de direção.',
      r: 'A reter: o impacto segue a alça. Alça mais baixa, impacto mais baixo; alça à direita, impacto à direita.', vis: 'Parafuso', s: ['A alça mexe-se', 'Realinhas: o cano segue-a', 'O impacto desloca-se'], cote: 'vista de lado', dessus: 'vista de cima', oeil: 'linha de mira',
      v2: { t: 'regula a altura', b: ['alto', 'baixo'], p: [['Impactos altos', 'Impactos demasiado altos: roda o parafuso 2 no sentido horário. A alça desce. Realinhas a mira no entalhe: a boca do cano baixa. O impacto desce.'], ['Impactos baixos', 'Impactos demasiado baixos: roda o parafuso 2 no sentido anti-horário. A alça sobe. Realinhas a mira no entalhe: a boca do cano sobe. O impacto sobe.']] },
      v1: { t: 'regula o lado', b: ['esquerda', 'direita'], p: [['Impactos à esquerda', 'Impactos demasiado à esquerda: roda o parafuso 1 no sentido horário. A alça vai para a direita. Realinhas a mira no entalhe: o cano aponta mais para a direita. O impacto vai para a direita.'], ['Impactos à direita', 'Impactos demasiado à direita: roda o parafuso 1 no sentido anti-horário. A alça vai para a esquerda. Realinhas a mira no entalhe: o cano aponta mais para a esquerda. O impacto vai para a esquerda.']] },
      ex: ' Exemplo: 9 mm de desvio a 10 m são 5 cliques.', n: 'Os movimentos e os ângulos estão muito exagerados para serem visíveis. Dispara cinco chumbos antes de afinar: corrige-se um agrupamento, não um tiro isolado.', a: 'Agora é a tua vez' }
  };
  var t = TX[LG] || TX.fr, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var R = '#e5473d', A = 'var(--acc,#12938a)', C = 'currentColor';
  var st = document.createElement('style');
  st.textContent = '.pv h5{font-size:1.05rem;margin:1.2rem 0 .5rem}.pv-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:1.2rem;margin:1rem 0}.pv-c{min-width:0;border:1px solid var(--line,#cdd3da);border-radius:12px;padding:.8rem}.pv-c h5{margin-top:0}.pv-c svg{display:block;width:100%;max-width:400px;margin:auto;font-family:inherit}.pv .pr-m .pr-b{flex:1 1 45%}.pv-k{border-left:4px solid ' + A + ';padding:.5rem .8rem;font-weight:700}.pv-t{margin:.8rem 0 0}@media (min-width:760px){.pv-t{min-height:9em}}';
  document.head.appendChild(st);
  var z = document.createElement('div'); z.className = 'pv'; z.id = 'role-des-vis';
  function carte(v) {
    var o = t['v' + v];
    return '<div class="pv-c"><h5>' + t.vis + ' ' + v + (LG === 'fr' ? ' : ' : ': ') + o.t + '</h5><div class="pr-m">' + o.p.map(function (p, i) { return '<button type="button" class="pr-b" id="pvB' + v + i + '">' + p[0] + ' <span aria-hidden="true">' + (i ? '↺' : '↻') + '</span></button>'; }).join('') + '</div><svg id="pvS' + v + '" viewBox="0 0 340 440" role="img" aria-label="' + t.vis + ' ' + v + ', ' + o.t + '. ' + t.s.join('. ') + '"></svg><p class="pv-t" id="pvT' + v + '" aria-live="polite" aria-atomic="true"></p></div>';
  }
  z.innerHTML = '<h5>' + t.h + '</h5><p>' + t.i + '</p><p class="pv-k">' + t.r + '</p><div class="pv-g">' + carte(2) + carte(1) + '</div><p class="note">' + t.n + '</p><h5>' + t.a + '</h5>';
  h.parentNode.insertBefore(z, h.nextSibling);
  if (h.parentNode.getAttribute('data-partie') === 'detente') z.style.display = 'none'; /* page de la détente : seuls les styles servent */

  function T(x, y, s, o) { return '<text x="' + x + '" y="' + y + '" font-size="14" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  function titre(n, y, s) { return '<circle cx="12" cy="' + (y - 5) + '" r="11" fill="#0e756e"/>' + T(12, y, n, 'text-anchor="middle" font-weight="700" style="fill:#fff"') + T(30, y, s, 'font-weight="700"'); }
  function fl(x, y, a, c) { return '<path d="M0 0L-10 -5V5Z" fill="' + c + '" transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"/>'; }

  /* v : vis ; d : +1 = ↻ (hausse vers le bas ou la droite), -1 = ↺ ; a, b, c : avancement de chaque étape, de 0 à 1 */
  function dessin(v, d, a, b, c) {
    var H = v === 2, o = t['v' + v], m = 13 * d * a, g = 13 * d * b, s = '';
    /* 1. la vis et la visée du tireur */
    s += titre(1, 18, t.s[0]);
    s += '<circle cx="62" cy="82" r="25" fill="' + A + '" fill-opacity=".2" stroke="' + C + '" stroke-width="1.5"/><path d="M44 82H80" stroke="' + C + '" stroke-width="5" transform="rotate(' + (150 * d * a) + ' 62 82)"/>';
    s += '<g transform="translate(62 82) scale(' + d + ' 1)"><path d="M-25 -25A35.4 35.4 0 0 1 25 -25" fill="none" stroke="' + R + '" stroke-width="3"/>' + fl(29, -20, 50, R) + '</g>' + T(62, 130, t.vis + ' ' + v, 'text-anchor="middle" font-weight="700"');
    var bl = 'M160 78H214V100H246V78H300V122H160Z';
    s += '<path d="' + bl + '" fill="none" stroke="' + C + '" stroke-dasharray="3 4" opacity=".6"/><path d="' + bl + '" fill="' + A + '" fill-opacity=".45" stroke="' + C + '" stroke-width="1.5" transform="translate(' + (H ? '0 ' + m : m + ' 0') + ')"/>';
    s += '<rect x="221" y="78" width="18" height="21" fill="' + C + '" transform="translate(' + (H ? '0 ' + g : g + ' 0') + ')"/>';
    s += H ? '<path d="M318 ' + (100 - 16 * d) + 'V' + (100 + 12 * d) + '" stroke="' + R + '" stroke-width="3"/>' + fl(318, 100 + 20 * d, 90 * d, R) : '<path d="M' + (230 - 18 * d) + ' 58H' + (230 + 14 * d) + '" stroke="' + R + '" stroke-width="3"/>' + fl(230 + 22 * d, 58, d > 0 ? 0 : 180, R);
    /* 2. le pistolet, de côté (vis 2) ou de dessus (vis 1) */
    var L = H ? 194 : 222, F = H ? 220 : 222, ry = H ? F - m * b : F - m * b, an = Math.atan2(F - ry, 140) * 180 / Math.PI, yb = F + (F - ry) / 140 * 75;
    s += titre(2, 164, t.s[1]);
    s += '<path d="M10 ' + L + 'H312" stroke="' + C + '" stroke-dasharray="6 5" opacity=".75"/>' + '<path d="M312 178V272" stroke="' + C + '" stroke-width="4"/>';
    s += '<g transform="translate(85 ' + ry + ') rotate(' + an + ')">';
    if (H) s += '<path d="M-20 -7H160V7H45L38 14H20L10 46H-16L-8 10L-20 7Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="1.5"/><path d="M136 -7V-26H144V-7Z" fill="' + C + '"/><path d="M-5 -7V' + (-26 + m) + 'H5V-7Z" fill="' + A + '" stroke="' + C + '" stroke-width="1.5"/>';
    else s += '<path d="M-20 -12H60V-7H160V7H60V12H-20Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="1.5"/><path d="M118 -2.5H146V2.5H118Z" fill="' + C + '"/><path d="M-5 -24H5V-4H-5ZM-5 4H5V24H-5Z" transform="translate(0 ' + m + ')" fill="' + A + '" stroke="' + C + '" stroke-width="1.5"/>';
    s += '</g>';
    s += '<path d="M' + 250 + ' ' + (F + (F - ry) / 140 * 25) + 'L300 ' + (yb) + '" stroke="' + R + '" stroke-width="2.5" stroke-dasharray="5 4"/>' + fl(309, yb + (F - ry) / 140 * 9, an, R);
    s += T(300, 176, o.b[0], 'text-anchor="end"') + T(300, 272, o.b[1], 'text-anchor="end"') + T(8, H ? 186 : 186, t.oeil) + T(H ? 130 : 8, H ? 266 : 288, H ? t.cote : t.dessus, 'font-style="italic"');
    /* 3. la cible, zoom sur le centre : 2,6 px par mm, écart de 9 mm */
    var k = 9 * 2.6 * d, u = 1 - c, dep = H ? [0, -k] : [-k, 0], sh = [dep[0] * u, dep[1] * u];
    s += titre(3, 316, t.s[2]) + '<circle cx="170" cy="380" r="57" fill="#23272d"/>' + [57, 35.8, 15].map(function (r) { return '<circle cx="170" cy="380" r="' + r + '" fill="none" stroke="#c9ced4"/>'; }).join('');
    function gr(q, f) { return '<g transform="translate(' + (170 + q[0]) + ' ' + (380 + q[1]) + ')">' + [[-5, -4], [5, -3], [1, 5]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" ' + f + '/>'; }).join('') + '</g>'; }
    s += gr(dep, 'fill="none" stroke="#fff" stroke-dasharray="2 2"') + gr(sh, 'fill="' + R + '" stroke="#fff"');
    s += H ? T(236, 345, o.b[0]) + T(236, 425, o.b[1]) : T(104, 385, o.b[0], 'text-anchor="end"') + T(236, 385, o.b[1]);
    document.getElementById('pvS' + v).innerHTML = s;
  }
  function doux(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  [2, 1].forEach(function (v) {
    var n = 0, bt = [0, 1].map(function (i) { return document.getElementById('pvB' + v + i); });
    function choisir(i, anime) {
      var me = ++n, d = i ? -1 : 1, t0 = null;
      bt.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i); });
      document.getElementById('pvT' + v).textContent = t['v' + v].p[i][1] + t.ex;
      if (!anime || still) { dessin(v, d, 1, 1, 1); return; }
      (function pas(q) {
        if (me !== n) return; if (t0 === null) t0 = q; var e = (q - t0) / 1000;
        dessin(v, d, doux((e - .4) / 1.2), doux((e - 2.1) / 1.4), doux((e - 4) / 1));
        if (e < 5.1) requestAnimationFrame(pas);
      })(performance.now());
    }
    bt.forEach(function (b, i) { b.onclick = function () { choisir(i, 1); }; });
    choisir(0);
  });
  if (location.hash === '#role-des-vis') { z.style.scrollMarginTop = '130px'; z.scrollIntoView(); }
})();
