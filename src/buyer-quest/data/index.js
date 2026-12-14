/**
 * Barrel export de contratos de datos y motores de Buyer Quest.
 * Ver docs/CONTRACTS.md sección "1. src/buyer-quest/data/index.js".
 */

export { CHARACTERS, getCharacterById } from './characters.js';
export {
  BUYER_FIELDS,
  JOURNEY_STAGES,
  JOURNEY_ROWS,
  STRATEGY_CARDS,
  QUESTION_CATEGORIES,
  getQuestionSuggestions,
} from './questionBank.js';
export { evaluateQuestion } from './questionEngine.js';
export { gradeSubmission, DEMO_GROUP_PROGRESS } from './rubricEngine.js';
