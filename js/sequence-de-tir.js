/* Ma séquence de tir — prototype MonTirSportif
   Données dans localStorage ('mts-sequence') : rien n'est envoyé. */
(function () {
  'use strict';
  var KEY = 'mts-sequence';
  var CODES = [
    ['v', '✓', 'Correcte'],
    ['o', '~', 'Mitigée'],
    ['r', '✗', 'Pas correcte'],
    ['n', '?', 'Oubliée']
  ];
  var SYM = { v: '✓', o: '~', r: '✗', n: '?' };
  var EXAMPLE = [
    'Prendre le canon de la main gauche et chausser fermement la crosse de la main droite.',
    'Placer la main gauche dans la ceinture ou la poche, bras gauche relâché.',
    'Se placer face à la ligne de tir, dans l’axe de la cible.',
    'Pieds à peu près parallèles, écartés comme les épaules.',
    'Vérifier en regardant ses pieds.',
    'Genoux légèrement en arrière, fessiers serrés : le bassin est verrouillé.',
    'Rechercher le tassement en restant droit.',
    'Vérifier le relâchement du bras gauche.',
    'Armer le bras : la pente du canon suit celle du bras, le regard est sur la cible.',
    'En regardant la cible, inspirer pour monter l’arme à hauteur d’épaule.',
    'Bloquer l’inspiration, marquer un temps d’arrêt, puis expirer lentement : l’arme descend dans l’axe vertical de la cible.',
    'Si l’arme descend bien dans l’axe, inspirer légèrement pour remonter sur le visuel, puis bloquer.',
    'Effacer la précourse de la détente et monter en pression jusqu’au point de transition.',
    'Vider lentement les poumons : les épaules et l’arme descendent.',
    'Arriver dans la zone de mouvement acceptable et augmenter progressivement la pression.',
    'Le coup part dans la zone : légère surprise.',
    'Faire la tenue : garder la pression de l’index et la visée.',
    'Pendant la tenue, annoncer son impact.',
    'Reposer le bras en expirant.',
    'Terminer l’analyse du coup.'
  ];

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  var D;
  function load() {
    try { D = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { D = null; }
    if (!D || !Array.isArray(D.steps)) D = { steps: [], sessions: [], cur: null, shot: 0 };
    if (!Array.isArray(D.sessions)) D.sessions = [];
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} }
  function curSession() {
    if (!D.cur) return null;
    for (var i = 0; i < D.sessions.length; i++) if (D.sessions[i].id === D.cur) return D.sessions[i];
    return null;
  }

  /* ---------- 1. Édition de la séquence ---------- */
  var editingId = null;

  function renderSteps() {
    var ol = $('sq-list'), n = D.steps.length;
    $('sq-empty').hidden = n > 0;
    $('sq-clear').hidden = n === 0;
    $('sq-example').hidden = n > 0;
    ol.innerHTML = D.steps.map(function (s, i) {
      var body = s.id === editingId
        ? '<textarea data-id="' + s.id + '" maxlength="200" aria-label="Modifier l’étape ' + (i + 1) + '">' + esc(s.t) + '</textarea>' +
          '<button type="button" class="ic" data-act="ok" title="Valider" aria-label="Valider">✔</button>'
        : '<span class="t" data-act="edit" tabindex="0" role="button" title="Modifier">' + esc(s.t) + '</span>' +
          '<button type="button" class="ic" data-act="up" title="Monter" aria-label="Monter l’étape ' + (i + 1) + '"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
          '<button type="button" class="ic" data-act="down" title="Descendre" aria-label="Descendre l’étape ' + (i + 1) + '"' + (i === n - 1 ? ' disabled' : '') + '>▼</button>' +
          '<button type="button" class="ic" data-act="del" title="Supprimer" aria-label="Supprimer l’étape ' + (i + 1) + '">✕</button>' +
          '<span class="ic grip" draggable="true" title="Glisser pour déplacer" aria-hidden="true">⠿</span>';
      return '<li data-id="' + s.id + '">' + body + '</li>';
    }).join('');
    var ta = ol.querySelector('textarea');
    if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
    $('sq-start').disabled = n === 0;
  }

  function idx(id) { for (var i = 0; i < D.steps.length; i++) if (D.steps[i].id === id) return i; return -1; }

  function commitEdit() {
    var ta = $('sq-list').querySelector('textarea');
    if (!ta) { editingId = null; return; }
    var i = idx(ta.dataset.id), v = ta.value.trim();
    if (i >= 0) { if (v) D.steps[i].t = v; else D.steps.splice(i, 1); }
    editingId = null; save();
  }

  function move(from, to) {
    if (to < 0 || to >= D.steps.length || from === to) return;
    var s = D.steps.splice(from, 1)[0];
    D.steps.splice(to, 0, s); save(); renderSteps();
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
        if (confirm('Supprimer l’étape ' + (i + 1) + ' ?\n« ' + D.steps[i].t + ' »')) { D.steps.splice(i, 1); save(); renderSteps(); }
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
      commitEdit(); D.steps.push({ id: uid(), t: v }); inp.value = ''; save(); renderSteps(); inp.focus();
    });
    $('sq-example').addEventListener('click', function () {
      D.steps = EXAMPLE.map(function (t) { return { id: uid(), t: t }; }); save(); renderSteps();
    });
    $('sq-clear').addEventListener('click', function () {
      if (confirm('Effacer toutes les étapes de la séquence ?\n(Les séances déjà enregistrées sont conservées.)')) { D.steps = []; editingId = null; save(); renderSteps(); }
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
    var h = '<table class="sq-grid"><thead><tr><th class="st">Étape</th>';
    s.shots.forEach(function (sh, j) {
      h += '<th>' + (clickable ? '<button type="button" data-shot="' + j + '"' + (j === cur ? ' class="cur"' : '') + ' title="Revoir le tir ' + (j + 1) + '">' + (j + 1) + '</button>' : (j + 1)) + '</th>';
    });
    h += '<th title="Part des tirs où l’étape était correcte">% ✓</th></tr></thead><tbody>';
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
    var j = Math.min(D.shot || 0, s.shots.length - 1), sh = s.shots[j], last = s.shots.length - 1;
    D.shot = j;
    $('sq-shotn').textContent = 'Tir ' + (j + 1);
    $('sq-prev').disabled = j === 0; $('sq-next').disabled = j === last;
    var ed = $('sq-editing');
    ed.hidden = j === last; ed.textContent = 'Vous corrigez le tir ' + (j + 1) + '. « Tir suivant » revient au tir en cours.';
    $('sq-rate').innerHTML = s.steps.map(function (st, i) {
      var k = sh[st.id] || '';
      return '<li class="' + k + '" data-id="' + st.id + '"><span class="lbl"><b>' + (i + 1) + '.</b>' + esc(st.t) + '</span><span class="btns">' +
        CODES.map(function (c) { return '<button type="button" class="' + c[0] + '" data-k="' + c[0] + '" aria-pressed="' + (k === c[0]) + '"><span>' + c[1] + '</span>' + c[2] + '</button>'; }).join('') +
        '</span></li>';
    }).join('');
    $('sq-grid').innerHTML = gridHTML(s, j, true);
  }

  function initTrain() {
    $('sq-start').addEventListener('click', function () {
      commitEdit();
      if (!D.steps.length) return;
      var s = { id: uid(), date: new Date().toISOString(), steps: D.steps.map(function (x) { return { id: x.id, t: x.t }; }), shots: [{}] };
      D.sessions.unshift(s); D.cur = s.id; D.shot = 0; save(); renderSteps(); renderTrain(); renderHist();
      $('sq-train').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('sq-rate').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-k]'); if (!b) return;
      var s = curSession(), sh = s.shots[D.shot], id = b.closest('li').dataset.id, k = b.dataset.k;
      if (sh[id] === k) delete sh[id]; else sh[id] = k;
      save(); renderTrain(); renderHist();
    });
    $('sq-allok').addEventListener('click', function () {
      var s = curSession(), sh = s.shots[D.shot];
      s.steps.forEach(function (st) { if (!sh[st.id]) sh[st.id] = 'v'; });
      save(); renderTrain(); renderHist();
    });
    $('sq-newshot').addEventListener('click', function () {
      var s = curSession(), last = s.shots.length - 1;
      if (D.shot < last) D.shot = last;
      else if (Object.keys(s.shots[last]).length) { s.shots.push({}); D.shot = last + 1; }
      else { alert('Notez au moins une étape avant de passer au tir suivant.'); return; }
      save(); renderTrain(); renderHist();
      $('sq-run').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('sq-prev').addEventListener('click', function () { D.shot--; save(); renderTrain(); });
    $('sq-next').addEventListener('click', function () { D.shot++; save(); renderTrain(); });
    $('sq-grid').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-shot]'); if (!b) return;
      D.shot = +b.dataset.shot; save(); renderTrain();
      $('sq-run').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('sq-stop').addEventListener('click', function () {
      var s = curSession(); if (!s) return;
      if (!confirm('Terminer la séance ?')) return;
      if (!Object.keys(s.shots[s.shots.length - 1]).length) s.shots.pop();
      if (!s.shots.length) D.sessions = D.sessions.filter(function (x) { return x !== s; });
      D.cur = null; D.shot = 0; save(); renderTrain(); renderHist();
    });
  }

  /* ---------- 3. Historique ---------- */
  function fmtDate(iso) {
    var d = new Date(iso);
    return d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }
  function csv(s) {
    var rows = [['Étape'].concat(s.shots.map(function (_, j) { return 'Tir ' + (j + 1); }))];
    var L = { v: 'correcte', o: 'mitigée', r: 'pas correcte', n: 'oubliée' };
    s.steps.forEach(function (st, i) { rows.push([(i + 1) + '. ' + st.t].concat(s.shots.map(function (sh) { return L[sh[st.id]] || ''; }))); });
    return '﻿' + rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n');
  }
  function renderHist() {
    var box = $('sq-histlist');
    if (!D.sessions.length) { box.innerHTML = '<p class="sq-help">Vos séances terminées apparaîtront ici.</p>'; return; }
    box.innerHTML = D.sessions.map(function (s) {
      var c = stats(s), n = shotCount(s), live = s.id === D.cur;
      function w(k) { return c.tot ? (100 * c[k] / c.tot).toFixed(1) : 0; }
      return '<details class="sq-hitem" data-id="' + s.id + '"><summary><b>' + fmtDate(s.date) + '</b><span>' + n + ' tir' + (n > 1 ? 's' : '') + (live ? ' · en cours' : '') + '</span>' +
        '<span class="sq-bar" title="' + c.v + ' ✓ · ' + c.o + ' ~ · ' + c.r + ' ✗ · ' + c.n + ' ?"><i class="c-v" style="width:' + w('v') + '%"></i><i class="c-o" style="width:' + w('o') + '%"></i><i class="c-r" style="width:' + w('r') + '%"></i><i class="c-n" style="width:' + w('n') + '%"></i></span>' +
        '<span>' + (c.tot ? Math.round(100 * c.v / c.tot) + ' % ✓' : '') + '</span></summary><div class="in">' +
        '<div class="sq-gridwrap">' + gridHTML(s, -1, false) + '</div>' +
        '<p class="sq-actions"><button type="button" class="sq-b ghost" data-act="csv">Exporter (CSV)</button>' + (live ? '' : ' <button type="button" class="sq-b ghost" data-act="del">Supprimer</button>') + '</p></div></details>';
    }).join('');
  }
  function initHist() {
    $('sq-histlist').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]'); if (!b) return;
      var id = b.closest('.sq-hitem').dataset.id, s = D.sessions.filter(function (x) { return x.id === id; })[0]; if (!s) return;
      if (b.dataset.act === 'del') {
        if (confirm('Supprimer la séance du ' + fmtDate(s.date) + ' ?')) { D.sessions = D.sessions.filter(function (x) { return x !== s; }); save(); renderHist(); }
      } else {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv(s)], { type: 'text/csv;charset=utf-8' }));
        a.download = 'sequence-de-tir-' + s.date.slice(0, 10) + '.csv';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      }
    });
  }

  load(); initEdit(); initTrain(); initHist();
  renderSteps(); renderTrain(); renderHist();
})();
