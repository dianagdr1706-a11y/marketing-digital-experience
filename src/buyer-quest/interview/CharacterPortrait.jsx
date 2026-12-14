import { useMotion } from '../../lib/motion.jsx';
import './interview.css';

const EXPRESSION_LABELS = {
  comoda: 'Cómoda',
  dudosa: 'Dudosa',
  entusiasmada: 'Entusiasmada',
  evasiva: 'Evasiva',
};

const DEFAULT_PALETTE = {
  skin: '#d9a98b',
  hair: '#3a2920',
  outfit: '#0f3466',
  accent: '#d4a437',
  accessory: 'libreta-estrategia',
};

export function CharacterPortrait({
  character,
  expression = 'comoda',
  size = 112,
  showCaption = false,
}) {
  const { reducedMotion } = useMotion();
  const palette = { ...DEFAULT_PALETTE, ...character?.avatarPalette };
  const safeExpression = EXPRESSION_LABELS[expression] ? expression : 'comoda';
  const name = character?.name || 'Entrevistado';
  const acc = palette.accessory || 'libreta-estrategia';

  const isLongHair =
    acc === 'lentes-editorial' || acc === 'aretes-perla' || acc === 'tote-canvas';

  // Transform values for smooth GPU-only expression transitions
  const headTransform =
    safeExpression === 'evasiva'
      ? 'translate(-2px, 1px) rotate(-2.5deg)'
      : safeExpression === 'entusiasmada'
        ? 'translate(0px, -2px) rotate(1deg)'
        : safeExpression === 'dudosa'
          ? 'translate(1px, 0px) rotate(2deg)'
          : 'translate(0px, 0px) rotate(0deg)';

  const pupilTransform =
    safeExpression === 'evasiva'
      ? 'translate(-3px, 1px)'
      : safeExpression === 'dudosa'
        ? 'translate(2px, -1px)'
        : 'translate(0px, 0px)';

  const leftBrowTransform =
    safeExpression === 'dudosa'
      ? 'translate(0px, -3px) rotate(-10deg)'
      : safeExpression === 'entusiasmada'
        ? 'translate(0px, -2.5px)'
        : safeExpression === 'evasiva'
          ? 'translate(0px, 1.5px) rotate(6deg)'
          : 'translate(0px, 0px)';

  const rightBrowTransform =
    safeExpression === 'dudosa'
      ? 'translate(0px, 1px) rotate(8deg)'
      : safeExpression === 'entusiasmada'
        ? 'translate(0px, -2.5px)'
        : safeExpression === 'evasiva'
          ? 'translate(0px, 1.5px) rotate(-6deg)'
          : 'translate(0px, 0px)';

  const partStyle = reducedMotion ? { transition: 'none' } : undefined;

  return (
    <div className="bqi-portrait" style={{ width: size + 10 }}>
      <div className="bqi-portrait__frame">
        <svg
          className="bqi-portrait__svg"
          width={size}
          height={size}
          viewBox="0 0 120 120"
          role="img"
          aria-label={`Retrato ilustrado de ${name}, expresión ${EXPRESSION_LABELS[safeExpression].toLowerCase()}`}
        >
          {/* Editorial paper backdrop with subtle ink lines */}
          <rect x="0" y="0" width="120" height="120" fill="#f7f3eb" />
          <line x1="0" y1="24" x2="120" y2="24" stroke="#d8cebd" strokeWidth="0.7" />
          <line x1="0" y1="48" x2="120" y2="48" stroke="#d8cebd" strokeWidth="0.7" />
          <line x1="0" y1="72" x2="120" y2="72" stroke="#d8cebd" strokeWidth="0.7" />
          <line x1="0" y1="96" x2="120" y2="96" stroke="#d8cebd" strokeWidth="0.7" />

          {/* Soft accent editorial circle behind head */}
          <circle cx="60" cy="56" r="38" fill={palette.accent} opacity="0.22" />

          {/* Enthusiasm ink-spark accents */}
          <g
            className="bqi-portrait__part"
            style={{
              ...partStyle,
              opacity: safeExpression === 'entusiasmada' ? 1 : 0,
              transform: safeExpression === 'entusiasmada' ? 'scale(1)' : 'scale(0.7)',
            }}
          >
            <line x1="16" y1="26" x2="24" y2="30" stroke="#9c7422" strokeWidth="2" strokeLinecap="round" />
            <line x1="20" y1="16" x2="25" y2="22" stroke="#9c7422" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="104" y1="26" x2="96" y2="30" stroke="#9c7422" strokeWidth="2" strokeLinecap="round" />
            <line x1="100" y1="16" x2="95" y2="22" stroke="#9c7422" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* Doubt subtle margin marks */}
          <g
            className="bqi-portrait__part"
            style={{
              ...partStyle,
              opacity: safeExpression === 'dudosa' ? 0.9 : 0,
              transform: safeExpression === 'dudosa' ? 'translateY(0)' : 'translateY(4px)',
            }}
          >
            <path
              d="M95 22 C95 17 103 17 103 22 C103 25 99 26 99 29"
              fill="none"
              stroke="#b8242a"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="99" cy="34" r="1.4" fill="#b8242a" />
          </g>

          {/* Shoulders & outfit */}
          <path
            d="M18 122 C20 96 36 88 60 88 C84 88 100 96 102 122 Z"
            fill={palette.outfit}
            stroke="#1d1a16"
            strokeWidth="1.8"
          />
          {/* Collar / scarf accent */}
          <path
            d="M46 89 L60 103 L74 89"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Outfit-level accessories */}
          {acc === 'tote-canvas' && (
            <path
              d="M34 92 L29 120"
              stroke="#efe9dc"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}
          {acc === 'camisa-cuello' && (
            <g>
              <polygon points="48,88 60,99 54,104 44,93" fill="#fcfaf5" stroke="#1d1a16" strokeWidth="1.2" />
              <polygon points="72,88 60,99 66,104 76,93" fill="#fcfaf5" stroke="#1d1a16" strokeWidth="1.2" />
            </g>
          )}
          {acc === 'taza-ceramica' && (
            <g transform="translate(80 94)">
              <rect x="0" y="6" width="18" height="16" rx="3" fill="#fcfaf5" stroke="#1d1a16" strokeWidth="1.5" />
              <path d="M18 9 C24 9 24 18 18 18" fill="none" stroke="#1d1a16" strokeWidth="1.5" />
              <path d="M5 3 C5 0 8 0 8 -2" fill="none" stroke="#5c5449" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M11 3 C11 0 14 0 14 -2" fill="none" stroke="#5c5449" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          )}

          {/* Neck */}
          <rect
            x="52"
            y="74"
            width="16"
            height="18"
            rx="6"
            fill={palette.skin}
            stroke="#1d1a16"
            strokeWidth="1.6"
          />

          {/* Animated Head Group */}
          <g
            className="bqi-portrait__part"
            style={{ ...partStyle, transform: headTransform }}
          >
            {/* Back hair for longer styles */}
            {isLongHair && (
              <path
                d="M30 48 C28 72 32 88 40 90 L80 90 C88 88 92 72 90 48 C88 26 76 18 60 18 C44 18 32 26 30 48 Z"
                fill={palette.hair}
                stroke="#1d1a16"
                strokeWidth="1.6"
              />
            )}

            {/* Ears */}
            <circle cx="34" cy="56" r="5" fill={palette.skin} stroke="#1d1a16" strokeWidth="1.5" />
            <circle cx="86" cy="56" r="5" fill={palette.skin} stroke="#1d1a16" strokeWidth="1.5" />

            {/* Pearl earrings */}
            {acc === 'aretes-perla' && (
              <g>
                <circle cx="34" cy="62" r="3" fill="#fcfaf5" stroke="#1d1a16" strokeWidth="1.2" />
                <circle cx="86" cy="62" r="3" fill="#fcfaf5" stroke="#1d1a16" strokeWidth="1.2" />
              </g>
            )}

            {/* Face */}
            <path
              d="M36 48 C36 30 46 23 60 23 C74 23 84 30 84 48 C84 68 74 80 60 80 C46 80 36 68 36 48 Z"
              fill={palette.skin}
              stroke="#1d1a16"
              strokeWidth="1.8"
            />

            {/* Hair crown / bangs */}
            <path
              d={
                isLongHair
                  ? 'M34 48 C35 28 45 19 60 19 C75 19 85 28 86 48 C81 36 72 32 60 33 C48 34 40 37 34 48 Z'
                  : 'M35 46 C35 26 46 18 61 18 C75 18 85 27 85 45 C79 34 69 30 58 31 C47 32 41 36 35 46 Z'
              }
              fill={palette.hair}
              stroke="#1d1a16"
              strokeWidth="1.6"
            />

            {/* Soft cheek warmth (stronger when entusiasmada) */}
            <g
              className="bqi-portrait__part"
              style={{
                ...partStyle,
                opacity: safeExpression === 'entusiasmada' ? 0.36 : 0.16,
              }}
            >
              <ellipse cx="44" cy="61" rx="5.5" ry="3" fill="#b8242a" />
              <ellipse cx="76" cy="61" rx="5.5" ry="3" fill="#b8242a" />
            </g>

            {/* Eyebrows */}
            <path
              className="bqi-portrait__part"
              style={{ ...partStyle, transform: leftBrowTransform }}
              d="M43 45 Q49 42 54 45"
              fill="none"
              stroke="#1d1a16"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              className="bqi-portrait__part"
              style={{ ...partStyle, transform: rightBrowTransform }}
              d="M66 45 Q71 42 77 45"
              fill="none"
              stroke="#1d1a16"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Eyes */}
            <ellipse cx="49" cy="52" rx="4.2" ry="3.4" fill="#fcfaf5" stroke="#1d1a16" strokeWidth="1.2" />
            <ellipse cx="71" cy="52" rx="4.2" ry="3.4" fill="#fcfaf5" stroke="#1d1a16" strokeWidth="1.2" />
            <g
              className="bqi-portrait__part"
              style={{ ...partStyle, transform: pupilTransform }}
            >
              <circle cx="49" cy="52" r="2.1" fill="#1d1a16" />
              <circle cx="71" cy="52" r="2.1" fill="#1d1a16" />
              <circle cx="49.8" cy="51.2" r="0.6" fill="#fcfaf5" />
              <circle cx="71.8" cy="51.2" r="0.6" fill="#fcfaf5" />
            </g>

            {/* Nose */}
            <path
              d="M60 51 L58.5 59 Q60 60.5 62 59.5"
              fill="none"
              stroke="#1d1a16"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Mouth states (smooth opacity crossfade) */}
            <path
              className="bqi-portrait__part"
              style={{ ...partStyle, opacity: safeExpression === 'comoda' ? 1 : 0 }}
              d="M52 67 Q60 72 68 67"
              fill="none"
              stroke="#1d1a16"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              className="bqi-portrait__part"
              style={{ ...partStyle, opacity: safeExpression === 'entusiasmada' ? 1 : 0 }}
              d="M50 65 Q60 75 70 65 Z"
              fill="#fcfaf5"
              stroke="#1d1a16"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              className="bqi-portrait__part"
              style={{ ...partStyle, opacity: safeExpression === 'dudosa' ? 1 : 0 }}
              d="M53 69 Q57 66.5 61 69 T67 68"
              fill="none"
              stroke="#1d1a16"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              className="bqi-portrait__part"
              style={{ ...partStyle, opacity: safeExpression === 'evasiva' ? 1 : 0 }}
              d="M54 69 L65 68"
              fill="none"
              stroke="#1d1a16"
              strokeWidth="1.9"
              strokeLinecap="round"
            />

            {/* Editorial glasses (Gabriela) */}
            {acc === 'lentes-editorial' && (
              <g>
                <rect
                  x="41"
                  y="46.5"
                  width="16"
                  height="11.5"
                  rx="4"
                  fill="none"
                  stroke="#1d1a16"
                  strokeWidth="1.8"
                />
                <rect
                  x="63"
                  y="46.5"
                  width="16"
                  height="11.5"
                  rx="4"
                  fill="none"
                  stroke="#1d1a16"
                  strokeWidth="1.8"
                />
                <line x1="57" y1="51.5" x2="63" y2="51.5" stroke={palette.accent} strokeWidth="2" />
              </g>
            )}

            {/* Studio headphones (Axel) */}
            {acc === 'audifonos-estudio' && (
              <g>
                <path
                  d="M31 53 C31 24 44 15 60 15 C76 15 89 24 89 53"
                  fill="none"
                  stroke="#1d1a16"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <rect x="27" y="47" width="7" height="16" rx="3" fill={palette.accent} stroke="#1d1a16" strokeWidth="1.5" />
                <rect x="86" y="47" width="7" height="16" rx="3" fill={palette.accent} stroke="#1d1a16" strokeWidth="1.5" />
              </g>
            )}
          </g>
        </svg>
      </div>
      {showCaption && (
        <span className="bqi-portrait__caption">
          {EXPRESSION_LABELS[safeExpression]}
        </span>
      )}
    </div>
  );
}

export default CharacterPortrait;
