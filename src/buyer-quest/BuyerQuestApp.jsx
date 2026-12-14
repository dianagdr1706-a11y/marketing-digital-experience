import './styles/buyer-quest.css';

export default function BuyerQuestApp({ onNavigate }) {
  return (
    <main className="bq-shell">
      <header className="bq-topbar">
        <button type="button" onClick={() => onNavigate('/')}>
          Volver al portal
        </button>
        <span>Buyer Quest · Libreta de estrategia</span>
      </header>
      <section className="bq-stage">
        <h1>Buyer Quest</h1>
        <p>Base inicial lista para integración de módulos.</p>
      </section>
    </main>
  );
}
