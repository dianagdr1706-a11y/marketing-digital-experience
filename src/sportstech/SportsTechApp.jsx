import './styles/sportstech.css';

export default function SportsTechApp({ onNavigate }) {
  return (
    <main className="st-shell">
      <header className="st-topbar">
        <button type="button" onClick={() => onNavigate('/')}>
          Volver al portal
        </button>
        <span>SportsTech Campaign Experience · Transmisión en vivo</span>
      </header>
      <section className="st-stage">
        <h1>SportsTech Campaign Experience</h1>
        <p>Base inicial lista para integración de módulos.</p>
      </section>
    </main>
  );
}
