import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Filter,
  Import,
  ShieldAlert,
} from 'lucide-react';
import { STRATEGY_CARDS } from '../data/index.js';
import { soundEngine } from '../../lib/audio.js';
import { useMotion } from '../../lib/motion.jsx';
import './boards.css';

const MEDIA_TRAP_WORDS = ['instagram', 'facebook', 'tiktok', 'youtube', 'whatsapp', 'google maps'];

const FUNNEL_TIERS = [
  {
    key: 'tofu',
    code: 'TOFU',
    title: 'TOFU · Atracción en frío',
    subtitle: 'Tráfico nuevo: que descubran la marca (Reconocimiento)',
    fillVar: 'var(--bq-funnel-tofu)',
    headClass: 'bqb-tier-head--tofu',
    placeholders: {
      strategies: 'Ej. Branding, Prospecting, SEM',
      media: 'Ej. Instagram Reels, Facebook, YouTube Shorts, Google Ads',
      actions: 'Ej. Video corto de 15 s dirigido al segmento exacto + anuncio SEM de búsqueda',
      kpi: 'Ej. Alcance, impresiones, CTR y visitas a landing',
    },
  },
  {
    key: 'mofu',
    code: 'MOFU',
    title: 'MOFU · Consideración, confianza y Leads',
    subtitle: 'Calentar interés, despejar miedos y captar datos de contacto',
    fillVar: 'var(--bq-funnel-mofu)',
    headClass: 'bqb-tier-head--mofu',
    placeholders: {
      strategies: 'Ej. Branding, SEM, Leads (Landing page)',
      media: 'Ej. Google Ads, Landing page, reseñas en tienda de apps, YouTube',
      actions: 'Ej. Descarga de guía práctica en landing con candado de seguridad y demo guiado',
      kpi: 'Ej. Leads captados, costo por lead (CPL) y tasa de registro',
    },
  },
  {
    key: 'bofu',
    code: 'BOFU',
    title: 'BOFU · Conversión, retención y fidelización ($)',
    subtitle: 'Dinero en juego ($): cerrar pago, renovar y activar referidos',
    fillVar: 'var(--bq-funnel-bofu)',
    headClass: 'bqb-tier-head--bofu',
    placeholders: {
      strategies: 'Ej. Performance, Retargeting, Brandformance, Remarketing, Referidos',
      media: 'Ej. App móvil, Meta Retargeting, correo electrónico, WhatsApp',
      actions: 'Ej. Retargeting con prueba gratis + remarketing semanal + programa de referidos',
      kpi: 'Ej. Conversiones ($), renovaciones, usuarios activos y referidos',
    },
  },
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

function tierProgress(tierObj) {
  if (!tierObj) return 0;
  let score = 0;
  if (String(tierObj.strategies || '').trim().length >= 3) score += 0.25;
  if (String(tierObj.media || '').trim().length >= 3) score += 0.25;
  if (String(tierObj.actions || '').trim().length >= 5) score += 0.25;
  if (String(tierObj.kpi || '').trim().length >= 2) score += 0.25;
  return score;
}

function hasMediaTrap(strategyText) {
  const lower = String(strategyText || '').toLowerCase();
  return MEDIA_TRAP_WORDS.find((word) => lower.includes(word)) || null;
}

function extractStrategiesFromJourney(journeyBoard, stageIds) {
  if (!journeyBoard || typeof journeyBoard !== 'object') return '';
  const unique = new Set();
  for (const id of stageIds) {
    const raw = journeyBoard[id]?.estrategia;
    if (Array.isArray(raw)) {
      raw.forEach((item) => {
        const label = typeof item === 'string' ? item : item?.name || '';
        if (label) unique.add(label);
      });
    } else if (typeof raw === 'string' && raw.trim()) {
      raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((s) => unique.add(s));
    }
  }
  return Array.from(unique).join(', ');
}

export function FunnelLevel({ character, journeyBoard = {}, onComplete, onBack }) {
  const { reducedMotion } = useMotion();
  const [funnelBoard, setFunnelBoard] = useState(() => ({
    tofu: { strategies: '', media: '', actions: '', kpi: '' },
    mofu: { strategies: '', media: '', actions: '', kpi: '' },
    bofu: { strategies: '', media: '', actions: '', kpi: '' },
  }));
  const completedTiersRef = useRef({ tofu: false, mofu: false, bofu: false });

  const progress = useMemo(() => {
    const tofu = tierProgress(funnelBoard.tofu);
    const mofu = tierProgress(funnelBoard.mofu);
    const bofu = tierProgress(funnelBoard.bofu);
    const totalPct = Math.round(((tofu + mofu + bofu) / 3) * 100);
    return { tofu, mofu, bofu, totalPct };
  }, [funnelBoard]);

  const updateTierField = (tierKey, fieldKey, value) => {
    setFunnelBoard((prev) => {
      const nextTier = { ...prev[tierKey], [fieldKey]: value };
      const nextProgress = tierProgress(nextTier);
      if (nextProgress === 1 && !completedTiersRef.current[tierKey]) {
        completedTiersRef.current[tierKey] = true;
        soundEngine.playCardSnap();
      } else if (nextProgress < 1) {
        completedTiersRef.current[tierKey] = false;
      }
      return { ...prev, [tierKey]: nextTier };
    });
  };

  const appendStrategyPill = (tierKey, cardName) => {
    soundEngine.playCardSnap();
    const current = String(funnelBoard[tierKey]?.strategies || '').trim();
    const parts = current
      ? current
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    if (parts.includes(cardName)) return;
    updateTierField(tierKey, 'strategies', [...parts, cardName].join(', '));
  };

  const importFromJourney = () => {
    soundEngine.playCardSnap();
    const tofuStrats = extractStrategiesFromJourney(journeyBoard, ['reconocimiento']);
    const mofuStrats = extractStrategiesFromJourney(journeyBoard, ['consideracion']);
    const bofuStrats = extractStrategiesFromJourney(journeyBoard, [
      'decision',
      'retencion',
      'fidelizacion',
    ]);
    setFunnelBoard((prev) => ({
      tofu: { ...prev.tofu, strategies: tofuStrats || prev.tofu.strategies },
      mofu: { ...prev.mofu, strategies: mofuStrats || prev.mofu.strategies },
      bofu: { ...prev.bofu, strategies: bofuStrats || prev.bofu.strategies },
    }));
  };

  const hasJourneyStrategies = Boolean(
    extractStrategiesFromJourney(journeyBoard, [
      'reconocimiento',
      'consideracion',
      'decision',
      'retencion',
      'fidelizacion',
    ])
  );

  return (
    <section className="bqb-wrap" aria-label="Nivel 4: Embudo TOFU, MOFU y BOFU">
      <header className="bqb-header">
        <div className="bqb-header-copy">
          <span className="bqb-eyebrow">Nivel 4 · Embudo de conversión (E · M · A + KPI)</span>
          <h2 className="bqb-title">Embudo TOFU / MOFU / BOFU</h2>
          <p className="bqb-subtitle">
            Separa con precisión Estrategia, Medios concretos, Acciones y KPI en cada nivel. Conforme completas cada etapa, el embudo se llena de arriba hacia abajo.
          </p>
        </div>
        <div className="bqb-header-meta">
          <span className="bqb-meter-pill tabular-nums">
            <Filter size={15} aria-hidden="true" />
            {progress.totalPct}% completado
          </span>
          {hasJourneyStrategies && (
            <button type="button" className="bqb-btn bqb-btn--sm" onClick={importFromJourney}>
              <Import size={14} aria-hidden="true" />
              Traer estrategias del Journey
            </button>
          )}
        </div>
      </header>

      {isSportsTech(character) && (
        <div className="bqb-rg-banner" role="note">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <strong>Aviso SportsTech (+18 y juego responsable):</strong> Asegúrate de reflejar el límite de gasto configurable y el aviso +18 en tus acciones de TOFU, MOFU y BOFU.
          </div>
        </div>
      )}

      <div className="bqb-funnel-layout">
        {/* Left: SVG Funnel with top-to-bottom liquid fill */}
        <aside className="bqb-funnel-viz-card" aria-label="Visualización del embudo">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-bq-display)', fontSize: 'var(--ts-md)' }}>
              Embudo vivo
            </h3>
            <span className="bqb-hand-note">Tráfico -&gt; Leads -&gt; $</span>
          </div>

          <svg
            viewBox="0 0 320 340"
            className="bqb-funnel-svg"
            role="img"
            aria-label={`Embudo completado al ${progress.totalPct}%: TOFU ${Math.round(
              progress.tofu * 100
            )}%, MOFU ${Math.round(progress.mofu * 100)}%, BOFU ${Math.round(progress.bofu * 100)}%`}
          >
            <defs>
              <clipPath id="bqb-clip-tofu">
                <polygon points="16,12 304,12 264,106 56,106" />
              </clipPath>
              <clipPath id="bqb-clip-mofu">
                <polygon points="60,116 260,116 222,210 98,210" />
              </clipPath>
              <clipPath id="bqb-clip-bofu">
                <polygon points="102,220 218,220 188,322 132,322" />
              </clipPath>
            </defs>

            {/* TOFU Tier */}
            <polygon
              points="16,12 304,12 264,106 56,106"
              fill="var(--bq-paper)"
              stroke="var(--bq-ink)"
              strokeWidth="1.6"
            />
            <g clipPath="url(#bqb-clip-tofu)">
              <rect
                x="16"
                y="12"
                width="288"
                height="94"
                fill="var(--bq-funnel-tofu)"
                className="bqb-liquid-group"
                style={{
                  transform: `scaleY(${progress.tofu})`,
                  transitionDuration: reducedMotion ? '0ms' : '560ms',
                }}
              />
            </g>
            <text x="160" y="54" textAnchor="middle" fill="var(--bq-ink)" fontWeight="700" fontSize="15">
              TOFU · Atracción
            </text>
            <text
              x="160"
              y="76"
              textAnchor="middle"
              fill="var(--bq-ink-secondary)"
              fontWeight="700"
              fontSize="13"
              className="tabular-nums"
            >
              {Math.round(progress.tofu * 100)}%
            </text>

            {/* MOFU Tier */}
            <polygon
              points="60,116 260,116 222,210 98,210"
              fill="var(--bq-paper)"
              stroke="var(--bq-ink)"
              strokeWidth="1.6"
            />
            <g clipPath="url(#bqb-clip-mofu)">
              <rect
                x="60"
                y="116"
                width="200"
                height="94"
                fill="var(--bq-funnel-mofu)"
                className="bqb-liquid-group"
                style={{
                  transform: `scaleY(${progress.mofu})`,
                  transitionDuration: reducedMotion ? '0ms' : '560ms',
                }}
              />
            </g>
            <text x="160" y="158" textAnchor="middle" fill="var(--bq-ink)" fontWeight="700" fontSize="15">
              MOFU · Leads
            </text>
            <text
              x="160"
              y="180"
              textAnchor="middle"
              fill="var(--bq-ink-secondary)"
              fontWeight="700"
              fontSize="13"
              className="tabular-nums"
            >
              {Math.round(progress.mofu * 100)}%
            </text>

            {/* BOFU Tier */}
            <polygon
              points="102,220 218,220 188,322 132,322"
              fill="var(--bq-paper)"
              stroke="var(--bq-ink)"
              strokeWidth="1.6"
            />
            <g clipPath="url(#bqb-clip-bofu)">
              <rect
                x="102"
                y="220"
                width="116"
                height="102"
                fill="var(--bq-funnel-bofu)"
                className="bqb-liquid-group"
                style={{
                  transform: `scaleY(${progress.bofu})`,
                  transitionDuration: reducedMotion ? '0ms' : '560ms',
                }}
              />
            </g>
            <text x="160" y="264" textAnchor="middle" fill="var(--bq-ink)" fontWeight="700" fontSize="14">
              BOFU ($)
            </text>
            <text
              x="160"
              y="286"
              textAnchor="middle"
              fill="var(--bq-ink-secondary)"
              fontWeight="700"
              fontSize="13"
              className="tabular-nums"
            >
              {Math.round(progress.bofu * 100)}%
            </text>
          </svg>

          <p className="bqb-tray-help" style={{ margin: 0 }}>
            Regla de examen: nunca pongas canales (Instagram, WhatsApp) ni acciones (“hacer videos”) en la casilla de Estrategia.
          </p>
        </aside>

        {/* Right: 3 Tier Form Cards */}
        <div className="bqb-funnel-tiers">
          {FUNNEL_TIERS.map((tier) => {
            const data = funnelBoard[tier.key];
            const pct = Math.round(tierProgress(data) * 100);
            const trapWord = hasMediaTrap(data.strategies);
            const recommendedCards = STRATEGY_CARDS.filter((c) =>
              c.funnelStages.includes(tier.key)
            );

            return (
              <article key={tier.key} className="bqb-tier-card">
                <header className={`bqb-tier-head ${tier.headClass}`}>
                  <div>
                    <h3 className="bqb-tier-title">{tier.title}</h3>
                    <span style={{ fontSize: 'var(--ts-xs)', color: 'var(--bq-ink-secondary)' }}>
                      {tier.subtitle}
                    </span>
                  </div>
                  <span className="bqb-meter-pill tabular-nums">
                    {pct === 100 && <Check size={14} aria-hidden="true" />}
                    {pct}%
                  </span>
                </header>

                <div className="bqb-tier-body">
                  <div className="bqb-field-group">
                    <label htmlFor={`funnel-${tier.key}-strategies`} className="bqb-field-label">
                      1. Estrategia
                    </label>
                    <input
                      id={`funnel-${tier.key}-strategies`}
                      type="text"
                      className="bqb-input"
                      value={data.strategies}
                      onChange={(e) => updateTierField(tier.key, 'strategies', e.target.value)}
                      placeholder={tier.placeholders.strategies}
                    />
                    <div className="bqb-quick-pills" aria-label={`Estrategias sugeridas para ${tier.code}`}>
                      {recommendedCards.map((card) => (
                        <button
                          key={card.id}
                          type="button"
                          className="bqb-quick-pill"
                          onClick={() => appendStrategyPill(tier.key, card.name)}
                        >
                          + {card.name}
                        </button>
                      ))}
                    </div>
                    {trapWord && (
                      <p className="bqb-field-warn" role="alert">
                        <AlertTriangle
                          size={13}
                          aria-hidden="true"
                          style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }}
                        />
                        “{trapWord}” es un MEDIO, no una estrategia. Muévelo a la casilla 2.
                      </p>
                    )}
                  </div>

                  <div className="bqb-field-group">
                    <label htmlFor={`funnel-${tier.key}-media`} className="bqb-field-label">
                      2. Medios concretos
                    </label>
                    <input
                      id={`funnel-${tier.key}-media`}
                      type="text"
                      className="bqb-input"
                      value={data.media}
                      onChange={(e) => updateTierField(tier.key, 'media', e.target.value)}
                      placeholder={tier.placeholders.media}
                    />
                  </div>

                  <div className="bqb-field-group bqb-field-group--full">
                    <label htmlFor={`funnel-${tier.key}-actions`} className="bqb-field-label">
                      3. Acciones concretas
                    </label>
                    <textarea
                      id={`funnel-${tier.key}-actions`}
                      className="bqb-textarea"
                      style={{ minHeight: 64 }}
                      value={data.actions}
                      onChange={(e) => updateTierField(tier.key, 'actions', e.target.value)}
                      placeholder={tier.placeholders.actions}
                    />
                  </div>

                  <div className="bqb-field-group bqb-field-group--full">
                    <label htmlFor={`funnel-${tier.key}-kpi`} className="bqb-field-label">
                      4. KPI medible
                    </label>
                    <input
                      id={`funnel-${tier.key}-kpi`}
                      type="text"
                      className="bqb-input"
                      value={data.kpi}
                      onChange={(e) => updateTierField(tier.key, 'kpi', e.target.value)}
                      placeholder={tier.placeholders.kpi}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <footer className="bqb-footer-bar">
        <button type="button" className="bqb-btn" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          Volver al Customer Journey
        </button>
        <button
          type="button"
          className="bqb-btn bqb-btn--red"
          onClick={() => onComplete && onComplete({ funnelBoard })}
        >
          Entregar a revisión con Pluma Roja
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </footer>
    </section>
  );
}
