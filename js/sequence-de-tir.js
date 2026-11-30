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
    if (!D || typeof D !== 'object') D = {};
    if (!Array.isArray(D.sessions)) D.sessions = [];
    if (!Array.isArray(D.lists)) {
      D.lists = [];
      if (Array.isArray(D.steps) && D.steps.length) D.lists.push({ id: uid(), type: 'seq', name: 'Ma séquence de tir', steps: D.steps });
    }
    delete D.steps;
    if (!D.lists.length) D.lists.push({ id: uid(), type: 'seq', name: 'Ma séquence de tir', steps: [] });
    if (!D.lists.some(function (l) { return l.id === D.active; })) D.active = D.lists[0].id;
    if (D.cur === undefined) D.cur = null;
  }
  var TYPES = { seq: 'Séquence de tir', exo: 'Exercice' };
  function L(id) {
    if (id === undefined) id = D.active;
    for (var i = 0; i < D.lists.length; i++) if (D.lists[i].id === id) return D.lists[i];
    return id === D.active && D.lists[0] || null;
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
    var ol = $('sq-list'), n = L().steps.length;
    $('sq-empty').hidden = n > 0;
    $('sq-clear').hidden = n === 0;
    $('sq-example').hidden = n > 0 || L().type !== 'seq';
    renderLists();
    ol.innerHTML = L().steps.map(function (s, i) {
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
        if (confirm('Supprimer l’étape ' + (i + 1) + ' ?\n« ' + L().steps[i].t + ' »')) { L().steps.splice(i, 1); save(); renderSteps(); }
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
    $('sq-example').addEventListener('click', function () {
      L().steps = EXAMPLE.map(function (t) { return { id: uid(), t: t }; }); save(); renderSteps();
    });
    $('sq-clear').addEventListener('click', function () {
      if (confirm('Effacer toutes les étapes de « ' + L().name + ' » ?\n(Les séances déjà enregistrées sont conservées.)')) { L().steps = []; editingId = null; save(); renderSteps(); }
    });
  }


  /* ---------- Listes : séquences de tir et exercices ---------- */
  function renderLists() {
    var a = L();
    $('sq-tabs').innerHTML = D.lists.map(function (l) {
      return '<button type="button" role="tab" data-list="' + l.id + '" aria-selected="' + (l.id === a.id) + '" class="sq-tab ' + l.type + '">' +
        '<small>' + TYPES[l.type] + '</small>' + esc(l.name) + '</button>';
    }).join('') + '<button type="button" class="sq-tab add" id="sq-addlist">+ Nouvelle liste</button>';
    $('sq-ltype').textContent = TYPES[a.type]; $('sq-ltype').className = 'sq-type ' + a.type;
    $('sq-lname').textContent = a.name;
    $('sq-start').textContent = a.type === 'exo' ? 'Commencer l’exercice' : 'Commencer une séance';
    $('sq-share').textContent = a.type === 'exo' ? 'Partager cet exercice' : 'Partager cette séquence';
    $('sq-dellist').hidden = D.lists.length < 2;
  }
  function newList(type, name) {
    var l = { id: uid(), type: type, name: name, steps: [] };
    D.lists.push(l); D.active = l.id; return l;
  }
  function initLists() {
    $('sq-tabs').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'sq-addlist') { $('sq-newlist').hidden = false; $('sq-nl-name').value = ''; $('sq-nl-name').focus(); return; }
      commitEdit(); D.active = b.dataset.list; save(); renderSteps();
    });
    $('sq-newlist').addEventListener('submit', function (e) {
      e.preventDefault();
      var type = (document.querySelector('.sq-nl-types [aria-checked=true]') || {}).dataset.type || 'seq';
      var name = $('sq-nl-name').value.trim() || (type === 'exo' ? 'Exercice ' : 'Séquence ') + (D.lists.filter(function (l) { return l.type === type; }).length + 1);
      commitEdit(); newList(type, name); save(); $('sq-newlist').hidden = true; renderSteps(); $('sq-new').focus();
    });
    $('sq-newlist').addEventListener('click', function (e) {
      var b = e.target.closest('.sq-nl-types button'); if (!b) return;
      [].forEach.call(document.querySelectorAll('.sq-nl-types button'), function (x) { x.setAttribute('aria-checked', String(x === b)); });
      $('sq-nl-name').focus();
    });
    $('sq-nl-cancel').addEventListener('click', function () { $('sq-newlist').hidden = true; });
    $('sq-rename').addEventListener('click', function () {
      var a = L(), v = prompt('Nouveau nom :', a.name); if (v === null) return;
      v = v.trim().slice(0, 80); if (!v) return;
      a.name = v; save(); renderLists();
    });
    $('sq-retype').addEventListener('click', function () {
      var a = L(); a.type = a.type === 'seq' ? 'exo' : 'seq'; save(); renderSteps();
    });
    $('sq-dellist').addEventListener('click', function () {
      var a = L(); if (D.lists.length < 2) return;
      if (!confirm('Supprimer la liste « ' + a.name + ' » (' + a.steps.length + ' étapes) ?\nLes séances déjà enregistrées sont conservées.')) return;
      D.lists = D.lists.filter(function (l) { return l !== a; }); D.active = D.lists[0].id; editingId = null; save(); renderSteps();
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
    $('sq-runname').textContent = (TYPES[s.type || 'seq']) + ' · ' + (s.name || 'Ma séquence de tir');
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
      if (!L().steps.length) return;
      var s = { id: uid(), date: new Date().toISOString(), name: L().name, type: L().type, steps: L().steps.map(function (x) { return { id: x.id, t: x.t }; }), shots: [{}] };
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
      return '<details class="sq-hitem" data-id="' + s.id + '"><summary><span class="sq-type ' + (s.type || 'seq') + '">' + TYPES[s.type || 'seq'] + '</span><b>' + esc(s.name || 'Ma séquence de tir') + '</b><span>' + fmtDate(s.date) + '</span><span>' + n + ' tir' + (n > 1 ? 's' : '') + (live ? ' · en cours' : '') + '</span>' +
        '<span class="sq-bar" title="' + c.v + ' ✓ · ' + c.o + ' ~ · ' + c.r + ' ✗ · ' + c.n + ' ?"><i class="c-v" style="width:' + w('v') + '%"></i><i class="c-o" style="width:' + w('o') + '%"></i><i class="c-r" style="width:' + w('r') + '%"></i><i class="c-n" style="width:' + w('n') + '%"></i></span>' +
        '<span>' + (c.tot ? Math.round(100 * c.v / c.tot) + ' % ✓' : '') + '</span></summary><div class="in">' +
        '<div class="sq-gridwrap">' + gridHTML(s, -1, false) + '</div>' +
        '<p class="sq-actions"><button type="button" class="sq-b" data-act="share">Partager</button> <button type="button" class="sq-b ghost" data-act="csv">Exporter (CSV)</button>' + (live ? '' : ' <button type="button" class="sq-b ghost" data-act="del">Supprimer</button>') + '</p></div></details>';
    }).join('');
  }
  function initHist() {
    $('sq-histlist').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]'); if (!b) return;
      var id = b.closest('.sq-hitem').dataset.id, s = D.sessions.filter(function (x) { return x.id === id; })[0]; if (!s) return;
      if (b.dataset.act === 'del') {
        if (confirm('Supprimer la séance du ' + fmtDate(s.date) + ' ?')) { D.sessions = D.sessions.filter(function (x) { return x !== s; }); save(); renderHist(); }
      } else if (b.dataset.act === 'share') {
        var m = b.closest('.in').querySelector('.sq-msg'); if (!m) { m = document.createElement('p'); m.className = 'sq-msg'; m.id = 'sq-msg-' + s.id; b.parentNode.after(m); }
        share('Ma séance – séquence de tir', sessionText(s), '', m.id);
      } else {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv(s)], { type: 'text/csv;charset=utf-8' }));
        a.download = 'sequence-de-tir-' + s.date.slice(0, 10) + '.csv';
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
  function pageUrl() {
    return location.protocol === 'file:' ? 'https://pistol.montirsportif.com/sequence-de-tir.html' : location.origin + location.pathname;
  }
  function msg(id, t) { var m = $(id); if (!m) return; m.textContent = t; clearTimeout(m._t); m._t = setTimeout(function () { m.textContent = ''; }, 4000); }
  function share(title, text, url, msgId) {
    var full = text + (url ? '\n\n' + url : '');
    function copy() {
      var done = function () { msg(msgId, 'Copié ✓ — collez-le dans un message, un e-mail…'); };
      if (navigator.clipboard) navigator.clipboard.writeText(full).then(done, function () { prompt('Copiez ce texte :', full); });
      else prompt('Copiez ce texte :', full);
    }
    if (navigator.share) {
      var o = { title: title, text: text }; if (url) o.url = url;
      navigator.share(o).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); });
    } else copy();
  }
  function seqText(l) {
    var steps = l.steps;
    return TYPES[l.type] + ' : ' + l.name + ' (' + steps.length + ' étape' + (steps.length > 1 ? 's' : '') + ')\n' +
      steps.map(function (st, i) { return (i + 1) + '. ' + st.t; }).join('\n');
  }
  function seqLink(l) { return pageUrl() + '?seq=' + b64e(JSON.stringify({ n: l.name, y: l.type, s: l.steps.map(function (x) { return x.t; }) })); }
  function sessionText(s0) {
    var s = { date: s0.date, steps: s0.steps, shots: s0.shots.filter(function (sh) { return Object.keys(sh).length; }) };
    var c = stats(s), n = s.shots.length;
    var t = TYPES[s0.type || 'seq'] + ' « ' + (s0.name || 'Ma séquence de tir') + ' » – séance du ' + fmtDate(s.date) + '\n' + n + ' tir' + (n > 1 ? 's' : '') +
      (c.tot ? ' · ' + Math.round(100 * c.v / c.tot) + ' % des étapes correctes' : '') + '\n' +
      '🟩 correcte · 🟧 mitigée · 🟥 pas correcte · ⬛ oubliée\n';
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
      share(L().name, seqText(L()) + '\n\nPour l’ouvrir dans l’application :', seqLink(L()), 'sq-msg');
    });
    $('sq-sharerun').addEventListener('click', function () { var s = curSession(); if (s) share('Ma séance – séquence de tir', sessionText(s), '', 'sq-msg2'); });
  }
  function checkImport() {
    var m = /[?&]seq=([^&#]+)/.exec(location.search); if (!m) return;
    var list;
    var name = 'Séquence reçue', type = 'seq';
    try {
      list = JSON.parse(b64d(decodeURIComponent(m[1])));
      if (list && !Array.isArray(list)) { if (typeof list.n === 'string' && list.n.trim()) name = list.n.trim().slice(0, 80); if (list.y === 'exo') type = 'exo'; list = list.s; }
    } catch (e) { list = null; }
    function clean() { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} }
    if (!Array.isArray(list) || !list.length) { clean(); return; }
    list = list.filter(function (x) { return typeof x === 'string' && x.trim(); }).slice(0, 100).map(function (x) { return x.trim().slice(0, 200); });
    var box = $('sq-import');
    box.innerHTML = '<h2 style="margin-top:0">' + (type === 'exo' ? 'Exercice reçu' : 'Séquence reçue') + '</h2><p><span class="sq-type ' + type + '">' + TYPES[type] + '</span> <b>' + esc(name) + '</b> — ' + list.length + ' étape' + (list.length > 1 ? 's' : '') + ' :</p>' +
      '<ol class="seq">' + list.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' +
      '<p class="sq-help">Elle s’ajoutera à vos listes, sans rien effacer.</p>' +
      '<p class="sq-tools"><button type="button" class="sq-b" id="sq-imp-ok">Ajouter à mes listes</button> <button type="button" class="sq-b ghost" id="sq-imp-no">Ignorer</button></p>';
    box.hidden = false;
    $('sq-imp-ok').addEventListener('click', function () {
      var a = L();
      var l = (!a.steps.length && D.lists.length === 1) ? a : newList(type, name);
      l.type = type; l.name = name; l.steps = list.map(function (t) { return { id: uid(), t: t }; });
      D.active = l.id; save(); renderSteps(); box.hidden = true; clean();
      msg('sq-msg', 'Liste ajoutée ✓');
    });
    $('sq-imp-no').addEventListener('click', function () { box.hidden = true; clean(); });
  }

  load(); initEdit(); initTrain(); initHist(); initShare(); initLists();
  renderSteps(); renderTrain(); renderHist(); checkImport();
})();
