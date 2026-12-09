// Rutina diaria - router de pestañas y render.
import * as S from './store.js';
import * as sync from './sync.js';

// ---------- iconos SVG inline ----------
const P = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  snow: '<path d="M12 2v20M4.9 7l14.2 10M19.1 7L4.9 17M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/>',
  utensils: '<path d="M6 3v8a2 2 0 0 0 2 2v8M10 3v8a2 2 0 0 1-2 2M17 21V3c-2.5 1.5-3.5 5-3.5 8H17"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  lips: '<path d="M3 12c3-4 6-4 9-2 3-2 6-2 9 2-3 5-6 6-9 6s-6-1-9-6zM3 12h18"/>',
  walk: '<circle cx="13" cy="4.5" r="2"/><path d="M9 21l2-6-2.5-2.5L10 8l3.5 1.5L16 12M11 15l3 2 1 4M9.5 12.5L7 14"/>',
  home: '<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
  heart: '<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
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
  eyeoff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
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

const ui = { tab: 'hoy', date: S.todayKey(), followToday: true, weekAnchor: S.todayKey(), habSub: 'list', waterAll: false, pop: null, toast: '' };

function toast(msg) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

// ---------- componentes ----------
function ring(pct) {
  const r = 30, c = 2 * Math.PI * r, off = c * (1 - Math.min(100, pct) / 100);
  return `<div class="ring" role="img" aria-label="Progreso del día ${pct}%"><svg viewBox="0 0 72 72"><circle class="trk" cx="36" cy="36" r="${r}" fill="none" stroke-width="7"/><circle class="bar" cx="36" cy="36" r="${r}" fill="none" stroke-width="7" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><div class="ring-n">${pct}%</div></div>`;
}
const chk = (on) => `<span class="chk ${on ? 'on' : ''}">${ico('check', 'stroke-width="3"')}</span>`;
const alertBox = (txt, kind = '', icon = 'alert') => `<div class="alert ${kind}">${ico(icon)}<div>${txt}</div></div>`;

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

function hoyBody(k, day, cfg, isToday) {
  return sleepSection(k, day, cfg) + melatoninSection(k, day, cfg) + BLOCKS.map((b) => blockSection(b, k)).join('') + mealsSection(k, cfg) + waterSection(k, cfg, isToday);
}

function sleepSection(k, day, cfg) {
  const sl = day.sleep || {}; const mins = S.sleepMinutes(sl.bed, sl.wake);
  const cycles = mins ? (mins / 90) : null;
  let sug = '';
  const wf = S.toMin(cfg.sleep.wakeFrom), wt = S.toMin(cfg.sleep.wakeTo);
  let target = S.toMin(sl.wake);
  if (target == null && wf != null && wt != null) target = Math.round((wf + (wt < wf ? wt + 1440 : wt)) / 2);
  if (target != null) {
    const opts = [6, 5].map((n) => `<b>${S.fmtMin(target - n * 90 - 15)}</b> (${n} ciclos, ${S.fmtDur(n * 90)})`);
    sug = `<div class="alert info" style="margin-top:12px">${ico('moon')}<div>Para despertar a las <b>${S.fmtMin(target)}</b>, acuéstate a las ${opts.join(' o a las ')}. Ya cuento 15 min para dormirte.</div></div>`;
  }
  const faces = [1, 2, 3, 4, 5].map((n) => `<button class="face ${sl.quality === n ? 'on' : ''}" data-a="quality" data-v="${n}" aria-label="Calidad ${n} de 5">${ico('f' + n)}</button>`).join('');
  const stats = mins ? `<div class="stats"><div class="stat"><b>${S.fmtDur(mins)}</b><span>dormidas</span></div><div class="stat"><b>${cycles.toFixed(1).replace('.0', '')}</b><span>ciclos de 90 min</span></div></div>` : '';
  return `<section class="sec"><div class="sec-h"><span class="dot" style="--c:var(--noche)"></span>Sueño</div><div class="card"><div class="time-grid"><label class="fld"><span>Me dormí</span><input class="inp" type="time" data-c="sleep-bed" value="${esc(sl.bed || '')}"></label><label class="fld"><span>Desperté</span><input class="inp" type="time" data-c="sleep-wake" value="${esc(sl.wake || '')}"></label></div><div class="faces" role="group" aria-label="Calidad del sueño">${faces}</div>${stats}${sug}</div></section>`;
}

function melatoninSection(k, day, cfg) {
  const streak = S.melatoninStreak(k), max = cfg.melatonin.maxConsecutive || 2;
  const warn = streak >= max && day.melatonin !== true ? alertBox(`Llevas <b>${streak} noches seguidas</b> con melatonina. <b>Hoy toca descanso.</b>`, 'bad') : '';
  const on = day.melatonin;
  return `<section class="sec"><div class="sec-h"><span class="dot" style="--c:var(--noche)"></span>Melatonina</div>${warn}<div class="seg" style="${warn ? 'margin-top:8px' : ''}"><button class="pill ${on === true ? 'on' : ''}" data-a="mel" data-v="1">${chk(on === true)}Sí tomé</button><button class="pill ${on === false ? 'on' : ''}" data-a="mel" data-v="0">${chk(on === false)}No tomé</button></div></section>`;
}

function habitRow(h, k, color) {
  const cnt = S.habitCount(h, k), times = Math.max(1, h.timesPerDay || 1), done = cnt >= times;
  const f = h.freq || {};
  let sub = '';
  if (f.type === 'perWeek') sub = `${S.perWeekDone(h, k)}/${f.n || 1} esta semana`;
  else if (f.type === 'everyN' && (f.n || 1) > 1) sub = `cada ${f.n} días`;
  else if (f.type === 'weekdays') sub = S.freqText(h);
  const tag = h.optional ? '<span class="tag">opcional</span>' : '';
  const popped = ui.pop === h.id ? ' pop' : '';
  const body = `<span class="item-ico">${ico(h.icon)}</span><span class="item-t"><span class="item-name">${esc(h.name)}${tag}</span>${sub ? `<span class="item-sub">${esc(sub)}</span>` : ''}</span>`;
  if (times > 1) {
    return `<div class="item ${done ? 'done' : ''} ${h.optional ? 'opt' : ''}" style="--c:${color}">${body}<span class="counter"><button class="cbtn" data-a="hab-dec" data-id="${esc(h.id)}" aria-label="Quitar uno">${ico('minus')}</button><span class="cnum ${done ? 'full' : ''}">${cnt}/${times}</span><button class="cbtn" data-a="hab-inc" data-id="${esc(h.id)}" aria-label="Sumar uno">${ico('plus')}</button></span></div>`;
  }
  return `<button class="item ${done ? 'done on' : ''} ${h.optional ? 'opt' : ''}${popped}" style="--c:${color}" data-a="hab" data-id="${esc(h.id)}" aria-pressed="${done}">${body}${chk(done)}</button>`;
}

function blockSection(b, k) {
  const list = S.habitsForDay(k).filter((h) => h.block === b.id);
  if (!list.length) return '';
  const req = list.filter((h) => !h.optional), dn = req.filter((h) => S.habitIsDone(h, k)).length;
  return `<section class="sec"><div class="sec-h"><span class="dot" style="--c:${b.color}"></span>${b.name}<span class="sp"></span><span class="sub">${req.length ? `${dn}/${req.length}` : ''}</span></div><div class="stack">${list.map((h) => habitRow(h, k, b.color)).join('')}</div></section>`;
}

function mealMacros(m) {
  const parts = [];
  if (m.kcal) parts.push(`${fmtN(m.kcal)} kcal`);
  if (m.protein || m.carbs || m.fat) parts.push(`P ${m.protein || 0} · C ${m.carbs || 0} · G ${m.fat || 0} g`);
  return parts.join(' · ');
}
function mealsSection(k, cfg) {
  const meals = cfg.meals;
  if (!meals.length) return '';
  const req = meals.filter((m) => !m.optional);
  const missing = req.map((m, i) => ({ m, i })).filter(({ m }) => !S.mealState(k, m.id).prepared);
  const warn = missing.length ? alertBox(`Falta preparar: ${missing.map(({ m, i }) => `${i + 1}.ª comida`).join(', ').replace(/, ([^,]*)$/, ' y $1')}.`) : '';
  const eaten = S.kcalEaten(k), goal = cfg.kcalGoal || 1;
  let n = 0;
  const cards = meals.map((m) => {
    const st = S.mealState(k, m.id);
    const label = m.optional ? '<span class="tag">opcional</span>' : `<span class="tag">${++n}.ª</span>`;
    const note = m.note ? `<span class="tag est">${esc(m.note)}</span>` : '';
    const macros = mealMacros(m);
    return `<div class="card meal ${m.optional ? 'opt' : ''}"><div class="meal-top"><div class="meal-name">${esc(m.name)}${label}${note}</div><div class="meal-kcal">${m.kcal ? fmtN(m.kcal) + ' kcal' : '—'}</div></div>${macros ? `<div class="meal-macros">${esc(macros)}</div>` : ''}<div class="meal-btns"><button class="pill ${st.prepared ? 'on' : ''}" data-a="meal-prep" data-id="${esc(m.id)}">${chk(st.prepared)}Preparada</button><button class="pill ${st.eaten ? 'on' : ''}" data-a="meal-eat" data-id="${esc(m.id)}">${chk(st.eaten)}Comida</button></div></div>`;
  }).join('');
  return `<section class="sec"><div class="sec-h"><span class="dot" style="--c:var(--ok)"></span>Comidas</div>${warn}<div class="stack" style="${warn ? 'margin-top:8px' : ''}">${cards}</div><div class="card" style="margin-top:10px"><div class="bar-l"><span>Calorías comidas</span><span><b>${fmtN(eaten)}</b> / ${fmtN(goal)} kcal</span></div><div class="bar" style="--c:var(--ok)"><i style="width:${Math.min(100, (eaten / goal) * 100)}%"></i></div></div></section>`;
}

function waterSection(k, cfg, isToday) {
  const total = S.waterTotal(k), goal = cfg.waterGoalMl || 3000;
  const entries = S.getDay(k).water || [];
  const mx = cfg.waterMaxPerHourMl || 500;
  let alerts = '';
  if (isToday) {
    const lastH = S.waterLastHour(k);
    if (lastH > mx) {
      const ok = S.waterNextOk(k, mx);
      alerts += alertBox(`<b>¡Ojo! Llevas ${fmtN(lastH)} ml en la última hora</b> (el máximo es ${fmtN(mx)} ml). Riesgo de hiponatremia: para de tomar agua por ahora.${ok ? ` Podrás volver a tomar desde las <b>${S.fmtMin(ok.getHours() * 60 + ok.getMinutes())}</b>.` : ''}`, 'bad');
    }
    const exp = S.waterExpected(goal), h = new Date().getHours();
    if (h >= 10 && h < 23 && total < exp - 500 && total < goal) alerts += alertBox(`Vas atrasado con el agua: a esta hora deberías llevar unos <b>${fmtN(exp)} ml</b> y llevas ${fmtN(total)}. Toma de a poco, sin apuro.`);
  }
  // horario: asignar lo registrado (acumulado) a las tomas en orden
  const { slots, reach } = S.waterSlots(cfg);
  const nowM = S.nowMin();
  let curIdx = -1;
  const st = slots.map((sl, i) => {
    if (total >= sl.cum) return 'done';
    if (!isToday) return 'pend';
    if (sl.min <= nowM) { if (curIdx < 0) { curIdx = i; return nowM < sl.min + (cfg.waterSchedule.intervalMin || 60) ? 'now' : 'late'; } return 'late'; }
    return 'pend';
  });
  const LBL = { done: 'Hecha', now: 'Ahora', late: 'Atrasada', pend: 'Pendiente' };
  const nextIdx = curIdx >= 0 ? curIdx : st.indexOf('pend');
  const open = ui.waterAll;
  const rowHtml = (sl, i) => {
    const cur = i === curIdx;
    const btn = cur ? `<button class="btn blue wslot-btn" data-a="water" data-v="${sl.ml}">Tomar ${fmtN(sl.ml)} ml</button>` : '';
    return `<div class="wslot ${st[i]} ${cur ? 'cur' : ''}"><span class="wslot-t">${S.fmtMin(sl.min)}</span><span class="wslot-ml">${fmtN(sl.ml)} ml</span><span class="wslot-s">${LBL[st[i]]}</span>${btn}</div>`;
  };
  let list = '';
  if (slots.length) {
    const shown = open ? slots.map((sl, i) => rowHtml(sl, i)).join('') : (nextIdx >= 0 ? rowHtml(slots[nextIdx], nextIdx) : `<div class="wslot done"><span class="wslot-s">Ya cumpliste todas las tomas de hoy</span></div>`);
    const short = reach < goal ? `<p class="tiny" style="margin-top:8px">Con este horario llegas a <b>${fmtN(reach)} ml</b> de ${fmtN(goal)}.</p>` : '';
    list = `<div class="wsched"><div class="wsched-h"><span>Tomas de hoy</span><button class="btn ghost wlink" data-a="water-all">${open ? 'Ocultar' : 'Ver todas'} (${slots.length})</button></div><div class="wslots">${shown}</div>${short}</div>`;
  }
  return `<section class="sec"><div class="sec-h"><span class="dot" style="--c:var(--tarde)"></span>Agua</div>${alerts}<div class="card" style="${alerts ? 'margin-top:8px' : ''}"><div class="row"><div class="grow"><div class="water-big">${fmtN(total)} <span class="muted small" style="font-weight:600">/ ${fmtN(goal)} ml</span></div></div></div><div class="bar" style="--c:var(--tarde);margin-top:10px"><i style="width:${Math.min(100, (total / goal) * 100)}%"></i></div><p class="water-rule">${ico('alert', 'width="16" height="16"')}No tomes más de ${fmtN(mx)} ml en 1 hora</p>${list}<div class="btns"><button class="btn blue" data-a="water" data-v="250">+250</button><button class="btn blue" data-a="water" data-v="500">+500</button><button class="btn blue" data-a="water-custom">Otro</button><button class="btn" data-a="water-undo" ${entries.length ? '' : 'disabled style="opacity:.4"'} aria-label="Deshacer último">${ico('undo')}</button></div><div class="btns" style="margin-top:8px"><button class="btn ghost block" data-a="water-sched">${ico('edit')}Editar horario</button></div></div></section>`;
}

function schedPreview(f) {
  const cfg = S.getConfig(), mx = cfg.waterMaxPerHourMl || 500;
  const sch = { start: f.start.value, end: f.end.value, intervalMin: Math.round(Number(f.intervalMin.value)), doseMl: Math.round(Number(f.doseMl.value)) };
  const err = S.validateWaterSchedule(sch, mx);
  const box = f.querySelector('#schedPrev'), btn = f.querySelector('[type=submit]');
  if (err) { box.innerHTML = alertBox(esc(err), 'bad'); btn.disabled = true; btn.style.opacity = '.4'; return null; }
  btn.disabled = false; btn.style.opacity = '';
  const { slots, reach, goal } = S.waterSlots({ ...cfg, waterSchedule: sch });
  const chips = slots.map((s) => `<span class="tag">${S.fmtMin(s.min)} · ${fmtN(s.ml)}</span>`).join(' ');
  box.innerHTML = `<div class="small muted" style="margin-bottom:6px">${slots.length} tomas · ${reach >= goal ? `llegas a la meta de ${fmtN(goal)} ml` : `con este horario llegas a <b>${fmtN(reach)} ml</b> de ${fmtN(goal)}`}</div><div class="wchips">${chips}</div>`;
  return sch;
}
function schedSheet() {
  const s = S.getConfig().waterSchedule;
  openSheet(`<h2>Horario de agua</h2><form id="schedForm"><div class="time-grid"><label class="fld"><span>Inicio</span><input class="inp" name="start" type="time" required value="${esc(s.start)}"></label><label class="fld"><span>Fin</span><input class="inp" name="end" type="time" required value="${esc(s.end)}"></label><label class="fld"><span>Intervalo (min)</span><input class="inp" name="intervalMin" type="number" inputmode="numeric" min="15" step="5" required value="${esc(s.intervalMin)}"></label><label class="fld"><span>ml por toma</span><input class="inp" name="doseMl" type="number" inputmode="numeric" min="50" step="50" required value="${esc(s.doseMl)}"></label></div><p class="tiny">No tomes más de ${fmtN(S.getConfig().waterMaxPerHourMl || 500)} ml en 1 hora.</p><div id="schedPrev"></div><div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button></div></form>`);
  schedPreview($('#schedForm'));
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
  <section class="sec"><div class="sec-h">Hábitos de la semana</div><div class="card" style="padding-top:4px;padding-bottom:4px">${rows || '<p class="muted small" style="padding:10px 0">Aún no hay datos.</p>'}</div></section>`;
}

// ---------- vista HÁBITOS ----------
function viewHabitos() {
  if (ui.habSub === 'all') return viewTodo();
  const cfg = S.getConfig();
  const li = (h, i) => `<div class="li ${h.archived ? 'arch' : ''}"><button class="nm" data-a="edit-habit" data-id="${esc(h.id)}"><b>${esc(h.name)}</b><small>${BLOCKS.find((b) => b.id === h.block)?.name || ''} · ${esc(S.freqText(h))}${h.timesPerDay > 1 ? ' · ' + h.timesPerDay + ' veces' : ''}${h.optional ? ' · opcional' : ''}${h.archived ? ' · archivado' : ''}</small></button><button class="icobtn" data-a="hab-up" data-i="${i}" aria-label="Subir" ${i === 0 ? 'disabled' : ''}>${ico('up')}</button><button class="icobtn" data-a="hab-down" data-i="${i}" aria-label="Bajar" ${i === cfg.habits.length - 1 ? 'disabled' : ''}>${ico('down')}</button></div>`;
  const hs = BLOCKS.map((b) => {
    const items = cfg.habits.map((h, i) => ({ h, i })).filter(({ h }) => h.block === b.id);
    if (!items.length) return '';
    return `<section class="sec"><div class="sec-h"><span class="dot" style="--c:${b.color}"></span>${b.name}</div>${items.map(({ h, i }) => li(h, i)).join('')}</section>`;
  }).join('');
  const ms = cfg.meals.map((m, i) => `<div class="li"><button class="nm" data-a="edit-meal" data-id="${esc(m.id)}"><b>${esc(m.name)}</b><small>${m.kcal ? fmtN(m.kcal) + ' kcal' : 'sin kcal'}${m.optional ? ' · opcional' : ''}${m.note ? ' · ' + esc(m.note) : ''}</small></button><button class="icobtn" data-a="meal-up" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Subir">${ico('up')}</button><button class="icobtn" data-a="meal-down" data-i="${i}" ${i === cfg.meals.length - 1 ? 'disabled' : ''} aria-label="Bajar">${ico('down')}</button></div>`).join('');
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Editar</div><h1 class="hdr-title">Hábitos y comidas</h1></div></header>
  <div class="btns" style="margin-top:0"><button class="btn pri" data-a="add-habit">${ico('plus')}Nuevo hábito</button><button class="btn" data-a="all">${ico('list')}Ver todas mis cosas</button></div>
  ${hs}
  <section class="sec"><div class="sec-h"><span class="dot" style="--c:var(--ok)"></span>Comidas</div>${ms}<div class="btns"><button class="btn" data-a="add-meal">${ico('plus')}Nueva comida</button></div></section>`;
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
  parts.push(grp('Comidas', 'var(--ok)', cfg.meals.map((m) => `<li><div>${esc(m.name)}${m.optional ? '<span class="tag">opc.</span>' : ''}</div><span>${m.kcal ? fmtN(m.kcal) + ' kcal' : 'sin kcal'}</span></li>`)));
  parts.push(grp('Archivados', 'var(--text-3)', cfg.habits.filter((h) => h.archived).map(hli)));
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Todo en un lugar</div><h1 class="hdr-title">Todas mis cosas</h1></div></header><button class="btn" data-a="all-back">${ico('left')}Volver</button>${parts.join('')}`;
}

// ---------- vista AJUSTES ----------
function viewAjustes() {
  const cfg = S.getConfig(), info = sync.getSyncInfo();
  const stTxt = !info.configured ? 'Modo solo local (sin sincronizar).' : info.status === 'busy' ? 'Sincronizando…' : info.lastError ? `Error: ${info.lastError}` : info.lastOk ? `Última sincronización: ${new Date(info.lastOk).toLocaleString('es-PE')}` : 'Conectado, aún sin sincronizar.';
  const stCls = !info.configured ? '' : info.status === 'busy' ? 'busy' : info.lastError ? 'err' : info.lastOk ? 'ok' : '';
  const num = (label, id, val, step = 1) => `<label class="fld"><span>${label}</span><input class="inp" type="number" inputmode="numeric" min="0" step="${step}" data-c="cfg" data-f="${id}" value="${esc(val)}"></label>`;
  const tm = (label, id, val) => `<label class="fld"><span>${label}</span><input class="inp" type="time" data-c="cfg" data-f="${id}" value="${esc(val)}"></label>`;
  return `<header class="hdr"><div class="hdr-text"><div class="hdr-eyebrow">Configuración</div><h1 class="hdr-title">Ajustes</h1></div></header>
  <section class="sec"><div class="sec-h">${ico('cloud', 'width="16" height="16"')}Sincronizar con Google Sheets</div><div class="card"><form id="syncForm"><input type="text" name="username" value="rutina-app" autocomplete="username" hidden><label class="fld"><span>Clave</span><div class="pw-wrap"><input class="inp" name="key" type="password" autocomplete="current-password" placeholder="Pega tu clave aquí" value="${esc(info.key)}"><button class="pw-eye" type="button" data-a="pw-toggle" aria-label="Mostrar clave">${ico('eye', 'width="20" height="20"')}</button></div></label><details style="margin-top:10px"><summary class="tiny">Avanzado: URL del Apps Script</summary><label class="fld" style="margin-top:8px"><span>URL (termina en /exec)</span><input class="inp" name="url" type="url" inputmode="url" value="${esc(info.url)}"></label></details><div class="btns"><button class="btn pri" type="submit">Guardar</button><button class="btn" type="button" data-a="sync-test">Probar conexión</button><button class="btn" type="button" data-a="sync-now">Sincronizar ahora</button></div></form><div class="status ${stCls}"><i></i><span>${esc(stTxt)}</span></div>${info.configured && info.pending ? `<p class="tiny" style="margin-top:6px">${info.pending} cambio(s) pendiente(s) de enviar.</p>` : ''}</div><p class="tiny" style="margin:8px 2px 0">La clave se guarda en este dispositivo. Si Chrome te ofrece guardarla, acepta: así en tus otros dispositivos se rellena sola.</p></section>
  <section class="sec"><div class="sec-h">Metas</div><div class="card"><div class="time-grid">${num('Agua al día (ml)', 'waterGoalMl', cfg.waterGoalMl, 50)}${num('Máx. ml por hora', 'waterMaxPerHourMl', cfg.waterMaxPerHourMl, 50)}${num('Meta de kcal', 'kcalGoal', cfg.kcalGoal, 50)}${num('Melatonina: noches seguidas', 'melatonin.maxConsecutive', cfg.melatonin.maxConsecutive)}</div></div></section>
  <section class="sec"><div class="sec-h">Horario de sueño</div><div class="card"><div class="time-grid">${tm('Despertar desde', 'sleep.wakeFrom', cfg.sleep.wakeFrom)}${tm('Despertar hasta', 'sleep.wakeTo', cfg.sleep.wakeTo)}${tm('Dormir desde', 'sleep.bedFrom', cfg.sleep.bedFrom)}${tm('Dormir hasta', 'sleep.bedTo', cfg.sleep.bedTo)}</div></div></section>
  <section class="sec"><div class="sec-h">Copia de seguridad</div><div class="card"><div class="btns" style="margin-top:0"><button class="btn" data-a="export">Exportar JSON</button><button class="btn" data-a="import">Importar JSON</button></div><input type="file" id="impFile" accept="application/json,.json" class="hide"><p class="tiny" style="margin-top:8px">Importar reemplaza los datos de este dispositivo.</p></div></section>
  <p class="foot">Rutina diaria · tus datos viven en este dispositivo</p>`;
}

// ---------- hojas (editores) ----------
let sheetEl = null;
function openSheet(html) {
  closeSheet();
  sheetEl = document.createElement('div'); sheetEl.className = 'scrim';
  sheetEl.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  sheetEl.addEventListener('click', (e) => { if (e.target === sheetEl) closeSheet(); });
  document.body.appendChild(sheetEl);
  const f = sheetEl.querySelector('input:not([type=checkbox]):not([type=radio])'); if (f && f.type !== 'time') setTimeout(() => f.focus(), 50);
}
function closeSheet() { if (sheetEl) { sheetEl.remove(); sheetEl = null; } }

function habitSheet(id) {
  const cfg = S.getConfig();
  const h = id ? cfg.habits.find((x) => x.id === id) : { id: '', name: '', block: 'manana', icon: 'star', optional: false, freq: { type: 'daily' }, timesPerDay: 1, archived: false };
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
      <option value="everyN" ${f.type === 'everyN' ? 'selected' : ''}>Cada N días</option></select></label>
    <div class="fld ${f.type === 'weekdays' ? '' : 'hide'}" data-show="weekdays"><span>Qué días</span><div class="days">${order.map((d) => `<label><input type="checkbox" name="day" value="${d}" ${days.includes(d) ? 'checked' : ''}><span>${DAYS[d]}</span></label>`).join('')}</div></div>
    <label class="fld ${f.type === 'perWeek' || f.type === 'everyN' ? '' : 'hide'}" data-show="n"><span>N</span><input class="inp" name="n" type="number" inputmode="numeric" min="1" max="30" value="${esc(f.n || 1)}"></label>
    <label class="fld"><span>Veces al día</span><input class="inp" name="times" type="number" inputmode="numeric" min="1" max="20" value="${esc(h.timesPerDay || 1)}"></label>
    <label class="chkline"><input type="checkbox" name="optional" ${h.optional ? 'checked' : ''}>Es opcional</label>
    <label class="chkline"><input type="checkbox" name="archived" ${h.archived ? 'checked' : ''}>Archivado (oculto en Hoy)</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button>${id ? '<button class="btn danger" type="button" data-a="del-habit" data-id="' + esc(id) + '">Borrar</button>' : ''}</div></form>`);
}

function mealSheet(id) {
  const m = id ? S.getConfig().meals.find((x) => x.id === id) : { id: '', name: '', kcal: 0, protein: 0, carbs: 0, fat: 0, optional: false, addsToTotal: true, note: '' };
  if (!m) return;
  const num = (l, n, v) => `<label class="fld"><span>${l}</span><input class="inp" name="${n}" type="number" inputmode="decimal" min="0" step="any" value="${esc(v || 0)}"></label>`;
  openSheet(`<h2>${id ? 'Editar comida' : 'Nueva comida'}</h2><form id="mealForm" data-id="${esc(id || '')}">
    <label class="fld"><span>Nombre</span><input class="inp" name="name" required maxlength="80" value="${esc(m.name)}"></label>
    <div class="time-grid">${num('Calorías (kcal)', 'kcal', m.kcal)}${num('Proteína (g)', 'protein', m.protein)}${num('Carbohidratos (g)', 'carbs', m.carbs)}${num('Grasa (g)', 'fat', m.fat)}</div>
    <label class="fld"><span>Nota (ej. estimado, por completar)</span><input class="inp" name="note" maxlength="30" value="${esc(m.note || '')}"></label>
    <label class="chkline"><input type="checkbox" name="optional" ${m.optional ? 'checked' : ''}>Es opcional (suma al total, no resta)</label>
    <div class="btns"><button class="btn pri" type="submit" style="flex:1">Guardar</button><button class="btn" type="button" data-a="close">Cancelar</button>${id ? '<button class="btn danger" type="button" data-a="del-meal" data-id="' + esc(id) + '">Borrar</button>' : ''}</div></form>`);
}

function waterSheet() {
  openSheet(`<h2>Agua personalizada</h2><form id="waterForm"><label class="fld"><span>Mililitros</span><input class="inp" name="ml" type="number" inputmode="numeric" min="1" max="3000" step="10" required placeholder="330"></label><div class="btns"><button class="btn pri" type="submit" style="flex:1">Añadir</button><button class="btn" type="button" data-a="close">Cancelar</button></div></form>`);
}

// ---------- acciones ----------
function addWater(ml) {
  const k = ui.date, isToday = k === S.todayKey();
  const t = isToday ? new Date().toISOString() : new Date(S.parseKey(k).setHours(12, 0, 0, 0)).toISOString();
  S.updateDay(k, (d) => { d.water = d.water || []; d.water.push({ t, ml }); });
  if (isToday) {
    const mx = S.getConfig().waterMaxPerHourMl || 500;
    if (S.waterLastHour(k) > mx) { const ok = S.waterNextOk(k, mx); toast(`Ojo: pasaste ${mx} ml en 1 hora.${ok ? ' Vuelve a tomar desde las ' + S.fmtMin(ok.getHours() * 60 + ok.getMinutes()) + '.' : ''}`); }
  }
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
      S.updateDay(k, (d) => { d.meals = d.meals || {}; const m = d.meals[id] || { prepared: false, eaten: false }; m[f] = !m[f]; d.meals[id] = m; }); break;
    }
    case 'water': addWater(Number(el.dataset.v)); break;
    case 'water-custom': waterSheet(); break;
    case 'water-all': ui.waterAll = !ui.waterAll; render(); break;
    case 'water-sched': schedSheet(); break;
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
    case 'close': closeSheet(); break;
    case 'hab-up': case 'hab-down': S.updateConfig((c) => move(c.habits, Number(el.dataset.i), a === 'hab-up' ? -1 : 1)); break;
    case 'meal-up': case 'meal-down': S.updateConfig((c) => move(c.meals, Number(el.dataset.i), a === 'meal-up' ? -1 : 1)); break;
    case 'del-habit': if (confirm('¿Borrar este hábito? Su historial deja de mostrarse. Si solo quieres ocultarlo, mejor archívalo.')) { S.updateConfig((c) => { c.habits = c.habits.filter((h) => h.id !== id); }); closeSheet(); } break;
    case 'del-meal': if (confirm('¿Borrar esta comida?')) { S.updateConfig((c) => { c.meals = c.meals.filter((m) => m.id !== id); }); closeSheet(); } break;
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
  if (t.id === 'ftype') { const v = t.value; const f = t.closest('form'); f.querySelector('[data-show=weekdays]').classList.toggle('hide', v !== 'weekdays'); f.querySelector('[data-show=n]').classList.toggle('hide', !(v === 'perWeek' || v === 'everyN')); return; }
  if (t.id === 'impFile') {
    const file = t.files && t.files[0]; if (!file) return;
    const rd = new FileReader();
    rd.onload = () => { try { if (confirm('Esto reemplaza los datos de este dispositivo. ¿Continuar?')) { S.importJSON(String(rd.result)); toast('Datos importados.'); } } catch (err) { toast(err.message || 'Archivo no válido.'); } t.value = ''; };
    rd.readAsText(file); return;
  }
  if (!c) return;
  if (c === 'sleep-bed' || c === 'sleep-wake') { S.updateDay(k, (d) => { d.sleep = d.sleep || {}; d.sleep[c === 'sleep-bed' ? 'bed' : 'wake'] = t.value; }); t.blur(); render(); return; }
  if (c === 'cfg') {
    const path = t.dataset.f.split('.'), isTime = t.type === 'time';
    const val = isTime ? t.value : Math.max(0, Number(t.value) || 0);
    S.updateConfig((cfg) => { let o = cfg; for (let i = 0; i < path.length - 1; i++) o = o[path[i]]; o[path[path.length - 1]] = val; });
  }
}

function onSubmit(e) {
  const f = e.target; e.preventDefault();
  if (f.id === 'syncForm') { saveSyncForm(); toast(sync.isConfigured() ? 'Guardado.' : 'Guardado (modo solo local).'); if (sync.isConfigured()) sync.syncNow(); render(); return; }
  if (f.id === 'schedForm') {
    const sch = schedPreview(f); if (!sch) return;
    S.updateConfig((c) => { c.waterSchedule = sch; }); closeSheet(); toast('Horario guardado.'); return;
  }
  if (f.id === 'waterForm') { const ml = Math.round(Number(f.ml.value)); if (ml > 0) { addWater(ml); closeSheet(); } return; }
  if (f.id === 'habForm') {
    const id = f.dataset.id, fd = new FormData(f), ftype = fd.get('ftype');
    const n = Math.max(1, Math.min(30, Number(fd.get('n')) || 1));
    let freq = { type: 'daily' };
    if (ftype === 'weekdays') { const days = fd.getAll('day').map(Number); freq = { type: 'weekdays', days: days.length ? days : [1, 2, 3, 4, 5, 6, 0] }; }
    else if (ftype === 'perWeek' || ftype === 'everyN') freq = { type: ftype, n };
    const data = { name: String(fd.get('name')).trim() || 'Sin nombre', block: fd.get('block'), icon: fd.get('icon') || 'star', optional: fd.has('optional'), archived: fd.has('archived'), timesPerDay: Math.max(1, Math.min(20, Number(fd.get('times')) || 1)), freq };
    S.updateConfig((c) => { if (id) { const h = c.habits.find((x) => x.id === id); if (h) Object.assign(h, data); } else c.habits.push({ id: uid(), ...data }); });
    closeSheet(); return;
  }
  if (f.id === 'mealForm') {
    const id = f.dataset.id, fd = new FormData(f), g = (k) => Math.max(0, Number(fd.get(k)) || 0);
    const data = { name: String(fd.get('name')).trim() || 'Sin nombre', kcal: g('kcal'), protein: g('protein'), carbs: g('carbs'), fat: g('fat'), note: String(fd.get('note') || '').trim(), optional: fd.has('optional'), addsToTotal: true };
    S.updateConfig((c) => { if (id) { const m = c.meals.find((x) => x.id === id); if (m) Object.assign(m, data); } else c.meals.push({ id: uid(), ...data }); });
    closeSheet();
  }
}

// ---------- render ----------
const TABS = [
  { id: 'hoy', name: 'Hoy', icon: 'today' },
  { id: 'semana', name: 'Semana', icon: 'cal' },
  { id: 'habitos', name: 'Hábitos', icon: 'list' },
  { id: 'ajustes', name: 'Ajustes', icon: 'gear' },
];
function renderNav() {
  $('#nav').innerHTML = `<div class="nav-in">${TABS.map((t) => `<button class="tab ${ui.tab === t.id ? 'on' : ''}" data-tab="${t.id}" aria-current="${ui.tab === t.id ? 'page' : 'false'}">${ico(t.icon)}<span>${t.name}</span></button>`).join('')}</div>`;
}
function render() {
  const app = $('#app'); if (!app) return;
  let html = '';
  try {
    html = ui.tab === 'hoy' ? viewHoy() : ui.tab === 'semana' ? viewSemana() : ui.tab === 'habitos' ? viewHabitos() : viewAjustes();
  } catch (err) { console.warn('render', err); html = '<p style="padding:24px">Algo salió mal al mostrar esta pantalla.</p>'; }
  app.innerHTML = html;
  renderNav();
  ui.pop = null;
}

function setTab(t) {
  if (t === 'hoy' && ui.tab === 'hoy') { ui.date = S.todayKey(); ui.followToday = true; }
  if (t === 'hoy' && ui.tab !== 'hoy' && ui.followToday) ui.date = S.todayKey();
  if (t === 'habitos') ui.habSub = 'list';
  if (t === 'semana') ui.weekAnchor = ui.date;
  ui.tab = t; render(); window.scrollTo(0, 0);
}

function init() {
  S.init(); sync.loadSync();
  ui.date = S.todayKey();
  document.addEventListener('click', (e) => { const tab = e.target.closest('[data-tab]'); if (tab) { setTab(tab.dataset.tab); return; } onClick(e); });
  document.addEventListener('change', onChange);
  document.addEventListener('submit', onSubmit);
  document.addEventListener('input', (e) => { const f = e.target.closest && e.target.closest('#schedForm'); if (f) schedPreview(f); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
  S.subscribe((kind) => { if (!isEditing()) render(); if (kind !== 'remote') sync.schedule(); });
  sync.onStatus(() => { if (ui.tab === 'ajustes' && !isEditing()) render(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { rollDay(); sync.syncNow(); } });
  window.addEventListener('focus', () => { rollDay(); sync.syncNow(); });
  window.addEventListener('online', () => sync.syncNow());
  setInterval(() => { rollDay(); if (ui.tab === 'hoy' && !sheetEl && !isEditing()) render(); }, 60000);
  render();
  sync.syncNow();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
function isEditing() { const a = document.activeElement; return !!a && (a.tagName === 'INPUT' || a.tagName === 'SELECT' || a.tagName === 'TEXTAREA') && !!a.closest('#app'); }
function rollDay() { if (ui.followToday && ui.date !== S.todayKey()) { ui.date = S.todayKey(); render(); } }

init();
