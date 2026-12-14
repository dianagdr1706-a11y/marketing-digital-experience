import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { CHARACTERS, QUESTION_CATEGORIES } from '../data/index.js';
import { useMotion } from '../../lib/motion.jsx';
import { soundEngine } from '../../lib/audio.js';
import { CharacterPortrait } from './CharacterPortrait.jsx';
import './interview.css';

const MODE_LABELS = {
  practica: 'Modo Práctica · con pistas',
  examen: 'Modo Examen · sin pistas y con reloj',
  duelo: 'Modo Duelo · 2 equipos por turnos',
  profesora: 'Modo Profesora',
};

const PALETTE_PRESETS = [
  {
    id: 'editorial-azul',
    label: 'Azul y oro',
    skin: '#d9a98b',
    hair: '#3a2920',
    outfit: '#0f3466',
    accent: '#d4a437',
  },
  {
    id: 'salvia-lino',
    label: 'Salvia y tierra',
    skin: '#c99374',
    hair: '#241c18',
    outfit: '#256141',
    accent: '#d8cebd',
  },
  {
    id: 'terracota-tinta',
    label: 'Terracota y tinta',
    skin: '#e5bc9e',
    hair: '#5c3c28',
    outfit: '#8c3b2b',
    accent: '#e2c179',
  },
  {
    id: 'grafito-crema',
    label: 'Grafito y crema',
    skin: '#b77d5c',
    hair: '#1d1a16',
    outfit: '#3d3730',
    accent: '#c59b42',
  },
];

const ACCESSORY_OPTIONS = [
  { value: 'lentes-editorial', label: 'Lentes editoriales' },
  { value: 'audifonos-estudio', label: 'Audífonos de estudio' },
  { value: 'tote-canvas', label: 'Bolsa tote de lona' },
  { value: 'taza-ceramica', label: 'Taza de cerámica' },
  { value: 'aretes-perla', label: 'Aretes de perla' },
  { value: 'camisa-cuello', label: 'Camisa de cuello' },
];

function isSportsTechCharacter(character) {
  const text = `${character?.product || ''} ${character?.brief || ''}`.toLowerCase();
  return text.includes('sportstech') || Boolean(character?.responsibleGamingNotice);
}

function buildCustomCharacter(form) {
  const palette =
    PALETTE_PRESETS.find((p) => p.id === form.paletteId) || PALETTE_PRESETS[0];
  const safeName = form.name.trim() || 'Cliente en vivo';
  const safeRole = form.role.trim() || 'Participante invitado de clase';
  const safeAge = Number(form.age) > 0 ? Number(form.age) : 30;
  const safeProduct = form.product.trim() || 'Producto elegido en clase';
  const safeBrief =
    form.brief.trim() ||
    `${safeName} (${safeAge} años), ${safeRole}. Caso creado en vivo con la maestra para practicar entrevistas reales de Buyer Persona.`;

  const id = `custom-${Date.now()}`;
  const isSports = safeProduct.toLowerCase().includes('sportstech');

  const secret1Text =
    form.secret1.trim() ||
    `Aunque al inicio digo que no necesito ${safeProduct}, sí lo probaría si tuviera una demostración clara sin compromiso.`;
  const secret2Text =
    form.secret2.trim() ||
    'Mi mayor freno real es perder tiempo o dinero en algo que no cumpla lo que promete en los anuncios.';
  const secret3Text =
    form.secret3.trim() ||
    'Cuando una marca me demuestra seguridad y resultados concretos, la recomiendo de inmediato con mi círculo cercano.';

  const claimA =
    form.claimA.trim() ||
    'Dice que el precio es lo único que le importa al decidir una compra.';
  const claimB =
    form.claimB.trim() ||
    'En realidad paga más cuando una marca conocida le ahorra tiempo y le da garantía.';

  const secrets = [
    {
      id: `${id}-sec-1`,
      title: 'Motivación real para animarse a probar',
      clue: 'Explora sus objeciones sin intentar venderle.',
      category: 'objeciones',
      points: 15,
      unlockedText: secret1Text,
    },
    {
      id: `${id}-sec-2`,
      title: 'Freno oculto detrás de la desconfianza',
      clue: 'Repregunta "¿por qué?" al hablar de miedos o experiencias pasadas.',
      category: 'miedos',
      points: 15,
      unlockedText: secret2Text,
    },
    {
      id: `${id}-sec-3`,
      title: 'Detonador de recompra y recomendación',
      clue: 'Indaga en cómo decide y qué marcas repite por confianza.',
      category: 'habitosCompra',
      points: 15,
      unlockedText: secret3Text,
    },
  ];

  const responses = {};
  for (const cat of QUESTION_CATEGORIES) {
    responses[cat.id] = {
      surface: `Sobre ${cat.label.toLowerCase()}, trato de elegir opciones prácticas para mi día a día como ${safeRole.toLowerCase()}.`,
      deep: `Siendo transparente en ${cat.label.toLowerCase()}: pensando en ${safeProduct}, busco claridad, confianza comprobable y que realmente encaje en mi rutina sin hacerme perder tiempo.`,
      followUpTrigger: [cat.id, 'por que', 'ejemplo', 'confianza'],
      expression: cat.id === 'miedos' ? 'dudosa' : 'comoda',
    };
  }
  responses.demograficos = {
    surface: `Soy ${safeName}, tengo ${safeAge} años y me dedico a ${safeRole}.`,
    deep: safeBrief,
    followUpTrigger: ['edad', 'trabajo', 'rutina'],
    expression: 'comoda',
  };
  responses.objeciones = {
    surface: `Con ${safeProduct} todavía tengo dudas antes de pagar, prefiero ir con calma.`,
    deep: secret1Text,
    followUpTrigger: ['prueba', 'garantia', 'duda'],
    expression: 'dudosa',
  };
  responses.miedos = {
    surface: 'Me frena equivocarme o meter mis datos en una marca que todavía no conozco bien.',
    deep: secret2Text,
    followUpTrigger: ['seguridad', 'miedo', 'fraude'],
    expression: 'dudosa',
  };
  responses.habitosCompra = {
    surface: 'Compro en lugares que ya conozco y comparo rápido desde el celular.',
    deep: secret3Text,
    followUpTrigger: ['pago', 'recomendar', 'frecuencia'],
    expression: 'entusiasmada',
  };

  return {
    id,
    name: safeName,
    nickname: 'Caso en vivo · Modo real',
    role: safeRole,
    age: safeAge,
    product: safeProduct,
    tag: 'Modo Real · Creado en clase',
    brief: safeBrief,
    ...(isSports
      ? {
          responsibleGamingNotice:
            'Plataforma exclusiva +18 · Juego responsable: límite de gasto mensual configurable y Modo Aprende sin dinero real.',
        }
      : {}),
    avatarPalette: {
      skin: palette.skin,
      hair: palette.hair,
      outfit: palette.outfit,
      accent: palette.accent,
      accessory: form.accessory,
    },
    secrets,
    contradiction: {
      id: `${id}-contra-1`,
      claimA,
      claimB,
      resolution:
        'Compara lo que dice al inicio con lo que hace en realidad: el valor percibido y la confianza pesan más que el discurso inicial.',
      category: 'marcas',
    },
    buyerTarget: {
      perfil: `${safeName}, ${safeRole}.`,
      demograficos: `${safeAge} años · ${safeRole}.`,
      caracteristicas: safeBrief,
      habitosCompra: secret3Text,
      procesoDecision: 'Detecta necesidad -> investiga -> valida seguridad -> prueba -> repite.',
      marcas: 'Marcas conocidas que le ahorran tiempo y generan confianza.',
      retos: `Resolver sus pendientes diarios sin perder tiempo al evaluar ${safeProduct}.`,
      miedos: secret2Text,
      metas: 'Tomar decisiones seguras y prácticas que mejoren su rutina.',
      objeciones: secret1Text,
    },
    idealInsight: `Quiero aprovechar ${safeProduct} con claridad y respaldo real, sin arriesgar mi dinero ni perder tiempo.`,
    idealStrategies: {
      reconocimiento: ['branding', 'prospecting', 'sem'],
      consideracion: ['branding', 'sem', 'leads'],
      decision: ['performance', 'retargeting'],
      retencion: ['brandformance', 'remarketing'],
      fidelizacion: ['brandformance', 'referidos'],
    },
    idealFunnel: {
      tofu: {
        strategies: ['Branding', 'Prospecting', 'SEM'],
        media: ['Instagram Reels', 'Google Ads', 'YouTube Shorts'],
        actions: [`Anuncios cortos y búsqueda SEM enfocados en el beneficio real de ${safeProduct}.`],
        kpi: 'Alcance, CTR y visitas calificadas',
      },
      mofu: {
        strategies: ['Branding', 'SEM', 'Leads'],
        media: ['Landing page', 'Reseñas verificadas', 'Correo'],
        actions: [`Captar lead con recurso útil o demo transparente de ${safeProduct}.`],
        kpi: 'Leads captados y CPL',
      },
      bofu: {
        strategies: ['Performance', 'Retargeting', 'Remarketing', 'Referidos'],
        media: ['Meta Retargeting', 'WhatsApp', 'Correo electrónico'],
        actions: ['Oferta de prueba con garantía, seguimiento y programa de referidos.'],
        kpi: 'Conversiones ($), recompra y referidos',
      },
    },
    responses,
  };
}

export function CharacterSelect({
  characters,
  selectedMode = 'practica',
  onSelectCharacter,
  onCreateCustomCharacter,
  onBack,
}) {
  const { reducedMotion, paused } = useMotion();
  const rootRef = useRef(null);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    role: '',
    age: '28',
    product: '',
    brief: '',
    paletteId: PALETTE_PRESETS[0].id,
    accessory: ACCESSORY_OPTIONS[0].value,
    secret1: '',
    secret2: '',
    secret3: '',
    claimA: '',
    claimB: '',
  });

  const list = Array.isArray(characters) && characters.length > 0 ? characters : CHARACTERS;

  const { heroChar, supportChars } = useMemo(() => {
    const gabriela = list.find((c) => c.id === 'gabriela') || list[0];
    const rest = list.filter((c) => c.id !== gabriela?.id);
    return { heroChar: gabriela, supportChars: rest };
  }, [list]);

  useEffect(() => {
    if (reducedMotion || paused || !rootRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.bqi-select__hero, .bqi-char-card', {
        y: 18,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reducedMotion, paused, list.length]);

  const previewPalette = useMemo(() => {
    const preset =
      PALETTE_PRESETS.find((p) => p.id === form.paletteId) || PALETTE_PRESETS[0];
    return {
      skin: preset.skin,
      hair: preset.hair,
      outfit: preset.outfit,
      accent: preset.accent,
      accessory: form.accessory,
    };
  }, [form.paletteId, form.accessory]);

  const handleChoose = (char) => {
    soundEngine.playCardSnap();
    if (typeof onSelectCharacter === 'function') {
      onSelectCharacter(char);
    }
  };

  const handleSubmitCustom = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.product.trim()) return;
    const customChar = buildCustomCharacter(form);
    soundEngine.playSecretUnlock();
    if (typeof onCreateCustomCharacter === 'function') {
      onCreateCustomCharacter(customChar);
    } else if (typeof onSelectCharacter === 'function') {
      onSelectCharacter(customChar);
    }
    setShowCustomForm(false);
  };

  const getCardSpanClass = (idx) => {
    if (idx === 0) return 'bqi-char-card--wide';
    if (idx === 1) return 'bqi-char-card--narrow';
    return 'bqi-char-card--third';
  };

  return (
    <section
      ref={rootRef}
      className="bqi-root bqi-select"
      aria-labelledby="bqi-select-heading"
    >
      <header className="bqi-select__header">
        <div>
          <span className="bqi-pill">
            Nivel 0 · El caso · {MODE_LABELS[selectedMode] || MODE_LABELS.practica}
          </span>
          <h1 id="bqi-select-heading" className="bqi-display bqi-select__title">
            Elige a quién vas a entrevistar
          </h1>
          <p className="bqi-select__subtitle">
            Cada ficha guarda secretos ocultos y una contradicción intencional.
            Empieza con el caso real de Gabriela o practica con otro perfil.
          </p>
        </div>

        <div className="bqi-cover__actions">
          {typeof onBack === 'function' && (
            <button
              type="button"
              className="bqi-btn bqi-btn--ghost"
              onClick={onBack}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Cambiar modo</span>
            </button>
          )}
          <button
            type="button"
            className="bqi-btn bqi-btn--gold"
            onClick={() => {
              soundEngine.playCardSnap();
              setShowCustomForm((prev) => !prev);
            }}
            aria-expanded={showCustomForm}
          >
            {showCustomForm ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <UserPlus size={16} aria-hidden="true" />
            )}
            <span>{showCustomForm ? 'Cerrar Modo real' : 'Modo real (crear en vivo)'}</span>
          </button>
        </div>
      </header>

      {/* Modo Real: Live Custom Character Builder */}
      {showCustomForm && (
        <div className="bqi-custom-sheet" aria-label="Crear personaje personalizado en Modo real">
          <div className="bqi-custom-sheet__head">
            <div>
              <span className="bqi-pill bqi-pill--gold">
                <Sparkles size={13} aria-hidden="true" />
                <span>Modo real con la maestra</span>
              </span>
              <h2 className="bqi-display" style={{ margin: '8px 0 4px', fontSize: 'var(--ts-lg)' }}>
                Arma un entrevistado personalizado en vivo
              </h2>
              <p className="bqi-char-card__brief">
                Define un cliente real de la clase (producto, secretos y una contradicción) y entra directo al Nivel 1.
              </p>
            </div>
          </div>

          <form className="bqi-custom-form" onSubmit={handleSubmitCustom}>
            <div className="bqi-field">
              <label htmlFor="bqi-custom-name">Nombre del entrevistado *</label>
              <input
                id="bqi-custom-name"
                type="text"
                required
                placeholder="Ej. Sofía Hernández"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>

            <div className="bqi-field">
              <label htmlFor="bqi-custom-product">Producto o marca del caso *</label>
              <input
                id="bqi-custom-product"
                type="text"
                required
                placeholder="Ej. Estudio de pilates en CDMX"
                value={form.product}
                onChange={(e) => setForm((f) => ({ ...f, product: e.target.value }))}
              />
            </div>

            <div className="bqi-field">
              <label htmlFor="bqi-custom-role">Ocupación / rol</label>
              <input
                id="bqi-custom-role"
                type="text"
                placeholder="Ej. Coordinadora de logística y mamá"
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
              />
            </div>

            <div className="bqi-field">
              <label htmlFor="bqi-custom-age">Edad</label>
              <input
                id="bqi-custom-age"
                type="number"
                min="18"
                max="85"
                value={form.age}
                onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
              />
            </div>

            <div className="bqi-field">
              <label htmlFor="bqi-custom-palette">Paleta editorial del retrato</label>
              <select
                id="bqi-custom-palette"
                value={form.paletteId}
                onChange={(e) => setForm((f) => ({ ...f, paletteId: e.target.value }))}
              >
                {PALETTE_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="bqi-field">
              <label htmlFor="bqi-custom-accessory">Accesorio ilustrado</label>
              <select
                id="bqi-custom-accessory"
                value={form.accessory}
                onChange={(e) => setForm((f) => ({ ...f, accessory: e.target.value }))}
              >
                {ACCESSORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="bqi-field bqi-custom-form__full">
              <label htmlFor="bqi-custom-brief">Contexto breve del caso</label>
              <textarea
                id="bqi-custom-brief"
                placeholder="Describe su rutina, cómo paga, qué le importa y qué busca..."
                value={form.brief}
                onChange={(e) => setForm((f) => ({ ...f, brief: e.target.value }))}
              />
            </div>

            <div className="bqi-field">
              <label htmlFor="bqi-custom-secret1">Secreto 1 (objeción oculta)</label>
              <input
                id="bqi-custom-secret1"
                type="text"
                placeholder="Ej. Sí probaría si hubiera clase muestra sin tarjeta"
                value={form.secret1}
                onChange={(e) => setForm((f) => ({ ...f, secret1: e.target.value }))}
              />
            </div>

            <div className="bqi-field">
              <label htmlFor="bqi-custom-secret2">Secreto 2 (miedo real)</label>
              <input
                id="bqi-custom-secret2"
                type="text"
                placeholder="Ej. Le da desconfianza dejar cargos recurrentes"
                value={form.secret2}
                onChange={(e) => setForm((f) => ({ ...f, secret2: e.target.value }))}
              />
            </div>

            <div className="bqi-field">
              <label htmlFor="bqi-custom-claimA">Contradicción · Lo que dice</label>
              <input
                id="bqi-custom-claimA"
                type="text"
                placeholder="Ej. Dice que casi no usa el celular para comprar"
                value={form.claimA}
                onChange={(e) => setForm((f) => ({ ...f, claimA: e.target.value }))}
              />
            </div>

            <div className="bqi-field">
              <label htmlFor="bqi-custom-claimB">Contradicción · Lo que hace</label>
              <input
                id="bqi-custom-claimB"
                type="text"
                placeholder="Ej. Pide despensa y paga servicios cada semana desde su app"
                value={form.claimB}
                onChange={(e) => setForm((f) => ({ ...f, claimB: e.target.value }))}
              />
            </div>

            <div className="bqi-custom-preview bqi-custom-form__full">
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)' }}>
                <CharacterPortrait
                  character={{
                    name: form.name || 'Vista previa',
                    avatarPalette: previewPalette,
                  }}
                  expression="entusiasmada"
                  size={78}
                />
                <div>
                  <div className="bqi-display" style={{ fontSize: 'var(--ts-md)' }}>
                    {form.name.trim() || 'Tu entrevistado en vivo'}
                  </div>
                  <div className="bqi-char-card__role">
                    {form.role.trim() || 'Rol por definir'} · {form.age || '28'} años
                  </div>
                  <div className="bqi-char-card__product">
                    <strong>Producto:</strong> {form.product.trim() || 'Por definir'}
                  </div>
                </div>
              </div>

              <button type="submit" className="bqi-btn bqi-btn--red">
                <PlusCircle size={16} aria-hidden="true" />
                <span>Crear y comenzar entrevista</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Featured Hero Cardstock: Gabriela (Modo Maestra) */}
      {heroChar && (
        <article className="bqi-select__hero" aria-label={`Caso protagonista: ${heroChar.name}`}>
          <CharacterPortrait
            character={heroChar}
            expression="comoda"
            size={132}
            showCaption
          />

          <div>
            <div className="bqi-select__hero-meta">
              <span className="bqi-pill bqi-pill--red">{heroChar.tag}</span>
              <span className="bqi-pill bqi-pill--gold">
                <KeyRound size={12} aria-hidden="true" />
                <span className="tabular-nums">
                  {heroChar.secrets?.length || 0} secretos por descubrir
                </span>
              </span>
              <span className="bqi-hand" style={{ color: 'var(--bq-red-pen)', fontSize: 'var(--ts-md)' }}>
                Caso oficial de la clase
              </span>
            </div>

            <h2 className="bqi-display bqi-select__hero-name">{heroChar.name}</h2>
            <p className="bqi-select__hero-role">
              {heroChar.role} · <span className="tabular-nums">{heroChar.age} años</span>
            </p>
            <p className="bqi-char-card__product" style={{ marginBottom: 'var(--sp-2)' }}>
              <strong>Producto:</strong> {heroChar.product}
            </p>
            <p className="bqi-select__hero-brief">{heroChar.brief}</p>

            {isSportsTechCharacter(heroChar) && (
              <div className="bqi-responsible-bar">
                <ShieldCheck size={15} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong>+18 y juego responsable:</strong>{' '}
                  {heroChar.responsibleGamingNotice ||
                    'SportsTech es exclusivo para mayores de 18 años e incluye límite de gasto mensual configurable y Modo Aprende.'}
                </span>
              </div>
            )}

            <div className="bqi-select__hero-foot">
              <span className="bqi-char-card__role">
                Incluye 1 contradicción intencional y 10 categorías del Buyer
              </span>
              <button
                type="button"
                className="bqi-btn bqi-btn--red"
                onClick={() => handleChoose(heroChar)}
              >
                <span>Entrevistar a {heroChar.name.split(' ')[0]}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      )}

      {/* Asymmetric Supporting Cardstock Grid */}
      <div className="bqi-select__grid">
        {supportChars.map((char, idx) => (
          <article
            key={char.id}
            className={`bqi-char-card ${getCardSpanClass(idx)} bqi-char-card--tone-${idx % 5}`}
          >
            <div>
              <div className="bqi-char-card__top">
                <CharacterPortrait
                  character={char}
                  expression={idx % 2 === 0 ? 'comoda' : 'entusiasmada'}
                  size={74}
                />
                <div>
                  <span className="bqi-pill">{char.tag}</span>
                  <h3 className="bqi-char-card__name">{char.name}</h3>
                  <p className="bqi-char-card__role">
                    {char.role} · <span className="tabular-nums">{char.age} años</span>
                  </p>
                </div>
              </div>

              <p className="bqi-char-card__product">
                <strong>Producto:</strong> {char.product}
              </p>
              <p className="bqi-char-card__brief" style={{ marginTop: 'var(--sp-2)' }}>
                {char.brief}
              </p>

              {isSportsTechCharacter(char) && (
                <div className="bqi-responsible-bar" style={{ marginTop: 'var(--sp-3)' }}>
                  <ShieldCheck size={14} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>+18 y juego responsable:</strong> límite de gasto mensual obligatorio en la propuesta.
                  </span>
                </div>
              )}
            </div>

            <div className="bqi-char-card__foot">
              <span className="bqi-pill bqi-pill--gold">
                <KeyRound size={12} aria-hidden="true" />
                <span className="tabular-nums">{char.secrets?.length || 0} secretos</span>
              </span>
              <button
                type="button"
                className="bqi-btn bqi-btn--sm"
                onClick={() => handleChoose(char)}
              >
                <span>Entrevistar</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CharacterSelect;
