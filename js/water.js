// Agua: plan adaptativo y horas manuales. Lógica pura (sin DOM ni localStorage), probable en node.
// Todo en minutos desde la medianoche local; las horas se muestran como 'HH:MM'.

const p2 = (n) => String(n).padStart(2, '0');
export const toMin = (hm) => { if (!hm || !/^\d{1,2}:\d{2}$/.test(String(hm))) return null; const [h, m] = String(hm).split(':').map(Number); return h * 60 + m; };
export const fmt = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${p2(Math.floor(m / 60))}:${p2(m % 60)}`; };
const up5 = (m) => Math.ceil(m / 5) * 5;

export const DEFAULT_STOP_BEFORE_BED = 180; // min antes de dormir en que se deja de tomar

// Separación mínima entre tomas: dosis / máx por hora × 60 (500 ml con máx 500/h -> 60 min).
export function minGap(dose, mx) {
  const d = Number(dose) || 0, m = Number(mx) || 500;
  return Math.max(1, Math.ceil((d / m) * 60 - 1e-9));
}
// Hora de dormir planeada como minuto "continuo" (si es de madrugada, cuenta como del día siguiente).
export function bedMin(bedFrom) {
  let b = toMin(bedFrom); if (b == null) b = 23 * 60;
  if (b < 6 * 60) b += 1440;
  return b;
}
export function limitMin(bedFrom, stopBefore = DEFAULT_STOP_BEFORE_BED) { return bedMin(bedFrom) - (Number(stopBefore) || DEFAULT_STOP_BEFORE_BED); }

// Plan automático desde ahora.
//  p = { goal, takenMl, lastMin (minuto de la última toma real o null), nowMin, bedFrom, stopBefore, dose, mx }
// -> { gap, limit, remaining, slots:[{min, ml}], missing, status: 'done'|'ok'|'short'|'late', next }
export function planAuto(p) {
  const dose = Number(p.dose) || 500, gap = minGap(dose, p.mx);
  const limit = limitMin(p.bedFrom, p.stopBefore);
  const remaining = Math.max(0, (Number(p.goal) || 0) - (Number(p.takenMl) || 0));
  const out = { gap, limit, remaining, slots: [], missing: 0, status: 'ok', next: null };
  if (remaining <= 0) { out.status = 'done'; return out; }
  if (p.nowMin > limit) { out.status = 'late'; out.missing = remaining; return out; }
  let start = p.nowMin;
  if (p.lastMin != null) start = Math.max(start, p.lastMin + gap);
  start = up5(start);
  const n = Math.ceil(remaining / dose);
  const cap = start > limit ? 0 : Math.floor((limit - start) / gap) + 1;
  const mlAt = (i, count) => (i < count - 1 ? dose : remaining - dose * (count - 1));
  if (cap >= n) {
    // Todo entra: se reparte parejo entre el inicio y la hora límite, sin tomas más separadas de 2 h.
    const step = n > 1 ? Math.min(120, Math.max(up5(gap), Math.floor((limit - start) / (n - 1) / 5) * 5)) : 0;
    for (let i = 0; i < n; i++) out.slots.push({ min: start + i * step, ml: mlAt(i, n) });
  } else {
    // No entra todo: tomas pegadas a la separación mínima hasta la hora límite.
    const g = up5(gap);
    const count = start > limit ? 0 : Math.floor((limit - start) / g) + 1;
    let left = remaining;
    for (let i = 0; i < count && left > 0; i++) { const ml = Math.min(dose, left); out.slots.push({ min: start + i * g, ml }); left -= ml; }
    out.missing = Math.max(0, left);
    out.status = 'short';
  }
  out.next = out.slots.length ? out.slots[0] : null;
  return out;
}

// ---------- modo manual ----------
export const sortTimes = (arr) => [...new Set((arr || []).filter((t) => toMin(t) != null).map((t) => fmt(toMin(t))))].sort((a, b) => toMin(a) - toMin(b));

// Valida una lista de horas: '' si está bien, o el mensaje con la hora mínima permitida.
export function validateTimes(times, gap) {
  const t = sortTimes(times);
  for (let i = 1; i < t.length; i++) {
    const a = toMin(t[i - 1]), b = toMin(t[i]);
    if (b - a < gap) return `Entre ${t[i - 1]} y ${t[i]} hay menos de ${gap} min. Después de las ${t[i - 1]} puedes tomar desde las ${fmt(a + gap)}.`;
  }
  return '';
}
// Intenta añadir una hora a la lista. -> { ok, times, error }
export function addTime(times, hm, gap) {
  const m = toMin(hm);
  if (m == null) return { ok: false, times: sortTimes(times), error: 'Pon una hora válida.' };
  for (const e of sortTimes(times)) {
    const em = toMin(e);
    if (Math.abs(m - em) < gap) {
      const after = em + gap, before = em - gap;
      return { ok: false, times: sortTimes(times), error: `Muy cerca de las ${e}: necesitas al menos ${gap} min entre tomas. Esa hora puede ser desde las ${fmt(after)}${before >= 0 ? ` o hasta las ${fmt(before)}` : ''}.` };
    }
  }
  return { ok: true, times: sortTimes([...times, fmt(m)]), error: '' };
}
// Estado de cada hora manual según las tomas reales (minutos). Cada toma real marca la hora libre más cercana (≤ gap).
//  -> [{ min, ml, state: 'done'|'now'|'late'|'pend' }]
export function planManual(p) {
  const gap = minGap(p.dose, p.mx), dose = Number(p.dose) || 500;
  const slots = sortTimes(p.times).map((t) => ({ min: toMin(t), ml: dose, state: 'pend' }));
  const used = new Set();
  for (const e of (p.entriesMin || []).slice().sort((a, b) => a - b)) {
    let best = -1, bd = Infinity;
    slots.forEach((s, i) => { const d = Math.abs(s.min - e); if (!used.has(i) && d <= gap && d < bd) { best = i; bd = d; } });
    if (best >= 0) { used.add(best); slots[best].state = 'done'; }
  }
  let nextSet = false;
  slots.forEach((s) => {
    if (s.state === 'done') return;
    if (s.min <= p.nowMin) s.state = p.nowMin < s.min + gap && !nextSet ? 'now' : 'late';
    if (s.state === 'now' || (!nextSet && s.state === 'pend')) nextSet = true;
  });
  return slots;
}
