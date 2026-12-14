import { useState } from 'react';
import { BarChart3, Flame, ShieldCheck, TrendingUp } from 'lucide-react';
import { MATCH_STATS } from '../data/index.js';
import './conversion.css';

function getHeatClass(score) {
  if (score >= 90) return 'stc-heat-cell stc-heat-cell--peak';
  if (score >= 65) return 'stc-heat-cell stc-heat-cell--high';
  if (score >= 35) return 'stc-heat-cell stc-heat-cell--mid';
  return 'stc-heat-cell stc-heat-cell--low';
}

export function MatchStatsSection({ stats = MATCH_STATS }) {
  const safeStats = stats || MATCH_STATS;
  const possession = safeStats.possession || MATCH_STATS.possession;
  const heatmap =
    Array.isArray(safeStats.channelHeatmap) && safeStats.channelHeatmap.length > 0
      ? safeStats.channelHeatmap
      : MATCH_STATS.channelHeatmap;
  const conversions =
    Array.isArray(safeStats.stageConversions) && safeStats.stageConversions.length > 0
      ? safeStats.stageConversions
      : MATCH_STATS.stageConversions;

  const [selectedChannelIdx, setSelectedChannelIdx] = useState(0);
  const activeChannel = heatmap[selectedChannelIdx] || heatmap[0];

  return (
    <section
      id="estadisticas-partido"
      className="stc-section stc-section--deep"
      aria-labelledby="stc-stats-title"
    >
      <div className="stc-container">
        <header className="stc-header">
          <div>
            <div className="stc-header__kicker-row">
              <span className="stc-code-chip">
                <BarChart3 size={13} aria-hidden="true" />
                ESTADÍSTICAS FINALES
              </span>
              <span className="stc-kicker">MINUTO 89&apos; · RESUMEN DEL PARTIDO</span>
              <span className="stc-hypo-badge">Todas las cifras son hipotéticas</span>
            </div>
            <h2 id="stc-stats-title" className="stc-title">
              Estadísticas finales del partido
            </h2>
            <p className="stc-subtitle">{safeStats.disclaimer}</p>
          </div>
          <span className="stc-hypo-badge">Datos proyectados · Caso Gabriela</span>
        </header>

        {/* Opposed Possession Bar: Branding vs Performance */}
        <article className="stc-possession-card" aria-label="Posesión estratégica Branding vs Performance">
          <div className="stc-ad-card__meta-top" style={{ marginBottom: 'var(--sp-3)' }}>
            <span className="stc-kicker">{possession.title}</span>
            <span className="stc-hypo-badge">Hipotético</span>
          </div>

          <div className="stc-possession-head">
            <div>
              <div className="stc-possession-pct stc-possession-pct--gold">
                {possession.brandingPct}%
              </div>
              <div className="stc-ad-card__label">Branding y Confianza</div>
            </div>
            <div className="stc-mono" style={{ fontSize: 'var(--ts-xs)', color: 'var(--st-text-muted)' }}>
              VS
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="stc-possession-pct stc-possession-pct--electric">
                {possession.performancePct}%
              </div>
              <div className="stc-ad-card__label">Performance y Cierre ($)</div>
            </div>
          </div>

          <div
            className="stc-possession-bar"
            role="img"
            aria-label={`Posesión hipotética: ${possession.brandingPct}% Branding contra ${possession.performancePct}% Performance`}
          >
            <div
              className="stc-possession-bar__branding"
              style={{ width: `${possession.brandingPct}%` }}
            />
            <div
              className="stc-possession-bar__performance"
              style={{ width: `${possession.performancePct}%` }}
            />
          </div>

          <div className="stc-possession-labels">
            <div>{possession.brandingLabel}</div>
            <div style={{ textAlign: 'right' }}>{possession.performanceLabel}</div>
          </div>
          <p className="stc-ad-card__kpi-note" style={{ marginTop: 'var(--sp-3)' }}>
            Nota (hipotético): {possession.note}
          </p>
        </article>

        {/* Heatmap + Conversion Rates */}
        <div className="stc-stats-grid">
          <article className="stc-heatmap-card" aria-label="Mapa de calor de canales por etapa">
            <h3 className="stc-card-title">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Flame size={18} color="var(--st-team-gold-bright)" aria-hidden="true" />
                Mapa de calor: canales por etapa
              </span>
              <span className="stc-hypo-badge">Índice 0-100 · Hipotético</span>
            </h3>

            <div style={{ overflowX: 'auto' }}>
              <table className="stc-heatmap-table">
                <thead>
                  <tr>
                    <th scope="col">Canal</th>
                    <th scope="col">TOF</th>
                    <th scope="col">MOF</th>
                    <th scope="col">BOF ($)</th>
                    <th scope="col">RET ($)</th>
                  </tr>
                </thead>
                <tbody>
                  {heatmap.map((row, idx) => (
                    <tr
                      key={row.channel}
                      onClick={() => setSelectedChannelIdx(idx)}
                      onMouseEnter={() => setSelectedChannelIdx(idx)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td className="stc-heatmap-channel">{row.channel}</td>
                      <td className={getHeatClass(row.tofu)}>{row.tofu}</td>
                      <td className={getHeatClass(row.mofu)}>{row.mofu}</td>
                      <td className={getHeatClass(row.bofu)}>{row.bofu}</td>
                      <td className={getHeatClass(row.ret)}>{row.ret}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {activeChannel && (
              <div className="stc-heatmap-detail" aria-live="polite">
                <strong style={{ color: 'var(--st-text)' }}>{activeChannel.channel}:</strong>{' '}
                {activeChannel.primaryRole}. <span>({activeChannel.note})</span>
              </div>
            )}
          </article>

          <article className="stc-conv-card" aria-label="Tasa de conversión por etapa">
            <h3 className="stc-card-title">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={18} color="var(--st-electric)" aria-hidden="true" />
                Conversión por etapa
              </span>
              <span className="stc-hypo-badge">Hipotético</span>
            </h3>

            <div className="stc-conv-list">
              {conversions.map((item) => {
                const scale = Math.max(0.04, Math.min(1, item.ratePct / 100));
                return (
                  <div key={item.step}>
                    <div className="stc-conv-item__head">
                      <span className="stc-conv-item__step">{item.step}</span>
                      <span className="stc-conv-item__rate">{item.ratePct.toFixed(1)}%</span>
                    </div>
                    <div className="stc-conv-track" aria-hidden="true">
                      <div
                        className="stc-conv-fill"
                        style={{ transform: `scaleX(${scale})` }}
                      />
                    </div>
                    <p className="stc-conv-item__detail">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </article>
        </div>

        <div className="stc-rg-strip" style={{ marginTop: 'var(--sp-8)' }}>
          <span className="stc-rg-strip__badge">
            <ShieldCheck size={15} aria-hidden="true" />
            +18 · Juego Responsable · Transparencia académica
          </span>
          <span>
            Todas las métricas de posesión, mapa de calor y conversión son proyecciones hipotéticas
            diseñadas para sustentar el método de la clase.
          </span>
        </div>
      </div>
    </section>
  );
}
