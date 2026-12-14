import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useMotion } from '../../lib/motion.jsx';
import { soundEngine } from '../../lib/audio.js';
import { CAMPAIGN_META, LINEUP_PLAYERS } from '../data/index.js';
import './broadcast.css';

const ROLE_FILTERS = [
  { id: 'all', label: 'Alineación completa (11)' },
  { id: 'delantero', label: 'Delanteros · Cierre' },
  { id: 'medio', label: 'Medios · Construcción' },
  { id: 'defensa', label: 'Defensas · Retención' },
  { id: 'portero', label: 'Portero · Seguridad +18' },
];

export function PitchLineup({ players }) {
  const { reducedMotion } = useMotion();
  const roster = players && players.length > 0 ? players : LINEUP_PLAYERS;

  const [selectedId, setSelectedId] = useState(
    () => roster.find((p) => p.number === 9)?.id ?? roster[0]?.id
  );
  const [roleFilter, setRoleFilter] = useState('all');
  const [offsets, setOffsets] = useState({});
  const pitchRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  const selectedIdx = Math.max(
    0,
    roster.findIndex((p) => p.id === selectedId)
  );
  const selectedPlayer = roster[selectedIdx] ?? roster[0];

  useEffect(() => {
    const pitch = pitchRef.current;
    if (!pitch) return undefined;

    if (reducedMotion) {
      gsap.set(pitch.querySelectorAll('.st-player-token'), { opacity: 1, y: 0 });
      hasAnimatedRef.current = true;
      return undefined;
    }

    if (hasAnimatedRef.current || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const ctx = gsap.context(() => {
            gsap.fromTo(
              '.st-player-token',
              { opacity: 0, y: 26 },
              {
                opacity: 1,
                y: 0,
                duration: 0.48,
                stagger: 0.055,
                ease: 'power3.out',
                clearProps: 'y',
              }
            );
          }, pitch);
          observer.disconnect();
          return () => ctx.revert();
        }
        return undefined;
      },
      { threshold: 0.25 }
    );

    observer.observe(pitch);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const handleSelectPlayer = (player) => {
    setSelectedId(player.id);
    if (soundEngine.isEnabled()) {
      soundEngine.playCardSnap();
    }
  };

  const stepPlayer = (delta) => {
    if (roster.length === 0) return;
    const nextIdx = (selectedIdx + delta + roster.length) % roster.length;
    handleSelectPlayer(roster[nextIdx]);
  };

  const handlePointerMove = (playerId, event) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const dx = Math.max(-6, Math.min(6, relX * 6));
    const dy = Math.max(-6, Math.min(6, relY * 6));
    setOffsets((prev) => ({ ...prev, [playerId]: { dx, dy } }));
  };

  const handlePointerLeave = (playerId) => {
    setOffsets((prev) => {
      if (!prev[playerId]) return prev;
      const copy = { ...prev };
      delete copy[playerId];
      return copy;
    });
  };

  return (
    <section
      id="st-pitch-lineup"
      className="st-bc-section st-bc-mesh-bg st-broadcast-slide"
      aria-labelledby="st-pitch-title"
    >
      <div className="st-bc-container">
        <header className="st-pitch-header">
          <div>
            <span className="st-bc-eyebrow">
              <Users size={13} aria-hidden="true" />
              Alineación táctica · 11 estrategias en cancha
            </span>
            <h2 id="st-pitch-title" className="st-bc-heading">
              El once titular de SportsTech
            </h2>
            <p className="st-bc-lead">
              Cada dorsal representa una estrategia en su posición real dentro del embudo: del
              portero de seguridad (+18 y límite de gasto) a los delanteros que cierran la
              conversión ($). Toca cualquier jugador para abrir su ficha táctica.
            </p>
          </div>

          <div className="st-role-filters" role="group" aria-label="Filtrar por línea táctica">
            {ROLE_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className="st-role-pill"
                aria-pressed={roleFilter === filter.id}
                onClick={() => setRoleFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </header>

        <div className="st-pitch-layout">
          <div
            ref={pitchRef}
            className="st-pitch-board"
            role="region"
            aria-label="Cancha táctica vista desde arriba con 11 estrategias"
          >
            <svg
              className="st-pitch-svg"
              viewBox="0 0 400 500"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Alternating stadium night turf bands */}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((band) => (
                <rect
                  key={band}
                  x="0"
                  y={band * 50}
                  width="400"
                  height="50"
                  fill={band % 2 === 0 ? '#0a1c24' : '#0c232d'}
                />
              ))}
              {/* Outer pitch lines */}
              <rect
                x="18"
                y="18"
                width="364"
                height="464"
                fill="none"
                stroke="rgba(244, 246, 250, 0.32)"
                strokeWidth="2"
              />
              {/* Halfway line & center circle */}
              <line
                x1="18"
                y1="250"
                x2="382"
                y2="250"
                stroke="rgba(244, 246, 250, 0.28)"
                strokeWidth="2"
              />
              <circle
                cx="200"
                cy="250"
                r="46"
                fill="none"
                stroke="rgba(244, 246, 250, 0.28)"
                strokeWidth="2"
              />
              <circle cx="200" cy="250" r="3.5" fill="rgba(212, 164, 55, 0.85)" />
              {/* Top penalty area (Attack / BOFU goal) */}
              <rect
                x="104"
                y="18"
                width="192"
                height="74"
                fill="none"
                stroke="rgba(57, 229, 140, 0.35)"
                strokeWidth="2"
              />
              <rect
                x="150"
                y="18"
                width="100"
                height="28"
                fill="none"
                stroke="rgba(57, 229, 140, 0.35)"
                strokeWidth="2"
              />
              <path
                d="M 164 92 A 42 42 0 0 0 236 92"
                fill="none"
                stroke="rgba(57, 229, 140, 0.32)"
                strokeWidth="2"
              />
              {/* Bottom penalty area (Defense / Goalkeeper +18) */}
              <rect
                x="104"
                y="408"
                width="192"
                height="74"
                fill="none"
                stroke="rgba(212, 164, 55, 0.42)"
                strokeWidth="2"
              />
              <rect
                x="150"
                y="454"
                width="100"
                height="28"
                fill="none"
                stroke="rgba(212, 164, 55, 0.42)"
                strokeWidth="2"
              />
              <path
                d="M 164 408 A 42 42 0 0 1 236 408"
                fill="none"
                stroke="rgba(212, 164, 55, 0.38)"
                strokeWidth="2"
              />
            </svg>

            <span className="st-pitch-zone-label" style={{ top: '8%' }}>
              ATAQUE · CIERRE BOFU ($)
            </span>
            <span className="st-pitch-zone-label" style={{ top: '36%' }}>
              MEDIO CAMPO · CONSTRUCCIÓN MOFU
            </span>
            <span className="st-pitch-zone-label" style={{ top: '62%' }}>
              DEFENSA · RETENCIÓN Y FIDELIZACIÓN ($)
            </span>
            <span className="st-pitch-zone-label" style={{ top: '83%' }}>
              PORTERÍA · SEGURIDAD +18
            </span>

            {roster.map((player) => {
              const isSelected = selectedPlayer?.id === player.id;
              const isDimmed = roleFilter !== 'all' && player.role !== roleFilter;
              const mag = offsets[player.id];
              const transform = mag
                ? `translate(calc(-50% + ${mag.dx}px), calc(-50% + ${mag.dy}px))`
                : 'translate(-50%, -50%)';

              return (
                <button
                  key={player.id}
                  type="button"
                  className={`st-player-token${isDimmed ? ' st-player-token--dim' : ''}`}
                  style={{
                    left: `${player.x}%`,
                    top: `${player.y}%`,
                    transform,
                  }}
                  aria-pressed={isSelected}
                  aria-label={`Dorsal ${player.number}: ${player.name}, ${player.positionLabel}`}
                  onClick={() => handleSelectPlayer(player)}
                  onPointerMove={(e) => handlePointerMove(player.id, e)}
                  onPointerLeave={() => handlePointerLeave(player.id)}
                >
                  <span className={`st-player-disc st-player-disc--${player.role}`}>
                    {player.number}
                  </span>
                  <span className="st-player-nameplate">{player.name}</span>
                </button>
              );
            })}
          </div>

          {selectedPlayer && (
            <aside
              className="st-dossier"
              aria-live="polite"
              aria-label={`Ficha táctica de ${selectedPlayer.name}`}
            >
              <div className="st-dossier-head">
                <div className="st-dossier-dorsal tabular-nums">#{selectedPlayer.number}</div>
                <div>
                  <span className="st-dossier-meta">
                    {selectedPlayer.positionLabel} · {selectedPlayer.stageCode}
                  </span>
                  <h3 className="st-dossier-title">{selectedPlayer.name}</h3>
                  <span className="st-dossier-meta" style={{ color: 'var(--st-team-gold-bright)' }}>
                    {selectedPlayer.stage}
                  </span>
                </div>
              </div>

              <div className="st-dossier-block">
                <h4>Qué es la estrategia</h4>
                <p>{selectedPlayer.whatIs}</p>
              </div>

              <div className="st-dossier-block">
                <h4>Medio / Canal principal</h4>
                <p>{selectedPlayer.media}</p>
              </div>

              <div className="st-dossier-block">
                <h4>Acción concreta en la campaña</h4>
                <p>{selectedPlayer.concreteAction}</p>
              </div>

              <div className="st-dossier-block">
                <h4>Conexión con Gabriela</h4>
                <p>{selectedPlayer.gabrielaConnection}</p>
              </div>

              <div className="st-dossier-kpi">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--sp-2)',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-st-mono)',
                      fontSize: 'var(--ts-xs)',
                      textTransform: 'uppercase',
                      color: 'var(--st-text)',
                    }}
                  >
                    <Crosshair size={14} aria-hidden="true" />
                    KPI · {selectedPlayer.kpi.label}
                  </span>
                  <span className="st-bc-hypo-tag">HIPOTÉTICO</span>
                </div>
                <div className="st-dossier-kpi-val">{selectedPlayer.kpi.target}</div>
                <small style={{ color: 'var(--st-text-muted)' }}>
                  Supuesto: {selectedPlayer.kpi.assumption}
                </small>
              </div>

              <div className="st-dossier-nav">
                <button
                  type="button"
                  className="st-bc-btn st-bc-btn--ghost"
                  onClick={() => stepPlayer(-1)}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>Anterior</span>
                </button>
                <span
                  style={{
                    fontFamily: 'var(--font-st-mono)',
                    fontSize: 'var(--ts-xs)',
                    color: 'var(--st-text-muted)',
                  }}
                >
                  {selectedIdx + 1} / {roster.length}
                </span>
                <button
                  type="button"
                  className="st-bc-btn st-bc-btn--ghost"
                  onClick={() => stepPlayer(1)}
                >
                  <span>Siguiente</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="st-bc-resp-strip">
                <span className="st-bc-resp-badge">
                  <ShieldCheck size={13} aria-hidden="true" />
                  {CAMPAIGN_META.responsibleGaming.badge}
                </span>
                <span>Límite de gasto configurable desde el registro.</span>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

export default PitchLineup;
