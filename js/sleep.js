// Cálculos puros del sueño por noches (sin DOM ni storage). Horas "HH:MM".
// La noche se guarda en el día en que despiertas: day.sleep = { lay, bed, wake }.
const p2 = (n) => String(n).padStart(2, '0');
export function toMin(hm) { if (!hm || !/^\d{1,2}:\d{2}$/.test(hm)) return null; const [h, m] = hm.split(':').map(Number); return h * 60 + m; }
export function fmtMin(m) { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${p2(Math.floor(m / 60))}:${p2(m % 60)}`; }
// Horas dormidas = wake − bed (cruza medianoche).
export function sleepMinutes(bed, wake) {
  const b = toMin(bed), w = toMin(wake);
  if (b == null || w == null) return null;
  let d = w - b; if (d <= 0) d += 1440; return d;
}
// Latencia = bed − lay (cruza medianoche). null si falta algo.
export function latency(lay, bed) {
  const l = toMin(lay), b = toMin(bed);
  if (l == null || b == null) return null;
  let d = b - l; if (d < 0) d += 1440; return d;
}
// "Me estoy acostando" a las nowMinutes (de hoy): después de medianoche y antes de las 6:00 la noche termina hoy;
// si no, termina mañana. addDays(k, n) viene de store.
export function layDayKey(todayKey, nowMinutes, addDays) {
  return nowMinutes < 360 ? todayKey : addDays(todayKey, 1);
}
export function round5(min) { return Math.round(min / 5) * 5; }
// Migra {bed, wake} viejos: si hay bed y no lay, lay = bed. Devuelve true si cambió algo.
export function migrateSleep(sl) {
  if (sl && typeof sl === 'object' && sl.bed && !sl.lay) { sl.lay = sl.bed; return true; }
  return false;
}
