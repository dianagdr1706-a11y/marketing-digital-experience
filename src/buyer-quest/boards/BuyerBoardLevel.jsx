import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GripVertical,
  Lightbulb,
  Send,
  ShieldAlert,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { BUYER_FIELDS } from '../data/index.js';
import { soundEngine } from '../../lib/audio.js';
import { useMotion } from '../../lib/motion.jsx';
import './boards.css';

const BLOCK_GROUPS = [
  { key: 'Bloque A · Quién es', tint: 'a', spans: { perfil: 'wide', demograficos: 'narrow', caracteristicas: 'full' } },
  { key: 'Bloque B · Cómo compra', tint: 'b', spans: { habitosCompra: 'half', procesoDecision: 'half', marcas: 'full' } },
  { key: 'Bloque C · Qué siente', tint: 'c', spans: { retos: 'half', miedos: 'half', metas: 'full' } },
  { key: 'Cierre estratégico', tint: 'd', spans: { objeciones: 'full' } },
];

function isSportsTech(character) {
  if (!character) return false;
  return Boolean(
    character.responsibleGamingNotice ||
      /sportstech/i.test(String(character.product || '')) ||
      character.id === 'gabriela' ||
      character.id === 'axel'
  );
}

function normText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function findSuggestedFieldId(chip) {
  if (!chip || !chip.category) return BUYER_FIELDS[0].id;
  const match = BUYER_FIELDS.find((f) => f.category === chip.category);
  return match ? match.id : BUYER_FIELDS[0].id;
}

export function BuyerBoardLevel({
  character,
  quoteChips = [],
  initialBoard = {},
  onComplete,
  onBack,
}) {
  const { reducedMotion } = useMotion();
  const [board, setBoard] = useState(() => {
    const base = {};
    for (const field of BUYER_FIELDS) {
      base[field.id] = typeof initialBoard[field.id] === 'string' ? initialBoard[field.id] : '';
    }
    return base;
  });
  const [insight, setInsight] = useState(
    typeof initialBoard.insight === 'string' ? initialBoard.insight : ''
  );
  const [selectedChipId, setSelectedChipId] = useState(null);
  const [draggingChipId, setDraggingChipId] = useState(null);
  const [dropTargetId, setDropTargetId] = useState(null);
  const [usedChipIds, setUsedChipIds] = useState(() => new Set());
  const [snappedFieldId, setSnappedFieldId] = useState(null);
  const [showFormulaTip, setShowFormulaTip] = useState(false);

  const chipRefs = useRef({});
  const cellRefs = useRef({});

  const availableChips = useMemo(() => {
    if (Array.isArray(quoteChips) && quoteChips.length > 0) return quoteChips;
    if (!character || !character.responses) return [];
    return Object.entries(character.responses)
      .slice(0, 6)
      .map(([cat, pack], idx) => ({
        id: `fallback-chip-${cat}-${idx}`,
        text: pack.surface || '',
        category: cat,
        label: cat,
        isSecret: false,
        isDeep: false,
      }))
      .filter((c) => c.text);
  }, [quoteChips, character]);

  const filledCount = useMemo(
    () => BUYER_FIELDS.filter((f) => (board[f.id] || '').trim().length >= 8).length,
    [board]
  );

  const insightAnalysis = useMemo(() => {
    const clean = insight.trim();
    const n = normText(clean);
    const hasDesire = /\b(quiero|busco|necesito|me gustaria)\b/.test(n);
    const hasTension = /\b(pero|aunque|sin poner|sin perder|sin arriesgar)\b/.test(n);
    const hasLength = clean.length >= 25;
    return { clean, hasDesire, hasTension, hasLength };
  }, [insight]);

  const animateChipTravel = (chip, targetFieldId) => {
    if (reducedMotion || typeof document === 'undefined') return;
    const sourceEl = chipRefs.current[chip.id];
    const targetEl = cellRefs.current[targetFieldId];
    if (!sourceEl || !targetEl) return;

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = targetEl.getBoundingClientRect();

    const ghost = document.createElement('div');
    ghost.className = 'bqb-travel-ghost';
    ghost.textContent = chip.text.slice(0, 95) + (chip.text.length > 95 ? '...' : '');
    ghost.style.left = `${srcRect.left}px`;
    ghost.style.top = `${srcRect.top}px`;
    ghost.style.width = `${Math.min(srcRect.width, 280)}px`;
    document.body.appendChild(ghost);

    const dx = dstRect.left + 16 - srcRect.left;
    const dy = dstRect.top + 24 - srcRect.top;

    gsap.fromTo(
      ghost,
      { x: 0, y: 0, scale: 1, opacity: 0.96 },
      {
        x: dx,
        y: dy,
        scale: 0.88,
        opacity: 0.2,
        duration: 0.44,
        ease: 'power3.out',
        onComplete: () => {
          ghost.remove();
        },
      }
    );
  };

  const assignChipToField = (chip, fieldId) => {
    if (!chip || !fieldId) return;
    animateChipTravel(chip, fieldId);
    soundEngine.playCardSnap();

    setBoard((prev) => {
      const existing = (prev[fieldId] || '').trim();
      if (existing.includes(chip.text)) return prev;
      const nextText = existing ? `${existing}\n${chip.text}` : chip.text;
      return { ...prev, [fieldId]: nextText };
    });

    setUsedChipIds((prev) => {
      const next = new Set(prev);
      next.add(chip.id);
      return next;
    });

    setSelectedChipId(null);
    setDraggingChipId(null);
    setDropTargetId(null);
    setSnappedFieldId(fieldId);
    setTimeout(() => {
      setSnappedFieldId((curr) => (curr === fieldId ? null : curr));
    }, 360);
  };

  const handleCellClick = (fieldId) => {
    if (!selectedChipId) return;
    const chip = availableChips.find((c) => c.id === selectedChipId);
    if (chip) {
      assignChipToField(chip, fieldId);
    }
  };

  const handleAutoPlaceSuggested = () => {
    availableChips.forEach((chip) => {
      if (!usedChipIds.has(chip.id)) {
        const targetId = findSuggestedFieldId(chip);
        assignChipToField(chip, targetId);
      }
    });
  };

  const canProceed = insightAnalysis.clean.length >= 10;

  return (
    <section className="bqb-wrap" aria-label="Nivel 2: Tablero del Buyer Persona">
      <header className="bqb-header">
        <div className="bqb-header-copy">
          <span className="bqb-eyebrow">Nivel 2 · Formato oficial de la clase (10 casillas)</span>
          <h2 className="bqb-title">
            Buyer Persona de {character?.name || 'tu entrevistado'}
          </h2>
          <p className="bqb-subtitle">
            Arrastra o haz clic en cada ficha de la entrevista para llevarla a su casilla. Al final, redacta el Insight en primera persona.
          </p>
        </div>
        <div className="bqb-header-meta">
          <span className="bqb-meter-pill tabular-nums">
            <Check size={16} aria-hidden="true" />
            {filledCount}/{BUYER_FIELDS.length} casillas
          </span>
          <span className="bqb-hand-note">Dato -&gt; Decisión</span>
        </div>
      </header>

      {isSportsTech(character) && (
        <div className="bqb-rg-banner" role="note">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <strong>Aviso SportsTech (+18 y juego responsable):</strong>{' '}
            {character?.responsibleGamingNotice ||
              'Exclusivo para mayores de 18 años. Incluye Modo Aprende sin dinero real y límite de gasto mensual configurable.'}
          </div>
        </div>
      )}

      <div className="bqb-buyer-layout">
        {/* Left tray: Quote chips from interview */}
        <aside className="bqb-chip-tray" aria-label="Fichas de la entrevista">
          <div className="bqb-tray-head">
            <h3 className="bqb-tray-title">Fichas de entrevista</h3>
            <span className="tabular-nums bqb-tray-help">
              {usedChipIds.size}/{availableChips.length} ubicadas
            </span>
          </div>
          <p className="bqb-tray-help">
            {selectedChipId
              ? 'Ficha seleccionada: ahora haz clic en la casilla destino del tablero.'
              : 'Arrastra una ficha a su casilla o haz clic para seleccionarla y enviarla.'}
          </p>

          {availableChips.length > 0 && usedChipIds.size < availableChips.length && (
            <button
              type="button"
              className="bqb-btn bqb-btn--sm"
              onClick={handleAutoPlaceSuggested}
            >
              <Wand2 size={14} aria-hidden="true" />
              Enviar fichas pendientes a casilla sugerida
            </button>
          )}

          <div className="bqb-chip-list">
            {availableChips.length === 0 ? (
              <p className="bqb-tray-help">
                No hay fichas de entrevista cargadas todavía. Puedes llenar las 10 casillas directamente con tus notas.
              </p>
            ) : (
              availableChips.map((chip) => {
                const isSelected = selectedChipId === chip.id;
                const isUsed = usedChipIds.has(chip.id);
                const suggestedId = findSuggestedFieldId(chip);
                const suggestedField = BUYER_FIELDS.find((f) => f.id === suggestedId);

                return (
                  <div
                    key={chip.id}
                    ref={(el) => {
                      chipRefs.current[chip.id] = el;
                    }}
                    draggable
                    onDragStart={(e) => {
                      setDraggingChipId(chip.id);
                      e.dataTransfer.setData('text/plain', chip.id);
                      e.dataTransfer.effectAllowed = 'copyMove';
                    }}
                    onDragEnd={() => {
                      setDraggingChipId(null);
                      setDropTargetId(null);
                    }}
                    onClick={() => setSelectedChipId((prev) => (prev === chip.id ? null : chip.id))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedChipId((prev) => (prev === chip.id ? null : chip.id));
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className={[
                      'bqb-quote-chip',
                      chip.isSecret ? 'bqb-quote-chip--secret' : '',
                      isSelected ? 'bqb-quote-chip--selected' : '',
                      isUsed ? 'bqb-quote-chip--used' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <div className="bqb-chip-top">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <GripVertical size={13} aria-hidden="true" />
                        {chip.label || chip.category}
                      </span>
                      <span style={{ display: 'inline-flex', gap: 4 }}>
                        {chip.isSecret && (
                          <span className="bqb-chip-badge bqb-chip-badge--secret">
                            <Sparkles size={11} aria-hidden="true" />
                            Secreto
                          </span>
                        )}
                        {isUsed && (
                          <span className="bqb-chip-badge bqb-chip-badge--done">
                            <Check size={11} aria-hidden="true" />
                            Ubicada
                          </span>
                        )}
                      </span>
                    </div>
                    <p className="bqb-chip-text">“{chip.text}”</p>
                    {suggestedField && (
                      <div className="bqb-chip-actions">
                        <button
                          type="button"
                          className="bqb-btn bqb-btn--sm bqb-btn--ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            assignChipToField(chip, suggestedField.id);
                          }}
                        >
                          <Send size={12} aria-hidden="true" />
                          Enviar a {suggestedField.label}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Right: 10 Buyer Cells + Mandatory Insight */}
        <div className="bqb-buyer-blocks">
          {BLOCK_GROUPS.map((group) => {
            const fieldsInGroup = BUYER_FIELDS.filter((f) => f.block === group.key);
            return (
              <div key={group.key} className="bqb-block-group">
                <h3 className="bqb-block-title">{group.key}</h3>
                <div className="bqb-buyer-grid">
                  {fieldsInGroup.map((field) => {
                    const span = group.spans[field.id] || 'full';
                    const value = board[field.id] || '';
                    const isFilled = value.trim().length >= 8;
                    const isDropReady = dropTargetId === field.id || Boolean(selectedChipId);
                    const isSnapped = snappedFieldId === field.id;

                    return (
                      <div
                        key={field.id}
                        ref={(el) => {
                          cellRefs.current[field.id] = el;
                        }}
                        onClick={() => handleCellClick(field.id)}
                        onDragOver={(e) => {
                          e.preventDefault();
                          if (dropTargetId !== field.id) setDropTargetId(field.id);
                        }}
                        onDragLeave={() => {
                          if (dropTargetId === field.id) setDropTargetId(null);
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          const chipId = e.dataTransfer.getData('text/plain') || draggingChipId;
                          const chip = availableChips.find((c) => c.id === chipId);
                          if (chip) assignChipToField(chip, field.id);
                        }}
                        className={[
                          'bqb-buyer-cell',
                          `bqb-buyer-cell--${span}`,
                          `bqb-buyer-cell--tint-${group.tint}`,
                          isDropReady ? 'bqb-buyer-cell--drop-ready' : '',
                          isSnapped ? 'bqb-buyer-cell--snapped' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <div className="bqb-cell-head">
                          <label htmlFor={`buyer-field-${field.id}`} className="bqb-cell-label">
                            {field.label}
                          </label>
                          {isFilled && (
                            <span className="bqb-cell-status">
                              <Check size={14} aria-hidden="true" />
                              Listo
                            </span>
                          )}
                        </div>
                        <p className="bqb-cell-hint">{field.hint}</p>
                        <textarea
                          id={`buyer-field-${field.id}`}
                          className="bqb-textarea"
                          value={value}
                          onClick={(e) => {
                            if (selectedChipId) {
                              e.stopPropagation();
                              handleCellClick(field.id);
                            }
                          }}
                          onChange={(e) =>
                            setBoard((prev) => ({ ...prev, [field.id]: e.target.value }))
                          }
                          placeholder={
                            selectedChipId
                              ? 'Haz clic aquí para soltar la ficha seleccionada...'
                              : 'Escribe o suelta una ficha de la entrevista...'
                          }
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Mandatory Protagonist Insight Card */}
          <div className="bqb-insight-card" aria-label="Redacción obligatoria del Insight">
            <div className="bqb-insight-head">
              <h3 className="bqb-insight-title">
                <Lightbulb size={20} aria-hidden="true" />
                Insight del Buyer Persona (obligatorio)
              </h3>
              <span className="bqb-hand-note">
                “Quiero [deseo concreto], pero [miedo o barrera real].”
              </span>
            </div>
            <p className="bqb-cell-hint" style={{ color: 'var(--bq-ink)' }}>
              El Insight no se arrastra: lo redactas tú en primera persona sintetizando la tensión emocional de {character?.name || 'tu Buyer'}.
            </p>
            <textarea
              id="buyer-insight-input"
              className="bqb-textarea"
              style={{ minHeight: 92, background: 'var(--bq-paper-elevated)' }}
              value={insight}
              onChange={(e) => setInsight(e.target.value)}
              placeholder='Ejemplo de estructura: "Quiero [lo que busca lograr], pero [freno, miedo o barrera real que se lo impide]."'
              required
            />
            <div className="bqb-insight-checks">
              <span
                className={`bqb-check-pill ${insightAnalysis.hasDesire ? 'bqb-check-pill--ok' : ''}`}
              >
                <Check size={13} aria-hidden="true" />
                Deseo en primera persona (Quiero / Busco / Necesito)
              </span>
              <span
                className={`bqb-check-pill ${insightAnalysis.hasTension ? 'bqb-check-pill--ok' : ''}`}
              >
                <Check size={13} aria-hidden="true" />
                Barrera o tensión (pero / aunque / sin...)
              </span>
              <span
                className={`bqb-check-pill ${insightAnalysis.hasLength ? 'bqb-check-pill--ok' : ''}`}
              >
                <Check size={13} aria-hidden="true" />
                <span className="tabular-nums">{insightAnalysis.clean.length}</span>/25+ caracteres
              </span>
              <button
                type="button"
                className="bqb-btn bqb-btn--sm bqb-btn--ghost"
                onClick={() => setShowFormulaTip((v) => !v)}
              >
                {showFormulaTip ? 'Ocultar guía' : 'Ver guía de la maestra'}
              </button>
            </div>
            {showFormulaTip && (
              <p className="bqb-cell-hint" style={{ color: 'var(--bq-ink)' }}>
                Evita frases genéricas como “busca calidad y buen precio”. Combina un deseo concreto de la entrevista con su miedo principal (por ejemplo: disfrutar sin perder tiempo ni arriesgar su seguridad).
              </p>
            )}
          </div>
        </div>
      </div>

      <footer className="bqb-footer-bar">
        <button type="button" className="bqb-btn" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          Volver a la entrevista
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)', flexWrap: 'wrap' }}>
          {!canProceed && (
            <span className="bqb-footer-hint">
              Redacta el Insight (mínimo 10 caracteres) para avanzar al Journey.
            </span>
          )}
          <button
            type="button"
            className="bqb-btn bqb-btn--primary"
            disabled={!canProceed}
            onClick={() => onComplete && onComplete({ buyerBoard: board, insight: insight.trim() })}
          >
            Continuar al Customer Journey
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </section>
  );
}
