// Rutina diaria - router de pestañas y render.
import * as S from './store.js';
import * as sync from './sync.js';
import * as G from './gym.js';
import * as L from './lists.js';
import * as F from './food.js';
import * as SP from './supps.js';
import * as V from './voice.js';
import * as W from './water.js';
import * as TH from './theme.js';
import * as SLP from './sleep.js';

// ---------- iconos SVG inline ----------
const P = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  snow: '<path d="M12 2v20M4.9 7l14.2 10M19.1 7L4.9 17M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/>',
  utensils: '<path d="M6 3v8a2 2 0 0 0 2 2v8M10 3v8a2 2 0 0 1-2 2M17 21V3c-2.5 1.5-3.5 5-3.5 8H17"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  pill: '<path d="M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7zM8.5 8.5l7 7"/>',
  coffee: '<path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M7 2v2M11 2v2"/>',
  sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  lips: '<path d="M3 12c3-4 6-4 9-2 3-2 6-2 9 2-3 5-6 6-9 6s-6-1-9-6zM3 12h18"/>',
  walk: '<circle cx="13" cy="4.5" r="2"/><path d="M9 21l2-6-2.5-2.5L10 8l3.5 1.5L16 12M11 15l3 2 1 4M9.5 12.5L7 14"/>',
  home: '<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
  heart: '<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  undo: '<path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  archive: '<path d="M3 5h18v4H3zM5 9v10h14V9M10 13h4"/>',
  alert: '<path d="M12 3l10 18H2zM12 10v5M12 18v.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 10a4 4 0 0 1-.5 8z"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  today: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  eyeoff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  pin: '<path d="M9 3h6l-1 6 3 3v2H7v-2l3-3zM12 14v7"/>',
  move: '<path d="M8 8l4-4 4 4M8 16l4 4 4-4M12 4v16"/>',
  f1: '<circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01M8.5 16c1-1.5 2.2-2 3.5-2s2.5.5 3.5 2"/>',
  f2: '<circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01M9 15.5c1-.8 2-1 3-1s2 .2 3 1"/>',
  f3: '<circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01M9 15h6"/>',
  f4: '<circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01M9 14c1 1 2 1.4 3 1.4s2-.4 3-1.4"/>',
  f5: '<circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01M8 13.5c1 2.5 2.5 3.5 4 3.5s3-1 4-3.5z"/>',
};
const ico = (n, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${P[n] || P.star}</svg>`;
const HABIT_ICONS = ['sun', 'moon', 'drop', 'snow', 'utensils', 'bolt', 'sparkles', 'lips', 'walk', 'home', 'box', 'heart', 'trash', 'star'];
const BLOCKS = [
  { id: 'manana', name: 'Mañana', color: 'var(--manana)', icon: 'sun' },
  { id: 'tarde', name: 'Tarde', color: 'var(--tarde)', icon: 'sun' },
  { id: 'noche', name: 'Noche', color: 'var(--noche)', icon: 'moon' },
];
const DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

// ---------- utilidades ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtN = (n) => Math.round(n).toLocaleString('es-PE');
const dFmt = new Intl.DateTimeFormat('es-PE', { weekday: 'long', day: 'numeric', month: 'long' });
const dFull = { format: (d) => { const t = dFmt.format(d).toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); } };
const dShort = new Intl.DateTimeFormat('es-PE', { weekday: 'short', day: 'numeric', month: 'short' });
const dMon = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short' });
const uid = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

const ui = { tab: 'hoy', date: S.todayKey(), followToday: true, weekAnchor: S.todayKey(), habSub: 'list', waterAll: false, pop: null, toast: '', gymSheet: null, gymOpt: null, drafts: {}, taskDone: false, shopDone: false, gcal: null, orderSheet: null, ing: {}, rform: null, skipOpen: {}, swOpen: null, noClickUntil: 0, vsupp: null, wform: null, went: null, gexGrp: null, gexBack: null };

function toast(msg) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function toastAction(msg, label, fn) {
  const el = document.createElement('div'); el.className = 'toast tact';
  const sp = document.createElement('span'); sp.textContent = msg;
  const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
  b.addEventListener('click', () => { el.remove(); fn(); });
  el.append(sp, b); document.body.appendChild(el);
  setTimeout(() => el.remove(), 9000);
}
const dots = (n) => String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- componentes ----------
function ring(pct) {
  const v = Math.max(0, Math.min(100, Math.round(pct)));
  return `<div class="stk" role="img" aria-label="Progreso ${v}%"><span class="stk-k">Avance</span><b class="stk-n">${v}<small>%</small></b><span class="stk-bar"><i style="width:${v}%"></i></span></div>`;
}
const chk = (on) => `<span class="chk ${on ? 'on' : ''}">${ico('check', 'stroke-width="3"')}</span>`;
const alertBox = (txt, kind = '', icon = 'alert') => `<div class="alert ${kind}">${ico(icon)}<div>${txt}</div></div>`;
// Bloque plegable común (config.ui.folded). titleHtml ya viene con HTML; summary se muestra a la derecha si está plegado o no.
function fold(id, titleHtml, bodyHtml, summary = '', actionsHtml = '') {
  const f = F.isFolded(S.getConfig(), id);
  const hd = `<button class="fold-h" type="button" data-a="fold" data-id="${esc(id)}" aria-expanded="${!f}"><span class="fold-t">${titleHtml}</span><span class="fold-s">${esc(summary)}</span>${ico(f ? 'down' : 'up', 'width="18" height="18"')}</button>`;
  return `<div class="fold ${f ? '' : 'open'}" data-fold="${esc(id)}">${actionsHtml ? `<div class="fold-hw">${hd}${actionsHtml}</div>` : hd}${f ? '' : `<div class="fold-b">${bodyHtml}</div>`}</div>`;
}

// ---------- borrador + confirmar (hora/fecha no se guardan hasta tocar ✓) ----------
// dk = clave del borrador: 'sleep|AAAA-MM-DD|bed', 'cfg|sleep.wakeFrom', 'tdue|id'
function dfield(label, type, dk, saved, extra = '') {
  const draft = ui.drafts[dk], val = draft !== undefined ? draft : (saved || ''), dirty = draft !== undefined && draft !== (saved || '');
  const inp = `<input class="inp" type="${type}" data-c="draft" data-dk="${esc(dk)}" data-saved="${esc(saved || '')}" value="${esc(val)}" ${extra}>`;
  const acts = `<span class="dact ${dirty ? '' : 'hide'}"><button class="icobtn dok" type="button" data-a="draft-ok" data-dk="${esc(dk)}" aria-label="Guardar">${ico('check', 'stroke-width="3"')}</button><button class="icobtn dno" type="button" data-a="draft-no" data-dk="${esc(dk)}" aria-label="Descartar">${ico('x')}</button></span>`;
  const box = `<span class="dfld">${inp}${acts}</span>`;
  return label ? `<label class="fld"><span>${label}</span>${box}</label>` : box;
}
function commitDraft(dk) {
  const v = ui.drafts[dk]; if (v === undefined) return;
  const [kind, a, b] = dk.split('|');
  if (kind === 'sleep') S.updateDay(a, (d) => { d.sleep = d.sleep || {}; d.sleep[b] = v; });
  else if (kind === 'caf') { if (!v) { delete ui.drafts[dk]; render(); return; } S.updateDay(a, (d) => { const e = (d.caffeine || [])[Number(b)]; if (e) e.at = v; }); }
  else if (kind === 'cfg') { const path = a.split('.'); S.updateConfig((cfg) => { let o = cfg; for (let i = 0; i < path.length - 1; i++) o = o[path[i]]; o[path[path.length - 1]] = v; }); }
  else if (kind === 'tdue') S.updateConfig((c) => { const t = c.tasks.find((x) => x.id === a); if (t) { t.due = v || null; if (v) { t.week = null; if (!t.firstDue || v < t.firstDue) t.firstDue = v; } } });
  delete ui.drafts[dk]; render();
}

// ---------- vista HOY ----------
function viewHoy() {
  const k = ui.date, today = S.todayKey(), isToday = k === today, cfg = S.getConfig(), day = S.getDay(k);
  const prog = S.dayProgress(k);
  const head = `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">${isToday ? 'Hoy' : 'Editando un día'}</div><h1 class="hdr-title">${esc(dFull.format(S.parseKey(k)))}</h1></div>${ring(prog.pct)}</header>`;
  let banner = '';
  if (!isToday) banner = `<div class="banner">${ico('cal', 'width="20" height="20"')}<span>Estás viendo un día distinto de hoy.</span><button class="btn" data-a="go-today">Volver a hoy</button></div>`;
  if (day.skipped) {
    return head + banner + `<div class="banner"><span>Este día está marcado como <b>no aplica</b> y no cuenta en tus promedios.</span><button class="btn pri" data-a="skip">Restaurar</button></div><div class="skipped">${hoyBody(k, day, cfg, isToday)}</div>`;
  }
  return head + banner + hoyBody(k, day, cfg, isToday) + `<div class="sec"><button class="btn ghost block" data-a="skip">Día no aplica (viaje, enfermedad…)</button></div>`;
}

// Registro de secciones de Hoy: cada una devuelve { id, html } (o null si no se muestra).
const SEC_NAMES = { sueno: 'Sueño', tareas: 'Tareas', gimnasio: 'Gimnasio', manana: 'Mañana', tarde: 'Tarde', noche: 'Noche', comidas: 'Comidas', agua: 'Agua', suplementos: 'Suplementos' };
const hoyLayout = () => F.normalizeLayout(S.getConfig().hoyLayout);
// Envuelve una sección: título tocable (pliega, con resumen a la derecha) + chincheta + mover.
function sec(id, name, color, sum, body, fold) {
  const l = hoyLayout(), folded = fold !== undefined ? fold : l.collapsed.includes(id), pinned = l.pinned.includes(id);
  const html = `<section class="sec" data-sec="${id}"><div class="sec-h hx"><button class="sec-t" data-a="sec-fold" data-id="${id}" aria-expanded="${!folded}"><span class="dot" style="--c:${color}"></span><span class="sec-n">${esc(name)}</span><span class="sec-sum">${esc(sum || '')}</span>${ico(folded ? 'down' : 'up', 'width="18" height="18"')}</button><button class="icobtn sec-b ${pinned ? 'on' : ''}" data-a="sec-pin" data-id="${id}" aria-pressed="${pinned}" aria-label="${pinned ? 'Quitar de las fijadas' : 'Fijar arriba'}">${ico('pin')}</button><button class="icobtn sec-b" data-a="sec-move" data-id="${id}" aria-label="Mover sección">${ico('move')}</button></div>${folded ? '' : body}</section>`;
  return { id, html };
}
function hoyBody(k, day, cfg, isToday) {
  const parts = [sleepSection(k, day, cfg), tasksHoy(k), gymCard(k, day), ...BLOCKS.map((b) => blockSection(b, k)), suppSection(k, day, cfg, isToday), mealsSection(k, cfg), waterSection(k, cfg, isToday)];
  const map = new Map(parts.filter(Boolean).map((x) => [x.id, x.html]));
  const ids = F.orderedIds(cfg.hoyLayout).filter((id) => map.has(id));
  return quickNav(ids, k, day, cfg) + ids.map((id) => map.get(id)).join('');
}
// Barra de navegación rápida: un chip por sección visible, en el orden del usuario, con lo que falta.
function secStat(id, k, day, cfg) {
  const none = { n: 0, ok: false, text: '' };
  if (id === 'sueno') { const sl = day.sleep || {}, n = (sl.bed ? 0 : 1) + (sl.wake ? 0 : 1); return { n, ok: n === 0, text: '' }; }
  if (id === 'tareas') { const n = L.tasksForToday(cfg.tasks, S.todayKey()).filter((t) => !t.doneAt).length; return { n, ok: n === 0, text: '' }; }
  if (id === 'gimnasio') {
    const g = day.gym || null; if (g && (g.skipped || g.done)) return { n: 0, ok: true, text: '' };
    const p = G.dayPlan(genv(), k); if (p.type === 'rest' || !p.target) return { n: 0, ok: true, text: '' };
    const n = Math.max(0, p.target - p.doneSets); return { n, ok: n === 0, text: '' };
  }
  if (id === 'manana' || id === 'tarde' || id === 'noche') {
    const req = S.habitsForDay(k).filter((h) => h.block === id && !h.optional && !S.fastBlocked(h, k));
    const n = req.filter((h) => !S.habitIsDone(h, k)).length; return { n, ok: n === 0, text: '' };
  }
  if (id === 'comidas') { const n = cfg.meals.filter((m) => !m.optional && !S.mealState(k, m.id).eaten).length; return { n, ok: n === 0, text: '' }; }
  if (id === 'agua') { const t = S.waterTotal(k), goal = cfg.waterGoalMl || 3300; return { n: 0, ok: t >= goal, text: (t / 1000).toFixed(1).replace('.', ',') + ' L' }; }
  if (id === 'suplementos') { const p = SP.suppProgress(cfg, day), n = p.total - p.done; return { n, ok: p.total > 0 && n === 0, text: '' }; }
  return none;
}
function quickNav(ids, k, day, cfg) {
  if (ids.length < 2) return '';
  const chips = ids.map((id) => {
    const st = secStat(id, k, day, cfg), tail = st.ok ? `<span class="q-ok">${ico('check', 'stroke-width="3"')}</span>` : (st.text ? `<b>${esc(st.text)}</b>` : (st.n ? `<b>${st.n}</b>` : ''));
    return `<button class="qchip ${st.ok ? 'ok' : ''}" type="button" data-a="qnav" data-id="${id}">${esc(SEC_NAMES[id] || id)}${tail}</button>`;
  }).join('');
  return `<nav class="qnav" id="qnav" aria-label="Ir a una sección">${chips}</nav>`;
}
// Scroll suave a una sección de Hoy; si estaba plegada la despliega primero.
function qnavGo(id) {
  const l = hoyLayout();
  if (l.collapsed.includes(id)) S.updateConfig((c) => { c.hoyLayout = F.normalizeLayout(c.hoyLayout); c.hoyLayout.collapsed = c.hoyLayout.collapsed.filter((x) => x !== id); });
  const el = document.querySelector(`[data-sec="${id}"]`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
// Edita el orden de Hoy sin tocar qué secciones están plegadas (mover / fijar nunca despliega nada).
function editHoyOrder(fn) {
  S.updateConfig((c) => {
    const prev = c.hoyLayout && Array.isArray(c.hoyLayout.collapsed) ? c.hoyLayout.collapsed.slice() : [];
    c.hoyLayout = F.normalizeLayout(c.hoyLayout); fn(c.hoyLayout);
    c.hoyLayout.collapsed = F.normalizeLayout({ collapsed: prev }).collapsed;
  });
}
function orderSheetHtml(sel) {
  const l = hoyLayout(), ids = F.orderedIds(l);
  const rows = ids.map((id) => {
    const pinned = l.pinned.includes(id), grp = pinned ? l.pinned : ids.filter((x) => !l.pinned.includes(x)), gi = grp.indexOf(id);
    return `<div class="li ${id === sel ? 'sel' : ''}" data-sid="${id}"><button class="grab" type="button" data-grab="${id}" aria-label="Arrastrar para ordenar">${ico('move')}</button><span class="nm"><b>${esc(SEC_NAMES[id] || id)}</b>${pinned ? '<small>Fijada</small>' : ''}</span><button class="icobtn sec-b ${pinned ? 'on' : ''}" data-a="sec-pin" data-id="${id}" aria-pressed="${pinned}" aria-label="${pinned ? 'Quitar de las fijadas' : 'Fijar arriba'}">${ico('pin')}</button><button class="icobtn" data-a="sec-up" data-id="${id}" ${gi === 0 ? 'disabled' : ''} aria-label="Subir">${ico('up')}</button><button class="icobtn" data-a="sec-down" data-id="${id}" ${gi === grp.length - 1 ? 'disabled' : ''} aria-label="Bajar">${ico('down')}</button></div>`;
  }).join('');
  return `<h2>Ordenar secciones</h2><p class="muted small" style="margin:-8px 0 10px">Arrastra el asa para ordenar, o usa las flechas. Las fijadas (máx. ${F.MAX_PINNED}) siempre van arriba.</p><div class="stack">${rows}</div><div class="btns"><button class="btn pri" data-a="close" style="flex:1">Listo</button></div>`;
}
function orderSheet(sel) { openSheet(orderSheetHtml(sel || '')); ui.orderSheet = sel || ''; }
function secPin(id) {
  if (!F.canPin(S.getConfig().hoyLayout, id)) { toast('Máximo 3 fijadas. Quita una primero.'); return; }
  editHoyOrder((l) => F.togglePin(l, id));
  if (ui.orderSheet != null) setSheet(orderSheetHtml(ui.orderSheet));
}
function secMove(id, dir) {
  editHoyOrder((l) => F.moveSection(l, id, dir));
  if (ui.orderSheet != null) setSheet(orderSheetHtml(ui.orderSheet));
}

// Bloque "Anoche": lo que se guardó en este día (la noche se guarda el día en que despiertas).
function sleepLastNight(k, sl, isToday) {
  const SL = SLP, dk = (f) => 'sleep|' + k + '|' + f;
  const hasAll = sl.bed && sl.wake;
  const lat = SL.latency(sl.lay, sl.bed), mins = SL.sleepMinutes(sl.bed, sl.wake);
  if (hasAll) {
    const parts = [];
    if (sl.lay) parts.push(`Te acostaste <b>${esc(sl.lay)}</b>`);
    parts.push(`dormiste ~<b>${esc(sl.bed)}</b>${lat != null ? ` (tardaste ${lat} min)` : ''}`);
    parts.push(`despertaste <b>${esc(sl.wake)}</b>`);
    parts.push(`<b>${S.fmtDur(mins)}</b> de sueño`);
    const txt = parts.join(' · ').replace(/^dormiste/, 'Dormiste');
    return `<div class="fq" style="margin-top:0">Anoche</div><div class="small" data-sl="sum">${txt}</div><div class="btns"><button class="btn" data-a="sl-edit" data-k="${esc(k)}">Editar</button></div>`;
  }
  const bits = [];
  if (sl.lay) bits.push(`Te acostaste <b>${esc(sl.lay)}</b>`);
  if (sl.bed) bits.push(`dormiste ~<b>${esc(sl.bed)}</b>${lat != null ? ` (tardaste ${lat} min)` : ''}`);
  if (sl.wake) bits.push(`despertaste <b>${esc(sl.wake)}</b>`);
  if (!bits.length) {
    return `<div class="fq" style="margin-top:0">Anoche</div><div class="time-grid">${dfield('Me acosté', 'time', dk('lay'), sl.lay)}${dfield('Me dormí', 'time', dk('bed'), sl.bed)}</div><div class="time-grid" style="margin-top:8px">${dfield('Desperté', 'time', dk('wake'), sl.wake)}</div>`;
  }
  let ask = '';
  if (!sl.bed) {
    if (sl.lay && ui.drafts[dk('bed')] === undefined) ui.drafts[dk('bed')] = sl.lay;
    ask += `<div class="fq">¿A qué hora te dormiste más o menos?</div><div class="sl-adj"><button class="btn" data-a="sl-adj" data-dk="${esc(dk('bed'))}" data-d="-15">−15 min</button>${dfield('', 'time', dk('bed'), sl.bed)}<button class="btn" data-a="sl-adj" data-dk="${esc(dk('bed'))}" data-d="15">+15 min</button></div>`;
  }
  if (!sl.wake) {
    if (isToday && ui.drafts[dk('wake')] === undefined) ui.drafts[dk('wake')] = S.fmtMin(SL.round5(S.nowMin()));
    ask += `<div class="fq">¿A qué hora despertaste?</div>${dfield('', 'time', dk('wake'), sl.wake)}`;
  }
  return `<div class="fq" style="margin-top:0">Anoche</div><div class="small">${bits.join(' · ')}</div>${ask}`;
}
// Bloque "Esta noche": botón "Me estoy acostando" (guarda lay en el día en que terminará la noche).
function sleepTonight(k, cfg, target) {
  const nk = SLP.layDayKey(k, S.nowMin(), S.addDays);
  const nsl = (S.getDay(nk).sleep) || {};
  let body;
  if (nk === k && nsl.lay) return ''; // ya contado en "Anoche" de hoy (después de medianoche)
  if (nsl.lay) body = `<div class="small">Te acostaste a las <b>${esc(nsl.lay)}</b></div><div class="btns"><button class="btn" data-a="sl-edit" data-k="${esc(nk)}" data-only="lay">Editar</button><button class="btn" data-a="sl-undo" data-k="${esc(nk)}">Deshacer</button></div>`;
  else body = `<div class="btns"><button class="btn pri" style="flex:1;min-height:52px" data-a="sl-lay">${ico('moon')}Me estoy acostando</button></div>`;
  let sug = '';
  if (target != null) {
    const opts = [6, 5].map((n) => `<b>${S.fmtMin(target - n * 90 - 15)}</b> (${n} ciclos, ${S.fmtDur(n * 90)})`);
    sug = `<div class="alert info" style="margin-top:12px">${ico('moon')}<div>Para despertar a las <b>${S.fmtMin(target)}</b>, acuéstate a las ${opts.join(' o a las ')}. Ya cuento 15 min para dormirte.</div></div>`;
  }
  return `<div class="fq">Esta noche</div>${body}${sug}`;
}
function sleepEditSheet(k, only) {
  const sl = S.getDay(k).sleep || {}, fld = (f, t) => `<label class="fld"><span>${t}</span><input class="inp" type="time" name="${f}" value="${esc(sl[f] || '')}"></label>`;
  const fields = only === 'lay' ? fld('lay', 'Me acosté') : `${fld('lay', 'Me acosté')}${fld('bed', 'Me dormí (aprox.)')}${fld('wake', 'Desperté')}`;
  openSheet(`<h2>Editar sueño</h2><form id="sleepForm" data-k="${esc(k)}"><div class="stack">${fields}</div><div class="btns"><button class="btn pri" type="submit" style="flex:1">${ico('check')}Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button></div></form>`);
}
function sleepSection(k, day, cfg) {
  const sl = day.sleep || {}; const mins = S.sleepMinutes(sl.bed, sl.wake);
  const cycles = mins ? (mins / 90) : null;
  const wf = S.toMin(cfg.sleep.wakeFrom), wt = S.toMin(cfg.sleep.wakeTo);
  let target = null;
  if (wf != null && wt != null) target = Math.round((wf + (wt < wf ? wt + 1440 : wt)) / 2);
  const isToday = k === S.todayKey();
  const last = sleepLastNight(k, sl, isToday), tonight = isToday ? sleepTonight(k, cfg, target) : '';
  const cafTot = SP.caffeineTotal(cfg, day), cafLate = SP.caffeineEntries(day).some((e) => SP.isLate(cfg, e));
  let cafAlert = '';
  if (cafTot > cfg.caffeine.limit) cafAlert += alertBox(`Hoy llevas <b>${fmtN(cafTot)} mg</b> de cafeína (tu límite es ${fmtN(cfg.caffeine.limit)}). Puede quitarte el sueño esta noche.`, 'bad');
  if (cafLate) cafAlert += alertBox(`Tomaste cafeína después de las <b>${esc(SP.fmtHour12(cfg.caffeine.lateHour))}</b>: puede costarte el sueño.`, 'bad');
  const mel = cfg.showMelatonin !== false ? melatoninRow(k, day, cfg) : '<div class="mel-off">Melatonina oculta · <button class="lnk" data-a="mel-show">Mostrar</button></div>';
  const faces = [1, 2, 3, 4, 5].map((n) => `<button class="face ${sl.quality === n ? 'on' : ''}" data-a="quality" data-v="${n}" aria-label="Calidad ${n} de 5">${ico('f' + n)}</button>`).join('');
  const stats = mins ? `<div class="stats"><div class="stat"><b>${S.fmtDur(mins)}</b><span>dormidas</span></div><div class="stat"><b>${cycles.toFixed(1).replace('.0', '')}</b><span>ciclos de 90 min</span></div></div>` : '';
  return sec('sueno', 'Sueño', 'var(--noche)', mins ? S.fmtDur(mins) : '', `${cafAlert ? `<div class="stack" style="margin-bottom:8px">${cafAlert}</div>` : ''}<div class="card">${last}<div class="fq">¿Cómo te levantaste?</div><div class="faces" role="group" aria-label="¿Cómo te levantaste?">${faces}</div>${mel}${stats}${tonight}</div>`);
}

function melatoninRow(k, day, cfg) {
  const streak = S.melatoninStreak(k), max = cfg.melatonin.maxConsecutive || 2;
  const warn = streak >= max && day.melatonin !== true ? alertBox(`Llevas <b>${streak} noches seguidas</b> con melatonina. <b>Hoy toca descanso.</b>`, 'bad') : '';
  const on = day.melatonin;
  return `<div class="mel"><div class="fq">¿Tomaste melatonina?</div>${warn ? `<div style="margin-bottom:8px">${warn}</div>` : ''}<div class="seg"><button class="pill ${on === true ? 'on' : ''}" data-a="mel" data-v="1">${chk(on === true)}Sí</button><button class="pill ${on === false ? 'on' : ''}" data-a="mel" data-v="0">${chk(on === false)}No</button></div><button class="lnk" data-a="mel-hide">Ocultar melatonina</button></div>`;
}

// Pasos: el chip ya dice "— / 8.000", así que el nombre no repite la meta.
const habitName = (h) => (h.id === 'pasos' && /^[\d.\s]*pasos$/i.test(h.name) ? 'Pasos' : h.name);
function habitRow(h, k, color) {
  const cnt = S.habitCount(h, k), times = Math.max(1, h.timesPerDay || 1), done = cnt >= times;
  const f = h.freq || {}, blocked = S.fastBlocked(h, k);
  let sub = '';
  if (blocked) sub = `<span class="item-sub">${S.fastReason(k) === 'sugar' ? 'No se pudo: tomaste algo con azúcar' : 'No se pudo: ya comiste'}</span>`;
  else if (f.type === 'perWeek') {
    const pd = S.perWeekDone(h, k), n = f.n || 1, left = S.daysLeftInWeek(k), short = pd < n;
    sub = `<span class="item-sub">${pd}/${n} esta semana</span>`;
    if (short) sub += `<span class="item-sub ${left <= 3 ? 'bad-t' : ''}">Quedan ${left} ${left === 1 ? 'día' : 'días'}</span>`;
  } else if (f.type === 'everyN' && (f.n || 1) > 1) sub = `<span class="item-sub">${f.n === 2 ? 'interdiario' : `cada ${f.n} días`}</span>`;
  else if (f.type === 'weekdays') sub = `<span class="item-sub">${esc(S.freqText(h))}</span>`;
  const tag = h.optional ? '<span class="tag">opcional</span>' : '';
  const popped = ui.pop === h.id ? ' pop' : '';
  const cls = `${done ? 'done' : ''} ${h.optional ? 'opt' : ''} ${blocked ? 'blocked' : ''}`;
  const body = `<span class="item-ico">${ico(h.icon)}</span><span class="item-t"><span class="item-name">${esc(habitName(h))}${tag}</span>${sub}</span>`;
  let inner;
  if (h.id === 'pasos' && times === 1) {
    const goal = S.getConfig().goals.steps || 8000, st = S.getDay(k).steps;
    inner = `<div class="item ${cls}${done ? ' on' : ''}${popped}" style="--c:${color}">${body}<button class="chip stp" data-a="steps-edit" aria-label="Escribir los pasos">${st != null ? dots(st) : '—'} / ${dots(goal)}</button><button class="tchk" data-a="hab" data-id="${esc(h.id)}" aria-pressed="${done}" aria-label="Marcar ${esc(habitName(h))}">${chk(done)}</button></div>`;
  } else if (times > 1) {
    inner = `<div class="item ${cls}" style="--c:${color}">${body}<span class="counter"><button class="cbtn" data-a="hab-dec" data-id="${esc(h.id)}" aria-label="Quitar uno">${ico('minus')}</button><span class="cnum ${done ? 'full' : ''}">${cnt}/${times}</span><button class="cbtn" data-a="hab-inc" data-id="${esc(h.id)}" aria-label="Sumar uno">${ico('plus')}</button></span></div>`;
  } else {
    inner = `<button class="item ${cls}${done ? ' on' : ''}${popped}" style="--c:${color}" data-a="hab" data-id="${esc(h.id)}" aria-pressed="${done}">${body}${chk(done)}</button>`;
  }
  return `<div class="swp ${ui.swOpen === h.id ? 'open' : ''}" data-hid="${esc(h.id)}"><button class="swp-del" data-a="hab-remove" data-id="${esc(h.id)}" tabindex="${ui.swOpen === h.id ? 0 : -1}">Quitar</button><div class="swp-in">${inner}</div></div>`;
}

function blockSection(b, k) {
  const list = S.habitsForDay(k).filter((h) => h.block === b.id);
  const hid = S.hiddenToday(k), hiddenN = S.getConfig().habits.filter((h) => !h.archived && hid[h.id] && h.block === b.id).length;
  if (!list.length && !hiddenN) return null;
  const req = list.filter((h) => !h.optional && !S.fastBlocked(h, k)), dn = req.filter((h) => S.habitIsDone(h, k)).length;
  const un = hiddenN ? `<button class="lnk" data-a="hab-unhide" data-b="${b.id}" style="margin-top:6px">Mostrar ocultos de hoy (${hiddenN})</button>` : '';
  return sec(b.id, b.name, b.color, req.length ? `${dn}/${req.length}` : '', `<div class="stack">${list.map((h) => habitRow(h, k, b.color)).join('')}</div>${un}`);
}

const macroLine = (t) => `${fmtN(t.kcal)} kcal · C${fmtN(t.c)} P${fmtN(t.p)} G${fmtN(t.g)} · Na ${fmtN(t.na)} mg`;
const qtyTxt = (f, q) => `${String(Math.round((Number(q) || 0) * 10) / 10).replace('.', ',')} ${F.unitLabel(f.unit)}`;
function mealMut(d, id) {
  d.meals = d.meals || {};
  const m = d.meals[id] = Object.assign({ prepared: false, eaten: false, recipe: null, extras: [] }, d.meals[id]);
  if (!Array.isArray(m.extras)) m.extras = [];
  return m;
}
function dayBars(k, cfg) {
  const g = cfg.goals, nut = S.dayNutrition(k), e = nut.eaten, pl = nut.planned, lvl = F.sodiumLevel(e.na, g.na);
  const rows = [['Calorías', 'kcal', 'kcal', 'var(--ok)'], ['Carbohidratos', 'c', 'g', 'var(--manana)'], ['Proteínas', 'p', 'g', 'var(--tarde)'], ['Grasas', 'g', 'g', 'var(--noche)'], ['Sodio', 'na', 'mg', lvl === 'bad' ? 'var(--bad)' : lvl === 'warn' ? 'var(--warn)' : 'var(--accent)']];
  const bars = rows.map(([lb, f, u, c]) => { const goal = g[f] || 0; return `<div class="mbar"><div class="bar-l"><span>${lb}</span><span><b>${fmtN(e[f])}</b> / ${fmtN(goal)} ${u}${pl[f] > e[f] + 0.5 ? `<small class="plan"> · plan ${fmtN(pl[f])}</small>` : ''}</span></div><div class="bar" style="--c:${c}"><i style="width:${goal ? Math.min(100, (e[f] / goal) * 100) : 0}%"></i></div></div>`; }).join('');
  let warn = '';
  if (lvl !== 'ok') warn = alertBox(`<b>Te pasas de sodio: ${fmtN(e.na)} / ${fmtN(g.na)} mg.</b>${nut.top.length ? ` Lo que más suma hoy: ${nut.top.slice(0, 2).map((x) => esc(x.name)).join(', ')}.` : ''}`, lvl === 'bad' ? 'bad' : '');
  else if (pl.na > g.na) warn = alertBox(`El plan de hoy ya pasa tu meta de sodio: ${fmtN(pl.na)} / ${fmtN(g.na)} mg. Quizá te convenga quitar algún extra.`, 'info', 'info');
  const diff = Math.round((g.kcal || 0) - e.kcal), left = diff >= 0 ? `Te faltan ${fmtN(diff)} kcal` : `Te pasaste por ${fmtN(-diff)} kcal`;
  const leftHtml = g.kcal ? `<p class="kleft ${diff < 0 ? 'bad-t' : ''}">${left}</p>` : '';
  return { card: `<div class="card mday">${bars}${leftHtml}<p class="tiny" style="margin-top:8px">Cuenta solo lo marcado como Comida.</p></div>`, warn, e, left: g.kcal ? left : '' };
}
const extraLabel = (f) => { const q = F.QUICK_EXTRAS.find((x) => x.food === f.id); return q ? q.label : f.name; };
function mealCard(m, k, cfg, n) {
  const st = S.mealState(k, m.id), t = F.mealTotals(cfg, m, st), rec = t.recipe, fm = new Map(cfg.foods.map((f) => [f.id, f]));
  const recs = (m.recipes || []).map((id) => cfg.recipes.find((r) => r.id === id)).filter(Boolean);
  const label = m.optional ? '<span class="tag">opcional</span>' : `<span class="tag">${n}.ª</span>`;
  const note = m.note && !recs.length ? `<span class="tag est">${esc(m.note)}</span>` : '';
  const newRec = `<button class="chip add" data-a="meal-newrec" data-id="${esc(m.id)}">+ Nueva receta</button>`;
  let pick = '';
  if (recs.length > 1) pick = `<div class="chips" role="group" aria-label="Elegir receta">${recs.map((r) => `<button class="chip ${rec && rec.id === r.id ? 'on' : ''}" data-a="meal-rec" data-id="${esc(m.id)}" data-r="${esc(r.id)}" aria-pressed="${!!rec && rec.id === r.id}">${esc(r.name)}</button>`).join('')}${newRec}</div>`;
  else pick = `${recs.length === 1 ? `<div class="meal-rec">${esc(recs[0].name)}</div>` : ''}<div class="chips">${newRec}</div>`;
  const open = !!ui.ing[m.id];
  const ing = rec ? `<button class="ing-t" data-a="ing-toggle" data-id="${esc(m.id)}" aria-expanded="${open}">Ver ingredientes${ico(open ? 'up' : 'down', 'width="16" height="16"')}</button>${open ? `<div class="ing">${rec.items.map((x) => { const f = fm.get(x.food); return f ? `<div class="xrow"><span>${esc(f.name)} · ${esc(qtyTxt(f, x.qty))}</span><span>${fmtN(F.foodPer(f, x.qty).kcal)} kcal</span></div>` : ''; }).join('')}</div>` : ''}` : '';
  const quick = (m.extras || []).map((id) => fm.get(id)).filter(Boolean).map((f) => `<button class="chip add" data-a="extra-quick" data-id="${esc(m.id)}" data-f="${esc(f.id)}" data-q="${F.usualQty(f)}">+ ${esc(extraLabel(f))}</button>`).join('') + `<button class="chip add" data-a="extra-other" data-id="${esc(m.id)}">+ Otro</button>`;
  const exl = st.extras.map((x, i) => {
    const f = fm.get(x.food); if (!f) return '';
    const t2 = F.foodPer(f, x.qty);
    return `<div class="xrow"><span class="xn">${esc(f.name)}<small>${fmtN(t2.kcal)} kcal · Na ${fmtN(t2.na)}</small></span><span class="xstep"><button class="cbtn" data-a="extra-step" data-id="${esc(m.id)}" data-i="${i}" data-d="-1" aria-label="Menos ${esc(f.name)}">${ico('minus')}</button><b>${esc(qtyTxt(f, x.qty))}</b><button class="cbtn" data-a="extra-step" data-id="${esc(m.id)}" data-i="${i}" data-d="1" aria-label="Más ${esc(f.name)}">${ico('plus')}</button></span><button class="icobtn" data-a="extra-del" data-id="${esc(m.id)}" data-i="${i}" aria-label="Quitar ${esc(f.name)}">${ico('x')}</button></div>`;
  }).join('');
  const sum = `${fmtN(t.total.kcal)} kcal${st.eaten ? ' · Comida ✓' : st.prepared ? ' · Preparada ✓' : ''}`;
  const body = `${pick}<div class="meal-macros">${esc(macroLine(t.total))}</div>${ing}<div class="chips">${quick}</div>${exl ? `<div class="xlist">${exl}</div>` : ''}<div class="meal-btns"><button class="pill ${st.prepared ? 'on' : ''}" data-a="meal-prep" data-id="${esc(m.id)}">${chk(st.prepared)}Preparada</button><button class="pill ${st.eaten ? 'on' : ''}" data-a="meal-eat" data-id="${esc(m.id)}">${chk(st.eaten)}Comida</button></div>`;
  return `<div class="card meal ${m.optional ? 'opt' : ''}">${fold('meal-' + m.id, `<span class="meal-name">${esc(m.name)}${label}${note}</span>`, body, sum)}</div>`;
}
function mealsSection(k, cfg) {
  const meals = cfg.meals;
  if (!meals.length) return null;
  const req = meals.filter((m) => !m.optional);
  const missing = req.map((m, i) => ({ m, i })).filter(({ m }) => !S.mealState(k, m.id).prepared);
  const warn = missing.length ? alertBox(`Falta preparar: ${missing.map(({ m }) => esc(m.name)).join(', ').replace(/, ([^,]*)$/, ' y $1')}.`) : '';
  const bars = dayBars(k, cfg);
  let n = 0;
  const cards = meals.map((m) => mealCard(m, k, cfg, m.optional ? 0 : ++n)).join('');
  return sec('comidas', 'Comidas', 'var(--ok)', `${fmtN(bars.e.kcal)} / ${fmtN(cfg.goals.kcal)} kcal`, `${fold('comidas-totales', '<span class="meal-name">Totales del día</span>', `${bars.card}${bars.warn ? `<div style="margin-top:8px">${bars.warn}</div>` : ''}`, [`${fmtN(bars.e.kcal)} kcal`, bars.left].filter(Boolean).join(' · '))}${warn ? `<div style="margin-top:8px">${warn}</div>` : ''}<div class="stack" style="margin-top:10px">${cards}</div>`);
}

// ---------- SUPLEMENTOS y CAFEÍNA ----------
const QUICK_CAF = [['c-volt', 'Volt'], ['c-pre', 'Pre-entreno'], ['c-cafe', 'Café']];
function suppRow(su, k, taken) {
  const sub = [su.dose, SP.WHEN[su.when]].filter(Boolean).join(' · ');
  const body = `<span class="item-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P.pill}</svg></span><span class="item-t"><span class="item-name">${esc(su.name)}${su.have ? '' : '<span class="tag est">Por comprar</span>'}</span><span class="item-sub">${esc(sub)}</span></span>`;
  if (!su.have) return `<div class="item nohave" style="--c:var(--tarde)">${body}<button class="chip" data-a="supp-have" data-id="${esc(su.id)}">Ya lo tengo</button></div>`;
  const on = !!taken[su.id];
  return `<button class="item ${on ? 'done on' : ''}" style="--c:var(--tarde)" data-a="supp" data-id="${esc(su.id)}" aria-pressed="${on}">${body}${chk(on)}</button>`;
}
function caffeineBlock(k, day, cfg, isToday) {
  const c = cfg.caffeine, tot = SP.caffeineTotal(cfg, day), pct = Math.min(100, (tot / c.limit) * 100);
  const col = tot > c.limit ? 'var(--bad)' : tot >= c.limit * SP.WARN_FRAC ? 'var(--warn)' : 'var(--accent)';
  const warns = SP.caffeineWarnings(cfg, day, k, S.getDay, S.addDays).map((w) => alertBox(esc(w.text), w.kind === 'bad' ? 'bad' : w.kind === 'info' ? 'info' : '', w.kind === 'info' ? 'info' : 'alert')).join('');
  const quick = QUICK_CAF.filter(([i]) => SP.drinkById(cfg, i)).map(([i, l]) => `<button class="chip add" data-a="caf-add" data-id="${i}">+ ${l}</button>`).join('') + '<button class="chip add" data-a="caf-other">+ Otro</button>';
  const list = SP.caffeineEntries(day).map((e, i) => { const inf = SP.entryInfo(cfg, e); return `<div class="crow"><span class="cn">${esc(inf.name)}<small>${inf.approx ? '~' : ''}${fmtN(inf.mg)} mg</small></span>${dfield('', 'time', 'caf|' + k + '|' + i, e.at)}<button class="icobtn" data-a="caf-del" data-i="${i}" aria-label="Quitar ${esc(inf.name)}">${ico('x')}</button></div>`; }).join('');
  return `<div class="card caf"><div class="bar-l"><span><b>Cafeína</b></span><span><b>${fmtN(tot)}</b> / ${fmtN(c.limit)} mg</span></div><div class="bar" style="--c:${col}"><i style="width:${pct}%"></i></div><div class="chips">${quick}</div>${list ? `<div class="clist">${list}</div>` : ''}<p class="tiny" style="margin-top:8px">Aprox. · revisa la etiqueta. <button class="lnk" data-a="caf-cfg">Ajustar límite y bebidas</button></p></div>${warns ? `<div style="margin-top:8px">${warns}</div>` : ''}`;
}
function suppSection(k, day, cfg, isToday) {
  const list = SP.activeSupps(cfg), pr = SP.suppProgress(cfg, day), taken = day.supps || {};
  const tot = SP.caffeineTotal(cfg, day);
  const sum = [pr.total ? `${pr.done}/${pr.total}` : '', tot ? `${fmtN(tot)} mg` : ''].filter(Boolean).join(' · ');
  const rows = list.length ? `<div class="stack">${list.map((su) => suppRow(su, k, taken)).join('')}</div>` : '<div class="card muted small">Aún no tomas suplementos.</div>';
  return sec('suplementos', 'Suplementos', 'var(--tarde)', sum, `${rows}<div class="btns" style="margin-top:8px"><button class="btn" data-a="supp-add">${ico('plus')}Agregar suplemento</button></div><div style="margin-top:12px">${caffeineBlock(k, day, cfg, isToday)}</div>`);
}
const nowHM = (k) => (k === S.todayKey() ? S.fmtMin(S.nowMin()) : '12:00');
function addCaffeine(k, entry, quiet) {
  S.updateDay(k, (d) => { if (!Array.isArray(d.caffeine)) d.caffeine = []; d.caffeine.push({ at: nowHM(k), ...entry }); });
  const cfg = S.getConfig(), w = SP.caffeineWarnings(cfg, S.getDay(k), k, S.getDay, S.addDays).find((x) => x.kind === 'bad');
  if (w && !quiet) toast(w.text);
  return w ? w.text : '';
}
function suppAddHtml() {
  const av = SP.catalogAvailable(S.getConfig());
  const rows = av.length ? av.map((c) => `<button class="li gsub" data-a="supp-cat-add" data-id="${esc(c.id)}"><span class="nm"><b>${esc(c.name)}</b><small>${esc([c.dose, SP.WHEN[c.when]].filter(Boolean).join(' · '))}</small></span>${ico('plus')}</button>`).join('') : '<p class="muted small">Ya agregaste todos los de la lista.</p>';
  return `<h2>Agregar suplemento</h2><div class="sec-h" style="margin-top:0">De la lista</div><div class="stack">${rows}</div>
    <div class="sec-h" style="margin-top:16px">Nuevo</div><form id="suppForm" data-id="" data-keep="1"><label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="60"></label>
    <div class="time-grid"><label class="fld"><span>Dosis</span><input class="inp" name="dose" maxlength="40" placeholder="5 g, 1 cápsula…"></label><label class="fld"><span>Momento</span><select class="inp" name="when">${SP.WHEN_IDS.map((w) => `<option value="${w}">${SP.WHEN[w]}</option>`).join('')}</select></label></div>
    <label class="chkline"><input type="checkbox" name="have">Ya lo tengo</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Agregar</button><button class="btn" type="button" data-a="close">Listo</button></div></form>`;
}
function suppSheet(id) {
  const su = id ? S.getConfig().supplements.find((x) => x.id === id) : { name: '', dose: '', when: 'manana', have: false, archived: false };
  if (!su) return;
  openSheet(`<h2>${id ? 'Editar suplemento' : 'Nuevo suplemento'}</h2><form id="suppForm" data-id="${esc(id || '')}">
    <label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="60" value="${esc(su.name)}"></label>
    <label class="fld"><span>Dosis</span><input class="inp" name="dose" maxlength="40" placeholder="5 g, 1 cápsula…" value="${esc(su.dose)}"></label>
    <label class="fld"><span>Momento</span><select class="inp" name="when">${SP.WHEN_IDS.map((w) => `<option value="${w}" ${su.when === w ? 'selected' : ''}>${SP.WHEN[w]}</option>`).join('')}</select></label>
    <label class="chkline"><input type="checkbox" name="have" ${su.have ? 'checked' : ''}>Ya lo tengo</label>
    <label class="chkline"><input type="checkbox" name="archived" ${su.archived ? 'checked' : ''}>Archivado (oculto en Hoy)</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button>${id ? '<button class="btn danger" type="button" data-a="del-supp" data-id="' + esc(id) + '">Borrar</button>' : ''}</div></form>`);
}
function cafSheetHtml() {
  const c = S.getConfig().caffeine;
  const rows = c.drinks.map((d) => `<div class="li"><button class="nm" data-a="edit-drink" data-id="${esc(d.id)}"><b>${esc(d.name)}${d.approx ? '<span class="tag est">aprox.</span>' : ''}</b><small>${fmtN(d.mg)} mg</small></button></div>`).join('');
  return `<h2>Cafeína</h2><form id="cafForm">
    <div class="time-grid"><label class="fld"><span>Límite diario (mg)</span><input class="inp" name="limit" type="number" inputmode="numeric" min="50" step="10" required value="${esc(c.limit)}"></label>
    <label class="fld"><span>Aviso después de</span><input class="inp" name="late" type="time" required value="${esc(c.lateHour)}"></label></div>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cerrar</button></div></form>
    <div class="sec-h" style="margin-top:16px">Bebidas</div><div class="stack">${rows}</div><div class="btns"><button class="btn" data-a="edit-drink" data-id="">${ico('plus')}Nueva bebida</button></div>`;
}
function drinkSheet(id) {
  const d = id ? S.getConfig().caffeine.drinks.find((x) => x.id === id) : { name: '', mg: '', approx: true, sugar: false };
  if (!d) return;
  openSheet(`<h2>${id ? 'Editar bebida' : 'Nueva bebida'}</h2><form id="drinkForm" data-id="${esc(id || '')}">
    <label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="60" value="${esc(d.name)}"></label>
    <label class="fld"><span>Cafeína (mg)</span><input class="inp" name="mg" type="number" inputmode="numeric" min="0" step="1" required value="${esc(d.mg)}"></label>
    <label class="chkline"><input type="checkbox" name="approx" ${d.approx ? 'checked' : ''}>Es aproximado (revisa la etiqueta)</label>
    <label class="chkline"><input type="checkbox" name="sugar" ${d.sugar ? 'checked' : ''}>Tiene azúcar/calorías (rompe el ayuno)</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="caf-cfg">Cancelar</button>${id ? '<button class="btn danger" type="button" data-a="del-drink" data-id="' + esc(id) + '">Borrar</button>' : ''}</div></form>`);
}
function cafOtherSheet() {
  const cfg = S.getConfig();
  const chips = cfg.caffeine.drinks.map((d) => `<button class="chip" data-a="caf-add" data-id="${esc(d.id)}" data-close="1">${esc(d.name)} · ${fmtN(d.mg)} mg</button>`).join('');
  openSheet(`<h2>Añadir cafeína</h2><div class="chips" style="margin-top:0">${chips}</div><form id="cafOtherForm" style="margin-top:14px"><div class="sec-h">Otra cosa</div>
    <label class="fld"><span>Qué tomaste</span><input class="inp" name="name" required maxlength="60"></label>
    <label class="fld"><span>Cafeína (mg)</span><input class="inp" name="mg" type="number" inputmode="numeric" min="0" step="1" required></label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Añadir</button><button class="btn" type="button" data-a="close">Cancelar</button></div></form>`);
}

function waterSection(k, cfg, isToday) {
  const total = S.waterTotal(k), goal = cfg.waterGoalMl || 3300;
  const entries = S.getDay(k).water || [];
  const mx = cfg.waterMaxPerHourMl || 500, sch = cfg.waterSchedule || {}, dose = Number(sch.doseMl) || 500;
  let alerts = '', plan = '';
  const mins = S.waterEntryMins(k);
  const pl = { mode: sch.mode, times: sch.times, mls: sch.mls, dose, mx };
  const done = W.entryList(entries).map((e) => { const nt = W.doseNote(e.ml, W.plannedFor(e.min, pl)); return `<button type="button" class="wslot done wedit" data-a="water-edit" data-i="${e.i}" aria-label="Editar toma de las ${W.fmt(e.min)}"><span class="wslot-t">${W.fmt(e.min)}</span><span class="wslot-ml">${fmtN(e.ml)} ml${nt ? ' · ' + nt : ''}</span><span class="wslot-s">Hecha ${ico('edit', 'width="12" height="12"')}</span></button>`; });
  const open = ui.waterAll;
  if (isToday) {
    const lastH = S.waterLastHour(k);
    if (lastH > mx) {
      const ok = S.waterNextOk(k, mx);
      alerts += alertBox(`<b>¡Ojo! Llevas ${fmtN(lastH)} ml en la última hora</b> (el máximo es ${fmtN(mx)} ml). Riesgo de hiponatremia: para de tomar agua por ahora.${ok ? ` Podrás volver a tomar desde las <b>${S.fmtMin(ok.getHours() * 60 + ok.getMinutes())}</b>.` : ''}`, 'bad');
    }
    const nowM = S.nowMin(), gap = W.minGap(dose, mx);
    const takeBtn = (ml) => `<button class="btn blue wslot-btn" data-a="water" data-v="${ml}">Tomar ${fmtN(ml)} ml</button>`;
    if (sch.mode === 'manual') {
      const rows = W.planManual({ times: sch.times, mls: sch.mls, dose, mx, nowMin: nowM, entriesMin: mins });
      const LBL = { done: 'Hecha', now: 'Ahora', late: 'Atrasada', pend: 'Pendiente' };
      const nx = rows.find((r) => r.state === 'now' || r.state === 'late' || r.state === 'pend');
      const rowHtml = (r) => `<div class="wslot ${r.state} ${r === nx && r.state !== 'pend' ? 'cur' : ''}"><span class="wslot-t">${W.fmt(r.min)}</span><span class="wslot-ml">${fmtN(r.ml)} ml</span><span class="wslot-s">${LBL[r.state]}</span>${r === nx && r.state !== 'pend' ? takeBtn(r.ml) : ''}</div>`;
      const shown = open ? rows.map(rowHtml).join('') : (nx ? rowHtml(nx) : `<div class="wslot done"><span class="wslot-s">${rows.length ? 'Ya pasaron todas tus horas de hoy' : 'Aún no pusiste tus horas'}</span></div>`);
      plan = `<div class="wsched"><div class="wsched-h"><span>${nx ? `Próxima toma: ${W.fmt(nx.min)}` : 'Tus horas de agua'}</span>${rows.length ? `<button class="btn ghost wlink" data-a="water-all">${open ? 'Ocultar' : 'Ver todas'} (${rows.length})</button>` : ''}</div><div class="wslots">${shown}</div></div>`;
    } else {
      const last = mins.length ? mins[mins.length - 1] : null;
      const p = W.planAuto({ goal, takenMl: total, lastMin: last, nowMin: nowM, bedFrom: cfg.sleep.bedFrom, stopBefore: sch.stopBeforeBedMin, dose, mx });
      const stopH = Math.round((Number(sch.stopBeforeBedMin) || 180) / 60);
      let note = '';
      if (p.status === 'done') note = alertBox('Ya llegaste a tu meta de agua de hoy.', 'ok', 'check');
      else if (p.status === 'late') note = alertBox(`Faltan menos de ${stopH} h para dormir: mejor ya no tomes agua.${p.missing ? ` Te faltaron ~${fmtN(Math.round(p.missing / 50) * 50)} ml; mañana será otro día.` : ''}`, '', 'info');
      else if (p.status === 'short') note = alertBox(`Te faltarán ~<b>${fmtN(Math.max(50, Math.round(p.missing / 50) * 50))} ml</b>. No lo fuerces en la noche.`);
      const slotRow = (s, i) => { const cur = i === 0 && s.min <= nowM + 5; return `<div class="wslot ${cur ? 'now cur' : 'pend'}"><span class="wslot-t">${W.fmt(s.min)}</span><span class="wslot-ml">${fmtN(s.ml)} ml</span><span class="wslot-s">${cur ? 'Ahora' : 'Pendiente'}</span>${cur ? takeBtn(s.ml) : ''}</div>`; };
      const rest = p.slots;
      const shown = open ? done.join('') + rest.map(slotRow).join('') : (rest.length ? slotRow(rest[0], 0) : '');
      const head = rest.length ? `Próxima toma: ${W.fmt(rest[0].min)}` : 'Tomas de hoy';
      plan = `${note ? `<div style="margin-top:10px">${note}</div>` : ''}${rest.length || done.length ? `<div class="wsched"><div class="wsched-h"><span>${head}</span><button class="btn ghost wlink" data-a="water-all">${open ? 'Ocultar' : 'Ver todas'} (${done.length + rest.length})</button></div>${shown ? `<div class="wslots">${shown}</div>` : ''}<p class="tiny" style="margin-top:8px">Cada toma de ${fmtN(dose)} ml va separada por al menos ${gap} min. La última, ${stopH} h antes de dormir (${W.fmt(p.limit)}).</p></div>` : ''}`;
    }
  } else if (done.length) {
    plan = `<div class="wsched"><div class="wsched-h"><span>Tomas de ese día</span></div><div class="wslots">${done.join('')}</div></div>`;
  }
  return sec('agua', 'Agua', 'var(--tarde)', `${fmtN(total)} / ${fmtN(goal)} ml`, `${alerts}<div class="card" style="${alerts ? 'margin-top:8px' : ''}"><div class="row"><div class="grow"><div class="water-big">${fmtN(total)} <span class="muted small" style="font-weight:600">/ ${fmtN(goal)} ml</span></div></div></div><div class="bar" style="--c:var(--tarde);margin-top:10px"><i style="width:${Math.min(100, (total / goal) * 100)}%"></i></div><p class="water-rule">${ico('alert', 'width="16" height="16"')}No tomes más de ${fmtN(mx)} ml en 1 hora</p>${plan}<div class="btns"><button class="btn blue" data-a="water" data-v="250">+250</button><button class="btn blue" data-a="water" data-v="500">+500</button><button class="btn blue" data-a="water-custom">Otro / hora</button><button class="btn" data-a="water-undo" ${entries.length ? '' : 'disabled style="opacity:.4"'} aria-label="Deshacer último">${ico('undo')}</button></div><div class="btns" style="margin-top:8px"><button class="btn ghost block" data-a="water-sched">${ico('edit')}Meta y horario</button></div></div>`);
}

// Hoja "Meta y horario de agua". ui.wform guarda lo que se va escribiendo mientras se añaden o quitan horas.
function waterPlanHtml() {
  const f = ui.wform, cfg = S.getConfig(), mx = cfg.waterMaxPerHourMl || 500, gap = W.minGap(f.dose, mx);
  const times = f.times.map((t) => `<div class="wtrow"><b>${t}</b><input class="inp" type="number" inputmode="numeric" min="50" max="${mx}" step="50" data-c="wt-ml" data-t="${t}" value="${W.mlOf(f.mls, t, f.dose)}" aria-label="ml a las ${t}"><span class="muted small">ml</span><button class="icobtn" type="button" data-a="wt-del" data-t="${t}" aria-label="Quitar ${t}">${ico('x', 'width="14" height="14"')}</button></div>`).join('');
  const manual = f.mode === 'manual' ? `<div class="fld"><span>Tus horas y ml de cada una (mínimo ${gap} min entre tomas de ${fmtN(f.dose)} ml)</span><div class="wtrows" style="margin:6px 0">${times || '<span class="muted small">Aún no hay horas.</span>'}</div><div class="row" style="gap:8px"><input class="inp" id="wtNew" type="time" style="flex:1" aria-label="Nueva hora"><button class="btn" type="button" data-a="wt-add">${ico('plus')}Añadir</button></div></div>` : `<p class="tiny">Automático: la app reparte lo que falta desde la última toma, con ${gap} min de separación mínima, hasta ${Math.round((Number(cfg.waterSchedule.stopBeforeBedMin) || 180) / 60)} h antes de tu hora de dormir (${esc(cfg.sleep.bedFrom)}).</p>`;
  return `<h2>Meta y horario de agua</h2><form id="schedForm"><div class="time-grid"><label class="fld"><span>Meta del día (ml)</span><input class="inp" name="goal" type="number" inputmode="numeric" min="500" step="50" required value="${esc(f.goal)}"></label><label class="fld"><span>ml por toma</span><input class="inp" name="dose" type="number" inputmode="numeric" min="50" max="${mx}" step="50" required value="${esc(f.dose)}"></label></div><label class="fld"><span>Cómo se arman las tomas</span><select class="inp" name="mode" data-c="wmode"><option value="auto" ${f.mode === 'auto' ? 'selected' : ''}>Automático (se adapta a lo que vas tomando)</option><option value="manual" ${f.mode === 'manual' ? 'selected' : ''}>Mis horas</option></select></label>${manual}${f.err ? `<div style="margin-top:8px">${alertBox(esc(f.err), 'bad')}</div>` : ''}<p class="tiny" style="margin-top:8px">No tomes más de ${fmtN(mx)} ml en 1 hora.</p><div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button></div></form>`;
}
function waterFormSync() {
  const f = $('#schedForm'); if (!f || !ui.wform) return;
  ui.wform.goal = Math.round(Number(f.goal.value)) || ui.wform.goal;
  ui.wform.dose = Math.round(Number(f.dose.value)) || ui.wform.dose;
  ui.wform.mode = f.mode.value;
  f.querySelectorAll('[data-c="wt-ml"]').forEach((i) => { const v = Math.round(Number(i.value)); if (v > 0) ui.wform.mls[W.fmt(W.toMin(i.dataset.t))] = v; });
}
function schedSheet() {
  const cfg = S.getConfig(), s = cfg.waterSchedule;
  ui.wform = { goal: cfg.waterGoalMl || 3300, dose: Number(s.doseMl) || 500, mode: s.mode === 'manual' ? 'manual' : 'auto', times: W.sortTimes(s.times), mls: { ...(s.mls || {}) }, err: '' };
  openSheet(waterPlanHtml());
}
function schedSave() {
  waterFormSync(); const f = ui.wform, mx = S.getConfig().waterMaxPerHourMl || 500;
  if (f.dose > mx) { f.err = `Cada toma puede ser de hasta ${fmtN(mx)} ml (máximo por hora).`; setSheet(waterPlanHtml()); return; }
  if (f.mode === 'manual') {
    const err = W.validateSlots(f.times, f.mls, f.dose, mx);
    if (err) { f.err = err; setSheet(waterPlanHtml()); return; }
  }
  const mls = {}; for (const t of f.times) { const v = W.mlOf(f.mls, t, f.dose); if (v !== f.dose) mls[t] = v; }
  S.updateConfig((c) => { c.waterGoalMl = f.goal; c.waterSchedule = { ...c.waterSchedule, mode: f.mode, doseMl: f.dose, times: f.times, mls }; });
  closeSheet(); toast('Agua guardada.');
}

// ---------- GIMNASIO ----------
const genv = () => ({ gym: S.getConfig().gym, getDay: S.getDay, addDays: S.addDays, weekStart: S.weekStart, dow: S.dow, sleepMinutes: S.sleepMinutes, fmtDur: S.fmtDur });
const newGym = () => ({ type: null, skipped: false, alloc: {}, military: null, extras: {}, subs: {}, sets: {}, warm: {}, done: false });
// Dentro de S.updateDay: asegura la estructura del día de gym (tolera días viejos).
function gx(d) {
  const g = d.gym = d.gym || newGym();
  g.alloc = g.alloc || {}; g.extras = g.extras || {}; g.subs = g.subs || {}; g.sets = g.sets || {}; g.warm = g.warm || {};
  if (g.military === undefined) g.military = null;
  return g;
}
function gxType(d, k) { const g = gx(d); if (!g.type) g.type = G.suggestType(genv(), k).type; return g; }
// Congela el reparto de rotación y el militar al empezar a registrar (así no cambian si editas otro día).
function gxFreeze(d, k) {
  const g = gxType(d, k);
  if (g.type === 'upper') {
    const env = genv();
    for (const key of ['back', 'biceps']) if (!g.alloc[key]) g.alloc[key] = G.rotationFor(env, k, key).alloc;
    if (g.military == null) g.military = G.militaryState(env, k, g).on;
  }
  return g;
}
const XGROUPS = Object.values(G.EXTRA_GROUP);
const EXTRA_TITLE = { abs: 'Abdomen', forearm: 'Antebrazo', 'calf-extra': 'Pantorrilla extra' };
const GROUPS = { upper: 'Upper', lower: 'Lower', abs: 'Abs', forearm: 'Antebrazo', 'calf-extra': 'Pantorrilla extra' };
function relDay(k) {
  const n = Math.round((S.parseKey(S.todayKey()) - S.parseKey(k)) / 86400000);
  return n <= 0 ? 'hoy' : n === 1 ? 'ayer' : n < 14 ? `hace ${n} días` : `hace ${Math.round(n / 7)} sem`;
}

function gymCard(k, day) {
  const g = day.gym || null;
  if (g && g.skipped) {
    const body = `<button class="card gcard dim" data-tab="gym"><span class="item-ico" style="--c:var(--text-3)">${ico('dumbbell')}</span><span class="item-t"><span class="item-name">Gimnasio</span><span class="item-sub">No fuiste al gym</span></span>${ico('right')}</button><div class="btns"><button class="btn" data-a="gym-skip">Reabrir</button></div>`;
    return sec('gimnasio', 'Gimnasio', 'var(--text-3)', 'No fuiste', body, !ui.skipOpen[k]);
  }
  const plan = G.dayPlan(genv(), k), t = plan.type;
  const sub = plan.items.length ? `${plan.doneSets}/${plan.target} series · ${G.fmtTime(plan.minutes)}` : (t === 'rest' ? 'Día de descanso' : 'Sin ejercicios');
  const pct = plan.target ? Math.round((plan.doneSets / plan.target) * 100) : 0;
  const gsum = plan.target ? `${G.TYPE_NAME[t] || 'Gym'} ${plan.doneSets}/${plan.target}` : (G.TYPE_NAME[t] || '');
  const gcaf = t === 'upper' || t === 'lower'
    ? [['c-volt', '+ Volt'], ['c-pre', '+ Pre-entreno']].filter(([i]) => SP.drinkById(S.getConfig(), i)).map(([i, l]) => `<button class="chip add" data-a="caf-add" data-id="${i}">${l}</button>`).join('') : '';
  return sec('gimnasio', 'Gimnasio', 'var(--ok)', gsum, `<button class="card gcard ${g && g.done ? 'ok' : ''}" data-tab="gym" style="--c:var(--ok)"><span class="item-ico">${ico('dumbbell')}</span><span class="item-t"><span class="item-name">${G.TYPE_NAME[t] || 'Gimnasio'}${g && g.done ? ' · terminada' : ''}</span><span class="item-sub">${esc(sub)}</span></span>${ico('right')}</button>${plan.target ? `<div class="bar" style="--c:var(--ok);margin-top:6px"><i style="width:${pct}%"></i></div>` : ''}<div class="chips">${gcaf}<button class="chip add" data-a="gym-skip">No voy hoy</button></div>`);
}

// Tarjeta de un ejercicio (principal u opcional): series hechas y check de calentamiento.
function gxCardHtml(it, g) {
  const full = it.done >= it.target, warmed = !!(g && g.warm && g.warm[it.ex.id]);
  return `<button class="card gx ${full ? 'full' : ''}" data-a="gym-ex" data-id="${esc(it.ex.id)}"><span class="gx-t"><span class="item-name">${esc(it.active.name)}</span><span class="gx-p">${esc(it.active.part)}${it.active.sub ? ' · sustituto' : ''}</span><span class="gx-m">${it.target} ${it.target === 1 ? 'serie' : 'series'}${it.warm ? ' + calentamiento' : ''} · Descanso ${esc(G.fmtRest(it.ex.rest))}${it.ex.straps ? ' · straps' : ''}</span>${warmed ? `<span class="gx-w">${ico('check', 'stroke-width="3"')}Calentó</span>` : ''}</span><span class="gx-n">${it.done}/${it.target}</span></button>`;
}

function rotCard(title, r) {
  const chips = r.parts.map((p) => `<button class="gpart ${p.id === r.one ? 'one' : ''}" data-a="gym-one" data-key="${esc(r.key)}" data-id="${esc(p.id)}" aria-pressed="${p.id === r.one}"><b>${p.n}</b><span>${esc(p.label)}</span></button>`).join('');
  const warn = r.warnings.map((w) => alertBox(esc(w))).join('');
  return `<div class="card"><div class="row"><div class="grow"><b>${esc(title)}</b> <span class="muted small">· ${r.total} series hoy</span></div></div><div class="gparts" style="grid-template-columns:repeat(${Math.max(1, r.parts.length)},1fr)">${chips}</div><p class="tiny" style="margin-top:8px">Toca la parte que quieres hacer con 1 sola serie.</p><p class="small" style="margin-top:4px">${esc(r.weeklyText)}</p>${warn ? `<div style="margin-top:8px">${warn}</div>` : ''}</div>`;
}

// Tarjeta de agua compacta (pestaña Gym): mismas acciones que la de Hoy.
function waterCompact(k) {
  const cfg = S.getConfig(), isToday = k === S.todayKey(), total = S.waterTotal(k), goal = cfg.waterGoalMl || 3300;
  const entries = S.getDay(k).water || [], mx = cfg.waterMaxPerHourMl || 500, sch = cfg.waterSchedule || {}, dose = Number(sch.doseMl) || 500;
  let next = '', warn = '';
  if (isToday) {
    const mins = S.waterEntryMins(k), nowM = S.nowMin();
    if (S.waterLastHour(k) > mx) warn = `<p class="small bad-t" style="margin-top:8px">Llevas más de ${fmtN(mx)} ml en la última hora: espera un poco.</p>`;
    if (sch.mode === 'manual') {
      const nx = W.planManual({ times: sch.times, mls: sch.mls, dose, mx, nowMin: nowM, entriesMin: mins }).find((r) => r.state !== 'done');
      next = nx ? `Próxima toma: ${W.fmt(nx.min)} · ${fmtN(nx.ml)} ml` : 'Ya pasaron tus horas de hoy';
    } else {
      const p = W.planAuto({ goal, takenMl: total, lastMin: mins.length ? mins[mins.length - 1] : null, nowMin: nowM, bedFrom: cfg.sleep.bedFrom, stopBefore: sch.stopBeforeBedMin, dose, mx });
      next = p.status === 'done' ? 'Meta de agua cumplida' : p.status === 'late' ? 'Ya es tarde para tomar más hoy' : p.next ? `Próxima toma: ${W.fmt(p.next.min)} · ${fmtN(p.next.ml)} ml` : '';
    }
  }
  return `<div class="card" style="margin-top:8px"><div class="row"><span class="item-ico" style="--c:var(--tarde)">${ico('drop')}</span><div class="grow"><div class="water-big" style="font-size:20px">${fmtN(total)} <span class="muted small" style="font-weight:600">/ ${fmtN(goal)} ml</span></div>${next ? `<div class="small muted">${esc(next)}</div>` : ''}</div></div><div class="bar" style="--c:var(--tarde);margin-top:8px"><i style="width:${Math.min(100, (total / goal) * 100)}%"></i></div>${warn}<div class="btns"><button class="btn blue" data-a="water" data-v="250">+250</button><button class="btn blue" data-a="water" data-v="500">+500</button><button class="btn blue" data-a="water-custom">Otro / hora</button><button class="btn" data-a="water-undo" ${entries.length ? '' : 'disabled style="opacity:.4"'} aria-label="Deshacer última">${ico('undo')}</button></div></div>`;
}

function viewGym() {
  const k = ui.date, today = S.todayKey(), isToday = k === today, env = genv(), day = S.getDay(k), g = day.gym || null;
  const head = `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">${isToday ? 'Gimnasio · hoy' : 'Gimnasio'}</div><h1 class="hdr-title">${esc(dFull.format(S.parseKey(k)))}</h1></div><div class="dnav"><button class="icobtn" data-a="gym-prev" aria-label="Día anterior">${ico('left')}</button><button class="icobtn" data-a="gym-next" aria-label="Día siguiente" ${k >= today ? 'disabled' : ''}>${ico('right')}</button></div></header>`;
  const banner = isToday ? '' : `<div class="banner">${ico('cal', 'width="20" height="20"')}<span>Estás viendo un día distinto de hoy.</span><button class="btn" data-a="go-today">Volver a hoy</button></div>`;
  if (g && g.skipped) return head + banner + `<button class="gskip" data-a="gym-skip"><b>No fuiste al gym.</b><span>Toca para reabrir</span></button>`;
  const plan = G.dayPlan(env, k), type = plan.type;
  const chips = ['upper', 'lower', 'opt', 'rest'].map((t) => `<button class="gchip ${type === t ? 'on' : ''}" data-a="gym-type" data-v="${t}" aria-pressed="${type === t}">${G.TYPE_NAME[t]}${plan.suggested.type === t ? '<i class="gsug" title="Sugerido"></i>' : ''}</button>`).join('');
  const sugTxt = plan.suggested.free ? `Hoy eliges Upper o Lower. Sugerido: <b>${G.TYPE_NAME[plan.suggested.type]}</b>.` : `Sugerido por tu plan: <b>${G.TYPE_NAME[plan.suggested.type]}</b>.`;
  const warns = plan.warnings.map((w) => alertBox(esc(w), 'bad')).join('');
  const pct = plan.target ? Math.round((plan.doneSets / plan.target) * 100) : 0;
  const summary = plan.items.length ? `<div class="card" style="margin-top:8px"><div class="stats" style="margin-top:0"><div class="stat"><b>${plan.doneSets}/${plan.target}</b><span>series hechas</span></div><div class="stat"><b>${G.fmtTime(plan.minutes)}</b><span>tiempo estimado</span></div></div><div class="bar" style="--c:var(--ok);margin-top:10px"><i style="width:${pct}%"></i></div></div>` : '';
  let blocks = '';
  if (type === 'upper') {
    const m = plan.mil, lat = plan.items.find((i) => i.ex.slot === 'lateral'), milEx = (env.gym.exercises || []).find((e) => e.slot === 'military' && !e.archived);
    if (milEx) {
      const cls = m.status === 'must' ? 'bad-t' : m.status === 'done' ? 'ok-t' : '';
      blocks += `<div class="card"><div class="row"><div class="grow"><b>Press militar</b><div class="small ${cls}">${esc(m.text)}</div><div class="tiny">${m.done}/${m.need} esta semana${lat ? ` · laterales: ${lat.target} series` : ''}</div></div><button class="pill gtog ${m.on ? 'on' : ''}" data-a="gym-mil" aria-pressed="${m.on}">${chk(m.on)}${m.on ? 'Hoy sí' : 'Hoy no'}</button></div></div>`;
    }
    if (plan.rots.back && plan.rots.back.parts.length) blocks += rotCard('Espalda', plan.rots.back);
    if (plan.rots.biceps && plan.rots.biceps.parts.length) blocks += rotCard('Bíceps', plan.rots.biceps);
    blocks = `<section class="sec">${fold('gym-rot', 'Rotación de la semana', `<div class="stack">${blocks}</div>`, [plan.rots.back, plan.rots.biceps].filter(Boolean).map((r) => `${r.total} ${r.key === 'back' ? 'espalda' : 'bíceps'}`).join(' · '))}</section>`;
  }
  let list = '';
  const mainItems = plan.items.filter((it) => !XGROUPS.includes(it.ex.group));
  if (type === 'rest') {
    list = '<section class="sec"><div class="card muted">Día de descanso. A recuperar.</div></section>';
  } else if (!mainItems.length && type !== 'opt') {
    list = '<section class="sec"><div class="card muted">No hay ejercicios para este día. Activa algún opcional abajo.</div></section>';
  } else {
    const byMu = new Map();
    for (const it of mainItems) { const mu = it.ex.muscle || 'Otros'; if (!byMu.has(mu)) byMu.set(mu, []); byMu.get(mu).push(it); }
    const muNames = G.orderGroups([...byMu.keys()], g && g.order);
    for (const mu of muNames) {
      const its = byMu.get(mu), mi = muNames.indexOf(mu);
      const dn = its.reduce((n, it) => n + Math.min(it.done, it.target), 0), tg = its.reduce((n, it) => n + it.target, 0);
      list += `<section class="sec">${fold('gym-m-' + mu, esc(mu), `<div class="stack">${its.map((it) => gxCardHtml(it, g)).join('')}</div>`, `${dn}/${tg} series`, `${muNames.length > 1 ? `<button class="fold-act fold-mv" type="button" data-a="gym-mu-up" data-mu="${esc(mu)}" ${mi === 0 ? 'disabled' : ''} aria-label="Subir ${esc(mu)}">${ico('up', 'width="16" height="16"')}</button><button class="fold-act fold-mv" type="button" data-a="gym-mu-down" data-mu="${esc(mu)}" ${mi === muNames.length - 1 ? 'disabled' : ''} aria-label="Bajar ${esc(mu)}">${ico('down', 'width="16" height="16"')}</button>` : ''}<button class="fold-act" type="button" data-a="gym-edit-grp" data-mu="${esc(mu)}">Editar</button>`)}</section>`;
    }
  }
  let opt = '';
  if (type !== 'rest') {
    const open = ui.gymOpt == null ? type === 'opt' : ui.gymOpt;
    const OI = { abs: 'bolt', forearm: 'dumbbell', calfExtra: 'walk' };
    const rows = open ? Object.keys(G.EXTRA_GROUP).map((f) => {
      const grp = G.EXTRA_GROUP[f], c = G.extraCounter(env, k, f, g), on = plan.extras[f];
      const its = (env.gym.exercises || []).filter((e) => e.group === grp && !e.archived).map((ex) => plan.items.find((i) => i.ex.id === ex.id) || { ex, active: G.activeOf(ex, g), target: ex.sets, done: G.workRows(((g && g.sets) || {})[G.activeOf(ex, g).key]).length, warm: !!ex.warmup });
      const tog = `<button class="item gopt ${on ? 'on' : ''}" style="--c:var(--ok)" data-a="gym-extra" data-v="${f}" aria-pressed="${on}"><span class="item-ico">${ico(OI[f])}</span><span class="item-t"><span class="item-name">Hoy: ${on ? 'sí' : 'no'}</span><span class="item-sub">${esc(c.text)}</span>${c.warn ? `<span class="item-sub" style="color:var(--warn)">${esc(c.warn)}</span>` : ''}</span>${chk(on)}</button>`;
      const cards = its.length ? `<div class="stack" style="margin-top:8px">${its.map((it) => gxCardHtml(it, g)).join('')}</div>` : '<p class="tiny" style="margin-top:8px">Aún no hay ejercicios aquí. Toca Editar para añadir.</p>';
      const dn = its.reduce((n, it) => n + Math.min(it.done, it.target), 0), tg = its.reduce((n, it) => n + it.target, 0);
      return fold('gym-x-' + f, esc(G.EXTRA_NAME[f]), tog + cards, `${c.count}/${c.min === c.max ? c.min : c.min + '–' + c.max}${tg ? ' · ' + dn + '/' + tg + ' series' : ''}`, `<button class="fold-act" type="button" data-a="gym-edit-grp" data-grp="${grp}">Editar</button>`);
    }).join('') : '';
    opt = `<section class="sec"><button class="sec-h gtoggle" data-a="gym-opt" aria-expanded="${open}">Opcionales<span class="sp"></span>${ico(open ? 'up' : 'down', 'width="18" height="18"')}</button>${open ? `<div class="stack">${rows}</div>` : ''}</section>`;
  }
  const foot = type === 'rest' ? '' : `<div class="sec"><button class="btn ${g && g.done ? '' : 'pri'} block" data-a="gym-done">${g && g.done ? `${ico('check')}Terminada (toca para reabrir)` : 'Marcar sesión terminada'}</button><button class="btn ghost block" style="margin-top:8px" data-a="gym-skip">No fui al gym</button></div>`;
  const gbell = `<div class="sec"><button class="btn ghost block" data-a="gcal-gym">${ico('bell')}Recordarme ir al gym</button></div>`;
  return head + banner + `<div class="gchips" role="group" aria-label="Tipo de día">${chips}</div><p class="tiny" style="margin:6px 2px 0">${sugTxt}</p>${warns ? `<div style="margin-top:10px">${warns}</div>` : ''}${summary}${waterCompact(k)}${blocks}${list}${opt}${foot}${gbell}`;
}

// Hoja de un ejercicio
function gymLiveInner(exId) {
  const k = ui.date, env = genv(), ex = G.findEx(env, exId); if (!ex) return '';
  const day = S.getDay(k), g = day.gym || null, active = G.activeOf(ex, g), rows = (g && g.sets && g.sets[active.key]) || [];
  const last = G.lastSets(env, active.key, k);
  let lastTxt;
  if (last) {
    const lu = last.unit || 'kg', cur = (rows.find((r) => !r.warm) || {}).unit || lu;
    const fw = (w) => G.fmtW(w) || '—';
    const sb = (r) => (r.straps ? ' <small class="sbadge" title="Con straps">S</small>' : '');
    const sets = last.rows.map((r) => (r.reps2 != null && r.reps2 !== '' ? `${esc(`Izq ${fw(r.w)} × ${r.reps ?? '—'} / Der ${fw(G.weightR(r))} × ${r.reps2}`)}${sb(r)}` : `${esc(`${fw(r.w)} ${r.unit || 'kg'} × ${r.reps}`)}${sb(r)}`)).join(' · ');
    const conv = lu !== cur && last.rows[0] && last.rows[0].w != null ? ` Hoy en ${cur}: <b>${G.approx(last.rows[0].w, lu, cur)}</b>.` : '';
    lastTxt = `<div class="alert info">${ico('info')}<div><b>Vez pasada (${relDay(last.k)}):</b> ${sets}${conv}</div></div>`;
  } else lastTxt = `<div class="alert info">${ico('info')}<div>Sin registro previo de este ejercicio.</div></div>`;
  const sn = G.strapsNote(rows, last);
  let hints = (sn ? alertBox(esc(sn), '', 'info') : '') + G.setHints(env, ex, rows, last, day).map((h) => alertBox(esc(h.text), h.kind === 'bad' ? 'bad' : '')).join('');
  if (G.isUni(ex, g)) {
    const ph = G.pairHint(rows, ((G.dayPlan(env, k).items.find((i) => i.ex.id === exId)) || { target: ex.sets }).target);
    const saved = ((S.getConfig().gym.uniHint || {})[exId]);
    if (ph) hints += alertBox(esc(ph.text), 'bad');
    else if (saved && !G.workRows(rows).length) hints += alertBox(`<b>De la vez pasada:</b> ${esc(G.uniHintText(saved.side, saved.n))}`, '', 'info');
  }
  return lastTxt + hints;
}
function gymExHtml(exId) {
  const k = ui.date, env = genv(), ex = G.findEx(env, exId); if (!ex) return '<h2>Ejercicio no encontrado</h2>';
  const day = S.getDay(k), g = day.gym || null, active = G.activeOf(ex, g), rows = (g && g.sets && g.sets[active.key]) || [];
  let n = 0;
  const uni = G.isUni(ex, g);
  const rowsHtml = rows.map((r, i) => {
    const lbl = r.warm ? 'Calent.' : `Serie ${++n}`;
    const stOn = !!r.straps, stBtn = r.warm ? '' : `<button class="gs-st ${stOn ? 'on' : ''}" type="button" data-a="gset-strap" data-i="${i}" aria-pressed="${stOn}" aria-label="${stOn ? 'Con straps' : 'Sin straps'}">${stOn ? 'Straps' : 'Sin straps'}</button>`;
    const unitBtn = `<button class="gs-u" data-a="gset-unit" ${active.kgOnly ? 'disabled' : ''} aria-label="Cambiar unidad">${esc(r.unit || 'kg')}</button>`;
    if (uni && !r.warm) {
      const wr = G.weightR(r);
      return `<div class="gset-p"><div class="gset"><span class="gs-l">${lbl}<br>Izq${stBtn}</span><input class="inp" type="text" inputmode="decimal" autocomplete="off" data-c="gset" data-f="w" data-i="${i}" value="${esc(G.fmtW(r.w))}" placeholder="Peso" aria-label="Peso izquierdo ${lbl}">${unitBtn}<input class="inp" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" data-c="gset" data-f="reps" data-i="${i}" value="${esc(r.reps == null ? '' : r.reps)}" placeholder="Reps" aria-label="Reps izquierdo ${lbl}"><button class="icobtn" data-a="gset-del" data-i="${i}" aria-label="Quitar fila">${ico('minus')}</button></div><div class="gset"><span class="gs-l">Der</span><input class="inp" type="text" inputmode="decimal" autocomplete="off" data-c="gset" data-f="w2" data-i="${i}" value="${esc(G.fmtW(wr))}" placeholder="Peso" aria-label="Peso derecho ${lbl}"><span class="gs-u gs-u2">${esc(r.unit || 'kg')}</span><input class="inp" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" data-c="gset" data-f="reps2" data-i="${i}" value="${esc(r.reps2 == null ? '' : r.reps2)}" placeholder="Reps" aria-label="Reps derecho ${lbl}"><span></span></div></div>`;
    }
    return `<div class="gset ${r.warm ? 'warm' : ''}"><span class="gs-l">${lbl}${stBtn}</span><input class="inp" type="text" inputmode="decimal" autocomplete="off" data-c="gset" data-f="w" data-i="${i}" value="${esc(G.fmtW(r.w))}" placeholder="Peso" aria-label="Peso ${lbl}">${unitBtn}<input class="inp" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" data-c="gset" data-f="reps" data-i="${i}" value="${esc(r.reps == null ? '' : r.reps)}" placeholder="Reps" aria-label="Reps ${lbl}"><button class="icobtn" data-a="gset-del" data-i="${i}" aria-label="Quitar fila">${ico('minus')}</button></div>`;
  }).join('');
  const uniTog = G.uniOf(ex) === 'opcional' ? `<button class="item gwarm ${uni ? 'done' : ''}" style="--c:var(--ok);margin-bottom:10px" data-a="gym-uni" data-id="${esc(ex.id)}" aria-pressed="${uni}"><span class="item-t"><span class="item-name">Unilateral hoy</span><span class="item-sub">Registra Izq y Der por separado</span></span>${chk(uni)}</button>` : '';
  const curUnit = (rows[0] && rows[0].unit) || 'kg', warmed = !!(g && g.warm && g.warm[ex.id]);
  return `<h2>${esc(active.name)}</h2><p class="muted small" style="margin:-8px 0 4px">${esc(active.part)}${active.sub ? ' · sustituto de ' + esc(ex.name) : ''}</p><p class="small" style="margin-bottom:10px">Rango ${ex.repMin}–${ex.repMax} reps · Descanso ${esc(G.fmtRest(ex.rest))}${ex.warmup ? ' · con calentamiento' : ''}</p>
  <button class="item gwarm ${warmed ? 'done' : ''}" style="--c:var(--ok);margin-bottom:10px" data-a="gym-warm" data-id="${esc(ex.id)}" aria-pressed="${warmed}"><span class="item-t"><span class="item-name">¿Hiciste calentamiento?</span></span>${chk(warmed)}</button>
  ${uniTog}
  <div id="gymLive" class="stack">${gymLiveInner(exId)}</div>
  <div class="gsets">${rowsHtml}</div>
  <div class="btns"><button class="btn" data-a="gset-add">${ico('plus')}Serie</button>${active.kgOnly ? '' : `<button class="btn" data-a="gset-unit">Cambiar a ${curUnit === 'kg' ? 'lb' : 'kg'}</button>`}<button class="btn" data-a="gym-switch">Switch</button></div>
  <div class="btns"><button class="btn pri" style="flex:1" data-a="close">Listo</button></div>`;
}
function gymSwitchHtml(exId) {
  const env = genv(), ex = G.findEx(env, exId); if (!ex) return '';
  const g = S.getDay(ui.date).gym, cur = G.activeOf(ex, g).key;
  const opt = (id, name, part) => `<button class="li gsub ${cur === (id || ex.id) ? 'cur' : ''}" data-a="gym-sub-pick" data-id="${esc(id)}"><span class="nm"><b>${esc(name)}</b><small>${esc(part)}</small></span>${cur === (id || ex.id) ? ico('check') : ''}</button>`;
  return `<h2>Cambiar ejercicio</h2><p class="muted small" style="margin:-8px 0 10px">Misma parte exacta del músculo: ${esc(ex.part)}.</p>${opt('', ex.name, ex.part)}${(ex.subs || []).map((s) => opt(s.id, s.name, s.part || ex.part)).join('')}<div class="btns"><button class="btn" data-a="gym-sub-add">${ico('plus')}Añadir sustituto</button><button class="btn" data-a="gym-ex-back">Volver</button></div>`;
}
function gymSubFormHtml(exId) {
  const ex = G.findEx(genv(), exId); if (!ex) return '';
  return `<h2>Nuevo sustituto</h2><form id="subForm" data-id="${esc(exId)}"><label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="80" placeholder="Ej. Jalón unilateral en polea"></label><label class="fld"><span>Parte que trabaja</span><input class="inp" name="part" maxlength="80" value="${esc(ex.part)}"></label><label class="chkline"><input type="checkbox" name="kgOnly">Mancuernas (siempre en kg)</label><div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar y usar</button><button class="btn" type="button" data-a="gym-switch">Cancelar</button></div></form>`;
}
// Crea las filas del ejercicio (peso de la vez pasada, reps vacías) si aún no existen.
function gymPrep(exId) {
  const k = ui.date;
  S.updateDay(k, (d) => {
    const g = gxFreeze(d, k), env = genv(), ex = G.findEx(env, exId); if (!ex) return;
    const active = G.activeOf(ex, g), it = G.dayPlan(env, k).items.find((i) => i.ex.id === exId);
    if (!Array.isArray(g.sets[active.key]) || !g.sets[active.key].length) g.sets[active.key] = G.initialRows(env, k, ex, it ? it.target : ex.sets, active);
  });
}
function gymOpenEx(exId) { gymPrep(exId); setSheet(gymExHtml(exId)); ui.gymSheet = exId; }
// Cambia las filas del ejercicio abierto y refresca la hoja.
function gymRows(fn) {
  const k = ui.date, exId = ui.gymSheet; if (!exId) return;
  S.updateDay(k, (d) => {
    const g = gx(d), ex = G.findEx(genv(), exId); if (!ex) return;
    const a = G.activeOf(ex, g); g.sets[a.key] = g.sets[a.key] || [];
    fn(g.sets[a.key], ex, a);
  });
  setSheet(gymExHtml(exId));
}
function gymSetInput(t) {
  const i = Number(t.dataset.i), f = t.dataset.f, exId = ui.gymSheet; if (!exId) return;
  const raw = t.value.trim().replace(',', '.');
  let v = raw === '' ? null : Number(raw); if (v != null && !isFinite(v)) v = null;
  if ((f === 'reps' || f === 'reps2') && v != null) v = Math.max(0, Math.round(v));
  S.updateDay(ui.date, (d) => {
    const g = gx(d), ex = G.findEx(genv(), exId); if (!ex) return;
    const row = (g.sets[G.activeOf(ex, g).key] || [])[i]; if (!row) return;
    row[f] = v;
    if (g.type == null) g.type = G.suggestType(genv(), ui.date).type;
  });
  const live = $('#gymLive'); if (live) live.innerHTML = gymLiveInner(exId);
  if (f === 'reps' || f === 'reps2') uniHintSave(exId);
}
// Si la última serie unilateral quedó desigual, guarda el aviso para la próxima vez (config.gym.uniHint); si quedó pareja, lo borra.
function uniHintSave(exId) {
  const env = genv(), ex = G.findEx(env, exId), g = S.getDay(ui.date).gym; if (!ex || !G.isUni(ex, g)) return;
  const active = G.activeOf(ex, g), rows = (g && g.sets && g.sets[active.key]) || [];
  const it = G.dayPlan(env, ui.date).items.find((i) => i.ex.id === exId), ph = G.pairHint(rows, it ? it.target : ex.sets);
  const cur = (S.getConfig().gym.uniHint || {})[exId];
  if (ph && ph.last) { if (!cur || cur.side !== ph.side || cur.n !== ph.n) S.updateConfig((c) => { c.gym.uniHint = c.gym.uniHint || {}; c.gym.uniHint[exId] = { side: ph.side, n: ph.n }; }); }
  else if (!ph && cur && G.workRows(rows).length >= (it ? it.target : ex.sets)) S.updateConfig((c) => { if (c.gym.uniHint) delete c.gym.uniHint[exId]; });
}

// ---------- resumen de gym en SEMANA ----------
function gymWeek(start) {
  const sm = G.weekSummary(genv(), start);
  const mus = Object.entries(sm.muscles).sort((a, b) => b[1] - a[1]);
  const rows = mus.map(([m, n]) => `<div class="hrow"><span class="nm">${esc(m)}</span><span class="v">${n} ${n === 1 ? 'serie' : 'series'}</span></div>`).join('');
  const miss = sm.missing.length ? `<div class="wchips" style="margin-top:10px">${sm.missing.map((m) => `<span class="tag est">${esc(m)}</span>`).join('')}</div>` : '';
  const skipped = sm.skipped.length ? `<p class="small muted" style="margin-top:10px">No fuiste: ${sm.skipped.map((d) => esc(dShort.format(S.parseKey(d)))).join(', ')}.</p>` : '';
  return `<section class="sec"><div class="sec-h"><span class="dot" style="--c:var(--ok)"></span>Gimnasio</div><div class="stats" style="margin-top:0"><div class="stat"><b>${sm.upper}/${sm.upperPlan}</b><span>días Upper</span></div><div class="stat"><b>${sm.lower}/${sm.lowerPlan}</b><span>días Lower</span></div></div><div class="card" style="margin-top:8px;padding-top:4px;padding-bottom:${mus.length || miss ? '14px' : '4px'}">${rows || '<p class="muted small" style="padding:10px 0">Aún no hay series registradas.</p>'}${sm.missing.length ? `<div class="small muted" style="margin-top:10px">Lo que falta:</div>${miss}` : ''}${skipped}</div></section>`;
}

// ---------- ajustes de gym ----------
function gymSettings(cfg) {
  const gc = cfg.gym, exs = gc.exercises;
  const dn = [[1, 'Lunes'], [2, 'Martes'], [3, 'Miércoles'], [4, 'Jueves'], [5, 'Viernes'], [6, 'Sábado'], [0, 'Domingo']];
  const opts = [['upper', 'Upper'], ['lower', 'Lower'], ['opt', 'Opcionales'], ['free', 'Upper o Lower (eliges)'], ['rest', 'Descanso']];
  const plan = dn.map(([d, n]) => `<label class="fld"><span>${n}</span><select class="inp" data-c="gymweek" data-f="${d}">${opts.map(([v, t]) => `<option value="${v}" ${gc.week[d] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('');
  const lists = Object.keys(GROUPS).map((grp) => {
    const items = exs.map((e, i) => ({ e, i })).filter(({ e }) => e.group === grp);
    if (!items.length) return '';
    const hasPrev = (i) => exs.slice(0, i).some((x) => x.group === grp), hasNext = (i) => exs.slice(i + 1).some((x) => x.group === grp);
    return `<div class="sec-h" style="margin-top:14px">${GROUPS[grp]}</div>` + items.map(({ e, i }) => `<div class="li ${e.archived ? 'arch' : ''}"><button class="nm" data-a="edit-gex" data-id="${esc(e.id)}"><b>${esc(e.name)}</b><small>${esc(e.muscle || '')} · ${e.sets} series · ${e.repMin}–${e.repMax} reps · ${esc(G.fmtRest(e.rest))}${e.archived ? ' · archivado' : ''}</small></button><button class="icobtn" data-a="gex-up" data-i="${i}" ${hasPrev(i) ? '' : 'disabled'} aria-label="Subir">${ico('up')}</button><button class="icobtn" data-a="gex-down" data-i="${i}" ${hasNext(i) ? '' : 'disabled'} aria-label="Bajar">${ico('down')}</button></div>`).join('');
  }).join('');
  return `<section class="sec">${fold('aj-gym', '<span class="dot" style="--c:var(--ok)"></span>Gimnasio', `<div class="card"><div class="small muted" style="margin-bottom:8px">Plan semanal</div><div class="time-grid">${plan}</div></div><div class="card" style="margin-top:10px"><div class="small muted">Ejercicios</div>${lists}<div class="btns"><button class="btn" data-a="add-gex">${ico('plus')}Nuevo ejercicio</button></div><p class="tiny" style="margin-top:10px">Pendiente: manda fotos de las máquinas para identificarlas.</p></div>`)}</section>`;
}
// Lista de ejercicios de un músculo (mu) o de un grupo opcional (grp) para añadir / quitar / editar. Reusa gexSheet de Ajustes.
function gymGrpHtml(mu, grp) {
  const exs = S.getConfig().gym.exercises, inGrp = (e) => (mu ? (e.muscle || 'Otros') === mu : e.group === grp), list = exs.filter(inGrp);
  const title = mu || EXTRA_TITLE[grp] || grp;
  const rows = list.map((e, n) => `<div class="li ${e.archived ? 'arch' : ''}" data-sid="${esc(e.id)}"><button class="grab" type="button" data-grab="${esc(e.id)}" aria-label="Arrastrar para ordenar">${ico('move')}</button><button class="nm" data-a="edit-gex" data-id="${esc(e.id)}"><b>${esc(e.name)}</b><small>${e.sets} series · ${e.repMin}–${e.repMax} reps · ${esc(G.fmtRest(e.rest))}${e.archived ? ' · archivado' : ''}</small></button><button class="icobtn" data-a="gex-gup" data-id="${esc(e.id)}" ${n === 0 ? 'disabled' : ''} aria-label="Subir">${ico('up')}</button><button class="icobtn" data-a="gex-gdown" data-id="${esc(e.id)}" ${n === list.length - 1 ? 'disabled' : ''} aria-label="Bajar">${ico('down')}</button></div>`).join('');
  return `<h2>Ejercicios: ${esc(title)}</h2>${list.length > 1 ? '<p class="muted small" style="margin:-8px 0 10px">Arrastra el asa o usa las flechas para ordenar. El orden se queda guardado.</p>' : ''}<div class="stack">${rows || '<p class="muted small">Aún no hay ejercicios.</p>'}</div><div class="btns"><button class="btn" data-a="add-gex-in" data-mu="${esc(mu || '')}" data-grp="${esc(grp || '')}">${ico('plus')}Nuevo ejercicio</button><button class="btn pri" data-a="close">Listo</button></div>`;
}
function gymGrpSheet(mu, grp) {
  openSheet(gymGrpHtml(mu, grp));
  ui.gexGrp = { mu, grp };
}
// Cierra el editor de ejercicio: si venía de la lista de un grupo, vuelve a ella.
function gexBackToGroup(newMuscle) {
  const b = ui.gexBack; closeSheet();
  if (b) gymGrpSheet(b.mu ? (newMuscle || b.mu) : '', b.grp);
}
function gexSheet(id, preset) {
  const gc = S.getConfig().gym;
  const e = id ? gc.exercises.find((x) => x.id === id) : { id: '', name: '', muscle: (preset && preset.muscle) || '', part: '', group: (preset && preset.group) || 'upper', sets: 2, warmup: false, rest: 180, repMin: 4, repMax: 8, unit: 'kg', straps: false, kgOnly: false, archived: false };
  if (!e) return;
  const num = (l, n, v, st = 1, mode = 'numeric') => `<label class="fld"><span>${l}</span><input class="inp" name="${n}" type="number" inputmode="${mode}" min="0" step="${st}" value="${esc(v)}"></label>`;
  openSheet(`<h2>${id ? 'Editar ejercicio' : 'Nuevo ejercicio'}</h2><form id="gexForm" data-id="${esc(id || '')}">
    <label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="80" value="${esc(e.name)}"></label>
    <div class="time-grid"><label class="fld"><span>Músculo</span><input class="inp" name="muscle" maxlength="30" value="${esc(e.muscle)}"></label><label class="fld"><span>Tipo de día</span><select class="inp" name="group">${Object.entries(GROUPS).map(([v, t]) => `<option value="${v}" ${e.group === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
    <label class="fld"><span>Parte / cabeza que trabaja</span><input class="inp" name="part" maxlength="80" value="${esc(e.part)}"></label>
    <div class="time-grid">${num('Series efectivas', 'sets', e.sets)}${num('Descanso (min)', 'rest', (e.rest || 180) / 60, 0.5, 'decimal')}${num('Reps mín.', 'repMin', e.repMin)}${num('Reps máx.', 'repMax', e.repMax)}</div>
    <label class="fld"><span>Unidad</span><select class="inp" name="unit"><option value="kg" ${e.unit === 'kg' ? 'selected' : ''}>kg</option><option value="lb" ${e.unit === 'lb' ? 'selected' : ''}>lb</option></select></label>
    <label class="fld"><span>Unilateral (Izq / Der)</span><select class="inp" name="uni"><option value="no" ${G.uniOf(e) === 'no' ? 'selected' : ''}>No</option><option value="si" ${G.uniOf(e) === 'si' ? 'selected' : ''}>Sí, siempre</option><option value="opcional" ${G.uniOf(e) === 'opcional' ? 'selected' : ''}>Opcional (puede hacerse a una mano)</option></select></label>
    <label class="chkline"><input type="checkbox" name="warmup" ${e.warmup ? 'checked' : ''}>Lleva calentamiento</label>
    <label class="chkline"><input type="checkbox" name="straps" ${e.straps ? 'checked' : ''}>Usa straps</label>
    <label class="chkline"><input type="checkbox" name="kgOnly" ${e.kgOnly ? 'checked' : ''}>Mancuernas (siempre kg)</label>
    <label class="chkline"><input type="checkbox" name="archived" ${e.archived ? 'checked' : ''}>Archivado (oculto en el gym)</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="gex-cancel">Cancelar</button>${id ? '<button class="btn danger" type="button" data-a="del-gex" data-id="' + esc(id) + '">Borrar</button>' : ''}</div></form>`);
}

// ---------- vista SEMANA ----------
function viewSemana() {
  const start = S.weekStart(ui.weekAnchor), today = S.todayKey();
  const keys = Array.from({ length: 7 }, (_, i) => S.addDays(start, i));
  const cfg = S.getConfig();
  const nextDisabled = S.addDays(start, 7) > today;
  const cells = keys.map((k) => {
    const d = S.getDay(k), p = S.dayProgress(k).pct, fut = k > today;
    return `<button class="wd ${k === today ? 'today' : ''} ${d.skipped ? 'skip' : ''}" data-a="open-day" data-k="${k}" ${fut ? 'disabled style="opacity:.35"' : ''}><span>${['D', 'L', 'M', 'M', 'J', 'V', 'S'][S.dow(k)]}</span><b>${S.parseKey(k).getDate()}</b><span class="wp">${d.skipped ? '—' : fut ? '' : p + '%'}</span><span class="mini"><i style="width:${d.skipped || fut ? 0 : p}%"></i></span></button>`;
  }).join('');
  const valid = keys.filter((k) => k <= today && !S.getDay(k).skipped);
  // hábitos
  const rows = S.activeHabits().map((h) => {
    let done = 0, due = 0;
    for (const k of keys) {
      if (k > today || S.getDay(k).skipped) continue;
      const c = S.habitCount(h, k);
      if ((h.freq || {}).type === 'perWeek') { if (c > 0) done++; continue; }
      if (S.habitDue(h, k)) { due++; if (S.habitIsDone(h, k)) done++; } else if (c > 0) { done++; due++; }
    }
    if ((h.freq || {}).type === 'perWeek') due = h.freq.n || 1;
    if (!due && !done) return '';
    const pct = due ? Math.min(100, (done / due) * 100) : 100;
    return `<div class="hrow"><span class="nm">${esc(h.name)}${h.optional ? '<span class="tag">opc.</span>' : ''}</span><span class="bar" style="--c:${pct >= 100 ? 'var(--ok)' : 'var(--accent)'}"><i style="width:${pct}%"></i></span><span class="v">${done}/${due}</span></div>`;
  }).join('');
  const sleeps = valid.map((k) => S.getDay(k).sleep).filter((s) => s && S.sleepMinutes(s.bed, s.wake)).map((s) => S.sleepMinutes(s.bed, s.wake));
  const qs = valid.map((k) => (S.getDay(k).sleep || {}).quality).filter(Boolean);
  const avgSleep = sleeps.length ? S.fmtDur(sleeps.reduce((a, b) => a + b, 0) / sleeps.length) : '—';
  const avgQ = qs.length ? (qs.reduce((a, b) => a + b, 0) / qs.length).toFixed(1) : '—';
  const waters = valid.map((k) => S.waterTotal(k)).filter((v) => v > 0);
  const avgW = waters.length ? fmtN(waters.reduce((a, b) => a + b, 0) / waters.length) + ' ml' : '—';
  const mel = keys.filter((k) => S.getDay(k).melatonin === true).length;
  const avgPct = valid.length ? Math.round(valid.reduce((a, k) => a + S.dayProgress(k).pct, 0) / valid.length) : 0;
  const label = `${dMon.format(S.parseKey(start))} – ${dMon.format(S.parseKey(keys[6]))}`;
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Semana</div><h1 class="hdr-title">${esc(label)}</h1></div>${ring(avgPct)}</header>
  <div class="wnav"><button class="icobtn" data-a="week-prev" aria-label="Semana anterior">${ico('left')}</button><div class="t small muted">Toca un día para verlo o editarlo</div><button class="icobtn" data-a="week-next" aria-label="Semana siguiente" ${nextDisabled ? 'disabled' : ''}>${ico('right')}</button></div>
  <div class="week">${cells}</div>
  <section class="sec"><div class="sec-h">Resumen</div><div class="stats" style="margin-top:0"><div class="stat"><b>${avgSleep}</b><span>sueño promedio</span></div><div class="stat"><b>${avgQ}</b><span>calidad (de 5)</span></div><div class="stat"><b>${avgW}</b><span>agua promedio</span></div><div class="stat"><b>${mel}</b><span>noches de melatonina</span></div></div></section>
  <section class="sec"><div class="sec-h">Hábitos de la semana</div><div class="card" style="padding-top:4px;padding-bottom:4px">${rows || '<p class="muted small" style="padding:10px 0">Aún no hay datos.</p>'}</div></section>${gymWeek(start)}`;
}

// ---------- LISTAS: selector, TAREAS ----------
function listSelector() {
  const cur = ['tasks', 'shop', 'meals'].includes(ui.habSub) ? ui.habSub : 'habits';
  const o = [['habits', 'Hábitos'], ['tasks', 'Tareas'], ['shop', 'Compras'], ['meals', 'Comidas']];
  return `<div class="gchips lsel" role="group" aria-label="Listas" style="grid-template-columns:repeat(4,1fr)">${o.map(([v, t]) => `<button class="gchip ${cur === v ? 'on' : ''}" data-a="lsub" data-v="${v}" aria-pressed="${cur === v}">${t}</button>`).join('')}</div>`;
}
const fmtDue = (k) => { const d = S.parseKey(k); return dShort.format(d).replace('.', ''); };
function taskSubText(t, today) {
  if (t.doneAt) return 'Hecha';
  if (t.due) return t.due === today ? 'Para hoy' : t.due === S.addDays(today, 1) ? 'Para mañana' : 'Para el ' + fmtDue(t.due);
  if (t.week) return t.week === S.weekStart(today) ? 'Algún día de esta semana' : 'Semana del ' + fmtDue(t.week);
  return 'Cuando pueda';
}
function taskRow(t, today, listMode) {
  const n = L.postponedDays(t, today), done = !!t.doneAt;
  const post = n ? `<span class="item-sub tk-post">${esc(L.postponeText(n))}</span>` : '';
  const star = t.important ? '<span class="tag est">importante</span>' : '';
  const chain = t.chain && t.chain.length ? `<span class="item-sub">Luego: ${esc(t.chain[0])}</span>` : '';
  const left = `<button class="tchk" data-a="task-done" data-id="${esc(t.id)}" aria-label="${done ? 'Marcar pendiente' : 'Marcar hecha'}" aria-pressed="${done}">${chk(done)}</button>`;
  const mid = `<span class="item-t"><span class="item-name">${esc(t.title)}${star}</span><span class="item-sub">${esc(taskSubText(t, today))}</span>${post}${chain}</span>`;
  const bell = `<button class="icobtn" data-a="gcal-task" data-id="${esc(t.id)}" aria-label="Recordatorio en Google Calendar">${ico('bell')}</button>`;
  if (!listMode) {
    const man = done ? '' : `<button class="btn tk-man" data-a="task-tom" data-id="${esc(t.id)}">Mañana</button>`;
    return `<div class="item tk ${done ? 'done' : ''}" style="--c:${t.important ? 'var(--warn)' : 'var(--accent)'}">${left}${mid}${man}${bell}</div>`;
  }
  const row2 = done ? '' : `<div class="tk-r2">${dfield('', 'date', 'tdue|' + t.id, t.due)}<button class="btn tk-man" data-a="task-tom" data-id="${esc(t.id)}">Mañana</button></div>`;
  return `<div class="li tli ${done ? 'arch' : ''}"><div class="tli-r1">${left}<button class="nm" data-a="edit-task" data-id="${esc(t.id)}"><b>${esc(t.title)}${star}</b><small>${esc(taskSubText(t, today))}${n ? ' · ' + esc(L.postponeText(n)) : ''}${t.chain && t.chain.length ? ' · luego: ' + esc(t.chain[0]) : ''}</small></button>${bell}</div>${row2}</div>`;
}
// Sección "Tareas" de la pestaña Hoy
function tasksHoy(k) {
  const today = S.todayKey(); if (k !== today) return null;
  const sc = L.shopCounts(S.getConfig().shopping.items, today);
  const shopBtn = sc.inRange || sc.over ? `<button class="btn ${sc.over ? 'danger' : ''} block" style="margin-top:10px" data-a="go-shop">${ico('alert')}${sc.inRange ? `${sc.inRange} ${sc.inRange === 1 ? 'compra' : 'compras'} para hoy` : ''}${sc.inRange && sc.over ? ' · ' : ''}${sc.over ? `${sc.over} se ${sc.over === 1 ? 'pasó' : 'pasaron'} de fecha` : ''}</button>` : '';
  const list = L.tasksForToday(S.getConfig().tasks, today);
  const pend = list.filter((t) => !t.doneAt).length;
  const rows = list.length ? `<div class="stack">${list.map((t) => taskRow(t, today, false)).join('')}</div>` : '';
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const vbox = `<form id="voiceForm" class="vbox"><label class="fld"><span>Dime qué hiciste o qué tienes que hacer</span><span class="dfld"><input class="inp" name="v" autocomplete="off" enterkeyhint="send" placeholder="tomé medio litro, ya hice hipopresivos…">${SR ? `<button class="icobtn" type="button" data-a="voice-mic" aria-label="Dictar con el micrófono">${ico('mic')}</button>` : ''}<button class="icobtn" type="submit" aria-label="Enviar">${ico('check', 'stroke-width="3"')}</button></span></label></form>`;
  return sec('tareas', 'Tareas', 'var(--warn)', pend ? pend + ' pendiente' + (pend === 1 ? '' : 's') : '', `${vbox}${rows ? `<div style="margin-top:10px">${rows}</div>` : ''}${shopBtn}<div class="btns" style="margin-top:${rows ? 8 : 0}px"><button class="btn" data-a="dict-open">${ico('mic')}Hoy tengo que…</button><button class="btn" data-a="add-task">${ico('plus')}Tarea</button></div>`);
}
function viewTareas() {
  const today = S.todayKey(), tasks = S.getConfig().tasks;
  const pend = tasks.filter((t) => !t.doneAt), done = tasks.filter((t) => t.doneAt).sort((a, b) => (Number(b.doneAt) || 0) - (Number(a.doneAt) || 0));
  const eff = (t) => L.taskEffDue(t);
  const sorter = (a, b) => (b.important ? 1 : 0) - (a.important ? 1 : 0) || (eff(a) || '9') .localeCompare(eff(b) || '9');
  const g1 = pend.filter((t) => eff(t) && eff(t) <= today).sort(sorter), g2 = pend.filter((t) => eff(t) && eff(t) > today).sort(sorter), g3 = pend.filter((t) => !eff(t)).sort(sorter);
  const grp = (title, color, arr) => arr.length ? `<section class="sec"><div class="sec-h"><span class="dot" style="--c:${color}"></span>${title}<span class="sp"></span><span class="sub">${arr.length}</span></div><div class="stack">${arr.map((t) => taskRow(t, today, true)).join('')}</div></section>` : '';
  const dn = done.length ? `<section class="sec"><button class="sec-h gtoggle" data-a="task-done-toggle" aria-expanded="${ui.taskDone}">Hechas (${done.length})<span class="sp"></span>${ico(ui.taskDone ? 'up' : 'down', 'width="18" height="18"')}</button>${ui.taskDone ? `<div class="stack">${done.map((t) => taskRow(t, today, true)).join('')}</div>` : ''}</section>` : '';
  const empty = pend.length ? '' : '<div class="card muted" style="margin-top:12px">No tienes tareas pendientes.</div>';
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Listas</div><h1 class="hdr-title">Tareas</h1></div></header>${listSelector()}
  <div class="btns"><button class="btn pri" data-a="add-task">${ico('plus')}Nueva tarea</button><button class="btn" data-a="dict-open">${ico('mic')}Hoy tengo que…</button></div>
  ${empty}${grp('Para hoy o atrasadas', 'var(--warn)', g1)}${grp('Próximas', 'var(--accent)', g2)}${grp('Cuando pueda', 'var(--text-3)', g3)}${dn}`;
}
function taskSheet(id) {
  const today = S.todayKey();
  const t = id ? S.getConfig().tasks.find((x) => x.id === id) : { id: '', title: '', due: null, week: null, important: false, chain: [] };
  if (!t) return;
  const when = t.due ? 'date' : t.week ? 'week' : 'any';
  openSheet(`<h2>${id ? 'Editar tarea' : 'Nueva tarea'}</h2><form id="taskForm" data-id="${esc(id || '')}">
    <label class="fld"><span>Qué tienes que hacer</span><input class="inp" name="title" required maxlength="120" value="${esc(t.title)}"></label>
    <label class="fld"><span>Cuándo</span><select class="inp" name="twhen" id="twhen"><option value="date" ${when === 'date' ? 'selected' : ''}>Con fecha límite</option><option value="week" ${when === 'week' ? 'selected' : ''}>Algún día de esta semana</option><option value="any" ${when === 'any' ? 'selected' : ''}>Cuando pueda</option></select></label>
    <label class="fld ${when === 'date' ? '' : 'hide'}" data-show="tdate"><span>Fecha límite</span><input class="inp" name="date" type="date" value="${esc(t.due || (id ? '' : today))}"></label>
    <label class="chkline"><input type="checkbox" name="important" ${t.important ? 'checked' : ''}>Es importante</label>
    <label class="fld"><span>Después, en cadena (una por línea)</span><textarea class="inp" name="chain" rows="3" placeholder="Opcional">${esc((t.chain || []).join('\n'))}</textarea></label>
    <div class="btns" style="margin-top:0"><button class="btn" type="button" data-a="task-ropa">Ropa</button><button class="btn" type="button" data-a="task-to-habit">¿Se repite? Créalo como hábito</button></div>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button>${id ? `<button class="btn" type="button" data-a="gcal-task" data-id="${esc(id)}" aria-label="Recordatorio en Google Calendar">${ico('bell')}</button><button class="btn danger" type="button" data-a="del-task" data-id="${esc(id)}">Borrar</button>` : ''}</div></form>`);
}
let rec = null;
function dictSheet() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  openSheet(`<h2>Hoy tengo que…</h2><form id="dictForm"><label class="fld"><span>Escribe o dicta; separa con comas, saltos de línea o "y"</span><textarea class="inp" name="txt" rows="4" placeholder="ir al banco, comprar pan y llamar a mamá"></textarea></label><div class="btns"><button class="btn pri" type="submit" style="flex:1">Crear tareas de hoy</button>${SR ? `<button class="btn" type="button" data-a="dict-mic" aria-label="Dictar con el micrófono">${ico('mic')}</button>` : ''}<button class="btn" type="button" data-a="close">Cancelar</button></div></form>`);
}
function dictMic(el) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return;
  const ta = $('#dictForm textarea'); if (!ta) return;
  if (rec) { try { rec.stop(); } catch (e) { /* noop */ } rec = null; el.classList.remove('pri'); return; }
  rec = new SR(); rec.lang = 'es-PE'; rec.interimResults = false; rec.continuous = false;
  rec.onresult = (ev) => { const txt = Array.from(ev.results).map((r) => r[0].transcript).join(' ').trim(); if (txt) ta.value = (ta.value ? ta.value.replace(/[\s,]+$/, '') + ', ' : '') + txt; };
  rec.onend = () => { rec = null; el.classList.remove('pri'); };
  rec.onerror = () => { rec = null; el.classList.remove('pri'); toast('No pude oírte. Escríbelo.'); };
  el.classList.add('pri'); try { rec.start(); } catch (e) { rec = null; el.classList.remove('pri'); }
}
// ---------- comando por voz / texto ----------
const clone = (o) => JSON.parse(JSON.stringify(o));
let vrec = null;
function voiceMic(el) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return;
  const inp = $('#voiceForm input'); if (!inp) return;
  if (vrec) { try { vrec.stop(); } catch (e) { /* noop */ } vrec = null; el.classList.remove('pri'); return; }
  vrec = new SR(); vrec.lang = 'es-PE'; vrec.interimResults = false; vrec.continuous = false;
  vrec.onresult = (ev) => { const txt = Array.from(ev.results).map((r) => r[0].transcript).join(' ').trim(); if (txt) { inp.value = txt; voiceRun(txt); inp.value = ''; } };
  vrec.onend = () => { vrec = null; el.classList.remove('pri'); };
  vrec.onerror = () => { vrec = null; el.classList.remove('pri'); toast('No pude oírte. Escríbelo.'); };
  el.classList.add('pri'); try { vrec.start(); } catch (e) { vrec = null; el.classList.remove('pri'); }
}
function voiceRun(text) {
  const k = ui.date, cfg = S.getConfig(), day = S.getDay(k);
  const ctx = {
    hour: new Date().getHours(), waterDose: (cfg.waterSchedule || {}).doseMl,
    habits: S.habitsForDay(k).map((h) => ({ id: h.id, name: h.name, block: h.block, done: S.habitIsDone(h, k) })),
    supps: SP.activeSupps(cfg).filter((x) => x.have).map((x) => ({ id: x.id, name: x.name, done: !!(day.supps || {})[x.id] })),
    meals: cfg.meals.map((m) => ({ id: m.id, name: m.name, done: S.mealState(k, m.id).eaten })),
    drinks: cfg.caffeine.drinks.map((d) => ({ id: d.id, name: d.name })),
    tasks: cfg.tasks.filter((t) => !t.doneAt).map((t) => ({ id: t.id, title: t.title })),
  };
  const r = V.parseCommand(text, ctx);
  if (!r.actions.length) { toast(r.unmatched.length ? 'No encontré: ' + r.unmatched.join(', ') : 'No entendí. Prueba con "tomé 500 ml" o "ya hice hipopresivos".'); return; }
  const snap = { k, had: S.hasDay(k), day: clone(day), cfg: clone(cfg) };
  const warns = [], today = S.todayKey(), newTasks = [];
  for (const a of r.actions) {
    if (a.type === 'water') { const w = addWater(a.ml, true); if (w) warns.push(w); }
    else if (a.type === 'habit') { const h = cfg.habits.find((x) => x.id === a.id), max = Math.max(1, (h && h.timesPerDay) || 1); S.updateDay(k, (d) => { d.habits = d.habits || {}; const c = d.habits[a.id] || 0; d.habits[a.id] = c >= max ? max : c + 1; }); }
    else if (a.type === 'supp') S.updateDay(k, (d) => { d.supps = d.supps || {}; d.supps[a.id] = true; });
    else if (a.type === 'meal') S.updateDay(k, (d) => { const m = mealMut(d, a.id); m.eaten = true; m.prepared = true; });
    else if (a.type === 'caffeine') { const w = addCaffeine(k, { drink: a.id }, true); if (w) warns.push(w); }
    else if (a.type === 'taskDone') { if (S.getConfig().tasks.some((t) => t.id === a.id && !t.doneAt)) taskDone(a.id); }
    else if (a.type === 'task') newTasks.push(a.title);
  }
  if (newTasks.length) S.updateConfig((c) => { for (const title of newTasks) c.tasks.push({ id: uid(), title, due: today, week: null, important: false, chain: [], doneAt: null, createdAt: Date.now(), firstDue: today }); });
  const msg = [...r.actions.map(V.actionText), ...(r.unmatched.length ? ['No encontré: ' + r.unmatched.join(', ')] : []), ...warns].join(' · ');
  toastAction(msg, 'Deshacer', () => { S.restore(snap.k, snap.had ? snap.day : null, snap.cfg); toast('Deshecho.'); });
}

// ---------- pasos (desde el iPhone: ?steps=N&date=AAAA-MM-DD) ----------
function setSteps(k, n) {
  const goal = S.getConfig().goals.steps || 8000;
  S.updateDay(k, (d) => {
    d.steps = n; d.habits = d.habits || {};
    if (n >= goal) { d.habits.pasos = Math.max(1, d.habits.pasos || 0); d.stepsAuto = true; }
    else if (d.stepsAuto) { d.habits.pasos = 0; d.stepsAuto = false; }
  });
}
function stepsFromUrl() {
  let u; try { u = new URL(location.href); } catch (e) { return; }
  if (!u.searchParams.has('steps')) return;
  const n = Math.round(parseFloat(String(u.searchParams.get('steps')).replace(',', '.'))), dt = u.searchParams.get('date') || '';
  u.searchParams.delete('steps'); u.searchParams.delete('date');
  try { history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (e) { /* noop */ }
  if (!isFinite(n) || n < 0 || n > 300000) return;
  setSteps(/^\d{4}-\d{2}-\d{2}$/.test(dt) ? dt : S.todayKey(), n);
  toast(`Pasos actualizados: ${dots(n)}`);
}
function stepsSheet() {
  const st = S.getDay(ui.date).steps;
  openSheet(`<h2>Pasos de hoy</h2><form id="stepsForm"><label class="fld"><span>Pasos (meta ${dots(S.getConfig().goals.steps || 8000)})</span><input class="inp" name="n" type="number" inputmode="numeric" min="0" max="300000" step="1" required value="${st != null ? esc(st) : ''}"></label><div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button></div></form>`);
}

// ---------- quitar hábito (deslizar) ----------
function habRemoveSheet(id) {
  const h = S.getConfig().habits.find((x) => x.id === id); if (!h) return;
  openSheet(`<h2>Quitar «${esc(h.name)}»</h2><div class="stack"><button class="btn block" data-a="hab-hide-today" data-id="${esc(id)}">Solo hoy</button><p class="tiny" style="margin:0 2px">No cuenta ese día. Puedes volver a mostrarlo desde su sección.</p><button class="btn danger block" data-a="hab-del-forever" data-id="${esc(id)}">Borrar para siempre</button><button class="btn block" data-a="close">Cancelar</button></div>`);
}

function taskDone(id) {
  let next = null;
  S.updateConfig((c) => {
    const t = c.tasks.find((x) => x.id === id); if (!t) return;
    if (t.doneAt) { t.doneAt = null; return; }
    t.doneAt = Date.now();
    if (t.chain && t.chain.length) {
      const today = S.todayKey(); next = t.chain[0];
      c.tasks.push({ id: uid(), title: next, due: today, week: null, important: !!t.important, chain: t.chain.slice(1), doneAt: null, createdAt: Date.now(), firstDue: today });
    }
  });
  if (next) toast('Siguiente: ' + next);
}
function taskPostpone(id) {
  const tom = S.addDays(S.todayKey(), 1);
  S.updateConfig((c) => { const t = c.tasks.find((x) => x.id === id); if (!t) return; if (!t.firstDue) t.firstDue = L.taskEffDue(t) || S.todayKey(); t.due = tom; t.week = null; });
  toast('Movida a mañana.');
}

// ---------- LISTAS: COMPRAS ----------
const catName = (c) => (L.SHOP_CATS.find((x) => x[0] === c) || [0, 'Otro'])[1];
function shopRow(it, i, items) {
  const hasPrev = items.slice(0, i).some((x) => !x.bought), hasNext = items.slice(i + 1).some((x) => !x.bought);
  const price = it.price ? L.money(it.price) : 'sin precio';
  const link = L.isHttp(it.link) ? `<a class="icobtn" href="${esc(it.link)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir link de ${esc(it.name)}">${ico('link')}</a>` : '';
  const win = L.shopWindow(it, S.todayKey()), dt = L.shopDateText(it);
  const when = win === 'over' ? `<small class="bad-t">${ico('alert', 'width="13" height="13"')} Se pasó la fecha${dt ? ' · ' + esc(dt) : ''}</small>` : win === 'in' ? `<small class="warn-t">${ico('alert', 'width="13" height="13"')} ${esc(dt)}</small>` : dt ? `<small>${esc(dt)}</small>` : '';
  return `<div class="li ${win === 'over' ? 'shop-over' : win === 'in' ? 'shop-in' : ''}"><button class="tchk" data-a="shop-buy" data-id="${esc(it.id)}" aria-label="Marcar comprado">${chk(false)}</button><button class="nm" data-a="edit-shop" data-id="${esc(it.id)}"><b>${esc(it.name)}</b>${it.note ? `<small class="shop-note">${esc(it.note)}</small>` : ''}<small>${esc(price)} · ${esc(catName(it.cat))}${it.recurring ? ' · recurrente' : ''}</small>${when}</button>${link}<button class="icobtn" data-a="shop-up" data-i="${i}" ${hasPrev ? '' : 'disabled'} aria-label="Subir">${ico('up')}</button><button class="icobtn" data-a="shop-down" data-i="${i}" ${hasNext ? '' : 'disabled'} aria-label="Bajar">${ico('down')}</button></div>`;
}
function viewCompras() {
  const shop = S.getConfig().shopping, items = shop.items, tot = L.shopTotals(shop);
  const pend = items.map((it, i) => ({ it, i })).filter(({ it }) => !it.bought);
  const done = items.filter((it) => it.bought).sort((a, b) => (b.boughtAt || 0) - (a.boughtAt || 0));
  const diffLbl = tot.diff >= 0 ? 'Te sobra' : 'Te pasas por';
  const cnt = L.shopCounts(items, S.todayKey());
  const stats = `<div class="stats"><div class="stat"><b>${L.money(tot.pending)}</b><span>Te faltan (pendiente)</span></div>${cnt.inRange || cnt.over ? `<div class="stat"><b class="${cnt.over ? 'bad-t' : 'warn-t'}">${cnt.inRange + cnt.over}</b><span>${cnt.over ? `para comprar ya (${cnt.over} se pasó)` : 'para comprar ya'}</span></div>` : ''}${tot.budget ? `<div class="stat"><b class="${tot.diff < 0 ? 'bad-t' : 'ok-t'}">${L.money(Math.abs(tot.diff))}</b><span>${diffLbl}</span></div>` : ''}</div>`;
  const budget = `<div class="card"><label class="fld"><span>Presupuesto (S/)</span><input class="inp" type="text" inputmode="decimal" autocomplete="off" data-c="shopbudget" value="${tot.budget ? esc(String(tot.budget)) : ''}" placeholder="0.00"></label>${stats}</div>`;
  const rows = pend.length ? pend.map(({ it, i }) => shopRow(it, i, items)).join('') : '<div class="card muted">Nada pendiente por comprar.</div>';
  const dn = done.length ? `<section class="sec"><button class="sec-h gtoggle" data-a="shop-done-toggle" aria-expanded="${ui.shopDone}">Comprados (${done.length})<span class="sp"></span>${ico(ui.shopDone ? 'up' : 'down', 'width="18" height="18"')}</button>${ui.shopDone ? `<div class="stack">${done.map((it) => `<div class="li arch"><button class="tchk" data-a="shop-buy" data-id="${esc(it.id)}" aria-label="Marcar pendiente">${chk(true)}</button><button class="nm" data-a="edit-shop" data-id="${esc(it.id)}"><b>${esc(it.name)}</b><small>${it.price ? esc(L.money(it.price)) : 'sin precio'}</small></button>${it.recurring ? `<button class="btn" data-a="shop-back" data-id="${esc(it.id)}">Volver a la lista</button>` : ''}</div>`).join('')}</div>` : ''}</section>` : '';
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Listas</div><h1 class="hdr-title">Compras</h1></div></header>${listSelector()}
  <section class="sec" style="margin-top:12px">${budget}</section>
  <div class="btns" style="margin-top:0"><button class="btn pri" data-a="add-shop">${ico('plus')}Nuevo producto</button></div>
  <section class="sec" style="margin-top:12px"><div class="sec-h">Por comprar<span class="sp"></span><span class="sub">en orden de prioridad</span></div><div class="stack">${rows}</div></section>${dn}`;
}
function shopSheet(id) {
  const it = id ? S.getConfig().shopping.items.find((x) => x.id === id) : { name: '', price: 0, link: '', note: '', from: '', to: '', cat: 'otro', recurring: false };
  if (!it) return;
  openSheet(`<h2>${id ? 'Editar producto' : 'Nuevo producto'}</h2><form id="shopForm" data-id="${esc(id || '')}">
    <label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="80" value="${esc(it.name)}"></label>
    <div class="time-grid"><label class="fld"><span>Precio (S/)</span><input class="inp" name="price" type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${it.price ? esc(String(it.price)) : ''}"></label><label class="fld"><span>Categoría</span><select class="inp" name="cat">${L.SHOP_CATS.map(([v, t]) => `<option value="${v}" ${it.cat === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
    <label class="fld"><span>Link (opcional)</span><input class="inp" name="link" type="url" inputmode="url" placeholder="https://" value="${esc(it.link || '')}"></label>
    <label class="fld"><span>Nota (opcional)</span><input class="inp" name="note" maxlength="120" placeholder="en IG, carrito de app X…" value="${esc(it.note || '')}"></label>
    <div class="time-grid"><label class="fld"><span>Comprar desde</span><input class="inp" name="from" type="date" value="${esc(L.cleanKey(it.from))}"></label><label class="fld"><span>Comprar hasta</span><input class="inp" name="to" type="date" value="${esc(L.cleanKey(it.to))}"></label></div>
    <p class="tiny">Con fecha o rango, el producto se marca ⚠ cuando toca comprarlo y en rojo si se pasa.</p>
    <button class="btn ghost block" type="button" data-a="shop-gcal">${ico('bell')}Recordatorio en Google Calendar</button>
    <label class="chkline"><input type="checkbox" name="recurring" ${it.recurring ? 'checked' : ''}>Se compra seguido (recurrente)</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button>${id ? `<button class="btn danger" type="button" data-a="del-shop" data-id="${esc(id)}">Borrar</button>` : ''}</div></form>`);
}
function movePending(arr, i, dir) { let j = i + dir; while (j >= 0 && j < arr.length && arr[j].bought) j += dir; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; }

// ---------- vista HÁBITOS ----------
function viewHabitos() {
  if (ui.habSub === 'all') return viewTodo();
  if (ui.habSub === 'tasks') return viewTareas();
  if (ui.habSub === 'shop') return viewCompras();
  if (ui.habSub === 'meals') return viewComidas();
  const cfg = S.getConfig();
  const li = (h, i) => `<div class="li ${h.archived ? 'arch' : ''}"><button class="nm" data-a="edit-habit" data-id="${esc(h.id)}"><b>${esc(h.name)}</b><small>${BLOCKS.find((b) => b.id === h.block)?.name || ''} · ${esc(S.freqText(h))}${h.timesPerDay > 1 ? ' · ' + h.timesPerDay + ' veces' : ''}${h.optional ? ' · opcional' : ''}${h.archived ? ' · archivado' : ''}</small></button><button class="icobtn" data-a="hab-up" data-i="${i}" aria-label="Subir" ${i === 0 ? 'disabled' : ''}>${ico('up')}</button><button class="icobtn" data-a="hab-down" data-i="${i}" aria-label="Bajar" ${i === cfg.habits.length - 1 ? 'disabled' : ''}>${ico('down')}</button></div>`;
  const hs = BLOCKS.map((b) => {
    const items = cfg.habits.map((h, i) => ({ h, i })).filter(({ h }) => h.block === b.id);
    if (!items.length) return '';
    return `<section class="sec"><div class="sec-h"><span class="dot" style="--c:${b.color}"></span>${b.name}</div>${items.map(({ h, i }) => li(h, i)).join('')}</section>`;
  }).join('');
  const sli = !cfg.supplements.length ? '<div class="card muted small">Aún no tomas suplementos.</div>' : cfg.supplements.map((su) => `<div class="li ${su.archived ? 'arch' : ''}"><button class="nm" data-a="edit-supp" data-id="${esc(su.id)}"><b>${esc(su.name)}</b><small>${esc([su.dose, SP.WHEN[su.when]].filter(Boolean).join(' · '))}${su.have ? '' : ' · por comprar'}${su.archived ? ' · archivado' : ''}</small></button></div>`).join('');
  const supps = `<section class="sec"><div class="sec-h"><span class="dot" style="--c:var(--tarde)"></span>Suplementos</div>${sli}<div class="btns"><button class="btn pri" data-a="supp-add">${ico('plus')}Agregar suplemento</button><button class="btn" data-a="caf-cfg">${ico('coffee')}Cafeína</button></div></section>`;
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Listas</div><h1 class="hdr-title">Hábitos</h1></div></header>${listSelector()}
  <div class="btns"><button class="btn pri" data-a="add-habit">${ico('plus')}Nuevo hábito</button><button class="btn" data-a="all">${ico('list')}Ver todas mis cosas</button></div>
  ${hs}${supps}`;
}

// ---------- LISTAS: Comidas (tiempos, recetas, alimentos) ----------
function viewComidas() {
  const cfg = S.getConfig(), recName = (id) => (cfg.recipes.find((r) => r.id === id) || {}).name;
  const tl = cfg.meals.map((m, i) => { const names = (m.recipes || []).map(recName).filter(Boolean); return `<div class="li"><button class="nm" data-a="edit-meal" data-id="${esc(m.id)}"><b>${esc(m.name)}</b><small>${esc(names.length ? names.join(' · ') : 'sin recetas')}${m.optional ? ' · opcional' : ''}</small></button><button class="icobtn" data-a="meal-up" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Subir">${ico('up')}</button><button class="icobtn" data-a="meal-down" data-i="${i}" ${i === cfg.meals.length - 1 ? 'disabled' : ''} aria-label="Bajar">${ico('down')}</button></div>`; }).join('');
  const rl = cfg.recipes.map((r) => { const t = F.recipeTotals(cfg, r); return `<div class="li"><button class="nm" data-a="edit-recipe" data-id="${esc(r.id)}"><b>${esc(r.name)}</b><small>${esc(macroLine(t))}</small></button></div>`; }).join('');
  const fl = cfg.foods.map((f) => `<div class="li"><button class="nm" data-a="edit-food" data-id="${esc(f.id)}"><b>${esc(f.name)}${f.brand ? ' (' + esc(f.brand) + ')' : ''}${f.approx ? '<span class="tag est">aprox.</span>' : ''}</b><small>${esc(qtyTxt(f, f.base))} · ${fmtN(f.kcal)} kcal · C${esc(String(f.c))} P${esc(String(f.p))} G${esc(String(f.g))} · Na ${fmtN(f.na)} mg</small></button></div>`).join('');
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Listas</div><h1 class="hdr-title">Comidas</h1></div></header>${listSelector()}
  <section class="sec">${fold('lc-tiempos', '<span class="dot" style="--c:var(--ok)"></span>Tiempos de comida', `${tl}<div class="btns"><button class="btn" data-a="add-meal">${ico('plus')}Nuevo tiempo</button></div>`, String(cfg.meals.length))}</section>
  <section class="sec">${fold('lc-recetas', '<span class="dot" style="--c:var(--manana)"></span>Recetas', `${rl}<div class="btns"><button class="btn pri" data-a="add-recipe">${ico('plus')}Nueva receta</button></div>`, String(cfg.recipes.length))}</section>
  <section class="sec">${fold('lc-alimentos', '<span class="dot" style="--c:var(--tarde)"></span>Alimentos', `${fl}<div class="btns"><button class="btn pri" data-a="add-food">${ico('plus')}Nuevo alimento</button></div>`, String(cfg.foods.length))}</section>`;
}

function viewTodo() {
  const cfg = S.getConfig();
  const grp = (title, color, items) => items.length ? `<div class="all-g"><h3><span class="dot" style="width:8px;height:8px;border-radius:50%;background:${color}"></span>${title}</h3><ul>${items.join('')}</ul></div>` : '';
  const hli = (h) => `<li><div>${esc(h.name)}${h.optional ? '<span class="tag">opc.</span>' : ''}</div><span>${esc(S.freqText(h))}${h.timesPerDay > 1 ? ' · ' + h.timesPerDay + 'x' : ''}</span></li>`;
  const act = cfg.habits.filter((h) => !h.archived);
  const weekly = act.filter((h) => ['perWeek', 'everyN'].includes((h.freq || {}).type));
  const rest = act.filter((h) => !weekly.includes(h));
  const parts = BLOCKS.map((b) => grp(b.name, b.color, rest.filter((h) => h.block === b.id).map(hli)));
  parts.push(grp('Cada cierto tiempo', 'var(--accent)', weekly.map(hli)));
  parts.push(grp('Comidas', 'var(--ok)', cfg.meals.map((m) => { const kc = F.mealTotals(cfg, m, {}).total.kcal; return `<li><div>${esc(m.name)}${m.optional ? '<span class="tag">opc.</span>' : ''}</div><span>${kc ? fmtN(kc) + ' kcal' : 'sin kcal'}</span></li>`; })));
  parts.push(grp('Archivados', 'var(--text-3)', cfg.habits.filter((h) => h.archived).map(hli)));
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Todo en un lugar</div><h1 class="hdr-title">Todas mis cosas</h1></div></header><button class="btn" data-a="all-back">${ico('left')}Volver</button>${parts.join('')}`;
}

// ---------- vista AJUSTES ----------
function themeHtml(cfg) {
  const cur = TH.themeById(cfg.ui && cfg.ui.theme).id;
  const sw = TH.THEMES.map((t) => { const v = TH.vars(t.id); return `<button class="swatch ${t.id === cur ? 'on' : ''}" type="button" data-a="theme-set" data-id="${t.id}" aria-pressed="${t.id === cur}" style="--sw:${t.accent};--sw2:${t.accent2};--swi:${v['--accent-ink']}"><i>${t.id === cur ? ico('check', 'stroke-width="3"') : ''}</i><span>${esc(t.name)}</span></button>`; }).join('');
  return `<div class="card"><div class="swatches">${sw}</div><p class="tiny" style="margin-top:10px">Cambia el color de la cabecera y de los botones. El fondo sigue oscuro. El texto sobre el color se elige solo (negro o blanco) para que se lea bien.</p></div>`;
}
function viewAjustes() {
  const cfg = S.getConfig(), info = sync.getSyncInfo();
  const stTxt = !info.configured ? 'Modo solo local (sin sincronizar).' : info.status === 'busy' ? 'Sincronizando…' : info.lastError ? `Error: ${info.lastError}` : info.lastOk ? `Última sincronización: ${new Date(info.lastOk).toLocaleString('es-PE')}` : 'Conectado, aún sin sincronizar.';
  const stCls = !info.configured ? '' : info.status === 'busy' ? 'busy' : info.lastError ? 'err' : info.lastOk ? 'ok' : '';
  const num = (label, id, val, step = 1) => `<label class="fld"><span>${label}</span><input class="inp" type="number" inputmode="numeric" min="0" step="${step}" data-c="cfg" data-f="${id}" value="${esc(val)}"></label>`;
  const tm = (label, id, val) => dfield(label, 'time', 'cfg|' + id, val);
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Configuración</div><h1 class="hdr-title">Ajustes</h1></div></header>
  <section class="sec">${fold('aj-sync', `${ico('cloud', 'width="16" height="16"')}Sincronizar con Google Sheets`, `<div class="card"><form id="syncForm"><input type="text" name="username" value="rutina-app" autocomplete="username" hidden><label class="fld"><span>Clave</span><div class="pw-wrap"><input class="inp" name="key" type="password" autocomplete="current-password" placeholder="Pega tu clave aquí" value="${esc(info.key)}"><button class="pw-eye" type="button" data-a="pw-toggle" aria-label="Mostrar clave">${ico('eye', 'width="20" height="20"')}</button></div></label><details style="margin-top:10px"><summary class="tiny">Avanzado: URL del Apps Script</summary><label class="fld" style="margin-top:8px"><span>URL (termina en /exec)</span><input class="inp" name="url" type="url" inputmode="url" value="${esc(info.url)}"></label></details><div class="btns"><button class="btn pri" type="submit">Guardar</button><button class="btn" type="button" data-a="sync-test">Probar conexión</button><button class="btn" type="button" data-a="sync-now">Sincronizar ahora</button></div></form><div class="status ${stCls}"><i></i><span>${esc(stTxt)}</span></div>${info.configured && info.pending ? `<p class="tiny" style="margin-top:6px">${info.pending} cambio(s) pendiente(s) de enviar.</p>` : ''}</div><p class="tiny" style="margin:8px 2px 0">La clave se guarda en este dispositivo. Si Chrome te ofrece guardarla, acepta: así en tus otros dispositivos se rellena sola.</p>`)}</section>
  <section class="sec">${fold('aj-tema', 'Color de la app', themeHtml(cfg), (TH.themeById(cfg.ui && cfg.ui.theme)).name)}</section>
  <section class="sec">${fold('aj-metas', `Metas`, `<div class="card"><div class="time-grid">${num('Agua al día (ml)', 'waterGoalMl', cfg.waterGoalMl, 50)}${num('Máx. ml por hora', 'waterMaxPerHourMl', cfg.waterMaxPerHourMl, 50)}${num('Meta de kcal', 'goals.kcal', cfg.goals.kcal, 50)}${num('Carbohidratos (g)', 'goals.c', cfg.goals.c, 5)}${num('Proteínas (g)', 'goals.p', cfg.goals.p, 5)}${num('Grasas (g)', 'goals.g', cfg.goals.g, 5)}${num('Sodio máx. (mg)', 'goals.na', cfg.goals.na, 50)}${num('Melatonina: noches seguidas', 'melatonin.maxConsecutive', cfg.melatonin.maxConsecutive)}${num('Pasos al día', 'goals.steps', cfg.goals.steps, 500)}</div><label class="chkline" style="margin-top:10px"><input type="checkbox" data-c="showmel" ${cfg.showMelatonin !== false ? 'checked' : ''}>Mostrar melatonina en la tarjeta de Sueño</label></div>`)}</section>
  <section class="sec">${fold('aj-sueno', `Horario de sueño`, `<div class="card"><div class="time-grid">${tm('Despertar desde', 'sleep.wakeFrom', cfg.sleep.wakeFrom)}${tm('Despertar hasta', 'sleep.wakeTo', cfg.sleep.wakeTo)}${tm('Dormir desde', 'sleep.bedFrom', cfg.sleep.bedFrom)}${tm('Dormir hasta', 'sleep.bedTo', cfg.sleep.bedTo)}</div></div>`)}</section>
  ${gymSettings(cfg)}
  <section class="sec">${fold('aj-copia', `Copia de seguridad`, `<div class="card"><div class="btns" style="margin-top:0"><button class="btn" data-a="export">Exportar JSON</button><button class="btn" data-a="import">Importar JSON</button></div><input type="file" id="impFile" accept="application/json,.json" class="hide"><p class="tiny" style="margin-top:8px">Importar reemplaza los datos de este dispositivo.</p></div>`)}</section>
  <p class="foot">Rutina diaria · tus datos viven en este dispositivo</p>`;
}

// ---------- hojas (editores) ----------
let sheetEl = null;
let sheetY = null;
function openSheet(html) {
  const keepY = sheetEl ? sheetY : window.scrollY;
  closeSheet(); sheetY = keepY;
  sheetEl = document.createElement('div'); sheetEl.className = 'scrim';
  sheetEl.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  sheetEl.addEventListener('click', (e) => { if (e.target === sheetEl) closeSheet(); });
  document.body.appendChild(sheetEl);
  const f = sheetEl.querySelector('input:not([type=checkbox]):not([type=radio])'); if (f && f.type !== 'time' && !matchMedia('(pointer: coarse)').matches) setTimeout(() => f.focus({ preventScroll: true }), 50);
}
function closeSheet() {
  if (sheetEl) {
    sheetEl.remove(); sheetEl = null;
    if (sheetY != null) { const y = sheetY; sheetY = null; if (window.scrollY !== y) window.scrollTo(0, y); }
  } ui.gymSheet = null; ui.orderSheet = null; ui.rform = null; ui.gexGrp = null; ui.gexBack = null; ui.went = null; }
// Reemplaza el contenido de la hoja abierta (conserva el scroll); si no hay, la abre.
function setSheet(html) {
  if (!sheetEl) { openSheet(html); return; }
  const sh = sheetEl.querySelector('.sheet'), st = sh.scrollTop;
  sh.innerHTML = html; sh.scrollTop = st;
}

function habitSheet(id) {
  const cfg = S.getConfig();
  const h = id ? cfg.habits.find((x) => x.id === id) : { id: '', name: '', block: 'manana', icon: 'star', optional: false, freq: { type: 'daily' }, timesPerDay: 1, archived: false, fasting: false };
  if (!h) return;
  const f = h.freq || { type: 'daily' };
  const days = f.days || [];
  const order = [1, 2, 3, 4, 5, 6, 0];
  openSheet(`<h2>${id ? 'Editar hábito' : 'Nuevo hábito'}</h2><form id="habForm" data-id="${esc(id || '')}">
    <label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="80" value="${esc(h.name)}"></label>
    <label class="fld"><span>Bloque</span><select class="inp" name="block">${BLOCKS.map((b) => `<option value="${b.id}" ${h.block === b.id ? 'selected' : ''}>${b.name}</option>`).join('')}</select></label>
    <div class="fld"><span>Ícono</span><div class="icons">${HABIT_ICONS.map((n) => `<label><input type="radio" name="icon" value="${n}" ${h.icon === n ? 'checked' : ''}><span>${ico(n)}</span></label>`).join('')}</div></div>
    <label class="fld"><span>Frecuencia</span><select class="inp" name="ftype" id="ftype">
      <option value="daily" ${f.type === 'daily' ? 'selected' : ''}>Todos los días</option>
      <option value="weekdays" ${f.type === 'weekdays' ? 'selected' : ''}>Días de la semana</option>
      <option value="perWeek" ${f.type === 'perWeek' ? 'selected' : ''}>N veces por semana</option>
      <option value="everyN" ${f.type === 'everyN' ? 'selected' : ''}>Cada N días (2 = interdiario)</option></select></label>
    <div class="fld ${f.type === 'weekdays' ? '' : 'hide'}" data-show="weekdays"><span>Qué días</span><div class="days">${order.map((d) => `<label><input type="checkbox" name="day" value="${d}" ${days.includes(d) ? 'checked' : ''}><span>${DAYS[d]}</span></label>`).join('')}</div></div>
    <label class="fld ${f.type === 'perWeek' || f.type === 'everyN' ? '' : 'hide'}" data-show="n"><span>N</span><input class="inp" name="n" type="number" inputmode="numeric" min="1" max="30" value="${esc(f.n || 1)}"></label>
    <label class="fld"><span>Veces al día</span><input class="inp" name="times" type="number" inputmode="numeric" min="1" max="20" value="${esc(h.timesPerDay || 1)}"></label>
    <label class="chkline"><input type="checkbox" name="fasting" ${h.fasting ? 'checked' : ''}>En ayunas (no se puede si ya comiste o tomaste algo con azúcar)</label>
    <label class="chkline"><input type="checkbox" name="optional" ${h.optional ? 'checked' : ''}>Es opcional</label>
    <label class="chkline"><input type="checkbox" name="archived" ${h.archived ? 'checked' : ''}>Archivado (oculto en Hoy)</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button>${id ? `<button class="btn" type="button" data-a="gcal-habit" data-id="${esc(id)}">${ico('bell')}Recordatorio</button>` : ''}${id ? '<button class="btn danger" type="button" data-a="del-habit" data-id="' + esc(id) + '">Borrar</button>' : ''}</div></form>`);
}

function mealSheet(id) {
  const cfg = S.getConfig();
  const m = id ? cfg.meals.find((x) => x.id === id) : { id: '', name: '', recipes: [], optional: false, addsToTotal: true, extras: [] };
  if (!m) return;
  const recs = cfg.recipes.length ? cfg.recipes.map((r) => `<label class="chkline"><input type="checkbox" name="rec" value="${esc(r.id)}" ${(m.recipes || []).includes(r.id) ? 'checked' : ''}>${esc(r.name)}</label>`).join('') : '<p class="tiny">Aún no hay recetas. Crea una en Recetas.</p>';
  openSheet(`<h2>${id ? 'Editar tiempo' : 'Nuevo tiempo de comida'}</h2><form id="mealForm" data-id="${esc(id || '')}">
    <label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="60" value="${esc(m.name)}"></label>
    <div class="fld"><span>Recetas que puedes elegir (la primera marcada es la de siempre)</span>${recs}</div>
    <div class="fld"><span>Extras que se ofrecen en este tiempo (chips en Hoy)</span>${cfg.foods.length ? cfg.foods.map((f) => `<label class="chkline"><input type="checkbox" name="ext" value="${esc(f.id)}" ${(m.extras || []).includes(f.id) ? 'checked' : ''}>${esc(f.name)}</label>`).join('') : '<p class="tiny">Aún no hay alimentos.</p>'}</div>
    <label class="chkline"><input type="checkbox" name="optional" ${m.optional ? 'checked' : ''}>Es opcional (suma al total si la comes)</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button>${id ? `<button class="btn" type="button" data-a="gcal-meal" data-id="${esc(id)}">${ico('bell')}Recordatorio</button>` : ''}${id ? '<button class="btn danger" type="button" data-a="del-meal" data-id="' + esc(id) + '">Borrar</button>' : ''}</div></form>`);
}

const foodOpts = (foods, sel) => foods.map((f) => `<option value="${esc(f.id)}" ${f.id === sel ? 'selected' : ''}>${esc(f.name)}${f.brand ? ' (' + esc(f.brand) + ')' : ''}</option>`).join('');
function recipeSheetHtml() {
  const cfg = S.getConfig(), r = ui.rform, fm = new Map(cfg.foods.map((f) => [f.id, f]));
  const rows = r.items.map((x, i) => { const f = fm.get(x.food); return `<div class="irow"><select class="inp" data-c="rf-food" data-i="${i}" aria-label="Alimento">${foodOpts(cfg.foods, x.food)}</select><input class="inp" type="number" inputmode="decimal" min="0" step="any" data-c="rf-qty" data-i="${i}" value="${esc(x.qty)}" aria-label="Cantidad"><span class="unit">${esc(f ? F.unitLabel(f.unit) : '')}</span><button class="icobtn" type="button" data-a="rf-del" data-i="${i}" aria-label="Quitar ingrediente">${ico('x')}</button></div>`; }).join('');
  return `<h2>${r.id ? 'Editar receta' : 'Nueva receta'}</h2><form id="recipeForm">
    <label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="80" data-c="rf-name" value="${esc(r.name)}"></label>
    <div class="fld"><span>Ingredientes</span>${rows || '<p class="tiny">Añade al menos un ingrediente.</p>'}</div>
    <button class="btn" type="button" data-a="rf-add" ${cfg.foods.length ? '' : 'disabled'}>${ico('plus')}Ingrediente</button>
    <div class="alert info" id="rfTotal">${ico('info')}<div>${esc(recipeFormTotal())}</div></div>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button>${r.id ? `<button class="btn danger" type="button" data-a="del-recipe" data-id="${esc(r.id)}">Borrar</button>` : ''}</div></form>`;
}
function recipeFormTotal() { const cfg = S.getConfig(); return 'Total: ' + macroLine(F.itemsTotals(cfg, ui.rform.items).total); }
function recipeSheet(id, assign) {
  const cfg = S.getConfig(), r = id ? cfg.recipes.find((x) => x.id === id) : null;
  if (id && !r) return;
  const first = cfg.foods[0];
  const rform = r ? { id: r.id, name: r.name, items: r.items.map((x) => ({ ...x })) } : { id: '', name: '', items: first ? [{ food: first.id, qty: first.base }] : [], assign: assign || null };
  openSheet(''); ui.rform = rform; setSheet(recipeSheetHtml());
}
function foodSheet(id) {
  const f = id ? S.getConfig().foods.find((x) => x.id === id) : { id: '', name: '', brand: '', unit: 'g', base: 100, kcal: 0, c: 0, p: 0, g: 0, na: 0, approx: false };
  if (!f) return;
  const num = (l, n, v) => `<label class="fld"><span>${l}</span><input class="inp" name="${n}" type="number" inputmode="decimal" min="0" step="any" value="${esc(v || 0)}"></label>`;
  openSheet(`<h2>${id ? 'Editar alimento' : 'Nuevo alimento'}</h2><form id="foodForm" data-id="${esc(id || '')}">
    <label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="80" value="${esc(f.name)}"></label>
    <label class="fld"><span>Marca (opcional)</span><input class="inp" name="brand" maxlength="60" value="${esc(f.brand || '')}"></label>
    <div class="time-grid"><label class="fld"><span>Porción: cantidad</span><input class="inp" name="base" type="number" inputmode="decimal" min="0.1" step="any" required value="${esc(f.base || 100)}"></label><label class="fld"><span>Unidad</span><select class="inp" name="unit">${F.UNITS.map((u) => `<option value="${u}" ${f.unit === u ? 'selected' : ''}>${u}</option>`).join('')}</select></label></div>
    <p class="tiny">Copia los datos de la tabla nutricional (por porción).</p>
    <div class="time-grid">${num('Calorías (kcal)', 'kcal', f.kcal)}${num('Carbohidratos (g)', 'c', f.c)}${num('Proteínas (g)', 'p', f.p)}${num('Grasas (g)', 'g', f.g)}${num('Sodio (mg)', 'na', f.na)}</div>
    <label class="chkline"><input type="checkbox" name="approx" ${f.approx ? 'checked' : ''}>Valor aproximado · revisa la tabla nutricional</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button>${id ? '<button class="btn danger" type="button" data-a="del-food" data-id="' + esc(id) + '">Borrar</button>' : ''}</div></form>`);
}
function extraSheet(mealId) {
  const cfg = S.getConfig(), f0 = cfg.foods[0];
  if (!f0) { toast('Primero crea un alimento en Listas → Comidas.'); return; }
  openSheet(`<h2>Añadir extra</h2><form id="extraForm" data-meal="${esc(mealId)}">
    <label class="fld"><span>Alimento</span><select class="inp" name="food" id="xfFood">${foodOpts(cfg.foods, f0.id)}</select></label>
    <div class="time-grid"><label class="fld"><span>Cantidad</span><input class="inp" name="qty" id="xfQty" type="number" inputmode="decimal" min="0" step="any" required value="${esc(f0.base)}"></label><div class="fld"><span>Unidad</span><div class="unit-b" id="xfUnit">${esc(F.unitLabel(f0.unit))}</div></div></div>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Añadir</button><button class="btn" type="button" data-a="close">Cancelar</button></div></form>`);
}

// Hoja de toma real (añadir con hora / editar). ui.went = { idx (null si es nueva), ml, time, err }
function waterEntryHtml() {
  const f = ui.went, k = ui.date, cfg = S.getConfig(), sch = cfg.waterSchedule || {}, mx = cfg.waterMaxPerHourMl || 500;
  const edit = f.idx != null, v = Number(f.ml);
  const chips = [250, 500, 750].map((n) => `<button type="button" class="chip ${v === n ? 'on' : ''}" data-a="went-ml" data-v="${n}">${n} ml</button>`).join('');
  let note = '';
  if (edit && v > 0) { const nt = W.doseNote(v, W.plannedFor(W.toMin(f.time) == null ? 0 : W.toMin(f.time), { mode: sch.mode, times: sch.times, mls: sch.mls, dose: Number(sch.doseMl) || 500, mx })); if (nt) note = `<p class="tiny">${fmtN(v)} ml · ${nt}</p>`; }
  return `<h2>${edit ? 'Editar toma' : 'Registrar toma'}</h2><form id="waterForm"><div class="chips" style="margin-top:0">${chips}</div><label class="fld"><span>Mililitros</span><input class="inp" name="ml" type="number" inputmode="numeric" min="1" max="3000" step="1" required placeholder="330" value="${f.ml ? esc(f.ml) : ''}"></label>${note}<label class="fld"><span>Hora ${k === S.todayKey() ? '(hasta ahora)' : '(de ese día)'}</span><input class="inp" name="time" type="time" required value="${esc(f.time)}"></label>${f.err ? `<div style="margin-top:8px">${alertBox(esc(f.err), 'bad')}</div>` : ''}<p class="tiny">Más de ${fmtN(mx)} ml en 1 hora solo te avisa, no te bloquea.</p><div class="btns"><button class="btn pri" type="submit" style="flex:1">${edit ? 'Guardar' : 'Añadir'}</button>${edit ? `<button class="btn" type="button" data-a="water-del" style="color:var(--bad)">${ico('trash')}Borrar</button>` : ''}<button class="btn" type="button" data-a="close">Cancelar</button></div></form>`;
}
function waterSheet(idx = null) {
  const k = ui.date, isToday = k === S.todayKey();
  let ml = '', time = isToday ? S.fmtMin(S.nowMin()) : '12:00';
  if (idx != null) { const e = (S.getDay(k).water || [])[idx]; if (!e) return; ml = e.ml; time = W.fmt(W.minOfIso(e.t)); }
  const st = { idx, ml, time, err: '' };
  ui.went = st; const html = waterEntryHtml(); openSheet(html); ui.went = st;
}
function waterEntrySave(f) {
  const k = ui.date, ml = Math.round(Number(f.ml.value)), time = f.time.value;
  const err = W.checkEntryMl(ml) || W.checkEntryTime(k, time, S.todayKey(), S.nowMin());
  if (err) { ui.went = { ...(ui.went || { idx: null }), ml, time, err }; setSheet(waterEntryHtml()); return; }
  const idx = ui.went ? ui.went.idx : null;
  if (idx == null) { addWater(ml, false, time); }
  else S.updateDay(k, (d) => { const e = (d.water || [])[idx]; if (!e) return; e.ml = ml; if (W.fmt(W.minOfIso(e.t)) !== time) e.t = W.isoAt(k, time); });
  ui.went = null; closeSheet();
}

// ---------- Google Calendar ----------
const BLOCK_TIME = { manana: '09:00', tarde: '15:00', noche: '22:00' };
function gcalSheet(p) {
  ui.gcal = p;
  const rep = p.rrule ? '<p class="tiny">Se repite según su frecuencia.</p>' : '';
  openSheet(`<h2>Recordatorio en Google Calendar</h2><p class="muted small" style="margin:-8px 0 4px">${esc(p.title)}</p><form id="gcalForm"><label class="fld"><span>Hora</span><input class="inp" name="time" type="time" value="${esc(p.time || '')}"></label><p class="tiny">Sin hora, se crea un evento de todo el día.</p>${rep}<div class="btns"><button class="btn pri" type="submit" style="flex:1">${ico('bell')}Abrir Google Calendar</button><button class="btn" type="button" data-a="close">Cancelar</button></div></form>`);
}
function gcalHabit(id) {
  const h = S.getConfig().habits.find((x) => x.id === id); if (!h) return;
  const f = h.freq || { type: 'daily' }, today = S.todayKey();
  gcalSheet({ title: h.name, details: 'Rutina diaria', date: f.type === 'weekdays' ? L.firstMatchingDay(today, f.days) : today, time: BLOCK_TIME[h.block] || '09:00', rrule: L.rruleFor(f) });
}
function gcalMeal(id) {
  const m = S.getConfig().meals.find((x) => x.id === id); if (!m) return;
  gcalSheet({ title: m.name, details: 'Rutina diaria', date: S.todayKey(), time: '13:00', rrule: L.rruleFor({ type: 'daily' }) });
}
function gcalTask(id) {
  const t = S.getConfig().tasks.find((x) => x.id === id); if (!t) return;
  const today = S.todayKey(), due = L.taskEffDue(t);
  gcalSheet({ title: t.title, details: 'Rutina diaria', date: due && due > today ? due : today, time: '', rrule: '' });
}

// ---------- acciones ----------
function addWater(ml, quiet, hm) {
  const k = ui.date, isToday = k === S.todayKey();
  let warn = '';
  const t = hm ? W.isoAt(k, hm) : isToday ? new Date().toISOString() : new Date(S.parseKey(k).setHours(12, 0, 0, 0)).toISOString();
  S.updateDay(k, (d) => { d.water = d.water || []; d.water.push({ t, ml }); });
  if (isToday) {
    const mx = S.getConfig().waterMaxPerHourMl || 500;
    if (S.waterLastHour(k) > mx) { const ok = S.waterNextOk(k, mx); warn = `Ojo: pasaste ${mx} ml en 1 hora.${ok ? ' Vuelve a tomar desde las ' + S.fmtMin(ok.getHours() * 60 + ok.getMinutes()) + '.' : ''}`; if (!quiet) toast(warn); }
  }
  return warn;
}
function moveInGroup(arr, i, dir) { const grp = arr[i].group; let j = i + dir; while (j >= 0 && j < arr.length && arr[j].group !== grp) j += dir; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; }
function gymPickSub(subId) {
  const exId = ui.gymSheet; if (!exId) return;
  S.updateDay(ui.date, (d) => { const g = gx(d); if (subId) g.subs[exId] = subId; else delete g.subs[exId]; });
  gymPrep(exId); setSheet(gymExHtml(exId));
}
function move(arr, i, dir) { const j = i + dir; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; }

function onClick(e) {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  const a = el.dataset.a, id = el.dataset.id, k = ui.date;
  switch (a) {
    case 'hab': ui.pop = id; S.updateDay(k, (d) => { d.habits = d.habits || {}; d.habits[id] = d.habits[id] ? 0 : 1; }); break;
    case 'hab-inc': { const h = S.getConfig().habits.find((x) => x.id === id); const max = Math.max(1, h.timesPerDay || 1); S.updateDay(k, (d) => { d.habits = d.habits || {}; d.habits[id] = Math.min(max, (d.habits[id] || 0) + 1); }); break; }
    case 'hab-dec': S.updateDay(k, (d) => { d.habits = d.habits || {}; d.habits[id] = Math.max(0, (d.habits[id] || 0) - 1); }); break;
    case 'meal-prep': case 'meal-eat': {
      const f = a === 'meal-prep' ? 'prepared' : 'eaten';
      S.updateDay(k, (d) => { const m = mealMut(d, id); m[f] = !m[f]; }); break;
    }
    case 'meal-rec': S.updateDay(k, (d) => { mealMut(d, id).recipe = el.dataset.r; }); break;
    case 'ing-toggle': ui.ing[id] = !ui.ing[id]; render(); break;
    case 'extra-quick': S.updateDay(k, (d) => { const m = mealMut(d, id), q = Number(el.dataset.q) || 1, e = m.extras.find((x) => x.food === el.dataset.f); if (e) e.qty = (Number(e.qty) || 0) + q; else m.extras.push({ food: el.dataset.f, qty: q }); }); break;
    case 'extra-del': S.updateDay(k, (d) => { mealMut(d, id).extras.splice(Number(el.dataset.i), 1); }); break;
    case 'extra-other': extraSheet(id); break;
    case 'add-recipe': recipeSheet(null); break;
    case 'edit-recipe': recipeSheet(id); break;
    case 'rf-add': { const fo = S.getConfig().foods[0]; if (ui.rform && fo) { ui.rform.items.push({ food: fo.id, qty: fo.base }); setSheet(recipeSheetHtml()); } break; }
    case 'rf-del': if (ui.rform) { ui.rform.items.splice(Number(el.dataset.i), 1); setSheet(recipeSheetHtml()); } break;
    case 'del-recipe': if (confirm('¿Borrar esta receta? También se quita de los tiempos de comida que la usan.')) { S.updateConfig((c) => { c.recipes = c.recipes.filter((r) => r.id !== id); for (const m of c.meals) m.recipes = (m.recipes || []).filter((r) => r !== id); }); closeSheet(); } break;
    case 'add-food': foodSheet(null); break;
    case 'edit-food': foodSheet(id); break;
    case 'del-food': {
      const used = F.recipesUsingFood(S.getConfig(), id);
      if (used.length) { toast('No se puede borrar: lo usan ' + used.map((r) => r.name).join(', ') + '.'); break; }
      if (confirm('¿Borrar este alimento?')) { S.updateConfig((c) => { c.foods = c.foods.filter((f) => f.id !== id); }); closeSheet(); }
      break;
    }
    case 'fold': S.updateConfig((c) => { F.toggleFolded(c, id); }); break;
    case 'sl-edit': sleepEditSheet(el.dataset.k, el.dataset.only); break;
    case 'sl-lay': {
      const nk = SLP.layDayKey(S.todayKey(), S.nowMin(), S.addDays), at = S.fmtMin(S.nowMin());
      S.updateDay(nk, (d) => { d.sleep = d.sleep || {}; d.sleep.lay = at; });
      break;
    }
    case 'sl-undo': S.updateDay(el.dataset.k, (d) => { if (d.sleep) { delete d.sleep.lay; if (!Object.keys(d.sleep).length) d.sleep = null; } }); break;
    case 'sl-adj': { const dk = el.dataset.dk, cur = S.toMin(ui.drafts[dk] != null ? ui.drafts[dk] : ''); if (cur != null) { ui.drafts[dk] = S.fmtMin(cur + Number(el.dataset.d)); render(); } break; }
    case 'mel-show': S.updateConfig((c) => { c.showMelatonin = true; }); break;
    case 'mel-hide': S.updateConfig((c) => { c.showMelatonin = false; }); toast('Melatonina oculta. Puedes volver a mostrarla en Ajustes.'); break;
    case 'meal-newrec': recipeSheet(null, id); break;
    case 'extra-step': {
      const i = Number(el.dataset.i), dir = Number(el.dataset.d), cfg0 = S.getConfig();
      const e0 = S.mealState(k, id).extras[i], f0 = e0 && cfg0.foods.find((x) => x.id === e0.food); if (!e0 || !f0) break;
      const nq = Math.round(((Number(e0.qty) || 0) + dir * F.extraStep(f0)) * 100) / 100;
      if (nq > 0) S.updateConfig((c) => { const ff = c.foods.find((x) => x.id === f0.id); if (ff) ff.usualQty = nq; }); // la app aprende cuánto usas
      S.updateDay(k, (d) => { const ex = mealMut(d, id).extras; if (nq <= 0) ex.splice(i, 1); else if (ex[i]) ex[i].qty = nq; });
      break;
    }
    case 'supp-add': openSheet(suppAddHtml()); break;
    case 'supp-cat-add': { const c0 = SP.CATALOG.find((x) => x.id === id); if (c0) { S.updateConfig((c) => { if (!c.supplements.some((x) => x.id === c0.id)) c.supplements.push(SP.supplementFromCatalog(c0)); }); setSheet(suppAddHtml()); toast(c0.name + ' agregado.'); } break; }
    case 'voice-mic': voiceMic(el); break;
    case 'steps-edit': stepsSheet(); break;
    case 'hab-remove': habRemoveSheet(id); break;
    case 'hab-hide-today': S.updateDay(k, (d) => { d.hidden = d.hidden || {}; d.hidden[id] = true; }); ui.swOpen = null; closeSheet(); break;
    case 'hab-del-forever': if (confirm('¿Borrar este hábito para siempre? Su historial deja de mostrarse.')) { S.updateConfig((c) => { c.habits = c.habits.filter((h) => h.id !== id); }); ui.swOpen = null; closeSheet(); } break;
    case 'hab-unhide': S.updateDay(k, (d) => { const hid = d.hidden || {}; for (const h of S.getConfig().habits) if (h.block === el.dataset.b) delete hid[h.id]; d.hidden = hid; }); break;
    case 'water': addWater(Number(el.dataset.v)); break;
    case 'water-custom': waterSheet(); break;
    case 'water-edit': waterSheet(Number(el.dataset.i)); break;
    case 'went-ml': { const f = $('#waterForm'); if (f) { f.ml.value = el.dataset.v; f.querySelectorAll('[data-a="went-ml"]').forEach((c) => c.classList.toggle('on', c === el)); } break; }
    case 'water-del': { const i = ui.went && ui.went.idx; if (i != null) { S.updateDay(k, (d) => { if (d.water && d.water[i]) d.water.splice(i, 1); }); ui.went = null; closeSheet(); toast('Toma borrada.'); } break; }
    case 'water-all': ui.waterAll = !ui.waterAll; render(); break;
    case 'water-sched': schedSheet(); break;
    case 'wt-add': { waterFormSync(); const inp = $('#wtNew'), r = W.addTime(ui.wform.times, inp ? inp.value : '', W.minGap(ui.wform.dose, S.getConfig().waterMaxPerHourMl || 500)); ui.wform.times = r.times; ui.wform.err = r.error; setSheet(waterPlanHtml()); break; }
    case 'wt-del': waterFormSync(); ui.wform.times = ui.wform.times.filter((x) => x !== el.dataset.t); delete ui.wform.mls[el.dataset.t]; ui.wform.err = ''; setSheet(waterPlanHtml()); break;
    case 'water-undo': S.updateDay(k, (d) => { if (d.water && d.water.length) d.water.pop(); }); break;
    case 'quality': S.updateDay(k, (d) => { d.sleep = d.sleep || {}; const v = Number(el.dataset.v); d.sleep.quality = d.sleep.quality === v ? null : v; }); break;
    case 'mel': S.updateDay(k, (d) => { const v = el.dataset.v === '1'; d.melatonin = d.melatonin === v ? null : v; }); break;
    case 'skip': S.updateDay(k, (d) => { d.skipped = !d.skipped; }); break;
    case 'go-today': ui.date = S.todayKey(); ui.followToday = true; render(); break;
    case 'open-day': ui.date = el.dataset.k; ui.followToday = ui.date === S.todayKey(); ui.tab = 'hoy'; render(); window.scrollTo(0, 0); break;
    case 'week-prev': ui.weekAnchor = S.addDays(S.weekStart(ui.weekAnchor), -7); render(); break;
    case 'week-next': ui.weekAnchor = S.addDays(S.weekStart(ui.weekAnchor), 7); render(); break;
    case 'all': ui.habSub = 'all'; render(); window.scrollTo(0, 0); break;
    case 'all-back': ui.habSub = 'list'; render(); break;
    case 'add-habit': habitSheet(null); break;
    case 'edit-habit': habitSheet(id); break;
    case 'add-meal': mealSheet(null); break;
    case 'edit-meal': mealSheet(id); break;
    case 'gym-prev': case 'gym-next': ui.date = S.addDays(k, a === 'gym-prev' ? -1 : 1); ui.followToday = ui.date === S.todayKey(); render(); break;
    case 'gym-type': S.updateDay(k, (d) => { gx(d).type = el.dataset.v; }); break;
    case 'gym-skip': S.updateDay(k, (d) => { const g = gx(d); g.skipped = !g.skipped; }); delete ui.skipOpen[k]; break;
    case 'supp': S.updateDay(k, (d) => { d.supps = d.supps || {}; if (d.supps[id]) delete d.supps[id]; else d.supps[id] = true; }); break;
    case 'supp-have': S.updateConfig((c) => { const x = c.supplements.find((y) => y.id === id); if (x) x.have = true; }); break;
    case 'add-supp': suppSheet(null); break;
    case 'edit-supp': suppSheet(id); break;
    case 'del-supp': if (confirm('¿Borrar este suplemento?')) { S.updateConfig((c) => { c.supplements = c.supplements.filter((x) => x.id !== id); }); closeSheet(); } break;
    case 'caf-add': addCaffeine(k, { drink: id }); if (el.dataset.close) closeSheet(); break;
    case 'caf-other': cafOtherSheet(); break;
    case 'caf-del': S.updateDay(k, (d) => { if (Array.isArray(d.caffeine)) d.caffeine.splice(Number(el.dataset.i), 1); }); break;
    case 'caf-cfg': openSheet(cafSheetHtml()); break;
    case 'edit-drink': drinkSheet(id || null); break;
    case 'del-drink': if (confirm('¿Borrar esta bebida? Las tomas ya anotadas con ella quedan sin nombre.')) { S.updateConfig((c) => { c.caffeine.drinks = c.caffeine.drinks.filter((x) => x.id !== id); }); openSheet(cafSheetHtml()); } break;
    case 'gym-one': S.updateDay(k, (d) => { const g = gxType(d, k); g.alloc[el.dataset.key] = G.rotationFor(genv(), k, el.dataset.key, id).alloc; }); break;
    case 'gym-mil': S.updateDay(k, (d) => { const g = gxType(d, k); g.military = !G.militaryState(genv(), k, g).on; }); break;
    case 'gym-extra': S.updateDay(k, (d) => { const g = gxType(d, k), f = el.dataset.v; g.extras[f] = !G.effExtras(g, g.type)[f]; }); break;
    case 'gym-opt': ui.gymOpt = !(ui.gymOpt == null ? G.dayPlan(genv(), k).type === 'opt' : ui.gymOpt); render(); break;
    case 'gym-done': S.updateDay(k, (d) => { const g = gxFreeze(d, k); g.done = !g.done; }); break;
    case 'gym-ex': gymOpenEx(id); break;
    case 'gset-add': gymRows((rows, exx) => { const l = rows[rows.length - 1]; const lw = rows.filter((x) => !x.warm), lp = lw[lw.length - 1], nr = { w: l ? l.w : null, unit: l ? l.unit : 'kg', reps: null, warm: false, straps: lp ? !!lp.straps : !!(exx && exx.straps) }; if (l && l.w2 != null) nr.w2 = l.w2; rows.push(nr); }); break;
    case 'gset-del': gymRows((rows) => { rows.splice(Number(el.dataset.i), 1); }); break;
    case 'gset-unit': gymRows((rows) => { const to = ((rows[0] && rows[0].unit) || 'kg') === 'kg' ? 'lb' : 'kg'; for (const r of rows) { r.w = G.convertW(r.w, r.unit || 'kg', to); if (r.w2 != null) r.w2 = G.convertW(r.w2, r.unit || 'kg', to); r.unit = to; } }); break;
    case 'gset-strap': gymRows((rows) => { const i = Number(el.dataset.i), r = rows[i]; if (!r || r.warm) return; r.straps = !r.straps; for (let j = i + 1; j < rows.length; j++) { const n = rows[j]; if (!n.warm && (n.reps == null || n.reps === '') && (n.reps2 == null || n.reps2 === '')) n.straps = r.straps; } }); break;
    case 'gym-switch': setSheet(gymSwitchHtml(ui.gymSheet)); break;
    case 'gym-sub-add': setSheet(gymSubFormHtml(ui.gymSheet)); break;
    case 'gym-ex-back': setSheet(gymExHtml(ui.gymSheet)); break;
    case 'gym-sub-pick': gymPickSub(id); break;
    case 'add-gex': gexSheet(null); break;
    case 'gym-edit-grp': gymGrpSheet(el.dataset.mu || '', el.dataset.grp || ''); break;
    case 'gym-mu-up': case 'gym-mu-down': {
      const names = G.orderGroups([...new Set(G.dayPlan(genv(), k).items.filter((it) => !XGROUPS.includes(it.ex.group)).map((it) => it.ex.muscle || 'Otros'))], (S.getDay(k).gym || {}).order);
      const nx = G.moveGroup(names, el.dataset.mu, a === 'gym-mu-up' ? -1 : 1);
      S.updateDay(k, (d) => { gxType(d, k).order = nx; }); break;
    }
    case 'gex-cancel': gexBackToGroup(); break;
    case 'gex-gup': case 'gex-gdown': { const gg = ui.gexGrp; if (!gg) break; const pred = (e) => (gg.mu ? (e.muscle || 'Otros') === gg.mu : e.group === gg.grp); S.updateConfig((c) => { G.moveExercise(c.gym.exercises, id, a === 'gex-gup' ? -1 : 1, pred); }); setSheet(gymGrpHtml(gg.mu, gg.grp)); break; }
    case 'add-gex-in': { const mu = el.dataset.mu, grp = el.dataset.grp, ex0 = S.getConfig().gym.exercises.find((e) => mu ? (e.muscle || 'Otros') === mu : e.group === grp); const from = ui.gexGrp; gexSheet(null, { muscle: mu || (ex0 ? ex0.muscle : ''), group: grp || (ex0 ? ex0.group : 'upper') }); ui.gexBack = from; break; }
    case 'gym-uni': S.updateDay(k, (d) => { const g = gxType(d, k); g.uni = g.uni || {}; g.uni[id] = !g.uni[id]; }); if (ui.gymSheet) setSheet(gymExHtml(ui.gymSheet)); break;
    case 'gym-warm': S.updateDay(k, (d) => { const g = gxType(d, k); if (g.warm[id]) delete g.warm[id]; else g.warm[id] = true; }); if (ui.gymSheet) setSheet(gymExHtml(ui.gymSheet)); break;
    case 'edit-gex': { const from = ui.gexGrp; gexSheet(id); ui.gexBack = from; break; }
    case 'del-gex': if (confirm('¿Borrar este ejercicio? Si solo quieres ocultarlo, mejor archívalo.')) { S.updateConfig((c) => { c.gym.exercises = c.gym.exercises.filter((e) => e.id !== id); }); gexBackToGroup(); } break;
    case 'gex-up': case 'gex-down': S.updateConfig((c) => moveInGroup(c.gym.exercises, Number(el.dataset.i), a === 'gex-up' ? -1 : 1)); break;
    case 'sec-fold': if (id === 'gimnasio' && (S.getDay(k).gym || {}).skipped) { ui.skipOpen[k] = !ui.skipOpen[k]; render(); break; } S.updateConfig((c) => { c.hoyLayout = F.normalizeLayout(c.hoyLayout); F.toggleFold(c.hoyLayout, id); }); break;
    case 'qnav': qnavGo(id); break;
    case 'theme-set': S.updateConfig((c) => { c.ui = F.normalizeUi(c.ui); c.ui.theme = id; }); break;
    case 'sec-pin': secPin(id); break;
    case 'sec-move': orderSheet(id); break;
    case 'sec-up': case 'sec-down': secMove(id, a === 'sec-up' ? -1 : 1); break;
    case 'close': closeSheet(); break;
    case 'shop-buy': S.updateConfig((c) => { const it = c.shopping.items.find((x) => x.id === id); if (!it) return; it.bought = !it.bought; it.boughtAt = it.bought ? Date.now() : null; if (it.bought) SP.markHaveByName(c, it.name); }); break;
    case 'shop-back': S.updateConfig((c) => { const it = c.shopping.items.find((x) => x.id === id); if (it) { it.bought = false; it.boughtAt = null; } }); break;
    case 'shop-up': case 'shop-down': S.updateConfig((c) => movePending(c.shopping.items, Number(el.dataset.i), a === 'shop-up' ? -1 : 1)); break;
    case 'shop-done-toggle': ui.shopDone = !ui.shopDone; render(); break;
    case 'shop-gcal': {
      const f = $('#shopForm'); if (!f) break;
      const name = f.name.value.trim(); if (!name) { toast('Escribe el nombre del producto.'); break; }
      const url = L.shopGcalUrl({ name, note: f.note.value, link: f.link.value, ...L.normRange(f.from.value, f.to.value) }, S.todayKey());
      window.open(url, '_blank', 'noopener'); break;
    }
    case 'go-shop': ui.tab = 'habitos'; ui.habSub = 'shop'; render(); window.scrollTo(0, 0); break;
    case 'add-shop': shopSheet(null); break;
    case 'edit-shop': shopSheet(id); break;
    case 'del-shop': if (confirm('¿Borrar este producto?')) { S.updateConfig((c) => { c.shopping.items = c.shopping.items.filter((x) => x.id !== id); }); closeSheet(); } break;
    case 'gcal-habit': gcalHabit(id); break;
    case 'gcal-meal': gcalMeal(id); break;
    case 'gcal-task': gcalTask(id); break;
    case 'gcal-water': gcalSheet({ title: `Tomar agua (${fmtN(Number(el.dataset.ml))} ml)`, details: 'Rutina diaria', date: S.todayKey(), time: S.fmtMin(Number(el.dataset.min)), rrule: L.rruleFor({ type: 'daily' }) }); break;
    case 'gcal-gym': gcalSheet({ title: 'Ir al gym', details: 'Rutina diaria', date: S.todayKey(), time: '', rrule: '' }); break;
    case 'lsub': ui.habSub = ['tasks', 'shop', 'meals'].includes(el.dataset.v) ? el.dataset.v : 'list'; render(); window.scrollTo(0, 0); break;
    case 'task-done': taskDone(id); break;
    case 'task-tom': taskPostpone(id); break;
    case 'add-task': taskSheet(null); break;
    case 'edit-task': taskSheet(id); break;
    case 'del-task': if (confirm('¿Borrar esta tarea?')) { S.updateConfig((c) => { c.tasks = c.tasks.filter((t) => t.id !== id); }); closeSheet(); } break;
    case 'task-done-toggle': ui.taskDone = !ui.taskDone; render(); break;
    case 'dict-open': dictSheet(); break;
    case 'dict-mic': dictMic(el); break;
    case 'task-ropa': { const f = $('#taskForm'); if (f) { f.title.value = L.CHAIN_ROPA[0]; f.chain.value = L.CHAIN_ROPA.slice(1).join('\n'); f.twhen.value = 'date'; f.date.value = S.todayKey(); f.querySelector('[data-show=tdate]').classList.remove('hide'); } break; }
    case 'task-to-habit': closeSheet(); habitSheet(null); break;
    case 'draft-ok': commitDraft(el.dataset.dk); break;
    case 'draft-no': delete ui.drafts[el.dataset.dk]; render(); break;
    case 'hab-up': case 'hab-down': S.updateConfig((c) => move(c.habits, Number(el.dataset.i), a === 'hab-up' ? -1 : 1)); break;
    case 'meal-up': case 'meal-down': S.updateConfig((c) => move(c.meals, Number(el.dataset.i), a === 'meal-up' ? -1 : 1)); break;
    case 'del-habit': if (confirm('¿Borrar este hábito? Su historial deja de mostrarse. Si solo quieres ocultarlo, mejor archívalo.')) { S.updateConfig((c) => { c.habits = c.habits.filter((h) => h.id !== id); }); closeSheet(); } break;
    case 'del-meal': if (confirm('¿Borrar este tiempo de comida?')) { S.updateConfig((c) => { c.meals = c.meals.filter((m) => m.id !== id); }); closeSheet(); } break;
    case 'pw-toggle': { const inp = el.parentElement.querySelector('input'); const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; el.innerHTML = ico(show ? 'eyeoff' : 'eye', 'width="20" height="20"'); el.setAttribute('aria-label', show ? 'Ocultar clave' : 'Mostrar clave'); break; }
    case 'sync-test': testSync(); break;
    case 'sync-now': saveSyncForm(); sync.syncNow().then((r) => { if (r && r.skipped) toast('Pon tu clave primero.'); else if (r && r.ok) toast('Sincronizado.'); else if (r) toast(r.error || 'No se pudo sincronizar.'); }); break;
    case 'export': doExport(); break;
    case 'import': { const f = $('#impFile'); if (f) f.click(); break; }
    default: break;
  }
}

function saveSyncForm() {
  const f = $('#syncForm'); if (!f) return;
  sync.setCredentials(f.url.value, f.key.value);
}
async function testSync() {
  saveSyncForm();
  if (!sync.isConfigured()) { toast('Escribe la URL y la clave.'); return; }
  const r = await sync.ping();
  toast(r.ok ? 'Conexión correcta.' : r.error);
}
function doExport() {
  try {
    const blob = new Blob([S.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `rutina-${S.todayKey()}.json`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  } catch (err) { toast('No se pudo exportar.'); }
}

function onChange(e) {
  const t = e.target, c = t.dataset && t.dataset.c, k = ui.date;
  if (t.id === 'twhen') { const f = t.closest('form'); f.querySelector('[data-show=tdate]').classList.toggle('hide', t.value !== 'date'); return; }
  if (t.id === 'ftype') { const v = t.value; const f = t.closest('form'); f.querySelector('[data-show=weekdays]').classList.toggle('hide', v !== 'weekdays'); f.querySelector('[data-show=n]').classList.toggle('hide', !(v === 'perWeek' || v === 'everyN')); return; }
  if (t.id === 'impFile') {
    const file = t.files && t.files[0]; if (!file) return;
    const rd = new FileReader();
    rd.onload = () => { try { if (confirm('Esto reemplaza los datos de este dispositivo. ¿Continuar?')) { S.importJSON(String(rd.result)); toast('Datos importados.'); } } catch (err) { toast(err.message || 'Archivo no válido.'); } t.value = ''; };
    rd.readAsText(file); return;
  }
  if (t.id === 'xfFood') { const f = S.getConfig().foods.find((x) => x.id === t.value), form = t.closest('form'); if (f && form) { form.qty.value = f.base; const u = form.querySelector('#xfUnit'); if (u) u.textContent = F.unitLabel(f.unit); } return; }
  if (c === 'rf-food' && ui.rform) { const it = ui.rform.items[Number(t.dataset.i)], f = S.getConfig().foods.find((x) => x.id === t.value); if (it && f) { it.food = f.id; it.qty = f.base; setSheet(recipeSheetHtml()); } return; }
  if (!c) return;
  if (c === 'draft') {
    // solo guarda el borrador y muestra ✓/✕; nada de store, ni blur, ni render
    const dk = t.dataset.dk, saved = t.dataset.saved || '';
    ui.drafts[dk] = t.value;
    const acts = t.parentElement.querySelector('.dact'); if (acts) acts.classList.toggle('hide', t.value === saved);
    return;
  }
  if (c === 'wmode') { waterFormSync(); ui.wform.err = ''; setSheet(waterPlanHtml()); return; }
  if (c === 'showmel') { S.updateConfig((cfg) => { cfg.showMelatonin = !!t.checked; }); return; }
  if (c === 'shopbudget') { const v = L.parseMoney(t.value); S.updateConfig((cfg) => { cfg.shopping.budget = v; }); t.blur(); render(); return; }
  if (c === 'gymweek') { S.updateConfig((cfg) => { cfg.gym.week[t.dataset.f] = t.value; }); return; }
  if (c === 'cfg') {
    const path = t.dataset.f.split('.'), isTime = t.type === 'time';
    const val = isTime ? t.value : Math.max(0, Number(t.value) || 0);
    S.updateConfig((cfg) => { let o = cfg; for (let i = 0; i < path.length - 1; i++) o = o[path[i]]; o[path[path.length - 1]] = val; });
  }
}

function onSubmit(e) {
  const f = e.target; e.preventDefault();
  if (f.id === 'voiceForm') { const txt = String(f.v.value || '').trim(); if (!txt) return; f.v.value = ''; f.v.blur(); voiceRun(txt); return; }
  if (f.id === 'stepsForm') { const n = Math.round(Number(f.n.value)); if (isFinite(n) && n >= 0) { setSteps(ui.date, n); closeSheet(); toast(`Pasos actualizados: ${dots(n)}`); } return; }
  if (f.id === 'sleepForm') {
    const k = f.dataset.k, vals = {};
    for (const n of ['lay', 'bed', 'wake']) if (f.elements[n]) vals[n] = f.elements[n].value;
    S.updateDay(k, (d) => { d.sleep = d.sleep || {}; for (const n of Object.keys(vals)) { if (vals[n]) d.sleep[n] = vals[n]; else delete d.sleep[n]; } if (!Object.keys(d.sleep).length) d.sleep = null; });
    closeSheet(); return;
  }
  if (f.id === 'syncForm') { saveSyncForm(); toast(sync.isConfigured() ? 'Guardado.' : 'Guardado (modo solo local).'); if (sync.isConfigured()) sync.syncNow(); render(); return; }
  if (f.id === 'schedForm') { schedSave(); return; }
  if (f.id === 'subForm') {
    const exId = f.dataset.id, fd = new FormData(f), name = String(fd.get('name')).trim(); if (!name) return;
    const sid = uid();
    S.updateConfig((c) => { const ex = c.gym.exercises.find((x) => x.id === exId); if (!ex) return; ex.subs = ex.subs || []; ex.subs.push({ id: sid, name, part: String(fd.get('part') || '').trim() || ex.part, kgOnly: fd.has('kgOnly') }); });
    ui.gymSheet = exId; gymPickSub(sid); return;
  }
  if (f.id === 'gexForm') {
    const id = f.dataset.id, fd = new FormData(f), g = (k, def, min = 0) => Math.max(min, Number(String(fd.get(k)).replace(',', '.')) || def);
    const repMin = Math.round(g('repMin', 4, 1)), kgOnly = fd.has('kgOnly');
    const data = { name: String(fd.get('name')).trim() || 'Sin nombre', muscle: String(fd.get('muscle') || '').trim(), part: String(fd.get('part') || '').trim(), group: fd.get('group') || 'upper', sets: Math.round(g('sets', 2, 1)), warmup: fd.has('warmup'), rest: Math.round(g('rest', 3, 0.5) * 60), repMin, repMax: Math.max(repMin, Math.round(g('repMax', 8, 1))), unit: kgOnly ? 'kg' : (fd.get('unit') === 'lb' ? 'lb' : 'kg'), straps: fd.has('straps'), kgOnly, archived: fd.has('archived'), uni: G.UNI_OPTS.includes(fd.get('uni')) ? fd.get('uni') : 'no' };
    S.updateConfig((c) => { if (id) { const e = c.gym.exercises.find((x) => x.id === id); if (e) Object.assign(e, data); } else c.gym.exercises.push({ id: uid(), label: '', slot: '', subs: [], ...data }); });
    gexBackToGroup(data.muscle || 'Otros'); return;
  }
  if (f.id === 'suppForm') {
    const id = f.dataset.id, fd = new FormData(f), name = String(fd.get('name')).trim(); if (!name) return;
    const data = { name, dose: String(fd.get('dose') || '').trim(), when: SP.WHEN_IDS.includes(fd.get('when')) ? fd.get('when') : 'manana', have: fd.has('have'), archived: fd.has('archived') };
    S.updateConfig((c) => { if (id) { const x = c.supplements.find((y) => y.id === id); if (x) Object.assign(x, data); } else c.supplements.push({ id: uid(), ...data }); });
    if (f.dataset.keep) { setSheet(suppAddHtml()); toast(name + ' agregado.'); return; }
    closeSheet(); return;
  }
  if (f.id === 'cafForm') {
    const fd = new FormData(f), limit = Math.max(50, Math.round(Number(fd.get('limit')) || 400)), late = String(fd.get('late') || '16:00');
    S.updateConfig((c) => { c.caffeine.limit = limit; c.caffeine.lateHour = late; }); toast('Guardado.'); return;
  }
  if (f.id === 'drinkForm') {
    const id = f.dataset.id, fd = new FormData(f), name = String(fd.get('name')).trim(); if (!name) return;
    const data = { name, mg: Math.max(0, Number(fd.get('mg')) || 0), approx: fd.has('approx'), sugar: fd.has('sugar') };
    S.updateConfig((c) => { if (id) { const x = c.caffeine.drinks.find((y) => y.id === id); if (x) Object.assign(x, data); } else c.caffeine.drinks.push({ id: uid(), ...data }); });
    openSheet(cafSheetHtml()); return;
  }
  if (f.id === 'cafOtherForm') {
    const fd = new FormData(f), name = String(fd.get('name')).trim(); if (!name) return;
    addCaffeine(ui.date, { drink: null, name, mg: Math.max(0, Number(fd.get('mg')) || 0) }); closeSheet(); return;
  }
  if (f.id === 'shopForm') {
    const id = f.dataset.id, fd = new FormData(f), name = String(fd.get('name')).trim(); if (!name) return;
    const data = { name, price: L.parseMoney(fd.get('price')), link: String(fd.get('link') || '').trim(), note: String(fd.get('note') || '').trim(), ...L.normRange(fd.get('from'), fd.get('to')), cat: String(fd.get('cat') || 'otro'), recurring: fd.has('recurring') };
    S.updateConfig((c) => { if (id) { const it = c.shopping.items.find((x) => x.id === id); if (it) Object.assign(it, data); } else c.shopping.items.push({ id: uid(), bought: false, boughtAt: null, ...data }); });
    closeSheet(); return;
  }
  if (f.id === 'gcalForm') {
    const p = ui.gcal; if (!p) return;
    const url = L.gcalUrl({ ...p, time: f.time.value, durMin: 15 });
    window.open(url, '_blank', 'noopener'); closeSheet(); return;
  }
  if (f.id === 'dictForm') {
    const list = L.parseDictation(f.txt.value); if (!list.length) { toast('Escribe qué tienes que hacer.'); return; }
    const today = S.todayKey();
    S.updateConfig((c) => { for (const title of list) c.tasks.push({ id: uid(), title, due: today, week: null, important: false, chain: [], doneAt: null, createdAt: Date.now(), firstDue: today }); });
    if (rec) { try { rec.stop(); } catch (er) { /* noop */ } rec = null; }
    closeSheet(); toast(list.length === 1 ? 'Tarea creada.' : list.length + ' tareas creadas.'); return;
  }
  if (f.id === 'taskForm') {
    const id = f.dataset.id, fd = new FormData(f), title = String(fd.get('title')).trim(); if (!title) return;
    const today = S.todayKey(), when = fd.get('twhen');
    let due = null, week = null;
    if (when === 'date') due = String(fd.get('date') || '') || today; else if (when === 'week') week = S.weekStart(today);
    const chain = String(fd.get('chain') || '').split('\n').map((x) => x.trim()).filter(Boolean);
    const eff = due || (week ? S.addDays(week, 6) : null);
    S.updateConfig((c) => {
      if (id) {
        const t = c.tasks.find((x) => x.id === id); if (!t) return;
        if (t.week !== week && when === 'week' && t.week) week = t.week; // no mover la semana si ya estaba en otra
        Object.assign(t, { title, due, week, important: fd.has('important'), chain });
        const e2 = due || (week ? S.addDays(week, 6) : null);
        if (e2 && (!t.firstDue || e2 < t.firstDue)) t.firstDue = e2;
      } else c.tasks.push({ id: uid(), title, due, week, important: fd.has('important'), chain, doneAt: null, createdAt: Date.now(), firstDue: eff });
    });
    closeSheet(); return;
  }
  if (f.id === 'waterForm') { waterEntrySave(f); return; }
  if (f.id === 'habForm') {
    const id = f.dataset.id, fd = new FormData(f), ftype = fd.get('ftype');
    const n = Math.max(1, Math.min(30, Number(fd.get('n')) || 1));
    let freq = { type: 'daily' };
    if (ftype === 'weekdays') { const days = fd.getAll('day').map(Number); freq = { type: 'weekdays', days: days.length ? days : [1, 2, 3, 4, 5, 6, 0] }; }
    else if (ftype === 'perWeek' || ftype === 'everyN') freq = { type: ftype, n };
    const data = { name: String(fd.get('name')).trim() || 'Sin nombre', block: fd.get('block'), icon: fd.get('icon') || 'star', optional: fd.has('optional'), archived: fd.has('archived'), timesPerDay: Math.max(1, Math.min(20, Number(fd.get('times')) || 1)), fasting: fd.has('fasting'), freq };
    S.updateConfig((c) => { if (id) { const h = c.habits.find((x) => x.id === id); if (h) Object.assign(h, data); } else c.habits.push({ id: uid(), ...data }); });
    closeSheet(); return;
  }
  if (f.id === 'mealForm') {
    const id = f.dataset.id, fd = new FormData(f);
    const data = { name: String(fd.get('name')).trim() || 'Sin nombre', recipes: fd.getAll('rec').map(String), extras: fd.getAll('ext').map(String), optional: fd.has('optional'), addsToTotal: true };
    S.updateConfig((c) => { if (id) { const m = c.meals.find((x) => x.id === id); if (m) Object.assign(m, data); } else c.meals.push({ id: uid(), ...data }); });
    closeSheet(); return;
  }
  if (f.id === 'recipeForm') {
    const r = ui.rform; if (!r) return;
    const name = String(r.name || '').trim() || 'Sin nombre', fm = new Set(S.getConfig().foods.map((x) => x.id));
    const items = r.items.filter((x) => fm.has(x.food) && Number(x.qty) > 0).map((x) => ({ food: x.food, qty: Number(x.qty) }));
    if (!items.length) { toast('Añade al menos un ingrediente con cantidad.'); return; }
    const nid = uid();
    S.updateConfig((c) => { if (r.id) { const x = c.recipes.find((y) => y.id === r.id); if (x) { x.name = name; x.items = items; } } else { c.recipes.push({ id: nid, name, items }); const mm = r.assign && c.meals.find((m) => m.id === r.assign); if (mm) mm.recipes = [...(mm.recipes || []), nid]; } });
    if (!r.id && r.assign) S.updateDay(ui.date, (d) => { mealMut(d, r.assign).recipe = nid; });
    closeSheet(); return;
  }
  if (f.id === 'foodForm') {
    const id = f.dataset.id, fd = new FormData(f), g = (k) => Math.max(0, Number(String(fd.get(k)).replace(',', '.')) || 0);
    const unit = F.UNITS.includes(fd.get('unit')) ? fd.get('unit') : 'g';
    const data = { name: String(fd.get('name')).trim() || 'Sin nombre', brand: String(fd.get('brand') || '').trim(), unit, base: g('base') || 1, kcal: g('kcal'), c: g('c'), p: g('p'), g: g('g'), na: g('na'), approx: fd.has('approx') };
    S.updateConfig((c) => { if (id) { const x = c.foods.find((y) => y.id === id); if (x) Object.assign(x, data); } else c.foods.push({ id: uid(), ...data }); });
    closeSheet(); return;
  }
  if (f.id === 'extraForm') {
    const mealId = f.dataset.meal, fd = new FormData(f), food = String(fd.get('food')), qty = Number(String(fd.get('qty')).replace(',', '.')) || 0;
    if (!(qty > 0) || !S.getConfig().foods.some((x) => x.id === food)) return;
    S.updateDay(ui.date, (d) => { const m = mealMut(d, mealId), e = m.extras.find((x) => x.food === food); if (e) e.qty = (Number(e.qty) || 0) + qty; else m.extras.push({ food, qty }); });
    closeSheet(); return;
  }
}

// ---------- render ----------
const TABS = [
  { id: 'hoy', name: 'Hoy', icon: 'today' },
  { id: 'gym', name: 'Gym', icon: 'dumbbell' },
  { id: 'semana', name: 'Semana', icon: 'cal' },
  { id: 'habitos', name: 'Listas', icon: 'list' },
  { id: 'ajustes', name: 'Ajustes', icon: 'gear' },
];
function renderNav() {
  $('#nav').innerHTML = `<div class="nav-in">${TABS.map((t) => `<button class="tab ${ui.tab === t.id ? 'on' : ''}" data-tab="${t.id}" aria-current="${ui.tab === t.id ? 'page' : 'false'}">${ico(t.icon)}<span>${t.name}</span></button>`).join('')}</div>`;
}
function render() {
  const app = $('#app'); if (!app) return;
  let html = '';
  try {
    html = ui.tab === 'hoy' ? viewHoy() : ui.tab === 'gym' ? viewGym() : ui.tab === 'semana' ? viewSemana() : ui.tab === 'habitos' ? viewHabitos() : viewAjustes();
  } catch (err) { console.warn('render', err); html = '<p style="padding:24px">Algo salió mal al mostrar esta pantalla.</p>'; }
  const qs = document.getElementById('qnav'), qx = qs ? qs.scrollLeft : 0;
  // Conserva el scroll: al reemplazar el contenido la página se acorta un instante y el navegador la "baja" sola.
  const sy = window.scrollY, hh = app.offsetHeight;
  if (hh) app.style.minHeight = hh + 'px';
  app.innerHTML = html;
  app.style.minHeight = '';
  if (window.scrollY !== sy) window.scrollTo(0, sy);
  renderNav();
  if (qx) { const q2 = document.getElementById('qnav'); if (q2) q2.scrollLeft = qx; }
  ui.pop = null;
}

function setTab(t) {
  if (t === 'hoy' && ui.tab === 'hoy') { ui.date = S.todayKey(); ui.followToday = true; }
  if (t === 'hoy' && ui.tab !== 'hoy' && ui.followToday) ui.date = S.todayKey();
  if (t === 'gym' && ui.followToday) ui.date = S.todayKey();
  if (t === 'habitos') ui.habSub = 'list';
  if (t === 'semana') ui.weekAnchor = ui.date;
  ui.tab = t; render(); window.scrollTo(0, 0);
}

function init() {
  S.init(); sync.loadSync(); stepsFromUrl();
  ui.date = S.todayKey();
  setupGestures();
  document.addEventListener('click', (e) => { const tab = e.target.closest('[data-tab]'); if (tab) { setTab(tab.dataset.tab); return; } onClick(e); });
  document.addEventListener('change', onChange);
  document.addEventListener('submit', onSubmit);
  document.addEventListener('input', (e) => { const t = e.target; if (t.dataset && t.dataset.c === 'gset') { gymSetInput(t); return; } if (t.dataset && ui.rform && (t.dataset.c === 'rf-name' || t.dataset.c === 'rf-qty')) { if (t.dataset.c === 'rf-name') ui.rform.name = t.value; else { const it = ui.rform.items[Number(t.dataset.i)]; if (it) it.qty = Number(t.value) || 0; const box = $('#rfTotal'); if (box) { const d = box.querySelector('div'); if (d) d.textContent = recipeFormTotal(); } } return; } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
  TH.applyTheme(S.getConfig().ui && S.getConfig().ui.theme);
  S.subscribe((kind) => { TH.applyTheme(S.getConfig().ui && S.getConfig().ui.theme); if (!isEditing()) render(); if (kind !== 'remote') sync.schedule(); });
  sync.onStatus(() => { if (ui.tab === 'ajustes' && !isEditing()) render(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { rollDay(); sync.syncNow(); } });
  window.addEventListener('focus', () => { rollDay(); sync.syncNow(); });
  window.addEventListener('online', () => sync.syncNow());
  setInterval(() => { rollDay(); if (ui.tab === 'hoy' && !sheetEl && !isEditing()) render(); }, 60000);
  setInterval(() => { if (!document.hidden) sync.syncNow(); }, 5 * 60000); // trae pasos y cambios de otros dispositivos
  render();
  if (window.__splashHide) window.__splashHide();
  sync.syncNow();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
// Deslizar a la izquierda = "Quitar"; mantener pulsado = editar frecuencia. Solo en las filas de hábitos de Hoy.
function setupGestures() {
  let g = null;
  const stop = () => { if (g && g.timer) clearTimeout(g.timer); g = null; };
  document.addEventListener('click', (e) => {
    const t = e.target.closest ? e.target : e.target.parentElement; if (!t || !t.closest) return;
    const del = t.closest('.swp-del');
    // "Quitar" solo vale con la fila deslizada; si no, el toque nunca llega al botón ni marca nada.
    if (del && !del.closest('.swp').classList.contains('open')) { e.stopPropagation(); e.preventDefault(); return; }
    if (Date.now() < ui.noClickUntil && t.closest('.swp')) { e.stopPropagation(); e.preventDefault(); return; }
    if (ui.swOpen && !del) {
      const open = t.closest('.swp.open'); ui.swOpen = null;
      document.querySelectorAll('.swp.open').forEach((x) => x.classList.remove('open'));
      if (open) { e.stopPropagation(); e.preventDefault(); }
    }
  }, true);
  document.addEventListener('contextmenu', (e) => { if (e.target.closest && e.target.closest('.swp')) e.preventDefault(); });
  const begin = (target, x, y) => {
    const inn = target.closest && target.closest('.swp-in'); if (!inn) return;
    if (target.closest('.counter, .chip, .tchk')) return;
    const w = inn.parentElement;
    g = { w, inn, x, y, dx: 0, sw: false, id: w.dataset.hid, open: w.classList.contains('open') };
    g.timer = setTimeout(() => {
      if (!g || g.sw) return;
      const id = g.id; g = null; ui.noClickUntil = Date.now() + 700;
      if (navigator.vibrate) { try { navigator.vibrate(15); } catch (er) { /* noop */ } }
      habitSheet(id);
    }, 500);
  };
  const move = (x, y, ev) => {
    if (!g) return;
    const dx = x - g.x, dy = y - g.y;
    if (!g.sw) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { stop(); return; } // scroll vertical
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) { g.sw = true; clearTimeout(g.timer); g.inn.style.transition = 'none'; }
      else { if (Math.hypot(dx, dy) > 10) clearTimeout(g.timer); return; }
    }
    if (ev && ev.cancelable) ev.preventDefault();
    g.dx = (g.open ? -90 : 0) + dx;
    g.inn.style.transform = `translateX(${Math.max(-110, Math.min(0, g.dx))}px)`;
  };
  const end = (cancel) => {
    if (!g) return;
    if (g.sw) {
      const open = !cancel && g.dx <= -65;
      g.inn.style.transition = ''; g.inn.style.transform = '';
      g.w.classList.toggle('open', open); ui.swOpen = open ? g.id : null; ui.noClickUntil = Date.now() + 450;
    }
    stop();
  };
  // Dedo (iOS): touch events; ratón: pointer events.
  document.addEventListener('touchstart', (e) => { if (e.touches.length !== 1) { stop(); return; } const t = e.touches[0]; begin(e.target, t.clientX, t.clientY); }, { passive: true });
  document.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY, e); }, { passive: false });
  document.addEventListener('touchend', () => end(false));
  document.addEventListener('touchcancel', () => end(true));
  document.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; begin(e.target, e.clientX, e.clientY); });
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') move(e.clientX, e.clientY, null); });
  document.addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse') end(false); });
  document.addEventListener('pointercancel', (e) => { if (e.pointerType === 'mouse') end(true); });
  setupDragOrder();
}
// Arrastrar filas de "Ordenar secciones" por el asa (pointer events: dedo o ratón). Suelta sobre otra fila del mismo grupo.
function setupDragOrder() {
  let d = null;
  const rows = () => [...document.querySelectorAll('.li[data-sid]')];
  const over = (y) => rows().find((r) => { const b = r.getBoundingClientRect(); return y >= b.top && y <= b.bottom; });
  const clear = () => { rows().forEach((r) => { r.classList.remove('drop'); r.style.transform = ''; r.classList.remove('drag'); }); };
  document.addEventListener('pointerdown', (e) => {
    const h = e.target.closest && e.target.closest('[data-grab]'); if (!h || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const row = h.closest('.li'); if (!row) return;
    e.preventDefault();
    try { h.setPointerCapture(e.pointerId); } catch (er) { /* noop */ }
    d = { id: h.dataset.grab, row, y0: e.clientY, target: null, h, pid: e.pointerId };
    row.classList.add('drag');
  });
  document.addEventListener('pointermove', (e) => {
    if (!d || e.pointerId !== d.pid) return;
    d.row.style.transform = `translateY(${e.clientY - d.y0}px)`;
    const t = over(e.clientY), tid = t && t.dataset.sid !== d.id ? t.dataset.sid : null;
    if (tid !== d.target) { rows().forEach((r) => r.classList.remove('drop')); if (t && tid) t.classList.add('drop'); d.target = tid; }
  });
  const fin = (cancel) => {
    if (!d) return;
    const { id, target } = d; try { d.h.releasePointerCapture(d.pid); } catch (er) { /* noop */ }
    d = null; clear();
    if (!cancel && target) {
      if (ui.gexGrp) { S.updateConfig((c) => { G.reorderExercise(c.gym.exercises, id, target); }); setSheet(gymGrpHtml(ui.gexGrp.mu, ui.gexGrp.grp)); }
      else {
        editHoyOrder((l) => F.reorderSection(l, id, target));
        if (ui.orderSheet != null) setSheet(orderSheetHtml(ui.orderSheet));
      }
    }
  };
  document.addEventListener('pointerup', () => fin(false));
  document.addEventListener('pointercancel', () => fin(true));
}
function isEditing() { const a = document.activeElement; return !!a && (a.tagName === 'INPUT' || a.tagName === 'SELECT' || a.tagName === 'TEXTAREA') && !!a.closest('#app'); }
function rollDay() { if (ui.followToday && ui.date !== S.todayKey()) { ui.date = S.todayKey(); render(); } }

init();
