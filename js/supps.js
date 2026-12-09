// Lógica pura (sin DOM ni store): suplementos, cafeína y sus avisos.

export const WHEN = { manana: 'Mañana', tarde: 'Tarde', noche: 'Noche', pre: 'Pre-entreno', post: 'Post-entreno' };
export const WHEN_IDS = Object.keys(WHEN);
export const WARN_FRAC = 0.75;
const SUGAR_IDS = ['c-volt', 'c-coca']; // migración: bebidas sin el campo `sugar`
export const STRONG_IDS = ['c-volt', 'c-pre']; // Volt y pre-entreno: los que cuentan para "días seguidos"

const sup = (id, name, dose, when) => ({ id, name, dose, when, have: false, archived: false });
// Catálogo fijo (dosis y momento sugeridos, aproximados). config.supplements guarda solo los que el usuario agregó.
export const CATALOG = [
  { id: 'su-creatina', name: 'Creatina', dose: '5 g', when: 'post' },
  { id: 'su-ashwagandha', name: 'Ashwagandha', dose: '1 cápsula', when: 'noche' },
  { id: 'su-proteina', name: 'Proteína en polvo', dose: '1 scoop', when: 'post' },
  { id: 'su-multi', name: 'Multivitamínico', dose: '1 tableta', when: 'manana' },
  { id: 'su-vitd', name: 'Vitamina D', dose: '1.000–2.000 UI', when: 'manana' },
  { id: 'su-omega3', name: 'Omega 3', dose: '1–2 cápsulas', when: 'tarde' },
  { id: 'su-magnesio', name: 'Magnesio', dose: '200–400 mg', when: 'noche' },
  { id: 'su-zinc', name: 'Zinc', dose: '10–15 mg', when: 'noche' },
  { id: 'su-colageno', name: 'Colágeno', dose: '1 scoop (10 g)', when: 'manana' },
];
export const defaultSupplements = () => ['su-creatina', 'su-ashwagandha'].map((id) => { const c = CATALOG.find((x) => x.id === id); return sup(c.id, c.name, c.dose, c.when); });
// Del catálogo, los que aún no están agregados (por id o por nombre).
export function catalogAvailable(cfg) {
  const have = cfg.supplements || [], names = new Set(have.map((s) => String(s.name).trim().toLowerCase()));
  return CATALOG.filter((c) => !have.some((s) => s.id === c.id) && !names.has(c.name.toLowerCase()));
}
export const supplementFromCatalog = (c) => sup(c.id, c.name, c.dose, c.when);
// Migración (una sola vez): quita "Vitaminas" y "Proteína" de la plantilla vieja si siguen sin tocar
// (have:false y nunca marcados en ningún día). `days` = state.days.
export function dropUntouchedOld(list, days) {
  const OLD = ['su-vitaminas', 'su-proteina'];
  const touched = (id) => Object.values(days || {}).some((d) => d && d.supps && d.supps[id]);
  return list.filter((s) => !(OLD.includes(s.id) && !s.have && !touched(s.id)));
}
export const defaultCaffeine = () => ({
  limit: 400,
  lateHour: '16:00',
  drinks: [
    { id: 'c-volt', name: 'Volt 300 ml', mg: 96, approx: true, sugar: true },
    { id: 'c-pre', name: 'Pre-entreno 1 scoop', mg: 200, approx: true, sugar: false },
    { id: 'c-cafe', name: 'Café 1 taza', mg: 95, approx: true, sugar: false },
    { id: 'c-coca', name: 'Coca-Cola 500 ml', mg: 48, approx: true, sugar: true },
  ],
});

// Migración sin pisar lo del usuario: si ya hay lista, se respeta tal cual (solo se completan campos que falten).
export function normalizeSupplements(list) {
  if (!Array.isArray(list)) return defaultSupplements();
  return list.filter((s) => s && typeof s === 'object' && s.id).map((s) => ({
    id: String(s.id), name: String(s.name || 'Suplemento'), dose: String(s.dose || ''),
    when: WHEN_IDS.includes(s.when) ? s.when : 'manana', have: s.have === true, archived: s.archived === true,
  }));
}
export function normalizeCaffeine(c) {
  const d = defaultCaffeine(), src = c && typeof c === 'object' ? c : {};
  const limit = Number(src.limit) > 0 ? Number(src.limit) : d.limit;
  const lateHour = /^\d{1,2}:\d{2}$/.test(src.lateHour || '') ? src.lateHour : d.lateHour;
  const drinks = Array.isArray(src.drinks)
    ? src.drinks.filter((x) => x && x.id).map((x) => ({ id: String(x.id), name: String(x.name || 'Bebida'), mg: Math.max(0, Number(x.mg) || 0), approx: x.approx !== false, sugar: typeof x.sugar === 'boolean' ? x.sugar : SUGAR_IDS.includes(String(x.id)) }))
    : d.drinks;
  return { limit, lateHour, drinks };
}

// ---------- suplementos ----------
export const activeSupps = (cfg) => (cfg.supplements || []).filter((s) => !s.archived);
// Progreso: solo cuentan los que ya tienes (have) y no están archivados.
export function suppProgress(cfg, day) {
  const taken = (day && day.supps) || {};
  const list = activeSupps(cfg).filter((s) => s.have);
  return { done: list.filter((s) => taken[s.id]).length, total: list.length };
}
// Si un producto comprado se llama igual que un suplemento, pasa a "lo tengo". Devuelve true si cambió algo.
export function markHaveByName(cfg, name) {
  const n = String(name || '').trim().toLowerCase(); if (!n) return false;
  let ch = false;
  for (const s of cfg.supplements || []) if (!s.have && s.name.trim().toLowerCase() === n) { s.have = true; ch = true; }
  return ch;
}

// ---------- cafeína ----------
export const drinkById = (cfg, id) => cfg.caffeine.drinks.find((d) => d.id === id) || null;
export function entryInfo(cfg, e) {
  const d = e.drink ? drinkById(cfg, e.drink) : null;
  return { name: d ? d.name : (e.name || 'Otro'), mg: d ? d.mg : Math.max(0, Number(e.mg) || 0), approx: d ? d.approx : false };
}
export const caffeineEntries = (day) => (day && Array.isArray(day.caffeine) ? day.caffeine : []);
export function caffeineTotal(cfg, day) { return Math.round(caffeineEntries(day).reduce((a, e) => a + entryInfo(cfg, e).mg, 0)); }

const hm = (t) => { const m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); return m ? Number(m[1]) * 60 + Number(m[2]) : null; };
export function fmtHour12(t) { // '16:00' -> '4 p. m.' ; '16:30' -> '4:30 p. m.'
  const m = hm(t); if (m == null) return t || '';
  const h = Math.floor(m / 60), mi = m % 60, h12 = h % 12 || 12;
  return `${h12}${mi ? ':' + String(mi).padStart(2, '0') : ''} ${h >= 12 ? 'p. m.' : 'a. m.'}`;
}
export const isLate = (cfg, e) => { const a = hm(e.at), l = hm(cfg.caffeine.lateHour); return a != null && l != null && a >= l; };
export const hasStrong = (day) => caffeineEntries(day).some((e) => STRONG_IDS.includes(e.drink));
// Días seguidos con Volt/pre-entreno que terminan en k (0 si hoy no hubo).
export function strongStreak(k, getDay, addDays) {
  let n = 0;
  for (let i = 0; i < 14; i++) { if (hasStrong(getDay(addDays(k, -i)))) n++; else break; }
  return n;
}
// Avisos [{ kind: 'bad'|'warn'|'info', text }] (el más grave primero).
export function caffeineWarnings(cfg, day, k, getDay, addDays) {
  const out = [], lim = cfg.caffeine.limit, tot = caffeineTotal(cfg, day);
  if (tot > lim) out.push({ kind: 'bad', text: `Te pasaste: ${tot} / ${lim} mg. Mejor no más por hoy.` });
  else if (tot >= lim * WARN_FRAC) out.push({ kind: 'warn', text: `Vas por ${tot} / ${lim} mg de cafeína.` });
  if (caffeineEntries(day).some((e) => isLate(cfg, e))) out.push({ kind: 'info', text: `Cafeína después de las ${fmtHour12(cfg.caffeine.lateHour)} puede costarte sueño.` });
  const st = strongStreak(k, getDay, addDays);
  if (st >= 2) out.push({ kind: 'info', text: `${st} días seguidos con pre-entreno o Volt.` });
  return out;
}
