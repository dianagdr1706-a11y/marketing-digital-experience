import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  FileCheck2,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { soundEngine } from '../../lib/audio.js';
import { useMotion } from '../../lib/motion.jsx';
import { CAMPAIGN_META } from '../data/index.js';
import './conversion.css';

const WEEKLY_LIMIT_OPTIONS = [50, 100, 150, 200];

const SECURITY_SEALS = [
  {
    id: 'ssl',
    icon: Lock,
    title: 'SSL y datos cifrados',
    desc: 'Conexión cifrada de extremo a extremo. Cero venta de datos personales.',
  },
  {
    id: '2fa',
    icon: ShieldCheck,
    title: 'Verificación en 2 pasos',
    desc: 'Acceso protegido contra hackeos y alertas ante cualquier inicio de sesión.',
  },
  {
    id: 'bank',
    icon: CreditCard,
    title: 'Pago con tu banco o NFC',
    desc: 'Compatible con TDC, débito y app bancaria; sin cargos ocultos.',
  },
  {
    id: 'limit',
    icon: SlidersHorizontal,
    title: 'Límite y control parental',
    desc: 'Tope semanal configurable con pausa automática y acceso exclusivo +18.',
  },
];

export function LeadLandingSection({ meta = CAMPAIGN_META }) {
  const { reducedMotion } = useMotion();
  const safeMeta = meta || CAMPAIGN_META;
  const offer = safeMeta.leadOffer || CAMPAIGN_META.leadOffer;
  const rg = safeMeta.responsibleGaming || CAMPAIGN_META.responsibleGaming;

  const [name, setName] = useState('');
  const [channel, setChannel] = useState('email');
  const [contact, setContact] = useState('');
  const [weeklyLimit, setWeeklyLimit] = useState(100);
  const [confirmAdult, setConfirmAdult] = useState(false);
  const [error, setError] = useState('');
  const [submittedLead, setSubmittedLead] = useState(null);
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    if (!celebrating) return undefined;
    const timer = window.setTimeout(() => setCelebrating(false), 1000);
    return () => window.clearTimeout(timer);
  }, [celebrating]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError('Escribe tu nombre para personalizar la Guía Pumas (simulación local).');
      return;
    }

    if (channel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)) {
      setError('Ingresa un correo con formato válido (no se enviará a ningún servidor).');
      return;
    }

    if (channel === 'whatsapp' && trimmedContact.replace(/\D/g, '').length < 10) {
      setError('Ingresa un número de 10 dígitos para simular el envío por WhatsApp.');
      return;
    }

    if (!confirmAdult) {
      setError('Debes confirmar ser mayor de 18 años (+18 · Juego responsable) para continuar.');
      return;
    }

    setError('');
    setSubmittedLead({
      name: trimmedName,
      channel,
      contact: trimmedContact,
      weeklyLimit,
      timestamp: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
    });

    if (!reducedMotion) {
      setCelebrating(true);
    }
    soundEngine.playSecretUnlock();
  };

  const handleReset = () => {
    setSubmittedLead(null);
    setCelebrating(false);
    setError('');
  };

  return (
    <section
      id="landing-captacion"
      className="stc-section stc-section--deep"
      aria-labelledby="stc-landing-title"
    >
      <div className={`stc-container stc-landing-wrap ${celebrating ? 'stc-landing-wrap--shake' : ''}`}>
        <div
          className={`stc-spotlight-flash ${celebrating ? 'stc-spotlight-flash--active' : ''}`}
          aria-hidden="true"
        />

        <header className="stc-header">
          <div>
            <div className="stc-header__kicker-row">
              <span className="stc-code-chip stc-code-chip--blue">MOF · CAPTACIÓN DE LEAD</span>
              <span className="stc-kicker">MINUTO 68&apos; · LANDING FUNCIONAL DE SPORTSTECH</span>
              <span className="stc-hypo-badge">+18 · Juego responsable</span>
            </div>
            <h2 id="stc-landing-title" className="stc-title">
              Landing de captación: Guía Pumas de la jornada
            </h2>
            <p className="stc-subtitle">
              Diseñada para vencer las dos objeciones clave de Gabriela: miedo al hackeo y falta de
              tiempo. Regala valor real antes de pedir un pago e integra su límite de gasto desde el
              primer contacto.
            </p>
          </div>
          <span className="stc-hypo-badge">Simulación 100% offline · Cero envío de datos</span>
        </header>

        <div className="stc-landing-grid">
          {/* Left column: Offer + Security Seals */}
          <div className="stc-offer-panel">
            <span className="stc-code-chip">{offer.badge}</span>
            <h3 className="stc-offer-panel__headline">
              {offer.headline.split('Pumas')[0]}
              <span>Pumas</span>
              {offer.headline.split('Pumas')[1] || ''}
            </h3>
            <p className="stc-subtitle" style={{ marginTop: 0 }}>
              {offer.subheadline}
            </p>

            <ul className="stc-offer-list">
              <li>
                <FileCheck2 size={18} color="var(--st-electric)" style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>
                  <strong>Datos verificables de la jornada:</strong> rachas, localía y probabilidades
                  explicadas en 2 minutos para ahorrar tiempo.
                </span>
              </li>
              <li>
                <Sparkles size={18} color="var(--st-team-gold-bright)" style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>
                  <strong>Prueba gratis de 7 días + 500 SportsPoints (hipotético):</strong> acceso
                  al Modo Aprende con jugadas simuladas sin dinero real.
                </span>
              </li>
              <li>
                <ShieldCheck size={18} color="var(--st-electric)" style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>
                  <strong>Control 80/20 de tu presupuesto:</strong> defines tu límite semanal hoy y
                  recibes resumen de gasto claro cada mes.
                </span>
              </li>
            </ul>

            <div className="stc-seals-grid" aria-label="Sellos de seguridad y confianza">
              {SECURITY_SEALS.map((seal) => {
                const IconComponent = seal.icon;
                return (
                  <div key={seal.id} className="stc-seal">
                    <IconComponent size={18} className="stc-seal__icon" aria-hidden="true" />
                    <div>
                      <div className="stc-seal__title">{seal.title}</div>
                      <p className="stc-seal__desc">{seal.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="stc-rg-strip" style={{ marginTop: 'var(--sp-6)' }}>
              <span className="stc-rg-strip__badge">
                <ShieldAlert size={15} aria-hidden="true" />
                {rg.badge}
              </span>
              <span>{rg.notice}</span>
            </div>
          </div>

          {/* Right column: Interactive Lead Form */}
          <div className="stc-form-panel">
            <div className="stc-header__kicker-row" style={{ marginBottom: 'var(--sp-2)' }}>
              <span className="stc-code-chip stc-code-chip--electric">PRUEBA GRATIS 7 DÍAS</span>
              <span className="stc-hypo-badge">Oferta hipotética</span>
            </div>
            <h3 className="stc-form-panel__title">Recibe tu Guía Pumas y fija tu límite</h3>
            <p className="stc-mock-copy" style={{ fontSize: 'var(--ts-xs)' }}>
              {offer.trialNote}
            </p>

            <form className="stc-form" onSubmit={handleSubmit} noValidate>
              <div className="stc-field">
                <label htmlFor="stc-lead-name">Nombre</label>
                <input
                  id="stc-lead-name"
                  type="text"
                  className="stc-input"
                  placeholder="Ej. Gabriela Montes de Oca"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="off"
                />
              </div>

              <div className="stc-field">
                <label>¿Dónde prefieres recibir la Guía Pumas?</label>
                <div className="stc-filter-group">
                  <button
                    type="button"
                    className={`stc-filter-btn ${channel === 'email' ? 'stc-filter-btn--active' : ''}`}
                    aria-pressed={channel === 'email'}
                    onClick={() => {
                      setChannel('email');
                      setContact('');
                      setError('');
                    }}
                  >
                    Correo electrónico
                  </button>
                  <button
                    type="button"
                    className={`stc-filter-btn ${channel === 'whatsapp' ? 'stc-filter-btn--active' : ''}`}
                    aria-pressed={channel === 'whatsapp'}
                    onClick={() => {
                      setChannel('whatsapp');
                      setContact('');
                      setError('');
                    }}
                  >
                    WhatsApp Opt-in
                  </button>
                </div>
              </div>

              <div className="stc-field">
                <label htmlFor="stc-lead-contact">
                  {channel === 'email' ? 'Correo electrónico (simulación)' : 'WhatsApp 10 dígitos (simulación)'}
                </label>
                <input
                  id="stc-lead-contact"
                  type={channel === 'email' ? 'email' : 'tel'}
                  className="stc-input"
                  placeholder={channel === 'email' ? 'gabriela@ejemplo.mx' : '55 1234 5678'}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  autoComplete="off"
                />
              </div>

              <div className="stc-field">
                <label>Límite de gasto semanal responsable (MXN)</label>
                <div className="stc-limit-grid" role="group" aria-label="Selector de límite semanal">
                  {WEEKLY_LIMIT_OPTIONS.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={`stc-limit-btn ${weeklyLimit === amount ? 'stc-limit-btn--active' : ''}`}
                      aria-pressed={weeklyLimit === amount}
                      onClick={() => setWeeklyLimit(amount)}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>
                <span className="stc-ad-card__kpi-note">
                  Tope activo: <strong>${weeklyLimit} MXN/semana</strong> (equivale a $
                  {weeklyLimit * 4} MXN/mes). Al llegar al tope, SportsTech pausa nuevas jugadas
                  automáticamente.
                </span>
              </div>

              <label className="stc-checkbox-row">
                <input
                  type="checkbox"
                  checked={confirmAdult}
                  onChange={(e) => setConfirmAdult(e.target.checked)}
                />
                <span>
                  Confirmo ser mayor de 18 años (<strong>+18 · Juego responsable</strong>) y
                  comprendo que SportsTech incluye Modo Aprende sin dinero real y límite configurable.
                </span>
              </label>

              <div className="stc-privacy-note">
                <Lock size={15} color="var(--st-electric)" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>
                  <strong>Aviso de privacidad anti-hackeo:</strong> esta demostración funciona 100%
                  en tu navegador. Ningún dato personal se envía, guarda ni comparte con servidores
                  externos.
                </span>
              </div>

              {error && (
                <div className="stc-form-error" role="alert">
                  {error}
                </div>
              )}

              <button type="submit" className="stc-btn stc-btn--electric">
                <CheckCircle2 size={18} aria-hidden="true" />
                {offer.cta}
              </button>
            </form>
          </div>
        </div>

        {/* GOL Broadcast Lower-Third Celebration */}
        {submittedLead && (
          <div className="stc-goal-banner" role="status" aria-live="polite">
            <div className="stc-goal-banner__stamp">GOL · LEAD CAPTADO</div>
            <div>
              <h3 className="stc-goal-banner__title">
                Guía Pumas lista para {submittedLead.name} ({submittedLead.timestamp})
              </h3>
              <p className="stc-goal-banner__sub">
                Canal simulado: {submittedLead.channel === 'email' ? 'Correo' : 'WhatsApp'} (
                {submittedLead.contact}) · Límite semanal fijado en ${submittedLead.weeklyLimit}{' '}
                MXN · KPI proyectado: CPL $39 MXN y 500 SportsPoints de bienvenida (hipotético) ·
                +18 Juego responsable.
              </p>
            </div>
            <button type="button" className="stc-btn stc-btn--outline" onClick={handleReset}>
              <RotateCcw size={15} aria-hidden="true" />
              Probar otro lead
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
