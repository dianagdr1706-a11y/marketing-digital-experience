import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MessageSquare,
  Pause,
  Play,
  Radio,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
} from 'lucide-react';
import { useMotion } from '../../lib/motion.jsx';
import { AD_CREATIVES } from '../data/index.js';
import './conversion.css';

const STAGE_FILTERS = [
  { id: 'ALL', label: 'Todos (6)' },
  { id: 'TOF', label: 'TOF · Reconocimiento' },
  { id: 'MOF', label: 'MOF · Consideración' },
  { id: 'BOF', label: 'BOF · Decisión ($)' },
  { id: 'RET', label: 'RET · Retención / Fidelización ($)' },
];

function PitchGraphicSvg() {
  return (
    <svg
      viewBox="0 0 220 84"
      width="100%"
      height="74"
      role="img"
      aria-label="Gráfico propio de cancha nocturna en azul y oro sin escudos oficiales"
    >
      <rect x="2" y="2" width="216" height="80" fill="#080e1a" stroke="#d4a437" strokeWidth="1.5" />
      <line x1="110" y1="2" x2="110" y2="82" stroke="rgba(244,246,250,0.28)" strokeWidth="1" />
      <circle cx="110" cy="42" r="18" fill="none" stroke="rgba(244,246,250,0.28)" strokeWidth="1" />
      <rect x="2" y="20" width="28" height="44" fill="none" stroke="rgba(244,246,250,0.28)" strokeWidth="1" />
      <rect x="190" y="20" width="28" height="44" fill="none" stroke="rgba(244,246,250,0.28)" strokeWidth="1" />
      <circle cx="72" cy="36" r="5" fill="#d4a437" />
      <circle cx="144" cy="48" r="5" fill="#39e58c" />
      <path
        d="M 77 36 Q 110 18 139 46"
        fill="none"
        stroke="#39e58c"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <text
        x="110"
        y="74"
        textAnchor="middle"
        fill="#f2c95c"
        fontSize="8.5"
        fontFamily="JetBrains Mono Variable, monospace"
      >
        JORNADA PUMAS · DATOS VERIFICADOS
      </text>
    </svg>
  );
}

function PhoneScreenContent({
  creative,
  isLoopPaused,
  pollVote,
  onPollVote,
  waReply,
  onWaReply,
}) {
  if (creative.id === 'reel-9-16') {
    return (
      <>
        <div className="stc-loop-track" aria-hidden="true">
          <div className={`stc-loop-fill ${isLoopPaused ? 'stc-loop-fill--paused' : ''}`} />
        </div>
        <div className="stc-mock-reel">
          <div>
            <div className="stc-mock-reel__top">
              <span>REELS · 9:16</span>
              <span>0:15 BUCLE</span>
            </div>
            <div className="stc-mock-reel__pitch">
              <PitchGraphicSvg />
            </div>
            <h4 className="stc-mock-reel__headline">{creative.headline}</h4>
            <p className="stc-mock-copy">{creative.primaryCopy}</p>
          </div>
          <div>
            <div className="stc-mock-cta">{creative.cta}</div>
            <div className="stc-mock-footer">{creative.responsibleFooter}</div>
          </div>
        </div>
      </>
    );
  }

  if (creative.id === 'sem-search') {
    return (
      <div className="stc-mock-sem">
        <div className="stc-mock-sem__bar">
          <Search size={13} aria-hidden="true" />
          <span>{creative.searchQuery}</span>
        </div>
        <div className="stc-mock-sem__adbox">
          <span className="stc-mock-sem__tag">Patrocinado · {creative.displayUrl}</span>
          <h4 className="stc-mock-sem__title">{creative.headline}</h4>
          <p className="stc-mock-copy">{creative.primaryCopy}</p>
          {Array.isArray(creative.sitelinks) && (
            <div className="stc-mock-sem__sitelinks">
              {creative.sitelinks.map((link) => (
                <span key={link} className="stc-mock-sem__link">
                  {link}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="stc-mock-cta stc-mock-cta--gold">{creative.cta}</div>
        <div className="stc-mock-footer">{creative.responsibleFooter}</div>
      </div>
    );
  }

  if (creative.id === 'story-9-16') {
    return (
      <>
        <div className="stc-loop-track" aria-hidden="true">
          <div className={`stc-loop-fill ${isLoopPaused ? 'stc-loop-fill--paused' : ''}`} />
        </div>
        <div className="stc-mock-story">
          <div>
            <div className="stc-mock-reel__top">
              <span>STORY · 9:16</span>
              <span>SPORTSTECH</span>
            </div>
            <h4 className="stc-mock-reel__headline">{creative.headline}</h4>
            <p className="stc-mock-copy">{creative.primaryCopy}</p>
            {creative.interactivePoll && (
              <div className="stc-mock-poll">
                <div className="stc-mock-poll__q">{creative.interactivePoll.question}</div>
                <div className="stc-mock-poll__opts">
                  <button
                    type="button"
                    className={`stc-mock-poll__btn ${pollVote === 'A' ? 'stc-mock-poll__btn--chosen' : ''}`}
                    onClick={() => onPollVote('A')}
                  >
                    {creative.interactivePoll.optionA}
                  </button>
                  <button
                    type="button"
                    className={`stc-mock-poll__btn ${pollVote === 'B' ? 'stc-mock-poll__btn--chosen' : ''}`}
                    onClick={() => onPollVote('B')}
                  >
                    {creative.interactivePoll.optionB}
                  </button>
                </div>
              </div>
            )}
          </div>
          <div>
            <div className="stc-mock-cta">{creative.cta}</div>
            <div className="stc-mock-footer">{creative.responsibleFooter}</div>
          </div>
        </div>
      </>
    );
  }

  if (creative.id === 'banner-retargeting') {
    return (
      <>
        <div className="stc-loop-track" aria-hidden="true">
          <div className={`stc-loop-fill ${isLoopPaused ? 'stc-loop-fill--paused' : ''}`} />
        </div>
        <div className="stc-mock-banner">
          <div>
            <div className="stc-mock-reel__top">
              <span>DISPLAY · 1.91:1</span>
              <span>RETARGETING</span>
            </div>
            <div className="stc-mock-banner__frame" style={{ marginTop: '10px' }}>
              <span className="stc-mock-banner__points">7 días gratis + 500 SportsPoints</span>
              <h4 className="stc-mock-reel__headline">{creative.headline}</h4>
              <p className="stc-mock-copy">{creative.primaryCopy}</p>
            </div>
          </div>
          <div>
            <div className="stc-mock-cta">{creative.cta}</div>
            <div className="stc-mock-footer">{creative.responsibleFooter}</div>
          </div>
        </div>
      </>
    );
  }

  if (creative.id === 'email-remarketing') {
    return (
      <div className="stc-mock-email">
        <div className="stc-mock-email__head">
          <div className="stc-mock-reel__top" style={{ marginBottom: '4px' }}>
            <span>
              <Mail size={11} style={{ display: 'inline', verticalAlign: 'middle' }} /> EMAIL SEMANAL
            </span>
            <span>LUN 08:30</span>
          </div>
          <p className="stc-mock-email__subject">{creative.subject}</p>
        </div>
        <div className="stc-mock-email__body">
          <div className="stc-mock-email__meter">
            <span>Límite mensual</span>
            <strong style={{ color: 'var(--st-electric)' }}>$0 sobre tope</strong>
          </div>
          <div className="stc-mock-email__meter">
            <span>SportsPoints</span>
            <strong style={{ color: 'var(--st-team-gold-bright)' }}>650 pts (hipotético)</strong>
          </div>
          <p className="stc-mock-copy">{creative.primaryCopy}</p>
          <div className="stc-mock-cta stc-mock-cta--gold" style={{ marginTop: 'auto' }}>
            {creative.cta}
          </div>
          <div className="stc-mock-footer">{creative.responsibleFooter}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="stc-mock-wa">
      <div className="stc-mock-wa__bar">
        <span>
          <MessageSquare size={12} style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
          {creative.senderName || 'SportsTech · Verificado'}
        </span>
        <CheckCircle2 size={13} aria-hidden="true" />
      </div>
      <div className="stc-mock-wa__chat">
        <div className="stc-mock-wa__bubble">
          <strong style={{ fontSize: '0.74rem', color: 'var(--st-team-gold-bright)' }}>
            {creative.headline}
          </strong>
          <p className="stc-mock-copy" style={{ marginTop: '4px' }}>
            {creative.primaryCopy}
          </p>
        </div>
        {waReply && <div className="stc-mock-wa__bubble stc-mock-wa__bubble--user">{waReply}</div>}
        {Array.isArray(creative.quickReplies) && (
          <div className="stc-mock-wa__replies">
            {creative.quickReplies.map((reply) => (
              <button
                key={reply}
                type="button"
                className="stc-mock-wa__reply-btn"
                onClick={() => onWaReply(reply)}
              >
                {reply}
              </button>
            ))}
          </div>
        )}
        <div className="stc-mock-footer">{creative.responsibleFooter}</div>
      </div>
    </div>
  );
}

export function AdGallerySection({ creatives = AD_CREATIVES }) {
  const { reducedMotion, paused } = useMotion();
  const [stageFilter, setStageFilter] = useState('ALL');
  const [localPaused, setLocalPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pollVote, setPollVote] = useState('B');
  const [waReply, setWaReply] = useState('');

  const items = Array.isArray(creatives) && creatives.length > 0 ? creatives : AD_CREATIVES;
  const visibleItems =
    stageFilter === 'ALL' ? items : items.filter((item) => item.stageCode === stageFilter);

  const isLoopPaused = paused || reducedMotion || localPaused;

  useEffect(() => {
    if (isLoopPaused || visibleItems.length <= 1) return undefined;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleItems.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [isLoopPaused, visibleItems.length]);

  const safeActiveIndex = activeIndex % Math.max(1, visibleItems.length);

  return (
    <section
      id="galeria-anuncios"
      className="stc-section stc-section--pitch"
      aria-labelledby="stc-ads-title"
    >
      <div className="stc-container">
        <header className="stc-header">
          <div>
            <div className="stc-header__kicker-row">
              <span className="stc-code-chip">
                <Smartphone size={13} aria-hidden="true" />
                PAUTA · 6 FORMATOS
              </span>
              <span className="stc-kicker">MINUTO 55&apos; · GALERÍA DE ANUNCIOS REALES</span>
              <span className="stc-hypo-badge">KPIs hipotéticos</span>
            </div>
            <h2 id="stc-ads-title" className="stc-title">
              Los 6 anuncios de la campaña en mano de Gabriela
            </h2>
            <p className="stc-subtitle">
              Formatos reales en sus medidas exactas: Reel 9:16, búsqueda SEM, Story interactiva,
              banner de Retargeting, correo de Remarketing y WhatsApp verificado. Sin escudos
              oficiales; solo identidad azul y oro y mensaje directo al caso.
            </p>
          </div>
          <button
            type="button"
            className="stc-btn stc-btn--outline"
            aria-pressed={localPaused}
            onClick={() => setLocalPaused((p) => !p)}
          >
            {isLoopPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            {isLoopPaused ? 'Reanudar bucle' : 'Pausar bucle'}
          </button>
        </header>

        <div className="stc-ads-controls">
          <div className="stc-filter-group" role="group" aria-label="Filtrar anuncios por etapa">
            {STAGE_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`stc-filter-btn ${stageFilter === filter.id ? 'stc-filter-btn--active' : ''}`}
                aria-pressed={stageFilter === filter.id}
                onClick={() => {
                  setStageFilter(filter.id);
                  setActiveIndex(0);
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="stc-mono" style={{ fontSize: 'var(--ts-xs)', color: 'var(--st-text-muted)' }}>
            <Radio
              size={13}
              style={{
                display: 'inline',
                verticalAlign: 'middle',
                color: isLoopPaused ? 'var(--st-team-gold)' : 'var(--st-electric)',
                marginRight: '6px',
              }}
              aria-hidden="true"
            />
            {isLoopPaused ? 'Reproducción pausada' : 'Reproducción en bucle activa'}
          </div>
        </div>

        <div className="stc-ads-grid">
          {visibleItems.map((creative, idx) => {
            const isHighlighted = idx === safeActiveIndex;
            return (
              <article
                key={creative.id}
                className={`stc-ad-card ${isHighlighted ? 'stc-ad-card--active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
              >
                <div className="stc-ad-card__meta-top">
                  <span
                    className={`stc-code-chip ${
                      creative.stageCode === 'BOF'
                        ? 'stc-code-chip--electric'
                        : creative.stageCode === 'MOF'
                          ? 'stc-code-chip--blue'
                          : ''
                    }`}
                  >
                    {creative.stageCode}
                  </span>
                  <span className="stc-hypo-badge">Hipotético</span>
                </div>

                <div>
                  <h3 className="stc-ad-card__format">{creative.format}</h3>
                  <div className="stc-ad-card__dims">
                    {creative.channel} · {creative.dimensions}
                  </div>
                </div>

                <div className="stc-phone-stage">
                  <div className="stc-phone">
                    <div className="stc-phone__notch" aria-hidden="true" />
                    <div className="stc-phone__screen">
                      <PhoneScreenContent
                        creative={creative}
                        isLoopPaused={isLoopPaused}
                        pollVote={pollVote}
                        onPollVote={setPollVote}
                        waReply={waReply}
                        onWaReply={setWaReply}
                      />
                    </div>
                  </div>
                </div>

                <div className="stc-ad-card__details">
                  <div className="stc-ad-card__row">
                    <span className="stc-ad-card__label">Etapa</span>
                    <span className="stc-ad-card__val">{creative.stage}</span>
                  </div>
                  <div className="stc-ad-card__row">
                    <span className="stc-ad-card__label">Estrategia</span>
                    <span className="stc-ad-card__val">{creative.strategy}</span>
                  </div>
                  <div className="stc-ad-card__row">
                    <span className="stc-ad-card__label">Audiencia</span>
                    <span className="stc-ad-card__val">{creative.audienceNote}</span>
                  </div>
                  <div className="stc-ad-card__kpi">
                    <div className="stc-ad-card__row" style={{ marginBottom: '4px' }}>
                      <span className="stc-ad-card__label">
                        <Target size={11} style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
                        {creative.kpi?.label}
                      </span>
                    </div>
                    <div className="stc-ad-card__kpi-val">{creative.kpi?.value}</div>
                    <p className="stc-ad-card__kpi-note">Supuesto: {creative.kpi?.assumption}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="stc-rg-strip" style={{ marginTop: 'var(--sp-8)' }}>
          <span className="stc-rg-strip__badge">
            <ShieldCheck size={15} aria-hidden="true" />
            +18 · Juego Responsable en cada pieza
          </span>
          <span>
            Todas las piezas incluyen aviso +18, límite de gasto configurable y cifras de
            desempeño marcadas como hipotéticas.
          </span>
        </div>
      </div>
    </section>
  );
}
