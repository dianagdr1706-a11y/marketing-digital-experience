import { useEffect, useRef, useState } from 'react';
import {
  ClipboardList,
  Clock,
  Filter,
  Layers,
  Map,
  ShieldCheck,
  Target,
  Tv,
} from 'lucide-react';
import { useMotion } from '../../lib/motion.jsx';
import { CAMPAIGN_META, CLASS_FORMATS, MATCH_CHAPTERS } from '../data/index.js';
import './broadcast.css';

const FORMAT_TABS = [
  { id: 'buyer', label: 'Buyer Persona (10 casillas)', icon: ClipboardList },
  { id: 'journey', label: 'Customer Journey (5 × 6)', icon: Map },
  { id: 'funnel', label: 'Embudo TOFU / MOFU / BOFU', icon: Filter },
];

export function MatchTimeline({ chapters, classFormats, onMinuteChange }) {
  const { reducedMotion } = useMotion();
  const chapterList = chapters && chapters.length > 0 ? chapters : MATCH_CHAPTERS;
  const formats = classFormats ?? CLASS_FORMATS;

  const [activeIdx, setActiveIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('buyer');
  const cardRefs = useRef([]);
  const onMinuteChangeRef = useRef(onMinuteChange);
  onMinuteChangeRef.current = onMinuteChange;

  useEffect(() => {
    const nodes = cardRefs.current.filter(Boolean);
    if (nodes.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const idx = Number(visible[0].target.dataset.chapterIndex);
          if (!Number.isNaN(idx) && chapterList[idx]) {
            setActiveIdx(idx);
            onMinuteChangeRef.current?.(chapterList[idx].anchorMinute, chapterList[idx]);
          }
        }
      },
      {
        rootMargin: '-18% 0px -38% 0px',
        threshold: [0.2, 0.45, 0.7],
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [chapterList]);

  const jumpToChapter = (idx) => {
    const chapter = chapterList[idx];
    if (!chapter) return;
    setActiveIdx(idx);
    onMinuteChangeRef.current?.(chapter.anchorMinute, chapter);
    const el = cardRefs.current[idx];
    if (el) {
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="st-match-timeline"
      className="st-bc-section st-bc-pitch-lines-bg st-broadcast-slide"
      aria-labelledby="st-timeline-title"
    >
      <div className="st-bc-container">
        <header className="st-timeline-header">
          <div>
            <span className="st-bc-eyebrow">
              <Clock size={13} aria-hidden="true" />
              El partido de 90 minutos = el embudo
            </span>
            <h2 id="st-timeline-title" className="st-bc-heading">
              Recorrido en vivo: del túnel al post-partido
            </h2>
            <p className="st-bc-lead">
              Desplázate por los 4 bloques de la jornada. El reloj del marcador avanza con cada
              etapa del embudo y recalcula los KPIs proyectados (hipotéticos) para el caso de
              Gabriela.
            </p>
          </div>
          <span className="st-bc-hypo-tag">KPIs de transmisión · Hipotéticos</span>
        </header>

        <nav className="st-minute-nav" aria-label="Navegación por minutos del partido">
          {chapterList.map((chapter, idx) => (
            <button
              key={chapter.id}
              type="button"
              className="st-minute-pill"
              aria-current={activeIdx === idx ? 'step' : undefined}
              onClick={() => jumpToChapter(idx)}
            >
              <span className="st-minute-pill-top">
                <span>{chapter.code}</span>
                <span className="tabular-nums">{chapter.minuteRange}</span>
              </span>
              <span className="st-minute-pill-title">{chapter.periodLabel}</span>
            </button>
          ))}
        </nav>

        <div className="st-chapters-stack">
          {chapterList.map((chapter, idx) => (
            <div key={chapter.id}>
              <article
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                id={`st-chapter-${chapter.id}`}
                data-chapter-index={idx}
                className={`st-chapter-card st-chapter-card--${chapter.code} st-broadcast-slide`}
              >
                <span className="st-chapter-watermark tabular-nums" aria-hidden="true">
                  {chapter.minuteRange}
                </span>

                <div className="st-chapter-top">
                  <span className={`st-stage-chip st-stage-chip--${chapter.code}`}>
                    {chapter.code} · {chapter.stage}
                  </span>
                  <span className="st-chapter-period">
                    {chapter.periodLabel} ({chapter.minuteRange})
                  </span>
                </div>

                <h3 className="st-chapter-title">{chapter.title}</h3>
                <p className="st-chapter-subtitle">{chapter.subtitle}</p>
                <p className="st-chapter-objective">{chapter.objective}</p>

                <div className="st-chapter-grid">
                  <div className="st-chapter-col">
                    <h4>
                      <Target size={14} aria-hidden="true" />
                      Estrategias
                    </h4>
                    <div className="st-chapter-tags">
                      {chapter.strategies.map((strat) => (
                        <span key={strat} className="st-strategy-tag">
                          {strat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="st-chapter-col">
                    <h4>
                      <Tv size={14} aria-hidden="true" />
                      Medios
                    </h4>
                    <ul className="st-chapter-list">
                      {chapter.media.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="st-chapter-col">
                    <h4>
                      <Layers size={14} aria-hidden="true" />
                      Acciones concretas
                    </h4>
                    <ul className="st-chapter-list">
                      {chapter.actions.map((action) => (
                        <li key={action}>{action}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {chapter.teacherCorrection && (
                  <div className="st-chapter-correction">
                    <strong>Regla de la maestra:</strong> {chapter.teacherCorrection}
                  </div>
                )}

                <div className="st-chapter-kpis">
                  {Object.entries(chapter.scorebugKpis).map(([key, metric]) => (
                    <div key={key} className="st-chapter-kpi-box">
                      <span>{metric.label}</span>
                      <strong>{metric.formatted}</strong>
                      <small>{metric.assumption}</small>
                    </div>
                  ))}
                </div>
              </article>

              {idx < chapterList.length - 1 && (
                <div
                  className={`st-diagonal-wipe${
                    !reducedMotion && activeIdx === idx + 1 ? ' st-diagonal-wipe--active' : ''
                  }`}
                  aria-hidden="true"
                >
                  <div className="st-diagonal-wipe-bar" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Formatos de la clase dentro del sitio */}
        <section
          id="st-class-formats"
          className="st-formats-panel st-broadcast-slide"
          aria-labelledby="st-formats-title"
        >
          <div className="st-formats-head">
            <div>
              <span className="st-bc-eyebrow">Formatos de la clase integrados</span>
              <h3
                id="st-formats-title"
                className="st-chapter-title"
                style={{ marginTop: 'var(--sp-2)', marginBottom: 0 }}
              >
                Plantillas oficiales · Caso Gabriela
              </h3>
            </div>

            <div className="st-formats-tabs" role="tablist" aria-label="Formatos de la clase">
              {FORMAT_TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`st-tab-${tab.id}`}
                    aria-selected={activeTab === tab.id}
                    aria-controls={`st-panel-${tab.id}`}
                    className="st-format-tab"
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab === 'buyer' && formats.buyerPersona && (
            <div role="tabpanel" id="st-panel-buyer" aria-labelledby="st-tab-buyer">
              <div className="st-buyer-insight">
                <span className="st-bc-hypo-tag">Insight de Gabriela</span>
                <p>&ldquo;{formats.buyerPersona.insight}&rdquo;</p>
              </div>

              <div className="st-buyer-grid">
                {formats.buyerPersona.boxes.map((box) => (
                  <div key={box.id} className="st-buyer-box">
                    <div className="st-buyer-box-head">
                      <span className="st-buyer-box-num">
                        CASILLA {String(box.number).padStart(2, '0')}
                      </span>
                      <span className="st-buyer-box-block">{box.block}</span>
                    </div>
                    <h5>{box.label}</h5>
                    <p>{box.value}</p>
                  </div>
                ))}
              </div>

              {formats.buyerPersona.dataToDecision && (
                <div className="st-journey-scroll">
                  <table className="st-d2d-table">
                    <thead>
                      <tr>
                        <th>Dato real de Gabriela</th>
                        <th>Decisión directa en la campaña SportsTech</th>
                      </tr>
                    </thead>
                    <tbody>
                      {formats.buyerPersona.dataToDecision.map((row) => (
                        <tr key={row.dato}>
                          <td>{row.dato}</td>
                          <td>{row.decision}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'journey' && formats.customerJourney && (
            <div role="tabpanel" id="st-panel-journey" aria-labelledby="st-tab-journey">
              <p className="st-bc-lead" style={{ marginBottom: 'var(--sp-4)' }}>
                {formats.customerJourney.hypotheticalNote}
              </p>

              <div className="st-journey-scroll">
                <table className="st-journey-table">
                  <thead>
                    <tr>
                      <th>Fila · Formato</th>
                      {formats.customerJourney.stages.map((stage) => (
                        <th key={stage.id}>
                          <div>
                            {stage.label} ({stage.matchMinute})
                          </div>
                          <small style={{ color: 'var(--st-team-gold-bright)' }}>
                            {stage.shortNote}
                          </small>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {formats.customerJourney.rows.map((row) => (
                      <tr key={row.id}>
                        <td className="st-journey-row-label">
                          <div>{row.label}</div>
                          <span
                            className={`st-journey-owner${
                              row.owner === 'empresa' ? ' st-journey-owner--empresa' : ''
                            }`}
                          >
                            {row.owner}
                          </span>
                        </td>
                        {formats.customerJourney.stages.map((stage) => (
                          <td key={`${row.id}-${stage.id}`}>
                            {formats.customerJourney.matrix[stage.id]?.[row.id] ?? ''}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="st-buyer-insight" style={{ marginTop: 'var(--sp-5)', marginBottom: 0 }}>
                <span className="st-bc-hypo-tag">Lectura estratégica del Journey</span>
                <p style={{ fontSize: 'var(--ts-base)', fontFamily: 'var(--font-st-body)' }}>
                  {formats.customerJourney.journeyInsight}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'funnel' && formats.funnel && (
            <div role="tabpanel" id="st-panel-funnel" aria-labelledby="st-tab-funnel">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 'var(--sp-3)',
                  marginBottom: 'var(--sp-4)',
                }}
              >
                <p className="st-bc-lead">
                  <strong>{formats.funnel.logicLine}</strong> · {formats.funnel.hypotheticalNote}
                </p>
                <span className="st-bc-hypo-tag">Volúmenes y tasas hipotéticas</span>
              </div>

              <div className="st-funnel-stack">
                {formats.funnel.stages.map((tier) => (
                  <div key={tier.code} className={`st-funnel-tier st-funnel-tier--${tier.code}`}>
                    <div className="st-chapter-top" style={{ marginBottom: 'var(--sp-2)' }}>
                      <span className="st-stage-chip">{tier.code}</span>
                      <span className="st-chapter-period">{tier.matchPeriod}</span>
                    </div>
                    <h4
                      style={{
                        fontFamily: 'var(--font-st-display)',
                        fontSize: 'var(--ts-lg)',
                        textTransform: 'uppercase',
                        margin: '0 0 var(--sp-2)',
                      }}
                    >
                      {tier.name}
                    </h4>
                    <p className="st-bc-lead" style={{ fontSize: 'var(--ts-sm)' }}>
                      {tier.objective}
                    </p>

                    <div className="st-funnel-tier-grid">
                      <div>
                        <h5>Estrategias</h5>
                        <ul>
                          {tier.strategies.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5>Medios</h5>
                        <ul>
                          {tier.media.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5>Acciones</h5>
                        <ul>
                          {tier.actions.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5>KPIs (hipotéticos)</h5>
                        <ul>
                          {tier.kpis.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="st-bc-resp-strip" style={{ marginTop: 'var(--sp-6)' }}>
            <span className="st-bc-resp-badge">
              <ShieldCheck size={14} aria-hidden="true" />
              {CAMPAIGN_META.responsibleGaming.badge}
            </span>
            <span>
              Límite de gasto configurable desde $
              {CAMPAIGN_META.responsibleGaming.spendLimit.defaultMonthlyMxn} MXN/mes y Modo Aprende
              sin dinero real.
            </span>
          </div>
        </section>
      </div>
    </section>
  );
}

export default MatchTimeline;
