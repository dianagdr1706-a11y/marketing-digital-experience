/**
 * Motor de evaluación de preguntas para el Nivel 1 (La entrevista).
 * 100% offline: analiza apertura, neutralidad, profundidad, repreguntas ("¿por qué?"),
 * desbloqueo de secretos, detección de contradicciones y genera quoteChip para Nivel 2.
 */

import { QUESTION_CATEGORIES } from './questionBank.js';

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:()"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const FOLLOW_UP_PATTERNS = [
  /\bpor que\b/,
  /\bporque\b/,
  /\bcomo asi\b/,
  /\bcuentame mas\b/,
  /\bplaticame mas\b/,
  /\bdime mas\b/,
  /\bque paso\b/,
  /\ba que te refieres\b/,
  /\ben que sentido\b/,
  /\bexplicame\b/,
  /\bprofundiza\b/,
  /\bdetalla\b/,
  /\bcomo fue\b/,
  /\bque experiencia\b/,
  /\bme llamo la atencion\b/,
  /\beso que dijiste\b/,
  /\bmencionaste\b/,
];

const INDUCTIVE_PATTERNS = [
  /\bverdad que\b/,
  /\bno es cierto\b/,
  /\bcierto\b/,
  /\ba poco no\b/,
  /\bno crees que\b/,
  /\bno te parece que\b/,
  /\bobviamente\b/,
  /\bseguramente\b/,
  /\bsi o no\b/,
  /\bcomprarias de inmediato\b/,
  /\bte resolveria la vida\b/,
  /\bpor que no compras\b/,
  /\bverdad\s*$/,
  /\bno\s*$/,
  /\bclaro que\b/,
  /\bsuper fiel\b/,
  /\bsiempre compras\b/,
];

const OPEN_STARTERS = [
  'como ',
  'que ',
  'cual ',
  'cuales ',
  'por que ',
  'donde ',
  'cuando ',
  'quien ',
  'cuentame ',
  'platicame ',
  'describe ',
  'explicame ',
  'recuerda ',
  'pensando en ',
  'si hoy ',
  'cuanto ',
];

const CLOSED_STARTERS = [
  'eres ',
  'tienes ',
  'usas ',
  'compras ',
  'te gusta ',
  'has ',
  'puedes ',
  'vas a ',
  'pagarias ',
  'crees que ',
  'te da miedo ',
  'revisas ',
  'ves anuncios ',
  'tu meta principal es ',
  'entonces ',
];

const DEEP_MARKERS = [
  'ultima vez',
  'ejemplo',
  'experiencia',
  'por que',
  'motivo',
  'razon',
  'pasos',
  'que paso',
  'que tendria que pasar',
  'que garantias',
  'como decides',
  'que te frena',
  'como organizas',
  'que valoraste',
  'frustrante',
  'dudar',
  'detenerte',
  'con quien',
  'historia',
  'detalle',
];

function detectCategory(normalized, character, history, isFollowUp) {
  let bestId = null;
  let bestHits = 0;

  for (const cat of QUESTION_CATEGORIES) {
    let hits = 0;
    for (const kw of cat.keywords) {
      const nkw = normalizeText(kw);
      if (nkw && normalized.includes(nkw)) {
        hits += nkw.includes(' ') ? 4 : 2;
      }
    }
    if (character && character.responses && character.responses[cat.id]) {
      const triggers = character.responses[cat.id].followUpTrigger || [];
      for (const trig of triggers) {
        const nt = normalizeText(trig);
        if (nt && normalized.includes(nt)) {
          hits += 1;
        }
      }
    }
    if (hits > bestHits) {
      bestHits = hits;
      bestId = cat.id;
    }
  }

  // If this is a follow-up and no strong new category emerged, stay on previous category
  const lastEntry = history.length > 0 ? history[history.length - 1] : null;
  if (isFollowUp && lastEntry && lastEntry.category && bestHits <= 2) {
    return lastEntry.category;
  }

  if (bestId) return bestId;

  // Fallback to first uncovered category so the interview keeps progressing
  const asked = new Set(history.map((h) => h.category).filter(Boolean));
  const nextUncovered = QUESTION_CATEGORIES.find((c) => !asked.has(c.id));
  return nextUncovered ? nextUncovered.id : 'demograficos';
}

function buildQuoteExcerpt(replyText) {
  const clean = String(replyText || '').trim();
  if (clean.length <= 165) return clean;
  const cut = clean.slice(0, 162);
  const lastPeriod = Math.max(cut.lastIndexOf('.'), cut.lastIndexOf(';'), cut.lastIndexOf(','));
  if (lastPeriod > 70) {
    return `${cut.slice(0, lastPeriod).trim()}.`;
  }
  return `${cut.trim()}...`;
}

export function evaluateQuestion(questionText, character, history = []) {
  const safeHistory = Array.isArray(history) ? history : [];
  const raw = String(questionText || '').trim();
  const normalized = normalizeText(raw);
  const words = normalized ? normalized.split(' ') : [];

  const isFollowUp = FOLLOW_UP_PATTERNS.some((rx) => rx.test(normalized));
  const isInductive = INDUCTIVE_PATTERNS.some((rx) => rx.test(normalized));

  const startsOpen = OPEN_STARTERS.some((s) => normalized.startsWith(s));
  const startsClosed = CLOSED_STARTERS.some((s) => normalized.startsWith(s));
  const hasOpenAnywhere = /\b(como|que|cual|cuales|por que|donde|cuando|cuentame|platicame|explicame)\b/.test(
    normalized
  );

  let openness = 'abierta';
  if (isFollowUp && safeHistory.length > 0) {
    openness = 'repregunta';
  } else if (startsClosed || (isInductive && !startsOpen) || (!startsOpen && !hasOpenAnywhere)) {
    openness = 'cerrada';
  }

  const neutrality = isInductive ? 'inductiva' : 'neutral';

  const hasDeepMarker = DEEP_MARKERS.some((m) => normalized.includes(m));
  const depth =
    isFollowUp || hasDeepMarker || (openness === 'abierta' && neutrality === 'neutral' && words.length >= 8)
      ? 'profunda'
      : 'superficial';

  const category = detectCategory(normalized, character, safeHistory, isFollowUp);
  const categoryObj = QUESTION_CATEGORIES.find((c) => c.id === category) || QUESTION_CATEGORIES[0];

  // Check prior turns in the same category
  const priorSameCategory = safeHistory.filter((item) => item.category === category);
  const alreadyUnlockedIds = new Set(
    safeHistory
      .map((item) => item.unlockedSecret && item.unlockedSecret.id)
      .filter(Boolean)
  );
  const alreadyTriggeredContradiction = safeHistory.some(
    (item) => Boolean(item.triggeredContradiction)
  );

  // Determine whether character reveals deep response
  const responsePack =
    (character && character.responses && character.responses[category]) || {
      surface: 'Pues depende del momento, normalmente busco algo práctico y claro.',
      deep: 'Cuando siento confianza y veo beneficios reales sin perder tiempo, sí me animo a probar.',
      followUpTrigger: [],
      expression: 'comoda',
    };

  const hitTrigger = (responsePack.followUpTrigger || []).some((trig) =>
    normalized.includes(normalizeText(trig))
  );

  const shouldRevealDeep =
    !isInductive &&
    (isFollowUp ||
      priorSameCategory.length >= 1 ||
      (hasDeepMarker && openness !== 'cerrada') ||
      (hitTrigger && priorSameCategory.length >= 1));

  // Check secret unlock
  let unlockedSecret = null;
  if (character && Array.isArray(character.secrets) && shouldRevealDeep) {
    const candidate = character.secrets.find(
      (sec) => sec.category === category && !alreadyUnlockedIds.has(sec.id)
    );
    if (candidate) {
      unlockedSecret = candidate;
    }
  }

  // Check intentional contradiction trigger
  let triggeredContradiction = null;
  if (
    character &&
    character.contradiction &&
    !alreadyTriggeredContradiction &&
    character.contradiction.category === category &&
    shouldRevealDeep
  ) {
    triggeredContradiction = character.contradiction;
  }

  // Compose realistic character reply
  let characterReply = shouldRevealDeep ? responsePack.deep : responsePack.surface;
  if (unlockedSecret && unlockedSecret.unlockedText) {
    characterReply = unlockedSecret.unlockedText;
  }
  if (isInductive) {
    characterReply = `Mmm, no exactamente así... ${responsePack.surface}`;
  } else if (words.length < 3) {
    characterReply = `¿A qué te refieres exactamente? ${responsePack.surface}`;
  }

  // Expression selection: 'comoda' | 'dudosa' | 'entusiasmada' | 'evasiva'
  let expression = responsePack.expression || 'comoda';
  if (isInductive) {
    expression = 'evasiva';
  } else if (triggeredContradiction) {
    expression = 'dudosa';
  } else if (unlockedSecret) {
    expression = category === 'miedos' ? 'dudosa' : 'entusiasmada';
  } else if (!shouldRevealDeep && openness === 'cerrada') {
    expression = 'evasiva';
  }

  // Score calculation (0..100)
  let score = 56;
  if (openness === 'repregunta') score += 22;
  else if (openness === 'abierta') score += 18;
  else score -= 18;

  if (neutrality === 'neutral') score += 12;
  else score -= 30;

  if (depth === 'profunda') score += 12;
  else score -= 6;

  if (words.length < 4) score -= 12;
  if (unlockedSecret) score += 8;
  if (triggeredContradiction) score += 6;

  score = Math.max(10, Math.min(100, score));

  let qualityLabel = 'Regular';
  if (score >= 82) qualityLabel = 'Excelente';
  else if (score >= 66) qualityLabel = 'Buena';
  else if (score < 46) qualityLabel = 'Mala';

  // Concrete teacher-style feedback
  const feedbackParts = [];
  if (neutrality === 'inductiva') {
    feedbackParts.push(
      'Pregunta inductiva: llevas al entrevistado hacia la respuesta que esperas y eso sesga tu Buyer Persona.'
    );
  } else if (openness === 'repregunta') {
    feedbackParts.push(
      'Muy buena repregunta: insistir con el "¿por qué?" destapa el dato profundo detrás de la respuesta corta.'
    );
  } else if (openness === 'abierta') {
    feedbackParts.push('Buena pregunta abierta y neutral: deja hablar al personaje en sus propias palabras.');
  } else {
    feedbackParts.push(
      'Pregunta cerrada: suele provocar respuestas cortas. Cámbiala por "¿cómo...?", "¿qué pasos...?" o "¿por qué...?".'
    );
  }

  if (unlockedSecret) {
    feedbackParts.push(`Secreto desbloqueado: "${unlockedSecret.title}" (+${unlockedSecret.points} pts).`);
  }
  if (triggeredContradiction) {
    feedbackParts.push(
      'Atención: detectaste una contradicción real del personaje. Úsala para afinar tu Insight y tu estrategia.'
    );
  } else if (!shouldRevealDeep && !isInductive) {
    feedbackParts.push('Respuesta superficial: repregunta "¿por qué?" o pide un ejemplo concreto para ir más fondo.');
  }

  const quoteChip = {
    id: `chip-${category}-${safeHistory.length + 1}`,
    text: buildQuoteExcerpt(characterReply),
    category,
    label: categoryObj.label,
    isSecret: Boolean(unlockedSecret),
    isDeep: Boolean(shouldRevealDeep),
  };

  return {
    score,
    qualityLabel,
    openness,
    neutrality,
    depth,
    category,
    feedback: feedbackParts.join(' '),
    characterReply,
    expression,
    unlockedSecret,
    triggeredContradiction,
    quoteChip,
  };
}
