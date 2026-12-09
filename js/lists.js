// Funciones puras de Tareas, Google Calendar y Compras (sin DOM). Fechas siempre locales.
import { addDays, parseKey, weekStart } from './store.js';

const p2 = (n) => String(n).padStart(2, '0');
const ymd = (k) => k.replace(/-/g, '');

// ---------- Google Calendar ----------
const BYDAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
// Regla de repetición (RRULE) según la frecuencia de un hábito/comida. null = sin repetición.
export function rruleFor(freq) {
  const f = freq || { type: 'daily' };
  if (f.type === 'weekdays') {
    const days = (f.days || []).filter((d) => d >= 0 && d <= 6);
    return days.length ? `FREQ=WEEKLY;BYDAY=${days.map((d) => BYDAY[d]).join(',')}` : 'FREQ=DAILY';
  }
  if (f.type === 'perWeek') return 'FREQ=WEEKLY';
  if (f.type === 'everyN') { const n = Math.max(1, Math.round(f.n || 1)); return n > 1 ? `FREQ=DAILY;INTERVAL=${n}` : 'FREQ=DAILY'; }
  return 'FREQ=DAILY';
}
// Primer día (desde `from`) que cae en alguno de los días de la semana (0 = domingo).
export function firstMatchingDay(from, days) {
  if (!days || !days.length) return from;
  for (let i = 0; i < 7; i++) { const k = addDays(from, i); if (days.includes(parseKey(k).getDay())) return k; }
  return from;
}
// Enlace para crear el evento en Google Calendar. Sin hora = evento de día completo.
export function gcalUrl({ title, details = '', date, time = '', durMin = 15, rrule = '' }) {
  const q = [['action', 'TEMPLATE'], ['text', title || 'Recordatorio']];
  if (details) q.push(['details', details]);
  let dates;
  if (/^\d{1,2}:\d{2}$/.test(time || '')) {
    const [h, m] = time.split(':').map(Number);
    const s = parseKey(date); s.setHours(h, m, 0, 0);
    const e = new Date(s.getTime() + Math.max(1, durMin) * 60000);
    const f = (d) => `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}T${p2(d.getHours())}${p2(d.getMinutes())}00`;
    dates = `${f(s)}/${f(e)}`;
    q.push(['ctz', 'America/Lima']);
  } else dates = `${ymd(date)}/${ymd(addDays(date, 1))}`;
  let url = 'https://calendar.google.com/calendar/render?' + q.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&').replace('America%2FLima', 'America/Lima') + `&dates=${dates}`;
  if (rrule) url += `&recur=RRULE:${encodeURIComponent(rrule)}`;
  return url;
}

// ---------- Tareas ----------
// Fecha efectiva de vencimiento: due, o el domingo de la semana elegida, o null ("cuando pueda").
export function taskEffDue(t) { return t.due || (t.week ? addDays(t.week, 6) : null); }
export function daysBetween(a, b) { return Math.round((parseKey(b) - parseKey(a)) / 86400000); }
// Días de postergación: desde la primera fecha límite hasta hoy (0 si no está vencida o ya se hizo).
export function postponedDays(t, today) {
  if (t.doneAt) return 0;
  const due = taskEffDue(t);
  if (!due || due >= today) return 0;
  return Math.max(1, daysBetween(t.firstDue || due, today));
}
export function localKeyOf(ms) { const d = new Date(ms); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; }
export function doneKey(t) { return t.doneAt ? localKeyOf(typeof t.doneAt === 'number' ? t.doneAt : Date.parse(t.doneAt)) : null; }
// Tareas para la pestaña Hoy: vencen hoy o antes (importantes primero) + las hechas hoy.
export function tasksForToday(tasks, today) {
  const pend = (tasks || []).filter((t) => !t.doneAt && taskEffDue(t) && taskEffDue(t) <= today);
  pend.sort((a, b) => (b.important ? 1 : 0) - (a.important ? 1 : 0) || postponedDays(b, today) - postponedDays(a, today));
  const done = (tasks || []).filter((t) => t.doneAt && doneKey(t) === today);
  return [...pend, ...done];
}
export function postponeText(n) { return `Lo estás postergando · ${n} ${n === 1 ? 'día' : 'días'}`; }

// Cadena de la ropa.
export const CHAIN_ROPA = ['Lavar ropa', 'Tender en la azotea', 'Bajar la ropa', 'Doblarla'];

// "Hoy tengo que…": separa por comas, saltos de línea, punto y coma y " y ".
export function parseDictation(text) {
  const parts = String(text || '').split(/[\n,;]+|\s+y\s+/i);
  const out = [];
  for (let p of parts) {
    p = p.trim().replace(/^(y\s+|también\s+|ademas\s+|además\s+)/i, '');
    p = p.replace(/^(hoy\s+)?(tengo\s+que|tengo\s+q|tengo|debo|hay\s+que|necesito)\s+/i, '').replace(/^hoy\s+/i, '');
    p = p.replace(/[.\s]+$/, '').trim();
    if (!p) continue;
    out.push(p.charAt(0).toUpperCase() + p.slice(1));
  }
  return out;
}

// ---------- Compras ----------
export const SHOP_CATS = [['skincare', 'Skincare'], ['suplemento', 'Suplemento'], ['comida', 'Comida'], ['otro', 'Otro']];
export function shopTotals(shop) {
  const items = (shop && shop.items) || [];
  const pending = items.filter((i) => !i.bought).reduce((a, i) => a + (Number(i.price) || 0), 0);
  const budget = Number(shop && shop.budget) || 0;
  return { pending, budget, diff: budget - pending };
}
export const money = (n) => 'S/ ' + (Number(n) || 0).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export function parseMoney(s) { const v = Number(String(s ?? '').trim().replace(/^S\/\s*/i, '').replace(',', '.')); return isFinite(v) && v > 0 ? Math.round(v * 100) / 100 : 0; }
export const isHttp = (u) => /^https?:\/\//i.test(String(u || '').trim());
export { weekStart };
