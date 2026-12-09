// Comando por voz o texto (lógica pura, sin DOM ni store). Interpreta frases como
// "tomé medio litro, ya hice hipopresivos y comí el almuerzo" o "hoy tengo que ir al banco".
import { parseDictation } from './lists.js';

// ---------- texto ----------
export const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const STOP = new Set(['de', 'la', 'el', 'los', 'las', 'un', 'una', 'uno', 'unos', 'unas', 'mi', 'me', 'se', 'con', 'en', 'a', 'al', 'del', 'lo', 'que', 'y', 'e', 'por', 'para', 'hoy', 'tambien', 'mas', 'muy', 'ya', 'ahora', 'recien', 'su', 'es', 'son', 'ha', 'he']);
// Verbos "ya lo hice": disparan el modo "marcar". Se quitan del contenido que se compara con los nombres.
const TRIG = new Set(['ya', 'hice', 'hizo', 'tome', 'tomo', 'comi', 'termine', 'listo', 'lista', 'acabo', 'acabe', 'cene', 'almorce', 'desayune', 'merende', 'lave', 'entrene', 'camine', 'limpie', 'ordene', 'prepare', 'aplique', 'saque', 'medite', 'puse']);
const SYN = { almorce: 'almuerzo', cene: 'cena', desayune: 'desayuno', merende: 'snack', merienda: 'snack', lave: 'lavar', entrene: 'gimnasio', limpie: 'limpiar', ordene: 'ordenar', saque: 'sacar' };
const VERB_TYPE = [
  [/^(comi|cene|almorce|desayune|merende)$/, ['meal']],
  [/^(tome|tomo)$/, ['supp', 'caffeine']],
  [/^(hice|hizo|lave|entrene|camine|limpie|ordene|prepare|aplique|puse|medite|saque)$/, ['habit']],
  [/^(termine|acabo|acabe|listo|lista)$/, ['task', 'habit']],
];
const NUMW = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, medio: 0.5, media: 0.5 };
const UNITS = new Set(['ml', 'mililitros', 'mililitro', 'cc', 'l', 'lt', 'lts', 'litro', 'litros', 'vaso', 'vasos', 'g', 'mg', 'scoop', 'taza', 'tableta', 'capsula', 'capsulas', 'cda', 'sobre']);
const isNum = (t) => /^\d+$/.test(t) || t in NUMW;

const tokensOf = (s) => norm(s).split(' ').filter(Boolean);
// Tokens de contenido de la frase: sin palabras vacías, sin verbos disparadores, con sinónimos.
function contentTokens(toks) {
  return toks.map((t) => SYN[t] || t).filter((t) => !STOP.has(t) && !TRIG.has(t) && !(/^\d+$/.test(t)) && !(t in NUMW) && !UNITS.has(t));
}
// Tokens del nombre de un elemento (sin números ni unidades: "Volt 300 ml" -> volt).
function itemTokens(name) {
  return tokensOf(name).filter((t) => !STOP.has(t) && !/^\d+$/.test(t) && !UNITS.has(t));
}
function tokMatch(a, b) {
  if (a === b) return true;
  const m = Math.min(a.length, b.length);
  if (m < 5) return false;
  let i = 0; while (i < m && a[i] === b[i]) i++;
  return i >= m - 1;
}

// ---------- agua ----------
// "litro y medio" -> "1500 ml" (antes de separar por "y").
function preFix(text) {
  return String(text).replace(/(\d),(\d)/g, '$1.$2').replace(/(?:(\d+(?:[.,]\d+)?|un|una|uno|dos|tres)\s+)?litros?\s+y\s+medio\b/gi, (m, n) => {
    const v = n == null ? 1 : (NUMW[n.toLowerCase()] || Number(String(n).replace(',', '.')) || 1);
    return `${Math.round((v + 0.5) * 1000)} ml`;
  });
}
// ml mencionados en la frase normalizada, o null.
export function waterMl(n) {
  let m;
  if (/\bmedio litro\b|\b1 2 litro\b/.test(n)) return 500;
  if ((m = n.match(/(\d+(?:dot\d+)?)\s*(?:ml|mililitros?|cc)\b/))) return clampMl(Number(m[1].replace('dot', '.')));
  if ((m = n.match(/(\d+(?:dot\d+)?|un|una|uno|dos|tres|cuatro|cinco|medio)\s*(?:litros?|lts?|l)\b/))) { const v = NUMW[m[1]] ?? Number(m[1].replace('dot', '.')); return clampMl(v * 1000); }
  if ((m = n.match(/(?:(\d+|un|una|uno|dos|tres|cuatro|cinco|seis)\s+)?vasos?\b/))) { const c = m[1] ? (NUMW[m[1]] ?? Number(m[1])) : 1; return clampMl(c * 250); }
  if (/\bbotella\b/.test(n)) return 500;
  return null;
}
const clampMl = (v) => (isFinite(v) && v >= 50 && v <= 5000 ? Math.round(v) : null);

// ---------- coincidencia ----------
function pickBest(content, pool, verbs, hour) {
  if (!content.length) return null;
  let best = null;
  for (const c of pool) {
    let matched = 0;
    for (const t of content) if (c.toks.some((x) => tokMatch(t, x))) matched++;
    if (!matched) continue;
    const cov = matched / content.length;
    if (cov < 0.5) continue;
    let sc = cov + 0.5 * (matched / Math.max(1, c.toks.length)) + (verbs.includes(c.type) ? 0.3 : 0);
    if (!c.done) sc += 0.05;
    if (c.type === 'habit' && c.block) { const cur = hour < 12 ? 'manana' : hour < 19 ? 'tarde' : 'noche'; if (c.block === cur) sc += 0.05; }
    if (!best || sc > best.sc) best = { c, matched, cov, sc };
  }
  return best;
}

const INTRO = /^(hoy )?(tengo que|tengo q|debo|hay que|necesito|recordar|recuerdame|acordarme|no olvidar|pendiente)\b/;
const stripIntro = (s) => String(s).replace(/^\s*(recordar|recu[eé]rdame|acordarme de|acordarme que|no olvidar)\s+(que\s+)?/i, '');
const newTask = (orig) => { const t = parseDictation(stripIntro(orig))[0]; return t ? { type: 'task', title: t } : null; };

// ctx = { habits:[{id,name,block,done}], supps:[{id,name,done}], meals:[{id,name,done}], drinks:[{id,name}], tasks:[{id,title}], waterDose, hour }
// -> { actions, unmatched }. actions: water | habit | supp | meal | caffeine | taskDone | task
export function parseCommand(text, ctx = {}) {
  const hour = ctx.hour != null ? ctx.hour : new Date().getHours();
  const pool = [
    ...(ctx.habits || []).map((h) => ({ type: 'habit', id: h.id, name: h.name, block: h.block, done: !!h.done, toks: itemTokens(h.name) })),
    ...(ctx.supps || []).map((s) => ({ type: 'supp', id: s.id, name: s.name, done: !!s.done, toks: itemTokens(s.name) })),
    ...(ctx.meals || []).map((m) => ({ type: 'meal', id: m.id, name: m.name, done: !!m.done, toks: itemTokens(m.name) })),
    ...(ctx.drinks || []).map((d) => ({ type: 'caffeine', id: d.id, name: d.name, done: false, toks: itemTokens(d.name) })),
    ...(ctx.tasks || []).map((t) => ({ type: 'task', id: t.id, name: t.title, done: false, toks: itemTokens(t.title) })),
  ];
  const actions = [], unmatched = [];
  const clauses = preFix(text).split(/[,;\n]+|\.(?!\d)|\s+y\s+/i).map((c) => c.trim().replace(/^(y|e|tambi[eé]n)\s+/i, '')).filter(Boolean);
  let prevDone = false;
  for (const orig of clauses) {
    const n = norm(orig.replace(/(\d)\.(\d)/g, '$1dot$2')), raw = tokensOf(orig);
    if (!raw.length) continue;
    if (INTRO.test(n)) { const t = newTask(orig); if (t) actions.push(t); prevDone = false; continue; }
    const content = contentTokens(raw), vol = waterMl(n), hasAgua = raw.includes('agua') || raw.includes('aguas');
    const explicit = raw.some((t) => TRIG.has(t) && t !== 'ya') || (raw.includes('ya') && raw.length > 1);
    const doneMode = explicit || (vol != null && hasAgua) || prevDone;
    if (!doneMode) { const t = newTask(orig); if (t) actions.push(t); prevDone = false; continue; }
    prevDone = true;
    const verbs = raw.flatMap((t) => VERB_TYPE.filter(([re]) => re.test(t)).flatMap(([, ty]) => ty));
    const best = pickBest(content, pool, verbs, hour);
    // ¿es agua? hay cantidad o la palabra agua, y ningún elemento la explica mejor
    if ((vol != null || hasAgua) && !(best && (best.matched >= 2 || (!hasAgua && best.matched >= 1)))) {
      if (vol != null && !hasAgua && content.length) { unmatched.push(orig); continue; } // "un vaso de leche"
      actions.push({ type: 'water', ml: vol != null ? vol : (Number(ctx.waterDose) > 0 ? Number(ctx.waterDose) : 250) });
      continue;
    }
    if (best) { const c = best.c; actions.push({ type: c.type === 'task' ? 'taskDone' : c.type, id: c.id, name: c.name, already: c.done }); continue; }
    // sin coincidencia: si empieza con un verbo en infinitivo ("comprar pan") era una tarea nueva; si no, no la encontré
    if (!explicit && /(ar|er|ir)$/.test(raw[0] || '')) { const t = newTask(orig); if (t) actions.push(t); prevDone = false; continue; }
    unmatched.push(orig);
  }
  const seen = new Set(), out = [];
  for (const a of actions) { const key = a.type === 'water' || a.type === 'task' ? null : a.type + ':' + a.id; if (key && seen.has(key)) continue; if (key) seen.add(key); out.push(a); }
  return { actions: out, unmatched };
}

// Texto corto de lo hecho (para el aviso).
export function actionText(a) {
  switch (a.type) {
    case 'water': return `Agua +${a.ml} ml`;
    case 'habit': return `${a.name} ✓`;
    case 'supp': return `${a.name} ✓`;
    case 'meal': return `${a.name} comida ✓`;
    case 'caffeine': return `${a.name} (cafeína)`;
    case 'taskDone': return `Tarea hecha: ${a.name}`;
    case 'task': return `Tarea nueva: ${a.title}`;
    default: return '';
  }
}
