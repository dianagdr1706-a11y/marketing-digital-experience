import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  MonitorPlay,
  Pause,
  PenTool,
  Play,
  Radio,
  ShieldCheck,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { useMotion } from '../lib/motion.jsx';
import './portal.css';

const METHOD_PILLARS = [
  'Branding',
  'Prospecting',
  'SEM',
  'Leads',
  'Performance',
  'Retargeting',
  'Remarketing',
  'Brandformance',
];

const BQ_STAGE_CHIPS = [
  { label: '01 · Entrevista', tone: 'var(--bq-stage-reconocimiento)' },
  { label: '02 · Buyer (10)', tone: 'var(--bq-stage-consideracion)' },
  { label: '03 · Journey 5×6', tone: 'var(--bq-stage-decision)' },
  { label: '04 · Embudo', tone: 'var(--bq-stage-retencion)' },
  { label: 'Pluma Roja', tone: 'var(--bq-stage-fidelizacion)' },
];

export default function PortalPage({ onNavigate }) {
  const { reducedMotion, paused, togglePaused } = useMotion();

  return (
    <div className={`portal-shell${reducedMotion ? ' portal-shell--reduced' : ''}`}>
      <header className="portal-masthead">
        <div className="portal-masthead__top">
          <div className="portal-masthead__id">
            <span className="portal-kicker">
              Marketing Digital · Trabajo Extra · Sistema en dos piezas
            </span>
            <h1 className="portal-title">
              Entiende el método. <span>Ejecuta la campaña.</span>
            </h1>
          </div>

          <div className="portal-masthead__meta">
            <p className="portal-thesis">
              <strong>Buyer Quest</strong> enseña el método de la clase jugando;{' '}
              <strong>SportsTech Campaign Experience</strong> lo aplica en vivo al caso real de
              Gabriela y Pumas.
            </p>
            <button
              type="button"
              className="portal-motion-btn"
              aria-pressed={paused}
              onClick={togglePaused}
              title={paused ? 'Reanudar animaciones' : 'Pausar animaciones'}
            >
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              <span>{paused ? 'Reanudar movimiento' : 'Pausar movimiento'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="portal-split" aria-label="Selector de experiencias del sistema">
        {/* PROYECTO 1 · BUYER QUEST */}
        <article className="portal-panel portal-panel--bq">
          <div className="portal-panel__head">
            <div className="portal-panel-meta portal-panel-meta--bq">
              <BookOpen size={16} aria-hidden="true" />
              <span>Proyecto 01 · Libreta de estrategia premium</span>
            </div>
            <span className="portal-hand-note">
              <PenTool size={13} aria-hidden="true" />
              Corrección con pluma roja
            </span>
          </div>

          <div className="portal-panel__body">
            <p className="portal-edition-tag">Caso Gabriela (Modo Maestra) + 5 personajes</p>
            <h2 className="portal-bq-heading">Buyer Quest</h2>
            <p className="portal-panel-lead portal-panel-lead--bq">
              Entrevista a un cliente simulado con secretos y contradicciones, arma las 10 casillas
              del Buyer Persona, traza el Customer Journey 5×6 y el embudo TOFU/MOFU/BOFU, y recibe
              rúbrica con pluma roja.
            </p>

            <div className="portal-stage-strip" aria-label="Etapas de Buyer Quest">
              {BQ_STAGE_CHIPS.map((chip) => (
                <span
                  key={chip.label}
                  className="portal-stage-chip"
                  style={{ backgroundColor: chip.tone }}
                >
                  {chip.label}
                </span>
              ))}
            </div>

            <ul className="portal-feature-list portal-feature-list--bq">
              <li>
                <Sparkles size={15} aria-hidden="true" />
                <span>Motor de preguntas (HubSpot · Mailchimp · IMPACT) con cobertura en vivo</span>
              </li>
              <li>
                <ClipboardCheck size={15} aria-hidden="true" />
                <span>Modos Práctica, Examen con reloj, Duelo de 2 equipos y Modo Profesora</span>
              </li>
              <li>
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>Entregables en los formatos de la clase descargables en PDF</span>
              </li>
            </ul>
          </div>

          <div className="portal-panel__foot">
            <button
              type="button"
              className="portal-cta portal-cta--bq"
              onClick={() => onNavigate?.('/buyer-quest')}
            >
              <span>Abrir Buyer Quest</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
            <span className="portal-foot-note portal-foot-note--bq">
              5 niveles + Final Pluma Roja · 100% offline
            </span>
          </div>
        </article>

        {/* PROYECTO 2 · SPORTSTECH CAMPAIGN EXPERIENCE */}
        <article className="portal-panel portal-panel--st">
          <div className="portal-st-spotlight" aria-hidden="true" />

          <div className="portal-panel__head">
            <div className="portal-panel-meta portal-panel-meta--st">
              <Radio size={16} aria-hidden="true" />
              <span>Proyecto 02 · Estadio de noche en transmisión</span>
            </div>
            <span className="portal-st-live-badge">
              <span className="portal-st-live-dot" aria-hidden="true" />
              90&apos; EN VIVO
            </span>
          </div>

          <div className="portal-panel__body">
            {/* Mini Broadcast Scorebug Preview */}
            <div className="portal-mini-scorebug" aria-label="Vista previa de marcador SportsTech">
              <span className="portal-mini-code">TOF</span>
              <span className="portal-mini-code">MOF</span>
              <span className="portal-mini-code portal-mini-code--bof">BOF</span>
              <span className="portal-mini-clock tabular-nums">90:00</span>
              <span className="portal-mini-tag">HIPOTÉTICO</span>
            </div>

            <h2 className="portal-st-heading">
              SportsTech
              <span>Campaign Experience</span>
            </h2>
            <p className="portal-panel-lead portal-panel-lead--st">
              La campaña para Gabriela presentada como transmisión de partido: salida del túnel,
              embudo de 90 minutos, alineación de 11 estrategias, repetición VAR, 6 anuncios reales,
              landing funcional y mesa del técnico.
            </p>

            <ul className="portal-feature-list portal-feature-list--st">
              <li>
                <MonitorPlay size={15} aria-hidden="true" />
                <span>Modo Presentación para proyector con avance por teclado (flechas)</span>
              </li>
              <li>
                <Sliders size={15} aria-hidden="true" />
                <span>Simulador de presupuesto en vivo con supuestos hipotéticos visibles</span>
              </li>
              <li>
                <ShieldCheck size={15} aria-hidden="true" />
                <span>Aviso +18 y juego responsable con límite de gasto y exportación PDF</span>
              </li>
            </ul>
          </div>

          <div className="portal-panel__foot">
            <button
              type="button"
              className="portal-cta portal-cta--st"
              onClick={() => onNavigate?.('/sportstech')}
            >
              <span>Entrar al estadio</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
            <span className="portal-foot-note portal-foot-note--st">
              10 ideas extremas · Sin logos oficiales · +18
            </span>
          </div>
        </article>
      </main>

      <footer className="portal-footer" aria-label="Método compartido del sistema">
        <div className="portal-footer__pillars">
          <span className="portal-footer__label">Método de la clase</span>
          <div className="portal-pillar-list">
            {METHOD_PILLARS.map((pillar) => (
              <span key={pillar} className="portal-pillar-tag">
                {pillar}
              </span>
            ))}
          </div>
        </div>
        <span className="portal-footer__compliance">
          100% offline tras cargar · Sonido apagado al inicio · Cifras proyectadas hipotéticas
        </span>
      </footer>
    </div>
  );
}
