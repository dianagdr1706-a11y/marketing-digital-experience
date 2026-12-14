import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  GraduationCap,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { DEMO_GROUP_PROGRESS } from '../data/index.js';
import './boards.css';

const HYPOTHETICAL_RUBRIC_AVERAGES = [
  {
    id: 'crit-interview',
    criterion: '1. Entrevista (preguntas abiertas, neutrales y repreguntas)',
    maxScore: 20,
    avgScore: 17.2,
    teacherRule: 'Premia repreguntas "¿por qué?" y penaliza preguntas inductivas o cerradas.',
  },
  {
    id: 'crit-buyer',
    criterion: '2. Buyer Persona (10 casillas) + Insight en primera persona',
    maxScore: 20,
    avgScore: 17.5,
    teacherRule: 'Fórmula de clase: "Quiero [deseo concreto], pero [barrera o miedo real]."',
  },
  {
    id: 'crit-journey',
    criterion: '3. Customer Journey 5×6 (Descubres marcas, Confianza/Leads y $)',
    maxScore: 20,
    avgScore: 16.4,
    teacherRule: 'Reconocimiento NO es RN; Consideración = confianza y Leads; Decisión en adelante = $.',
  },
  {
    id: 'crit-strategies',
    criterion: '4. Estrategias digitales de la maestra (Branding -> Referidos)',
    maxScore: 25,
    avgScore: 20.1,
    teacherRule: 'Escalera completa: Branding, Prospecting, SEM, Leads, Performance, Retargeting, Remarketing, Brandformance y Referidos.',
  },
  {
    id: 'crit-funnel',
    criterion: '5. Embudo TOFU / MOFU / BOFU (Estrategia · Medios · Acciones · KPI)',
    maxScore: 15,
    avgScore: 12.8,
    teacherRule: 'Separación estricta: no mezclar canales (Instagram/WhatsApp) ni acciones en la fila de Estrategia.',
  },
];

export function TeacherDashboard({ onBack }) {
  const [modeFilter, setModeFilter] = useState('Todos');

  const modes = ['Todos', 'Examen', 'Práctica', 'Duelo'];

  const filteredStudents = useMemo(() => {
    const list = DEMO_GROUP_PROGRESS.students || [];
    if (modeFilter === 'Todos') return list;
    return list.filter((s) => s.mode === modeFilter);
  }, [modeFilter]);

  const { summaryMetrics } = DEMO_GROUP_PROGRESS;

  return (
    <section className="bqb-wrap" aria-label="Modo Profesora: Tablero de grupo">
      <header className="bqb-header">
        <div className="bqb-header-copy">
          <span className="bqb-eyebrow">
            <GraduationCap size={15} aria-hidden="true" />
            Modo Profesora · {DEMO_GROUP_PROGRESS.course}
          </span>
          <h2 className="bqb-title">{DEMO_GROUP_PROGRESS.label}</h2>
          <p className="bqb-subtitle">
            Vista consolidada del avance por equipo, calificaciones con sello de Pluma Roja y desempeño por criterio de rúbrica.
          </p>
        </div>
        <div className="bqb-header-meta">
          <button type="button" className="bqb-btn" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            Volver a Buyer Quest
          </button>
        </div>
      </header>

      {/* Explicit Hypothetical Data Disclosure Banner */}
      <aside className="bqb-hypo-banner" role="note" aria-label="Aviso de datos hipotéticos de demostración">
        <span className="bqb-hypo-tag">
          <AlertCircle size={13} aria-hidden="true" />
          Datos hipotéticos de demostración
        </span>
        <p style={{ margin: 0, fontSize: 'var(--ts-sm)', fontWeight: 600 }}>
          {DEMO_GROUP_PROGRESS.disclaimer}
        </p>
        <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: 'var(--ts-xs)', color: 'var(--bq-ink-secondary)' }}>
          {DEMO_GROUP_PROGRESS.assumptions.map((assumption, idx) => (
            <li key={idx}>{assumption}</li>
          ))}
        </ul>
      </aside>

      {/* SportsTech +18 notice since Gabriela & Axel are in the demo group */}
      <div className="bqb-rg-banner" role="note">
        <ShieldAlert size={18} aria-hidden="true" />
        <div>
          <strong>Nota de cumplimiento (casos SportsTech):</strong> Los ejercicios con Gabriela y Axel incluyen siempre aviso +18, juego responsable y límite de gasto configurable.
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="bqb-kpi-grid">
        <div className="bqb-kpi-card">
          <span className="bqb-kpi-label">Equipos activos</span>
          <span className="bqb-kpi-val tabular-nums">{summaryMetrics.activeTeams}</span>
          <span className="bqb-kpi-unit">Equipos · hipotético</span>
        </div>
        <div className="bqb-kpi-card">
          <span className="bqb-kpi-label">Promedio grupal</span>
          <span className="bqb-kpi-val tabular-nums">{summaryMetrics.averageScore} / 100</span>
          <span className="bqb-kpi-unit">Puntos de rúbrica · hipotético</span>
        </div>
        <div className="bqb-kpi-card">
          <span className="bqb-kpi-label">Tasa de finalización</span>
          <span className="bqb-kpi-val tabular-nums">{summaryMetrics.completionRatePct}%</span>
          <span className="bqb-kpi-unit">Llegaron a Pluma Roja · hipotético</span>
        </div>
        <div className="bqb-kpi-card">
          <span className="bqb-kpi-label">Marca más repetida</span>
          <span style={{ fontSize: 'var(--ts-sm)', fontWeight: 700, lineHeight: 1.35 }}>
            {summaryMetrics.mostCommonError}
          </span>
          <span className="bqb-kpi-unit">Patrón detectado · hipotético</span>
        </div>
      </div>

      {/* Group Table */}
      <div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 'var(--sp-3)',
            marginBottom: 'var(--sp-3)',
          }}
        >
          <h3 className="bqb-section-title" style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Users size={19} aria-hidden="true" />
            Progreso y calificaciones por equipo (datos hipotéticos)
          </h3>
          <div className="bqb-filter-bar" role="group" aria-label="Filtrar por modo de juego">
            {modes.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModeFilter(m)}
                className={`bqb-filter-chip ${modeFilter === m ? 'bqb-filter-chip--active' : ''}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="bqb-table-wrap">
          <table className="bqb-table">
            <thead>
              <tr>
                <th>Equipo</th>
                <th>Caso</th>
                <th>Modo</th>
                <th>Nivel</th>
                <th>Secretos</th>
                <th>Puntaje (hipotético)</th>
                <th>Nota principal de Pluma Roja</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((st) => (
                <tr key={st.id}>
                  <td>
                    <strong>{st.teamName}</strong>
                  </td>
                  <td>{st.characterName}</td>
                  <td>{st.mode}</td>
                  <td>{st.levelReached}</td>
                  <td className="tabular-nums">{st.secretsFound}</td>
                  <td>
                    <strong className="tabular-nums">{st.score}/100</strong>
                    <div style={{ fontSize: 'var(--ts-xs)', color: 'var(--bq-ink-secondary)' }}>
                      {st.stamp}
                    </div>
                  </td>
                  <td style={{ fontSize: 'var(--ts-xs)', color: 'var(--bq-ink-secondary)' }}>
                    {st.topFlag}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Rubric Breakdown */}
      <div>
        <h3 className="bqb-section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <BarChart3 size={19} aria-hidden="true" />
          Desglose por criterio de rúbrica (promedio grupal hipotético)
        </h3>
        <div className="bqb-rubric-list">
          {HYPOTHETICAL_RUBRIC_AVERAGES.map((crit) => {
            const ratio = crit.avgScore / crit.maxScore;
            const status = ratio >= 0.85 ? 'excelente' : ratio >= 0.72 ? 'bien' : 'mejorar';
            return (
              <div key={crit.id} className="bqb-rubric-row">
                <div className="bqb-rubric-top">
                  <span className="bqb-rubric-name">{crit.criterion}</span>
                  <span className="bqb-rubric-score tabular-nums">
                    {crit.avgScore.toFixed(1)} / {crit.maxScore} pts (hipotético)
                  </span>
                </div>
                <div className="bqb-bar-track" aria-hidden="true">
                  <div
                    className={`bqb-bar-fill bqb-bar-fill--${status}`}
                    style={{ transform: `scaleX(${ratio})` }}
                  />
                </div>
                <p className="bqb-cell-hint" style={{ margin: 0 }}>
                  {crit.teacherRule}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <footer className="bqb-footer-bar">
        <button type="button" className="bqb-btn" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          Regresar al inicio de Buyer Quest
        </button>
        <span className="bqb-hand-note bqb-hand-note--ink">
          Cifras ilustrativas · Rúbrica oficial de 100 puntos
        </span>
      </footer>
    </section>
  );
}
