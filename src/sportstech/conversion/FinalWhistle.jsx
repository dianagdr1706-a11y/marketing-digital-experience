import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Flag,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundEngine } from '../../lib/audio.js';
import { useMotion } from '../../lib/motion.jsx';
import {
  AD_CREATIVES,
  CAMPAIGN_META,
  CLASS_FORMATS,
  FINAL_INSIGHT,
  MATCH_STATS,
  SALES_PITCH,
} from '../data/index.js';
import { exportCampaignPdf } from './exportCampaignPdf.js';
import './conversion.css';

export function FinalWhistle({
  insight = FINAL_INSIGHT,
  pitch = SALES_PITCH,
  campaignData = {},
}) {
  const { reducedMotion } = useMotion();
  const safeInsight = insight || FINAL_INSIGHT;
  const safePitch = pitch || SALES_PITCH;

  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(() => reducedMotion);
  const [sweepKey, setSweepKey] = useState(0);
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());
  const [pdfStatus, setPdfStatus] = useState('idle');

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return undefined;
    }

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          setSweepKey((k) => (k === 0 ? 1 : k));
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const handleWhistle = () => {
    if (!soundEngine.isEnabled()) {
      soundEngine.setEnabled(true);
      setSoundOn(true);
    }
    soundEngine.playWhistle();
    setRevealed(true);
    if (!reducedMotion) {
      setSweepKey((k) => k + 1);
    }
  };

  const handleToggleSound = () => {
    const next = !soundEngine.isEnabled();
    soundEngine.setEnabled(next);
    setSoundOn(next);
  };

  const handleDownloadPdf = () => {
    setPdfStatus('generating');
    try {
      exportCampaignPdf({
        meta: CAMPAIGN_META,
        classFormats: CLASS_FORMATS,
        creatives: AD_CREATIVES,
        stats: MATCH_STATS,
        insight: safeInsight,
        pitch: safePitch,
        ...campaignData,
      });
      setPdfStatus('done');
      window.setTimeout(() => setPdfStatus('idle'), 3200);
    } catch {
      setPdfStatus('error');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="silbatazo-final"
      className="stc-section stc-section--stadium-glow"
      aria-labelledby="stc-whistle-title"
    >
      <div className="stc-container">
        <header className="stc-header">
          <div>
            <div className="stc-header__kicker-row">
              <span className="stc-code-chip stc-code-chip--electric">
                <Flag size={13} aria-hidden="true" />
                90&apos;+ · SILBATAZO FINAL
              </span>
              <span className="stc-kicker">{safeInsight.tag}</span>
              <span className="stc-hypo-badge">+18 · Juego responsable</span>
            </div>
            <h2 id="stc-whistle-title" className="stc-title">
              Cierre de transmisión: el insight de Gabriela
            </h2>
          </div>

          <div className="stc-filter-group">
            <button
              type="button"
              className="stc-btn stc-btn--ghost"
              aria-pressed={soundOn}
              onClick={handleToggleSound}
            >
              {soundOn ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
              {soundOn ? 'Audio activo' : 'Audio apagado'}
            </button>
            <button type="button" className="stc-btn stc-btn--gold" onClick={handleWhistle}>
              <Volume2 size={16} aria-hidden="true" />
              Tocar silbatazo
            </button>
          </div>
        </header>

        {/* Giant Insight Reveal with Mask Curtain */}
        <article className="stc-whistle-hero" aria-label="Insight final de Gabriela">
          <div className="stc-header__kicker-row" style={{ marginBottom: 'var(--sp-2)' }}>
            <span className="stc-code-chip">INSIGHT REVELADO</span>
            <span className="stc-kicker">{safeInsight.valueProposition}</span>
          </div>

          <div className="stc-insight-mask-wrap">
            <blockquote
              className={`stc-insight-giant ${revealed ? '' : 'stc-insight-giant--hidden'}`}
            >
              {safeInsight.headline}
            </blockquote>
            {!reducedMotion && sweepKey > 0 && (
              <div
                key={sweepKey}
                className="stc-insight-curtain stc-insight-curtain--sweep"
                aria-hidden="true"
              />
            )}
          </div>

          <p className="stc-subtitle" style={{ maxWidth: '74ch', color: 'var(--st-text)' }}>
            {safeInsight.subline}
          </p>

          <div className="stc-whistle-actions">
            <button
              type="button"
              className="stc-btn stc-btn--electric"
              onClick={handleDownloadPdf}
              disabled={pdfStatus === 'generating'}
            >
              {pdfStatus === 'done' ? (
                <CheckCircle2 size={18} aria-hidden="true" />
              ) : (
                <Download size={18} aria-hidden="true" />
              )}
              {pdfStatus === 'generating'
                ? 'Generando PDF offline...'
                : pdfStatus === 'done'
                  ? 'PDF descargado (sportstech-campana-gabriela.pdf)'
                  : 'Descargar resumen de campaña en PDF'}
            </button>

            {!reducedMotion && (
              <button
                type="button"
                className="stc-btn stc-btn--outline"
                onClick={() => {
                  setRevealed(true);
                  setSweepKey((k) => k + 1);
                }}
              >
                <RotateCcw size={16} aria-hidden="true" />
                Repetir revelado
              </button>
            )}
          </div>

          {pdfStatus === 'error' && (
            <div className="stc-form-error" role="alert" style={{ marginTop: 'var(--sp-4)' }}>
              No se pudo generar el PDF en este navegador. Intenta de nuevo.
            </div>
          )}
        </article>

        {/* Sales Pitch for the Teacher */}
        <div className="stc-pitch-grid">
          <article className="stc-pitch-card" aria-labelledby="stc-pitch-heading">
            <div className="stc-ad-card__meta-top" style={{ marginBottom: 'var(--sp-3)' }}>
              <span className="stc-kicker">{safePitch.title}</span>
              <span className="stc-hypo-badge">Discurso para la maestra</span>
            </div>
            <h3 id="stc-pitch-heading" className="stc-pitch-hook">
              {safePitch.hook}
            </h3>
            <div className="stc-pitch-body">
              {(safePitch.paragraphs || []).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="stc-closing-bar">{safePitch.closingCta}</div>
          </article>

          <aside className="stc-pitch-card" aria-label="Puntos clave de evaluación">
            <h3 className="stc-card-title">
              <span>Claves del método aplicadas</span>
              <span className="stc-hypo-badge">Rúbrica</span>
            </h3>
            <ul className="stc-takeaways">
              {(safePitch.keyTakeaways || []).map((item) => (
                <li key={item}>
                  <CheckCircle2
                    size={16}
                    color="var(--st-electric)"
                    style={{ flexShrink: 0, marginTop: '2px' }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="stc-rg-strip" style={{ marginTop: 'var(--sp-8)' }}>
          <span className="stc-rg-strip__badge">
            <ShieldCheck size={15} aria-hidden="true" />
            +18 · Juego Responsable · Límite de gasto siempre activo
          </span>
          <span>
            {CAMPAIGN_META.hypotheticalDisclaimer} {CAMPAIGN_META.legalNote}
          </span>
        </div>
      </div>
    </section>
  );
}
