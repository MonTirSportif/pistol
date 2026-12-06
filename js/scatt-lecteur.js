/* Mon lecteur SCATT – MonTirSportif. Lit les fichiers .scatt dans le navigateur (rien n'est envoyé). */
// Lecture des anciens fichiers SCATT (.scatt) : conteneur OLE + flux "Contents".
// Format reconstitué à partir de séances réelles, vérifié contre des rapports SCATT Expert.
const EN = /^(en|es)\b/i.test(document.documentElement.getAttribute('lang') || '');
const Lg = (f, e) => EN ? e : f;
const SCATT = (() => {
  const GUID_TRACE = [0x94,0x37,0xa3,0x5f,0x43,0xe9,0xd3,0x11,0xbd,0xf4,0x00,0x80,0x48,0x9e,0x46,0x1b];
  const GUID_HEAD  = [0x92,0x37,0xa3,0x5f,0x43,0xe9,0xd3,0x11,0xbd,0xf4,0x00,0x80,0x48,0x9e,0x46,0x1b];

  // ---------- Conteneur OLE (Compound File Binary) ----------
  function readCFB(buf) {
    const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    const sig = [0xd0,0xcf,0x11,0xe0,0xa1,0xb1,0x1a,0xe1];
    for (let i = 0; i < 8; i++) if (buf[i] !== sig[i]) throw new Error(Lg("Ce fichier n'est pas un fichier SCATT (.scatt) de l'ancien format.", "This is not an old-format SCATT (.scatt) file."));
    const ssz = 1 << dv.getUint16(0x1e, true), mssz = 1 << dv.getUint16(0x20, true);
    const dirStart = dv.getUint32(0x30, true), cutoff = dv.getUint32(0x38, true);
    const miniFatStart = dv.getUint32(0x3c, true), difatStart = dv.getUint32(0x44, true);
    const off = id => (id + 1) * ssz;
    const fatSectors = [];
    for (let i = 0; i < 109; i++) { const s = dv.getUint32(0x4c + 4 * i, true); if (s < 0xfffffffa) fatSectors.push(s); }
    let ds = difatStart;
    while (ds < 0xfffffffa) {
      for (let i = 0; i < ssz / 4 - 1; i++) { const s = dv.getUint32(off(ds) + 4 * i, true); if (s < 0xfffffffa) fatSectors.push(s); }
      ds = dv.getUint32(off(ds) + ssz - 4, true);
    }
    const fat = [];
    for (const s of fatSectors) for (let i = 0; i < ssz / 4; i++) fat.push(dv.getUint32(off(s) + 4 * i, true));
    const chain = (start, table) => { const out = []; let s = start, guard = 0; while (s < 0xfffffffa && guard++ < 1e6) { out.push(s); s = table[s]; } return out; };
    const readChain = (start, size) => {
      const secs = chain(start, fat), out = new Uint8Array(secs.length * ssz);
      secs.forEach((s, i) => out.set(buf.subarray(off(s), off(s) + ssz), i * ssz));
      return size == null ? out : out.subarray(0, size);
    };
    const dir = readChain(dirStart);
    const ddv = new DataView(dir.buffer);
    const entries = [];
    for (let p = 0; p + 128 <= dir.length; p += 128) {
      const nlen = ddv.getUint16(p + 0x40, true);
      let name = ""; for (let i = 0; i < nlen / 2 - 1; i++) name += String.fromCharCode(ddv.getUint16(p + 2 * i, true));
      entries.push({ name, type: dir[p + 0x42], start: ddv.getUint32(p + 0x74, true), size: ddv.getUint32(p + 0x78, true) });
    }
    const root = entries[0];
    const ent = entries.find(e => e.name === "Contents" && e.type === 2);
    if (!ent) throw new Error(Lg("Flux « Contents » introuvable : ce n'est pas une séance SCATT.", "“Contents” stream not found: this is not a SCATT session."));
    if (ent.size >= cutoff) return readChain(ent.start, ent.size);
    const mini = readChain(root.start, root.size);
    const mfRaw = readChain(miniFatStart), mfdv = new DataView(mfRaw.buffer), minifat = [];
    for (let i = 0; i < mfRaw.length / 4; i++) minifat.push(mfdv.getUint32(4 * i, true));
    const secs = chain(ent.start, minifat), out = new Uint8Array(secs.length * mssz);
    secs.forEach((s, i) => out.set(mini.subarray(s * mssz, (s + 1) * mssz), i * mssz));
    return out.subarray(0, ent.size);
  }

  // ---------- Flux de mesures compressé ----------
  function runs(d, dv, p) {
    const v = [];
    for (;;) {
      const c = d[p];
      if (c === 0x11) { const k = d[p + 1]; for (let i = 0; i < k; i++) v.push(dv.getInt8(p + 2 + i)); p += 2 + k; }
      else if (c === 0x12) { const n = d[p + 1]; for (let i = 0; i < n; i++) v.push(dv.getInt16(p + 2 + 2 * i, true)); p += 2 + 2 * n; }
      else if (c === 0x13) { const n = d[p + 1]; for (let i = 0; i < n; i++) v.push(dv.getInt32(p + 2 + 4 * i, true)); p += 2 + 4 * n; }
      else if (c === 0x21) { const k = dv.getUint16(p + 1, true); for (let i = 0; i < k; i++) v.push(dv.getInt8(p + 3 + i)); p += 3 + k; }
      else if (c === 0x22) { const n = dv.getUint16(p + 1, true); for (let i = 0; i < n; i++) v.push(dv.getInt16(p + 3 + 2 * i, true)); p += 3 + 2 * n; }
      else if (c === 0x23) { const n = dv.getUint16(p + 1, true); for (let i = 0; i < n; i++) v.push(dv.getInt32(p + 3 + 4 * i, true)); p += 3 + 4 * n; }
      else return [v, p];
    }
  }
  const find = (d, pat, from = 0, to = d.length) => {
    const out = [];
    outer: for (let i = from; i <= to - pat.length; i++) { for (let j = 0; j < pat.length; j++) if (d[i + j] !== pat[j]) continue outer; out.push(i); }
    return out;
  };
  const utf16 = (d, p, nbytes) => { let s = ""; for (let i = 0; i + 1 < nbytes; i += 2) { const c = d[p + i] | (d[p + i + 1] << 8); if (!c) break; s += String.fromCharCode(c); } return s; };
  const oleDate = v => new Date(Date.UTC(1899, 11, 30) + v * 864e5); // heure locale de l'enregistrement, lue en UTC

  function decode(buf) {
    const d = readCFB(buf), dv = new DataView(d.buffer, d.byteOffset, d.byteLength);
    const nameLen = dv.getUint32(4, true);
    const name = utf16(d, 8, nameLen);
    const traces = find(d, GUID_TRACE), heads = find(d, GUID_HEAD);
    const shots = [];
    let prevEnd = 0, meta = null;
    for (const L of traces) {
      const h = heads.filter(x => x < L && x >= prevEnd).pop();
      let info = {};
      if (h != null) {
        const sl = dv.getUint32(h + 20, true), q = h + 24 + sl;
        info = { code: utf16(d, h + 24, sl), time: oleDate(dv.getFloat64(q, true)), rate: dv.getUint32(q + 16, true), br: dv.getUint32(q + 20, true), match: d[q + 24] === 1 };
        if (!meta) meta = info;
      }
      const n = dv.getUint32(L + 24, true);
      const [v, p] = runs(d, dv, L + 29);
      if (v.length !== 2 * n) throw new Error(Lg(`Coup ${shots.length + 1} : données de trace incomplètes (${v.length}/${2 * n}).`, `Shot ${shots.length + 1}: incomplete trace data (${v.length}/${2 * n}).`));
      const vx = v.slice(0, n), vy = v.slice(n);
      for (const vv of [vx, vy]) // 2e valeur parfois enregistrée en position absolue (arme levée hors champ)
        if (n > 1 && Math.abs(vv[0]) > 20000 && Math.abs(vv[1]) > 20000 && Math.abs(vv[1] - vv[0]) < Math.abs(vv[0]) / 2) vv[1] -= vv[0];
      const x = new Float64Array(n), y = new Float64Array(n);
      let ax = 0, ay = 0;
      for (let i = 0; i < n; i++) { ax += vx[i]; ay += vy[i]; x[i] = ax / 100; y[i] = ay / 100; } // 0,01 mm -> mm
      shots.push({ n, x, y, deleted: d[p + 29] === 1, index: dv.getUint32(p + 30, true), time: oleDate(dv.getFloat64(p + 34, true)), ...info });
      prevEnd = p;
    }
    let comment = "";
    const cm = find(d, [0x5f,0,0x63,0,0x6f,0,0x6d,0,0x6d,0,0x65,0,0x6e,0,0x74,0,0x73,0], prevEnd);
    if (cm.length) { const q = cm[0] + 20; const l = dv.getUint32(q + 2, true); comment = utf16(d, q + 6, l); }
    return { name, comment, ...(meta || {}), shots };
  }

  // ---------- Cibles ISSF (mm) ----------
  const TARGETS = {
    AP10:  { label: Lg("Pistolet 10 m", "10 m pistol"),                 r10: 5.75, w: 8,   cal: 4.5, black: 7, dist: 10 },
    AR10:  { label: Lg("Carabine 10 m", "10 m rifle"),                 r10: 0.25, w: 2.5, cal: 4.5, black: 4, dist: 10 },
    SBP50: { label: Lg("Pistolet 50 m / précision 25 m", "50 m pistol / 25 m precision"), r10: 25,   w: 25,  cal: 5.6, black: 7, dist: 50 },
    SBR50: { label: Lg("Carabine 50 m", "50 m rifle"),                 r10: 5.2,  w: 8,   cal: 5.6, black: 3, dist: 50 },
  };
  const target = code => TARGETS[code] || Object.assign({ unknown: true }, TARGETS.AP10, { label: Lg(`Discipline ${code || "inconnue"}`, `Event ${code || "unknown"}`) });

  // Valeur décimale estimée (troncature au dixième, 10,9 au maximum)
  function scoreAt(r, t) {
    const s = 10 + (t.r10 + t.cal / 2 - r) / t.w;
    if (s < 1) return 0;
    return Math.min(10.9, Math.floor(s * 10 + 1e-9) / 10);
  }

  // Analyse d'un coup : impact estimé + mesures sur la dernière seconde
  const TAU = 0.00113; // s par unité de « ballistic ratio » (ajusté sur 4 séances)
  function analyse(s, t) {
    const o = Math.min(s.index, s.n - 1), R = s.rate || 100, x = s.x, y = s.y;
    const c = (s.br || 0) * R * TAU;
    const ix = x[o] + c * (x[o] - x[Math.max(0, o - 1)]), iy = y[o] + c * (y[o] - y[Math.max(0, o - 1)]);
    const r = Math.hypot(ix, iy);
    const a = Math.max(1, o - R + 1), q = Math.max(1, o - Math.round(R / 4) + 1);
    let L = 0, L2 = 0, mx = 0, my = 0, in10 = 0, cnt = 0;
    const edge = t.r10 + t.cal / 2;
    for (let j = a; j <= o; j++) {
      const st = Math.hypot(x[j] - x[j - 1], y[j] - y[j - 1]);
      L += st; if (j >= q) L2 += st;
      mx += x[j]; my += y[j]; cnt++;
      if (Math.hypot(x[j], y[j]) <= edge) in10++;
    }
    mx /= cnt; my /= cnt;
    return { ix, iy, r, score: scoreAt(r, t), aim: o / R, speed: L * R / cnt, speed250: L2 * R / (o - q + 1),
             hold10: in10 / cnt, mx, my, dist: Math.hypot(ix - mx, iy - my), dir: Math.atan2(iy, ix) };
  }

  return { decode, analyse, target, scoreAt, TARGETS };
})();

(() => {
"use strict";
const $ = id => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";
const fmt = (v, d = 1) => v.toLocaleString(EN ? "en-GB" : "fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const pad = n => String(n).padStart(2, "0");
const dateFr = t => t ? `${pad(t.getUTCDate())}.${pad(t.getUTCMonth() + 1)}.${t.getUTCFullYear()} ${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}` : "";
let S = null, view = "group", sel = 0, TG = null;
// Lecteur : P.pos = position dans la trace (en mesures), null = trace complète
const P = { pos: null, on: false, speed: 1, raf: 0, t0: 0 };

function load(buf) {
  $("ls-err").style.display = "none";
  try {
    const s = SCATT.decode(buf), t = SCATT.target(s.code);
    let k = 0, m = 0;
    s.shots.forEach(sh => {
      sh.a = SCATT.analyse(sh, t);
      sh.counts = sh.match && !sh.deleted;
      sh.label = sh.counts ? String(++m) : (sh.deleted ? Lg("Suppr.", "Del.") : Lg("E", "S") + (++k));
      sh.serie = sh.counts ? Math.ceil(m / 10) : null;
    });
    S = { ...s, t };
    sel = Math.max(0, s.shots.findIndex(x => x.counts));
    $("ls-app").hidden = false; $("ls-empty").hidden = true;
    render();
  } catch (e) {
    $("ls-err").textContent = Lg("Lecture impossible : ", "Cannot read the file: ") + e.message;
    $("ls-err").style.display = "block";
  }
}

function render() {
  const { t } = S, M = S.shots.filter(x => x.counts);
  $("ls-who").textContent = S.name || Lg("Tireur inconnu", "Unknown shooter");
  const chips = [["", dateFr(S.shots[0]?.time || S.time)], ["", t.label], ["", t.dist + " m"], [Lg("Calibre", "Calibre"), t.cal + " mm"],
    [Lg("Mesures", "Samples"), (S.rate || "?") + "/s"], ["Ballistic ratio", S.br ?? "?"]];
  if (S.comment) chips.push([Lg("Note", "Note"), S.comment]);
  $("ls-chips").innerHTML = chips.map(([k, v]) => `<span class="chip">${k ? k + " " : ""}<b>${esc(String(v))}</b></span>`).join("");
  const sighters = S.shots.filter(x => !x.match).length, del = S.shots.filter(x => x.deleted).length;
  $("ls-note").className = "note" + (t.unknown ? " warn" : "");
  $("ls-note").textContent = Lg(`${M.length} coups de match`, `${M.length} match shots`) + (sighters ? Lg(`, ${sighters} d'essai`, `, ${sighters} sighter${sighters > 1 ? "s" : ""}`) : "") + (del ? Lg(`, ${del} supprimé${del > 1 ? "s" : ""}`, `, ${del} deleted`) : "") + "." +
    (t.unknown ? Lg(" Discipline non reconnue : cible du pistolet 10 m utilisée par défaut, valeurs à prendre avec prudence.", " Event not recognised: 10 m pistol target used by default, treat the values with caution.") : "");

  // Synthèse
  const tot = M.reduce((a, s) => a + s.a.score, 0), totI = M.reduce((a, s) => a + Math.floor(s.a.score), 0);
  let grp = 0; for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length; j++) grp = Math.max(grp, Math.hypot(M[i].a.ix - M[j].a.ix, M[i].a.iy - M[j].a.iy));
  const cx = avg(M, s => s.a.ix), cy = avg(M, s => s.a.iy);
  const times = M.map(s => s.time.getTime()).sort((a, b) => a - b);
  const dur = times.length > 1 ? (times[times.length - 1] - times[0]) / 60000 : 0;
  const tiles = [[Lg("Total décimal*", "Decimal total*"), fmt(tot)], [Lg("Total entier*", "Whole total*"), totI], [Lg("Moyenne*", "Average*"), fmt(M.length ? tot / M.length : 0, 2)],
    [Lg("Groupement", "Group"), fmt(grp) + " <small>mm</small>"], [Lg("Centre du groupe", "Group centre"), fmt(Math.hypot(cx, cy)) + " <small>mm</small>"],
    [Lg("Vitesse moyenne", "Average speed"), fmt(avg(M, s => s.a.speed)) + " <small>mm/s</small>"],
    [Lg("Temps de visée", "Aiming time"), fmt(avg(M, s => s.a.aim)) + " <small>s</small>"], [Lg("Tenue dans le 10", "Hold in the 10"), Math.round(100 * avg(M, s => s.a.hold10)) + " <small>%</small>"],
    [Lg("Durée", "Duration"), Math.round(dur) + " <small>min</small>"]];
  $("ls-tiles").innerHTML = tiles.map(([k, v]) => `<div class="tile"><div class="k">${k}</div><div class="v">${v}</div></div>`).join("");
  const ser = {}; M.forEach(s => { (ser[s.serie] ||= []).push(s.a.score); });
  $("ls-series").innerHTML = Object.entries(ser).map(([n, a]) => `<div class="s">${Lg("Série", "Series")} ${n}<b>${fmt(a.reduce((x, y) => x + y, 0))}</b>${a.reduce((x, y) => x + Math.floor(y), 0)} pts</div>`).join("");

  // Tableau
  $("ls-rows").innerHTML = S.shots.map((s, i) => {
    const a = s.a, low = s.counts && a.score < (t.w >= 20 ? 9 : 10);
    return `<tr data-i="${i}" tabindex="0" class="${i === sel ? "sel" : ""} ${s.counts ? "" : "muted"}">
      <td>${s.label}</td><td>${s.serie ?? "—"}</td><td class="${low ? "low" : ""}">${fmt(a.score)}</td>
      <td>${arrow(a)}</td><td>${fmt(a.aim)} s</td><td>${Math.round(a.hold10 * 100)} %</td>
      <td>${fmt(a.speed)}</td><td>${fmt(a.speed250)}</td><td>${fmt(a.dist)} mm</td></tr>`;
  }).join("");
  drawChart(M);
  select(sel, false);
}

function select(i, scroll = true) {
  if (!S) return;
  sel = Math.max(0, Math.min(S.shots.length - 1, i));
  document.querySelectorAll("#ls-rows tr").forEach(tr => tr.classList.toggle("sel", +tr.dataset.i === sel));
  if (scroll) document.querySelector(`#ls-rows tr[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  const s = S.shots[sel], a = s.a;
  const tag = s.deleted ? `<span class="pill del">${Lg("Supprimé", "Deleted")}</span>` : !s.match ? `<span class="pill sighter">${Lg("Coup d'essai", "Sighter")}</span>` : `<span class="pill">${Lg("Série", "Series")} ${s.serie}</span>`;
  $("ls-shot").innerHTML = `
    <div class="head"><div class="num">${s.counts ? Lg("Coup ", "Shot ") + s.label : s.label}<small>${dateFr(s.time).slice(-5)}</small></div>
      <div style="display:flex;gap:6px;align-items:center">${tag}
      <button class="ls-btn ghost" type="button" data-step="-1" aria-label="${Lg("Coup précédent", "Previous shot")}">←</button>
      <button class="ls-btn ghost" type="button" data-step="1" aria-label="${Lg("Coup suivant", "Next shot")}">→</button></div></div>
    <dl class="kv">
      <div><dt>${Lg("Valeur estimée*", "Estimated score*")}</dt><dd>${fmt(a.score)}</dd></div>
      <div><dt>Direction</dt><dd>${arrow(a)} ${fmt(a.r)} mm</dd></div>
      <div><dt>${Lg("Temps de visée", "Aiming time")}</dt><dd>${fmt(a.aim)} s</dd></div>
      <div><dt>${Lg("Tenue dans le 10", "Hold in the 10")}</dt><dd>${Math.round(a.hold10 * 100)} %</dd></div>
      <div><dt>${Lg("Vitesse 1 s", "Speed 1 s")}</dt><dd>${fmt(a.speed)} mm/s</dd></div>
      <div><dt>${Lg("Vitesse 250 ms", "Speed 250 ms")}</dt><dd>${fmt(a.speed250)} mm/s</dd></div>
      <div><dt>${Lg("Écart visée moyenne – impact", "Average aim – shot distance")}</dt><dd>${fmt(a.dist)} mm</dd></div>
      <div><dt>${Lg("Trace enregistrée", "Recorded trace")}</dt><dd>${fmt(s.n / (s.rate || 100))} s</dd></div>
    </dl>`;
  if (P.on) P.pos = 0; else P.pos = null;
  drawTarget();
  drawChartSel();
  updatePlayer();
}

function drawTarget() {
  const svg = $("ls-target"), t = S.t, s = S.shots[sel], a = s.a;
  const ring = k => t.r10 + (10 - k) * t.w, outer = ring(1);
  const pts = S.shots.filter(x => $("ls-showAll").checked ? (x.counts || x === s) : x === s);
  let V;
  if (view === "full") V = outer * 1.04;
  else if (view === "shot") {
    const o = s.index, R = s.rate || 100; let m = Math.hypot(a.ix, a.iy);
    for (let j = Math.max(0, o - R); j <= Math.min(s.n - 1, o + Math.round(R * 0.2)); j++) m = Math.max(m, Math.hypot(s.x[j], s.y[j]));
    V = Math.max(m * 1.15, ring(9) * 1.1);
  } else {
    let m = 0; pts.forEach(x => m = Math.max(m, Math.hypot(x.a.ix, x.a.iy)));
    V = Math.max(m + t.cal, ring(9)) * 1.18;
  }
  V = Math.min(V, outer * 1.04);
  svg.setAttribute("viewBox", `${-V} ${-V} ${2 * V} ${2 * V}`);
  svg.innerHTML = "";
  const u = V / 300; // ~1 px d'écran
  const el = (n, at, p = svg) => { const e = document.createElementNS(NS, n); for (const k in at) e.setAttribute(k, at[k]); p.appendChild(e); return e; };
  rings(svg, V, u);
  // impacts
  pts.forEach(x => {
    if (x === s) return;
    el("circle", { cx: x.a.ix, cy: x.a.iy, r: t.cal / 2, fill: "#dfe8f4", stroke: "#1b1f23", "stroke-width": u * 0.8, opacity: .9 });
  });
  TG = { g: el("g", {}), u };
  drawPhaseTargets();
  drawTrace();
}

// Fond de cible (zones et numéros) dans un SVG de demi-largeur V
function rings(svg, V, u) {
  const t = S.t, ring = k => t.r10 + (10 - k) * t.w;
  const el = (n, at) => { const e = document.createElementNS(NS, n); for (const k in at) e.setAttribute(k, at[k]); svg.appendChild(e); return e; };
  el("rect", { x: -V, y: -V, width: 2 * V, height: 2 * V, fill: "var(--paper)" });
  el("circle", { r: ring(t.black), fill: "var(--black)" });
  for (let k = 1; k <= 10; k++) {
    const r = ring(k);
    el("circle", { r, fill: "none", stroke: k > t.black ? "var(--ringOnBlack)" : "#3b4046", "stroke-width": u * (k === 10 ? 1.4 : 1) });
    if (k < 10 && r * 1.0 > u * 18) {
      const lr = r - t.w / 2, fs = Math.min(t.w * 0.45, u * 16);
      [[0, -lr], [0, lr], [-lr, 0], [lr, 0]].forEach(([x, y]) => {
        if (Math.abs(x) < V && Math.abs(y) < V) el("text", { x, y, "font-size": fs, "text-anchor": "middle", "dominant-baseline": "central",
          fill: k > t.black ? "var(--ringOnBlack)" : "#3b4046", "font-family": "Barlow Condensed, sans-serif" }).textContent = k;
      });
    }
  }
}

// ---------- Les 4 phases de la trace, chacune sur sa propre cible ----------
// Vert : jusqu'à 1 s avant le coup ; jaune : de 1 s à 0,2 s ; bleu : les 0,2 dernières s (le lâcher) ; rouge : après le coup.
const PHASES = [
  { c: "#2e9e44", t: Lg("Vert", "Green"), d: Lg("jusqu’à 1 s avant", "up to 1 s before"), w: 1.6, r: (o, R, b) => [0, o - R] },
  { c: "#e3b60b", t: Lg("Jaune", "Yellow"), d: Lg("de 1 s à 0,2 s", "from 1 s to 0.2 s"), w: 2.2, r: (o, R, b) => [o - R, o - b] },
  { c: "#2f6fd6", t: Lg("Bleu", "Blue"), d: Lg("0,2 dernière s (lâcher)", "last 0.2 s (release)"), w: 2.6, r: (o, R, b) => [o - b, o] },
  { c: "#d63a2f", t: Lg("Rouge", "Red"), d: Lg("après le coup", "after the shot"), w: 2.2, r: (o, R, b, end) => [o, end] }
];
let PH = null;
function phaseBox() {
  let box = $("ls-phases");
  if (box) return box;
  const st = document.createElement("style");
  st.textContent = `#ls .phases{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.5rem;margin-top:.7rem}
@media (max-width:560px){#ls .phases{grid-template-columns:repeat(2,minmax(0,1fr))}}
#ls .phases figure{margin:0;display:flex;flex-direction:column;gap:.25rem;min-width:0}
#ls .phases svg{width:100%;aspect-ratio:1;display:block;border-radius:8px;background:#f4f6f8;border:2px solid transparent}
#ls .phases figcaption{font-size:.74rem;line-height:1.25;color:var(--mut2)}
#ls .phases figcaption b{display:block;color:#16202a;font-size:.82rem}
#ls .phases figcaption i{display:inline-block;width:12px;height:3px;border-radius:2px;vertical-align:middle;margin-right:4px}
#ls .phases-t{margin:.8rem 0 0;font-size:.82rem;color:var(--mut2)}
#ls .phases figure{cursor:zoom-in;border-radius:10px}
#ls .phases figure:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
#ls .phz{position:fixed;inset:0;z-index:1000;background:rgba(15,20,28,.72);display:flex;align-items:center;justify-content:center;padding:12px}
#ls .phz[hidden]{display:none}
#ls .phz-box{background:#fff;border-radius:14px;width:min(100%,620px);max-height:100%;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:10px;box-shadow:0 10px 40px rgba(0,0,0,.35)}
#ls .phz-head{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
#ls .phz-head b{font-size:1.05rem;color:var(--ink)}#ls .phz-head i{display:inline-block;width:16px;height:4px;border-radius:2px;vertical-align:middle;margin-right:6px}
#ls .phz-sub{font-size:.85rem;color:var(--mut2)}
#ls .phz button{font:inherit;border:1px solid var(--line);background:#fff;border-radius:10px;min-width:44px;min-height:44px;cursor:pointer;color:var(--ink)}
#ls .phz svg{width:100%;height:auto;max-height:min(68vh,560px);aspect-ratio:1;display:block;margin:0 auto;border-radius:10px}
#ls .phz-nav{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.85rem;color:var(--mut2)}
html.phz-on{overflow:hidden}`;
  document.head.appendChild(st);
  const t = document.createElement("p"); t.className = "phases-t"; t.textContent = Lg("La trace en 4 temps : chaque couleur sur sa cible (zoom propre à chaque phase)", "The trace in 4 phases: each colour on its own target (each phase has its own zoom)");
  box = document.createElement("div"); box.className = "phases"; box.id = "ls-phases";
  box.innerHTML = PHASES.map((p, i) => `<figure tabindex="0" role="button" aria-label="${Lg("Agrandir la trace", "Enlarge the trace:")} ${p.t.toLowerCase()}" data-phi="${i}"><svg role="img" aria-label="${Lg("Trace", "Trace")} ${p.t.toLowerCase()}: ${p.d}" data-ph="${i}"></svg><figcaption><b><i style="background:${p.c}"></i>${p.t}</b>${p.d}<span class="ph-st"></span></figcaption></figure>`).join("");
  const leg = document.querySelector("#ls .legend");
  leg.after(t); t.after(box);
  box.addEventListener("click", e => { const f = e.target.closest("[data-phi]"); if (f) phzOpen(+f.dataset.phi); });
  box.addEventListener("keydown", e => { if (e.key === "Enter") { const f = e.target.closest("[data-phi]"); if (f) { phzOpen(+f.dataset.phi); e.preventDefault(); } } });
  return box;
}
// Agrandissement d'une des cibles de phase (suit la lecture et le changement de coup)
let PZ = null, PZback = null;
function phzEl() {
  let o = $("ls-phz");
  if (o) return o;
  o = document.createElement("div"); o.id = "ls-phz"; o.className = "phz"; o.hidden = true;
  o.innerHTML = `<div class="phz-box" role="dialog" aria-modal="true" aria-labelledby="ls-phz-t"><div class="phz-head"><div><b id="ls-phz-t"></b><div class="phz-sub" id="ls-phz-s"></div></div><button type="button" data-phz="close" aria-label="${Lg("Fermer", "Close")}">✕</button></div><svg id="ls-phz-svg" role="img"></svg><div class="phz-nav"><button type="button" data-phz="-1" aria-label="${Lg("Phase précédente", "Previous phase")}">◀</button><span>${Lg("Lecture ▶ et ← → (coups) restent actifs", "Play ▶ and ← → (shots) stay active")}</span><button type="button" data-phz="1" aria-label="${Lg("Phase suivante", "Next phase")}">▶</button></div></div>`;
  document.getElementById("ls").appendChild(o);
  o.addEventListener("click", e => {
    if (e.target === o) return phzClose();
    const b = e.target.closest("[data-phz]"); if (!b) return;
    if (b.dataset.phz === "close") return phzClose();
    PZ = (PZ + (+b.dataset.phz) + PHASES.length) % PHASES.length; drawPhaseZoom();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && PZ != null) phzClose(); });
  return o;
}
function phzOpen(i) { const o = phzEl(); PZ = i; PZback = document.activeElement; o.hidden = false; document.documentElement.classList.add("phz-on"); drawPhaseZoom(); o.querySelector('[data-phz="close"]').focus(); }
function phzClose() { const o = $("ls-phz"); if (!o) return; o.hidden = true; PZ = null; document.documentElement.classList.remove("phz-on"); if (PZback && PZback.focus) try { PZback.focus(); } catch (e) {} }
function drawPhaseZoom() {
  if (PZ == null || !PH) return;
  const ph = PH[PZ], p = ph.p, svg = $("ls-phz-svg"), V = ph.Vz, u = V / 260;
  $("ls-phz-t").innerHTML = `<i style="background:${p.c}"></i>${p.t} · ${p.d}`;
  $("ls-phz-s").innerHTML = (S.shots[sel].counts ? Lg("Coup ", "Shot ") + S.shots[sel].label : S.shots[sel].label) + " · " + ph.st;
  svg.setAttribute("aria-label", `Trace ${p.t.toLowerCase()} agrandie`);
  svg.setAttribute("viewBox", `${-V} ${-V} ${2 * V} ${2 * V}`); svg.replaceChildren();
  rings(svg, V, u);
  const g = document.createElementNS(NS, "g"); svg.appendChild(g);
  paintPhase(g, u, ph.from, ph.to, p);
}
function drawPhaseTargets() {
  const box = phaseBox(), s = S.shots[sel], a = s.a, t = S.t, { o, R, end } = bounds(s), b = Math.round(R * 0.2);
  const outer = t.r10 + 9 * t.w, ring9 = t.r10 + t.w;
  PH = PHASES.map((p, i) => {
    const svg = box.querySelector(`svg[data-ph="${i}"]`), [f, e] = p.r(o, R, b, end), from = Math.max(0, f), to = Math.min(e, s.n - 1);
    let m = Math.hypot(a.ix, a.iy), L = 0;
    for (let j = from; j <= to; j++) { m = Math.max(m, Math.hypot(s.x[j], s.y[j])); if (j > from) L += Math.hypot(s.x[j] - s.x[j - 1], s.y[j] - s.y[j - 1]); }
    const V = Math.min(outer * 1.04, Math.max(m * 1.15, ring9 * 1.1)), u = V / 110;
    svg.setAttribute("viewBox", `${-V} ${-V} ${2 * V} ${2 * V}`); svg.replaceChildren();
    rings(svg, V, u);
    const g = document.createElementNS(NS, "g"); svg.appendChild(g);
    const sec = (to - from) / R, st = to > from ? `${fmt(sec, sec < 1 ? 2 : 1)} s · ${fmt(L / sec)} mm/s` : (EN ? "no trace" : "pas de trace");
    svg.closest("figure").querySelector(".ph-st").innerHTML = "<br>" + st;
    return { g, u, from, to, p, V, st, Vz: Math.min(V, Math.max(m * 1.2, t.r10 * 1.25, t.cal * 2.5)) };
  });
  drawPhaseZoom();
}
function drawPhaseTraces() {
  if (!PH) return;
  const s = S.shots[sel], a = s.a, t = S.t, { o } = bounds(s), k = curIdx();
  PH.forEach(({ g, u, from, to, p }) => paintPhase(g, u, from, to, p));
  if (PZ != null) { const g = $("ls-phz-svg")?.querySelector("g"); if (g) { const ph = PH[PZ]; paintPhase(g, ph.Vz / 260, ph.from, ph.to, ph.p); } }
}
function paintPhase(g, u, from, to, p) {
  const s = S.shots[sel], a = s.a, t = S.t, { o } = bounds(s), k = curIdx();
  g.replaceChildren();
  const el = at => { const e = document.createElementNS(NS, at.n); delete at.n; for (const q in at) e.setAttribute(q, at[q]); g.appendChild(e); return e; };
  if (k >= o) el({ n: "circle", cx: a.ix, cy: a.iy, r: t.cal / 2, fill: "rgba(224,96,31,.18)", stroke: "#e0601f", "stroke-width": u * 1.4 });
  const end = Math.min(to, k); let d = "";
  for (let j = from; j <= end; j++) d += (d ? "L" : "M") + s.x[j].toFixed(2) + " " + s.y[j].toFixed(2);
  if (d.includes("L")) el({ n: "path", d, fill: "none", stroke: p.c, "stroke-width": u * p.w, "stroke-linejoin": "round", "stroke-linecap": "round" });
  if (P.pos != null && k >= from && k <= to) el({ n: "circle", cx: s.x[k], cy: s.y[k], r: u * 5, fill: p.c, stroke: "#fff", "stroke-width": u * 1.5 });
}

// Bornes de la trace d'un coup : départ o, mesures par seconde R, fin affichée
const bounds = s => { const o = Math.min(s.index, s.n - 1), R = s.rate || 100; return { o, R, end: Math.max(1, Math.min(s.n - 1, o + Math.round(R * 0.3))) }; };
const curIdx = () => { const { end } = bounds(S.shots[sel]); return P.pos == null ? end : Math.min(end, Math.floor(P.pos)); };
// Couleurs SCATT : vert jusqu'à 1 s avant, jaune de 1 s à 0,2 s, bleu les 0,2 dernières s, rouge après le coup
const phase = (j, o, R) => j > o ? "#d63a2f" : j > o - Math.round(R * 0.2) ? "#2f6fd6" : j > o - R ? "#e3b60b" : "#2e9e44";

function drawTrace() {
  if (!TG) return;
  const { g, u } = TG, s = S.shots[sel], a = s.a, t = S.t, { o, R, end } = bounds(s), k = curIdx();
  g.replaceChildren();
  const el = (n, at) => { const e = document.createElementNS(NS, n); for (const q in at) e.setAttribute(q, at[q]); g.appendChild(e); return e; };
  const path = (from, to) => { to = Math.min(to, k, end); let d = ""; for (let j = Math.max(0, from); j <= to; j++) d += (d ? "L" : "M") + s.x[j].toFixed(2) + " " + s.y[j].toFixed(2); return d; };
  const line = (d, stroke, w, extra = {}) => { if (d.length > 1 && d.includes("L")) el("path", { d, fill: "none", stroke, "stroke-width": u * w, "stroke-linejoin": "round", "stroke-linecap": "round", ...extra }); };
  const b = Math.round(R * 0.2);
  line(path(0, o - R), "#2e9e44", 1.3, { opacity: .8 });
  line(path(o - R, o - b), "#e3b60b", 2.2);
  line(path(o - b, o), "#2f6fd6", 2.6);
  line(path(o, end), "#d63a2f", 1.8);
  if (k >= o) {
    // visée moyenne
    const c = u * 7;
    el("path", { d: `M${a.mx - c} ${a.my}H${a.mx + c}M${a.mx} ${a.my - c}V${a.my + c}`, stroke: "#e3b60b", "stroke-width": u * 2.2 });
    // impact sélectionné
    el("circle", { cx: a.ix, cy: a.iy, r: t.cal / 2, fill: "rgba(224,96,31,.45)", stroke: "#e0601f", "stroke-width": u * 2.2 });
  }
  if (P.pos != null && k < end) el("circle", { cx: s.x[k], cy: s.y[k], r: u * 6, fill: phase(k, o, R), stroke: "#fff", "stroke-width": u * 1.8 });
  drawPhaseTraces();
}

// Courbe : distance du point de visée au centre en fonction du temps
const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
function drawCurve() {
  const svg = $("ls-curve"), W = svg.clientWidth || 600, H = 120, pl = 34, pr = 8, pt = 8, pb = 18;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.replaceChildren();
  const s = S.shots[sel], t = S.t, { o, R, end } = bounds(s), k = curIdx();
  const dist = j => Math.hypot(s.x[j], s.y[j]);
  let ym = 0; for (let j = Math.max(0, o - 2 * R); j <= end; j++) ym = Math.max(ym, dist(j));
  ym = Math.max(ym * 1.1, t.r10 + t.w);
  const X = j => pl + j / end * (W - pl - pr), Y = v => pt + (1 - Math.min(v, ym) / ym) * (H - pt - pb);
  const el = (n, at) => { const e = document.createElementNS(NS, n); for (const q in at) e.setAttribute(q, at[q]); svg.appendChild(e); return e; };
  const ys = nice(ym / 3);
  for (let v = 0; v <= ym; v += ys) {
    el("line", { x1: pl, x2: W - pr, y1: Y(v), y2: Y(v), stroke: "var(--line)" });
    el("text", { x: pl - 5, y: Y(v), "text-anchor": "end", "dominant-baseline": "central", "font-size": 10, fill: "var(--muted)" }).textContent = fmt(v, v < 1 && v > 0 ? 1 : 0);
  }
  const e10 = t.r10 + t.cal / 2;
  if (e10 < ym) {
    el("line", { x1: pl, x2: W - pr, y1: Y(e10), y2: Y(e10), stroke: "#e0601f", "stroke-dasharray": "4 3", opacity: .8 });
    el("text", { x: pl + 4, y: Y(e10) - 4, "text-anchor": "start", "font-size": 10, fill: "#e0601f" }).textContent = "bord du 10";
  }
  // graduations en secondes par rapport au départ du coup
  const span = end / R, xs = [1, 2, 5, 10, 20, 30, 60].find(v => span / v <= 8) || 60;
  for (let sec = -Math.floor(o / R / xs) * xs; o + sec * R <= end; sec += xs) {
    const x = X(o + sec * R);
    if (x < pl - 1) continue;
    el("text", { x, y: H - 4, "text-anchor": "middle", "font-size": 10, fill: "var(--muted)" }).textContent = sec === 0 ? "coup" : (sec > 0 ? "+" : "−") + Math.abs(sec) + " s";
  }
  el("line", { x1: X(o), x2: X(o), y1: pt, y2: H - pb, stroke: "#3b4046", "stroke-dasharray": "2 3" });
  // tracé par phases, jusqu'à la position du lecteur (1 point par pixel au plus)
  const step = Math.max(1, Math.floor(end / (W - pl - pr)));
  let d = "", col = null;
  const flush = () => { if (d.includes("L")) el("path", { d, fill: "none", stroke: col, "stroke-width": 1.8, "stroke-linejoin": "round" }); };
  for (let j = 0; j <= k; j += (j + step > k && j < k ? k - j : step)) {
    const c = phase(j, o, R), pt2 = X(j).toFixed(1) + " " + Y(dist(j)).toFixed(1);
    if (c !== col) { if (d) { d += "L" + pt2; flush(); } d = "M" + pt2; col = c; } else d += "L" + pt2;
    if (j === k) break;
  }
  flush();
  if (P.pos != null) {
    el("line", { x1: X(k), x2: X(k), y1: pt, y2: H - pb, stroke: "var(--acc)", "stroke-width": 1.5 });
    el("circle", { cx: X(k), cy: Y(dist(k)), r: 3.5, fill: phase(k, o, R), stroke: "#fff", "stroke-width": 1.2 });
  }
  svg.onclick = ev => {
    const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * W;
    P.pos = Math.max(0, Math.min(end, Math.round((x - pl) / (W - pl - pr) * end)));
    refresh();
  };
}

// ---------- Lecteur ----------
function updatePlayer() {
  if (!S) return;
  const s = S.shots[sel], { o, R, end } = bounds(s), k = curIdx(), rel = (k - o) / R;
  const sk = $("ls-seek"); sk.max = end; sk.value = k;
  $("ls-clock").innerHTML = Math.abs(rel) < 0.005 ? Lg("<b>départ du coup</b>", "<b>shot</b>") : `<b>${rel > 0 ? "+" : "−"}${fmt(Math.abs(rel), 2)} s</b> ${rel > 0 ? Lg("après", "after") : Lg("avant", "before")} ${Lg("le coup", "the shot")}`;
  const b = $("ls-play"); b.textContent = P.on ? "❚❚" : "▶"; b.setAttribute("aria-label", P.on ? Lg("Mettre en pause", "Pause") : Lg("Lire la trace", "Play the trace"));
  drawCurve();
}
function refresh() { drawTrace(); updatePlayer(); }
function tick(ts) {
  if (!P.on) return;
  const { R, end } = bounds(S.shots[sel]);
  P.pos += Math.min(0.1, (ts - P.t0) / 1000) * R * P.speed; P.t0 = ts;
  if (P.pos >= end) { P.pos = end; P.on = false; }
  refresh();
  if (P.on) P.raf = requestAnimationFrame(tick);
}
function togglePlay() {
  if (!S) return;
  if (P.on) { P.on = false; cancelAnimationFrame(P.raf); updatePlayer(); return; }
  const { end } = bounds(S.shots[sel]);
  if (P.pos == null || P.pos >= end) P.pos = 0;
  P.on = true; P.t0 = performance.now(); P.raf = requestAnimationFrame(tick);
  refresh();
}

function drawChart(M) {
  const svg = $("ls-chart"), W = svg.clientWidth || 800, H = 150, padL = 34, padB = 18, padT = 8;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = "";
  if (!M.length) return;
  const lo = Math.min(9, Math.floor(Math.min(...M.map(s => s.a.score)))), hi = 10.9;
  const y = v => padT + (hi - v) / (hi - lo) * (H - padT - padB), bw = (W - padL) / M.length;
  const el = (n, at) => { const e = document.createElementNS(NS, n); for (const k in at) e.setAttribute(k, at[k]); svg.appendChild(e); return e; };
  for (let v = lo; v <= 10; v += 1) {
    el("line", { x1: padL, x2: W, y1: y(v), y2: y(v), stroke: "var(--line)" });
    el("text", { x: padL - 6, y: y(v), "text-anchor": "end", "dominant-baseline": "central", "font-size": 11, fill: "var(--muted)" }).textContent = v;
  }
  M.forEach((s, i) => {
    const x = padL + i * bw + bw * 0.15, v = s.a.score;
    el("rect", { x, y: y(v), width: bw * 0.7, height: Math.max(1, y(lo) - y(v)), rx: 2, fill: v < 10 ? "#e3b60b" : "#e0601f", "data-i": S.shots.indexOf(s), class: "bar", style: "cursor:pointer" });
    if (i % 10 === 0) el("text", { x: x + bw * 0.35, y: H - 4, "text-anchor": "middle", "font-size": 11, fill: "var(--muted)" }).textContent = i + 1;
  });
  svg.onclick = e => { const i = e.target.dataset?.i; if (i != null) select(+i); };
}
function drawChartSel() {
  document.querySelectorAll("#ls-chart .bar").forEach(b => b.setAttribute("stroke", +b.dataset.i === sel ? "var(--ink)" : "none"));
}

const avg = (A, f) => A.length ? A.reduce((x, s) => x + f(s), 0) / A.length : 0;
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const arrow = a => a.r < 0.05 ? "•" : `<span class="arrow" style="transform:rotate(${(a.dir * 180 / Math.PI).toFixed(0)}deg)" aria-label="direction">→</span>`;

// Contrôles
$("ls-open").onclick = () => $("ls-file").click();
$("ls-file").onchange = e => { const f = e.target.files[0]; if (f) f.arrayBuffer().then(b => load(new Uint8Array(b))); e.target.value = ""; };
$("ls-shot").onclick = e => { const b = e.target.closest("[data-step]"); if (b) select(sel + (+b.dataset.step)); };
$("ls-rows").onclick = e => { const tr = e.target.closest("tr"); if (tr) select(+tr.dataset.i); };
$("ls-rows").onkeydown = e => { if (e.key === "Enter") { const tr = e.target.closest("tr"); if (tr) select(+tr.dataset.i); } };
$("ls-showAll").onchange = drawTarget;
$("ls-play").onclick = togglePlay;
$("ls-rew").onclick = () => { if (S) { P.pos = 0; refresh(); } };
$("ls-seek").oninput = e => { if (S) { P.pos = +e.target.value; refresh(); } };
document.querySelectorAll("[data-speed]").forEach(b => b.onclick = () => {
  P.speed = +b.dataset.speed;
  document.querySelectorAll("[data-speed]").forEach(x => x.setAttribute("aria-pressed", x === b));
});
const views = { "ls-vGroup": "group", "ls-vShot": "shot", "ls-vFull": "full" };
Object.keys(views).forEach(id => $(id).onclick = () => { view = views[id]; Object.keys(views).forEach(k => $(k).setAttribute("aria-pressed", k === id)); drawTarget(); });
document.addEventListener("keydown", e => {
  if (!S || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.target.isContentEditable) return;
  if (e.key === " " && !/BUTTON|A|TR/.test(e.target.tagName)) { togglePlay(); e.preventDefault(); return; }
  if (e.key === "ArrowRight") { select(sel + 1); e.preventDefault(); }
  if (e.key === "ArrowLeft") { select(sel - 1); e.preventDefault(); }
});
let dragN = 0;
const dz = () => $("ls-dropzone");
addEventListener("dragenter", e => { e.preventDefault(); dragN++; dz().classList.add("over"); });
addEventListener("dragleave", () => { if (--dragN <= 0) { dragN = 0; dz().classList.remove("over"); } });
addEventListener("dragover", e => e.preventDefault());
addEventListener("drop", e => { e.preventDefault(); dragN = 0; dz().classList.remove("over"); const f = e.dataTransfer.files[0]; if (f) f.arrayBuffer().then(b => load(new Uint8Array(b))); });
addEventListener("resize", () => { if (S) { drawChart(S.shots.filter(x => x.counts)); drawChartSel(); drawCurve(); } });


})();
