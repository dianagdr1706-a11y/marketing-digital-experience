import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MonitorPlay,
  Pause,
  Play,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useMotion } from '../../lib/motion.jsx';
import { soundEngine } from '../../lib/audio.js';
import { MATCH_CHAPTERS } from '../data/index.js';
import './broadcast.css';

function formatMatchClock(minute) {
  if (typeof minute === 'string') return minute;
  const num = Number(minute) || 0;
  if (num >= 90) return "90'+";
  return `${String(Math.max(0, Math.round(num))).padStart(2, '0')}'`;
}

function normalizeKpiValue(raw) {
  if (raw == null) return { formatted: '0', assumption: 'Proyección hipotética' };
  if (typeof raw === 'object') {
    const formatted =
      raw.formatted ??
      (typeof raw.value === 'number' ? raw.value.toLocaleString('es-MX') : String(raw.value ?? 0));
    return {
      formatted,
      assumption: raw.assumption ?? 'Cifra hipotética de proyección académica',
    };
  }
  const num = Number(raw);
  return {
    formatted: Number.isFinite(num) ? num.toLocaleString('es-MX') : String(raw),
    assumption: 'Cifra hipotética de proyección académica',
  };
}

function FlipNumber({ value, animate }) {
  const prevRef = useRef(value);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (prevRef.current !== value) {
      prevRef.current = value;
      if (animate) {
        setTick((t) => t + 1);
      }
    }
  }, [value, animate]);

  const chars = String(value).split('');

  return (
    <span className="st-scorebug-kpi-value tabular-nums">
      {chars.map((char, idx) => (
        <span
          key={`${idx}-${tick}-${char}`}
          className={`st-flip-char${animate && tick > 0 ? ' st-flip-char--active' : ''}`}
          style={animate ? { animationDelay: `${idx * 24}ms` } : undefined}
        >
          {char}
        </span>
      ))}
    </span>
  );
}

export function ScorebugBar({
  activeMinute = 0,
  activeCode = 'TOF',
  kpis,
  presentationMode = false,
  onTogglePresentation,
  onStepSlide,
  slideIndicator,
}) {
  const { reducedMotion, paused, togglePaused } = useMotion();
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());

  const fallbackKpis = MATCH_CHAPTERS[0].scorebugKpis;
  const resolved = kpis ?? fallbackKpis;

  const items = [
    { key: 'alcance', label: 'Alcance', accent: false, data: normalizeKpiValue(resolved.alcance) },
    { key: 'leads', label: 'Leads', accent: false, data: normalizeKpiValue(resolved.leads) },
    {
      key: 'conversiones',
      label: 'Conversiones ($)',
      accent: true,
      data: normalizeKpiValue(resolved.conversiones),
    },
    {
      key: 'renovaciones',
      label: 'Renovaciones ($)',
      accent: true,
      data: normalizeKpiValue(resolved.renovaciones),
    },
  ];

  const stepSlide = (direction) => {
    if (typeof onStepSlide === 'function') {
      onStepSlide(direction);
      return;
    }
    const slides = Array.from(document.querySelectorAll('.st-broadcast-slide'));
    if (slides.length === 0) return;
    const viewportMid = window.innerHeight * 0.35;
    let currentIdx = 0;
    let bestDist = Infinity;

    slides.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      const dist = Math.abs(rect.top - viewportMid);
      if (dist < bestDist) {
        bestDist = dist;
        currentIdx = idx;
      }
    });

    const targetIdx = Math.max(0, Math.min(slides.length - 1, currentIdx + direction));
    slides[targetIdx].scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  useEffect(() => {
    if (!presentationMode || typeof onStepSlide === 'function') return undefined;
    const onKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepSlide(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepSlide(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleToggleSound = () => {
    const next = !soundEngine.isEnabled();
    soundEngine.setEnabled(next);
    setSoundOn(next);
    if (next) {
      soundEngine.playStadiumPulse();
    }
  };

  const normalizedCode = String(activeCode || 'TOF').toUpperCase().slice(0, 3);
  const canAnimate = !reducedMotion && !paused;

  return (
    <aside className="st-scorebug" aria-label="Marcador de transmisión SportsTech">
      <div className="st-scorebug-inner">
        <div className="st-scorebug-brand">
          <span className={`st-scorebug-code st-scorebug-code--${normalizedCode}`}>
            {normalizedCode}
          </span>
          <span className="st-scorebug-clock" aria-label={`Minuto ${formatMatchClock(activeMinute)}`}>
            <span className="st-live-dot" aria-hidden="true" />
            <span>{formatMatchClock(activeMinute)}</span>
          </span>
        </div>

        <div className="st-scorebug-kpis" role="region" aria-label="KPIs hipotéticos del embudo">
          {items.map((item) => (
            <div
              key={item.key}
              className={`st-scorebug-kpi${item.accent ? ' st-scorebug-kpi--electric' : ''}`}
              title={item.data.assumption}
            >
              <span className="st-scorebug-kpi-label">{item.label}</span>
              <FlipNumber value={item.data.formatted} animate={canAnimate} />
            </div>
          ))}
          <span className="st-bc-hypo-tag" title="Proyecciones académicas hipotéticas">
            HIPOTÉTICO
          </span>
        </div>

        <div className="st-scorebug-controls">
          <span className="st-bc-resp-badge" title="+18 · Juego responsable con límite de gasto">
            <ShieldCheck size={13} aria-hidden="true" />
            <span>+18 · Límite</span>
          </span>

          <button
            type="button"
            className="st-bc-btn st-bc-btn--icon"
            aria-pressed={presentationMode}
            onClick={() => onTogglePresentation?.()}
            title="Alternar modo presentación (flechas izquierda/derecha)"
          >
            <MonitorPlay size={14} aria-hidden="true" />
            <span>Presentación</span>
          </button>

          {presentationMode && (
            <div className="st-scorebug-pres-nav" role="group" aria-label="Controles de diapositiva">
              <button
                type="button"
                onClick={() => stepSlide(-1)}
                aria-label="Sección anterior"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              {slideIndicator && (
                <span className="st-scorebug-slide-count tabular-nums">{slideIndicator}</span>
              )}
              <button
                type="button"
                onClick={() => stepSlide(1)}
                aria-label="Sección siguiente"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}

          <button
            type="button"
            className="st-bc-btn st-bc-btn--icon"
            aria-pressed={paused}
            onClick={togglePaused}
            title={paused ? 'Reanudar animaciones' : 'Pausar movimiento'}
          >
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            <span>{paused ? 'Reanudar' : 'Pausar'}</span>
          </button>

          <button
            type="button"
            className="st-bc-btn st-bc-btn--icon"
            aria-pressed={soundOn}
            onClick={handleToggleSound}
            title={soundOn ? 'Silenciar audio' : 'Activar audio de transmisión'}
          >
            {soundOn ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
            <span>{soundOn ? 'Audio' : 'Silencio'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default ScorebugBar;
