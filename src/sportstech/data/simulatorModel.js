export const SIMULATOR_DEFAULTS = {
  totalBudget: 60000,
  minBudget: 15000,
  maxBudget: 250000,
  stepBudget: 5000,
  currency: 'MXN',
  pctProspecting: 45,
  pctSem: 30,
  pctRetargeting: 25,
  hypotheticalLabel: 'Modelo de simulación 100% hipotético · Supuestos transparentes',
  modelParameters: {
    prospecting: {
      label: 'TOFU · Branding + Prospecting',
      cpmMxn: 65,
      ctr: 0.016,
      leadRate: 0.09,
      conversionRate: 0.08,
      retentionRate: 0.52,
    },
    sem: {
      label: 'MOFU · SEM + Landing Guía Pumas',
      cpmMxn: 320,
      ctr: 0.048,
      leadRate: 0.16,
      conversionRate: 0.15,
      retentionRate: 0.62,
    },
    retargeting: {
      label: 'BOFU ($) · Performance + Retargeting',
      cpmMxn: 135,
      ctr: 0.028,
      leadRate: 0.18,
      conversionRate: 0.22,
      retentionRate: 0.68,
    },
    avgQuarterlyLtvMxn: 820,
  },
};

function safeNonNegative(value, fallback = 0) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return num;
}

export function computeBudgetSimulation({
  totalBudget = SIMULATOR_DEFAULTS.totalBudget,
  pctProspecting = SIMULATOR_DEFAULTS.pctProspecting,
  pctSem = SIMULATOR_DEFAULTS.pctSem,
  pctRetargeting = SIMULATOR_DEFAULTS.pctRetargeting,
} = {}) {
  const budget = Math.max(1000, safeNonNegative(totalBudget, SIMULATOR_DEFAULTS.totalBudget));

  const rawP = safeNonNegative(pctProspecting, 0);
  const rawS = safeNonNegative(pctSem, 0);
  const rawR = safeNonNegative(pctRetargeting, 0);
  const sumPct = rawP + rawS + rawR;

  const shareP = sumPct > 0 ? rawP / sumPct : 0.45;
  const shareS = sumPct > 0 ? rawS / sumPct : 0.3;
  const shareR = sumPct > 0 ? rawR / sumPct : 0.25;

  const params = SIMULATOR_DEFAULTS.modelParameters;

  const channels = [
    {
      id: 'prospecting',
      code: 'TOF',
      stage: 'TOFU · Prospecting',
      share: shareP,
      budget: Math.round(budget * shareP),
      ...params.prospecting,
    },
    {
      id: 'sem',
      code: 'MOF',
      stage: 'MOFU · SEM + Landing',
      share: shareS,
      budget: Math.round(budget * shareS),
      ...params.sem,
    },
    {
      id: 'retargeting',
      code: 'BOF',
      stage: 'BOFU ($) · Retargeting',
      share: shareR,
      budget: Math.round(budget * shareR),
      ...params.retargeting,
    },
  ];

  const stageBreakdown = channels.map((ch) => {
    const impressions = Math.round((ch.budget / ch.cpmMxn) * 1000);
    const alcance = Math.round(impressions * 0.72);
    const clics = Math.round(impressions * ch.ctr);
    const leads = Math.round(clics * ch.leadRate);
    const conversiones = Math.round(leads * ch.conversionRate);
    const renovaciones = Math.round(conversiones * ch.retentionRate);

    return {
      id: ch.id,
      code: ch.code,
      stage: ch.stage,
      sharePct: Math.round(ch.share * 100),
      budget: ch.budget,
      impressions,
      alcance,
      clics,
      leads,
      conversiones,
      renovaciones,
      cpmMxn: ch.cpmMxn,
      ctrPct: Number((ch.ctr * 100).toFixed(1)),
      leadRatePct: Math.round(ch.leadRate * 100),
      conversionRatePct: Math.round(ch.conversionRate * 100),
      retentionRatePct: Math.round(ch.retentionRate * 100),
      hypothetical: true,
    };
  });

  const alcance = stageBreakdown.reduce((acc, item) => acc + item.alcance, 0);
  const clics = stageBreakdown.reduce((acc, item) => acc + item.clics, 0);
  const leads = stageBreakdown.reduce((acc, item) => acc + item.leads, 0);
  const conversiones = stageBreakdown.reduce((acc, item) => acc + item.conversiones, 0);
  const renovaciones = stageBreakdown.reduce((acc, item) => acc + item.renovaciones, 0);

  const cpl = leads > 0 ? Math.round(budget / leads) : 0;
  const cac = conversiones > 0 ? Math.round(budget / conversiones) : 0;
  const estimatedRevenue = Math.round(conversiones * params.avgQuarterlyLtvMxn);
  const roas = budget > 0 ? Number((estimatedRevenue / budget).toFixed(2)) : 0;

  return {
    isHypothetical: true,
    disclaimer:
      'Proyección 100% hipotética para la mesa del técnico; las cifras dependen de supuestos académicos de CPM, CTR, tasa de lead, conversión y retención.',
    inputs: {
      totalBudget: budget,
      pctProspecting: Math.round(shareP * 100),
      pctSem: Math.round(shareS * 100),
      pctRetargeting: Math.round(shareR * 100),
    },
    alcance,
    clics,
    leads,
    conversiones,
    renovaciones,
    cpl,
    cac,
    roas,
    estimatedRevenue,
    stageBreakdown,
    scorebugKpis: {
      alcance: { label: 'Alcance', value: alcance, formatted: alcance.toLocaleString('es-MX'), hypothetical: true },
      leads: { label: 'Leads', value: leads, formatted: leads.toLocaleString('es-MX'), hypothetical: true },
      conversiones: {
        label: 'Conversiones ($)',
        value: conversiones,
        formatted: conversiones.toLocaleString('es-MX'),
        hypothetical: true,
      },
      renovaciones: {
        label: 'Renovaciones ($)',
        value: renovaciones,
        formatted: renovaciones.toLocaleString('es-MX'),
        hypothetical: true,
      },
    },
    assumptions: [
      'Prospecting (TOFU): CPM hipotético $65 MXN · CTR 1.6% · Lead 9% · Conversión 8% · Retención 52%.',
      'SEM + Landing Guía Pumas (MOFU): CPM equivalente hipotético $320 MXN · CTR 4.8% · Lead 16% · Conversión 15% · Retención 62%.',
      'Performance + Retargeting (BOFU $): CPM hipotético $135 MXN · CTR 2.8% · Lead 18% · Conversión 22% · Retención 68%.',
      'Factor de alcance único estimado sobre impresiones: 72% (frecuencia promedio controlada de 1.39x, hipotético).',
      'Ingreso trimestral estimado (LTV hipotético): $820 MXN por alta activa (suscripción Premium/Familia + actividad controlada bajo límite de gasto +18).',
    ],
  };
}

export const FINAL_INSIGHT = {
  tag: 'INSIGHT FINAL · CASO REAL GABRIELA',
  headline:
    '"Quiero vivir los partidos de mis Pumas con más emoción y aprender de esto de las apuestas, pero sin poner en riesgo mi dinero ni mis datos, y sin perder tiempo."',
  subline:
    'Gabriela no busca una app de apuestas; la descubre porque le hablamos de Pumas. La confianza (+18, pago con su banco y Modo Aprende) convierte su interés en pago, y la costumbre + SportsPoints la retienen y la llevan a invitar a su hijo.',
  valueProposition: 'Tus Pumas en datos: entiende, decide y, si quieres, apuesta con control.',
};

export const SALES_PITCH = {
  title: 'Discurso de venta · Silbatazo final',
  hook: 'Profesora, en 90 minutos demostramos cómo el método de la clase conquista a una consumidora exigente sin venderle promesas vacías.',
  paragraphs: [
    'Partimos de datos reales de Gabriela Montes de Oca Gómez: fan de Pumas desde la Prepa 2 de la UNAM, administradora práctica (80/20), usuaria de apps y banca digital, amante de los puntos (Sam\'s y BBVA) y cautelosa frente al hackeo y a marcas nuevas.',
    'A diferencia de un apostador impulsivo, Gabriela nunca ha apostado porque no sabe y le cuesta, pero sí estaría dispuesta si entra gratis por Pumas, aprende sin dinero real en el Modo Aprende y define su propio límite de gasto (+18 y juego responsable).',
    'Por eso encadenamos sus cinco etapas exactas: Branding + Prospecting + SEM para que nos descubra en frío; Landing Guía Pumas para ganar confianza y captar el Lead; Performance + Retargeting con prueba gratis de 7 días y 500 SportsPoints para cerrar ($); y Brandformance + Remarketing + Referidos para que recupere valor cada jornada e invite a su hijo de 21 años con el Plan Familia.',
  ],
  keyTakeaways: [
    'Reconocimiento = descubrir la marca en frío con Pumas (NO reconocer necesidad).',
    'Consideración = vencer el miedo al hackeo con seguridad visible y captar el Lead.',
    'Decisión ($), Retención ($) y Fidelización ($) = dinero en juego, recuperación de valor, SportsPoints y Plan Familia.',
    'Todas las proyecciones y precios ($49 / $79 MXN) son hipotéticos y auditables en el simulador.',
  ],
  closingCta:
    'SportsTech para Gabriela: emoción azul y oro, control total y juego responsable (+18).',
};

export const MATCH_STATS = {
  isHypothetical: true,
  disclaimer:
    'Estadísticas finales hipotéticas proyectadas para ilustrar el desempeño del embudo de SportsTech en el caso Gabriela.',
  possession: {
    title: 'Posesión estratégica: Branding vs Performance',
    brandingPct: 44,
    performancePct: 56,
    brandingLabel: 'Branding, Confianza y Seguridad (TOFU + Brandformance)',
    performanceLabel: 'Performance, SEM y Retargeting (Leads + Conversiones $)',
    note: 'Balance hipotético calibrado para una compradora cautelosa que primero exige reputación y luego responde a puntos y prueba gratis.',
  },
  channelHeatmap: [
    {
      channel: 'Instagram / FB Reels',
      tofu: 92,
      mofu: 54,
      bofu: 38,
      ret: 28,
      primaryRole: 'Branding + Prospecting en frío (Pumas)',
      note: 'Hipotético · mayor volumen de alcance en mujeres 40-50 CDMX.',
    },
    {
      channel: 'Google Search (SEM)',
      tofu: 68,
      mofu: 94,
      bofu: 62,
      ret: 22,
      primaryRole: 'Intención activa de resultados y validación de seguridad',
      note: 'Hipotético · puente clave entre Reconocimiento y Consideración.',
    },
    {
      channel: 'Landing Guía Pumas',
      tofu: 25,
      mofu: 96,
      bofu: 74,
      ret: 30,
      primaryRole: 'Captación de Leads + candado de privacidad + demo 30 s',
      note: 'Hipotético · eje central de conversión a contacto.',
    },
    {
      channel: 'Display / Social Retargeting',
      tofu: 15,
      mofu: 48,
      bofu: 95,
      ret: 60,
      primaryRole: 'Cierre ($) con prueba gratis 7 días + 500 SportsPoints',
      note: 'Hipotético · frecuencia controlada para no saturar.',
    },
    {
      channel: 'Email Remarketing',
      tofu: 10,
      mofu: 64,
      bofu: 70,
      ret: 93,
      primaryRole: 'Resumen semanal de Pumas y control de gasto mensual',
      note: 'Hipotético · responde "¿estoy recuperando lo que pago?".',
    },
    {
      channel: 'WhatsApp Opt-in + Referidos',
      tofu: 8,
      mofu: 35,
      bofu: 66,
      ret: 96,
      primaryRole: 'Alertas de jornada y Plan Familia (invitar a su hijo)',
      note: 'Hipotético · mayor tasa de recomendación orgánica.',
    },
  ],
  stageConversions: [
    {
      step: 'Impresión -> Clic (CTR promedio)',
      ratePct: 2.9,
      detail: 'De impacto en frío / SEM hacia la Landing Guía Pumas (hipotético).',
      hypothetical: true,
    },
    {
      step: 'Visita Landing -> Lead calificado',
      ratePct: 18.5,
      detail: 'Descarga de Guía Pumas dejando correo o WhatsApp (hipotético).',
      hypothetical: true,
    },
    {
      step: 'Lead -> Primera conversión ($)',
      ratePct: 24.0,
      detail: 'Activación de prueba 7 días / plan con su banco y límite +18 (hipotético).',
      hypothetical: true,
    },
    {
      step: 'Alta activa -> Renovación 30 días ($)',
      ratePct: 62.0,
      detail: 'Retención mensual por alertas de Pumas y ahorro de tiempo (hipotético).',
      hypothetical: true,
    },
    {
      step: 'Retenida -> Referido familiar ($)',
      ratePct: 19.0,
      detail: 'Invitación a su hijo (+18) mediante Plan Familia y SportsPoints (hipotético).',
      hypothetical: true,
    },
  ],
  FINAL_INSIGHT,
  SALES_PITCH,
};
