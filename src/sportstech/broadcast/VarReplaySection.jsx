import { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  Eye,
  RotateCcw,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { useMotion } from '../../lib/motion.jsx';
import { soundEngine } from '../../lib/audio.js';
import { CAMPAIGN_META, VAR_REPLAYS } from '../data/index.js';
import './broadcast.css';

function resolveColorVar(token) {
  if (!token) return 'var(--st-team-gold)';
  return token.startsWith('--') ? `var(${token})` : token;
}

export function VarReplaySection({ replays }) {
  const { reducedMotion, paused } = useMotion();
  const playList = replays && replays.length > 0 ? replays : VAR_REPLAYS;

  const [activeIdx, setActiveIdx] = useState(0);
  const [replayNonce, setReplayNonce] = useState(0);
  const [isFrozenFlash, setIsFrozenFlash] = useState(false);

  const svgRef = useRef(null);
  const markerPrefix = useId().replace(/:/g, '');
  const activePlay = playList[activeIdx] ?? playList[0];

  const triggerPlay = (idx) => {
    setActiveIdx(idx);
    setReplayNonce((n) => n + 1);
    if (soundEngine.isEnabled()) {
      soundEngine.playCardSnap();
    }
  };

  useEffect(() => {
    if (!reducedMotion && !paused) {
      setIsFrozenFlash(true);
      const timer = setTimeout(() => setIsFrozenFlash(false), 430);
      return () => clearTimeout(timer);
    }
    setIsFrozenFlash(false);
    return undefined;
  }, [activeIdx, replayNonce, reducedMotion, paused]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const lines = Array.from(svg.querySelectorAll('.st-tele-line'));
    const circles = Array.from(svg.querySelectorAll('.st-tele-circle'));
    const labels = Array.from(svg.querySelectorAll('.st-tele-label'));
    const callout = svg.querySelector('.st-tele-callout');

    if (reducedMotion || paused) {
      lines.forEach((el) => {
        el.style.strokeDasharray = 'none';
        el.style.strokeDashoffset = '0';
      });
      circles.forEach((el) => {
        el.style.strokeDasharray = 'none';
        el.style.strokeDashoffset = '0';
      });
      gsap.set([...labels, callout].filter(Boolean), { opacity: 1, y: 0 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      lines.forEach((line, idx) => {
        const length = typeof line.getTotalLength === 'function' ? line.getTotalLength() : 180;
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        tl.to(line, { strokeDashoffset: 0, duration: 0.45 }, idx === 0 ? 0.15 : '+=0.08');

        const circle = circles[idx];
        if (circle) {
          const cLen = typeof circle.getTotalLength === 'function' ? circle.getTotalLength() : 160;
          gsap.set(circle, { strokeDasharray: cLen, strokeDashoffset: cLen });
          tl.to(circle, { strokeDashoffset: 0, duration: 0.4 }, '-=0.12');
        }
      });

      if (labels.length > 0) {
        tl.fromTo(
          labels,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.08 },
          '-=0.25'
        );
      }

      if (callout) {
        tl.fromTo(
          callout,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.35 },
          '-=0.1'
        );
      }
    }, svg);

    return () => ctx.revert();
  }, [activeIdx, replayNonce, reducedMotion, paused]);

  if (!activePlay) return null;

  const { telestrator, schematicCapture } = activePlay;

  return (
    <section
      id="st-var-replay"
      className="st-bc-section st-bc-pitch-lines-bg st-broadcast-slide"
      aria-labelledby="st-var-title"
    >
      <div className="st-bc-container">
        <header className="st-timeline-header" style={{ marginBottom: 'var(--sp-4)' }}>
          <div>
            <span className="st-bc-eyebrow">
              <Video size={13} aria-hidden="true" />
              Cabina VAR · Repetición del Customer Journey
            </span>
            <h2 id="st-var-title" className="st-bc-heading">
              Revisión jugada por jugada (5 etapas)
            </h2>
            <p className="st-bc-lead">
              Congelamos las 5 jugadas clave del recorrido de Gabriela con telestrator en vivo,
              zoom a lo que piensa en ese minuto y la regla exacta de la maestra en el cintillo
              inferior.
            </p>
          </div>

          <button
            type="button"
            className="st-bc-btn st-bc-btn--gold"
            onClick={() => triggerPlay(activeIdx)}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Repetir jugada VAR</span>
          </button>
        </header>

        <div className="st-var-selector" role="group" aria-label="Selector de las 5 jugadas VAR">
          {playList.map((play, idx) => (
            <button
              key={play.id}
              type="button"
              className="st-var-play-btn"
              aria-pressed={activeIdx === idx}
              onClick={() => triggerPlay(idx)}
            >
              <span className="st-var-play-top">
                <span className="tabular-nums">{play.minute}</span>
                <span>
                  {play.stageCode}
                  {play.hasMoney ? ' · $' : ''}
                </span>
              </span>
              <span className="st-var-play-stage">{play.stage}</span>
            </button>
          ))}
        </div>

        <div className="st-var-stage-grid">
          {/* VAR Monitor + SVG Telestrator */}
          <div className="st-var-monitor" aria-label={`Monitor VAR ${activePlay.stage}`}>
            <div className="st-var-scanlines" aria-hidden="true" />
            <div
              className={`st-var-freeze-flash${
                isFrozenFlash ? ' st-var-freeze-flash--active' : ''
              }`}
              aria-hidden="true"
            />

            <div className="st-var-hud">
              <span className="st-var-badge">
                <Eye size={13} aria-hidden="true" />
                VAR · CONGELADO · {activePlay.minute}
              </span>
              <span className="st-bc-hypo-tag">
                {activePlay.stageCode} · {activePlay.channel}
              </span>
            </div>

            <div className="st-var-canvas-wrap">
              <div className="st-var-schematic-meta">
                <span className="st-dossier-meta" style={{ color: 'var(--st-team-gold-bright)' }}>
                  {schematicCapture.badge}
                </span>
                <h4>{schematicCapture.surfaceTitle}</h4>
                <ul>
                  {schematicCapture.elements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <svg
                ref={svgRef}
                key={`${activePlay.id}-${replayNonce}`}
                className="st-var-telestrator-svg"
                viewBox={telestrator.viewBox || '0 0 400 240'}
                role="img"
                aria-label={`Diagrama telestrator VAR para ${activePlay.stage}`}
              >
                <defs>
                  <marker
                    id={`${markerPrefix}-arrow-gold`}
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--st-team-gold)" />
                  </marker>
                  <marker
                    id={`${markerPrefix}-arrow-electric`}
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--st-electric)" />
                  </marker>
                </defs>

                {/* Tactical schematic grid inside monitor */}
                <line x1="20" y1="120" x2="380" y2="120" stroke="rgba(244,246,250,0.08)" strokeDasharray="4 4" />
                <line x1="200" y1="16" x2="200" y2="224" stroke="rgba(244,246,250,0.08)" strokeDasharray="4 4" />

                {/* Highlight circles */}
                {telestrator.circles.map((circle, idx) => (
                  <circle
                    key={`c-${idx}`}
                    className="st-tele-circle"
                    cx={circle.cx}
                    cy={circle.cy}
                    r={circle.r}
                    fill="none"
                    stroke={resolveColorVar(circle.colorToken)}
                    strokeWidth="2.5"
                  />
                ))}

                {/* Drawn telestrator arrows */}
                {telestrator.arrows.map((arrow, idx) => {
                  const isElectric = arrow.colorToken === '--st-electric';
                  const midX = (arrow.x1 + arrow.x2) / 2;
                  const midY = (arrow.y1 + arrow.y2) / 2 - 10;
                  return (
                    <g key={`a-${idx}`}>
                      <path
                        className="st-tele-line"
                        d={`M ${arrow.x1} ${arrow.y1} L ${arrow.x2} ${arrow.y2}`}
                        fill="none"
                        stroke={resolveColorVar(arrow.colorToken)}
                        strokeWidth="3"
                        strokeLinecap="round"
                        markerEnd={`url(#${markerPrefix}-arrow-${isElectric ? 'electric' : 'gold'})`}
                      />
                      {arrow.label && (
                        <g className="st-tele-label">
                          <rect
                            x={midX - 48}
                            y={midY - 12}
                            width="96"
                            height="18"
                            fill="#050911"
                            stroke={resolveColorVar(arrow.colorToken)}
                            strokeWidth="1"
                          />
                          <text
                            x={midX}
                            y={midY + 1}
                            textAnchor="middle"
                            fill="#f4f6fa"
                            fontSize="9"
                            fontFamily="var(--font-st-mono)"
                            fontWeight="700"
                          >
                            {arrow.label}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Callout annotation box */}
                {telestrator.callout && (
                  <g className="st-tele-callout">
                    <rect
                      x={Math.min(180, Math.max(12, telestrator.callout.x - 10))}
                      y={Math.min(184, telestrator.callout.y - 14)}
                      width="206"
                      height="46"
                      fill="#0e182b"
                      stroke="var(--st-team-gold)"
                      strokeWidth="1.2"
                    />
                    <text
                      x={Math.min(180, Math.max(12, telestrator.callout.x - 10)) + 8}
                      y={Math.min(184, telestrator.callout.y - 14) + 15}
                      fill="var(--st-team-gold-bright)"
                      fontSize="9.5"
                      fontFamily="var(--font-st-mono)"
                      fontWeight="700"
                    >
                      {telestrator.callout.title}
                    </text>
                    <text
                      x={Math.min(180, Math.max(12, telestrator.callout.x - 10)) + 8}
                      y={Math.min(184, telestrator.callout.y - 14) + 31}
                      fill="#a6b4ca"
                      fontSize="8"
                      fontFamily="var(--font-st-body)"
                    >
                      {telestrator.callout.detail.slice(0, 48)}
                      {telestrator.callout.detail.length > 48 ? '...' : ''}
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Zoom Panel: Gabriela's Quote & Play Metadata */}
          <aside
            key={`quote-${activePlay.id}-${replayNonce}`}
            className={`st-var-quote-panel${
              !reducedMotion && !paused ? ' st-var-quote-panel--zoom' : ''
            }`}
            aria-live="polite"
          >
            <div>
              <span className="st-var-verdict">{activePlay.verdict}</span>
              <h3
                style={{
                  fontFamily: 'var(--font-st-display)',
                  fontSize: 'var(--ts-xl)',
                  textTransform: 'uppercase',
                  margin: 'var(--sp-2) 0 var(--sp-4)',
                  lineHeight: 1.05,
                }}
              >
                {activePlay.title}
              </h3>

              <p className="st-dossier-meta" style={{ marginBottom: 'var(--sp-2)' }}>
                Zoom a lo que piensa Gabriela en el minuto {activePlay.minute}:
              </p>
              <blockquote className="st-var-quote-text">{activePlay.gabrielaQuote}</blockquote>
            </div>

            <dl className="st-var-meta-list">
              <div className="st-var-meta-item">
                <dt>Estrategia aplicada</dt>
                <dd>{activePlay.strategy}</dd>
              </div>
              <div className="st-var-meta-item">
                <dt>Canal y superficie</dt>
                <dd>{activePlay.channel}</dd>
              </div>
              <div className="st-var-meta-item">
                <dt
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>KPI proyectado</span>
                  <span className="st-bc-hypo-tag">HIPOTÉTICO</span>
                </dt>
                <dd style={{ color: 'var(--st-electric)', fontFamily: 'var(--font-st-mono)' }}>
                  {activePlay.kpiNote}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* Lower Third: Corrección de la maestra */}
        <div className="st-var-lower-third" role="note" aria-label="Cintillo de corrección de la maestra">
          <div className="st-var-lt-label">
            <AlertTriangle size={16} aria-hidden="true" />
            <span>Pluma roja · Regla</span>
          </div>
          <div className="st-var-lt-body">{activePlay.teacherCorrection}</div>
          <div className="st-var-lt-right">
            <ShieldCheck size={14} style={{ marginRight: '6px' }} aria-hidden="true" />
            <span>{CAMPAIGN_META.responsibleGaming.badge} · Límite de gasto</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VarReplaySection;
