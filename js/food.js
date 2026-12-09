// Lógica pura (sin DOM ni store): secciones de Hoy (orden/fijadas/plegadas), alimentos, recetas, comidas y sodio.

// ---------- secciones de Hoy ----------
export const SECTION_IDS = ['sueno', 'tareas', 'gimnasio', 'manana', 'tarde', 'noche', 'suplementos', 'comidas', 'agua'];
export const MAX_PINNED = 3;
const uniq = (a) => [...new Set(a)];

// { order, pinned, collapsed } válido: sin ids desconocidos ni repetidos; los ids nuevos van al final.
export function normalizeLayout(l, ids = SECTION_IDS) {
  const src = l && typeof l === 'object' ? l : {};
  const arr = (x) => (Array.isArray(x) ? uniq(x.filter((i) => ids.includes(i))) : []);
  const order = arr(src.order);
  for (const id of ids) if (!order.includes(id)) order.push(id);
  return { order, pinned: arr(src.pinned).slice(0, MAX_PINNED), collapsed: arr(src.collapsed) };
}
// Orden de pantalla: fijadas primero (en el orden en que se fijaron), luego el resto.
export function orderedIds(l, ids = SECTION_IDS) {
  const n = normalizeLayout(l, ids);
  return [...n.pinned, ...n.order.filter((i) => !n.pinned.includes(i))];
}
export function canPin(l, id) { const n = normalizeLayout(l); return n.pinned.includes(id) || n.pinned.length < MAX_PINNED; }
// Las tres mutan el layout que reciben (ya normalizado). togglePin devuelve false si ya hay 3 fijadas.
export function togglePin(l, id) {
  const i = l.pinned.indexOf(id);
  if (i >= 0) { l.pinned.splice(i, 1); return true; }
  if (l.pinned.length >= MAX_PINNED) return false;
  l.pinned.push(id); return true;
}
export function toggleFold(l, id) {
  const i = l.collapsed.indexOf(id);
  if (i >= 0) l.collapsed.splice(i, 1); else l.collapsed.push(id);
}
// ---------- plegables genéricos (config.ui.folded: ids plegados; se sincroniza con la config) ----------
// Conserva las demás claves de config.ui (la parte B añade el tema ahí).
export function normalizeUi(u) {
  const src = u && typeof u === 'object' ? u : {};
  return { ...src, folded: Array.isArray(src.folded) ? uniq(src.folded.filter((i) => typeof i === 'string')) : [] };
}
export const isFolded = (cfg, id) => !!(cfg && cfg.ui && Array.isArray(cfg.ui.folded) && cfg.ui.folded.includes(id));
// Muta cfg.ui.folded: pliega o despliega `id`. Devuelve true si queda plegado.
export function toggleFolded(cfg, id) {
  cfg.ui = normalizeUi(cfg.ui);
  const i = cfg.ui.folded.indexOf(id);
  if (i >= 0) { cfg.ui.folded.splice(i, 1); return false; }
  cfg.ui.folded.push(id); return true;
}

// Sube/baja dentro de su grupo (fijadas con fijadas, el resto con el resto).
export function moveSection(l, id, dir) {
  const swap = (a, i, j) => { [a[i], a[j]] = [a[j], a[i]]; };
  const pi = l.pinned.indexOf(id);
  if (pi >= 0) { const j = pi + dir; if (j >= 0 && j < l.pinned.length) swap(l.pinned, pi, j); return; }
  const rest = l.order.filter((i) => !l.pinned.includes(i)), ri = rest.indexOf(id), j = ri + dir;
  if (ri < 0 || j < 0 || j >= rest.length) return;
  swap(rest, ri, j);
  let n = 0; l.order = l.order.map((i) => (l.pinned.includes(i) ? i : rest[n++]));
}

// ---------- alimentos, recetas y tiempos de comida (valores por defecto) ----------
export const UNITS = ['g', 'ml', 'unid', 'cda', 'sobre'];
const fd = (id, name, brand, unit, base, kcal, c, p, g, na, approx = false) => ({ id, name, brand, unit, base, kcal, c, p, g, na, approx });
export function defaultFoods() {
  return [
    fd('platano', 'Plátano de seda', '', 'g', 100, 83, 21, 1.5, 0.3, 1),
    fd('avena', 'Avena', 'Grano de Oro', 'g', 100, 410, 65, 15, 10, 5, true),
    fd('leche', 'Leche deslactosada semidescremada', 'Gloria', 'ml', 250, 223, 35, 7.8, 3.5, 125, true),
    fd('yogurt', 'Yogurt descremado durazno', 'Slim', 'g', 80, 58, 5.2, 2.7, 0.1, 40, true),
    fd('arroz', 'Arroz cocido', '', 'g', 300, 387, 83.7, 8, 0.8, 300, true),
    fd('huevo-rev', 'Huevo revuelto', '', 'unid', 1, 91, 1, 6.5, 7.6, 140, true),
    fd('huevo-frito', 'Huevo frito', '', 'unid', 1, 89, 0.4, 6.2, 6.8, 140, true),
    fd('pollo', 'Filete de pechuga de pollo', '', 'g', 150, 180, 0, 45, 0, 100, true),
    fd('fideos', 'Fideos tornillo', 'Bells', 'g', 130, 473, 97.5, 16.9, 1.7, 8, true),
    fd('carne-molida', 'Carne molida', '', 'g', 100, 254, 0, 17, 20, 70, true),
    fd('salsa-tomate', 'Salsa de tomate', '', 'g', 100, 30, 6, 1.5, 0.2, 450, true),
    fd('sillao', 'Sillao', '', 'cda', 1, 8, 0.8, 1.3, 0, 900, true),
    fd('mayonesa', 'Mayonesa', '', 'cda', 1, 100, 0, 0, 11, 90, true),
    fd('sazonador', 'Sazonador en sobre', '', 'sobre', 1, 15, 2, 0.5, 0.3, 500, true),
    fd('ciabatta', 'Pan ciabatta', '', 'unid', 1, 210, 40, 7, 2.5, 400, true),
    fd('miel', 'Miel', '', 'cda', 1, 64, 17, 0, 0, 1),
    fd('sal-maras', 'Sal de Maras', '', 'g', 1.5, 0, 0, 0, 0, 575),
  ];
}
const it = (food, qty) => ({ food, qty });
export function defaultRecipes() {
  return [
    { id: 'batido', name: 'Batido', items: [it('platano', 100), it('avena', 100), it('leche', 250), it('yogurt', 80)] },
    { id: 'arroz-huevo-pollo', name: 'Arroz con huevo revuelto y pollo', items: [it('arroz', 300), it('huevo-rev', 3), it('pollo', 150)] },
    { id: 'arroz-huevo', name: 'Arroz con huevo revuelto', items: [it('arroz', 300), it('huevo-rev', 3)] },
    { id: 'fideos-huevo', name: 'Fideos con huevo frito', items: [it('fideos', 130), it('huevo-frito', 3)] },
    { id: 'fideos-carne', name: 'Fideos con carne molida y huevo', items: [it('fideos', 130), it('carne-molida', 100), it('huevo-frito', 2), it('salsa-tomate', 100)] },
    { id: 'snack', name: 'Ciabatta con plátano y miel', items: [it('ciabatta', 1), it('platano', 100), it('miel', 1)] },
  ];
}
export const DEFAULT_EXTRAS = ['sillao', 'mayonesa', 'salsa-tomate', 'sazonador'];
const mt = (id, name, recipes, optional = false, extras = []) => ({ id, name, recipes, optional, addsToTotal: true, extras });
// Los ids m1..m5 son los de las comidas viejas: así no se pierde lo marcado en días pasados.
export function defaultMeals() {
  return [
    mt('m1', 'Desayuno', ['batido']),
    mt('m2', 'Media mañana', ['batido']),
    mt('m4', 'Almuerzo', ['arroz-huevo-pollo', 'arroz-huevo'], false, DEFAULT_EXTRAS),
    mt('m3', 'Cena', ['fideos-huevo', 'fideos-carne'], false, DEFAULT_EXTRAS),
    mt('m5', 'Snack', ['snack'], true),
  ];
}
export const DEFAULT_GOALS = { kcal: 3058, c: 413, p: 122, g: 102, na: 2000, steps: 8000 };
export function defaultGoals() { return { ...DEFAULT_GOALS }; }
export const QUICK_EXTRAS = [
  { food: 'sillao', label: 'Sillao', qty: 1 },
  { food: 'mayonesa', label: 'Mayonesa', qty: 1 },
  { food: 'salsa-tomate', label: 'Salsa', qty: 50 },
  { food: 'sazonador', label: 'Sazonador', qty: 1 },
];

// ---------- migración ----------
// Comidas viejas (sin `recipes`) -> tiempos nuevos conservando el id. Lo que no es de la plantilla se conserva
// como tiempo sin recetas (usa sus kcal/macros viejos).
export function migrateMeals(meals) {
  return addMealExtras(migrateMealsBase(meals));
}
// meal.extras (alimentos que se ofrecen como chips): si falta, Almuerzo y Cena traen los de siempre; el resto []. No pisa lo del usuario.
export function addMealExtras(meals) {
  return meals.map((m) => (m && !Array.isArray(m.extras) ? { ...m, extras: (m.id === 'm4' || m.id === 'm3') ? [...DEFAULT_EXTRAS] : [] } : m));
}
// food.usualQty: cantidad habitual (por defecto la base de la porción; la salsa de tomate 50). No pisa lo del usuario.
export function migrateFoods(foods) {
  return foods.map((f) => (f && !(Number(f.usualQty) > 0) ? { ...f, usualQty: f.id === 'salsa-tomate' ? 50 : (Number(f.base) > 0 ? Number(f.base) : 1) } : f));
}
export const usualQty = (f) => (Number(f.usualQty) > 0 ? Number(f.usualQty) : (Number(f.base) > 0 ? Number(f.base) : 1));
// Paso del stepper de un extra: 1 para unid/cda/sobre, 10 para g/ml.
export const extraStep = (f) => (f.unit === 'g' || f.unit === 'ml' ? 10 : 1);
function migrateMealsBase(meals) {
  if (!Array.isArray(meals)) return defaultMeals();
  if (meals.every((m) => m && Array.isArray(m.recipes))) return meals;
  const tpl = new Map(defaultMeals().map((m) => [m.id, m]));
  const allLegacyDefault = meals.every((m) => m && !Array.isArray(m.recipes) && tpl.has(m.id));
  if (allLegacyDefault) {
    const have = new Set(meals.map((m) => m.id));
    return defaultMeals().filter((m) => have.has(m.id));
  }
  return meals.map((m) => {
    if (!m || Array.isArray(m.recipes)) return m;
    if (tpl.has(m.id)) return { ...tpl.get(m.id) };
    return { ...m, recipes: [], optional: !!m.optional, addsToTotal: m.addsToTotal !== false };
  });
}
// goals: migra kcalGoal viejo (si el usuario lo cambió; si sigue en 3000 usa 3058) y completa lo que falte.
export function migrateGoals(config) {
  const def = defaultGoals(), g = config && config.goals && typeof config.goals === 'object' ? config.goals : null;
  const out = { ...def };
  if (g) { for (const k of Object.keys(def)) { const v = Number(g[k]); if (isFinite(v) && v >= 0 && g[k] !== '' && g[k] != null) out[k] = v; } return out; }
  const kg = Number(config && config.kcalGoal);
  if (kg > 0 && kg !== 3000) out.kcal = kg;
  return out;
}

// ---------- cálculos ----------
const zero = () => ({ kcal: 0, c: 0, p: 0, g: 0, na: 0 });
const addTo = (a, b) => { a.kcal += b.kcal || 0; a.c += b.c || 0; a.p += b.p || 0; a.g += b.g || 0; a.na += b.na || 0; return a; };
const foodMap = (cfg) => new Map((cfg.foods || []).map((f) => [f.id, f]));
// Nutrientes de `qty` unidades del alimento (los datos del alimento son por `base` unidades).
export function foodPer(f, qty) {
  const k = (Number(qty) || 0) / (Number(f.base) > 0 ? Number(f.base) : 1);
  return { kcal: (Number(f.kcal) || 0) * k, c: (Number(f.c) || 0) * k, p: (Number(f.p) || 0) * k, g: (Number(f.g) || 0) * k, na: (Number(f.na) || 0) * k };
}
// items = [{ food, qty }] -> { total, parts: [{ id, name, ...nutrientes }] } (parts agrupado por alimento)
export function itemsTotals(cfg, items) {
  const fm = foodMap(cfg), total = zero(), by = new Map();
  for (const x of items || []) {
    const f = fm.get(x.food); if (!f) continue;
    const t = foodPer(f, x.qty);
    addTo(total, t);
    const cur = by.get(f.id) || { id: f.id, name: f.name, ...zero() };
    addTo(cur, t); by.set(f.id, cur);
  }
  return { total, parts: [...by.values()] };
}
export function recipeTotals(cfg, recipe) { return recipe ? itemsTotals(cfg, recipe.items).total : zero(); }
// Receta elegida para ese tiempo en ese día (si no hay, la primera del tiempo).
export function mealRecipe(cfg, meal, st) {
  const ids = (meal.recipes || []).filter((id) => (cfg.recipes || []).some((r) => r.id === id));
  const pick = st && st.recipe && ids.includes(st.recipe) ? st.recipe : ids[0];
  return pick ? cfg.recipes.find((r) => r.id === pick) : null;
}
// Total del tiempo: receta + extras. Sin recetas usa los kcal/macros viejos si existen.
export function mealTotals(cfg, meal, st) {
  const rec = mealRecipe(cfg, meal, st), extras = (st && Array.isArray(st.extras)) ? st.extras : [];
  const items = [...(rec ? rec.items : []), ...extras];
  const r = itemsTotals(cfg, items);
  if (!rec && !(meal.recipes || []).length && (meal.kcal || meal.protein || meal.carbs || meal.fat)) {
    addTo(r.total, { kcal: Number(meal.kcal) || 0, c: Number(meal.carbs) || 0, p: Number(meal.protein) || 0, g: Number(meal.fat) || 0, na: 0 });
  }
  return { ...r, recipe: rec };
}
export const SALT_ID = 'sal-maras', SALT_DEFAULT_NA = 575;
// Sal de Maras: si el hábito está marcado ese día suma su sodio (valor del alimento si existe).
export function saltTotals(cfg, day) {
  if (!day || !day.habits || !(day.habits[SALT_ID] > 0)) return null;
  const f = (cfg.foods || []).find((x) => x.id === SALT_ID);
  const t = f ? foodPer(f, f.base) : { ...zero(), na: SALT_DEFAULT_NA };
  return { ...t, name: f ? f.name : 'Sal de Maras' };
}
// Totales del día: eaten (solo lo marcado Comida), planned (el plan del día) y los que más sodio aportan (de lo comido).
export function dayTotals(cfg, day) {
  const eaten = zero(), planned = zero(), src = new Map();
  for (const m of cfg.meals || []) {
    if (m.addsToTotal === false) continue;
    const st = ((day && day.meals) || {})[m.id] || {};
    const t = mealTotals(cfg, m, st);
    if (!m.optional || st.prepared || st.eaten) addTo(planned, t.total);
    if (st.eaten) { addTo(eaten, t.total); for (const p of t.parts) src.set(p.name, (src.get(p.name) || 0) + p.na); }
  }
  const salt = saltTotals(cfg, day);
  if (salt) { addTo(eaten, salt); addTo(planned, salt); src.set(salt.name, (src.get(salt.name) || 0) + salt.na); }
  const top = [...src.entries()].filter(([, na]) => na > 0).sort((a, b) => b[1] - a[1]).map(([name, na]) => ({ name, na }));
  return { eaten, planned, top };
}
// Nivel de sodio: 'ok' | 'warn' (pasa la meta) | 'bad' (pasa 1,25x)
export function sodiumLevel(na, goal) {
  if (!(goal > 0)) return 'ok';
  return na > goal * 1.25 ? 'bad' : na > goal ? 'warn' : 'ok';
}
// Recetas que usan un alimento (para no borrarlo si está en uso).
export function recipesUsingFood(cfg, foodId) { return (cfg.recipes || []).filter((r) => (r.items || []).some((x) => x.food === foodId)); }
export function unitLabel(u) { return { g: 'g', ml: 'ml', unid: 'unid', cda: 'cda', sobre: 'sobre' }[u] || u || ''; }

// Arrastrar: pone `id` en el lugar de `targetId` dentro del mismo grupo (fijadas con fijadas, el resto con el resto). Muta l. Devuelve true si cambió.
export function reorderSection(l, id, targetId) {
  if (id === targetId) return false;
  const move = (a) => { const i = a.indexOf(id), j = a.indexOf(targetId); if (i < 0 || j < 0) return false; a.splice(i, 1); a.splice(j, 0, id); return true; };
  if (l.pinned.includes(id) || l.pinned.includes(targetId)) return l.pinned.includes(id) && l.pinned.includes(targetId) ? move(l.pinned) : false;
  const rest = l.order.filter((i) => !l.pinned.includes(i));
  if (!move(rest)) return false;
  let n = 0; l.order = l.order.map((i) => (l.pinned.includes(i) ? i : rest[n++]));
  return true;
}
