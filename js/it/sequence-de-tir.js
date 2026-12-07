/* Ma séquence de tir / Ma séquence d’exercice — MonTirSportif
   Une seule page de code, deux applications : <section id="sq" data-mode="seq|exo">.
   Données dans localStorage ('mts-sequence') : rien n'est envoyé. */
(function () {
  'use strict';
  var KEY = 'mts-sequence';
  var CODES = [
    ['v', '✓', 'Corretta'],
    ['o', '~', 'Misto'],
    ['r', '✗', 'Non corretto'],
    ['n', '?', 'Dimenticato']
  ];
  var SYM = { v: '✓', o: '~', r: '✗', n: '?' };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  var SQEL = document.getElementById('sq');
  var MODE = SQEL && SQEL.getAttribute('data-mode') === 'exo' ? 'exo' : 'seq';
  var OTHER = MODE === 'exo' ? 'seq' : 'exo';
  var PAGES = { seq: 'sequence-de-tir.html', exo: 'sequence-exercice.html' };
  var APPS = { seq: 'La mia sequenza di tiro', exo: 'La mia sequenza di esercizi' };
  var W = MODE === 'exo'
    ? { one: 'exercise', the: 'l’esercizio', my: 'i miei esercizi', def: 'Il mio esercizio', num: 'Esercizio ', recv: 'Esercizio ricevuto', added: 'Esercizio aggiunto ✓', willAdd: 'Verrà aggiunto ai tuoi esercizi, senza cancellare nulla.' }
    : { one: 'sequence', the: 'la sequenza', my: 'le mie sequenze', def: 'La mia sequenza di tiro', num: 'Sequenza ', recv: 'Sequenza ricevuta', added: 'Sequenza aggiunta ✓', willAdd: 'Verrà aggiunta alle tue sequenze, senza cancellare nulla.' };
  var TYPES = { seq: 'Sequenza di tiro', exo: 'Esercizio' };
  /* Fiche d’exercice : objectif, conditions, critère de réussite, évolution */
  var FK = [['obj', 'Obiettivo'], ['disc', 'Disciplina e arma'], ['target', 'Distanza e bersaglio'], ['vol', 'Volume'], ['temps', 'Tempo'], ['mat', 'Attrezzatura, vincoli'], ['moment', 'Momento della seduta'], ['recup', 'Recupero'], ['crit', 'Altro criterio'], ['plus', 'Più difficile, una volta padroneggiato'], ['moins', 'Più facile, se sei bloccato']];
  var BK = [['forme', 'Come mi sento oggi'], ['ok', 'Cosa ha funzionato'], ['ko', 'Cosa è sfuggito'], ['next', 'Da tenere per la prossima volta']];
  function seuil(f) { var v = f && +f.seuil; return v >= 10 && v <= 100 ? v : 80; }
  function nses(f) { var v = f && +f.nses; return v >= 1 && v <= 10 ? Math.round(v) : 2; }
  function cleanF(f) {
    var o = {}; if (!f || typeof f !== 'object') return o;
    FK.forEach(function (k) { if (typeof f[k[0]] === 'string' && f[k[0]].trim()) o[k[0]] = f[k[0]].trim().slice(0, 200); });
    if (+f.seuil) o.seuil = seuil(f); if (+f.nses) o.nses = nses(f);
    return o;
  }
  /* Lignes « Libellé : valeur » de la fiche (exercices) + Info */
  function ficheLines(f, info, keys) {
    var out = [];
    FK.forEach(function (k) { if ((!keys || keys.indexOf(k[0]) >= 0) && f && f[k[0]]) out.push([k[1], f[k[0]]]); });
    if (MODE === 'exo' && (!keys || keys.indexOf('seuil') >= 0) && f) out.push(['Riuscito se', seuil(f) + ' % di consegne verdi su ' + nses(f) + (nses(f) > 1 ? ' sedute' : ' seduta') + ' di fila']);
    if (info) out.push([MODE === 'exo' ? 'Altre precisazioni' : 'Info', info]);
    return out;
  }
  function ficheHTML(lines) { return lines.length ? '<ul class="sq-hinfo" style="list-style:none">' + lines.map(function (x) { return '<li><b>' + esc(x[0]) + ' :</b> ' + esc(x[1]) + '</li>'; }).join('') + '</ul>' : ''; }
  function ficheText(lines) { return lines.map(function (x) { return x[0] + ' : ' + x[1]; }).join('\n'); }
  function pctOk(s) { var c = stats(s); return c.tot ? Math.round(100 * c.v / c.tot) : null; }
  function isValid(s) { var p = pctOk(s); return p !== null && p >= seuil(s.f); }
  function listSessions(l) {
    return D.sessions.filter(function (s) { return s.type === MODE && (s.lid ? s.lid === l.id : s.name === l.name) && pctOk(s) !== null; });
  }

  var D;
  function ML() { return D.lists.filter(function (l) { return l.type === MODE; }); }
  function load() {
    try { D = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { D = null; }
    if (!D || typeof D !== 'object') D = {};
    if (!Array.isArray(D.sessions)) D.sessions = [];
    if (!Array.isArray(D.lists)) {
      D.lists = [];
      if (Array.isArray(D.steps) && D.steps.length) D.lists.push({ id: uid(), type: 'seq', name: 'La mia sequenza di tiro', steps: D.steps });
    }
    delete D.steps;
    D.lists.forEach(function (l) { if (l.type !== 'exo') l.type = 'seq'; });
    if (!D.act || typeof D.act !== 'object') {
      D.act = {};
      var old = D.lists.filter(function (l) { return l.id === D.active; })[0];
      if (old) D.act[old.type] = old.id;
    }
    if (!D.curs || typeof D.curs !== 'object') {
      D.curs = {};
      var cs = D.cur && D.sessions.filter(function (x) { return x.id === D.cur; })[0];
      if (cs) D.curs[cs.type === 'exo' ? 'exo' : 'seq'] = cs.id;
    }
    delete D.active; delete D.cur;
    if (!ML().length) D.lists.push({ id: uid(), type: MODE, name: W.def, steps: [] });
    if (!ML().some(function (l) { return l.id === D.act[MODE]; })) D.act[MODE] = ML()[0].id;
    if (!D.shots || typeof D.shots !== 'object') D.shots = {};
  }
  function L(id) {
    if (id === undefined) id = D.act[MODE];
    for (var i = 0; i < D.lists.length; i++) if (D.lists[i].id === id) return D.lists[i];
    return ML()[0] || null;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} }
  function curSession() {
    var id = D.curs[MODE]; if (!id) return null;
    for (var i = 0; i < D.sessions.length; i++) if (D.sessions[i].id === id) return D.sessions[i];
    return null;
  }

  /* ---------- 1. Édition de la séquence ---------- */
  var editingId = null;

  function renderSteps() {
    var ol = $('sq-list'), n = L().steps.length;
    $('sq-empty').hidden = n > 0;
    $('sq-clear').hidden = n === 0;
    renderLists();
    ol.innerHTML = L().steps.map(function (s, i) {
      var body = s.id === editingId
        ? '<textarea data-id="' + s.id + '" maxlength="200" aria-label="Modifica il passo ' + (i + 1) + '">' + esc(s.t) + '</textarea>' +
          '<button type="button" class="ic" data-act="ok" title="Conferma" aria-label="Conferma">✔</button>'
        : '<span class="t" data-act="edit" tabindex="0" role="button" title="Modifica">' + esc(s.t) + '</span>' +
          '<button type="button" class="ic" data-act="up" title="Sposta su" aria-label="Sposta su il passo ' + (i + 1) + '"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
          '<button type="button" class="ic" data-act="down" title="Sposta giù" aria-label="Sposta giù il passo ' + (i + 1) + '"' + (i === n - 1 ? ' disabled' : '') + '>▼</button>' +
          '<button type="button" class="ic" data-act="del" title="Elimina" aria-label="Elimina il passo ' + (i + 1) + '">✕</button>' +
          '<span class="ic grip" draggable="true" title="Trascina per spostare" aria-hidden="true">⠿</span>';
      return '<li data-id="' + s.id + '">' + body + '</li>';
    }).join('');
    var ta = ol.querySelector('textarea');
    if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
    $('sq-start').disabled = n === 0;
    $('sq-share').hidden = n === 0;
  }

  function idx(id) { for (var i = 0; i < L().steps.length; i++) if (L().steps[i].id === id) return i; return -1; }

  function commitEdit() {
    var ta = $('sq-list').querySelector('textarea');
    if (!ta) { editingId = null; return; }
    var i = idx(ta.dataset.id), v = ta.value.trim();
    if (i >= 0) { if (v) L().steps[i].t = v; else L().steps.splice(i, 1); }
    editingId = null; save();
  }

  function move(from, to) {
    if (to < 0 || to >= L().steps.length || from === to) return;
    var s = L().steps.splice(from, 1)[0];
    L().steps.splice(to, 0, s); save(); renderSteps();
  }

  function initEdit() {
    var ol = $('sq-list');
    ol.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var li = b.closest('li'), i = idx(li.dataset.id), act = b.dataset.act;
      if (act === 'edit') { commitEdit(); editingId = li.dataset.id; renderSteps(); }
      else if (act === 'ok') { commitEdit(); renderSteps(); }
      else if (act === 'up') move(i, i - 1);
      else if (act === 'down') move(i, i + 1);
      else if (act === 'del') {
        if (confirm('Elimina il passo ' + (i + 1) + ' ?\n« ' + L().steps[i].t + ' »')) { L().steps.splice(i, 1); save(); renderSteps(); }
      }
    });
    ol.addEventListener('keydown', function (e) {
      if (e.target.matches('.t') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.target.click(); }
      if (e.target.matches('textarea')) {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); commitEdit(); renderSteps(); }
        if (e.key === 'Escape') { editingId = null; renderSteps(); }
      }
    });
    ol.addEventListener('focusout', function (e) {
      if (!e.target.matches('textarea')) return;
      setTimeout(function () { if (editingId && !ol.contains(document.activeElement)) { commitEdit(); renderSteps(); } }, 150);
    });

    /* Glisser-déposer (souris) */
    var dragId = null;
    ol.addEventListener('dragstart', function (e) {
      var li = e.target.closest('li'); if (!li) return;
      dragId = li.dataset.id; li.classList.add('drag');
      try { e.dataTransfer.setData('text/plain', dragId); e.dataTransfer.setDragImage(li, 10, 10); } catch (x) {}
    });
    ol.addEventListener('dragover', function (e) {
      if (!dragId) return; e.preventDefault();
      var li = e.target.closest('li');
      [].forEach.call(ol.children, function (x) { x.classList.toggle('over', x === li && li.dataset.id !== dragId); });
    });
    ol.addEventListener('drop', function (e) {
      e.preventDefault(); var li = e.target.closest('li');
      if (dragId && li) move(idx(dragId), idx(li.dataset.id));
    });
    ol.addEventListener('dragend', function () { dragId = null; renderSteps(); });

    /* Glisser au doigt (poignée ⠿) */
    var tId = null;
    ol.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' || !e.target.matches('.grip')) return;
      var li = e.target.closest('li'); tId = li.dataset.id; li.classList.add('drag');
      e.target.setPointerCapture(e.pointerId);
    });
    ol.addEventListener('pointermove', function (e) {
      if (!tId) return;
      var el = document.elementFromPoint(e.clientX, e.clientY), li = el && el.closest('#sq-list li');
      [].forEach.call(ol.children, function (x) { x.classList.toggle('over', x === li && li.dataset.id !== tId); });
    });
    function tEnd(e) {
      if (!tId) return;
      var el = document.elementFromPoint(e.clientX, e.clientY), li = el && el.closest('#sq-list li'), id = tId;
      tId = null;
      if (li) move(idx(id), idx(li.dataset.id)); else renderSteps();
      renderSteps();
    }
    ol.addEventListener('pointerup', tEnd);
    ol.addEventListener('pointercancel', function () { tId = null; renderSteps(); });

    $('sq-add').addEventListener('submit', function (e) {
      e.preventDefault(); var inp = $('sq-new'), v = inp.value.trim(); if (!v) return;
      commitEdit(); L().steps.push({ id: uid(), t: v }); inp.value = ''; save(); renderSteps(); inp.focus();
    });
    $('sq-clear').addEventListener('click', function () {
      if (confirm('Cancellare tutti i passi di “' + L().name + '”?\n(Le sedute già salvate vengono conservate.)')) { L().steps = []; editingId = null; save(); renderSteps(); }
    });
  }


  /* ---------- Listes : séquences de tir et exercices ---------- */
  function renderLists() {
    var a = L();
    $('sq-tabs').innerHTML = ML().map(function (l) {
      return '<button type="button" role="tab" data-list="' + l.id + '" aria-selected="' + (l.id === a.id) + '" class="sq-tab ' + l.type + '">' + esc(l.name) + '</button>';
    }).join('') + '<button type="button" class="sq-tab add" id="sq-addlist">+ ' + (MODE === 'exo' ? 'Nuovo esercizio' : 'Nuova sequenza') + '</button>';
    if (document.activeElement !== $('sq-lname')) $('sq-lname').value = a.name;
    var inf = $('sq-info');
    if (document.activeElement !== inf) inf.value = a.info || '';
    $('sq-dellist').hidden = ML().length < 2;
    var f = a.f || {};
    [].forEach.call(document.querySelectorAll('[data-f]'), function (el) {
      if (document.activeElement === el) return;
      el.value = el.dataset.f === 'seuil' ? seuil(f) : el.dataset.f === 'nses' ? nses(f) : (f[el.dataset.f] || '');
    });
    renderStatus();
  }
  function renderStatus() {
    var st = $('sq-status'); if (!st) return;
    var a = L(), ss = listSessions(a).filter(function (s) { return s.id !== D.curs[MODE]; });
    if (!ss.length) { st.hidden = true; return; }
    var f = a.f || {}, n = nses(f), run = 0;
    for (var i = 0; i < ss.length && isValid(ss[i]); i++) run++;
    var p = pctOk(ss[0]), ok = run >= n;
    st.hidden = false; st.className = 'sq-status' + (ok ? ' ok' : '');
    st.textContent = 'Ultima seduta: ' + p + ' % di consegne verdi' + (isValid(ss[0]) ? ' — riuscito ✓' : ' (obiettivo ' + seuil(f) + ' %)') + '. ' +
      (ok ? 'Esercizio padroneggiato ✓ (' + n + (n > 1 ? ' sedute' : ' seduta') + ' di fila). ' + (f.plus ? 'Passa alla versione più difficile: ' + f.plus : 'Ricorda di renderlo più difficile.')
          : run + '/' + n + (n > 1 ? ' sedute' : ' seduta') + ' riuscit' + (run > 1 ? 'e' : 'a') + ' di fila.' + (!run && f.moins && ss.length >= 2 && !isValid(ss[1]) ? ' Se sei bloccato: ' + f.moins : ''));
  }
  function newList(type, name) {
    var l = { id: uid(), type: type, name: name, steps: [] };
    D.lists.push(l); D.act[type] = l.id; return l;
  }
  function initLists() {
    $('sq-tabs').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'sq-addlist') { $('sq-newlist').hidden = false; $('sq-nl-name').value = ''; $('sq-nl-name').focus(); return; }
      commitEdit(); D.act[MODE] = b.dataset.list; save(); renderSteps();
    });
    $('sq-newlist').addEventListener('submit', function (e) {
      e.preventDefault();
      var type = MODE;
      var name = $('sq-nl-name').value.trim() || W.num + (ML().length + 1);
      commitEdit(); newList(type, name); save(); $('sq-newlist').hidden = true; renderSteps(); $('sq-new').focus();
    });
    [].forEach.call(document.querySelectorAll('[data-f]'), function (el) {
      el.addEventListener('input', function () {
        var a = L(), k = el.dataset.f, v = el.value; a.f = a.f || {};
        if (k === 'seuil' || k === 'nses') { if (v === '') return; a.f[k] = +v; a.f = cleanF(a.f); renderStatus(); }
        else { v = v.slice(0, 200); if (v.trim()) a.f[k] = v; else delete a.f[k]; }
        if (!Object.keys(a.f).length) delete a.f;
        save();
      });
      el.addEventListener('change', function () { renderLists(); });
    });
    $('sq-info').addEventListener('input', function () {
      var a = L(), v = this.value.slice(0, 600);
      if (v.trim()) a.info = v; else delete a.info;
      save();
    });
    $('sq-nl-cancel').addEventListener('click', function () { $('sq-newlist').hidden = true; });
    $('sq-lname').addEventListener('input', function () {
      var v = this.value.slice(0, 80).trim(); if (!v) return;
      L().name = v; save(); renderLists();
    });
    $('sq-lname').addEventListener('change', function () { this.value = L().name; });
    $('sq-retype').addEventListener('click', function () {
      var a = L();
      if (!confirm('Sposta “' + a.name + '” in “' + APPS[OTHER] + '”?\nNon comparirà più qui.')) return;
      commitEdit(); a.type = OTHER; D.act[OTHER] = a.id;
      if (!ML().length) D.lists.push({ id: uid(), type: MODE, name: W.def, steps: [] });
      D.act[MODE] = ML()[0].id; editingId = null; save(); renderSteps();
      msg('sq-msg', 'Spostato in “' + APPS[OTHER] + ' » ✓');
    });
    $('sq-dellist').addEventListener('click', function () {
      var a = L(); if (ML().length < 2) return;
      if (!confirm('Elimina ' + W.the + ' « ' + a.name + ' » (' + a.steps.length + ' passi)?\nLe sedute già salvate vengono conservate.')) return;
      D.lists = D.lists.filter(function (l) { return l !== a; }); D.act[MODE] = ML()[0].id; editingId = null; save(); renderSteps();
    });
  }

  /* ---------- 2. Entraînement ---------- */
  function shotCount(s) { return s.shots.length; }

  function stats(s) {
    var c = { v: 0, o: 0, r: 0, n: 0, tot: 0 };
    s.shots.forEach(function (sh) { s.steps.forEach(function (st) { var k = sh[st.id]; if (k) { c[k]++; c.tot++; } }); });
    return c;
  }

  function gridHTML(s, cur, clickable) {
    var h = '<table class="sq-grid"><thead><tr><th class="st">' + (MODE === 'exo' ? 'Consegna' : 'Passo') + '</th>';
    s.shots.forEach(function (sh, j) {
      h += '<th>' + (clickable ? '<button type="button" data-shot="' + j + '"' + (j === cur ? ' class="cur"' : '') + ' title="Rivedi il colpo ' + (j + 1) + '">' + (j + 1) + '</button>' : (j + 1)) + '</th>';
    });
    h += '<th title="Quota di colpi in cui il passo era corretto">% ✓</th></tr></thead><tbody>';
    s.steps.forEach(function (st, i) {
      var ok = 0, rated = 0;
      h += '<tr><th class="st" title="' + esc(st.t) + '">' + (i + 1) + '. ' + esc(st.t) + '</th>';
      s.shots.forEach(function (sh) {
        var k = sh[st.id]; if (k) { rated++; if (k === 'v') ok++; }
        h += '<td><span class="sq-cell c-' + (k || 'x') + '">' + (k ? SYM[k] : '·') + '</span></td>';
      });
      h += '<td class="pct">' + (rated ? Math.round(100 * ok / rated) + ' %' : '–') + '</td></tr>';
    });
    return h + '</tbody></table>';
  }

  function renderTrain() {
    var s = curSession();
    $('sq-idle').hidden = !!s; $('sq-run').hidden = !s;
    if (!s) return;
    var j = Math.min(D.shots[MODE] || 0, s.shots.length - 1), sh = s.shots[j], last = s.shots.length - 1;
    D.shots[MODE] = j;
    $('sq-shotn').textContent = 'Colpo ' + (j + 1);
    $('sq-runname').textContent = s.name || W.def;
    var rl = ficheLines(s.f, s.info, ['obj', 'disc', 'target', 'vol', 'temps', 'mat', 'recup', 'crit', 'seuil']);
    $('sq-runinfo').innerHTML = rl.map(function (x) { return '<b>' + esc(x[0]) + ' :</b> ' + esc(x[1]); }).join('<br>'); $('sq-runinfo').hidden = !rl.length;
    s.bilan = s.bilan || {};
    [].forEach.call(document.querySelectorAll('[data-b]'), function (el) { if (document.activeElement !== el) el.value = s.bilan[el.dataset.b] || ''; });
    $('sq-prev').disabled = j === 0; $('sq-next').disabled = j === last;
    var ed = $('sq-editing');
    ed.hidden = j === last; ed.textContent = 'Stai correggendo il colpo ' + (j + 1) + '. “Colpo successivo” torna al colpo in corso.';
    $('sq-rate').innerHTML = s.steps.map(function (st, i) {
      var k = sh[st.id] || '';
      return '<li class="' + k + '" data-id="' + st.id + '"><span class="lbl"><b>' + (i + 1) + '.</b>' + esc(st.t) + '</span><span class="btns">' +
        CODES.map(function (c) { return '<button type="button" class="' + c[0] + '" data-k="' + c[0] + '" aria-pressed="' + (k === c[0]) + '" aria-label="' + c[2] + '" title="' + c[2] + '"><span aria-hidden="true">' + c[1] + '</span></button>'; }).join('') +
        '</span></li>';
    }).join('');
    $('sq-grid').innerHTML = gridHTML(s, j, true);
  }

  function initTrain() {
    [].forEach.call(document.querySelectorAll('[data-b]'), function (el) {
      el.addEventListener('input', function () {
        var s = curSession(); if (!s) return; s.bilan = s.bilan || {};
        var v = el.value.slice(0, 200); if (v.trim()) s.bilan[el.dataset.b] = v; else delete s.bilan[el.dataset.b];
        save();
      });
      el.addEventListener('change', function () { renderHist(); });
    });
    $('sq-start').addEventListener('click', function () {
      commitEdit();
      if (!L().steps.length) return;
      var s = { id: uid(), date: new Date().toISOString(), name: L().name, type: L().type, lid: L().id, f: cleanF(L().f), bilan: {}, info: (L().info || '').trim(), steps: L().steps.map(function (x) { return { id: x.id, t: x.t }; }), shots: [{}] };
      D.sessions.unshift(s); D.curs[MODE] = s.id; D.shots[MODE] = 0; save(); renderSteps(); renderTrain(); renderHist();
      $('sq-train').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('sq-rate').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-k]'); if (!b) return;
      var s = curSession(), sh = s.shots[D.shots[MODE]], id = b.closest('li').dataset.id, k = b.dataset.k;
      if (sh[id] === k) delete sh[id]; else sh[id] = k;
      save(); renderTrain(); renderHist();
    });
    $('sq-allok').addEventListener('click', function () {
      var s = curSession(), sh = s.shots[D.shots[MODE]];
      s.steps.forEach(function (st) { if (!sh[st.id]) sh[st.id] = 'v'; });
      save(); renderTrain(); renderHist();
    });
    $('sq-newshot').addEventListener('click', function () {
      var s = curSession(), last = s.shots.length - 1;
      if (D.shots[MODE] < last) D.shots[MODE] = last;
      else if (Object.keys(s.shots[last]).length) { s.shots.push({}); D.shots[MODE] = last + 1; }
      else { alert('Valuta almeno un passo prima di passare al colpo successivo.'); return; }
      save(); renderTrain(); renderHist();
      $('sq-run').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('sq-prev').addEventListener('click', function () { D.shots[MODE]--; save(); renderTrain(); });
    $('sq-next').addEventListener('click', function () { D.shots[MODE]++; save(); renderTrain(); });
    $('sq-grid').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-shot]'); if (!b) return;
      D.shots[MODE] = +b.dataset.shot; save(); renderTrain();
      $('sq-run').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('sq-stop').addEventListener('click', function () {
      var s = curSession(); if (!s) return;
      if (!confirm('Terminare la seduta?')) return;
      if (!Object.keys(s.shots[s.shots.length - 1]).length) s.shots.pop();
      if (!s.shots.length) D.sessions = D.sessions.filter(function (x) { return x !== s; });
      delete D.curs[MODE]; D.shots[MODE] = 0; save(); renderTrain(); renderHist(); renderStatus();
    });
  }

  /* ---------- 3. Historique ---------- */
  function fmtDate(iso) {
    var d = new Date(iso);
    return d.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) + ' alle ' + d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  }
  function csv(s) {
    var rows = [['Passo'].concat(s.shots.map(function (_, j) { return 'Colpo ' + (j + 1); }))];
    var L = { v: 'corretta', o: 'misto', r: 'non corretto', n: 'dimenticato' };
    s.steps.forEach(function (st, i) { rows.push([(i + 1) + '. ' + st.t].concat(s.shots.map(function (sh) { return L[sh[st.id]] || ''; }))); });
    return '﻿' + rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n');
  }
  function bilanHTML(b) {
    var l = BK.filter(function (k) { return b && b[k[0]]; });
    return l.length ? '<ul class="sq-hnotes">' + l.map(function (k) { return '<li><b>' + k[1] + ' :</b> ' + esc(b[k[0]]) + '</li>'; }).join('') + '</ul>' : '';
  }
  function renderHist() {
    var box = $('sq-histlist');
    var ss = D.sessions.filter(function (s) { return (s.type === 'exo' ? 'exo' : 'seq') === MODE; });
    if (!ss.length) { box.innerHTML = '<p class="sq-help">Le sedute terminate compariranno qui.</p>'; return; }
    box.innerHTML = ss.map(function (s) {
      var c = stats(s), n = shotCount(s), live = s.id === D.curs[MODE];
      function w(k) { return c.tot ? (100 * c[k] / c.tot).toFixed(1) : 0; }
      return '<details class="sq-hitem" data-id="' + s.id + '"><summary><b>' + esc(s.name || W.def) + '</b><span>' + fmtDate(s.date) + '</span><span>' + n + (n > 1 ? ' colpi' : ' colpo') + (live ? ' · in corso' : '') + '</span>' +
        '<span class="sq-bar" title="' + c.v + ' ✓ · ' + c.o + ' ~ · ' + c.r + ' ✗ · ' + c.n + ' ?"><i class="c-v" style="width:' + w('v') + '%"></i><i class="c-o" style="width:' + w('o') + '%"></i><i class="c-r" style="width:' + w('r') + '%"></i><i class="c-n" style="width:' + w('n') + '%"></i></span>' +
        '<span>' + (c.tot ? Math.round(100 * c.v / c.tot) + ' % ✓' : '') + (MODE === 'exo' && s.f && isValid(s) ? ' <span class="sq-ok">riuscita</span>' : '') + '</span></summary><div class="in">' +
        ficheHTML(ficheLines(s.f, s.info)) + bilanHTML(s.bilan) + '<div class="sq-gridwrap">' + gridHTML(s, -1, false) + '</div>' +
        '<p class="sq-actions"><button type="button" class="sq-b" data-act="share">Condividi</button> <button type="button" class="sq-b ghost" data-act="csv">Esporta (CSV)</button>' + (live ? '' : ' <button type="button" class="sq-b ghost" data-act="del">Elimina</button>') + '</p></div></details>';
    }).join('');
  }
  function initHist() {
    $('sq-histlist').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]'); if (!b) return;
      var id = b.closest('.sq-hitem').dataset.id, s = D.sessions.filter(function (x) { return x.id === id; })[0]; if (!s) return;
      if (b.dataset.act === 'del') {
        if (confirm('Eliminare la seduta del ' + fmtDate(s.date) + ' ?')) { D.sessions = D.sessions.filter(function (x) { return x !== s; }); save(); renderHist(); }
      } else if (b.dataset.act === 'share') {
        var m = b.closest('.in').querySelector('.sq-msg'); if (!m) { m = document.createElement('p'); m.className = 'sq-msg'; m.id = 'sq-msg-' + s.id; b.parentNode.after(m); }
        share('La mia seduta – ' + APPS[MODE], sessionText(s), '', m.id);
      } else {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv(s)], { type: 'text/csv;charset=utf-8' }));
        a.download = 'shot-sequence-' + s.date.slice(0, 10) + '.csv';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      }
    });
  }


  /* ---------- Partage ---------- */
  var SQ = { v: '🟩', o: '🟧', r: '🟥', n: '⬛' };
  function b64e(str) {
    var b = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < b.length; i++) bin += String.fromCharCode(b[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64d(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '=';
    var bin = atob(str), b = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(b);
  }
  function pageUrl(t) {
    var page = PAGES[t || MODE];
    return location.protocol === 'file:' ? 'https://pistol.montirsportif.com/' + page : location.origin + location.pathname.replace(/[^\/]*$/, page);
  }
  function msg(id, t) { var m = $(id); if (!m) return; m.textContent = t; clearTimeout(m._t); m._t = setTimeout(function () { m.textContent = ''; }, 4000); }
  function share(title, text, url, msgId) {
    var full = text + (url ? '\n\n' + url : '');
    function copy() {
      var done = function () { msg(msgId, 'Copiato ✓ — incollalo in un messaggio, un’e-mail…'); };
      if (navigator.clipboard) navigator.clipboard.writeText(full).then(done, function () { prompt('Copia questo testo:', full); });
      else prompt('Copia questo testo:', full);
    }
    if (navigator.share) {
      var o = { title: title, text: text }; if (url) o.url = url;
      navigator.share(o).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); });
    } else copy();
  }
  function seqText(l) {
    var steps = l.steps;
    return TYPES[l.type] + ': ' + l.name + ' (' + steps.length + (MODE === 'exo' ? (steps.length > 1 ? ' consegne' : ' consegna') : (steps.length > 1 ? ' fasi' : ' fase')) + ')\n' +
      (function () { var t = ficheText(ficheLines(l.f, (l.info || '').trim())); return t ? t + '\n' : ''; })() +
      (MODE === 'exo' ? 'Consegne:\n' : '') + steps.map(function (st, i) { return (i + 1) + '. ' + st.t; }).join('\n');
  }
  function seqLink(l) { return pageUrl(l.type) + '?seq=' + b64e(JSON.stringify({ n: l.name, y: l.type, i: (l.info || '').trim() || undefined, f: (l.f && Object.keys(cleanF(l.f)).length) ? cleanF(l.f) : undefined, s: l.steps.map(function (x) { return x.t; }) })); }
  function sessionText(s0) {
    var s = { date: s0.date, steps: s0.steps, shots: s0.shots.filter(function (sh) { return Object.keys(sh).length; }) };
    var c = stats(s), n = s.shots.length;
    var t = TYPES[s0.type || 'seq'] + ' « ' + (s0.name || W.def) + '” – seduta del ' + fmtDate(s.date) + '\n' + n + (n > 1 ? ' colpi' : ' colpo') +
      (c.tot ? ' · ' + Math.round(100 * c.v / c.tot) + (MODE === 'exo' ? ' % di consegne corrette' : ' % di passi corretti') : '') + '\n' +
      (MODE === 'exo' && s0.f && c.tot ? (isValid(s0) ? 'Seduta riuscita ✓ (obiettivo ' + seuil(s0.f) + ' %)\n' : 'Seduta non riuscita (obiettivo ' + seuil(s0.f) + ' %)\n') : '') +
      (function () { var t = ficheText(ficheLines(s0.f, s0.info, ['obj', 'disc', 'target', 'vol', 'temps', 'mat'])); return t ? t + '\n' : ''; })() +
      (function () { var b = s0.bilan || {}, t = BK.filter(function (k) { return b[k[0]]; }).map(function (k) { return k[1] + ' : ' + b[k[0]]; }).join('\n'); return t ? t + '\n' : ''; })() +
      '🟩 corretto · 🟧 misto · 🟥 non corretto · ⬛ dimenticato\n';
    s.steps.forEach(function (st, i) {
      var ok = 0, rated = 0, strip = s.shots.map(function (sh) { var k = sh[st.id]; if (k) { rated++; if (k === 'v') ok++; } return k ? SQ[k] : '⬜'; }).join('');
      t += '\n' + (i + 1) + '. ' + st.t + '\n' + strip + (rated ? '  ' + Math.round(100 * ok / rated) + ' %' : '');
    });
    return t;
  }
  function initShare() {
    $('sq-share').addEventListener('click', function () {
      commitEdit(); renderSteps();
      if (!L().steps.length) return;
      share(L().name, seqText(L()) + '\n\nPer aprirlo nell’app:', seqLink(L()), 'sq-msg');
    });
    $('sq-sharerun').addEventListener('click', function () { var s = curSession(); if (s) share('La mia seduta – ' + APPS[MODE], sessionText(s), '', 'sq-msg2'); });
  }
  function clean() { try { if (/[?&]seq=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} }
  function parseSeq(code) {
    var list, name = W.recv, type = MODE, info = '', fiche = {};
    try {
      list = JSON.parse(b64d(decodeURIComponent(code)));
      if (list && !Array.isArray(list)) { if (typeof list.n === 'string' && list.n.trim()) name = list.n.trim().slice(0, 80); type = list.y === 'exo' ? 'exo' : 'seq'; if (typeof list.i === 'string') info = list.i.trim().slice(0, 600); fiche = cleanF(list.f); list = list.s; }
    } catch (e) { list = null; }
    if (!Array.isArray(list)) return null;
    list = list.filter(function (x) { return typeof x === 'string' && x.trim(); }).slice(0, 100).map(function (x) { return x.trim().slice(0, 200); });
    return list.length ? { name: name, type: type, info: info, f: fiche, steps: list } : null;
  }
  function showImport(r) {
    var box = $('sq-import'), list = r.steps, type = r.type, name = r.name, info = r.info;
    box.innerHTML = '<h2 style="margin-top:0">' + W.recv + '</h2><p><b>' + esc(name) + '</b> — ' + list.length + (list.length > 1 ? ' fasi' : ' fase') + ' :</p>' +
      ficheHTML(ficheLines(Object.keys(r.f || {}).length ? r.f : null, info)) +
      '<ol class="seq">' + list.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' +
      '<p class="sq-help">' + W.willAdd + '</p>' +
      '<p class="sq-tools"><button type="button" class="sq-b" id="sq-imp-ok">Aggiungi a ' + W.my + '</button> <button type="button" class="sq-b ghost" id="sq-imp-no">Ignora</button></p>';
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('sq-imp-ok').addEventListener('click', function () {
      var a = L();
      var l = (!a.steps.length && !a.info && ML().length === 1) ? a : newList(MODE, name);
      l.type = MODE; l.name = name; if (info) l.info = info; else delete l.info; if (r.f && Object.keys(r.f).length) l.f = r.f; else delete l.f; l.steps = list.map(function (t) { return { id: uid(), t: t }; });
      D.act[MODE] = l.id; editingId = null; save(); renderSteps(); box.hidden = true; clean();
      msg('sq-msg', W.added);
    });
    $('sq-imp-no').addEventListener('click', function () { box.hidden = true; clean(); });
  }
  function checkImport() {
    var m = /[?&]seq=([^&#]+)/.exec(location.search); if (!m) return;
    var r = parseSeq(m[1]);
    if (r && r.type !== MODE) { location.replace(pageUrl(r.type) + location.search + location.hash); return; }
    if (r) showImport(r); else clean();
  }
  function initImport() {
    $('sq-impbtn').addEventListener('click', function () {
      var f = $('sq-impform'); f.hidden = !f.hidden; $('sq-impmsg').textContent = '';
      if (!f.hidden) { $('sq-impurl').value = ''; $('sq-impurl').focus(); }
    });
    $('sq-imp-cancel').addEventListener('click', function () { $('sq-impform').hidden = true; });
    $('sq-impform').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('sq-impurl').value, m = /[?&]seq=([A-Za-z0-9_%\-]+)/.exec(v), r = m && parseSeq(m[1]);
      if (!r) { $('sq-impmsg').textContent = 'Link non riconosciuto. Copia il link completo ricevuto con ' + W.the + ' (contiene “?seq=”).'; return; }
      $('sq-impform').hidden = true;
      if (r.type !== MODE) { location.href = pageUrl(r.type) + '?seq=' + m[1]; return; }
      showImport(r);
    });
  }

  /* ---------- 4. Sauvegarde / restauration ---------- */
  function initBackup() {
    $('sq-save2').addEventListener('click', function () { $('sq-save').click(); var m = $('sq-bmsg').textContent; if (m) msg('sq-msg', m); });
    $('sq-save').addEventListener('click', function () {
      commitEdit(); save();
      var data = { app: 'mts-sequence', version: 1, date: new Date().toISOString(), lists: D.lists, sessions: D.sessions };
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
      a.download = 'my-sequence-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      msg('sq-bmsg', 'File salvato ✓ (' + D.lists.length + (D.lists.length > 1 ? ' sequenze' : ' sequenza') + (D.lists.length > 1 ? ' o esercizi' : ' o esercizio') + ', ' + D.sessions.length + (D.sessions.length > 1 ? ' sedute' : ' seduta') + ')');
    });
    $('sq-restore').addEventListener('click', function () { $('sq-restfile').value = ''; $('sq-restfile').click(); });
    $('sq-restfile').addEventListener('change', function () {
      var f = this.files && this.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        var d; try { d = JSON.parse(rd.result); } catch (e) { d = null; }
        if (!d || d.app !== 'mts-sequence' || !Array.isArray(d.lists)) { alert('Questo file non è un backup di “La mia sequenza di tiro” o “La mia sequenza di esercizi”.'); return; }
        var have = {}, nl = 0, ns = 0;
        D.lists.forEach(function (l) { have[l.id] = 1; });
        var empties = D.lists.filter(function (l) { return !l.steps.length && !l.info; });
        d.lists.forEach(function (l) {
          if (!l || typeof l.name !== 'string' || !Array.isArray(l.steps) || have[l.id]) return;
          var x = { id: l.id || uid(), type: l.type === 'exo' ? 'exo' : 'seq', name: l.name.slice(0, 80), steps: l.steps.filter(function (st) { return st && typeof st.t === 'string'; }).map(function (st) { return { id: st.id || uid(), t: st.t.slice(0, 200) }; }) };
          if (typeof l.info === 'string' && l.info.trim()) x.info = l.info.slice(0, 600);
          if (l.f && Object.keys(cleanF(l.f)).length) x.f = cleanF(l.f);
          D.lists.push(x); have[x.id] = 1; nl++;
        });
        if (nl) D.lists = D.lists.filter(function (l) { return empties.indexOf(l) < 0 || !D.lists.some(function (x) { return x !== l && x.type === l.type && empties.indexOf(x) < 0; }); });
        var hs = {}; D.sessions.forEach(function (s) { hs[s.id] = 1; });
        (Array.isArray(d.sessions) ? d.sessions : []).forEach(function (s) {
          if (!s || !s.id || hs[s.id] || !Array.isArray(s.steps) || !Array.isArray(s.shots)) return;
          D.sessions.push(s); hs[s.id] = 1; ns++;
        });
        D.sessions.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
        if (!ML().length) D.lists.push({ id: uid(), type: MODE, name: W.def, steps: [] });
        if (!ML().some(function (l) { return l.id === D.act[MODE]; })) D.act[MODE] = ML()[0].id;
        editingId = null; save(); renderSteps(); renderTrain(); renderHist();
        msg('sq-bmsg', (nl || ns) ? 'Ripristinato ✓ ' + nl + (nl > 1 ? ' sequenze' : ' sequenza') + (nl > 1 ? ' o esercizi' : ' o esercizio') + ' e ' + ns + (ns > 1 ? ' sedute' : ' seduta') + ' aggiunt' + (nl + ns > 1 ? 'i' : 'o') : 'Niente di nuovo: c’era già tutto.');
      };
      rd.readAsText(f);
    });
  }

  /* ---------- Bibliothèque d’exercices (js/exercices-biblio.js) ---------- */
  /* Rend une bibliothèque (publique ou privée) : filtres par thème, recherche, ajout à mes exercices */
  var PGN = { 'https://prep.montirsportif.com/s-entrainer.html': 'Allenamento', 'https://prep.montirsportif.com/ma-cible-electronique.html': 'Il mio bersaglio elettronico', 'https://prep.montirsportif.com/preparation-physique.html': 'Preparazione fisica' };
  function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function makeLib(o) {
    var LIB = o.items, cur = '', q = '', max = 40;
    var ths = []; LIB.forEach(function (x) { if (ths.indexOf(x.th) < 0) ths.push(x.th); });
    function hay(x) { return x._h || (x._h = norm([x.n, x.th, (x.f && Object.keys(x.f).map(function (k) { return x.f[k]; }).join(' ')) || '', x.s.join(' '), x.src || ''].join(' '))); }
    function draw() {
      o.filt.innerHTML = [''].concat(ths).map(function (t) { var n = t ? LIB.filter(function (x) { return x.th === t; }).length : LIB.length; return '<button type="button" data-th="' + esc(t) + '" aria-pressed="' + (t === cur) + '">' + (t ? esc(t) : 'Tutti') + ' (' + n + ')</button>'; }).join('');
      var ws = norm(q).split(/\s+/).filter(Boolean);
      var res = LIB.filter(function (x) { return (!cur || x.th === cur) && ws.every(function (w) { return hay(x).indexOf(w) >= 0; }); });
      o.list.innerHTML = (q || cur ? '<p class="sq-help" style="margin:.2rem 0 .5rem">' + res.length + (res.length > 1 ? ' esercizi' : ' esercizio') + '</p>' : '') +
        res.slice(0, max).map(function (x) {
          var f = cleanF(x.f);
          var link = o.priv ? (x.src ? '<p class="sq-help" style="margin:.1rem 0 .5rem">' + esc(x.src) + '</p>' : '')
            : '';
          return '<details class="sq-libi" id="' + o.prefix + x.id + '"><summary><span class="th">' + esc(x.th) + '</span><b>' + esc(x.n) + '</b><small>' + esc(f.obj && f.obj !== x.n ? f.obj : (x.s[0] || '')) + '</small></summary><div class="in">' +
            ficheHTML(ficheLines(f, '').filter(function (l) { return l[0] !== 'Obiettivo' || l[1] !== x.n; })) +
            '<p style="margin:.2rem 0"><b>Consegne:</b></p><ol>' + x.s.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' + link +
            '<p class="sq-tools" style="margin:0"><button type="button" class="sq-b" data-lib="' + x.id + '">Aggiungi ai miei esercizi</button>' +
            (o.priv ? ' <button type="button" class="sq-b ghost" data-libshare="' + x.id + '">Condividi</button>' : '') +
            (o.priv ? '' : ' <a class="sq-b ghost" style="text-decoration:none;display:inline-flex;align-items:center" href="' + (x.pg || 'https://prep.montirsportif.com/s-entrainer.html') + '#' + x.src + '">Vedi su ' + (PGN[x.pg || 'https://prep.montirsportif.com/s-entrainer.html'] || 'il sito') + '</a>') +
            '</p></div></details>';
        }).join('') +
        (res.length > max ? '<p class="sq-tools"><button type="button" class="sq-b ghost" data-more="1">Mostra ' + Math.min(40, res.length - max) + ' altri (' + (res.length - max) + ' rimanenti)</button></p>' : '');
    }
    draw();
    o.filt.addEventListener('click', function (e) { var b = e.target.closest('button[data-th]'); if (!b) return; cur = b.dataset.th; max = 40; draw(); });
    if (o.search) o.search.addEventListener('input', function () { q = this.value; max = 40; draw(); });
    o.list.addEventListener('click', function (e) {
      if (e.target.closest('button[data-more]')) { max += 40; draw(); return; }
      var sb = e.target.closest('button[data-libshare]');
      if (sb) { var y = LIB.filter(function (z) { return z.id === sb.dataset.libshare; })[0]; if (!y) return;
        var l = { name: y.n, type: 'exo', info: '', f: cleanF(y.f), steps: y.s.map(function (t) { return { t: t }; }) };
        share(y.n, seqText(l) + '\n\nPer aprirlo nell’app:', seqLink(l), 'sq-privmsg'); return; }
      var b = e.target.closest('button[data-lib]'); if (!b) return;
      var x = LIB.filter(function (y) { return y.id === b.dataset.lib; })[0]; if (!x) return;
      if (ML().some(function (l) { return l.name === x.n; }) && !confirm('« ' + x.n + '” è già nei tuoi esercizi.\nAggiungerlo una seconda volta?')) return;
      commitEdit();
      var a = L(), l = (!a.steps.length && !a.info && !a.f && ML().length === 1) ? a : newList(MODE, x.n);
      l.name = x.n.slice(0, 80); l.f = cleanF(x.f); l.steps = x.s.map(function (t) { return { id: uid(), t: t }; }); D.act[MODE] = l.id; editingId = null;
      save(); renderSteps();
      $('sq-edit').scrollIntoView({ behavior: 'smooth', block: 'start' });
      msg('sq-msg', 'Esercizio aggiunto ✓ Adattalo al tuo livello.');
    });
    return { draw: draw };
  }
  function initLib() {
    var LIB = window.MTS_EXO_LIB, box = $('sq-liblist'); if (!box || !LIB) return;
    makeLib({ items: LIB, list: box, filt: $('sq-libf'), search: $('sq-libq'), prefix: 'lib-' });
    var m = /[?&]lib=([\w-]+)/.exec(location.search), h = /^#lib-([\w-]+)$/.exec(location.hash), id = (m && m[1]) || (h && h[1]);
    if (id && $('lib-' + id)) {
      $('bibliotheque').open = true; $('lib-' + id).open = true;
      setTimeout(function () { $('lib-' + id).scrollIntoView({ block: 'start' }); }, 50);
    }
  }

  /* ---------- Bibliothèque privée : chargée depuis un fichier, gardée sur cet appareil uniquement ---------- */
  var PKEY = 'mts-biblio-privee';
  function initPriv() {
    var box = $('sq-privlist'); if (!box) return;
    var P = null;
    try { P = JSON.parse(localStorage.getItem(PKEY) || 'null'); } catch (e) { P = null; }
    function valid(d) { return d && d.app === 'mts-biblio' && Array.isArray(d.items); }
    function clean(d) {
      return { app: 'mts-biblio', version: 1, name: String(d.name || 'La mia biblioteca').slice(0, 80), date: d.date || '', items: d.items.filter(function (x) { return x && typeof x.n === 'string' && Array.isArray(x.s); }).map(function (x, i) {
        return { id: String(x.id || 'p' + i).replace(/[^\w-]/g, '').slice(0, 60) || 'p' + i, th: String(x.th || 'Varie').slice(0, 40), n: x.n.slice(0, 120), f: cleanF(x.f), s: x.s.filter(function (t) { return typeof t === 'string' && t.trim(); }).slice(0, 15).map(function (t) { return t.slice(0, 200); }), src: typeof x.src === 'string' ? x.src.slice(0, 300) : '' };
      }).filter(function (x) { return x.s.length; }) };
    }
    function show() {
      var has = valid(P) && P.items.length;
      $('sq-privempty').hidden = !!has; $('sq-privon').hidden = !has;
      $('sq-privsum').textContent = has ? ' — ' + P.name + ' (' + P.items.length + ' esercizi)' : '';
      if (has) {
        var nl = box.cloneNode(false), nf = $('sq-privf').cloneNode(false), nq = $('sq-privq').cloneNode(false);
        box.parentNode.replaceChild(nl, box); box = nl;
        $('sq-privf').parentNode.replaceChild(nf, $('sq-privf'));
        $('sq-privq').parentNode.replaceChild(nq, $('sq-privq')); nq.value = '';
        $('sq-privname').textContent = P.name + ' · ' + P.items.length + ' exercices';
        makeLib({ items: P.items, list: nl, filt: nf, search: nq, prefix: 'priv-', priv: true });
      }
    }
    $('sq-privload').addEventListener('click', function () { $('sq-privfile').value = ''; $('sq-privfile').click(); });
    $('sq-privreload').addEventListener('click', function () { $('sq-privfile').value = ''; $('sq-privfile').click(); });
    $('sq-privfile').addEventListener('change', function () {
      var f = this.files && this.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        var d; try { d = JSON.parse(rd.result); } catch (e) { d = null; }
        if (!valid(d)) { alert('Questo file non è una biblioteca di esercizi.'); return; }
        P = clean(d);
        try { localStorage.setItem(PKEY, JSON.stringify(P)); } catch (e) { alert('Memoria del browser piena: non è stato possibile conservare la biblioteca.'); }
        show(); $('biblio-privee').open = true; msg('sq-privmsg', 'Biblioteca caricata ✓ ' + P.items.length + ' esercizi, solo su questo dispositivo.');
      };
      rd.readAsText(f);
    });
    var ex = $('sq-privexp');
    if (ex) ex.addEventListener('click', function () {
      if (!valid(P) || !P.items.length) return;
      var data = { app: 'mts-biblio', version: 1, name: P.name, date: new Date().toISOString().slice(0, 10), items: P.items };
      var slug = P.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'bibliotheque';
      var name = slug + '-' + data.date + '.json', json = JSON.stringify(data, null, 1);
      var txt = 'Biblioteca di esercizi “' + P.name + ' » (' + P.items.length + ' esercizi). Per usarla: apri ' + pageUrl('exo') + ' , poi “La mia biblioteca privata” → “Carica un file di biblioteca” e scegli questo file.';
      function download() {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
        a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
        msg('sq-privmsg', 'File “' + name + '” salvato ✓ Invialo (e-mail, messaggistica…): il destinatario lo carica con “Carica un file di biblioteca”.');
      }
      var file = null; try { file = new File([json], name, { type: 'application/json' }); } catch (e) { file = null; }
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: P.name, text: txt }).then(function () { msg('sq-privmsg', 'Biblioteca condivisa ✓'); }, function (e) { if (!e || e.name !== 'AbortError') download(); });
      } else download();
    });
    $('sq-privdel').addEventListener('click', function () {
      if (!confirm('Rimuovere la biblioteca privata da questo dispositivo?\nGli esercizi già aggiunti vengono conservati. Conserva il file per ricaricarla più tardi.')) return;
      try { localStorage.removeItem(PKEY); } catch (e) {}
      P = null; show();
    });
    show();
  }

  load(); initEdit(); initTrain(); initHist(); initShare(); initLists(); initImport(); initBackup(); initLib(); initPriv();
  renderSteps(); renderTrain(); renderHist(); checkImport();
})();
