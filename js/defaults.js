// Hábitos y comidas iniciales. No hay datos personales: solo la plantilla de partida.

const daily = { type: 'daily' };

function h(id, name, block, icon, extra = {}) {
  return { id, name, block, icon, optional: false, freq: daily, timesPerDay: 1, archived: false, ...extra };
}

export function defaultConfig() {
  return {
    habits: [
      // Mañana
      h('hipopresivos', 'Hipopresivos (en ayunas)', 'manana', 'bolt'),
      h('lavar-cara', 'Lavar cara (CeraVe)', 'manana', 'drop'),
      h('hielo-cara', 'Hielo en la cara', 'manana', 'snow'),
      h('preparar-comidas', 'Preparar comidas del día', 'manana', 'utensils'),
      h('bloqueador', 'Bloqueador solar', 'manana', 'sun', { optional: true, archived: true }),
      // Tarde
      h('vaselina-roja', 'Vaselina roja en labios', 'tarde', 'lips', { optional: true }),
      h('sal-maras', 'Sal de Maras ¼ cdta', 'tarde', 'sparkles', { optional: true }),
      h('pasos', '8.000 pasos', 'tarde', 'walk'),
      h('limpiar-cuarto', 'Limpiar/ordenar cuarto', 'tarde', 'home', { freq: { type: 'perWeek', n: 1 } }),
      // Noche
      h('retinol', 'Retinol', 'noche', 'moon', { freq: { type: 'weekdays', days: [1, 3, 5] } }),
      h('aquaphor', 'Aquaphor en labios', 'noche', 'lips'),
      h('vaselina-cejas', 'Vaselina en cejas', 'noche', 'sparkles'),
      h('agua-hielo-sal', 'Agua con hielo y sal', 'noche', 'snow', { optional: true }),
      h('gopack', 'Registrar pedidos GoPack', 'noche', 'box', { optional: true }),
      h('masaje-facial', 'Masaje facial', 'noche', 'heart', { optional: true, freq: { type: 'perWeek', n: 2 } }),
      h('basura', 'Sacar la basura', 'noche', 'trash', { optional: true, freq: { type: 'everyN', n: 2 } }),
    ],
    meals: [
      { id: 'm1', name: 'Batido 1', kcal: 0, protein: 0, carbs: 0, fat: 0, optional: false, addsToTotal: true, note: 'por completar' },
      { id: 'm2', name: 'Batido 2', kcal: 0, protein: 0, carbs: 0, fat: 0, optional: false, addsToTotal: true, note: 'por completar' },
      { id: 'm3', name: 'Fideos con 3 huevos', kcal: 0, protein: 0, carbs: 0, fat: 0, optional: false, addsToTotal: true, note: 'por completar' },
      { id: 'm4', name: 'Arroz 300 g + pollo 150 g + 3 huevos', kcal: 1050, protein: 0, carbs: 0, fat: 0, optional: false, addsToTotal: true, note: 'estimado' },
      { id: 'm5', name: 'Snack pre-entreno (ciabatta + plátano + miel)', kcal: 0, protein: 0, carbs: 0, fat: 0, optional: true, addsToTotal: true, note: 'por completar' },
    ],
    waterGoalMl: 3000,
    waterMaxPerHourMl: 500,
    waterSchedule: { start: '08:00', end: '22:00', intervalMin: 150, doseMl: 500 },
    kcalGoal: 3000,
    sleep: { wakeFrom: '08:00', wakeTo: '09:00', bedFrom: '22:30', bedTo: '00:00' },
    melatonin: { maxConsecutive: 2 },
  };
}
