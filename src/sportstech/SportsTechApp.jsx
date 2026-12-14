import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  MonitorPlay,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  AD_CREATIVES,
  CAMPAIGN_META,
  CLASS_FORMATS,
  FINAL_INSIGHT,
  LINEUP_PLAYERS,
  MATCH_CHAPTERS,
  MATCH_STATS,
  SALES_PITCH,
  VAR_REPLAYS,
  computeBudgetSimulation,
} from './data/index.js';
import {
  MatchTimeline,
  PitchLineup,
  ScorebugBar,
  TunnelIntro,
  VarReplaySection,
} from './broadcast/index.js';
import {
  AdGallerySection,
  BudgetSimulator,
  FinalWhistle,
  LeadLandingSection,
  MatchStatsSection,
} from './conversion/index.js';
import { useMotion } from '../lib/motion.jsx';
import { soundEngine } from '../lib/audio.js';
import './styles/sportstech.css';

const SLIDES = [
  {
    id: 'st-slide-tunnel',
    minute: 0,
    minuteLabel: "00'",
    code: 'TOF',
    title: 'Salida del túnel',
    chapterIdx: 0,
  },
  {
    id: 'st-slide-timeline',
    minute: 15,
    minuteLabel: "15'",
    code: 'TOF',
    title: 'El partido de 90 min = embudo',
    chapterIdx: 0,
  },
  {
    id: 'st-slide-lineup',
    minute: 45,
    minuteLabel: "45'",
    code: 'MOF',
    title: 'Alineación de 11 estrategias',
    chapterIdx: 1,
  },
  {
    id: 'st-slide-var',
    minute: 60,
    minuteLabel: "60'",
    code: 'MOF',
    title: 'Repetición VAR del Journey',
    chapterIdx: 1,
  },
  {
    id: 'st-slide-ads',
    minute: 68,
    minuteLabel: "68'",
    code: 'BOF',
    title: 'Galería de anuncios reales',
    chapterIdx: 2,
  },
  {
    id: 'st-slide-landing',
    minute: 75,
    minuteLabel: "75'",
    code: 'BOF',
    title: 'Landing de captación',
    chapterIdx: 2,
  },
  {
    id: 'st-slide-simulator',
    minute: 82,
    minuteLabel: "82'",
    code: 'BOF',
    title: 'Simulador · Mesa del técnico',
    chapterIdx: 2,
    useLiveSim: true,
  },
  {
    id: 'st-slide-stats',
    minute: 90,
    minuteLabel: "90'",
    code: 'RET',
    title: 'Estadísticas del partido',
    chapterIdx: 3,
  },
  {
    id: 'st-slide-whistle',
    minute: 'FIN',
    minuteLabel: 'FIN',
    code: 'RET',
    title: 'Silbatazo final',
    chapterIdx: 3,
  },
];

const MINUTE_NAV_LINKS = [
  { label: "00'", caption: 'Túnel', slideIdx: 0 },
  { label: "15'", caption: 'Embudo 90m', slideIdx: 1 },
  { label: "45'", caption: 'Alineación', slideIdx: 2 },
  { label: "60'", caption: 'VAR', slideIdx: 3 },
  { label: "75'", caption: 'Anuncios y Landing', slideIdx: 5 },
  { label: "90'", caption: 'Simulador y Stats', slideIdx: 7 },
  { label: 'FIN', caption: 'Silbatazo', slideIdx: 8 },
];

export default function SportsTechApp({ onNavigate }) {
  const { reducedMotion, paused } = useMotion();

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [activeMinute, setActiveMinute] = useState(0);
  const [activeCode, setActiveCode] = useState('TOF');
  const [activeKpis, setActiveKpis] = useState(() => MATCH_CHAPTERS[0]?.scorebugKpis);
  const [presentationMode, setPresentationMode] = useState(false);
  const [liveSimulation, setLiveSimulation] = useState(() => computeBudgetSimulation());

  const slideRefs = useRef([]);
  const lenisRef = useRef(null);
  const activeSlideIdxRef = useRef(0);
  activeSlideIdxRef.current = activeSlideIdx;

  // Lenis smooth scrolling — disabled when reducedMotion or paused is active
  useEffect(() => {
    if (reducedMotion || paused || typeof window === 'undefined') {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, paused]);

  const scrollToSlide = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
      const slide = SLIDES[clamped];
      const targetEl = slideRefs.current[clamped];

      setActiveSlideIdx(clamped);
      setActiveMinute(slide.minute);
      setActiveCode(slide.code);

      if (slide.useLiveSim && liveSimulation) {
        setActiveKpis({
          alcance: liveSimulation.alcance,
          leads: liveSimulation.leads,
          conversiones: liveSimulation.conversiones,
          renovaciones: liveSimulation.renovaciones,
        });
      } else {
        const chapter = MATCH_CHAPTERS[slide.chapterIdx] || MATCH_CHAPTERS[0];
        setActiveKpis(chapter.scorebugKpis);
      }

      if (!targetEl) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(targetEl, { offset: -96 });
      } else {
        targetEl.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [reducedMotion, liveSimulation]
  );

  const stepSlide = useCallback(
    (direction) => {
      const nextIdx = Math.max(
        0,
        Math.min(SLIDES.length - 1, activeSlideIdxRef.current + direction)
      );
      scrollToSlide(nextIdx);
    },
    [scrollToSlide]
  );

  // Sync Scorebug & active slide on scroll via IntersectionObserver
  useEffect(() => {
    const nodes = slideRefs.current.filter(Boolean);
    if (nodes.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length === 0) return;

        const idx = Number(visible[0].target.dataset.slideIndex);
        if (Number.isNaN(idx) || !SLIDES[idx]) return;

        const slide = SLIDES[idx];
        setActiveSlideIdx(idx);
        setActiveMinute(slide.minute);
        setActiveCode(slide.code);

        if (!slide.useLiveSim) {
          const chapter = MATCH_CHAPTERS[slide.chapterIdx] || MATCH_CHAPTERS[0];
          setActiveKpis(chapter.scorebugKpis);
        }
      },
      {
        rootMargin: '-16% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // Update Scorebug when user adjusts BudgetSimulator sliders
  const handleSimChange = useCallback((sim) => {
    setLiveSimulation(sim);
    if (SLIDES[activeSlideIdxRef.current]?.useLiveSim && sim) {
      setActiveKpis({
        alcance: sim.alcance,
        leads: sim.leads,
        conversiones: sim.conversiones,
        renovaciones: sim.renovaciones,
      });
    }
  }, []);

  // Sync MatchTimeline internal chapter scroll into Scorebug
  const handleTimelineMinuteChange = useCallback((minute, chapter) => {
    setActiveMinute(minute);
    if (chapter?.code) {
      setActiveCode(chapter.code);
    }
    if (chapter?.scorebugKpis) {
      setActiveKpis(chapter.scorebugKpis);
    }
  }, []);

  // Presentation Mode keyboard navigation (ArrowRight / ArrowLeft / Escape)
  useEffect(() => {
    if (!presentationMode) return undefined;

    const onKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        stepSlide(1);
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        stepSlide(-1);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        setPresentationMode(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [presentationMode, stepSlide]);

  const handleTogglePresentation = useCallback(() => {
    setPresentationMode((prev) => {
      const next = !prev;
      if (next) {
        soundEngine.playStadiumPulse();
      }
      return next;
    });
  }, []);

  const campaignDataForPdf = useMemo(
    () => ({
      meta: CAMPAIGN_META,
      classFormats: CLASS_FORMATS,
      creatives: AD_CREATIVES,
      simulation: liveSimulation,
      stats: MATCH_STATS,
      insight: FINAL_INSIGHT,
      pitch: SALES_PITCH,
    }),
    [liveSimulation]
  );

  const activeSlide = SLIDES[activeSlideIdx] || SLIDES[0];
  const slideIndicator = `${String(activeSlideIdx + 1).padStart(2, '0')} / ${String(
    SLIDES.length
  ).padStart(2, '0')}`;

  return (
    <div
      className={`st-shell${presentationMode ? ' st-shell--presentation' : ''}${
        reducedMotion ? ' st-shell--reduced' : ''
      }`}
    >
      {/* Top Broadcast Utility Bar */}
      <header className="st-topbar" aria-label="Navegación general de SportsTech">
        <div className="st-topbar__left">
          <button
            type="button"
            className="st-topbtn"
            onClick={() => onNavigate?.('/')}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Portal</span>
          </button>

          <span className="st-topbar__brand">
            <strong>SPORTSTECH</strong>
            <span>Transmisión de campaña · Caso Gabriela</span>
          </span>
        </div>

        <nav className="st-quick-minutes" aria-label="Navegación rápida por minutos del partido">
          {MINUTE_NAV_LINKS.map((item) => {
            const isCurrent =
              activeSlideIdx === item.slideIdx ||
              (item.label === "75'" && (activeSlideIdx === 4 || activeSlideIdx === 5)) ||
              (item.label === "90'" && (activeSlideIdx === 6 || activeSlideIdx === 7));
            return (
              <button
                key={item.label}
                type="button"
                className={`st-min-chip${isCurrent ? ' is-active' : ''}`}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => scrollToSlide(item.slideIdx)}
                title={`Ir a ${item.caption} (${item.label})`}
              >
                <span className="st-min-chip__time tabular-nums">{item.label}</span>
                <span className="st-min-chip__caption">{item.caption}</span>
              </button>
            );
          })}
        </nav>

        <div className="st-topbar__right">
          <button
            type="button"
            className="st-topbtn st-topbtn--bq"
            onClick={() => onNavigate?.('/buyer-quest')}
            title="Cambiar a Buyer Quest"
          >
            <BookOpen size={14} aria-hidden="true" />
            <span>Buyer Quest</span>
          </button>
        </div>
      </header>

      {/* Fixed Broadcast Scorebug Bar (Idea extrema #3) */}
      <ScorebugBar
        activeMinute={activeMinute}
        activeCode={activeCode}
        kpis={activeKpis}
        presentationMode={presentationMode}
        onTogglePresentation={handleTogglePresentation}
        onStepSlide={stepSlide}
        slideIndicator={slideIndicator}
      />

      {/* Long-scroll 90-minute Broadcast Flow */}
      <main className="st-main">
        {/* 1. Salida del túnel (00') */}
        <div
          id={SLIDES[0].id}
          ref={(el) => {
            slideRefs.current[0] = el;
          }}
          data-slide-index={0}
          className="st-slide-frame"
        >
          <TunnelIntro
            presentationMode={presentationMode}
            onEnter={() => scrollToSlide(1)}
          />
        </div>

        {/* 2. El partido de 90 minutos = el embudo + formatos de la clase (15') */}
        <div
          id={SLIDES[1].id}
          ref={(el) => {
            slideRefs.current[1] = el;
          }}
          data-slide-index={1}
          className="st-slide-frame"
        >
          <MatchTimeline
            chapters={MATCH_CHAPTERS}
            classFormats={CLASS_FORMATS}
            onMinuteChange={handleTimelineMinuteChange}
          />
        </div>

        <div className="st-wipe-divider" aria-hidden="true" />

        {/* 3. Alineación de 11 estrategias (45') */}
        <div
          id={SLIDES[2].id}
          ref={(el) => {
            slideRefs.current[2] = el;
          }}
          data-slide-index={2}
          className="st-slide-frame"
        >
          <PitchLineup players={LINEUP_PLAYERS} />
        </div>

        <div className="st-wipe-divider" aria-hidden="true" />

        {/* 4. Repetición VAR del Customer Journey (60') */}
        <div
          id={SLIDES[3].id}
          ref={(el) => {
            slideRefs.current[3] = el;
          }}
          data-slide-index={3}
          className="st-slide-frame"
        >
          <VarReplaySection replays={VAR_REPLAYS} />
        </div>

        <div className="st-wipe-divider" aria-hidden="true" />

        {/* 5. Galería de anuncios reales (68') */}
        <div
          id={SLIDES[4].id}
          ref={(el) => {
            slideRefs.current[4] = el;
          }}
          data-slide-index={4}
          className="st-slide-frame"
        >
          <AdGallerySection creatives={AD_CREATIVES} />
        </div>

        <div className="st-wipe-divider" aria-hidden="true" />

        {/* 6. Landing de captación funcional (75') */}
        <div
          id={SLIDES[5].id}
          ref={(el) => {
            slideRefs.current[5] = el;
          }}
          data-slide-index={5}
          className="st-slide-frame"
        >
          <LeadLandingSection meta={CAMPAIGN_META} />
        </div>

        <div className="st-wipe-divider" aria-hidden="true" />

        {/* 7. Simulador de presupuesto · Mesa del técnico (82') */}
        <div
          id={SLIDES[6].id}
          ref={(el) => {
            slideRefs.current[6] = el;
          }}
          data-slide-index={6}
          className="st-slide-frame"
        >
          <BudgetSimulator onSimChange={handleSimChange} />
        </div>

        <div className="st-wipe-divider" aria-hidden="true" />

        {/* 8. Estadísticas del partido (90') */}
        <div
          id={SLIDES[7].id}
          ref={(el) => {
            slideRefs.current[7] = el;
          }}
          data-slide-index={7}
          className="st-slide-frame"
        >
          <MatchStatsSection stats={MATCH_STATS} />
        </div>

        <div className="st-wipe-divider" aria-hidden="true" />

        {/* 9. Silbatazo final (FIN) */}
        <div
          id={SLIDES[8].id}
          ref={(el) => {
            slideRefs.current[8] = el;
          }}
          data-slide-index={8}
          className="st-slide-frame"
        >
          <FinalWhistle
            insight={FINAL_INSIGHT}
            pitch={SALES_PITCH}
            campaignData={campaignDataForPdf}
          />
        </div>
      </main>

      {/* Responsible Gaming & Academic Compliance Footer */}
      <footer className="st-compliance-footer" aria-label="Aviso de juego responsable y transparencia">
        <div className="st-compliance-footer__inner">
          <div className="st-compliance-footer__badge">
            <ShieldCheck size={16} aria-hidden="true" />
            <strong>+18 y juego responsable · Límite de gasto configurable obligatorio</strong>
          </div>
          <p>
            Proyecto académico para Marketing Digital basado en el caso de Gabriela. Sin escudos,
            logos ni fotos oficiales de Pumas ni Liga MX. Todas las métricas, presupuestos y
            proyecciones del marcador, anuncios y simulador son <strong>hipotéticos</strong>.
          </p>
        </div>
      </footer>

      {/* Presentation Mode Floating Slide Dock */}
      {presentationMode && (
        <aside
          className="st-pres-dock"
          aria-label="Indicador de modo presentación"
          role="region"
        >
          <div className="st-pres-dock__meta">
            <span className="st-pres-dock__tag">
              <MonitorPlay size={14} aria-hidden="true" />
              PRESENTACIÓN
            </span>
            <span className="st-pres-dock__counter tabular-nums">
              Diapositiva {slideIndicator}
            </span>
            <span className="st-pres-dock__title">
              {activeSlide.minuteLabel} · {activeSlide.title}
            </span>
          </div>

          <div className="st-pres-dock__dots" role="tablist" aria-label="Ir a diapositiva">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeSlideIdx}
                className={`st-pres-dot${idx === activeSlideIdx ? ' is-active' : ''}`}
                onClick={() => scrollToSlide(idx)}
                title={`${s.minuteLabel} · ${s.title}`}
                aria-label={`Diapositiva ${idx + 1}: ${s.title}`}
              />
            ))}
          </div>

          <div className="st-pres-dock__actions">
            <button
              type="button"
              className="st-pres-btn"
              onClick={() => stepSlide(-1)}
              disabled={activeSlideIdx === 0}
              aria-label="Diapositiva anterior"
            >
              <ChevronLeft size={16} aria-hidden="true" />
              <span>Anterior</span>
            </button>
            <button
              type="button"
              className="st-pres-btn st-pres-btn--primary"
              onClick={() => stepSlide(1)}
              disabled={activeSlideIdx === SLIDES.length - 1}
              aria-label="Diapositiva siguiente"
            >
              <span>Siguiente</span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="st-pres-btn st-pres-btn--close"
              onClick={() => setPresentationMode(false)}
              aria-label="Salir del modo presentación"
              title="Salir (Esc)"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
