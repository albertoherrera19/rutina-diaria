// Gimnasio: lógica pura (sin DOM ni localStorage). Todo recibe `env` para poder probarla en node:
//   env = { gym: config.gym, getDay(k), addDays(k, n), weekStart(k), dow(k), sleepMinutes?(bed, wake), fmtDur?(min) }
// Un día "gym" es: { type, skipped, alloc, military, extras, subs, sets, done }. Días viejos sin `gym` se toleran.

export const LB_TO_KG = 0.45359;
export const EXTRA_GROUP = { abs: 'abs', forearm: 'forearm', calfExtra: 'calf-extra' };
export const EXTRA_NAME = { abs: 'Abs', forearm: 'Antebrazo', calfExtra: 'Pantorrilla extra' };
export const TYPE_NAME = { upper: 'Upper', lower: 'Lower', opt: 'Opcionales', rest: 'Descanso' };

// ---------- peso ----------
export const roundHalf = (x) => Math.round(x * 2) / 2;
export function fmtW(w) { if (w == null || w === '' || !isFinite(Number(w))) return ''; return String(Number(Number(w).toFixed(2))); }
export function convertW(w, from, to) {
  if (w == null || w === '' || from === to) return w;
  const n = Number(w); if (!isFinite(n)) return w;
  return from === 'lb' ? roundHalf(n * LB_TO_KG) : roundHalf(n / LB_TO_KG);
}
export function approx(w, from, to) { return `~${fmtW(convertW(w, from, to))} ${to}`; }

// ---------- sesiones ----------
const isNum = (v) => v != null && v !== '' && isFinite(Number(v));
const pos = (v) => isNum(v) && Number(v) > 0;
export const workRows = (rows) => (Array.isArray(rows) ? rows : []).filter((r) => r && !r.warm && (pos(r.reps) || pos(r.reps2)));
export function hasAnySets(g) {
  if (!g || !g.sets) return false;
  return Object.values(g.sets).some((rows) => workRows(rows).length > 0);
}
export function isSession(g) { return !!(g && !g.skipped && g.type && g.type !== 'rest' && (g.done || hasAnySets(g))); }
const gOf = (env, k) => (env.getDay(k) || {}).gym || null;
const sessionType = (env, k) => { const g = gOf(env, k); return isSession(g) ? g.type : null; };
export function weekKeys(env, k) { const s = env.weekStart(k); return Array.from({ length: 7 }, (_, i) => env.addDays(s, i)); }
const activeEx = (env) => (env.gym.exercises || []).filter((e) => !e.archived);
export const findEx = (env, id) => (env.gym.exercises || []).find((e) => e.id === id) || null;

// Ejercicio activo (con sustituto si hay switch): { key, name, part, kgOnly, sub }
export function activeOf(ex, g) {
  const sid = g && g.subs ? g.subs[ex.id] : null;
  const sub = sid ? (ex.subs || []).find((s) => s.id === sid) : null;
  if (sub) return { key: sub.id, name: sub.name, part: sub.part || ex.part, kgOnly: !!(sub.kgOnly || ex.kgOnly), sub };
  return { key: ex.id, name: ex.name, part: ex.part, kgOnly: !!ex.kgOnly, sub: null };
}
// key de series -> { ex, name, part }
export function keyMap(env) {
  const m = {};
  for (const ex of env.gym.exercises || []) {
    m[ex.id] = { ex, name: ex.name, part: ex.part };
    for (const s of ex.subs || []) m[s.id] = { ex, name: s.name, part: s.part || ex.part };
  }
  return m;
}

// ---------- plan semanal ----------
export function planCounts(env) {
  const w = env.gym.week || {}; let u = 0, l = 0, f = 0;
  for (let d = 0; d < 7; d++) { const v = w[d]; if (v === 'upper') u++; else if (v === 'lower') l++; else if (v === 'free') f++; }
  return { upper: u + Math.ceil(f / 2), lower: l + Math.floor(f / 2), free: f, upperFixed: u, lowerFixed: l };
}
function countDone(env, k) { // sesiones de la semana, sin contar el día k
  let upper = 0, lower = 0;
  for (const d of weekKeys(env, k)) { if (d === k) continue; const t = sessionType(env, d); if (t === 'upper') upper++; else if (t === 'lower') lower++; }
  return { upper, lower };
}
// Avisos de descanso entre días (solo mira los días previos).
export function restWarnings(env, k, type) {
  const out = [];
  if (type === 'upper' && sessionType(env, env.addDays(k, -1)) === 'upper') out.push('Upper seguido: deja 1 día.');
  if (type === 'lower' && (sessionType(env, env.addDays(k, -1)) === 'lower' || sessionType(env, env.addDays(k, -2)) === 'lower')) out.push('Pierna muy seguida: deja 2 días.');
  return out;
}
// Tipo sugerido: { type, free }
export function suggestType(env, k) {
  const v = (env.gym.week || {})[env.dow(k)] || 'rest';
  if (v !== 'free') return { type: v, free: false };
  const pc = planCounts(env), done = countDone(env, k);
  const needU = pc.upper - done.upper, needL = pc.lower - done.lower;
  const uBlock = restWarnings(env, k, 'upper').length > 0, lBlock = restWarnings(env, k, 'lower').length > 0;
  let type;
  if (uBlock && !lBlock) type = 'lower';
  else if (lBlock && !uBlock) type = 'upper';
  else if (needU > needL) type = 'upper';
  else type = 'lower';
  return { type, free: true };
}

// Upper que aún pueden venir DESPUÉS del día k en la semana (según el plan).
export function upperRemainingAfter(env, k) {
  const w = env.gym.week || {}, pc = planCounts(env), keys = weekKeys(env, k);
  let fixedAfter = 0, freeAfter = 0, usedFree = 0;
  for (const d of keys) {
    const v = w[env.dow(d)];
    if (d > k) { if (v === 'upper') fixedAfter++; else if (v === 'free') freeAfter++; }
    else if (d < k && v === 'free' && sessionType(env, d) === 'upper') usedFree++;
  }
  const todayFree = w[env.dow(k)] === 'free' ? 1 : 0; // si hoy es libre y es upper, ocupa un cupo
  const freeUpperSlots = Math.max(0, Math.ceil(pc.free / 2) - usedFree - todayFree);
  return fixedAfter + Math.min(freeAfter, freeUpperSlots);
}

// ---------- rotación (espalda / bíceps) ----------
function priorAllocs(env, k, key, base = k) {
  const out = [];
  for (const d of weekKeys(env, base)) {
    if (d >= k) continue;
    const g = gOf(env, d);
    if (isSession(g) && g.type === 'upper' && g.alloc && g.alloc[key]) out.push(g.alloc[key]);
  }
  return out;
}
const labelOf = (ex) => (ex && (ex.label || ex.name)) || '';
// Reparto de hoy. forceOne = parte que el usuario quiere dejar en la serie "1".
export function rotationFor(env, k, key, forceOne = null) {
  const rot = (env.gym.rotations || {})[key] || { parts: [], pattern: [2, 2, 1] };
  const parts = (rot.parts || []).filter((id) => { const e = findEx(env, id); return e && !e.archived; });
  const pat = rot.pattern && rot.pattern.length ? rot.pattern : [2, 2, 1];
  const hi = Math.max(...pat), lo = Math.min(...pat);
  const prior = priorAllocs(env, k, key);
  const R = upperRemainingAfter(env, k);
  const st = parts.map((id, i) => ({ id, i, got2: prior.some((a) => a[id] >= hi), got1: prior.some((a) => a[id] === lo && lo !== hi), total: prior.reduce((s, a) => s + (a[id] || 0), 0) }));
  const feasible = (p) => !(!p.got2 && R < 1); // si se queda sin su "2" y ya no hay sesiones, no sirve
  let one = null;
  if (parts.length && forceOne && parts.includes(forceOne)) one = forceOne;
  else if (parts.length) {
    // desempate: menos series acumuladas y, a igualdad, la última de la lista (el predicador/dorsal sup suele querer "2")
    const pick = (list) => list.slice().sort((a, b) => a.total - b.total || b.i - a.i)[0];
    const feas = st.filter(feasible);
    const c1 = feas.filter((p) => p.got2 && !p.got1);
    const c2 = feas.filter((p) => !p.got1);
    one = (pick(c1) || pick(c2) || pick(feas) || pick(st)).id;
  }
  const alloc = {};
  for (const p of st) alloc[p.id] = p.id === one ? lo : hi;
  const lackingAfter = st.filter((p) => !p.got2 && alloc[p.id] < hi);
  const warnings = [];
  if (lackingAfter.length && lackingAfter.length > 2 * R) {
    const names = lackingAfter.map((p) => labelOf(findEx(env, p.id))).join(', ');
    warnings.push(`Con este reparto no llegas a 2 series de ${names} esta semana.`);
  }
  const weekly = st.map((p) => { const ok = p.got2 || alloc[p.id] >= hi; return { id: p.id, label: labelOf(findEx(env, p.id)), ok, text: ok ? `${labelOf(findEx(env, p.id))} ✓` : `${labelOf(findEx(env, p.id))}: falta 2 series` }; });
  const total = Object.values(alloc).reduce((s, n) => s + n, 0);
  return { key, parts: st.map((p) => ({ id: p.id, label: labelOf(findEx(env, p.id)), n: alloc[p.id], got2: p.got2 })), one, alloc, warnings, weekly, weeklyText: weekly.map((w) => w.text).join(' · '), total, mustTwo: rot.mustTwo || null, remaining: R };
}
// Reparto efectivo del día: si ya está guardado en el día se respeta; si no, la sugerencia.
export function rotationView(env, k, key, g) {
  const stored = g && g.alloc && g.alloc[key];
  let force = null;
  if (stored) { const lo = Math.min(...Object.values(stored)); const ids = Object.keys(stored).filter((id) => stored[id] === lo); if (ids.length === 1) force = ids[0]; }
  return rotationFor(env, k, key, force);
}
// Estado de la semana completa (para el resumen): qué partes recibieron su "2".
export function rotationWeek(env, weekStartKey, key) {
  const rot = (env.gym.rotations || {})[key] || { parts: [] };
  const end = env.addDays(env.weekStart(weekStartKey), 7);
  const prior = priorAllocs(env, end, key, weekStartKey);
  const hi = Math.max(...(rot.pattern || [2]));
  return (rot.parts || []).filter((id) => { const e = findEx(env, id); return e && !e.archived; }).map((id) => ({ id, label: labelOf(findEx(env, id)), got2: prior.some((a) => a[id] >= hi), sets: prior.reduce((s, a) => s + (a[id] || 0), 0) }));
}

// ---------- press militar ----------
function militaryDone(env, g) {
  if (!isSession(g) || g.type !== 'upper') return false;
  const mil = activeEx(env).filter((e) => e.slot === 'military');
  const withSets = mil.some((e) => [e.id, ...(e.subs || []).map((s) => s.id)].some((id) => workRows(g.sets && g.sets[id]).length > 0));
  return g.military === true ? true : (g.military !== false && withSets);
}
export function militaryState(env, k, g) {
  const need = (env.gym.military && env.gym.military.perWeek) || 2;
  let done = 0;
  for (const d of weekKeys(env, k)) { if (d !== k && militaryDone(env, gOf(env, d))) done++; }
  const remaining = upperRemainingAfter(env, k);
  let status, text;
  if (done >= need) { status = 'done'; text = 'Ya cumpliste (opcional).'; }
  else if (need - done > remaining) { status = 'must'; text = 'Obligatorio hoy.'; }
  else { status = 'opt'; text = 'Opcional hoy.'; }
  const on = g && typeof g.military === 'boolean' ? g.military : status !== 'done';
  return { done, need, remaining, status, text, on };
}

// ---------- opcionales ----------
export function effExtras(g, type) {
  const e = (g && g.extras) || {}, d = type === 'opt';
  return { abs: e.abs ?? d, forearm: e.forearm ?? d, calfExtra: e.calfExtra ?? d };
}
function extraDone(env, g, flag) {
  if (!g || g.skipped || !g.type || g.type === 'rest') return false;
  const group = EXTRA_GROUP[flag], ids = [];
  for (const e of activeEx(env)) if (e.group === group) ids.push(e.id, ...(e.subs || []).map((s) => s.id));
  if (ids.some((id) => workRows(g.sets && g.sets[id]).length > 0)) return true;
  return !!g.done && effExtras(g, g.type)[flag];
}
const rangeOf = (v) => (Array.isArray(v) ? [Number(v[0]) || 0, Number(v[1] != null ? v[1] : v[0]) || 0] : [Number(v) || 0, Number(v) || 0]);
export function extraCounter(env, k, flag, g) {
  const [mn, mx] = rangeOf(((env.gym.optional || {})[flag] || {}).perWeek);
  let c = 0;
  for (const d of weekKeys(env, k)) { if (d !== k && extraDone(env, gOf(env, d), flag)) c++; }
  if (extraDone(env, g, flag)) c++;
  const range = mn === mx ? `${mn}` : `${mn}–${mx}`;
  const name = EXTRA_NAME[flag];
  let text;
  if (c >= mn) text = `${name} ${c}/${range}: cumplido, puedes hacer más.`;
  else text = `${name} ${c}/${range}: te falta ${mn - c} ${mn - c === 1 ? 'día' : 'días'}.`;
  let warn = '';
  if (flag === 'abs' && extraDone(env, gOf(env, env.addDays(k, -1)), 'abs')) warn = 'Ayer hiciste abs: deja 1 día de descanso.';
  return { count: c, min: mn, max: mx, ok: c >= mn, text, warn };
}

// ---------- series ----------
// Últimas series de esa key (ejercicio o sustituto) antes de beforeKey.
export function lastSets(env, key, beforeKey, maxBack = 150) {
  for (let i = 1; i <= maxBack; i++) {
    const d = env.addDays(beforeKey, -i), g = gOf(env, d);
    if (!g || g.skipped || !g.sets || !g.sets[key]) continue;
    const rows = g.sets[key], work = workRows(rows);
    if (work.length) return { k: d, rows: work, warm: rows.filter((r) => r && r.warm), unit: work[0].unit || 'kg', day: env.getDay(d) };
  }
  return null;
}
// Filas iniciales: peso y unidad de la vez pasada, reps vacías.
export function initialRows(env, k, ex, target, active) {
  const last = lastSets(env, active.key, k);
  const unit = active.kgOnly ? 'kg' : (last ? (last.unit || ex.unit || 'kg') : (ex.unit || 'kg'));
  const rows = [];
  if (ex.warmup) rows.push({ w: last && last.warm[0] && isNum(last.warm[0].w) ? Number(last.warm[0].w) : null, unit, reps: null, warm: true, straps: false });
  const n = Math.max(1, target || ex.sets || 1);
  // straps: 1.ª serie = última serie de la sesión anterior (o ex.straps sin historial); las demás, igual que la anterior de hoy
  const lastWork = last ? last.rows[last.rows.length - 1] : null;
  let strapsPrev = lastWork && typeof lastWork.straps === 'boolean' ? lastWork.straps : !!ex.straps;
  for (let i = 0; i < n; i++) {
    const src = last ? (last.rows[i] || last.rows[last.rows.length - 1]) : null;
    const row = { w: src && isNum(src.w) ? Number(src.w) : null, unit, reps: null, warm: false, straps: strapsPrev };
    if (src && isNum(src.w2)) row.w2 = Number(src.w2);
    rows.push(row);
  }
  return rows;
}
// Nota si hoy cambió el uso de straps frente a la referencia y hay diferencia de repes.
export function strapsNote(rows, last) {
  if (!last) return null;
  const work = workRows(rows);
  for (let i = 0; i < work.length; i++) {
    const r = work[i], l = last.rows[i] || last.rows[last.rows.length - 1];
    if (!l || !pos(r.reps) || !pos(l.reps) || !!r.straps === !!l.straps || Number(r.reps) === Number(l.reps)) continue;
    return !r.straps ? 'Hoy sin straps: es normal hacer 1–2 repes menos.' : 'Hoy con straps: es normal hacer 1–2 repes más.';
  }
  return null;
}
// Avisos de reps y rendimiento. rows = filas de hoy, last = lastSets(). day = día actual (para el sueño).
export function setHints(env, ex, rows, last, day) {
  const out = [];
  const work = workRows(rows);
  const maxReps = work.reduce((m, r) => Math.max(m, Number(r.reps) || 0, Number(r.reps2) || 0), 0);
  if (maxReps >= ex.repMax + 4) out.push({ kind: 'bad', text: `${maxReps} reps: ¡sube el peso ya!` });
  else if (maxReps > ex.repMax) out.push({ kind: 'warn', text: `${maxReps} reps: sube el peso.` });
  if (last) {
    const low = work.some((r) => ((pos(r.reps) && Number(r.reps) < ex.repMin) || (pos(r.reps2) && Number(r.reps2) < ex.repMin)) && last.rows.some((l) => !!l.straps === !!r.straps && (l.unit || 'kg') === (r.unit || 'kg') && isNum(l.w) && isNum(r.w) && Number(l.w) === Number(r.w)));
    if (low) {
      let sleep = '';
      const s = day && day.sleep;
      const mins = s && env.sleepMinutes ? env.sleepMinutes(s.bed, s.wake) : null;
      if (mins) sleep = ` Dormiste ${env.fmtDur ? env.fmtDur(mins) : Math.round(mins / 6) / 10 + ' h'}.`;
      out.push({ kind: 'warn', text: `Bajó el rendimiento: ¿dormiste bien?${sleep}` });
    }
  }
  return out;
}

// ---------- plan del día ----------
export function dayPlan(env, k) {
  const cfg = env.gym, day = env.getDay(k) || {}, g = day.gym || null;
  const sug = suggestType(env, k);
  const type = (g && g.type) || sug.type;
  const exs = activeEx(env);
  const items = [];
  const mil = militaryState(env, k, g);
  const rots = {};
  if (type === 'upper') for (const key of ['back', 'biceps']) rots[key] = rotationView(env, k, key, g);
  const push = (ex, target) => {
    if (!(target > 0)) return;
    const active = activeOf(ex, g), rows = (g && g.sets && g.sets[active.key]) || [];
    items.push({ ex, active, key: active.key, target, done: workRows(rows).length, warm: !!ex.warmup });
  };
  if (type === 'upper') {
    for (const ex of exs.filter((e) => e.group === 'upper')) {
      if (ex.slot === 'back' || ex.slot === 'biceps') { const r = rots[ex.slot]; push(ex, r && r.alloc[ex.id] != null ? r.alloc[ex.id] : ex.sets); }
      else if (ex.slot === 'military') push(ex, mil.on ? ex.sets : 0);
      else if (ex.slot === 'lateral') push(ex, mil.on ? Math.max(1, ex.sets - 1) : ex.sets);
      else push(ex, ex.sets);
    }
  } else if (type === 'lower') for (const ex of exs.filter((e) => e.group === 'lower')) push(ex, ex.sets);
  const extras = effExtras(g, type);
  if (type !== 'rest') for (const f of Object.keys(EXTRA_GROUP)) if (extras[f]) for (const ex of exs.filter((e) => e.group === EXTRA_GROUP[f])) push(ex, ex.sets);
  const target = items.reduce((s, it) => s + it.target, 0);
  const doneSets = items.reduce((s, it) => s + Math.min(it.done, it.target), 0);
  return { type, suggested: sug, items, rots, mil, extras, target, doneSets, minutes: estimateMin(items), warnings: restWarnings(env, k, type) };
}
// (series efectivas + calentamiento) × (descanso + 60 s) + 10 min
export function estimateMin(items) {
  if (!items.length) return 0;
  const sec = items.reduce((s, it) => s + (it.target + (it.warm ? 1 : 0)) * ((Number(it.ex.rest) || 180) + 60), 0);
  return Math.round(sec / 60 + 10);
}
export function fmtTime(min) {
  if (!min) return '—';
  const h = Math.floor(min / 60), m = min % 60;
  return h ? `≈ ${h} h ${String(m).padStart(2, '0')}` : `≈ ${m} min`;
}
export function fmtRest(sec) {
  sec = Number(sec) || 0; const m = Math.floor(sec / 60), s = sec % 60;
  return s ? (m ? `${m} min ${s} s` : `${s} s`) : `${m} min`;
}

// ---------- resumen semanal ----------
export function weekSummary(env, k) {
  const keys = weekKeys(env, k), pc = planCounts(env), map = keyMap(env);
  let upper = 0, lower = 0, mil = 0;
  const skipped = [], muscles = {}, extra = { abs: 0, forearm: 0, calfExtra: 0 };
  for (const d of keys) {
    const g = gOf(env, d);
    if (g && g.skipped) skipped.push(d);
    if (!isSession(g)) continue;
    if (g.type === 'upper') upper++; else if (g.type === 'lower') lower++;
    if (militaryDone(env, g)) mil++;
    for (const [key, rows] of Object.entries(g.sets || {})) { const info = map[key]; const n = workRows(rows).length; if (info && n) muscles[info.ex.muscle || 'Otros'] = (muscles[info.ex.muscle || 'Otros'] || 0) + n; }
    for (const f of Object.keys(extra)) if (extraDone(env, g, f)) extra[f]++;
  }
  const missing = [];
  if (lower < pc.lower) missing.push(lower === 0 ? 'Pierna' : `Pierna (${lower}/${pc.lower})`);
  if (!muscles['Pantorrilla']) missing.push('Pantorrilla');
  for (const key of ['back', 'biceps']) for (const p of rotationWeek(env, keys[0], key)) if (!p.got2) missing.push(`${p.label} (2 series)`);
  const needMil = (env.gym.military && env.gym.military.perWeek) || 2;
  if (mil < needMil) missing.push(`Militar (${mil}/${needMil})`);
  for (const f of Object.keys(extra)) { const [mn] = rangeOf(((env.gym.optional || {})[f] || {}).perWeek); if (extra[f] < mn) missing.push(`${EXTRA_NAME[f]} (${extra[f]}/${mn})`); }
  return { upper, lower, upperPlan: pc.upper, lowerPlan: pc.lower, muscles, missing, skipped, military: mil, extra };
}

// ---------- unilateral (Izq / Der) ----------
// Fila unilateral: w/reps = izquierdo, w2/reps2 = derecho. Si w2 no se tocó, el derecho usa el mismo peso (w).
export const UNI_OPTS = ['no', 'si', 'opcional'];
export const uniOf = (ex) => (UNI_OPTS.includes(ex && ex.uni) ? ex.uni : 'no');
export const isUni = (ex, g) => { const u = uniOf(ex); return u === 'si' || (u === 'opcional' && !!(g && g.uni && g.uni[ex.id])); };
export const weightR = (r) => (isNum(r.w2) ? Number(r.w2) : (isNum(r.w) ? Number(r.w) : null));
export const weightL = (r) => (isNum(r.w) ? Number(r.w) : null);
export const uniHintText = (side, n) => `Tu brazo ${side === 'izq' ? 'izq.' : 'der.'} va más débil: descansa 15–30 s más entre brazos, en la próxima serie empieza con el ${side === 'izq' ? 'izq.' : 'der.'} y con el ${side === 'izq' ? 'der.' : 'izq.'} haz solo hasta ${n} repes.`;
// Última serie con ambos lados: mismo peso y un lado hace menos (dif >= 2, o >= 1 si el lado débil hace <= 8).
// -> null | { side: 'izq'|'der', n, last (era la última serie del objetivo), text }
export function pairHint(rows, target) {
  const work = (Array.isArray(rows) ? rows : []).filter((r) => r && !r.warm);
  let idx = -1;
  for (let i = work.length - 1; i >= 0; i--) if (pos(work[i].reps) && pos(work[i].reps2)) { idx = i; break; }
  if (idx < 0) return null;
  const r = work[idx];
  if (weightL(r) !== weightR(r)) return null;
  const a = Number(r.reps), b = Number(r.reps2), lo = Math.min(a, b), diff = Math.abs(a - b);
  if (diff < (lo <= 8 ? 1 : 2)) return null;
  const side = a < b ? 'izq' : 'der';
  return { side, n: lo, last: idx + 1 >= (Number(target) || 1), text: uniHintText(side, lo) };
}

// ---------- orden ----------
// Mueve el ejercicio id una posición (dir -1/+1) entre los que cumplen pred (sin tocar al resto). Devuelve true si se movió.
export function moveExercise(exs, id, dir, pred) {
  const i = exs.findIndex((e) => e.id === id); if (i < 0) return false;
  let j = i + dir; while (j >= 0 && j < exs.length && !pred(exs[j])) j += dir;
  if (j < 0 || j >= exs.length) return false;
  [exs[i], exs[j]] = [exs[j], exs[i]]; return true;
}
// Arrastre: pone id en el lugar de targetId.
export function reorderExercise(exs, id, targetId) {
  if (id === targetId) return false;
  const i = exs.findIndex((e) => e.id === id); if (i < 0) return false;
  const [it] = exs.splice(i, 1), j = exs.findIndex((e) => e.id === targetId);
  if (j < 0) { exs.splice(i, 0, it); return false; }
  exs.splice(i <= j ? j + 1 : j, 0, it); return true;
}
// Orden de los grupos musculares del día: los de `order` primero (en ese orden), el resto en su orden original.
export function orderGroups(names, order) {
  const ord = Array.isArray(order) ? order : [];
  const first = ord.filter((n) => names.includes(n)), rest = names.filter((n) => !first.includes(n));
  return [...first, ...rest];
}
// Mueve el grupo name una posición dentro de names (ya ordenados); devuelve el nuevo orden completo.
export function moveGroup(names, name, dir) {
  const a = names.slice(), i = a.indexOf(name), j = i + dir;
  if (i < 0 || j < 0 || j >= a.length) return a;
  [a[i], a[j]] = [a[j], a[i]]; return a;
}
