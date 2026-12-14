import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  GraduationCap,
  Pause,
  Play,
  Radio,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHARACTERS } from './data/index.js';
import {
  CharacterSelect,
  InterviewLevel,
  NotebookCover,
} from './interview/index.js';
import {
  BuyerBoardLevel,
  FunnelLevel,
  JourneyLevel,
  RedPenReview,
  TeacherDashboard,
} from './boards/index.js';
import { useMotion } from '../lib/motion.jsx';
import { soundEngine } from '../lib/audio.js';
import './styles/buyer-quest.css';

const LEVEL_STEPS = [
  { id: 'character', num: '0', label: 'El caso', tone: 'var(--bq-paper-alt)' },
  { id: 'interview', num: '1', label: 'Entrevista', tone: 'var(--bq-stage-reconocimiento)' },
  { id: 'buyer', num: '2', label: 'Buyer', tone: 'var(--bq-stage-consideracion)' },
  { id: 'journey', num: '3', label: 'Journey', tone: 'var(--bq-stage-decision)' },
  { id: 'funnel', num: '4', label: 'Embudo', tone: 'var(--bq-stage-retencion)' },
  { id: 'redpen', num: 'F', label: 'Pluma roja', tone: 'var(--bq-red-pen-soft)' },
];

const MODE_DISPLAY_LABELS = {
  practica: 'Práctica',
  examen: 'Examen',
  duelo: 'Duelo',
  profesora: 'Modo profesora',
};

export default function BuyerQuestApp({ onNavigate }) {
  const { reducedMotion, paused, togglePaused } = useMotion();

  const [step, setStep] = useState('cover');
  const [selectedMode, setSelectedMode] = useState('practica');
  const [characters, setCharacters] = useState(() => CHARACTERS);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());

  // Progress & deliverable states across levels
  const [interviewData, setInterviewData] = useState({
    interviewLog: [],
    quoteChips: [],
    unlockedSecrets: [],
    score: 0,
    coverage: 0,
  });
  const [buyerBoard, setBuyerBoard] = useState({});
  const [insight, setInsight] = useState('');
  const [journeyBoard, setJourneyBoard] = useState({});
  const [funnelBoard, setFunnelBoard] = useState({});
  const [completedSteps, setCompletedSteps] = useState(() => new Set());

  const goToStep = useCallback(
    (nextStep) => {
      setStep(nextStep);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  // Keep sound indicator synchronized if a child view toggles soundEngine
  useEffect(() => {
    setSoundOn(soundEngine.isEnabled());
  }, [step]);

  const handleToggleSound = () => {
    const next = !soundEngine.isEnabled();
    soundEngine.setEnabled(next);
    setSoundOn(next);
    if (next) {
      soundEngine.playCardSnap();
    }
  };

  const handleStartFromCover = (mode) => {
    const resolvedMode = mode || selectedMode || 'practica';
    setSelectedMode(resolvedMode);
    if (resolvedMode === 'profesora') {
      goToStep('teacher');
      return;
    }
    goToStep('character');
  };

  const handleSelectCharacter = (character) => {
    setSelectedCharacter(character);
    setInterviewData({
      interviewLog: [],
      quoteChips: [],
      unlockedSecrets: [],
      score: 0,
      coverage: 0,
    });
    setBuyerBoard({});
    setInsight('');
    setJourneyBoard({});
    setFunnelBoard({});
    setCompletedSteps(new Set(['character']));
    goToStep('interview');
  };

  const handleCreateCustomCharacter = (customChar) => {
    setCharacters((prev) => [customChar, ...prev]);
    handleSelectCharacter(customChar);
  };

  const handleInterviewComplete = (payload) => {
    setInterviewData({
      interviewLog: payload?.interviewLog || [],
      quoteChips: payload?.quoteChips || [],
      unlockedSecrets: payload?.unlockedSecrets || [],
      score: payload?.score || 0,
      coverage: payload?.coverage || 0,
    });
    setCompletedSteps((prev) => new Set([...prev, 'character', 'interview']));
    goToStep('buyer');
  };

  const handleBuyerComplete = (payload) => {
    setBuyerBoard(payload?.buyerBoard || {});
    setInsight(payload?.insight || '');
    setCompletedSteps((prev) => new Set([...prev, 'buyer']));
    goToStep('journey');
  };

  const handleJourneyComplete = (payload) => {
    setJourneyBoard(payload?.journeyBoard || {});
    setCompletedSteps((prev) => new Set([...prev, 'journey']));
    goToStep('funnel');
  };

  const handleFunnelComplete = (payload) => {
    setFunnelBoard(payload?.funnelBoard || {});
    setCompletedSteps((prev) => new Set([...prev, 'funnel', 'redpen']));
    goToStep('redpen');
  };

  const handleRestart = () => {
    setSelectedCharacter(null);
    setInterviewData({
      interviewLog: [],
      quoteChips: [],
      unlockedSecrets: [],
      score: 0,
      coverage: 0,
    });
    setBuyerBoard({});
    setInsight('');
    setJourneyBoard({});
    setFunnelBoard({});
    setCompletedSteps(new Set());
    goToStep('character');
  };

  const handleStepperClick = (targetId) => {
    if (targetId === 'character') {
      goToStep('character');
      return;
    }
    if (!selectedCharacter) {
      const defaultChar = characters.find((c) => c.id === 'gabriela') || characters[0];
      setSelectedCharacter(defaultChar);
      setCompletedSteps((prev) => new Set([...prev, 'character']));
    }
    soundEngine.playCardSnap();
    goToStep(targetId);
  };

  const activeCharacter = useMemo(
    () => selectedCharacter || characters.find((c) => c.id === 'gabriela') || characters[0],
    [selectedCharacter, characters]
  );

  const activeStepIndex = LEVEL_STEPS.findIndex((s) => s.id === step);

  return (
    <div className={`bq-shell${reducedMotion ? ' bq-shell--reduced' : ''}`}>
      <header className="bq-topbar" aria-label="Barra de navegación de Buyer Quest">
        <div className="bq-topbar__left">
          <button
            type="button"
            className="bq-topbtn bq-topbtn--ghost"
            onClick={() => onNavigate?.('/')}
            aria-label="Volver al portal principal"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Portal</span>
          </button>

          <button
            type="button"
            className="bq-brand"
            onClick={() => goToStep('cover')}
            title="Volver a la portada de Buyer Quest"
          >
            <span className="bq-brand__mark" aria-hidden="true">
              <BookOpen size={15} />
            </span>
            <span className="bq-brand__text">
              <strong>Buyer Quest</strong>
              <small>
                {selectedCharacter
                  ? `${selectedCharacter.name} · ${MODE_DISPLAY_LABELS[selectedMode] || 'Práctica'}`
                  : 'Libreta de estrategia'}
              </small>
            </span>
          </button>
        </div>

        <nav className="bq-stepper" aria-label="Avance de niveles de Buyer Quest">
          {LEVEL_STEPS.map((item, idx) => {
            const isCurrent = step === item.id;
            const isDone = completedSteps.has(item.id) && !isCurrent;
            const isPast = activeStepIndex > idx;
            return (
              <button
                key={item.id}
                type="button"
                className={`bq-step-pill${isCurrent ? ' is-active' : ''}${
                  isDone || isPast ? ' is-done' : ''
                }`}
                style={{ '--step-tone': item.tone }}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => handleStepperClick(item.id)}
              >
                <span className="bq-step-pill__badge" aria-hidden="true">
                  {isDone ? <Check size={11} /> : item.num}
                </span>
                <span className="bq-step-pill__label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="bq-topbar__controls">
          <button
            type="button"
            className={`bq-topbtn${step === 'teacher' ? ' bq-topbtn--active' : ''}`}
            aria-pressed={step === 'teacher'}
            onClick={() => goToStep(step === 'teacher' ? 'cover' : 'teacher')}
            title="Abrir vista de profesora"
          >
            <GraduationCap size={15} aria-hidden="true" />
            <span className="bq-topbtn__label">Profesora</span>
          </button>

          <button
            type="button"
            className={`bq-topbtn${paused ? ' bq-topbtn--active' : ''}`}
            aria-pressed={paused}
            onClick={togglePaused}
            title={paused ? 'Reanudar animaciones' : 'Pausar movimiento'}
          >
            {paused ? (
              <Play size={15} aria-hidden="true" />
            ) : (
              <Pause size={15} aria-hidden="true" />
            )}
            <span className="bq-topbtn__label">{paused ? 'Reanudar' : 'Pausar'}</span>
          </button>

          <button
            type="button"
            className={`bq-topbtn${soundOn ? ' bq-topbtn--active' : ''}`}
            aria-pressed={soundOn}
            onClick={handleToggleSound}
            title={soundOn ? 'Silenciar sonidos' : 'Activar sonidos de libreta'}
          >
            {soundOn ? (
              <Volume2 size={15} aria-hidden="true" />
            ) : (
              <VolumeX size={15} aria-hidden="true" />
            )}
            <span className="bq-topbtn__label">{soundOn ? 'Sonido' : 'Silencio'}</span>
          </button>

          <button
            type="button"
            className="bq-topbtn bq-topbtn--sportstech"
            onClick={() => onNavigate?.('/sportstech')}
            title="Ir a SportsTech Campaign Experience"
          >
            <Radio size={15} aria-hidden="true" />
            <span>SportsTech</span>
          </button>
        </div>
      </header>

      <main className="bq-stage" aria-live="polite">
        <div key={step} className="bq-page-sheet">
          {step === 'cover' && (
            <NotebookCover
              selectedMode={selectedMode}
              onSelectMode={setSelectedMode}
              onStart={handleStartFromCover}
            />
          )}

          {step === 'character' && (
            <CharacterSelect
              characters={characters}
              selectedMode={selectedMode}
              onSelectCharacter={handleSelectCharacter}
              onCreateCustomCharacter={handleCreateCustomCharacter}
              onBack={() => goToStep('cover')}
            />
          )}

          {step === 'interview' && (
            <InterviewLevel
              key={activeCharacter?.id || 'interview'}
              character={activeCharacter}
              mode={selectedMode === 'profesora' ? 'practica' : selectedMode}
              onComplete={handleInterviewComplete}
              onBack={() => goToStep('character')}
            />
          )}

          {step === 'buyer' && (
            <BuyerBoardLevel
              character={activeCharacter}
              quoteChips={interviewData.quoteChips}
              initialBoard={buyerBoard}
              onComplete={handleBuyerComplete}
              onBack={() => goToStep('interview')}
            />
          )}

          {step === 'journey' && (
            <JourneyLevel
              character={activeCharacter}
              buyerBoard={buyerBoard}
              onComplete={handleJourneyComplete}
              onBack={() => goToStep('buyer')}
            />
          )}

          {step === 'funnel' && (
            <FunnelLevel
              character={activeCharacter}
              journeyBoard={journeyBoard}
              onComplete={handleFunnelComplete}
              onBack={() => goToStep('journey')}
            />
          )}

          {step === 'redpen' && (
            <RedPenReview
              character={activeCharacter}
              mode={MODE_DISPLAY_LABELS[selectedMode] || 'Práctica'}
              interviewLog={interviewData.interviewLog}
              buyerBoard={buyerBoard}
              insight={insight}
              journeyBoard={journeyBoard}
              funnelBoard={funnelBoard}
              onRestart={handleRestart}
              onSwitchProject={() => onNavigate?.('/sportstech')}
            />
          )}

          {step === 'teacher' && (
            <TeacherDashboard onBack={() => goToStep('cover')} />
          )}
        </div>
      </main>
    </div>
  );
}
