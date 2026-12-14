/**
 * Motor "Pluma Roja" (gradeSubmission) y datos hipotéticos del grupo para Modo Profesora.
 * Aplica las correcciones reales escritas a mano por la maestra en clase:
 * - "Descubres marcas, NO es RN" en Reconocimiento
 * - Tache (X) a "contenido educativo y SEO" / "marketing educativo" genérico
 * - "confianza" y "Leads" en Consideración
 * - "$" en Decisión, Retención y Fidelización
 * - Fila de estrategias: Branding, Prospecting, SEM, Leads, Performance, Retargeting,
 *   Remarketing, Brandformance y Referidos
 * - Separación estricta de Estrategia vs Medios vs Acciones en el Embudo
 */

import { BUYER_FIELDS, JOURNEY_STAGES } from './questionBank.js';

function norm(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stringifyCell(val) {
  if (!val) return '';
  if (typeof val === 'string') return val.trim();
  if (Array.isArray(val)) {
    return val
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') {
          return item.name || item.text || item.label || item.id || '';
        }
        return '';
      })
      .filter(Boolean)
      .join(', ');
  }
  if (typeof val === 'object') {
    return val.name || val.text || val.label || val.id || '';
  }
  return String(val);
}

function readJourneyCell(journeyBoard, stageId, rowId) {
  if (!journeyBoard || typeof journeyBoard !== 'object') return '';
  if (journeyBoard[stageId] && journeyBoard[stageId][rowId] !== undefined) {
    return stringifyCell(journeyBoard[stageId][rowId]);
  }
  if (journeyBoard[rowId] && journeyBoard[rowId][stageId] !== undefined) {
    return stringifyCell(journeyBoard[rowId][stageId]);
  }
  const compositeKey = `${stageId}.${rowId}`;
  if (journeyBoard[compositeKey] !== undefined) {
    return stringifyCell(journeyBoard[compositeKey]);
  }
  const underscoreKey = `${stageId}_${rowId}`;
  if (journeyBoard[underscoreKey] !== undefined) {
    return stringifyCell(journeyBoard[underscoreKey]);
  }
  return '';
}

function readFunnelField(stageObj, keys) {
  if (!stageObj || typeof stageObj !== 'object') return '';
  for (const key of keys) {
    if (stageObj[key] !== undefined && stageObj[key] !== null) {
      return stringifyCell(stageObj[key]);
    }
  }
  return '';
}

const GENERIC_PHRASES = [
  {
    phrase: 'publico en general',
    display: 'público en general',
    note: 'Tachado: nunca vendas al "público en general". Segmenta con datos reales de tu Buyer Persona (edad, ciudad, interés).',
    rule: 'Segmentación específica',
  },
  {
    phrase: 'todo tipo de personas',
    display: 'todo tipo de personas',
    note: 'Tachado: demasiado amplio. Define exactamente a quién le hablas según tu entrevista.',
    rule: 'Segmentación específica',
  },
  {
    phrase: 'redes sociales',
    display: 'redes sociales',
    note: 'Tachado por genérico: nombra el canal exacto que usa tu Buyer (ej. Instagram Reels, Facebook, YouTube Shorts, WhatsApp).',
    rule: 'Medios concretos',
  },
  {
    phrase: 'aumentar ventas',
    display: 'aumentar ventas',
    note: 'Tachado por obvio: define un objetivo o KPI medible por etapa (alcance, CTR, leads, tasa de conversión, renovaciones).',
    rule: 'KPIs medibles',
  },
  {
    phrase: 'contenido educativo y seo',
    display: 'contenido educativo y SEO',
    note: 'X de la maestra: lo genérico no diferencia. Pon qué nos destaca para ESTA persona y acompaña con Branding, Prospecting o SEM.',
    rule: 'Diferenciador real',
  },
  {
    phrase: 'marketing educativo',
    display: 'marketing educativo',
    note: 'X de la maestra: evita repetir estrategias genéricas de plantilla. Usa la estrategia digital exacta (Branding, SEM, Leads, Performance, Retargeting).',
    rule: 'Estrategias digitales de clase',
  },
  {
    phrase: 'hacer publicidad',
    display: 'hacer publicidad',
    note: 'Tachado: especifica si es Prospecting (público frío), SEM (buscadores) o Retargeting (público caliente).',
    rule: 'Estrategias digitales de clase',
  },
];

const MEDIA_AS_STRATEGY_WORDS = ['instagram', 'facebook', 'tiktok', 'youtube', 'whatsapp', 'google maps'];
const ACTION_AS_STRATEGY_WORDS = ['dar descuento', 'hacer videos', 'subir reels', 'enviar correos', 'publicar posts'];

export function gradeSubmission({
  character,
  interviewLog = [],
  buyerBoard = {},
  insight = '',
  journeyBoard = {},
  funnelBoard = {},
} = {}) {
  const redPenMarks = [];
  let markCounter = 1;

  const pushMark = ({ section, field, crossedOut, marginNote, severity = 'alta', rule = 'Criterio de la maestra' }) => {
    redPenMarks.push({
      id: `rp-${markCounter++}`,
      section,
      field,
      crossedOut,
      marginNote,
      severity,
      rule,
    });
  };

  // =========================================================================
  // 1. ENTREVISTA Y CALIDAD DE PREGUNTAS (20 pts)
  // =========================================================================
  const safeLog = Array.isArray(interviewLog) ? interviewLog : [];
  const normalizedLog = safeLog.map((item, idx) => ({
    index: idx + 1,
    question: item.question || item.questionText || item.text || `Pregunta ${idx + 1}`,
    score: typeof item.score === 'number' ? item.score : 60,
    qualityLabel: item.qualityLabel || 'Regular',
    category: item.category || 'general',
    feedback: item.feedback || '',
    unlockedSecret: item.unlockedSecret || null,
  }));

  const avgQuestionScore =
    normalizedLog.length > 0
      ? normalizedLog.reduce((acc, q) => acc + q.score, 0) / normalizedLog.length
      : 0;
  const coveredCategories = new Set(normalizedLog.map((q) => q.category));
  const unlockedCount = normalizedLog.filter((q) => Boolean(q.unlockedSecret)).length;

  let interviewPoints = 0;
  if (normalizedLog.length > 0) {
    const qualityPart = Math.round((avgQuestionScore / 100) * 11);
    const coveragePart = Math.min(5, Math.round((coveredCategories.size / 8) * 5));
    const secretPart = Math.min(4, unlockedCount * 2);
    interviewPoints = Math.min(20, qualityPart + coveragePart + secretPart);
  } else {
    pushMark({
      section: 'Nivel 1 · Entrevista',
      field: 'Registro de entrevista',
      crossedOut: 'Sin preguntas registradas',
      marginNote: 'No se puede justificar el Buyer Persona sin datos directos de la entrevista.',
      severity: 'alta',
      rule: 'Dato -> Decisión',
    });
  }

  const sortedByScore = [...normalizedLog].sort((a, b) => b.score - a.score);
  const bestQuestions = sortedByScore.slice(0, 3);
  const worstQuestions = [...normalizedLog]
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  // =========================================================================
  // 2. BUYER PERSONA E INSIGHT (20 pts)
  // =========================================================================
  let filledBuyerFields = 0;
  for (const field of BUYER_FIELDS) {
    const val = stringifyCell(buyerBoard[field.id]);
    if (val.length >= 8) {
      filledBuyerFields += 1;
      const nVal = norm(val);
      for (const gen of GENERIC_PHRASES) {
        if (nVal.includes(gen.phrase)) {
          pushMark({
            section: 'Nivel 2 · Buyer Persona',
            field: field.label,
            crossedOut: gen.display,
            marginNote: gen.note,
            severity: 'media',
            rule: gen.rule,
          });
        }
      }
    }
  }

  const insightStr = String(insight || '').trim();
  const nInsight = norm(insightStr);
  const hasFirstPersonDesire = /\b(quiero|busco|necesito|me gustaria)\b/.test(nInsight);
  const hasTension = /\b(pero|aunque|sin poner|sin perder|sin arriesgar)\b/.test(nInsight);

  let buyerPoints = Math.round((filledBuyerFields / BUYER_FIELDS.length) * 14);
  if (insightStr.length >= 25 && hasFirstPersonDesire && hasTension) {
    buyerPoints += 6;
  } else if (insightStr.length >= 15) {
    buyerPoints += 3;
    pushMark({
      section: 'Nivel 2 · Insight',
      field: 'Insight del Buyer',
      crossedOut: insightStr.slice(0, 48),
      marginNote:
        'Afina la fórmula de clase en primera persona: "Quiero [deseo concreto], pero [miedo o barrera real]."',
      severity: 'media',
      rule: 'Fórmula del Insight',
    });
  } else {
    pushMark({
      section: 'Nivel 2 · Insight',
      field: 'Insight del Buyer',
      crossedOut: 'Casilla vacía o incompleta',
      marginNote: 'El Insight es la casilla que más pesa: escríbelo en primera persona con deseo + barrera.',
      severity: 'alta',
      rule: 'Fórmula del Insight',
    });
  }
  buyerPoints = Math.min(20, buyerPoints);

  // =========================================================================
  // 3. CUSTOMER JOURNEY 5x6 Y CORRECCIONES DE LA MAESTRA (20 pts)
  // =========================================================================
  let journeyFilled = 0;
  const totalJourneyNonStrategyCells = 5 * 5; // 5 stages x 5 text rows
  const textRowIds = ['pensamiento', 'accionesCliente', 'puntoContacto', 'diferenciador', 'accion'];

  for (const stage of JOURNEY_STAGES) {
    for (const rId of textRowIds) {
      const cellVal = readJourneyCell(journeyBoard, stage.id, rId);
      if (cellVal.length >= 5) {
        journeyFilled += 1;
      }
      const nCell = norm(cellVal);
      for (const gen of GENERIC_PHRASES) {
        if (nCell.includes(gen.phrase)) {
          pushMark({
            section: `Nivel 3 · Journey (${stage.label})`,
            field: rId,
            crossedOut: gen.display,
            marginNote: gen.note,
            severity: 'alta',
            rule: gen.rule,
          });
        }
      }
    }
  }

  let journeyPoints = Math.round((journeyFilled / totalJourneyNonStrategyCells) * 12);

  // Rule A: "Descubres marcas, NO es RN" in Reconocimiento
  const recText = norm(
    `${readJourneyCell(journeyBoard, 'reconocimiento', 'pensamiento')} ${readJourneyCell(
      journeyBoard,
      'reconocimiento',
      'accionesCliente'
    )}`
  );
  if (/\b(reconoce su necesidad|reconocer necesidad|detecta necesidad|detecta su necesidad|rn)\b/.test(recText)) {
    pushMark({
      section: 'Nivel 3 · Journey (Reconocimiento)',
      field: 'Pensamiento / Acciones',
      crossedOut: 'Reconoce su necesidad (RN)',
      marginNote:
        'Corrección de la maestra: "Descubres marcas, NO es RN". Reconocimiento es el impacto en frío cuando descubre tu marca en un anuncio o video.',
      severity: 'alta',
      rule: 'Descubres marcas, NO es RN',
    });
  } else if (recText.length >= 8) {
    journeyPoints += 3;
  }

  // Rule B: "confianza" and "lead" in Consideración
  const conText = norm(
    `${readJourneyCell(journeyBoard, 'consideracion', 'pensamiento')} ${readJourneyCell(
      journeyBoard,
      'consideracion',
      'accionesCliente'
    )} ${readJourneyCell(journeyBoard, 'consideracion', 'diferenciador')} ${readJourneyCell(
      journeyBoard,
      'consideracion',
      'accion'
    )}`
  );
  const hasTrustOrLead =
    /\b(confianza|segur|resena|prueba|demo|candado|verific|lead|correo|whatsapp|landing|datos)\b/.test(
      conText
    );
  if (hasTrustOrLead) {
    journeyPoints += 3;
  } else {
    pushMark({
      section: 'Nivel 3 · Journey (Consideración)',
      field: 'Diferenciador / Qué podemos hacer',
      crossedOut: 'Falta confianza y captación de Lead',
      marginNote:
        'Nota de la maestra: Consideración = ganar "confianza" (seguridad, reseñas, demo) y captar datos de contacto (Leads en landing page).',
      severity: 'alta',
      rule: 'Confianza y Leads en Consideración',
    });
  }

  // Rule C: Money stages ($) Decisión, Retención, Fidelización
  const moneyText = norm(
    `${readJourneyCell(journeyBoard, 'decision', 'pensamiento')} ${readJourneyCell(
      journeyBoard,
      'decision',
      'accionesCliente'
    )} ${readJourneyCell(journeyBoard, 'retencion', 'pensamiento')} ${readJourneyCell(
      journeyBoard,
      'retencion',
      'accion'
    )} ${readJourneyCell(journeyBoard, 'fidelizacion', 'accion')}`
  );
  if (/\b(paga|pago|compra|renueva|renov|recuper|puntos|referid|recomiend|\$)\b/.test(moneyText)) {
    journeyPoints += 2;
  } else {
    pushMark({
      section: 'Nivel 3 · Journey (Decisión / Retención / Fidelización $)',
      field: 'Etapas con signo $',
      crossedOut: 'Falta hablar de dinero ($)',
      marginNote:
        'Desde Decisión ya hay dinero en juego ($): incluye pago/conversión, renovación ("¿estoy recuperando lo que pagué?") y recompra/referidos.',
      severity: 'media',
      rule: 'Etapas con dinero ($)',
    });
  }
  journeyPoints = Math.min(20, journeyPoints);

  // =========================================================================
  // 4. ESTRATEGIAS DIGITALES DE LA MAESTRA (25 pts)
  // =========================================================================
  const stageChecks = [
    {
      stageId: 'reconocimiento',
      label: 'Reconocimiento',
      expected: ['branding', 'prospecting', 'sem'],
      hint: 'Branding + Prospecting (+ SEM)',
    },
    {
      stageId: 'consideracion',
      label: 'Consideración',
      expected: ['branding', 'sem', 'leads'],
      hint: 'Branding + SEM + Landing page (Leads)',
    },
    {
      stageId: 'decision',
      label: 'Decisión ($)',
      expected: ['performance', 'retargeting'],
      hint: 'Performance + Retargeting',
    },
    {
      stageId: 'retencion',
      label: 'Retención ($)',
      expected: ['brandformance', 'remarketing', 'retargeting'],
      hint: 'Brandformance + Remarketing + Retargeting',
    },
    {
      stageId: 'fidelizacion',
      label: 'Fidelización ($)',
      expected: ['brandformance', 'retargeting', 'referidos'],
      hint: 'Brandformance + Retargeting + Referidos',
    },
  ];

  let strategyPoints = 0;
  for (const check of stageChecks) {
    const rawStrat = readJourneyCell(journeyBoard, check.stageId, 'estrategia');
    const nStrat = norm(rawStrat);

    if (!nStrat) {
      pushMark({
        section: `Nivel 3 · Estrategia (${check.label})`,
        field: 'Estrategia a usar',
        crossedOut: 'Sin estrategia digital',
        marginNote: `Faltan estrategias digitales de la maestra. Aquí corresponde: ${check.hint}.`,
        severity: 'alta',
        rule: 'Fila de estrategias de la maestra',
      });
      continue;
    }

    const hits = check.expected.filter((kw) => nStrat.includes(kw));
    if (hits.length >= 2) {
      strategyPoints += 5;
    } else if (hits.length === 1) {
      strategyPoints += 3;
      pushMark({
        section: `Nivel 3 · Estrategia (${check.label})`,
        field: 'Estrategia a usar',
        crossedOut: rawStrat,
        marginNote: `Vas bien, pero te falta completar la fórmula de la maestra para ${check.label}: ${check.hint}.`,
        severity: 'media',
        rule: 'Fila de estrategias de la maestra',
      });
    } else {
      strategyPoints += 1;
      pushMark({
        section: `Nivel 3 · Estrategia (${check.label})`,
        field: 'Estrategia a usar',
        crossedOut: rawStrat,
        marginNote: `Estrategia fuera de etapa o demasiado general. La maestra pide en ${check.label}: ${check.hint}.`,
        severity: 'alta',
        rule: 'Fila de estrategias de la maestra',
      });
    }

    // Warn if only generic content marketing without digital strategy
    if (
      (nStrat.includes('marketing de contenidos') || nStrat.includes('contenido organico')) &&
      hits.length === 0
    ) {
      pushMark({
        section: `Nivel 3 · Estrategia (${check.label})`,
        field: 'Estrategia a usar',
        crossedOut: rawStrat,
        marginNote:
          'Regla de oro: contenido orgánico o inbound puede acompañar, pero nunca sustituir Branding, Prospecting, SEM, Performance o Retargeting.',
        severity: 'alta',
        rule: 'Regla de oro de estrategias',
      });
    }
  }
  strategyPoints = Math.min(25, strategyPoints);

  // =========================================================================
  // 5. EMBUDO TOFU / MOFU / BOFU (E · M · A + KPI) (15 pts)
  // =========================================================================
  let funnelPoints = 0;
  const funnelKeys = [
    { key: 'tofu', label: 'TOFU (Atracción)' },
    { key: 'mofu', label: 'MOFU (Consideración / Leads)' },
    { key: 'bofu', label: 'BOFU (Conversión y Post-compra $)' },
  ];

  for (const fk of funnelKeys) {
    const stageData = funnelBoard[fk.key] || funnelBoard[fk.key.toUpperCase()] || {};
    const strat = readFunnelField(stageData, ['strategy', 'strategies', 'estrategia', 'estrategias']);
    const media = readFunnelField(stageData, ['media', 'medios', 'channels', 'canales']);
    const actions = readFunnelField(stageData, ['actions', 'action', 'acciones', 'accion']);
    const kpi = readFunnelField(stageData, ['kpi', 'kpis', 'metrica', 'metricas']);

    if (strat.length >= 3) funnelPoints += 2;
    if (media.length >= 3) funnelPoints += 1;
    if (actions.length >= 5) funnelPoints += 1;
    if (kpi.length >= 2) funnelPoints += 1;

    const nStrat = norm(strat);
    if (MEDIA_AS_STRATEGY_WORDS.some((m) => nStrat.includes(m))) {
      pushMark({
        section: `Nivel 4 · Embudo (${fk.label})`,
        field: 'Estrategia',
        crossedOut: strat,
        marginNote:
          'Trampa clásica de examen: los canales (Instagram, Facebook, Google Maps, WhatsApp) son MEDIOS, no estrategias.',
        severity: 'alta',
        rule: 'Separar Estrategia, Medios y Acciones',
      });
      funnelPoints = Math.max(0, funnelPoints - 1);
    }

    if (ACTION_AS_STRATEGY_WORDS.some((a) => nStrat.includes(a))) {
      pushMark({
        section: `Nivel 4 · Embudo (${fk.label})`,
        field: 'Estrategia',
        crossedOut: strat,
        marginNote:
          'Trampa clásica de examen: eso es una ACCIÓN concreta, no una estrategia (usa Branding, Prospecting, SEM, Performance, Retargeting).',
        severity: 'alta',
        rule: 'Separar Estrategia, Medios y Acciones',
      });
      funnelPoints = Math.max(0, funnelPoints - 1);
    }

    const combinedFunnel = norm(`${strat} ${media} ${actions} ${kpi}`);
    for (const gen of GENERIC_PHRASES) {
      if (combinedFunnel.includes(gen.phrase)) {
        pushMark({
          section: `Nivel 4 · Embudo (${fk.label})`,
          field: 'Redacción general',
          crossedOut: gen.display,
          marginNote: gen.note,
          severity: 'media',
          rule: gen.rule,
        });
      }
    }
  }
  funnelPoints = Math.min(15, funnelPoints);

  // =========================================================================
  // TOTAL, RUBRIC ITEMS & RED PEN STAMP
  // =========================================================================
  const totalScore = Math.max(
    0,
    Math.min(100, interviewPoints + buyerPoints + journeyPoints + strategyPoints + funnelPoints)
  );

  let letterStamp = 'Rehacer con guía';
  if (totalScore >= 92) letterStamp = '10 · Aprobado con mención';
  else if (totalScore >= 82) letterStamp = '9 · Muy buen criterio';
  else if (totalScore >= 70) letterStamp = '8 · Bien, afina detalles';
  else if (totalScore >= 60) letterStamp = '7 · Aceptable, faltan estrategias';

  const statusFor = (score, max) => {
    const ratio = score / max;
    if (ratio >= 0.85) return 'excelente';
    if (ratio >= 0.65) return 'bien';
    return 'mejorar';
  };

  const rubricItems = [
    {
      id: 'rubric-interview',
      criterion: 'Entrevista (preguntas abiertas, neutrales y repreguntas)',
      score: interviewPoints,
      maxScore: 20,
      status: statusFor(interviewPoints, 20),
      note:
        normalizedLog.length > 0
          ? `${normalizedLog.length} preguntas, ${coveredCategories.size}/10 categorías y ${unlockedCount} secretos desbloqueados.`
          : 'No se registraron preguntas de entrevista.',
    },
    {
      id: 'rubric-buyer',
      criterion: 'Buyer Persona (10 casillas) + Insight ("Quiero..., pero...")',
      score: buyerPoints,
      maxScore: 20,
      status: statusFor(buyerPoints, 20),
      note: `${filledBuyerFields}/${BUYER_FIELDS.length} casillas llenas. ${
        hasFirstPersonDesire && hasTension
          ? 'Insight con tensión deseo/barrera en primera persona.'
          : 'Falta afinar el Insight con fórmula deseo + barrera.'
      }`,
    },
    {
      id: 'rubric-journey',
      criterion: 'Customer Journey 5x6 (Descubres marcas, Confianza/Leads y $)',
      score: journeyPoints,
      maxScore: 20,
      status: statusFor(journeyPoints, 20),
      note: `${journeyFilled}/${totalJourneyNonStrategyCells} casillas descriptivas completas en formato Piensa/Hace/Dónde | Destaco/Hago.`,
    },
    {
      id: 'rubric-strategies',
      criterion: 'Estrategias digitales de la maestra (Branding -> Referidos)',
      score: strategyPoints,
      maxScore: 25,
      status: statusFor(strategyPoints, 25),
      note:
        strategyPoints >= 20
          ? 'Escalera de estrategias digitales correctamente alineada por etapa.'
          : 'Revisa las anotaciones al margen para completar Branding, Prospecting, SEM, Leads, Performance, Retargeting, Remarketing, Brandformance y Referidos.',
    },
    {
      id: 'rubric-funnel',
      criterion: 'Embudo TOFU / MOFU / BOFU (Estrategia · Medios · Acciones · KPI)',
      score: funnelPoints,
      maxScore: 15,
      status: statusFor(funnelPoints, 15),
      note:
        funnelPoints >= 12
          ? 'Buena separación entre estrategia, medios concretos, acciones y KPIs.'
          : 'Asegúrate de llenar E · M · A + KPI en los 3 niveles sin mezclar medios con estrategias.',
    },
  ];

  const charName = character && character.name ? character.name : 'el personaje';
  const summaryFeedback =
    totalScore >= 85
      ? `Excelente trabajo con el caso de ${charName}. Conectaste datos reales de entrevista con la escalera de estrategias digitales de clase (Tráfico -> Contactos/Leads -> Conversiones $).`
      : totalScore >= 68
        ? `Buen avance con ${charName}, pero la pluma roja marcó ${redPenMarks.length} puntos clave. Revisa sobre todo que Reconocimiento sea impacto en frío (no RN), captar Leads en Consideración y usar estrategias digitales concretas.`
        : `Tu entrega para ${charName} todavía tiene huecos o frases genéricas (${redPenMarks.length} marcas de pluma roja). Aplica la cadena Dato -> Decisión y corrige las estrategias de cada etapa antes del examen.`;

  return {
    totalScore,
    maxScore: 100,
    letterStamp,
    rubricItems,
    redPenMarks,
    bestQuestions,
    worstQuestions,
    summaryFeedback,
  };
}

/**
 * Datos de demostración para Modo Profesora (TeacherDashboard).
 * TODAS las cifras son hipotéticas y llevan etiqueta y supuestos visibles.
 */
export const DEMO_GROUP_PROGRESS = {
  isHypothetical: true,
  label: 'Tablero de grupo · Cifras hipotéticas de demostración',
  course: 'Marketing Digital · Grupo 4MV2 (UPIICSA — ejemplo hipotético)',
  disclaimer:
    'Todas las calificaciones, tiempos y porcentajes mostrados en este tablero son datos hipotéticos ilustrativos para demostrar el Modo Profesora; no corresponden a calificaciones reales de alumnos.',
  assumptions: [
    'Muestra hipotética de 6 equipos que practicaron con los casos Gabriela (SportsTech), Axel y Claudia (Vans).',
    'Rúbrica base de 100 puntos alineada a las correcciones de clase (Branding, Prospecting, SEM, Leads, Performance, Retargeting, Remarketing, Brandformance y Referidos).',
    'Los tiempos reflejan una sesión simulada de práctica de 45 a 60 minutos.',
  ],
  summaryMetrics: {
    activeTeams: 6,
    averageScore: 84,
    completionRatePct: 83,
    mostCommonError: 'Escribir "marketing educativo" sin Branding/SEM o confundir Reconocimiento con RN',
    unitNote: 'Datos hipotéticos',
  },
  students: [
    {
      id: 'eq-1',
      teamName: 'Equipo 1 · Diana y Sofía',
      characterId: 'gabriela',
      characterName: 'Gabriela (SportsTech)',
      mode: 'Examen',
      levelReached: 'Final · Pluma Roja',
      secretsFound: '4/4',
      score: 94,
      stamp: '10 · Aprobado con mención',
      topFlag: 'Ninguna marca grave; aplicó Modo Aprende, límite de gasto y Plan Familia.',
      isHypothetical: true,
    },
    {
      id: 'eq-2',
      teamName: 'Equipo 2 · Carlos y Fernanda',
      characterId: 'gabriela',
      characterName: 'Gabriela (SportsTech)',
      mode: 'Práctica',
      levelReached: 'Final · Pluma Roja',
      secretsFound: '3/4',
      score: 86,
      stamp: '9 · Muy buen criterio',
      topFlag: 'Faltó incluir SEM en Reconocimiento junto a Prospecting.',
      isHypothetical: true,
    },
    {
      id: 'eq-3',
      teamName: 'Equipo 3 · Luis y Andrea',
      characterId: 'axel',
      characterName: 'Axel (SportsTech)',
      mode: 'Duelo',
      levelReached: 'Final · Pluma Roja',
      secretsFound: '3/3',
      score: 88,
      stamp: '9 · Muy buen criterio',
      topFlag: 'Buen contraste vs Gabriela; afinar KPI de Retención ($).',
      isHypothetical: true,
    },
    {
      id: 'eq-4',
      teamName: 'Equipo 4 · Mariana y Diego',
      characterId: 'claudia',
      characterName: 'Claudia (Vans)',
      mode: 'Práctica',
      levelReached: 'Final · Pluma Roja',
      secretsFound: '2/3',
      score: 79,
      stamp: '8 · Bien, afina detalles',
      topFlag: 'Puso "Instagram" en Estrategia del embudo en lugar de Medios.',
      isHypothetical: true,
    },
    {
      id: 'eq-5',
      teamName: 'Equipo 5 · Jorge y Paola',
      characterId: 'gabriela',
      characterName: 'Gabriela (SportsTech)',
      mode: 'Examen',
      levelReached: 'Nivel 4 · Embudo',
      secretsFound: '2/4',
      score: 72,
      stamp: '8 · Bien, afina detalles',
      topFlag: 'Escribió "reconoce su necesidad" en Reconocimiento (corregido: Descubres marcas, NO es RN).',
      isHypothetical: true,
    },
    {
      id: 'eq-6',
      teamName: 'Equipo 6 · Emilio y Renata',
      characterId: 'mateo',
      characterName: 'Mateo (Bruma Café)',
      mode: 'Práctica',
      levelReached: 'Final · Pluma Roja',
      secretsFound: '3/3',
      score: 85,
      stamp: '9 · Muy buen criterio',
      topFlag: 'Buen Insight en primera persona; agregar Remarketing explícito en Retención ($).',
      isHypothetical: true,
    },
  ],
};
