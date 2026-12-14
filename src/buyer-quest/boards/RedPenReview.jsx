import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  PenTool,
  RotateCcw,
  ShieldAlert,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { gradeSubmission } from '../data/index.js';
import { soundEngine } from '../../lib/audio.js';
import { useMotion } from '../../lib/motion.jsx';
import { exportBuyerPdf } from './exportBuyerPdf.js';
import './boards.css';

function isSportsTech(character) {
  if (!character) return false;
  return Boolean(
    character.responsibleGamingNotice ||
      /sportstech/i.test(String(character.product || '')) ||
      character.id === 'gabriela' ||
      character.id === 'axel'
  );
}

const SPARK_VECTORS = [
  { x: -110, y: -70, r: -35, bg: 'var(--bq-red-pen)' },
  { x: 115, y: -62, r: 42, bg: 'var(--bq-gold-secret)' },
  { x: -85, y: 68, r: -55, bg: 'var(--bq-ok)' },
  { x: 95, y: 60, r: 28, bg: 'var(--bq-red-pen)' },
  { x: -35, y: -92, r: 18, bg: 'var(--bq-gold-secret)' },
  { x: 48, y: -88, r: -24, bg: 'var(--bq-ok)' },
  { x: -130, y: 8, r: 50, bg: 'var(--bq-gold-secret)' },
  { x: 132, y: 12, r: -48, bg: 'var(--bq-red-pen)' },
];

export function RedPenReview({
  character,
  mode = 'Práctica',
  interviewLog = [],
  buyerBoard = {},
  insight = '',
  journeyBoard = {},
  funnelBoard = {},
  onRestart,
  onSwitchProject,
}) {
  const { reducedMotion } = useMotion();
  const rootRef = useRef(null);
  const stampRef = useRef(null);
  const ringPathRef = useRef(null);
  const [displayScore, setDisplayScore] = useState(0);
  const [pdfStatus, setPdfStatus] = useState('idle');

  const grade = useMemo(
    () =>
      gradeSubmission({
        character,
        interviewLog,
        buyerBoard,
        insight,
        journeyBoard,
        funnelBoard,
      }),
    [character, interviewLog, buyerBoard, insight, journeyBoard, funnelBoard]
  );

  useEffect(() => {
    if (reducedMotion) {
      setDisplayScore(grade.totalScore);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // 1. Hand-drawn red circle around score
      if (ringPathRef.current) {
        const len = ringPathRef.current.getTotalLength();
        gsap.set(ringPathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(ringPathRef.current, {
          strokeDashoffset: 0,
          duration: 0.85,
          ease: 'power2.out',
        });
      }

      // 2. Animated numeric score counter
      const counter = { val: 0 };
      tl.to(
        counter,
        {
          val: grade.totalScore,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: () => setDisplayScore(Math.round(counter.val)),
        },
        0.15
      );

      // 3. Rubber stamp drop & bounce
      if (stampRef.current) {
        tl.fromTo(
          stampRef.current,
          { scale: 2.1, opacity: 0, rotation: -16 },
          {
            scale: 1,
            opacity: 1,
            rotation: -4,
            duration: 0.55,
            ease: 'bounce.out',
            onStart: () => soundEngine.playStamp(),
          },
          0.65
        );
      }

      // 4. Discrete celebration sparks for passing score (>= 70)
      if (grade.totalScore >= 70) {
        const sparks = rootRef.current?.querySelectorAll('.bqb-spark') || [];
        sparks.forEach((el, idx) => {
          const vec = SPARK_VECTORS[idx % SPARK_VECTORS.length];
          tl.fromTo(
            el,
            { x: 0, y: 0, scale: 0.4, opacity: 0, rotation: 0 },
            {
              x: vec.x,
              y: vec.y,
              scale: 1,
              opacity: 0.9,
              rotation: vec.r,
              duration: 0.55,
              ease: 'power3.out',
            },
            0.85
          ).to(
            el,
            {
              opacity: 0,
              scale: 0.5,
              duration: 0.45,
              ease: 'power1.in',
            },
            1.4
          );
        });
      }

      // 5. Real-time red pen strikethrough paths + Caveat margin notes
      const strikePaths = rootRef.current?.querySelectorAll('.bqb-strike-path') || [];
      strikePaths.forEach((path) => {
        const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 220;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      if (strikePaths.length > 0) {
        tl.to(
          strikePaths,
          {
            strokeDashoffset: 0,
            duration: 0.5,
            stagger: 0.14,
            ease: 'power2.inOut',
          },
          1.0
        );
      }

      const marginNotes = rootRef.current?.querySelectorAll('.bqb-mark-margin') || [];
      if (marginNotes.length > 0) {
        tl.fromTo(
          marginNotes,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.12,
            ease: 'power2.out',
          },
          1.15
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [grade, reducedMotion]);

  const handleDownloadPdf = () => {
    setPdfStatus('generating');
    try {
      exportBuyerPdf({
        character,
        mode,
        interviewLog,
        buyerBoard,
        insight,
        journeyBoard,
        funnelBoard,
        grade,
      });
      setPdfStatus('done');
      setTimeout(() => setPdfStatus('idle'), 2800);
    } catch {
      setPdfStatus('error');
    }
  };

  return (
    <section ref={rootRef} className="bqb-wrap" aria-label="Final: Revisión con Pluma Roja">
      <header className="bqb-header">
        <div className="bqb-header-copy">
          <span className="bqb-eyebrow">
            <PenTool size={14} aria-hidden="true" />
            Final · Corrección Pluma Roja ({mode})
          </span>
          <h2 className="bqb-title">
            Hoja calificada: {character?.name || 'Caso de estudio'}
          </h2>
          <p className="bqb-subtitle">{grade.summaryFeedback}</p>
        </div>
        <div className="bqb-header-meta">
          <button
            type="button"
            className="bqb-btn bqb-btn--primary"
            onClick={handleDownloadPdf}
            disabled={pdfStatus === 'generating'}
          >
            <Download size={16} aria-hidden="true" />
            {pdfStatus === 'done'
              ? 'PDF descargado'
              : pdfStatus === 'generating'
                ? 'Generando PDF...'
                : 'Descargar expediente PDF'}
          </button>
        </div>
      </header>

      {isSportsTech(character) && (
        <div className="bqb-rg-banner" role="note">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <strong>Aviso SportsTech (+18 y juego responsable):</strong> El expediente descargable conserva la advertencia de plataforma exclusiva +18 y el límite de gasto mensual configurable.
          </div>
        </div>
      )}

      {/* Hero Score & Rubber Stamp */}
      <div className="bqb-redpen-hero">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--sp-3)' }}>
            <div ref={stampRef} className="bqb-rubber-stamp">
              <Award size={18} aria-hidden="true" />
              {grade.letterStamp}
            </div>
          </div>
          <p className="bqb-hand-note" style={{ margin: 0, fontSize: '1.5rem' }}>
            {grade.redPenMarks.length === 0
              ? '“Excelente criterio: conectaste los datos reales de tu entrevista con cada estrategia digital.”'
              : `“Revisé tu entrega con pluma roja y marqué ${grade.redPenMarks.length} puntos exactos para pulir antes del examen.”`}
          </p>
        </div>

        <div className="bqb-score-box" aria-label={`Puntaje final ${grade.totalScore} de ${grade.maxScore}`}>
          <svg viewBox="0 0 220 160" className="bqb-score-ring-svg" aria-hidden="true">
            <path
              ref={ringPathRef}
              d="M 118 18 C 178 14, 206 54, 198 96 C 190 138, 134 150, 78 144 C 24 138, 12 94, 26 54 C 40 18, 86 14, 132 22"
              fill="none"
              stroke="var(--bq-red-pen)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="bqb-score-number tabular-nums">{displayScore}</span>
          <span className="bqb-score-max tabular-nums">de {grade.maxScore} puntos</span>
        </div>

        {!reducedMotion && grade.totalScore >= 70 && (
          <div className="bqb-sparks" aria-hidden="true">
            {SPARK_VECTORS.map((vec, i) => (
              <span
                key={i}
                className="bqb-spark"
                style={{ backgroundColor: vec.bg }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Rubric Breakdown */}
      <div>
        <h3 className="bqb-section-title">Rúbrica de calificación (100 pts)</h3>
        <div className="bqb-rubric-list">
          {grade.rubricItems.map((item) => {
            const ratio = Math.max(0, Math.min(1, item.score / item.maxScore));
            return (
              <div key={item.id} className="bqb-rubric-row">
                <div className="bqb-rubric-top">
                  <span className="bqb-rubric-name">{item.criterion}</span>
                  <span className="bqb-rubric-score tabular-nums">
                    {item.score} / {item.maxScore} pts
                  </span>
                </div>
                <div className="bqb-bar-track" aria-hidden="true">
                  <div
                    className={`bqb-bar-fill bqb-bar-fill--${item.status}`}
                    style={{ transform: `scaleX(${ratio})` }}
                  />
                </div>
                <p className="bqb-cell-hint" style={{ margin: 0 }}>
                  {item.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Red Pen Marks Sheet */}
      <div>
        <h3 className="bqb-section-title">
          Anotaciones al margen con Pluma Roja ({grade.redPenMarks.length})
        </h3>
        {grade.redPenMarks.length === 0 ? (
          <div className="bqb-mark-card" style={{ borderLeftColor: 'var(--bq-ok)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-2)' }}>
              <CheckCircle2 size={20} color="var(--bq-ok)" aria-hidden="true" />
              <strong>Sin tachones graves en tu expediente.</strong>
            </div>
            <div className="bqb-mark-margin" style={{ borderLeftColor: 'var(--bq-ok)' }}>
              <span className="bqb-hand-note" style={{ color: 'var(--bq-ok)' }}>
                “Muy bien aplicado el formato de la clase: estrategia, medios y acciones en su lugar.”
              </span>
            </div>
          </div>
        ) : (
          <div className="bqb-marks-list">
            {grade.redPenMarks.map((mark) => (
              <article key={mark.id} className="bqb-mark-card">
                <div>
                  <div className="bqb-mark-meta">
                    {mark.section} · {mark.field} · {mark.rule}
                  </div>
                  <span className="bqb-crossed-wrap">
                    {mark.crossedOut}
                    <svg
                      viewBox="0 0 220 18"
                      preserveAspectRatio="none"
                      className="bqb-strike-svg"
                      aria-hidden="true"
                    >
                      <path
                        className="bqb-strike-path"
                        d="M 2 11 C 55 5, 130 14, 218 7"
                        fill="none"
                        stroke="var(--bq-red-pen)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </div>
                <div className="bqb-mark-margin">
                  <span className="bqb-hand-note">{mark.marginNote}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Lo que aprendiste: 3 best & 3 worst questions */}
      <div>
        <h3 className="bqb-section-title">Lo que aprendiste en la entrevista</h3>
        <div className="bqb-learned-grid">
          <div className="bqb-learned-col bqb-learned-col--best">
            <h4
              style={{
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--sp-2)',
                fontFamily: 'var(--font-bq-display)',
              }}
            >
              <ThumbsUp size={18} color="var(--bq-ok)" aria-hidden="true" />
              Tus 3 mejores preguntas
            </h4>
            {grade.bestQuestions.length === 0 ? (
              <p className="bqb-cell-hint">No hubo preguntas registradas en esta sesión.</p>
            ) : (
              grade.bestQuestions.map((q) => (
                <div key={`best-${q.index}`} className="bqb-q-item">
                  <div className="bqb-q-top">
                    <span>{q.qualityLabel}</span>
                    <span className="tabular-nums" style={{ color: 'var(--bq-ok)' }}>
                      {q.score} pts
                    </span>
                  </div>
                  <p className="bqb-q-text">“{q.question}”</p>
                  {q.feedback && <p className="bqb-q-fb">{q.feedback}</p>}
                </div>
              ))
            )}
          </div>

          <div className="bqb-learned-col bqb-learned-col--worst">
            <h4
              style={{
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--sp-2)',
                fontFamily: 'var(--font-bq-display)',
              }}
            >
              <ThumbsDown size={18} color="var(--bq-red-pen)" aria-hidden="true" />
              Tus 3 preguntas por mejorar
            </h4>
            {grade.worstQuestions.length === 0 ? (
              <p className="bqb-cell-hint">No hubo preguntas registradas en esta sesión.</p>
            ) : (
              grade.worstQuestions.map((q) => (
                <div key={`worst-${q.index}`} className="bqb-q-item">
                  <div className="bqb-q-top">
                    <span>{q.qualityLabel}</span>
                    <span className="tabular-nums" style={{ color: 'var(--bq-red-pen)' }}>
                      {q.score} pts
                    </span>
                  </div>
                  <p className="bqb-q-text">“{q.question}”</p>
                  {q.feedback && <p className="bqb-q-fb">{q.feedback}</p>}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <footer className="bqb-footer-bar">
        <button type="button" className="bqb-btn" onClick={onRestart}>
          <RotateCcw size={16} aria-hidden="true" />
          Jugar con otro personaje
        </button>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-3)' }}>
          <button type="button" className="bqb-btn" onClick={handleDownloadPdf}>
            <Download size={16} aria-hidden="true" />
            Descargar PDF
          </button>
          {onSwitchProject && (
            <button
              type="button"
              className="bqb-btn bqb-btn--primary"
              onClick={onSwitchProject}
            >
              Ver campaña SportsTech en vivo
              <ExternalLink size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </footer>
    </section>
  );
}
