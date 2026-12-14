import { ArrowUpRight, BookOpen, Radio } from 'lucide-react';
import './portal.css';

export default function PortalPage({ onNavigate }) {
  return (
    <main className="portal-shell">
      <header className="portal-header">
        <span className="portal-kicker">Marketing Digital · Sistema en dos piezas</span>
        <h1 className="portal-title">Aprende el método. Vive la campaña.</h1>
      </header>

      <section className="portal-split" aria-label="Proyectos del sistema">
        <article className="portal-panel portal-panel--bq">
          <div className="portal-panel-meta">
            <BookOpen size={18} aria-hidden="true" />
            <span>Proyecto 1 · Libreta de estrategia</span>
          </div>
          <h2>Buyer Quest</h2>
          <p>
            Entrevista a personajes reales del curso, construye el Buyer Persona, el Customer Journey
            y el embudo TOFU/MOFU/BOFU, y recibe corrección con pluma roja.
          </p>
          <button
            type="button"
            className="portal-cta portal-cta--bq"
            onClick={() => onNavigate('/buyer-quest')}
          >
            <span>Abrir Buyer Quest</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </article>

        <article className="portal-panel portal-panel--st">
          <div className="portal-panel-meta">
            <Radio size={18} aria-hidden="true" />
            <span>Proyecto 2 · Transmisión en vivo</span>
          </div>
          <h2>SportsTech Campaign Experience</h2>
          <p>
            El caso real de Gabriela convertido en una transmisión de 90 minutos: scorebug de KPIs,
            alineación de 11 estrategias, VAR del Journey, galería de anuncios y simulador.
          </p>
          <button
            type="button"
            className="portal-cta portal-cta--st"
            onClick={() => onNavigate('/sportstech')}
          >
            <span>Entrar al estadio</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </article>
      </section>
    </main>
  );
}
