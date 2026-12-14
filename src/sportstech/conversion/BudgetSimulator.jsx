import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ClipboardList,
  DollarSign,
  Info,
  RotateCcw,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { useMotion } from '../../lib/motion.jsx';
import { computeBudgetSimulation, SIMULATOR_DEFAULTS } from '../data/index.js';
import './conversion.css';

const TACTICAL_PRESETS = [
  { id: 'balanced', label: 'Equilibrado 45/30/25', p: 45, s: 30, r: 25 },
  { id: 'tofu-heavy', label: 'Atraer en frío 60/25/15', p: 60, s: 25, r: 15 },
  { id: 'bofu-close', label: 'Cierre agresivo 25/30/45', p: 25, s: 30, r: 45 },
];

function normalizeSplit(changedKey, rawValue, current) {
  const clamped = Math.max(5, Math.min(90, Math.round(rawValue)));
  const remaining = 100 - clamped;
  const otherKeys = ['p', 's', 'r'].filter((k) => k !== changedKey);
  const sumOthers = current[otherKeys[0]] + current[otherKeys[1]];

  let firstOther;
  if (sumOthers <= 0) {
    firstOther = Math.round(remaining / 2);
  } else {
    firstOther = Math.max(5, Math.min(remaining - 5, Math.round((current[otherKeys[0]] / sumOthers) * remaining)));
  }
  const secondOther = remaining - firstOther;

  return {
    ...current,
    [changedKey]: clamped,
    [otherKeys[0]]: firstOther,
    [otherKeys[1]]: secondOther,
  };
}

function formatMxn(value) {
  return `$${Math.round(value).toLocaleString('es-MX')} MXN`;
}

function FunnelSvg({ simulation, isPaused }) {
  const budgetRatio =
    (simulation.inputs.totalBudget - SIMULATOR_DEFAULTS.minBudget) /
    (SIMULATOR_DEFAULTS.maxBudget - SIMULATOR_DEFAULTS.minBudget);
  const particleCount = Math.max(6, Math.min(18, Math.round(6 + budgetRatio * 12)));

  const particles = useMemo(() => {
    const list = [];
    for (let i = 0; i < particleCount; i += 1) {
      const ratio = particleCount > 1 ? i / (particleCount - 1) : 0.5;
      const startX = 110 + ratio * 240;
      const drift = (230 - startX) * 0.62;
      const dur = 2.6 + (i % 5) * 0.35;
      const delay = -(i * 0.42);
      const color =
        i % 3 === 0 ? '#d4a437' : i % 3 === 1 ? '#39e58c' : '#f4f6fa';
      list.push({ id: i, startX, drift, dur, delay, color });
    }
    return list;
  }, [particleCount]);

  const topHalf = 140 + Math.round((simulation.inputs.pctProspecting / 100) * 55);
  const midHalf = 92 + Math.round((simulation.inputs.pctSem / 100) * 44);
  const botHalf = 54 + Math.round((simulation.inputs.pctRetargeting / 100) * 34);
  const cx = 230;

  return (
    <svg
      viewBox="0 0 460 310"
      className="stc-funnel-svg"
      role="img"
      aria-label="Embudo SVG proporcional al presupuesto con balones cayendo por etapa"
    >
      {/* Background stadium yard lines */}
      <rect x="0" y="0" width="460" height="310" fill="#050911" />
      <line x1="20" y1="88" x2="440" y2="88" stroke="rgba(244,246,250,0.08)" strokeDasharray="4 4" />
      <line x1="20" y1="168" x2="440" y2="168" stroke="rgba(244,246,250,0.08)" strokeDasharray="4 4" />
      <line x1="20" y1="242" x2="440" y2="242" stroke="rgba(244,246,250,0.08)" strokeDasharray="4 4" />

      {/* TOFU Trapezoid */}
      <polygon
        points={`${cx - topHalf},18 ${cx + topHalf},18 ${cx + midHalf},88 ${cx - midHalf},88`}
        fill="rgba(212, 164, 55, 0.22)"
        stroke="#d4a437"
        strokeWidth="1.5"
      />
      {/* MOFU Trapezoid */}
      <polygon
        points={`${cx - midHalf},94 ${cx + midHalf},94 ${cx + botHalf},168 ${cx - botHalf},168`}
        fill="rgba(27, 79, 150, 0.35)"
        stroke="#1b4f96"
        strokeWidth="1.5"
      />
      {/* BOFU Trapezoid */}
      <polygon
        points={`${cx - botHalf},174 ${cx + botHalf},174 ${cx + 38},242 ${cx - 38},242`}
        fill="rgba(57, 229, 140, 0.2)"
        stroke="#39e58c"
        strokeWidth="1.5"
      />
      {/* Retention Outlet */}
      <rect
        x={cx - 42}
        y="248"
        width="84"
        height="44"
        fill="rgba(212, 164, 55, 0.16)"
        stroke="#f2c95c"
        strokeWidth="1.5"
      />

      {/* Falling footballs / particles (transform & opacity only) */}
      {particles.map((p) => (
        <g
          key={p.id}
          className={`stc-ball-particle ${isPaused ? 'stc-ball-particle--paused' : ''}`}
          style={{
            '--drift': `${p.drift.toFixed(1)}px`,
            '--dur': `${p.dur.toFixed(2)}s`,
            '--delay': `${p.delay.toFixed(2)}s`,
          }}
        >
          <circle cx={p.startX} cy="16" r="5" fill={p.color} stroke="#080e1a" strokeWidth="1" />
          <circle cx={p.startX} cy="16" r="1.6" fill="#080e1a" />
        </g>
      ))}

      {/* Stage Labels */}
      <text
        x={cx}
        y="48"
        textAnchor="middle"
        fill="#f2c95c"
        fontSize="11"
        fontWeight="700"
        fontFamily="JetBrains Mono Variable, monospace"
      >
        TOFU · {simulation.inputs.pctProspecting}% · {simulation.alcance.toLocaleString('es-MX')} alcance
      </text>
      <text
        x={cx}
        y="66"
        textAnchor="middle"
        fill="#a6b4ca"
        fontSize="9.5"
        fontFamily="Space Grotesk Variable, sans-serif"
      >
        Prospecting + Branding (hipotético)
      </text>

      <text
        x={cx}
        y="128"
        textAnchor="middle"
        fill="#f4f6fa"
        fontSize="11"
        fontWeight="700"
        fontFamily="JetBrains Mono Variable, monospace"
      >
        MOFU · {simulation.inputs.pctSem}% · {simulation.leads.toLocaleString('es-MX')} leads
      </text>
      <text
        x={cx}
        y="146"
        textAnchor="middle"
        fill="#a6b4ca"
        fontSize="9.5"
        fontFamily="Space Grotesk Variable, sans-serif"
      >
        SEM + Landing Guía Pumas (hipotético)
      </text>

      <text
        x={cx}
        y="206"
        textAnchor="middle"
        fill="#39e58c"
        fontSize="11"
        fontWeight="700"
        fontFamily="JetBrains Mono Variable, monospace"
      >
        BOFU ($) · {simulation.inputs.pctRetargeting}% · {simulation.conversiones.toLocaleString('es-MX')} altas
      </text>
      <text
        x={cx}
        y="223"
        textAnchor="middle"
        fill="#a6b4ca"
        fontSize="9.5"
        fontFamily="Space Grotesk Variable, sans-serif"
      >
        Performance + Retargeting (hipotético)
      </text>

      <text
        x={cx}
        y="269"
        textAnchor="middle"
        fill="#f2c95c"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="JetBrains Mono Variable, monospace"
      >
        {simulation.renovaciones.toLocaleString('es-MX')} RENOV.
      </text>
      <text
        x={cx}
        y="284"
        textAnchor="middle"
        fill="#a6b4ca"
        fontSize="8.5"
        fontFamily="JetBrains Mono Variable, monospace"
      >
        ROAS {simulation.roas}x (HIP.)
      </text>
    </svg>
  );
}

export function BudgetSimulator({ onSimChange }) {
  const { paused, reducedMotion } = useMotion();
  const [totalBudget, setTotalBudget] = useState(SIMULATOR_DEFAULTS.totalBudget);
  const [split, setSplit] = useState({
    p: SIMULATOR_DEFAULTS.pctProspecting,
    s: SIMULATOR_DEFAULTS.pctSem,
    r: SIMULATOR_DEFAULTS.pctRetargeting,
  });
  const [showAssumptions, setShowAssumptions] = useState(true);

  const simulation = useMemo(
    () =>
      computeBudgetSimulation({
        totalBudget,
        pctProspecting: split.p,
        pctSem: split.s,
        pctRetargeting: split.r,
      }),
    [totalBudget, split.p, split.s, split.r]
  );

  useEffect(() => {
    if (typeof onSimChange === 'function') {
      onSimChange(simulation);
    }
  }, [simulation, onSimChange]);

  const handleSplitChange = (key, value) => {
    setSplit((prev) => normalizeSplit(key, Number(value), prev));
  };

  const handleReset = () => {
    setTotalBudget(SIMULATOR_DEFAULTS.totalBudget);
    setSplit({
      p: SIMULATOR_DEFAULTS.pctProspecting,
      s: SIMULATOR_DEFAULTS.pctSem,
      r: SIMULATOR_DEFAULTS.pctRetargeting,
    });
  };

  const isPaused = paused || reducedMotion;

  return (
    <section
      id="simulador-presupuesto"
      className="stc-section stc-section--pitch"
      aria-labelledby="stc-sim-title"
    >
      <div className="stc-container">
        <header className="stc-header">
          <div>
            <div className="stc-header__kicker-row">
              <span className="stc-code-chip stc-code-chip--electric">
                <Sliders size={13} aria-hidden="true" />
                MESA DEL TÉCNICO
              </span>
              <span className="stc-kicker">MINUTO 78&apos; · SIMULADOR DE PRESUPUESTO EN VIVO</span>
              <span className="stc-hypo-badge">100% Hipotético</span>
            </div>
            <h2 id="stc-sim-title" className="stc-title">
              Reparte el presupuesto y recalcula el partido
            </h2>
            <p className="stc-subtitle">
              Ajusta el presupuesto total y el reparto normalizado al 100% entre Prospecting
              (TOFU), SEM (MOFU) y Retargeting (BOFU $). Cada cifra se recalcula al instante con
              supuestos transparentes y auditables.
            </p>
          </div>
          <button type="button" className="stc-btn stc-btn--outline" onClick={handleReset}>
            <RotateCcw size={15} aria-hidden="true" />
            Restablecer 45/30/25
          </button>
        </header>

        <div className="stc-sim-layout">
          {/* Left: Sliders & Tactical Presets */}
          <div className="stc-sim-controls">
            <div>
              <div className="stc-ad-card__label" style={{ marginBottom: 'var(--sp-2)' }}>
                Formaciones tácticas rápidas
              </div>
              <div className="stc-presets">
                {TACTICAL_PRESETS.map((preset) => {
                  const isActive =
                    split.p === preset.p && split.s === preset.s && split.r === preset.r;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`stc-filter-btn ${isActive ? 'stc-filter-btn--active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setSplit({ p: preset.p, s: preset.s, r: preset.r })}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="stc-slider-block" style={{ borderColor: 'var(--st-line-strong)' }}>
              <div className="stc-slider-head">
                <label htmlFor="stc-budget-total" className="stc-slider-name">
                  <DollarSign size={15} style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
                  Presupuesto total de campaña
                </label>
                <span className="stc-slider-val">{formatMxn(totalBudget)}</span>
              </div>
              <input
                id="stc-budget-total"
                type="range"
                className="stc-range"
                min={SIMULATOR_DEFAULTS.minBudget}
                max={SIMULATOR_DEFAULTS.maxBudget}
                step={SIMULATOR_DEFAULTS.stepBudget}
                value={totalBudget}
                onChange={(e) => setTotalBudget(Number(e.target.value))}
              />
              <div className="stc-ad-card__row">
                <span className="stc-ad-card__kpi-note">{formatMxn(SIMULATOR_DEFAULTS.minBudget)}</span>
                <span className="stc-hypo-badge">Suma reparto: {split.p + split.s + split.r}%</span>
                <span className="stc-ad-card__kpi-note">{formatMxn(SIMULATOR_DEFAULTS.maxBudget)}</span>
              </div>
            </div>

            <div className="stc-slider-block">
              <div className="stc-slider-head">
                <label htmlFor="stc-slider-p" className="stc-slider-name">
                  1T · Prospecting / Branding (TOFU)
                </label>
                <span className="stc-slider-val">
                  {split.p}% · {formatMxn(simulation.stageBreakdown[0].budget)}
                </span>
              </div>
              <input
                id="stc-slider-p"
                type="range"
                className="stc-range"
                min={5}
                max={90}
                step={1}
                value={split.p}
                onChange={(e) => handleSplitChange('p', e.target.value)}
              />
              <span className="stc-ad-card__kpi-note">
                Pauta en frío en Reels y Shorts para mujeres 40-50 CDMX fans de Pumas (hipotético).
              </span>
            </div>

            <div className="stc-slider-block">
              <div className="stc-slider-head">
                <label htmlFor="stc-slider-s" className="stc-slider-name">
                  MT · SEM + Landing Guía Pumas (MOFU)
                </label>
                <span className="stc-slider-val">
                  {split.s}% · {formatMxn(simulation.stageBreakdown[1].budget)}
                </span>
              </div>
              <input
                id="stc-slider-s"
                type="range"
                className="stc-range"
                min={5}
                max={90}
                step={1}
                value={split.s}
                onChange={(e) => handleSplitChange('s', e.target.value)}
              />
              <span className="stc-ad-card__kpi-note">
                Búsquedas activas de resultados y reputación dirigidas a la landing de leads
                (hipotético).
              </span>
            </div>

            <div className="stc-slider-block">
              <div className="stc-slider-head">
                <label htmlFor="stc-slider-r" className="stc-slider-name">
                  2T · Performance + Retargeting (BOFU $)
                </label>
                <span className="stc-slider-val">
                  {split.r}% · {formatMxn(simulation.stageBreakdown[2].budget)}
                </span>
              </div>
              <input
                id="stc-slider-r"
                type="range"
                className="stc-range"
                min={5}
                max={90}
                step={1}
                value={split.r}
                onChange={(e) => handleSplitChange('r', e.target.value)}
              />
              <span className="stc-ad-card__kpi-note">
                Cierre con prueba gratis 7 días + 500 SportsPoints y pago con su banco (hipotético).
              </span>
            </div>
          </div>

          {/* Right: SVG Funnel + Live KPI Scoreboard */}
          <div className="stc-sim-visual">
            <div className="stc-funnel-box">
              <div className="stc-ad-card__meta-top" style={{ marginBottom: 'var(--sp-3)' }}>
                <span className="stc-kicker">EMBUDO VIVO PROPORCIONAL AL PRESUPUESTO</span>
                <span className="stc-hypo-badge">
                  {isPaused ? 'Partículas en pausa' : 'Flujo activo'} · Hipotético
                </span>
              </div>
              <FunnelSvg simulation={simulation} isPaused={isPaused} />
            </div>

            <div className="stc-kpi-board" aria-label="KPIs recalculados en vivo (hipotéticos)">
              <div className="stc-kpi-tile">
                <div className="stc-kpi-tile__label">
                  <span>Alcance</span>
                  <span className="stc-hypo-badge">Hip.</span>
                </div>
                <div className="stc-kpi-tile__value">
                  {simulation.alcance.toLocaleString('es-MX')}
                </div>
                <div className="stc-kpi-tile__sub">personas únicas</div>
              </div>

              <div className="stc-kpi-tile">
                <div className="stc-kpi-tile__label">
                  <span>Leads</span>
                  <span className="stc-hypo-badge">Hip.</span>
                </div>
                <div className="stc-kpi-tile__value">
                  {simulation.leads.toLocaleString('es-MX')}
                </div>
                <div className="stc-kpi-tile__sub">registros Guía Pumas</div>
              </div>

              <div className="stc-kpi-tile stc-kpi-tile--electric">
                <div className="stc-kpi-tile__label">
                  <span>Conversiones ($)</span>
                  <span className="stc-hypo-badge">Hip.</span>
                </div>
                <div className="stc-kpi-tile__value" style={{ color: 'var(--st-electric)' }}>
                  {simulation.conversiones.toLocaleString('es-MX')}
                </div>
                <div className="stc-kpi-tile__sub">
                  {simulation.renovaciones.toLocaleString('es-MX')} renovaciones 30d
                </div>
              </div>

              <div className="stc-kpi-tile">
                <div className="stc-kpi-tile__label">
                  <span>CPL</span>
                  <span className="stc-hypo-badge">Hip.</span>
                </div>
                <div className="stc-kpi-tile__value">${simulation.cpl}</div>
                <div className="stc-kpi-tile__sub">MXN por lead</div>
              </div>

              <div className="stc-kpi-tile">
                <div className="stc-kpi-tile__label">
                  <span>CAC ($)</span>
                  <span className="stc-hypo-badge">Hip.</span>
                </div>
                <div className="stc-kpi-tile__value">${simulation.cac}</div>
                <div className="stc-kpi-tile__sub">MXN por alta activa</div>
              </div>

              <div className="stc-kpi-tile stc-kpi-tile--electric">
                <div className="stc-kpi-tile__label">
                  <span>ROAS</span>
                  <span className="stc-hypo-badge">Hip.</span>
                </div>
                <div className="stc-kpi-tile__value" style={{ color: 'var(--st-team-gold-bright)' }}>
                  {simulation.roas}x
                </div>
                <div className="stc-kpi-tile__sub">
                  Ingreso est. {formatMxn(simulation.estimatedRevenue)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Assumptions Panel (explicitly marked Hypothetical) */}
        <div className="stc-assumptions">
          <button
            type="button"
            className="stc-assumptions__toggle"
            aria-expanded={showAssumptions}
            onClick={() => setShowAssumptions((prev) => !prev)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <ClipboardList size={16} aria-hidden="true" />
              Supuestos transparentes del modelo (Todos marcados como Hipotético)
            </span>
            {showAssumptions ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
          </button>
          {showAssumptions && (
            <ul className="stc-assumptions__list">
              <li>
                <Info size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
                <strong>Nota general (Hipotético):</strong> {simulation.disclaimer}
              </li>
              {simulation.assumptions.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="stc-rg-strip" style={{ marginTop: 'var(--sp-6)' }}>
          <span className="stc-rg-strip__badge">
            <ShieldCheck size={15} aria-hidden="true" />
            +18 · Juego Responsable · LTV bajo límite de gasto
          </span>
          <span>
            El LTV trimestral hipotético ($820 MXN) asume suscripciones Premium/Familia y actividad
            moderada controlada por el límite de gasto de Gabriela.
          </span>
        </div>
      </div>
    </section>
  );
}
