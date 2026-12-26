/* Page Pardini : « À quoi sert chaque vis de détente ? » (K12 : CP, PT, PA, CA, TS), 6 langues.
   S'insère sous le dessin des vis (#pardini-vis-detente, js/reglages-marque.js) et se cache avec lui pour les SP et HP.
   À charger après js/reglages-marque.js et js/pardini-role-vis.js (styles .pv). Poids et courses : valeurs d'illustration. Voix : zone #pdT. */
(function () {
  'use strict';
  var fig = document.getElementById('pardini-vis-detente'), bK = document.getElementById('prK'), bP = document.getElementById('prP'); if (!fig || !bK || !bP) return;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  /* m : les trois moments ; chaque vis : n nom, r rôle, b deux boutons (↻, ↺), e effet de chaque sens, l limite. CA : pas de bouton. */
  var TX = {
    fr: { h: 'À quoi sert chaque vis de détente ?', i: 'Quand le doigt recule, la détente passe par trois moments. Chaque vis en change un seul aspect : une longueur ou un poids.',
      m: ['La bossette : course d’approche, avant de sentir l’appui.', 'Le second temps : le poids monte jusqu’au départ du coup.', 'Après le départ : le doigt finit sa course jusqu’au triggerstop.'],
      d: 'Le doigt recule la queue de détente', x: 'Course du doigt', y: 'Poids', dep: 'départ', min: 'minimum 500 g', pd: 'Point dur', vis: 'Vis', re: 'Revoir', a: 'À vous d’essayer', n: 'En pointillés, le réglage de départ. Courses et poids sont des valeurs d’illustration. Sur l’arme : un quart de tour à la fois, puis un contrôle au peson.',
      CP: { n: 'course de la bossette', r: 'La vis CP règle la longueur du premier moment : le chemin du doigt avant l’appui.', b: ['raccourcit', 'allonge'], e: ['Dans le sens horaire, la course raccourcit : le doigt arrive plus vite sur l’appui.', 'Dans le sens antihoraire, la course s’allonge : le doigt a plus de chemin avant l’appui.'], l: 'Limite : trop serrée, la détente ne raccroche plus.' },
      PT: { n: 'dureté de la bossette', r: 'La vis PT règle le poids du premier moment : la résistance sous le doigt pendant l’approche.', b: ['durcit', 'adoucit'], e: ['Dans le sens horaire, la bossette durcit : le doigt porte déjà une plus grande part du poids en arrivant sur l’appui.', 'Dans le sens antihoraire, la bossette s’adoucit : le doigt porte moins de poids en arrivant sur l’appui.'], l: 'Limite : le poids de départ change aussi, contrôlez-le au peson.' },
      PA: { n: 'poids du second temps', r: 'La vis PA règle le poids à ajouter, après l’appui, pour faire partir le coup.', b: ['augmente', 'diminue'], e: ['Dans le sens horaire, il faut presser plus fort pour le départ.', 'Dans le sens antihoraire, le coup part avec moins de poids. Ici, il passe sous le minimum : l’arme serait refusée au contrôle.'], l: 'Limite : jamais moins de 500 g au départ à 10 m.' },
      CA: { n: 'course d’accrochage', r: 'La vis CA règle la longueur du second temps : le petit chemin entre l’appui et le départ du coup.', e: ['Elle agit sur l’accrochage du mécanisme, qui retient le coup tant que vous n’avez pas pressé. C’est pour cela qu’on la laisse à un spécialiste.'], l: 'N’y touchez pas vous-même.' },
      TS: { n: 'triggerstop', r: 'La vis TS règle la butée qui arrête le doigt après le départ du coup.', b: ['raccourcit', 'allonge'], e: ['Dans le sens horaire, le doigt s’arrête plus tôt : il entraîne moins l’arme.', 'Dans le sens antihoraire, le doigt continue plus loin : il peut entraîner l’arme.'], l: 'Limite : trop serrée, le doigt bute avant le départ et le coup ne part plus.' } },
    en: { h: 'What does each trigger screw do?', i: 'As the finger moves back, the trigger goes through three moments. Each screw changes just one thing: a length or a weight.',
      m: ['The first stage: take-up travel, before you feel the stop.', 'The second stage: the weight builds until the shot breaks.', 'After the shot: the finger finishes its travel against the triggerstop.'],
      d: 'The finger moves the trigger back', x: 'Finger travel', y: 'Weight', dep: 'shot', min: 'minimum 500 g', pd: 'Pressure point', vis: 'Screw', re: 'Replay', a: 'Now you try', n: 'The dotted line is the starting setting. Travels and weights are illustrative values. On the pistol: a quarter turn at a time, then check with a test weight.',
      CP: { n: 'first stage travel', r: 'Screw CP sets the length of the first moment: how far the finger moves before the stop.', b: ['shortens', 'lengthens'], e: ['Clockwise, the travel gets shorter: the finger reaches the stop sooner.', 'Anticlockwise, the travel gets longer: the finger moves further before the stop.'], l: 'Limit: if it is too tight, the sear no longer re-engages.' },
      PT: { n: 'first stage weight', r: 'Screw PT sets the weight of the first moment: the resistance under the finger during take-up.', b: ['firmer', 'lighter'], e: ['Clockwise, the first stage gets firmer: the finger already carries more of the weight when it reaches the stop.', 'Anticlockwise, the first stage gets lighter: the finger carries less weight when it reaches the stop.'], l: 'Limit: the total trigger weight changes too, so check it with a test weight.' },
      PA: { n: 'second stage weight', r: 'Screw PA sets the weight you add, after the stop, to fire the shot.', b: ['increases', 'reduces'], e: ['Clockwise, you must squeeze harder to fire.', 'Anticlockwise, the shot breaks with less weight. Here it falls below the minimum: the pistol would be refused at equipment control.'], l: 'Limit: never less than 500 g trigger weight at 10 m.' },
      CA: { n: 'sear engagement travel', r: 'Screw CA sets the length of the second stage: the short travel between the stop and the shot.', e: ['It acts on the sear engagement, which holds the shot until you squeeze. That is why it is left to a specialist.'], l: 'Do not adjust it yourself.' },
      TS: { n: 'triggerstop', r: 'Screw TS sets the stop that halts the finger after the shot.', b: ['shortens', 'lengthens'], e: ['Clockwise, the finger stops sooner: it pulls the pistol less.', 'Anticlockwise, the finger travels further: it may pull the pistol.'], l: 'Limit: if it is too tight, the finger hits the stop first and the shot no longer fires.' } },
    de: { h: 'Wozu dient jede Abzugsschraube?', i: 'Wenn der Finger zurückgeht, durchläuft der Abzug drei Phasen. Jede Schraube ändert nur eine Sache: einen Weg oder ein Gewicht.',
      m: ['Der Vorzug: der Weg, bevor du den Druckpunkt spürst.', 'Die zweite Stufe: Das Gewicht steigt bis zur Schussauslösung.', 'Nach dem Schuss: Der Finger geht weiter bis zum Triggerstop.'],
      d: 'Der Finger zieht das Züngel zurück', x: 'Fingerweg', y: 'Gewicht', dep: 'Schuss', min: 'Minimum 500 g', pd: 'Druckpunkt', vis: 'Schraube', re: 'Noch einmal', a: 'Jetzt bist du dran', n: 'Gestrichelt: die Ausgangseinstellung. Wege und Gewichte sind Beispielwerte. An der Waffe: immer nur eine Vierteldrehung, dann mit dem Prüfgewicht kontrollieren.',
      CP: { n: 'Vorzugsweg', r: 'Die Schraube CP stellt die Länge der ersten Phase ein: den Fingerweg bis zum Druckpunkt.', b: ['verkürzt', 'verlängert'], e: ['Im Uhrzeigersinn wird der Weg kürzer: Der Finger erreicht den Druckpunkt früher.', 'Gegen den Uhrzeigersinn wird der Weg länger: Der Finger hat mehr Weg bis zum Druckpunkt.'], l: 'Grenze: Ist sie zu fest, rastet der Abzug nicht mehr ein.' },
      PT: { n: 'Vorzugsgewicht', r: 'Die Schraube PT stellt das Gewicht der ersten Phase ein: den Widerstand am Finger während des Vorzugs.', b: ['härter', 'weicher'], e: ['Im Uhrzeigersinn wird der Vorzug härter: Am Druckpunkt trägt der Finger schon einen größeren Teil des Gewichts.', 'Gegen den Uhrzeigersinn wird der Vorzug weicher: Am Druckpunkt trägt der Finger weniger Gewicht.'], l: 'Grenze: Auch das gesamte Abzugsgewicht ändert sich, mit dem Prüfgewicht kontrollieren.' },
      PA: { n: 'Gewicht der zweiten Stufe', r: 'Die Schraube PA stellt das Gewicht ein, das nach dem Druckpunkt bis zum Schuss dazukommt.', b: ['erhöht', 'verringert'], e: ['Im Uhrzeigersinn musst du für den Schuss stärker drücken.', 'Gegen den Uhrzeigersinn löst der Schuss mit weniger Gewicht aus. Hier liegt es unter dem Minimum: Die Waffe würde bei der Waffenkontrolle abgelehnt.'], l: 'Grenze: nie weniger als 500 g Abzugsgewicht auf 10 m.' },
      CA: { n: 'Weg der Abzugsüberdeckung', r: 'Die Schraube CA stellt die Länge der zweiten Stufe ein: den kurzen Weg vom Druckpunkt bis zum Schuss.', e: ['Sie wirkt auf die Abzugsüberdeckung, die den Schuss zurückhält, bis du abziehst. Deshalb überlässt man sie einem Fachmann.'], l: 'Nicht selbst verstellen.' },
      TS: { n: 'Triggerstop', r: 'Die Schraube TS stellt den Anschlag ein, der den Finger nach dem Schuss stoppt.', b: ['verkürzt', 'verlängert'], e: ['Im Uhrzeigersinn stoppt der Finger früher: Er zieht die Waffe weniger mit.', 'Gegen den Uhrzeigersinn geht der Finger weiter: Er kann die Waffe mitziehen.'], l: 'Grenze: Ist sie zu fest, stößt der Finger vor der Auslösung an und der Schuss löst nicht mehr aus.' } },
    es: { h: '¿Para qué sirve cada tornillo del disparador?', i: 'Cuando el dedo retrocede, el disparador pasa por tres momentos. Cada tornillo cambia una sola cosa: un recorrido o un peso.',
      m: ['El primer tiempo: el recorrido antes de notar el apoyo.', 'El segundo tiempo: el peso sube hasta que sale el disparo.', 'Después del disparo: el dedo termina su recorrido en el triggerstop.'],
      d: 'El dedo lleva atrás el disparador', x: 'Recorrido del dedo', y: 'Peso', dep: 'disparo', min: 'mínimo 500 g', pd: 'Punto duro', vis: 'Tornillo', re: 'Repetir', a: 'Ahora te toca a ti', n: 'En línea discontinua, el ajuste inicial. Recorridos y pesos son valores ilustrativos. En el arma: un cuarto de vuelta cada vez y luego un control con la pesa.',
      CP: { n: 'recorrido del primer tiempo', r: 'El tornillo CP ajusta la longitud del primer momento: el camino del dedo hasta el apoyo.', b: ['acorta', 'alarga'], e: ['En sentido horario, el recorrido se acorta: el dedo llega antes al apoyo.', 'En sentido antihorario, el recorrido se alarga: el dedo recorre más camino hasta el apoyo.'], l: 'Límite: demasiado apretado, el disparador ya no engancha.' },
      PT: { n: 'dureza del primer tiempo', r: 'El tornillo PT ajusta el peso del primer momento: la resistencia bajo el dedo durante el recorrido inicial.', b: ['endurece', 'suaviza'], e: ['En sentido horario, el primer tiempo se endurece: al llegar al apoyo, el dedo ya soporta una parte mayor del peso.', 'En sentido antihorario, el primer tiempo se suaviza: al llegar al apoyo, el dedo soporta menos peso.'], l: 'Límite: el peso total de disparo también cambia; contrólalo con la pesa.' },
      PA: { n: 'peso del segundo tiempo', r: 'El tornillo PA ajusta el peso que se añade, después del apoyo, para que salga el disparo.', b: ['aumenta', 'reduce'], e: ['En sentido horario, hay que presionar más para disparar.', 'En sentido antihorario, el disparo sale con menos peso. Aquí queda por debajo del mínimo: el arma sería rechazada en el control.'], l: 'Límite: nunca menos de 500 g de peso de disparo a 10 m.' },
      CA: { n: 'recorrido de enganche', r: 'El tornillo CA ajusta la longitud del segundo tiempo: el pequeño camino entre el apoyo y el disparo.', e: ['Actúa sobre el enganche del mecanismo, que retiene el disparo hasta que presionas. Por eso se deja a un especialista.'], l: 'No lo toques tú mismo.' },
      TS: { n: 'triggerstop', r: 'El tornillo TS ajusta el tope que detiene el dedo después del disparo.', b: ['acorta', 'alarga'], e: ['En sentido horario, el dedo se detiene antes: arrastra menos el arma.', 'En sentido antihorario, el dedo sigue más lejos: puede arrastrar el arma.'], l: 'Límite: demasiado apretado, el dedo topa antes de la salida y el disparo ya no sale.' } },
    it: { h: 'A che cosa serve ogni vite di scatto?', i: 'Quando il dito arretra, lo scatto passa per tre momenti. Ogni vite cambia una sola cosa: una corsa o un peso.',
      m: ['Il primo tempo: la corsa prima di sentire l’appoggio.', 'Il secondo tempo: il peso sale fino alla partenza del colpo.', 'Dopo il colpo: il dito finisce la corsa sul triggerstop.'],
      d: 'Il dito fa arretrare il grilletto', x: 'Corsa del dito', y: 'Peso', dep: 'colpo', min: 'minimo 500 g', pd: 'Punto duro', vis: 'Vite', re: 'Rivedi', a: 'Ora tocca a te', n: 'Tratteggiata, la regolazione iniziale. Corse e pesi sono valori illustrativi. Sull’arma: un quarto di giro alla volta, poi un controllo con il pesascatto.',
      CP: { n: 'corsa del primo tempo', r: 'La vite CP regola la lunghezza del primo momento: il percorso del dito fino all’appoggio.', b: ['accorcia', 'allunga'], e: ['In senso orario la corsa si accorcia: il dito arriva prima all’appoggio.', 'In senso antiorario la corsa si allunga: il dito fa più strada fino all’appoggio.'], l: 'Limite: troppo stretta, lo scatto non si riaggancia più.' },
      PT: { n: 'durezza del primo tempo', r: 'La vite PT regola il peso del primo momento: la resistenza sotto il dito durante la corsa iniziale.', b: ['indurisce', 'ammorbidisce'], e: ['In senso orario il primo tempo si indurisce: arrivato all’appoggio, il dito porta già una parte maggiore del peso.', 'In senso antiorario il primo tempo si ammorbidisce: arrivato all’appoggio, il dito porta meno peso.'], l: 'Limite: cambia anche il peso di sgancio totale, da controllare con il pesascatto.' },
      PA: { n: 'peso del secondo tempo', r: 'La vite PA regola il peso da aggiungere, dopo l’appoggio, per far partire il colpo.', b: ['aumenta', 'riduce'], e: ['In senso orario bisogna premere di più per far partire il colpo.', 'In senso antiorario il colpo parte con meno peso. Qui scende sotto il minimo: l’arma sarebbe rifiutata al controllo.'], l: 'Limite: mai meno di 500 g di peso di sgancio a 10 m.' },
      CA: { n: 'corsa di aggancio', r: 'La vite CA regola la lunghezza del secondo tempo: il breve percorso tra l’appoggio e la partenza del colpo.', e: ['Agisce sull’aggancio del meccanismo, che trattiene il colpo finché non premi. Per questo si lascia a uno specialista.'], l: 'Non toccarla da solo.' },
      TS: { n: 'triggerstop', r: 'La vite TS regola il fermo che arresta il dito dopo la partenza del colpo.', b: ['accorcia', 'allunga'], e: ['In senso orario il dito si ferma prima: trascina meno l’arma.', 'In senso antiorario il dito va più lontano: può trascinare l’arma.'], l: 'Limite: troppo stretta, il dito tocca il fermo prima della partenza e il colpo non parte più.' } },
    pt: { h: 'Para que serve cada parafuso do gatilho?', i: 'Quando o dedo recua, o gatilho passa por três momentos. Cada parafuso muda uma só coisa: um curso ou um peso.',
      m: ['O primeiro tempo: o curso antes de sentir o apoio.', 'O segundo tempo: o peso sobe até à partida do tiro.', 'Depois do tiro: o dedo acaba o curso no triggerstop.'],
      d: 'O dedo faz recuar o gatilho', x: 'Curso do dedo', y: 'Peso', dep: 'tiro', min: 'mínimo 500 g', pd: 'Ponto duro', vis: 'Parafuso', re: 'Rever', a: 'Agora é a tua vez', n: 'A tracejado, a afinação inicial. Cursos e pesos são valores ilustrativos. Na arma: um quarto de volta de cada vez, depois um controlo com o peso.',
      CP: { n: 'curso do primeiro tempo', r: 'O parafuso CP regula o comprimento do primeiro momento: o caminho do dedo até ao apoio.', b: ['encurta', 'alonga'], e: ['No sentido horário, o curso encurta: o dedo chega mais cedo ao apoio.', 'No sentido anti-horário, o curso alonga: o dedo percorre mais caminho até ao apoio.'], l: 'Limite: demasiado apertado, o gatilho já não engata.' },
      PT: { n: 'dureza do primeiro tempo', r: 'O parafuso PT regula o peso do primeiro momento: a resistência sob o dedo durante o curso inicial.', b: ['endurece', 'suaviza'], e: ['No sentido horário, o primeiro tempo endurece: ao chegar ao apoio, o dedo já suporta uma parte maior do peso.', 'No sentido anti-horário, o primeiro tempo suaviza: ao chegar ao apoio, o dedo suporta menos peso.'], l: 'Limite: o peso total de disparo também muda; controla-o com o peso.' },
      PA: { n: 'peso do segundo tempo', r: 'O parafuso PA regula o peso a acrescentar, depois do apoio, para o tiro partir.', b: ['aumenta', 'diminui'], e: ['No sentido horário, é preciso premir com mais força para o tiro partir.', 'No sentido anti-horário, o tiro parte com menos peso. Aqui fica abaixo do mínimo: a arma seria recusada no controlo.'], l: 'Limite: nunca menos de 500 g de peso de disparo a 10 m.' },
      CA: { n: 'curso de engate', r: 'O parafuso CA regula o comprimento do segundo tempo: o pequeno caminho entre o apoio e a partida do tiro.', e: ['Atua sobre o engate do mecanismo, que retém o tiro até premires. É por isso que se deixa a um especialista.'], l: 'Não lhe mexas tu mesmo.' },
      TS: { n: 'triggerstop', r: 'O parafuso TS regula o batente que para o dedo depois do tiro.', b: ['encurta', 'alonga'], e: ['No sentido horário, o dedo para mais cedo: arrasta menos a arma.', 'No sentido anti-horário, o dedo vai mais longe: pode arrastar a arma.'], l: 'Limite: demasiado apertado, o dedo bate no batente antes da partida e o tiro já não sai.' } }
  };
  var t = TX[LG] || TX.fr, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var R = '#e5473d', A = 'var(--acc,#12938a)', C = 'currentColor', K = ['#12938a', '#e08a1e', '#7d8896'], V = ['CP', 'PT', 'PA', 'CA', 'TS'];
  /* réglage de départ, puis écart pour ↻ et ↺ : l = longueurs des trois moments (px), w = poids de la bossette, p = poids ajouté (g) */
  var B = { l1: 90, l2: 42, l3: 66, w: 350, p: 200 };
  var E = { CP: ['l1', -45, 38], PT: ['w', 90, -45], PA: ['p', 90, -90], CA: ['l2', 0, 0], TS: ['l3', -46, 44] };
  var st = document.createElement('style');
  st.textContent = '.pd-m{list-style:none;padding:0;margin:.8rem 0}.pd-m li{display:flex;gap:.6rem;margin:.4rem 0}.pd-m b{flex:none;width:1.7em;height:1.7em;border-radius:50%;color:#fff;text-align:center;line-height:1.7em}.pd-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:1.2rem;align-items:center}.pd-g>*{min-width:0}.pd-g svg{display:block;width:100%;max-width:440px;margin:auto;font-family:inherit}.pv .pd-o .pr-b{flex:1 1 3.2rem;padding:.4rem}@media (min-width:760px){#pdT{min-height:10em}}';
  document.head.appendChild(st);
  var z = document.createElement('div'); z.className = 'pv'; z.id = 'role-des-vis-detente';
  z.innerHTML = '<h5>' + t.h + '</h5><p>' + t.i + '</p><ol class="pd-m">' + t.m.map(function (m, i) { return '<li><b style="background:' + ['#0e756e', '#a85f00', '#5b6673'][i] + '">' + (i + 1) + '</b><span>' + m + '</span></li>'; }).join('') + '</ol>' +
    '<div class="pv-c"><div class="pr-m pd-o">' + V.map(function (v) { return '<button type="button" class="pr-b" id="pd' + v + '" aria-label="' + t.vis + ' ' + v + ', ' + t[v].n + '">' + v + '</button>'; }).join('') + '</div><div class="pd-g"><svg id="pdS" viewBox="0 0 340 330" role="img"></svg><div><h5 id="pdH"></h5><p id="pdT" aria-live="polite" aria-atomic="true"></p><div class="pr-m" id="pdB"></div></div></div></div><p class="note">' + t.n + '</p><h5>' + t.a + '</h5>';
  fig.parentNode.insertBefore(z, fig.nextSibling);
  function $(i) { return document.getElementById(i); }
  function T(x, y, s, o) { return '<text x="' + x + '" y="' + y + '" font-size="14" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  function Y(g) { return 304 - g * .2; }
  function geo(g) { var a = 34 + g.l1, b = a + g.l2; return { a: a, b: b, c: b + g.l3, t: g.w + g.p }; }
  function courbe(g) { var k = geo(g); return 'M34 304L46 ' + Y(g.w * .93) + 'L' + k.a + ' ' + Y(g.w) + 'L' + k.b + ' ' + Y(k.t); }

  /* v : vis ; e : réglage courant ; u : position du doigt, de 0 à 1 ; rot : tour de la vis TS */
  function dessin(v, e, u) {
    var k = geo(e), k0 = geo(B), x = 34 + (k.c - 34) * u, s = T(4, 14, t.d, 'font-weight="700"'), lar = { CP: 0, PT: 0, PA: 1, CA: 1, TS: 2 }[v];
    /* le doigt, la queue de détente et la butée */
    s += '<path d="M34 30V96" stroke="' + C + '" stroke-dasharray="3 4" opacity=".5"/>';
    s += '<rect x="' + (x - 74) + '" y="50" width="70" height="28" rx="14" fill="#f0c9a8" stroke="' + C + '" stroke-width="1.5"/>';
    s += '<path d="M' + (x - 5) + ' 28q16 34 0 68h9q16 -34 0 -68Z" fill="' + A + '" stroke="' + C + '" stroke-width="1.5"/>';
    s += '<path d="M' + (k.c + 11) + ' 56H' + (k.c + 34) + 'V72H' + (k.c + 11) + 'Z" fill="' + (v === 'TS' ? R : 'none') + '" stroke="' + C + '" stroke-width="1.5"/>' + T(k.c + 23, 48, 'TS', 'text-anchor="middle" font-weight="700"');
    /* les trois moments */
    [[34, k.a], [k.a, k.b], [k.b, k.c]].forEach(function (q, i) { var on = i === lar; s += '<rect x="' + q[0] + '" y="106" width="' + Math.max(0, q[1] - q[0]) + '" height="22" fill="' + ['#0e756e', '#a85f00', '#5b6673'][i] + '" fill-opacity="' + (on ? 1 : .55) + '"' + (on ? ' stroke="' + C + '" stroke-width="2"' : '') + '/>' + (q[1] - q[0] > 14 ? T((q[0] + q[1]) / 2, 122, i + 1, 'text-anchor="middle" font-weight="700" style="fill:#fff"') : ''); });
    /* la courbe */
    s += '<path d="M' + k.a + ' 128V304M' + k.b + ' 128V304M' + k.c + ' 128V304" stroke="' + C + '" stroke-dasharray="2 4" opacity=".45"/>';
    s += '<path d="M34 146V304H334" fill="none" stroke="' + C + '"/>' + T(4, 144, t.y) + T(334, 324, t.x + ' →', 'text-anchor="end"');
    s += '<path d="M34 ' + Y(500) + 'H334" stroke="' + R + '" stroke-dasharray="4 4"/>' + T(334, Y(500) + 17, t.min, 'text-anchor="end"');
    s += '<path d="' + courbe(B) + 'M' + k0.b + ' ' + Y(k0.t) + 'V304" fill="none" stroke="' + C + '" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>';
    s += '<path d="' + courbe(e) + '" fill="none" stroke="' + A + '" stroke-width="4" stroke-linejoin="round"/><path d="M' + k.b + ' ' + Y(k.t) + 'V304H' + k.c + '" fill="none" stroke="' + A + '" stroke-width="2.5"/>';
    s += T(k.b + 8, Math.min(Y(k.t), Y(500)) - 8, t.dep, 'font-weight="700" style="paint-order:stroke;stroke:var(--bg,#e9ecf0);stroke-width:4px"');
    /* le point dur */
    if (t.pd) s += '<circle cx="' + k.a + '" cy="' + Y(e.w) + '" r="8" fill="#ffd60a" stroke="' + C + '" stroke-width="2"/>' + T(Math.max(k.a - 6, 106, t.pd.length * 8 + 8), Y(e.w) - 14, t.pd, 'text-anchor="end" font-weight="700" style="paint-order:stroke;stroke:var(--bg,#e9ecf0);stroke-width:4px"');
    /* ce que la vis change : une flèche de longueur ou de hauteur */
    var f = '<path fill="none" stroke="' + R + '" stroke-width="3" d="', h = { CP: [34, k.a], CA: [k.a, k.b], TS: [k.b, k.c] }[v], w = { PT: [k.a - 14, 304, Y(e.w)], PA: [k.b + 0, Y(e.w), Y(k.t)] }[v];
    if (h) { var yy = v === 'CP' ? 290 : 282; s += f + 'M' + h[0] + ' ' + yy + 'H' + h[1] + 'M' + h[0] + ' ' + (yy - 7) + 'v14M' + h[1] + ' ' + (yy - 7) + 'v14"/>'; }
    else s += f + 'M' + w[0] + ' ' + w[1] + 'V' + w[2] + 'M' + (w[0] - 7) + ' ' + w[1] + 'h14M' + (w[0] - 7) + ' ' + w[2] + 'h14"/>';
    /* le doigt sur la courbe */
    var y; if (x <= 46) y = e.w * .93 * (x - 34) / 12; else if (x <= k.a) y = e.w * (.93 + .07 * (x - 46) / (k.a - 46)); else if (x <= k.b) y = e.w + e.p * (x - k.a) / (k.b - k.a || 1); else y = 0;
    s += '<circle cx="' + x + '" cy="' + Y(y) + '" r="7" fill="' + R + '" stroke="#fff"/>';
    $('pdS').innerHTML = s;
  }
  var n = 0, cur = { l1: B.l1, l2: B.l2, l3: B.l3, w: B.w, p: B.p };
  function doux(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function jouer(v, i, anime) {
    var me = ++n, o = t[v], t0 = null, but = { l1: B.l1, l2: B.l2, l3: B.l3, w: B.w, p: B.p }, de = cur;
    if (i >= 0) but[E[v][0]] += E[v][1 + i];
    [].forEach.call($('pdB').children, function (b, j) { if (o.b) b.setAttribute('aria-pressed', j === i); });
    $('pdT').textContent = o.r + ' ' + (i < 0 ? o.e[0] : o.e[i]) + ' ' + o.l;
    function mix(a) { var r = {}; for (var c in but) r[c] = de[c] + (but[c] - de[c]) * a; cur = r; return r; }
    if (!anime || still) { dessin(v, mix(1), 0); return; }
    (function pas(q) {
      if (me !== n) return; if (t0 === null) t0 = q; var s = (q - t0) / 1000;
      dessin(v, mix(doux(s / 1)), Math.max(0, Math.min(1, (s - 1.3) / 3)));
      if (s < 4.4) requestAnimationFrame(pas);
    })(performance.now());
  }
  function choisir(v, anime) {
    var o = t[v]; V.forEach(function (k) { $('pd' + k).setAttribute('aria-pressed', k === v); });
    $('pdH').textContent = t.vis + ' ' + v + ' · ' + o.n; $('pdS').setAttribute('aria-label', t.vis + ' ' + v + ', ' + o.n + '. ' + t.x + ', ' + t.y);
    $('pdB').innerHTML = o.b ? o.b.map(function (b, i) { return '<button type="button" class="pr-b">' + (i ? '↺ ' : '↻ ') + b + '</button>'; }).join('') : '<button type="button" class="pr-b">▶ ' + t.re + '</button>';
    [].forEach.call($('pdB').children, function (b, i) { b.onclick = function () { jouer(v, o.b ? i : -1, 1); }; });
    jouer(v, o.b ? 0 : -1, anime);
  }
  V.forEach(function (v) { $('pd' + v).onclick = function () { choisir(v, 1); }; });
  choisir('CP');
  bK.addEventListener('click', function () { z.style.display = ''; }); bP.addEventListener('click', function () { n++; z.style.display = 'none'; });
})();
