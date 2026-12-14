import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  BookOpen,
  Clock,
  GraduationCap,
  PenTool,
  Swords,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useMotion } from '../../lib/motion.jsx';
import { soundEngine } from '../../lib/audio.js';
import './interview.css';

const GAME_MODES = [
  {
    id: 'practica',
    name: 'Práctica',
    badge: 'Con pistas',
    description:
      'Recibe 3 sugerencias de pregunta por turno (excelente, regular y mala) con explicación inmediata de por qué funciona cada una.',
    icon: BookOpen,
    cardClass: 'bqi-mode-card--practica',
  },
  {
    id: 'examen',
    name: 'Examen',
    badge: 'Temporizador',
    description:
      'Sin sugerencias y con reloj en cuenta regresiva. Entrevista a contrarreloj como en la entrega de Marketing Digital.',
    icon: Clock,
    cardClass: 'bqi-mode-card--examen',
  },
  {
    id: 'duelo',
    name: 'Duelo',
    badge: '2 equipos',
    description:
      'Equipo A y Equipo B se alternan preguntas al mismo personaje compitiendo por calidad, cobertura y secretos desbloqueados.',
    icon: Swords,
    cardClass: 'bqi-mode-card--duelo',
  },
  {
    id: 'profesora',
    name: 'Modo profesora',
    badge: 'Panel grupo',
    description:
      'Vista de seguimiento para la maestra con avance del salón, criterios de pluma roja y resultados del grupo.',
    icon: GraduationCap,
    cardClass: 'bqi-mode-card--profesora',
  },
];

const STAGE_TABS = [
  { label: '01 · Entrevista', bg: 'var(--bq-stage-reconocimiento)' },
  { label: '02 · Buyer', bg: 'var(--bq-stage-consideracion)' },
  { label: '03 · Journey', bg: 'var(--bq-stage-decision)' },
  { label: '04 · Embudo', bg: 'var(--bq-stage-retencion)' },
  { label: 'Pluma Roja', bg: 'var(--bq-stage-fidelizacion)' },
];

export function NotebookCover({
  onStart,
  selectedMode = 'practica',
  onSelectMode,
}) {
  const { reducedMotion, paused } = useMotion();
  const rootRef = useRef(null);
  const sheetSageRef = useRef(null);
  const sheetPeachRef = useRef(null);
  const sheetButterRef = useRef(null);
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());

  const activeMode = selectedMode || 'practica';

  useEffect(() => {
    if (reducedMotion || paused || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.bqi-cover__word', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.bqi-cover__ink-rule', {
        scaleX: 0,
        opacity: 0,
        transformOrigin: 'left center',
        duration: 0.55,
        delay: 0.32,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.bqi-mode-card', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        delay: 0.25,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion, paused]);

  const handlePointerMove = (event) => {
    if (reducedMotion || paused || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;

    if (sheetSageRef.current) {
      gsap.to(sheetSageRef.current, {
        x: relX * -22,
        y: relY * -16,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
    if (sheetPeachRef.current) {
      gsap.to(sheetPeachRef.current, {
        x: relX * 18,
        y: relY * 14,
        duration: 0.65,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
    if (sheetButterRef.current) {
      gsap.to(sheetButterRef.current, {
        x: relX * -14,
        y: relY * 18,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleSelect = (modeId) => {
    soundEngine.playCardSnap();
    if (typeof onSelectMode === 'function') {
      onSelectMode(modeId);
    }
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    soundEngine.setEnabled(next);
    setSoundOn(next);
    if (next) soundEngine.playCardSnap();
  };

  const currentModeObj =
    GAME_MODES.find((m) => m.id === activeMode) || GAME_MODES[0];

  return (
    <section
      ref={rootRef}
      className="bqi-root bqi-cover"
      onPointerMove={handlePointerMove}
      aria-labelledby="bqi-cover-heading"
    >
      {/* Layered cardstock sheets for gentle parallax */}
      <div className="bqi-cover__layers" aria-hidden="true">
        <div
          ref={sheetSageRef}
          className="bqi-cover__sheet bqi-cover__sheet--sage"
        />
        <div
          ref={sheetPeachRef}
          className="bqi-cover__sheet bqi-cover__sheet--peach"
        />
        <div
          ref={sheetButterRef}
          className="bqi-cover__sheet bqi-cover__sheet--butter"
        />
      </div>

      <div className="bqi-cover__notebook">
        <div className="bqi-cover__spine" aria-hidden="true">
          <span className="bqi-cover__stitch" />
          <span className="bqi-cover__stitch" />
          <span className="bqi-cover__stitch" />
          <span className="bqi-cover__stitch" />
          <span className="bqi-cover__stitch" />
          <span className="bqi-cover__stitch" />
        </div>

        {/* Left Editorial Column */}
        <div>
          <div className="bqi-cover__tabs" aria-label="Etapas del método">
            {STAGE_TABS.map((tab) => (
              <span
                key={tab.label}
                className="bqi-cover__tab"
                style={{ backgroundColor: tab.bg }}
              >
                {tab.label}
              </span>
            ))}
          </div>

          <div className="bqi-cover__eyebrow">
            <PenTool size={14} aria-hidden="true" />
            <span>Libreta de estrategia · Marketing Digital</span>
          </div>

          <h1 id="bqi-cover-heading" className="bqi-display bqi-cover__title">
            <span className="bqi-cover__word">Buyer</span>
            <span className="bqi-cover__word bqi-cover__word--accent">
              Quest
            </span>
          </h1>

          <svg
            className="bqi-cover__ink-rule"
            viewBox="0 0 148 10"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 7 C38 2, 92 9, 146 3"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>

          <p className="bqi-cover__lead">
            Entrevista a un cliente real en 12 preguntas, descubre sus secretos y
            contradicciones, arma su Buyer Persona, su Customer Journey y su
            embudo, y recibe la corrección con la pluma roja de la maestra.
          </p>

          <div className="bqi-cover__margin-note">
            &ldquo;No preguntes para que te digan que sí: pregunta por qué,
            detecta la contradicción y separa Estrategia de Medios.&rdquo;
          </div>

          <div className="bqi-cover__actions">
            <button
              type="button"
              className="bqi-btn bqi-btn--red"
              onClick={() => {
                soundEngine.playCardSnap();
                if (typeof onStart === 'function') onStart(activeMode);
              }}
            >
              <span>
                {activeMode === 'profesora'
                  ? 'Abrir panel de profesora'
                  : `Abrir libreta en modo ${currentModeObj.name}`}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="bqi-btn bqi-btn--ghost"
              onClick={handleToggleSound}
              aria-pressed={soundOn}
            >
              {soundOn ? (
                <Volume2 size={16} aria-hidden="true" />
              ) : (
                <VolumeX size={16} aria-hidden="true" />
              )}
              <span>{soundOn ? 'Sonido activo' : 'Sonido silenciado'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: 4-Mode Selector */}
        <div>
          <div className="bqi-cover__modes-header">
            <h2 className="bqi-cover__modes-title">Elige el modo de juego</h2>
            <span className="bqi-pill">4 modos disponibles</span>
          </div>

          <div
            className="bqi-cover__modes-grid"
            role="radiogroup"
            aria-label="Modos de juego de Buyer Quest"
          >
            {GAME_MODES.map((mode) => {
              const Icon = mode.icon;
              const isSelected = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  data-selected={isSelected ? 'true' : 'false'}
                  className={`bqi-mode-card ${mode.cardClass}`}
                  onClick={() => handleSelect(mode.id)}
                >
                  <div className="bqi-mode-card__top">
                    <span className="bqi-mode-card__icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <span className="bqi-mode-card__badge">{mode.badge}</span>
                  </div>
                  <span className="bqi-mode-card__name">{mode.name}</span>
                  <p className="bqi-mode-card__desc">{mode.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotebookCover;
