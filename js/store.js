// Estado, localStorage, fechas locales, cola de sincronización y cálculos de la rutina.
import { defaultConfig } from './defaults.js';
import * as F from './food.js';
import * as SP from './supps.js';
import { migrateSleep } from './sleep.js';

const KEY = 'rutina:v1';
const QKEY = 'rutina:queue';

// ---------- localStorage seguro ----------
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }

// ---------- fechas (siempre hora LOCAL) ----------
const p2 = (n) => String(n).padStart(2, '0');
export function dateKey(d = new Date()) { return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; }
export function todayKey() { return dateKey(new Date()); }
export function parseKey(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12, 0, 0); }
export function addDays(k, n) { const d = parseKey(k); d.setDate(d.getDate() + n); return dateKey(d); }
export function weekStart(k) { const d = parseKey(k); const dow = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dow); return dateKey(d); }
export function dow(k) { return parseKey(k).getDay(); } // 0 = domingo
export function toMin(hm) { if (!hm || !/^\d{1,2}:\d{2}$/.test(hm)) return null; const [h, m] = hm.split(':').map(Number); return h * 60 + m; }
export function fmtMin(m) { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${p2(Math.floor(m / 60))}:${p2(m % 60)}`; }
export function nowMin() { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
export function sleepMinutes(bed, wake) {
  const b = toMin(bed), w = toMin(wake);
  if (b == null || w == null) return null;
  let d = w - b; if (d <= 0) d += 1440; return d;
}
export function fmtDur(min) { const h = Math.floor(min / 60), m = Math.round(min % 60); return m ? `${h} h ${m} min` : `${h} h`; }

// ---------- estado ----------
let state = null;
let queue = new Set();
const listeners = new Set();
let saveTimer = null;

function blankDay() { return { habits: {}, meals: {}, water: [], sleep: null, melatonin: null, skipped: false, gym: null, supps: {}, caffeine: [], hidden: {}, steps: null, updatedAt: 0 }; }

function normalize(s) {
  const def = defaultConfig();
  const out = { config: { ...def, ...(s && s.config ? s.config : {}) }, days: (s && s.days) || {}, meta: { updatedAt: 0, configUpdatedAt: 0, ...((s && s.meta) || {}) } };
  out.config.sleep = { ...def.sleep, ...(out.config.sleep || {}) };
  out.config.melatonin = { ...def.melatonin, ...(out.config.melatonin || {}) };
  out.config.waterSchedule = { ...def.waterSchedule, ...(out.config.waterSchedule || {}) };
  if (!Array.isArray(out.config.habits)) out.config.habits = def.habits;
  const srcCfg = s && s.config ? s.config : null, fresh = !srcCfg, mig = { ...((srcCfg && srcCfg.mig) || {}) };
  // migraciones del lote 2 (una sola vez, sin pisar lo del usuario)
  if (!fresh && !mig.lote2) {
    const hb = out.config.habits;
    if (!hb.some((x) => x && x.id === 'lavar-cara-noche')) {
      const night = def.habits.find((x) => x.id === 'lavar-cara-noche');
      const at = hb.findIndex((x) => x && x.id === 'retinol');
      if (at >= 0) hb.splice(at, 0, { ...night }); else hb.push({ ...night });
    }
    const m = hb.find((x) => x && x.id === 'lavar-cara');
    if (m && m.name === 'Lavar cara (CeraVe)') m.name = 'Lavar cara (CeraVe) mañana';
  }
  // migraciones del lote 2B (una sola vez): agua 3300 ml y dormir 23:00 si seguían en los valores viejos
  if (!fresh && !mig.loteB) {
    if (Number(out.config.waterGoalMl) === 3000) out.config.waterGoalMl = 3300;
    if (out.config.sleep.bedFrom === '22:30') out.config.sleep.bedFrom = '23:00';
  }
  mig.loteB = true;
  out.config.habits = out.config.habits.map((x) => (x && x.fasting === undefined && x.id === 'hipopresivos' ? { ...x, fasting: true } : x));
  out.config.showMelatonin = out.config.showMelatonin !== false;
  out.config.ui = F.normalizeUi(srcCfg && srcCfg.ui);
  // comidas: alimentos, recetas, tiempos y metas (migra las comidas viejas sin pisar lo del usuario)
  if (!Array.isArray(out.config.foods)) out.config.foods = def.foods;
  if (!Array.isArray(out.config.recipes)) out.config.recipes = def.recipes;
  out.config.foods = F.migrateFoods(out.config.foods);
  out.config.meals = F.migrateMeals(out.config.meals);
  out.config.goals = F.migrateGoals(s && s.config ? s.config : {});
  delete out.config.kcalGoal;
  out.config.hoyLayout = F.normalizeLayout(out.config.hoyLayout);
  out.config.supplements = SP.normalizeSupplements(out.config.supplements);
  if (!fresh && !mig.lote2) out.config.supplements = SP.dropUntouchedOld(out.config.supplements, out.days);
  mig.lote2 = true; out.config.mig = mig;
  out.config.caffeine = SP.normalizeCaffeine(out.config.caffeine);
  // gimnasio: mezcla con los valores por defecto sin pisar lo del usuario
  const dg = def.gym, ug = (out.config.gym && typeof out.config.gym === 'object') ? out.config.gym : {}, ur = ug.rotations || {};
  out.config.gym = {
    ...dg, ...ug,
    week: { ...dg.week, ...(ug.week || {}) },
    exercises: Array.isArray(ug.exercises) && ug.exercises.length ? ug.exercises : dg.exercises,
    rotations: { back: { ...dg.rotations.back, ...(ur.back || {}) }, biceps: { ...dg.rotations.biceps, ...(ur.biceps || {}) } },
    military: { ...dg.military, ...(ug.military || {}) },
    optional: { ...dg.optional, ...(ug.optional || {}) },
  };
  // lote 4: ejercicio unilateral ('no' | 'si' | 'opcional'); laterales en polea y bayesian pasan a 'opcional' si no tenían valor
  out.config.gym.uniHint = (out.config.gym.uniHint && typeof out.config.gym.uniHint === 'object') ? out.config.gym.uniHint : {};
  out.config.gym.exercises = out.config.gym.exercises.map((e) => {
    if (!e || ['no', 'si', 'opcional'].includes(e.uni)) return e;
    const nm = String(e.name || '').toLowerCase();
    const opt = (/lateral/.test(nm) && /polea/.test(nm)) || /bayesian/.test(nm);
    return { ...e, uni: opt ? 'opcional' : 'no' };
  });
  // tareas y compras: datos viejos sin estos campos se llenan con los valores por defecto
  if (!Array.isArray(out.config.tasks)) out.config.tasks = def.tasks;
  const us = (out.config.shopping && typeof out.config.shopping === 'object') ? out.config.shopping : {};
  out.config.shopping = { budget: Number(us.budget) || 0, items: Array.isArray(us.items) ? us.items : def.shopping.items };
  // lote 5: sueño por noches (lay = me acosté). Si había bed y no lay, lay = bed.
  for (const k of Object.keys(out.days)) { const d = out.days[k]; if (d && d.sleep) migrateSleep(d.sleep); }
  return out;
}

export function init() {
  let parsed = null;
  try { const raw = lsGet(KEY); if (raw) parsed = JSON.parse(raw); } catch (e) { parsed = null; }
  state = normalize(parsed);
  try { const q = lsGet(QKEY); if (q) queue = new Set(JSON.parse(q)); } catch (e) { queue = new Set(); }
  return state;
}

function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { lsSet(KEY, JSON.stringify(state)); lsSet(QKEY, JSON.stringify([...queue])); }, 60);
}
function emit(kind = 'local') { persist(); listeners.forEach((fn) => { try { fn(kind); } catch (e) { /* noop */ } }); }
export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export function getState() { return state; }
export function getConfig() { return state.config; }
export function getDay(k) { return state.days[k] || blankDay(); }
export function hasDay(k) { return !!state.days[k]; }

export function updateDay(k, fn) {
  if (!state.days[k]) state.days[k] = blankDay();
  const day = state.days[k];
  fn(day);
  day.updatedAt = Date.now();
  queue.add('day:' + k);
  state.meta.updatedAt = day.updatedAt;
  emit();
}
export function updateConfig(fn) {
  fn(state.config);
  state.meta.configUpdatedAt = Date.now();
  state.meta.updatedAt = state.meta.configUpdatedAt;
  queue.add('config');
  emit();
}

// ---------- sincronización: filas ----------
export function pendingRows() {
  const rows = [];
  for (const id of queue) {
    if (id === 'config') rows.push({ id, json: JSON.stringify(state.config), updatedAt: state.meta.configUpdatedAt || Date.now() });
    else if (id.startsWith('day:')) { const d = state.days[id.slice(4)]; if (d) rows.push({ id, json: JSON.stringify(d), updatedAt: d.updatedAt || Date.now() }); }
  }
  return rows;
}
export function ackPushed(rows) {
  for (const r of rows) {
    let cur = 0;
    if (r.id === 'config') cur = state.meta.configUpdatedAt || 0;
    else if (r.id.startsWith('day:')) cur = (state.days[r.id.slice(4)] || {}).updatedAt || 0;
    if (cur <= r.updatedAt) queue.delete(r.id);
  }
  persist();
}
export function pendingCount() { return queue.size; }
export function applyRows(rows) {
  let changed = false;
  for (const r of rows || []) {
    let data; try { data = JSON.parse(r.json); } catch (e) { continue; }
    const ts = Number(r.updatedAt) || 0;
    if (r.id === 'config') {
      if (ts > (state.meta.configUpdatedAt || 0)) {
        state.config = normalize({ config: data }).config;
        state.meta.configUpdatedAt = ts; queue.delete('config'); changed = true;
      }
    } else if (r.id && r.id.startsWith('steps:')) {
      // Pasos enviados por el atajo del iPhone (fila aparte para no chocar con el día).
      const k = r.id.slice(6), n = Math.round(Number(data && data.steps));
      state.meta.stepsTs = state.meta.stepsTs || {};
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && isFinite(n) && n >= 0 && ts > (state.meta.stepsTs[k] || 0)) {
        state.meta.stepsTs[k] = ts;
        const goal = (state.config.goals && state.config.goals.steps) || 8000;
        const d = { ...blankDay(), ...(state.days[k] || {}) };
        d.steps = n; d.habits = { ...(d.habits || {}) };
        if (n >= goal) { d.habits.pasos = Math.max(1, d.habits.pasos || 0); d.stepsAuto = true; }
        else if (d.stepsAuto) { d.habits.pasos = 0; d.stepsAuto = false; }
        const now = Date.now(); d.updatedAt = now; state.days[k] = d;
        queue.add('day:' + k); state.meta.updatedAt = now; changed = true;
      }
    } else if (r.id && r.id.startsWith('day:')) {
      const k = r.id.slice(4);
      const cur = state.days[k];
      if (!cur || ts > (cur.updatedAt || 0)) { state.days[k] = { ...blankDay(), ...data, updatedAt: ts }; queue.delete(r.id); changed = true; }
    }
  }
  if (changed) emit('remote');
  return changed;
}

// Deshacer del comando por voz: vuelve a poner el día y la config como estaban (con marca nueva para que se sincronice).
export function restore(k, dayData, cfgData) {
  const now = Date.now();
  if (dayData === null) { delete state.days[k]; queue.delete('day:' + k); }
  else if (dayData) { state.days[k] = { ...blankDay(), ...dayData, updatedAt: now }; queue.add('day:' + k); state.meta.updatedAt = now; }
  if (cfgData) { state.config = normalize({ config: cfgData, days: state.days }).config; state.meta.configUpdatedAt = now; state.meta.updatedAt = now; queue.add('config'); }
  emit();
}

// ---------- exportar / importar ----------
export function exportJSON() { return JSON.stringify({ app: 'rutina', version: 1, exportedAt: new Date().toISOString(), config: state.config, days: state.days, meta: state.meta }, null, 2); }
export function importJSON(text) {
  const data = JSON.parse(text);
  if (!data || typeof data !== 'object' || !data.config || !data.days) throw new Error('El archivo no parece una copia de Rutina diaria.');
  state = normalize(data);
  const now = Date.now();
  state.meta.configUpdatedAt = now; queue = new Set(['config']);
  for (const k of Object.keys(state.days)) { state.days[k].updatedAt = now; queue.add('day:' + k); }
  emit();
}

// ---------- lógica de hábitos ----------
export function activeHabits() { return state.config.habits.filter((h) => !h.archived); }
export function hiddenToday(k) { return getDay(k).hidden || {}; }
// Ayunas roto: ese día ya hay una comida marcada o una bebida con azúcar.
// Motivo: 'meal' (comida marcada), 'sugar' (bebida con azúcar/calorías) o null. La cafeína sola no rompe el ayuno.
export function fastReason(k) {
  const d = getDay(k);
  if (state.config.meals.some((m) => mealState(k, m.id).eaten)) return 'meal';
  if (Array.isArray(d.caffeine) && d.caffeine.some((e) => { const dr = e && e.drink ? SP.drinkById(state.config, e.drink) : null; return !!(dr && dr.sugar); })) return 'sugar';
  return null;
}
export function fastBroken(k) { return fastReason(k) !== null; }
// Hábito "en ayunas" que ya no se pudo hacer ese día (no cuenta como pendiente).
export function fastBlocked(h, k) { return !!h.fasting && habitCount(h, k) === 0 && fastBroken(k); }
// Días que quedan de la semana (lun-dom), contando k.
export function daysLeftInWeek(k) { return 7 - ((dow(k) + 6) % 7); }
export function habitCount(h, k) { return (getDay(k).habits || {})[h.id] || 0; }
export function perWeekDone(h, k) {
  const s = weekStart(k); let n = 0;
  for (let i = 0; i < 7; i++) if (habitCount(h, addDays(s, i)) > 0) n++;
  return n;
}
export function habitDue(h, k) {
  const f = h.freq || { type: 'daily' };
  if (f.type === 'weekdays') return (f.days || []).includes(dow(k));
  if (f.type === 'everyN') {
    const n = Math.max(1, f.n || 1);
    for (let i = 1; i < n; i++) if (habitCount(h, addDays(k, -i)) > 0) return false;
    return true;
  }
  return true; // daily y perWeek
}
// Hábitos que se muestran ese día (los hechos se muestran aunque ya no "toquen").
export function habitsForDay(k) {
  const hid = hiddenToday(k);
  return activeHabits().filter((h) => !hid[h.id] && (habitDue(h, k) || habitCount(h, k) > 0));
}
export function habitIsDone(h, k) { return habitCount(h, k) >= Math.max(1, h.timesPerDay || 1); }
export function freqText(h) {
  const f = h.freq || { type: 'daily' };
  const names = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  if (f.type === 'weekdays') return (f.days || []).map((d) => names[d]).join(' · ') || 'sin días';
  if (f.type === 'perWeek') return `${f.n || 1} ${(f.n || 1) === 1 ? 'vez' : 'veces'} por semana`;
  if (f.type === 'everyN') return (f.n || 1) === 1 ? 'todos los días' : (f.n === 2 ? 'interdiario (cada 2 días)' : `cada ${f.n} días`);
  return 'todos los días';
}

// ---------- agua ----------
export function waterTotal(k) { return (getDay(k).water || []).reduce((a, e) => a + (e.ml || 0), 0); }
export function waterLastHour(k) {
  const lim = Date.now() - 60 * 60 * 1000;
  return (getDay(k).water || []).reduce((a, e) => (new Date(e.t).getTime() >= lim ? a + (e.ml || 0) : a), 0);
}
// Hora a la que se puede volver a tomar sin pasar el máximo por hora (Date), o null si ya se puede.
export function waterNextOk(k, mx) {
  const now = Date.now(), lim = now - 3600000;
  const win = (getDay(k).water || []).map((e) => ({ t: new Date(e.t).getTime(), ml: e.ml || 0 })).filter((e) => e.t >= lim).sort((a, b) => a.t - b.t);
  let sum = win.reduce((a, e) => a + e.ml, 0);
  if (sum < mx) return null;
  for (const e of win) { sum -= e.ml; if (sum < mx) return new Date(e.t + 3600000); }
  return null;
}
// Minutos (del día local) de cada toma real registrada ese día.
export function waterEntryMins(k) { return (getDay(k).water || []).map((e) => { const d = new Date(e.t); return d.getHours() * 60 + d.getMinutes(); }).sort((a, b) => a - b); }

// ---------- comidas ----------
export function mealState(k, id) { const m = ((getDay(k).meals || {})[id]) || {}; return { prepared: false, eaten: false, recipe: null, ...m, extras: Array.isArray(m.extras) ? m.extras : [] }; }
export function dayNutrition(k) { return F.dayTotals(state.config, getDay(k)); }
export function kcalEaten(k) { return dayNutrition(k).eaten.kcal; }

// ---------- progreso del día ----------
export function dayProgress(k) {
  const cfg = state.config; let done = 0, total = 0;
  for (const h of habitsForDay(k)) {
    if (h.optional) continue;
    if ((h.freq || {}).type === 'perWeek' && habitCount(h, k) === 0 && perWeekDone(h, k) >= (h.freq.n || 1)) continue;
    if (fastBlocked(h, k)) continue; // ya comiste: no se pudo, no cuenta como pendiente
    total++; if (habitIsDone(h, k)) done++;
  }
  for (const m of cfg.meals) { if (m.optional) continue; total++; if (mealState(k, m.id).eaten) done++; }
  const sp = SP.suppProgress(cfg, getDay(k)); total += sp.total; done += sp.done;
  total++; done += Math.min(1, waterTotal(k) / (cfg.waterGoalMl || 3300));
  return { pct: total ? Math.round((done / total) * 100) : 0, done, total };
}

// ---------- melatonina ----------
export function melatoninStreak(k) {
  let n = 0;
  for (let i = 1; i <= 7; i++) { if (getDay(addDays(k, -i)).melatonin === true) n++; else break; }
  return n;
}
