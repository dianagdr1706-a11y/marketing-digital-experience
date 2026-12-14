import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  KeyRound,
  Lock,
  MessageSquarePlus,
  Send,
  ShieldCheck,
  Sparkles,
  Swords,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  QUESTION_CATEGORIES,
  evaluateQuestion,
  getQuestionSuggestions,
} from '../data/index.js';
import { useMotion } from '../../lib/motion.jsx';
import { soundEngine } from '../../lib/audio.js';
import { CharacterPortrait } from './CharacterPortrait.jsx';
import './interview.css';

const MAX_QUESTIONS = 12;
const EXAM_DURATION_SECONDS = 8 * 60;

function formatTimer(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function isSportsTechCharacter(character) {
  const text = `${character?.product || ''} ${character?.brief || ''}`.toLowerCase();
  return text.includes('sportstech') || Boolean(character?.responsibleGamingNotice);
}

const QUALITY_BADGE_LABELS = {
  excelente: 'Excelente',
  regular: 'Regular',
  mala: 'Mala (evitar)',
};

export function InterviewLevel({
  character,
  mode = 'practica',
  onComplete,
  onBack,
}) {
  const { reducedMotion, paused } = useMotion();
  const [interviewLog, setInterviewLog] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [expression, setExpression] = useState('comoda');
  const [flyingText, setFlyingText] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());
  const [showWhy, setShowWhy] = useState(true);

  const feedRef = useRef(null);
  const flyingRef = useRef(null);
  const replyTimerRef = useRef(null);

  const isPractica = mode === 'practica';
  const isExamen = mode === 'examen';
  const isDuelo = mode === 'duelo';

  const questionsUsed = interviewLog.length;
  const timeExpired = isExamen && secondsLeft <= 0;
  const isLimitReached = questionsUsed >= MAX_QUESTIONS || timeExpired;
  const activeTeam = questionsUsed % 2 === 0 ? 'equipoA' : 'equipoB';

  // Reset state if character changes
  useEffect(() => {
    setInterviewLog([]);
    setInputValue('');
    setIsThinking(false);
    setExpression('comoda');
    setFlyingText('');
    setSecondsLeft(EXAM_DURATION_SECONDS);
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
  }, [character?.id, mode]);

  // Cleanup pending reply timeout on unmount
  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  // Countdown timer for Examen mode
  useEffect(() => {
    if (!isExamen || isLimitReached || paused) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [isExamen, isLimitReached, paused]);

  // Auto-scroll feed when new turns or thinking state appear
  useEffect(() => {
    if (!feedRef.current) return;
    feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [interviewLog.length, isThinking]);

  // Flying bubble GSAP animation (transform + opacity only)
  useEffect(() => {
    if (!flyingText || !flyingRef.current) return undefined;
    if (reducedMotion || paused) {
      setFlyingText('');
      return undefined;
    }
    const tween = gsap.fromTo(
      flyingRef.current,
      { y: 0, x: 0, scale: 1, opacity: 1 },
      {
        y: -150,
        x: -44,
        scale: 0.88,
        opacity: 0,
        duration: 0.48,
        ease: 'power2.out',
        onComplete: () => setFlyingText(''),
      }
    );
    return () => tween.kill();
  }, [flyingText, reducedMotion, paused]);

  const coveredCategories = useMemo(() => {
    return new Set(interviewLog.map((item) => item.category).filter(Boolean));
  }, [interviewLog]);

  const coverage = Math.round(
    (coveredCategories.size / QUESTION_CATEGORIES.length) * 100
  );

  const unlockedSecrets = useMemo(() => {
    const map = new Map();
    for (const item of interviewLog) {
      if (item.unlockedSecret && item.unlockedSecret.id) {
        map.set(item.unlockedSecret.id, item.unlockedSecret);
      }
    }
    return Array.from(map.values());
  }, [interviewLog]);

  const unlockedSecretIds = useMemo(
    () => new Set(unlockedSecrets.map((s) => s.id)),
    [unlockedSecrets]
  );

  const quoteChips = useMemo(
    () => interviewLog.map((item) => item.quoteChip).filter(Boolean),
    [interviewLog]
  );

  const totalScore = useMemo(() => {
    if (interviewLog.length === 0) return 0;
    const avgQ =
      interviewLog.reduce((sum, item) => sum + (item.score || 0), 0) /
      interviewLog.length;
    const secretBonus = unlockedSecrets.reduce(
      (sum, sec) => sum + (sec.points || 15),
      0
    );
    return Math.round(avgQ + secretBonus);
  }, [interviewLog, unlockedSecrets]);

  const duelScores = useMemo(() => {
    let scoreA = 0;
    let scoreB = 0;
    let secretsA = 0;
    let secretsB = 0;
    for (const item of interviewLog) {
      const pts = (item.score || 0) + (item.unlockedSecret ? item.unlockedSecret.points || 15 : 0);
      if (item.team === 'equipoA') {
        scoreA += pts;
        if (item.unlockedSecret) secretsA += 1;
      } else {
        scoreB += pts;
        if (item.unlockedSecret) secretsB += 1;
      }
    }
    return { scoreA, scoreB, secretsA, secretsB };
  }, [interviewLog]);

  const suggestions = useMemo(() => {
    if (!isPractica || !character) return [];
    return getQuestionSuggestions(character.id, Array.from(coveredCategories));
  }, [isPractica, character, coveredCategories]);

  const handleToggleSound = () => {
    const next = !soundOn;
    soundEngine.setEnabled(next);
    setSoundOn(next);
    if (next) soundEngine.playCardSnap();
  };

  const submitQuestion = (rawText) => {
    const clean = String(rawText || '').trim();
    if (!clean || isThinking || isLimitReached || !character) return;

    const currentTeam = activeTeam;
    setInputValue('');
    soundEngine.playCardSnap();

    if (!reducedMotion && !paused) {
      setFlyingText(clean.length > 72 ? `${clean.slice(0, 69)}...` : clean);
    }

    setIsThinking(true);
    const delayMs = reducedMotion ? 120 : 580;

    replyTimerRef.current = setTimeout(() => {
      const result = evaluateQuestion(clean, character, interviewLog);

      const nextEntry = {
        id: `turn-${Date.now()}-${interviewLog.length + 1}`,
        question: clean,
        team: currentTeam,
        ...result,
      };

      setInterviewLog((prev) => [...prev, nextEntry]);
      setExpression(result.expression || 'comoda');
      setIsThinking(false);

      if (result.unlockedSecret) {
        soundEngine.playSecretUnlock();
      } else if (result.triggeredContradiction) {
        soundEngine.playStamp();
      }
    }, delayMs);
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    submitQuestion(inputValue);
  };

  const handleQuickFollowUp = () => {
    if (isThinking || isLimitReached) return;
    const lastTurn = interviewLog[interviewLog.length - 1];
    const prompt = lastTurn
      ? 'Me llamó la atención lo que mencionaste: ¿por qué es tan importante para ti y qué experiencia previa te hizo pensar así?'
      : '¿Por qué es importante eso en tu día a día y cómo lo resuelves hoy?';
    submitQuestion(prompt);
  };

  const handleFinish = () => {
    soundEngine.playStamp();
    if (typeof onComplete === 'function') {
      onComplete({
        interviewLog,
        quoteChips,
        unlockedSecrets,
        score: totalScore,
        coverage,
      });
    }
  };

  if (!character) {
    return (
      <section className="bqi-root bqi-dossier">
        <p>Selecciona un personaje para iniciar la entrevista.</p>
        {typeof onBack === 'function' && (
          <button type="button" className="bqi-btn bqi-btn--ghost" onClick={onBack}>
            Volver a selección
          </button>
        )}
      </section>
    );
  }

  const sportsTech = isSportsTechCharacter(character);

  return (
    <section
      className="bqi-root bqi-interview"
      aria-labelledby="bqi-interview-heading"
    >
      {/* Top Status Bar */}
      <header className="bqi-interview__topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)', flexWrap: 'wrap' }}>
          {typeof onBack === 'function' && (
            <button
              type="button"
              className="bqi-btn bqi-btn--ghost bqi-btn--sm"
              onClick={onBack}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Personajes</span>
            </button>
          )}
          <div>
            <span className="bqi-pill">Nivel 1 · La entrevista</span>
            <h1
              id="bqi-interview-heading"
              className="bqi-display"
              style={{ margin: '4px 0 0', fontSize: 'var(--ts-lg)' }}
            >
              Entrevista con {character.name}
            </h1>
          </div>
        </div>

        <div className="bqi-interview__stats">
          <span
            className={`bqi-stat-chip tabular-nums ${
              questionsUsed >= MAX_QUESTIONS - 2 ? 'bqi-stat-chip--warn' : ''
            }`}
          >
            <MessageSquarePlus size={14} aria-hidden="true" />
            <span>
              {questionsUsed} / {MAX_QUESTIONS} preguntas
            </span>
          </span>

          <span className="bqi-stat-chip tabular-nums">
            <KeyRound size={14} aria-hidden="true" />
            <span>
              {unlockedSecrets.length} / {character.secrets?.length || 0} secretos
            </span>
          </span>

          <span className="bqi-stat-chip tabular-nums">
            <span>Puntaje: {totalScore}</span>
          </span>

          {isExamen && (
            <span
              className={`bqi-stat-chip tabular-nums ${
                secondsLeft <= 60 ? 'bqi-stat-chip--warn' : ''
              }`}
              aria-live="polite"
            >
              <Clock size={14} aria-hidden="true" />
              <span>{formatTimer(secondsLeft)}</span>
            </span>
          )}

          <button
            type="button"
            className="bqi-btn bqi-btn--ghost bqi-btn--sm"
            onClick={handleToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Silenciar sonido' : 'Activar sonido'}
          >
            {soundOn ? (
              <Volume2 size={14} aria-hidden="true" />
            ) : (
              <VolumeX size={14} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* SportsTech +18 & responsible gaming notice */}
      {sportsTech && (
        <div className="bqi-responsible-bar" role="note">
          <ShieldCheck size={15} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong>+18 y juego responsable:</strong>{' '}
            {character.responsibleGamingNotice ||
              'SportsTech es exclusivo para mayores de 18 años e incluye límite de gasto mensual configurable y Modo Aprende sin dinero real.'}
          </span>
        </div>
      )}

      {/* Duel Mode 2-Team Scoreboard */}
      {isDuelo && (
        <div className="bqi-duel-bar" aria-label="Marcador de duelo por equipos">
          <div
            className="bqi-duel-team"
            data-active={!isLimitReached && activeTeam === 'equipoA' ? 'true' : 'false'}
          >
            <div>
              <strong>Equipo A</strong>
              <div style={{ fontSize: '0.72rem', color: 'var(--bq-ink-muted)' }}>
                {!isLimitReached && activeTeam === 'equipoA'
                  ? 'Turno activo'
                  : `${duelScores.secretsA} secretos`}
              </div>
            </div>
            <span className="bqi-display tabular-nums" style={{ fontSize: 'var(--ts-md)' }}>
              {duelScores.scoreA} pts
            </span>
          </div>

          <div className="bqi-duel-vs" aria-hidden="true">
            <Swords size={18} />
          </div>

          <div
            className="bqi-duel-team"
            data-active={!isLimitReached && activeTeam === 'equipoB' ? 'true' : 'false'}
          >
            <div>
              <strong>Equipo B</strong>
              <div style={{ fontSize: '0.72rem', color: 'var(--bq-ink-muted)' }}>
                {!isLimitReached && activeTeam === 'equipoB'
                  ? 'Turno activo'
                  : `${duelScores.secretsB} secretos`}
              </div>
            </div>
            <span className="bqi-display tabular-nums" style={{ fontSize: 'var(--ts-md)' }}>
              {duelScores.scoreB} pts
            </span>
          </div>
        </div>
      )}

      {/* Main Two-Column Notebook Layout */}
      <div className="bqi-interview__layout">
        {/* Sidebar: Portrait + 10-Category Coverage + Secrets */}
        <aside className="bqi-sidebar" aria-label="Ficha del entrevistado y cobertura">
          <div className="bqi-dossier">
            <div className="bqi-dossier__head">
              <CharacterPortrait
                character={character}
                expression={expression}
                size={88}
                showCaption
              />
              <div>
                <span className="bqi-pill">{character.tag}</span>
                <h2 className="bqi-dossier__name" style={{ marginTop: 6 }}>
                  {character.name}
                </h2>
                <p className="bqi-dossier__role">
                  {character.role} · <span className="tabular-nums">{character.age} años</span>
                </p>
              </div>
            </div>
            <p className="bqi-char-card__product" style={{ marginTop: 'var(--sp-3)' }}>
              <strong>Caso:</strong> {character.product}
            </p>
          </div>

          {/* 10-Category Buyer Coverage Meter */}
          <div className="bqi-coverage">
            <div className="bqi-coverage__head">
              <span>Cobertura del Buyer (10 categorías)</span>
              <span className="tabular-nums">
                {coveredCategories.size} / {QUESTION_CATEGORIES.length} ({coverage}%)
              </span>
            </div>
            <div
              className="bqi-coverage__track"
              role="progressbar"
              aria-valuenow={coverage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Porcentaje de categorías del Buyer cubiertas"
            >
              <div
                className="bqi-coverage__fill"
                style={{ transform: `scaleX(${Math.max(0.02, coverage / 100)})` }}
              />
            </div>
            <div className="bqi-coverage__chips">
              {QUESTION_CATEGORIES.map((cat) => {
                const isCovered = coveredCategories.has(cat.id);
                return (
                  <span
                    key={cat.id}
                    className="bqi-cat-tag"
                    data-covered={isCovered ? 'true' : 'false'}
                  >
                    {isCovered && <CheckCircle2 size={11} aria-hidden="true" />}
                    <span>{cat.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Secrets Checklist */}
          <div className="bqi-secrets">
            <div className="bqi-coverage__head" style={{ marginBottom: 0 }}>
              <span>Secretos del personaje</span>
              <span className="tabular-nums">
                {unlockedSecrets.length}/{character.secrets?.length || 0}
              </span>
            </div>
            <ul className="bqi-secrets__list">
              {(character.secrets || []).map((sec) => {
                const unlocked = unlockedSecretIds.has(sec.id);
                return (
                  <li
                    key={sec.id}
                    className="bqi-secret-item"
                    data-unlocked={unlocked ? 'true' : 'false'}
                  >
                    <div
                      className="bqi-secret-item__title"
                      style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                    >
                      {unlocked ? (
                        <Sparkles size={13} aria-hidden="true" />
                      ) : (
                        <Lock size={12} aria-hidden="true" />
                      )}
                      <span>{unlocked ? sec.title : 'Secreto oculto'}</span>
                    </div>
                    <div className="bqi-secret-item__clue">
                      {unlocked
                        ? `+${sec.points || 15} pts · Desbloqueado`
                        : isExamen
                          ? 'Explora a fondo y repregunta "¿por qué?".'
                          : `Pista: ${sec.clue}`}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Notebook Chat Column */}
        <div className="bqi-notebook">
          {/* Flying bubble ghost element */}
          {flyingText && (
            <div ref={flyingRef} className="bqi-flying-bubble" aria-hidden="true">
              {flyingText}
            </div>
          )}

          {/* Chat Feed */}
          <div
            ref={feedRef}
            className="bqi-feed"
            role="log"
            aria-live="polite"
            aria-label="Transcripción de la entrevista"
          >
            {/* Opening character greeting */}
            <div className="bqi-turn">
              <div className="bqi-bubble bqi-bubble--character">
                <div className="bqi-bubble__meta">
                  <span>{character.name}</span>
                  <span>Inicio de entrevista</span>
                </div>
                <div>
                  Hola, soy {character.name}. Tengo unos minutos para platicar
                  contigo sobre {character.product}. Hazme preguntas abiertas y,
                  si algo te llama la atención, pregúntame por qué.
                </div>
              </div>
            </div>

            {/* Recorded interview turns */}
            {interviewLog.map((turn, index) => {
              const catObj = QUESTION_CATEGORIES.find((c) => c.id === turn.category);
              return (
                <div key={turn.id} className="bqi-turn">
                  {/* Student question note */}
                  <div className="bqi-bubble bqi-bubble--student">
                    <div className="bqi-bubble__meta">
                      <span className="tabular-nums">Pregunta {index + 1}</span>
                      {isDuelo && (
                        <span>
                          {turn.team === 'equipoA' ? 'Equipo A' : 'Equipo B'}
                        </span>
                      )}
                      {!isExamen && (
                        <>
                          <span>{turn.qualityLabel}</span>
                          <span className="tabular-nums">{turn.score} pts</span>
                          <span>{turn.openness}</span>
                          <span>{turn.neutrality}</span>
                        </>
                      )}
                    </div>
                    <div>{turn.question}</div>
                  </div>

                  {/* Character answer note */}
                  <div className="bqi-bubble bqi-bubble--character">
                    <div className="bqi-bubble__meta">
                      <span>{character.name}</span>
                      {catObj && <span>{catObj.label}</span>}
                    </div>
                    <div>{turn.characterReply}</div>
                  </div>

                  {/* Secret unlocked banner with mask curtain + golden flare */}
                  {turn.unlockedSecret && (
                    <div className="bqi-secret-banner" role="status">
                      {!reducedMotion && !paused && (
                        <>
                          <span
                            className="bqi-secret-banner__curtain"
                            aria-hidden="true"
                          />
                          <span
                            className="bqi-secret-banner__flare"
                            aria-hidden="true"
                          />
                        </>
                      )}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          fontWeight: 700,
                          fontSize: 'var(--ts-xs)',
                          marginBottom: 4,
                        }}
                      >
                        <Sparkles size={14} aria-hidden="true" />
                        <span>
                          Secreto desbloqueado (+{turn.unlockedSecret.points || 15} pts):{' '}
                          {turn.unlockedSecret.title}
                        </span>
                      </div>
                      <div style={{ fontSize: 'var(--ts-xs)' }}>
                        Ficha guardada automáticamente para el Nivel 2 (Tablero del Buyer).
                      </div>
                    </div>
                  )}

                  {/* Contradiction detected banner */}
                  {turn.triggeredContradiction && (
                    <div className="bqi-contradiction-card" role="status">
                      <div className="bqi-contradiction-card__head">
                        <AlertTriangle size={14} aria-hidden="true" />
                        <span>Contradicción detectada en la entrevista</span>
                      </div>
                      <div>
                        <strong>Lo que dijo:</strong> {turn.triggeredContradiction.claimA}
                      </div>
                      <div style={{ marginTop: 3 }}>
                        <strong>Lo que hace:</strong> {turn.triggeredContradiction.claimB}
                      </div>
                      <div style={{ marginTop: 4, color: 'var(--bq-ink-secondary)' }}>
                        <strong>Lectura estratégica:</strong>{' '}
                        {turn.triggeredContradiction.resolution}
                      </div>
                    </div>
                  )}

                  {/* Red-pen teacher note (shown in Practica & Duelo; hidden in Examen) */}
                  {!isExamen && turn.feedback && (
                    <div className="bqi-feedback-note">
                      <span className="bqi-feedback-note__hand">Nota al margen:</span>
                      <span>{turn.feedback}</span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Custom "pensando..." ink indicator */}
            {isThinking && (
              <div className="bqi-thinking" role="status" aria-live="polite">
                <span>{character.name.split(' ')[0]} está pensando</span>
                <span className="bqi-thinking__dots" aria-hidden="true">
                  <span className="bqi-thinking__dot" />
                  <span className="bqi-thinking__dot" />
                  <span className="bqi-thinking__dot" />
                </span>
              </div>
            )}
          </div>

          {/* Completion Banner when limit reached or ready to advance */}
          {questionsUsed >= 3 && (
            <div style={{ padding: '0 var(--sp-5) var(--sp-4)' }}>
              <div className="bqi-complete-box">
                <div>
                  <strong style={{ fontSize: 'var(--ts-sm)' }}>
                    {isLimitReached
                      ? timeExpired
                        ? 'Tiempo terminado en modo Examen.'
                        : 'Completaste tus 12 preguntas de entrevista.'
                      : 'Ya tienes fichas listas para armar el Buyer Persona.'}
                  </strong>
                  <div style={{ fontSize: 'var(--ts-xs)', color: 'var(--bq-ink-secondary)' }}>
                    {quoteChips.length} fichas capturadas · {coverage}% de cobertura ·{' '}
                    {unlockedSecrets.length} secretos
                    {isDuelo &&
                      ` · ${
                        duelScores.scoreA === duelScores.scoreB
                          ? 'Empate actual'
                          : duelScores.scoreA > duelScores.scoreB
                            ? 'Lidera Equipo A'
                            : 'Lidera Equipo B'
                      }`}
                  </div>
                </div>
                <button
                  type="button"
                  className="bqi-btn bqi-btn--red"
                  onClick={handleFinish}
                >
                  <span>Ir al Nivel 2 · El Buyer</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Question Composer */}
          <form className="bqi-composer" onSubmit={handleFormSubmit}>
            <div className="bqi-composer__row">
              <label htmlFor="bqi-question-input" className="sr-only">
                Escribe tu pregunta para {character.name}
              </label>
              <input
                id="bqi-question-input"
                type="text"
                className="bqi-composer__input"
                disabled={isThinking || isLimitReached}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  isLimitReached
                    ? 'Entrevista concluida. Continúa al Nivel 2 (El Buyer).'
                    : isDuelo
                      ? `Turno de ${
                          activeTeam === 'equipoA' ? 'Equipo A' : 'Equipo B'
                        }: escribe una pregunta abierta...`
                      : `Pregúntale a ${character.name.split(' ')[0]} (ej. ¿Cómo decides antes de confiar en una app nueva?)`
                }
              />
              <button
                type="submit"
                className="bqi-btn"
                disabled={isThinking || isLimitReached || !inputValue.trim()}
              >
                <Send size={15} aria-hidden="true" />
                <span>Enviar</span>
              </button>
            </div>

            <div className="bqi-composer__helpers">
              <div style={{ display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap' }}>
                {!isExamen && (
                  <button
                    type="button"
                    className="bqi-btn bqi-btn--ghost bqi-btn--sm"
                    disabled={isThinking || isLimitReached || questionsUsed === 0}
                    onClick={handleQuickFollowUp}
                  >
                    <HelpCircle size={13} aria-hidden="true" />
                    <span>Repreguntar &ldquo;¿Por qué?&rdquo;</span>
                  </button>
                )}
              </div>
              <span
                className="tabular-nums"
                style={{ fontSize: 'var(--ts-xs)', color: 'var(--bq-ink-muted)' }}
              >
                Restan {Math.max(0, MAX_QUESTIONS - questionsUsed)} preguntas
              </span>
            </div>
          </form>

          {/* Practice Mode: 3 Suggestions (excelente / regular / mala + why) */}
          {isPractica && !isLimitReached && suggestions.length > 0 && (
            <div className="bqi-suggestions" aria-label="Sugerencias de pregunta en modo Práctica">
              <div className="bqi-suggestions__head">
                <span>
                  Sugerencias de práctica · compara una pregunta excelente, una regular y una mala
                </span>
                <button
                  type="button"
                  className="bqi-btn bqi-btn--ghost bqi-btn--sm"
                  onClick={() => setShowWhy((prev) => !prev)}
                >
                  {showWhy ? 'Ocultar explicación' : 'Mostrar explicación'}
                </button>
              </div>

              <div className="bqi-suggestions__list">
                {suggestions.map((sug) => (
                  <button
                    key={`${sug.quality}-${sug.category}`}
                    type="button"
                    disabled={isThinking || isLimitReached}
                    className={`bqi-suggestion-card bqi-suggestion-card--${sug.quality}`}
                    onClick={() => submitQuestion(sug.text)}
                  >
                    <div>
                      <span
                        className={`bqi-pill ${
                          sug.quality === 'excelente'
                            ? 'bqi-pill--ok'
                            : sug.quality === 'mala'
                              ? 'bqi-pill--red'
                              : 'bqi-pill--gold'
                        }`}
                        style={{ marginBottom: 6 }}
                      >
                        {QUALITY_BADGE_LABELS[sug.quality] || sug.quality}
                      </span>
                      <p className="bqi-suggestion-card__text">{sug.text}</p>
                    </div>
                    {showWhy && (
                      <p className="bqi-suggestion-card__why">{sug.why}</p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default InterviewLevel;
