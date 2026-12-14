import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  FastForward,
  Radio,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useMotion } from '../../lib/motion.jsx';
import { soundEngine } from '../../lib/audio.js';
import { CAMPAIGN_META, MATCH_CHAPTERS } from '../data/index.js';
import './broadcast.css';

export function TunnelIntro({ onEnter, presentationMode = false }) {
  const { reducedMotion } = useMotion();
  const rootRef = useRef(null);
  const timelineRef = useRef(null);
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());
  const [introDone, setIntroDone] = useState(reducedMotion);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (reducedMotion) {
      gsap.set(root.querySelectorAll('.st-floodlight'), { opacity: 1, scaleY: 1 });
      gsap.set(root.querySelectorAll('.st-tunnel-title-line'), { opacity: 1, x: 0, y: 0 });
      gsap.set(root.querySelectorAll('.st-tunnel-reveal'), { opacity: 1, y: 0 });
      setIntroDone(true);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => setIntroDone(true),
      });

      tl.fromTo(
        '.st-floodlight--1, .st-floodlight--4',
        { opacity: 0, scaleY: 0.25 },
        { opacity: 1, scaleY: 1, duration: 0.55, stagger: 0.14 }
      )
        .fromTo(
          '.st-floodlight--2, .st-floodlight--3',
          { opacity: 0, scaleY: 0.35 },
          { opacity: 1, scaleY: 1, duration: 0.5, stagger: 0.12 },
          '-=0.2'
        )
        .fromTo(
          '.st-tunnel-title-line',
          { opacity: 0, x: -36 },
          { opacity: 1, x: 0, duration: 0.55, stagger: 0.11 },
          '-=0.25'
        )
        .fromTo(
          '.st-tunnel-reveal',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
          '-=0.2'
        );

      timelineRef.current = tl;
    }, root);

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
  }, [reducedMotion]);

  const handleToggleSound = () => {
    const next = !soundEngine.isEnabled();
    soundEngine.setEnabled(next);
    setSoundOn(next);
    if (next) {
      soundEngine.playStadiumPulse();
    }
  };

  const handleEnter = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    }
    setIntroDone(true);
    if (soundEngine.isEnabled()) {
      soundEngine.playWhistle();
    }
    onEnter?.();
  };

  const handleSkip = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    }
    setIntroDone(true);
    onEnter?.();
  };

  return (
    <section
      ref={rootRef}
      id="st-tunnel-intro"
      className="st-tunnel st-bc-mesh-bg st-broadcast-slide"
      aria-label="Salida del túnel · Intro de transmisión SportsTech"
    >
      <div className="st-tunnel-lights" aria-hidden="true">
        <div className="st-floodlight st-floodlight--1" />
        <div className="st-floodlight st-floodlight--2" />
        <div className="st-floodlight st-floodlight--3" />
        <div className="st-floodlight st-floodlight--4" />
      </div>

      <div className="st-tunnel-rig">
        <div className="st-live-pill">
          <span className="st-live-dot" aria-hidden="true" />
          <Radio size={14} aria-hidden="true" />
          <span>{CAMPAIGN_META.broadcastTag}</span>
        </div>

        <div className="st-tunnel-actions" style={{ marginTop: 0 }}>
          {presentationMode && (
            <span className="st-bc-hypo-tag">Modo presentación · Flechas izq/der</span>
          )}
          <button
            type="button"
            className="st-bc-btn st-bc-btn--icon"
            aria-pressed={soundOn}
            onClick={handleToggleSound}
          >
            {soundOn ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
            <span>{soundOn ? 'Ambiente activo' : 'Sonido ambiente (apagado)'}</span>
          </button>
          <button
            type="button"
            className="st-bc-btn st-bc-btn--icon"
            onClick={handleSkip}
          >
            <FastForward size={15} aria-hidden="true" />
            <span>Saltar intro</span>
          </button>
        </div>
      </div>

      <div className="st-tunnel-stage">
        <div style={{ position: 'relative' }}>
          <div className="st-tunnel-slash" aria-hidden="true" />
          <p className="st-tunnel-kicker st-tunnel-reveal">
            {CAMPAIGN_META.brand} · {CAMPAIGN_META.subtitle}
          </p>
          <h1 className="st-tunnel-title">
            <span className="st-tunnel-title-line">JORNADA 90:</span>
            <span className="st-tunnel-title-line st-tunnel-title-line--gold">
              LA CONQUISTA
            </span>
            <span className="st-tunnel-title-line st-tunnel-title-line--outline">
              DE GABRIELA
            </span>
          </h1>

          <div className="st-tunnel-lower-third st-tunnel-reveal">
            <div className="st-tunnel-lt-badge">CASO REAL</div>
            <div className="st-tunnel-lt-copy">
              <strong>{CAMPAIGN_META.valueProposition}</strong>
              <span>
                {CAMPAIGN_META.clientCase.personaName} ({CAMPAIGN_META.clientCase.age} años) ·{' '}
                {CAMPAIGN_META.clientCase.personaRole}
              </span>
            </div>
          </div>

          <div className="st-tunnel-actions st-tunnel-reveal">
            <button
              type="button"
              className="st-bc-btn st-bc-btn--primary"
              onClick={handleEnter}
            >
              <span>{introDone ? 'Entrar al partido de 90 minutos' : 'Entrar a la transmisión'}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <span className="st-bc-hypo-tag">Cifras y KPIs marcados como hipotéticos</span>
          </div>
        </div>

        <aside className="st-tunnel-card st-tunnel-reveal" aria-label="Resumen de tiempos del partido">
          <div className="st-tunnel-card-header">
            <span>Alineación de transmisión</span>
            <span>90&apos; + AGREGADO</span>
          </div>
          <div className="st-tunnel-mini-grid">
            {MATCH_CHAPTERS.map((ch) => (
              <div key={ch.id} className="st-tunnel-mini-cell">
                <code>
                  {ch.code} · {ch.minuteRange}
                </code>
                <span>{ch.stage}</span>
              </div>
            ))}
          </div>
          <p className="st-bc-lead" style={{ fontSize: 'var(--ts-xs)' }}>
            {CAMPAIGN_META.clientCase.coreTension}
          </p>
        </aside>
      </div>

      <footer className="st-tunnel-footer st-tunnel-reveal">
        <div className="st-bc-resp-strip">
          <span className="st-bc-resp-badge">
            <ShieldCheck size={14} aria-hidden="true" />
            {CAMPAIGN_META.responsibleGaming.badge}
          </span>
          <span>
            {CAMPAIGN_META.responsibleGaming.notice} Límite sugerido desde $
            {CAMPAIGN_META.responsibleGaming.spendLimit.defaultMonthlyMxn} MXN/mes.
          </span>
        </div>
      </footer>
    </section>
  );
}

export default TunnelIntro;
