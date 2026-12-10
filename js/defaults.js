// Hábitos y comidas iniciales. No hay datos personales: solo la plantilla de partida.
import { defaultSupplements, defaultCaffeine } from './supps.js';
import { defaultFoods, defaultRecipes, defaultMeals, defaultGoals, normalizeLayout } from './food.js';

const daily = { type: 'daily' };

function h(id, name, block, icon, extra = {}) {
  return { id, name, block, icon, optional: false, freq: daily, timesPerDay: 1, archived: false, ...extra };
}

// ---------- gimnasio ----------
function ex(id, name, muscle, part, group, extra = {}) {
  return { id, name, label: '', muscle, part, group, slot: '', sets: 2, warmup: false, rest: 180, repMin: 4, repMax: 8, unit: 'kg', kgOnly: false, straps: false, archived: false, subs: [], ...extra };
}
const sub = (id, name, part = '', extra = {}) => ({ id, name, part, ...extra });

export function defaultGym() {
  return {
    // free = Upper o Lower a elección (vie/sáb)
    week: { 1: 'upper', 2: 'lower', 3: 'upper', 4: 'opt', 5: 'free', 6: 'free', 0: 'rest' },
    exercises: [
      // Upper: pecho fijo
      ex('flies', 'Flies de pecho', 'Pecho', 'pecho medio', 'upper', { warmup: true }),
      ex('pecho-sup', 'Pecho superior en máquina', 'Pecho', 'haz clavicular (pecho superior)', 'upper'),
      ex('pecho-sentado', 'Máquina de pecho sentado', 'Pecho', 'pecho inferior / esternal', 'upper', { sets: 1 }),
      // Upper: espalda (rotación)
      ex('dorsal-sup', 'Jalón al pecho', 'Espalda', 'dorsal superior', 'upper', { slot: 'back', label: 'Dorsal sup', straps: true }),
      ex('dorsal-inf', 'Jalón unilateral supino con apoyo de pecho', 'Espalda', 'dorsal inferior (medio-bajo)', 'upper', { slot: 'back', label: 'Dorsal inf', straps: true, subs: [sub('dorsal-inf-s1', 'Jalón unilateral en polea', 'dorsal inferior (medio-bajo)')] }),
      ex('densidad', 'Remo con apoyo de pecho', 'Espalda', 'densidad: trapecio medio y romboides', 'upper', { slot: 'back', label: 'Densidad', straps: true, subs: [sub('densidad-s1', 'Seal row con mancuernas en banco inclinado', 'densidad: trapecio medio y romboides', { kgOnly: true })] }),
      // Upper: hombro
      ex('militar', 'Press militar en máquina', 'Hombro', 'deltoides anterior', 'upper', { slot: 'military' }),
      ex('laterales', 'Laterales en polea', 'Hombro', 'deltoides lateral', 'upper', { slot: 'lateral', sets: 3 }),
      // Upper: bíceps (rotación)
      ex('predicador', 'Curl predicador', 'Bíceps', 'cabeza corta', 'upper', { slot: 'biceps', label: 'Predicador', subs: [sub('predicador-s1', 'Curl predicador unilateral', 'cabeza corta'), sub('predicador-s2', 'Curl predicador bilateral', 'cabeza corta')] }),
      ex('bayesian', 'Curl bayesian en polea', 'Bíceps', 'cabeza larga', 'upper', { slot: 'biceps', label: 'Bayesian', subs: [sub('bayesian-s1', 'Curl con mancuerna sentado inclinado', 'cabeza larga', { kgOnly: true })] }),
      ex('martillo', 'Martillo con cuerda en polea', 'Bíceps', 'braquial y braquiorradial', 'upper', { slot: 'biceps', label: 'Martillo', subs: [sub('martillo-s1', 'Martillo con mancuerna', 'braquial y braquiorradial', { kgOnly: true })] }),
      // Upper: tríceps fijo
      ex('frances-polea', 'Press francés en polea', 'Tríceps', 'cabeza larga', 'upper'),
      ex('triceps-unilateral', 'Extensión unilateral en polea, agarre neutro', 'Tríceps', 'cabeza lateral y medial', 'upper'),
      // Lower
      ex('prensa', 'Prensa', 'Cuádriceps', 'cuádriceps', 'lower', { warmup: true, rest: 240 }),
      ex('peso-muerto', 'Peso muerto', 'Isquios', 'isquios y espalda baja', 'lower', { warmup: true, rest: 240, straps: true }),
      ex('aductores', 'Aductores', 'Aductores', 'aductores', 'lower', { warmup: true, sets: 3 }),
      ex('extension', 'Extensión de cuádriceps', 'Cuádriceps', 'cuádriceps / recto femoral', 'lower'),
      ex('curl-femoral', 'Curl femoral', 'Isquios', 'isquios', 'lower'),
      ex('pantorrilla', 'Pantorrilla (gemelo)', 'Pantorrilla', 'gemelo, rodilla extendida', 'lower'),
      // Opcionales
      ex('crunch-polea', 'Crunch en polea arrodillado', 'Abdomen', 'abdomen', 'abs', { warmup: true, sets: 3, repMin: 10, repMax: 15 }),
      ex('elev-piernas', 'Elevación de piernas apoyado en codos', 'Abdomen', 'abdomen bajo', 'abs', { sets: 3, repMin: 10, repMax: 15 }),
      ex('curl-inverso', 'Curl inverso en polea', 'Antebrazo', 'cara externa (braquiorradial)', 'forearm', { sets: 3, repMin: 10, repMax: 12 }),
      ex('curl-muneca', 'Curl de muñeca con mancuerna', 'Antebrazo', 'cara interna (flexores)', 'forearm', { sets: 3, repMin: 10, repMax: 12, kgOnly: true }),
      ex('gemelo-extra', 'Gemelo extra', 'Pantorrilla', 'gemelo, rodilla extendida', 'calf-extra'),
      ex('soleo', 'Sóleo sentado', 'Pantorrilla', 'sóleo, rodilla flexionada', 'calf-extra'),
    ],
    rotations: {
      back: { parts: ['dorsal-sup', 'dorsal-inf', 'densidad'], pattern: [2, 2, 1] },
      biceps: { parts: ['predicador', 'bayesian', 'martillo'], pattern: [2, 2, 1], mustTwo: 'bayesian' },
    },
    military: { perWeek: 2 },
    optional: { abs: { perWeek: [2, 3] }, forearm: { perWeek: [2, 3] }, calfExtra: { perWeek: 1 } },
  };
}

// ---------- tareas y compras ----------
function localKey(d = new Date()) { const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; }
function mondayKey() { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return localKey(d); }
export function defaultTasks() {
  const now = Date.now(), wk = mondayKey();
  return [
    { id: 'wa-business', title: 'Sacar número de WhatsApp Business', due: null, week: null, important: true, chain: [], doneAt: null, createdAt: now, firstDue: null },
    { id: 'decorar-cuarto', title: 'Decorar el cuarto', due: null, week: wk, important: false, chain: [], doneAt: null, createdAt: now, firstDue: null },
  ];
}
const shopItem = (id, name, cat, extra = {}) => ({ id, name, price: 0, link: '', cat, recurring: false, bought: false, boughtAt: null, ...extra });
export function defaultShopping() {
  return {
    budget: 0,
    items: [
      shopItem('s-bloqueador', 'Bloqueador solar', 'skincare'),
      shopItem('s-retinal', 'Retinal', 'skincare'),
      shopItem('s-creatina', 'Creatina', 'suplemento'),
      shopItem('s-ashwagandha', 'Ashwagandha', 'suplemento'),
      shopItem('s-makro', 'Comida en Makro', 'comida', { recurring: true }),
    ],
  };
}

export function defaultConfig() {
  return {
    gym: defaultGym(),
    habits: [
      // Mañana
      h('hipopresivos', 'Hipopresivos (en ayunas)', 'manana', 'bolt', { fasting: true }),
      h('lavar-cara', 'Lavar cara (CeraVe) mañana', 'manana', 'drop'),
      h('hielo-cara', 'Hielo en la cara', 'manana', 'snow'),
      h('preparar-comidas', 'Preparar comidas del día', 'manana', 'utensils'),
      h('bloqueador', 'Bloqueador solar', 'manana', 'sun', { optional: true, archived: true }),
      // Tarde
      h('vaselina-roja', 'Vaselina roja en labios', 'tarde', 'lips', { optional: true }),
      h('sal-maras', 'Sal de Maras ¼ cdta', 'tarde', 'sparkles', { optional: true }),
      h('pasos', '8.000 pasos', 'tarde', 'walk'),
      h('limpiar-cuarto', 'Limpiar/ordenar cuarto', 'tarde', 'home', { freq: { type: 'perWeek', n: 1 } }),
      // Noche
      h('lavar-cara-noche', 'Lavar cara (CeraVe) noche', 'noche', 'drop'),
      h('retinol', 'Retinol', 'noche', 'moon', { freq: { type: 'weekdays', days: [1, 3, 5] } }),
      h('aquaphor', 'Aquaphor en labios', 'noche', 'lips'),
      h('vaselina-cejas', 'Vaselina en cejas', 'noche', 'sparkles'),
      h('agua-hielo-sal', 'Agua con hielo y sal', 'noche', 'snow', { optional: true }),
      h('gopack', 'Registrar pedidos GoPack', 'noche', 'box', { optional: true }),
      h('masaje-facial', 'Masaje facial', 'noche', 'heart', { optional: true, freq: { type: 'perWeek', n: 2 } }),
      h('basura', 'Sacar la basura', 'noche', 'trash', { optional: true, freq: { type: 'everyN', n: 2 } }),
    ],
    foods: defaultFoods(),
    recipes: defaultRecipes(),
    meals: defaultMeals(),
    goals: defaultGoals(),
    hoyLayout: normalizeLayout(null),
    supplements: defaultSupplements(),
    caffeine: defaultCaffeine(),
    waterGoalMl: 3300,
    waterMaxPerHourMl: 500,
    waterSchedule: { mode: 'auto', doseMl: 500, stopBeforeBedMin: 180, times: [], mls: {} },
    showMelatonin: true,
    ui: { folded: [] },
    mig: { lote2: true, loteB: true },
    sleep: { wakeFrom: '08:00', wakeTo: '09:00', bedFrom: '23:00', bedTo: '00:00' },
    melatonin: { maxConsecutive: 2 },
    tasks: defaultTasks(),
    shopping: defaultShopping(),
  };
}
