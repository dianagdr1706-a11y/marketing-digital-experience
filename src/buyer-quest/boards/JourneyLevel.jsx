import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Layers,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { JOURNEY_ROWS, JOURNEY_STAGES, STRATEGY_CARDS } from '../data/index.js';
import { soundEngine } from '../../lib/audio.js';
import { useMotion } from '../../lib/motion.jsx';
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

const TEACHER_STAGE_NOTES = {
  reconocimiento: 'Descubres marcas, NO es RN',
  consideracion: 'Ganar confianza + captar Leads',
  decision: 'Aquí ya hay dinero ($)',
  retencion: '¿Recupero lo que pagué? ($)',
  fidelizacion: 'Recompra y referidos ($)',
};

function createEmptyJourney() {
  const board = {};
  for (const stage of JOURNEY_STAGES) {
    board[stage.id] = {
      pensamiento: '',
      accionesCliente: '',
      puntoContacto: '',
      diferenciador: '',
      accion: '',
      estrategia: [],
    };
  }
  return board;
}

export function JourneyLevel({ character, buyerBoard = {}, onComplete, onBack }) {
  const { reducedMotion } = useMotion();
  const [journeyBoard, setJourneyBoard] = useState(createEmptyJourney);
  const [activeStageId, setActiveStageId] = useState(JOURNEY_STAGES[0].id);
  const [flippingCardId, setFlippingCardId] = useState(null);
  const [showBuyerRef, setShowBuyerRef] = useState(false);

  const activeStage = useMemo(
    () => JOURNEY_STAGES.find((s) => s.id === activeStageId) || JOURNEY_STAGES[0],
    [activeStageId]
  );

  const completionStats = useMemo(() => {
    let textFilled = 0;
    let stagesWithStrategy = 0;
    for (const stage of JOURNEY_STAGES) {
      const col = journeyBoard[stage.id] || {};
      for (const row of JOURNEY_ROWS) {
        if (row.isStrategyRow) {
          if (Array.isArray(col.estrategia) && col.estrategia.length > 0) {
            stagesWithStrategy += 1;
          }
        } else if (String(col[row.id] || '').trim().length >= 5) {
          textFilled += 1;
        }
      }
    }
    return { textFilled, totalText: JOURNEY_STAGES.length * 5, stagesWithStrategy };
  }, [journeyBoard]);

  const handleCellChange = (stageId, rowId, value) => {
    setJourneyBoard((prev) => ({
      ...prev,
      [stageId]: {
        ...prev[stageId],
        [rowId]: value,
      },
    }));
  };

  const toggleStrategyCard = (stageId, card) => {
    soundEngine.playCardSnap();
    if (!reducedMotion) {
      setFlippingCardId(card.id);
      setTimeout(() => {
        setFlippingCardId((curr) => (curr === card.id ? null : curr));
      }, 320);
    }

    setJourneyBoard((prev) => {
      const currentList = Array.isArray(prev[stageId]?.estrategia)
        ? prev[stageId].estrategia
        : [];
      const exists = currentList.includes(card.name);
      const nextList = exists
        ? currentList.filter((name) => name !== card.name)
        : [...currentList, card.name];
      return {
        ...prev,
        [stageId]: {
          ...prev[stageId],
          estrategia: nextList,
        },
      };
    });
  };

  const removeStrategyFromStage = (stageId, cardName) => {
    soundEngine.playCardSnap();
    setJourneyBoard((prev) => {
      const currentList = Array.isArray(prev[stageId]?.estrategia)
        ? prev[stageId].estrategia
        : [];
      return {
        ...prev,
        [stageId]: {
          ...prev[stageId],
          estrategia: currentList.filter((name) => name !== cardName),
        },
      };
    });
  };

  const selectedInActive = Array.isArray(journeyBoard[activeStageId]?.estrategia)
    ? journeyBoard[activeStageId].estrategia
    : [];

  return (
    <section className="bqb-wrap" aria-label="Nivel 3: Customer Journey 5 por 6">
      <header className="bqb-header">
        <div className="bqb-header-copy">
          <span className="bqb-eyebrow">Nivel 3 · Customer Journey (5 etapas × 6 filas)</span>
          <h2 className="bqb-title">
            Camino de {character?.name || 'tu Buyer'} con {character?.product || 'el producto'}
          </h2>
          <p className="bqb-subtitle">
            Recorre las 5 etapas en horizontal y arma la fila de Estrategia volteando cartas del mazo de la maestra.
          </p>
        </div>
        <div className="bqb-header-meta">
          <span className="bqb-meter-pill tabular-nums">
            <Layers size={15} aria-hidden="true" />
            {completionStats.stagesWithStrategy}/5 etapas con estrategia
          </span>
          <button
            type="button"
            className="bqb-btn bqb-btn--sm"
            onClick={() => setShowBuyerRef((v) => !v)}
          >
            <BookOpen size={14} aria-hidden="true" />
            {showBuyerRef ? 'Ocultar notas del Buyer' : 'Ver notas de tu Buyer'}
          </button>
        </div>
      </header>

      {isSportsTech(character) && (
        <div className="bqb-rg-banner" role="note">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <strong>Regla SportsTech (+18 y juego responsable):</strong> Incluye verificación de edad, Modo Aprende y límite de gasto como diferenciador de confianza en Consideración y Decisión ($).
          </div>
        </div>
      )}

      {showBuyerRef && (
        <aside className="bqb-ref-strip" aria-label="Resumen de tu Buyer Persona">
          <strong style={{ fontSize: 'var(--ts-sm)' }}>
            Referencia rápida de tu Buyer (aplica Dato -&gt; Decisión)
          </strong>
          <div className="bqb-ref-grid">
            <div className="bqb-ref-item">
              <strong>Proceso de compra</strong>
              {buyerBoard.procesoDecision || 'Sin notas registradas'}
            </div>
            <div className="bqb-ref-item">
              <strong>Miedos y frustraciones</strong>
              {buyerBoard.miedos || 'Sin notas registradas'}
            </div>
            <div className="bqb-ref-item">
              <strong>Hábitos de consumo</strong>
              {buyerBoard.habitosCompra || 'Sin notas registradas'}
            </div>
            <div className="bqb-ref-item">
              <strong>Objeciones y ayuda</strong>
              {buyerBoard.objeciones || 'Sin notas registradas'}
            </div>
          </div>
        </aside>
      )}

      {/* Horizontal 5-stage Road Selector */}
      <nav className="bqb-journey-road" aria-label="Camino de 5 etapas del Customer Journey">
        {JOURNEY_STAGES.map((stage, idx) => {
          const isActive = stage.id === activeStageId;
          const stratCount = (journeyBoard[stage.id]?.estrategia || []).length;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStageId(stage.id)}
              style={{ backgroundColor: stage.colorVar }}
              className={`bqb-road-node ${isActive ? 'bqb-road-node--active' : ''}`}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="bqb-road-code">
                <span>
                  {idx + 1}. {stage.shortLabel}
                </span>
                {stage.moneyStage && <span className="bqb-money-tag">$</span>}
              </span>
              <span className="bqb-road-label">{stage.label}</span>
              <span className="bqb-road-sub">{TEACHER_STAGE_NOTES[stage.id]}</span>
              <span className="tabular-nums" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                {stratCount} {stratCount === 1 ? 'carta' : 'cartas'}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Full 5x6 Matrix */}
      <div className="bqb-journey-matrix-wrap">
        <table className="bqb-journey-matrix">
          <thead>
            <tr>
              <th className="bqb-journey-rowhead">
                <span className="bqb-row-side">Formato de clase</span>
                <span className="bqb-row-name">6 filas × 5 etapas</span>
              </th>
              {JOURNEY_STAGES.map((stage) => (
                <th
                  key={stage.id}
                  className="bqb-journey-stage-th"
                  style={{ backgroundColor: stage.colorVar }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-bq-display)', fontWeight: 700 }}>
                      {stage.label}
                    </span>
                    {stage.moneyStage && <span className="bqb-money-tag">$</span>}
                  </div>
                  <div className="bqb-hand-note" style={{ fontSize: '1rem', marginTop: 2 }}>
                    {TEACHER_STAGE_NOTES[stage.id]}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {JOURNEY_ROWS.map((row) => (
              <tr key={row.id}>
                <th scope="row" className="bqb-journey-rowhead">
                  <span className="bqb-row-side">
                    {row.side === 'cliente' ? 'Lado del cliente' : 'Lado de la empresa'}
                  </span>
                  <span className="bqb-row-name">{row.label}</span>
                </th>
                {JOURNEY_STAGES.map((stage) => {
                  const col = journeyBoard[stage.id] || {};
                  if (row.isStrategyRow) {
                    const strats = Array.isArray(col.estrategia) ? col.estrategia : [];
                    return (
                      <td
                        key={`${stage.id}-${row.id}`}
                        style={{
                          backgroundColor:
                            activeStageId === stage.id ? stage.colorVar : 'var(--bq-paper-elevated)',
                        }}
                      >
                        <div className="bqb-strategy-slot">
                          <div className="bqb-selected-strats">
                            {strats.length === 0 ? (
                              <span style={{ fontSize: '0.76rem', color: 'var(--bq-ink-muted)' }}>
                                Sin cartas asignadas
                              </span>
                            ) : (
                              strats.map((name) => (
                                <span key={name} className="bqb-strat-pill">
                                  {name}
                                  <button
                                    type="button"
                                    aria-label={`Quitar ${name} de ${stage.label}`}
                                    onClick={() => removeStrategyFromStage(stage.id, name)}
                                    style={{
                                      border: 'none',
                                      background: 'transparent',
                                      padding: 0,
                                      display: 'inline-flex',
                                    }}
                                  >
                                    <X size={12} aria-hidden="true" />
                                  </button>
                                </span>
                              ))
                            )}
                          </div>
                          <button
                            type="button"
                            className="bqb-btn bqb-btn--sm"
                            onClick={() => setActiveStageId(stage.id)}
                          >
                            <Sparkles size={12} aria-hidden="true" />
                            {activeStageId === stage.id ? 'Editando mazo abajo' : 'Elegir cartas'}
                          </button>
                        </div>
                      </td>
                    );
                  }

                  return (
                    <td key={`${stage.id}-${row.id}`}>
                      <textarea
                        aria-label={`${row.label} en ${stage.label}`}
                        className="bqb-journey-textarea"
                        value={col[row.id] || ''}
                        onChange={(e) => handleCellChange(stage.id, row.id, e.target.value)}
                        placeholder={row.placeholder}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Strategy Card Deck for Active Stage */}
      <section
        className="bqb-deck-panel"
        aria-label={`Mazo de cartas de estrategia para ${activeStage.label}`}
      >
        <div className="bqb-deck-head">
          <div>
            <span className="bqb-eyebrow">Fila 6 · Mazo de cartas de estrategia</span>
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font-bq-display)',
                fontSize: 'var(--ts-lg)',
              }}
            >
              Elige estrategias para{' '}
              <span
                style={{
                  backgroundColor: activeStage.colorVar,
                  padding: '2px 8px',
                  borderRadius: 4,
                }}
              >
                {activeStage.label}
              </span>
            </h3>
          </div>
          <span className="bqb-hand-note">
            Toca una carta para voltearla y encajarla en {activeStage.shortLabel}
          </span>
        </div>

        <div className="bqb-deck-grid">
          {STRATEGY_CARDS.map((card) => {
            const isPicked = selectedInActive.includes(card.name);
            const isFlipping = flippingCardId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={isPicked}
                onClick={() => toggleStrategyCard(activeStageId, card)}
                className={[
                  'bqb-strat-card',
                  isPicked ? 'bqb-strat-card--picked' : '',
                  isFlipping ? 'bqb-strat-card--flipping' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span className="bqb-strat-card-name">
                  <span>{card.name}</span>
                  {isPicked && <Check size={16} aria-hidden="true" />}
                </span>
                <p className="bqb-strat-card-desc">{card.shortDesc}</p>
                {isPicked && <p className="bqb-strat-card-rule">{card.teacherRule}</p>}
              </button>
            );
          })}
        </div>
      </section>

      <footer className="bqb-footer-bar">
        <button type="button" className="bqb-btn" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          Volver al Buyer Persona
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)', flexWrap: 'wrap' }}>
          <span className="bqb-footer-hint tabular-nums">
            {completionStats.textFilled}/{completionStats.totalText} casillas de texto ·{' '}
            {completionStats.stagesWithStrategy}/5 filas de estrategia
          </span>
          <button
            type="button"
            className="bqb-btn bqb-btn--primary"
            onClick={() => onComplete && onComplete({ journeyBoard })}
          >
            Continuar al Embudo TOFU/MOFU/BOFU
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </section>
  );
}
