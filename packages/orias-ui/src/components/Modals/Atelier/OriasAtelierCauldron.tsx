import { useId, type CSSProperties } from 'react';
import {
  ORIAS_BACKGROUND_CATALOG,
  type OriasBackgroundStyle,
} from '../../../lib/utils/Backgrounds/background';
import {
  ORIAS_CLICK_EFFECT_CATALOG,
  ORIAS_CURSOR_TRAIL_CATALOG,
  ORIAS_TYPING_EFFECT_CATALOG,
  type OriasClickEffectSelection,
  type OriasCursorTrailSelection,
  type OriasTypingEffectSelection,
} from '../../../lib/utils/Effect/clickEffect';

export interface OriasAtelierCauldronProps {
  /** Active background style swirling inside the cauldron */
  backgroundStyle?: OriasBackgroundStyle | 'none';
  /** Active cursor trail swirling inside the cauldron */
  cursorTrail?: OriasCursorTrailSelection;
  /** Active click effect swirling inside the cauldron */
  clickEffect?: OriasClickEffectSelection;
  /** Active typing effect swirling inside the cauldron */
  typingEffect?: OriasTypingEffectSelection;
  /** Render pixel width/height (default 72) */
  size?: number;
  /** Whether the Atelier panel is currently open */
  open?: boolean;
  className?: string;
}

const CX = 50;
const CY = 58;
const R = 25.5;

function MiniStar({
  x,
  y,
  r,
  fill,
  stroke,
}: {
  x: number;
  y: number;
  r: number;
  fill: string;
  stroke?: string;
}) {
  const ir = r * 0.34;
  return (
    <path
      d={`M ${x} ${y - r} L ${x + ir} ${y - ir} L ${x + r} ${y} L ${x + ir} ${y + ir} L ${x} ${y + r} L ${x - ir} ${y + ir} L ${x - r} ${y} L ${x - ir} ${y - ir} Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? 0.65 : undefined}
      strokeLinejoin="round"
    />
  );
}

/**
 * Renders a bespoke miniature swirling vortex representation of each of the 12 Orias Backgrounds
 * inside the transparent glass cauldron belly.
 */
function BackgroundBrewLayer({
  styleId,
  swatches,
}: {
  styleId: OriasBackgroundStyle | 'none';
  swatches: readonly [string, string, string];
}) {
  const [c1, c2, c3] = swatches;

  if (styleId === 'none') {
    return (
      <g className="orias-cauldron-swirl-cw">
        <circle cx={CX} cy={CY} r={R} fill="none" />
        <path
          d="M 32 61 Q 44 54 55 60 T 70 57"
          stroke="#93D2FF"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <MiniStar x={42} y={53} r={3.2} fill="#FFD426" />
        <circle cx={59} cy={64} r={1.8} fill="#7C5AF0" opacity="0.5" />
      </g>
    );
  }

  return (
    <g className="orias-cauldron-swirl-cw">
      {/* Invisible bounding anchor guarantees exact center-pivot rotation in all browsers */}
      <circle cx={CX} cy={CY} r={R} fill="none" />

      {styleId === 'aurora-prism' && (
        <>
          <path
            d="M 27 56 Q 39 40 53 51 T 74 49 Q 66 72 48 68 T 27 56 Z"
            fill={c1}
            opacity="0.52"
          />
          <path
            d="M 30 65 Q 45 50 61 62 T 73 68 Q 55 80 35 72 Z"
            fill={c2}
            opacity="0.46"
          />
          <path
            d="M 38 44 Q 52 38 64 49 Q 54 57 42 52 Z"
            fill={c3}
            opacity="0.5"
          />
        </>
      )}

      {styleId === 'constellation-grid' && (
        <>
          <g stroke={c1} strokeWidth="0.9" opacity="0.65">
            <line x1={32} y1={42} x2={68} y2={42} />
            <line x1={28} y1={54} x2={72} y2={54} />
            <line x1={32} y1={66} x2={68} y2={66} />
            <line x1={38} y1={35} x2={38} y2={78} />
            <line x1={50} y1={33} x2={50} y2={82} />
            <line x1={62} y1={35} x2={62} y2={78} />
          </g>
          <MiniStar x={38} y={54} r={3.4} fill={c2} />
          <MiniStar x={62} y={42} r={3.2} fill="#FFD426" />
          <MiniStar x={50} y={66} r={3.6} fill={c1} />
        </>
      )}

      {styleId === 'starlight-drift' && (
        <>
          <MiniStar x={38} y={48} r={4.6} fill={c1} stroke="#1A1429" />
          <MiniStar x={62} y={50} r={3.8} fill={c2} />
          <MiniStar x={52} y={69} r={4.4} fill={c3} />
          <MiniStar x={36} y={66} r={3.1} fill={c2} />
          <MiniStar x={64} y={65} r={3.4} fill={c1} />
          <circle cx={49} cy={43} r={1.8} fill={c1} />
          <circle cx={47} cy={58} r={1.6} fill={c3} />
        </>
      )}

      {styleId === 'meteor-shower' && (
        <>
          <g strokeLinecap="round">
            <line x1={33} y1={45} x2={49} y2={55} stroke={c1} strokeWidth="2.4" />
            <circle cx={49} cy={55} r={2.2} fill="#FFD426" />
            <line x1={50} y1={40} x2={67} y2={50} stroke={c2} strokeWidth="2.2" />
            <circle cx={67} cy={50} r={2} fill="#FFFFFF" />
            <line x1={35} y1={63} x2={53} y2={73} stroke={c3} strokeWidth="2.3" />
            <circle cx={53} cy={73} r={2.2} fill={c1} />
            <line x1={53} y1={59} x2={68} y2={67} stroke={c1} strokeWidth="1.8" />
          </g>
        </>
      )}

      {styleId === 'astrolabe-rings' && (
        <>
          <circle cx={CX} cy={CY} r={18} fill="none" stroke={c1} strokeWidth="1.5" strokeDasharray="5 3" />
          <circle cx={CX} cy={CY} r={11.5} fill="none" stroke={c2} strokeWidth="1.4" />
          <circle cx={CX} cy={CY} r={5.5} fill="none" stroke={c3} strokeWidth="1.3" />
          <circle cx={CX + 18} cy={CY} r={2.8} fill={c3} stroke="#1A1429" strokeWidth="0.7" />
          <circle cx={CX - 11.5} cy={CY} r={2.4} fill={c2} />
          <MiniStar x={CX} y={CY - 18} r={3.2} fill={c1} />
        </>
      )}

      {styleId === 'prism-bokeh' && (
        <>
          <circle cx={39} cy={51} r={7.5} fill={c1} opacity="0.45" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx={60} cy={52} r={6.5} fill={c2} opacity="0.5" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx={51} cy={68} r={8} fill={c3} opacity="0.42" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx={41} cy={67} r={4.5} fill={c2} opacity="0.55" />
          <circle cx={63} cy={65} r={4} fill={c1} opacity="0.6" />
        </>
      )}

      {styleId === 'crystal-caustics' && (
        <>
          <path
            d="M 27 52 Q 38 44 50 52 T 73 52"
            fill="none"
            stroke={c1}
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M 27 61 Q 39 53 51 61 T 73 61"
            fill="none"
            stroke={c2}
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path
            d="M 30 70 Q 42 63 53 70 T 70 70"
            fill="none"
            stroke={c3}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.72"
          />
        </>
      )}

      {styleId === 'arcane-rune-snow' && (
        <g fontFamily="serif" fontWeight="700" textAnchor="middle">
          <text x={39} y={52} fontSize="10" fill={c1}>☾</text>
          <text x={61} y={53} fontSize="10" fill={c3}>✦</text>
          <text x={49} y={70} fontSize="10" fill={c2}>◈</text>
          <text x={38} y={68} fontSize="8" fill={c3}>✧</text>
          <text x={62} y={67} fontSize="8.5" fill={c1}>❖</text>
        </g>
      )}

      {styleId === 'gravity-star-web' && (
        <>
          <g stroke={c2} strokeWidth="1.15" opacity="0.7">
            <line x1={38} y1={47} x2={61} y2={48} />
            <line x1={61} y1={48} x2={64} y2={66} />
            <line x1={64} y1={66} x2={41} y2={70} />
            <line x1={41} y1={70} x2={38} y2={47} />
            <line x1={38} y1={47} x2={50} y2={58} />
            <line x1={61} y1={48} x2={50} y2={58} />
            <line x1={64} y1={66} x2={50} y2={58} />
            <line x1={41} y1={70} x2={50} y2={58} />
          </g>
          <circle cx={50} cy={58} r={3.2} fill={c3} stroke="#1A1429" strokeWidth="0.7" />
          <circle cx={38} cy={47} r={2.3} fill={c1} />
          <circle cx={61} cy={48} r={2.3} fill={c2} />
          <circle cx={64} cy={66} r={2.3} fill={c1} />
          <circle cx={41} cy={70} r={2.3} fill={c3} />
        </>
      )}

      {styleId === 'celestial-ribbons' && (
        <>
          <path d="M30,50 Q42,42 52,50 T72,50" stroke={c1} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.88" />
          <path d="M28,59 Q40,67 52,59 T72,59" stroke={c2} strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.85" />
          <path d="M30,68 Q43,60 54,68 T72,68" stroke={c3} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.9" />
          <circle cx={49} cy={56} r={2} fill="#FFFFFF" />
        </>
      )}

      {styleId === 'firefly-cloudscape' && (
        <>
          <ellipse cx={42} cy={64} rx={12} ry={6.5} fill="#FFFFFF" opacity="0.72" />
          <ellipse cx={58} cy={62} rx={11} ry={6} fill={c2} opacity="0.52" />
          <circle cx={39} cy={51} r={2.4} fill={c1} />
          <circle cx={56} cy={47} r={2.8} fill={c1} />
          <circle cx={63} cy={62} r={2.2} fill={c1} />
          <circle cx={46} cy={67} r={2.5} fill={c3} />
          <circle cx={51} cy={56} r={2} fill={c1} />
        </>
      )}

      {styleId === 'spell-bloom' && (
        <>
          {Array.from({ length: 6 }).map((_, i) => {
            const deg = i * 60;
            return (
              <path
                key={i}
                d={`M ${CX} ${CY - 2} Q ${CX + 5} ${CY - 10} ${CX} ${CY - 16} Q ${CX - 5} ${CY - 10} ${CX} ${CY - 2} Z`}
                fill={i % 2 === 0 ? c1 : c3}
                opacity="0.7"
                stroke="#1A1429"
                strokeWidth="0.6"
                transform={`rotate(${deg} ${CX} ${CY})`}
              />
            );
          })}
          <circle cx={CX} cy={CY} r={3.5} fill={c2} stroke="#1A1429" strokeWidth="0.7" />
        </>
      )}
    </g>
  );
}

/**
 * Counter-rotating miniature Cursor Trail vortex layered inside the cauldron.
 */
function CursorTrailBrewLayer({ styleId }: { styleId: OriasCursorTrailSelection }) {
  if (styleId === 'none') return null;

  return (
    <g className="orias-cauldron-swirl-ccw">
      <circle cx={CX} cy={CY} r={R} fill="none" />

      {styleId === 'comet-ribbon' && (
        <>
          <path
            d="M 33 58 A 17 17 0 0 1 65 49"
            fill="none"
            stroke="#5227CC"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          <path
            d="M 41 44 A 17 17 0 0 1 66 54"
            fill="none"
            stroke="#49A6F2"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx={66} cy={54} r={3.2} fill="#FFD426" stroke="#1A1429" strokeWidth="0.8" />
        </>
      )}

      {styleId === 'stardust-sprinkle' && (
        <>
          <MiniStar x={50} y={40} r={3.6} fill="#FFD426" stroke="#1A1429" />
          <MiniStar x={65} y={53} r={2.9} fill="#93D2FF" />
          <MiniStar x={59} y={70} r={3.2} fill="#7C5AF0" />
          <MiniStar x={36} y={66} r={2.7} fill="#FFD426" />
          <MiniStar x={35} y={48} r={2.4} fill="#49A6F2" />
        </>
      )}

      {styleId === 'bubble-beads' && (
        <>
          <circle cx={50} cy={41} r={3.6} fill="#93D2FF" fillOpacity="0.65" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx={65} cy={58} r={3} fill="#FFD426" fillOpacity="0.65" stroke="#FFFFFF" strokeWidth="0.9" />
          <circle cx={43} cy={72} r={3.4} fill="#7C5AF0" fillOpacity="0.58" stroke="#FFFFFF" strokeWidth="0.9" />
          <circle cx={34} cy={53} r={2.5} fill="#49A6F2" fillOpacity="0.7" stroke="#FFFFFF" strokeWidth="0.8" />
        </>
      )}

      {styleId === 'constellation-thread' && (
        <>
          <polyline
            points="35,54 46,42 63,49 60,68 41,70"
            fill="none"
            stroke="#5227CC"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={35} cy={54} r={2.1} fill="#FFD426" />
          <circle cx={46} cy={42} r={2.3} fill="#49A6F2" />
          <circle cx={63} cy={49} r={2.3} fill="#FFD426" />
          <circle cx={60} cy={68} r={2.1} fill="#5227CC" />
          <circle cx={41} cy={70} r={2} fill="#93D2FF" />
        </>
      )}

      {styleId === 'prism-triangles' && (
        <>
          <polygon points="50,38 54,45 46,45" fill="#7C5AF0" stroke="#FFFFFF" strokeWidth="0.7" />
          <polygon points="65,55 69,62 61,62" fill="#49A6F2" stroke="#FFFFFF" strokeWidth="0.7" />
          <polygon points="41,66 45,73 37,73" fill="#FFD426" stroke="#1A1429" strokeWidth="0.6" />
        </>
      )}

      {styleId === 'arcane-runes-trail' && (
        <g fontFamily="serif" fontWeight="800" textAnchor="middle">
          <text x={50} y={44} fontSize="9.5" fill="#5227CC">☾</text>
          <text x={65} y={62} fontSize="9" fill="#FFD426" stroke="#1A1429" strokeWidth="0.25">✦</text>
          <text x={37} y={65} fontSize="9" fill="#49A6F2">◈</text>
        </g>
      )}
    </g>
  );
}

/**
 * Brisk swirling miniature Click FX sparks in the core of the cauldron.
 */
function ClickFxBrewLayer({ styleId }: { styleId: OriasClickEffectSelection }) {
  if (styleId === 'none') return null;

  return (
    <g className="orias-cauldron-swirl-fast">
      <circle cx={CX} cy={CY} r={R} fill="none" />

      {styleId === 'starlight-burst' && (
        <>
          <MiniStar x={50} y={58} r={6.2} fill="#FFD426" stroke="#1A1429" />
          <MiniStar x={58} y={50} r={3} fill="#49A6F2" />
          <MiniStar x={42} y={65} r={2.8} fill="#5227CC" />
        </>
      )}

      {styleId === 'prism-ripple' && (
        <>
          <circle cx={CX} cy={CY} r={10} fill="none" stroke="#49A6F2" strokeWidth="1.6" className="orias-cauldron-pulse" />
          <circle cx={CX} cy={CY} r={16} fill="none" stroke="#7C5AF0" strokeWidth="1.2" opacity="0.7" />
        </>
      )}

      {styleId === 'arcane-rune' && (
        <>
          <circle cx={CX} cy={CY} r={11} fill="none" stroke="#5227CC" strokeWidth="1.4" strokeDasharray="3 2.5" />
          <polygon
            points="50,48 58.5,63 41.5,63"
            fill="none"
            stroke="#FFD426"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </>
      )}

      {styleId === 'crystal-shards' && (
        <>
          <polygon points="50,46 53.5,52 50,58 46.5,52" fill="#49A6F2" stroke="#1A1429" strokeWidth="0.65" />
          <polygon points="60,56 63.5,61 60,66 56.5,61" fill="#FFD426" stroke="#1A1429" strokeWidth="0.65" />
          <polygon points="40,57 43.5,62 40,67 36.5,62" fill="#7C5AF0" stroke="#1A1429" strokeWidth="0.65" />
        </>
      )}

      {styleId === 'comet-sparks' && (
        <>
          <path d="M 42 50 Q 50 45 58 51" fill="none" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx={58} cy={51} r={2.4} fill="#FFFFFF" stroke="#5227CC" strokeWidth="0.9" />
          <path d="M 58 66 Q 50 71 42 65" fill="none" stroke="#49A6F2" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={42} cy={65} r={2.1} fill="#FFD426" />
        </>
      )}

      {styleId === 'aurora-bloom' && (
        <>
          <circle cx={CX} cy={CY} r={13} fill="#93D2FF" opacity="0.32" className="orias-cauldron-pulse" />
          <MiniStar x={50} y={58} r={4.5} fill="#FFD426" />
        </>
      )}
    </g>
  );
}

/**
 * Miniature Typing FX orbiting symbols inside the transparent cauldron.
 */
function TypingFxBrewLayer({ styleId }: { styleId: OriasTypingEffectSelection }) {
  if (styleId === 'none') return null;

  return (
    <g className="orias-cauldron-swirl-ccw" style={{ animationDuration: '5.8s' }}>
      <circle cx={CX} cy={CY} r={R} fill="none" />

      {styleId === 'sparkle-caret' && (
        <>
          <rect x={57} y={44} width={2.4} height={9} rx={1.2} fill="#5227CC" />
          <MiniStar x={58.2} y={43} r={3.1} fill="#FFD426" stroke="#1A1429" />
          <rect x={39} y={62} width={2.2} height={8} rx={1.1} fill="#49A6F2" />
        </>
      )}

      {styleId === 'floating-echo' && (
        <g fontFamily="var(--font-mono, monospace)" fontWeight="800" textAnchor="middle">
          <text x={59} y={51} fontSize="9.5" fill="#5227CC">A</text>
          <text x={40} y={66} fontSize="8.5" fill="#FFD426" stroke="#1A1429" strokeWidth="0.3">a</text>
        </g>
      )}

      {styleId === 'prism-keystroke' && (
        <>
          <rect x={55} y={45} width={7} height={7} rx={2} fill="#FFFFFF" stroke="#49A6F2" strokeWidth="1.3" />
          <rect x={37} y={61} width={6.5} height={6.5} rx={2} fill="#FFF7D1" stroke="#5227CC" strokeWidth="1.2" />
        </>
      )}

      {styleId === 'comet-typing' && (
        <>
          <path d="M 38 48 L 47 43" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={47} cy={43} r={2.2} fill="#5227CC" />
          <path d="M 62 67 L 53 72" stroke="#49A6F2" strokeWidth="2" strokeLinecap="round" />
          <circle cx={53} cy={72} r={2} fill="#FFD426" />
        </>
      )}
    </g>
  );
}

/**
 * OriasAtelierCauldron — Sacred & Playful Transparent Glass Magic Cauldron SVG
 * Visually brews and swirls whichever Background, Cursor Trail, Click FX, and Typing FX are active!
 */
export function OriasAtelierCauldron({
  backgroundStyle = 'none',
  cursorTrail = 'none',
  clickEffect = 'none',
  typingEffect = 'none',
  size = 72,
  open = false,
  className = '',
}: OriasAtelierCauldronProps) {
  const uid = useId().replace(/:/g, '');

  const bgMeta = ORIAS_BACKGROUND_CATALOG.find((b) => b.id === backgroundStyle);
  const trailMeta = ORIAS_CURSOR_TRAIL_CATALOG.find((c) => c.id === cursorTrail);
  const clickMeta = ORIAS_CLICK_EFFECT_CATALOG.find((c) => c.id === clickEffect);
  const typingMeta = ORIAS_TYPING_EFFECT_CATALOG.find((t) => t.id === typingEffect);

  const primarySwatches: readonly [string, string, string] =
    bgMeta?.swatches ??
    trailMeta?.swatches ??
    clickMeta?.swatches ??
    typingMeta?.swatches ?? ['#7C5AF0', '#49A6F2', '#FFD426'];

  const isBrewing = Boolean(bgMeta || trailMeta || clickMeta || typingMeta);
  const steamColorA = primarySwatches[2] || '#FFD426';
  const steamColorB = primarySwatches[1] || '#49A6F2';
  const steamColorC = primarySwatches[0] || '#7C5AF0';

  return (
    <svg
      width={size}
      height={Math.round(size * 1.04)}
      viewBox="0 0 100 104"
      fill="none"
      aria-hidden="true"
      className={`block overflow-visible select-none ${className}`}
    >
      <defs>
        {/* Strict circular interior clip for the transparent glass cauldron belly */}
        <clipPath id={`${uid}-belly-clip`}>
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>

        {/* Soft Sculpted Crystal Rim Gradient */}
        <linearGradient id={`${uid}-crystal-rim`} x1="20" y1="28" x2="80" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6E42EE" />
          <stop offset="52%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>

        {/* Translucent crystal glass base fill */}
        <radialGradient id={`${uid}-glass-bg`} cx="42%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="55%" stopColor={primarySwatches[1]} stopOpacity={isBrewing ? '0.24' : '0.14'} />
          <stop offset="100%" stopColor={primarySwatches[0]} stopOpacity={isBrewing ? '0.38' : '0.22'} />
        </radialGradient>

        {/* Sacred Amethyst-Indigo metal gradient for collar & tripod */}
        <linearGradient id={`${uid}-sacred-metal`} x1="20" y1="24" x2="80" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D42EC" />
          <stop offset="52%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#2F1280" />
        </linearGradient>

        {/* Citrine Sacred Gold gradient */}
        <linearGradient id={`${uid}-sacred-gold`} x1="26" y1="22" x2="74" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF099" />
          <stop offset="50%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#E5A800" />
        </linearGradient>

        {/* Glowing liquid mouth meniscus gradient */}
        <linearGradient id={`${uid}-meniscus`} x1="28" y1="30" x2="72" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={primarySwatches[0]} stopOpacity="0.72" />
          <stop offset="50%" stopColor={primarySwatches[1]} stopOpacity="0.78" />
          <stop offset="100%" stopColor={primarySwatches[2]} stopOpacity="0.82" />
        </linearGradient>

        {/* Soft ambient aura glow behind cauldron */}
        <radialGradient id={`${uid}-aura`} cx="50%" cy="56%" r="50%">
          <stop offset="0%" stopColor={primarySwatches[2]} stopOpacity={isBrewing || open ? '0.42' : '0.22'} />
          <stop offset="55%" stopColor={primarySwatches[1]} stopOpacity={isBrewing || open ? '0.26' : '0.12'} />
          <stop offset="100%" stopColor={primarySwatches[0]} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. AMBIENT SACRED AURA & GROUND CONTACT SHADOW */}
      <circle cx={CX} cy={CY} r={42} fill={`url(#${uid}-aura)`} />
      <ellipse
        cx={CX}
        cy={93}
        rx={25}
        ry={5}
        fill={isBrewing ? 'rgba(82, 39, 204, 0.28)' : 'rgba(26, 20, 41, 0.18)'}
      />

      {/* 2. ROTATING SACRED CELESTIAL HALO RING BEHIND CAULDRON */}
      <g className="orias-cauldron-halo-spin" opacity={isBrewing || open ? 0.92 : 0.55}>
        <circle
          cx={CX}
          cy={CY}
          r={35.5}
          stroke="#7C5AF0"
          strokeWidth="1.2"
          strokeDasharray="3.5 5.5"
        />
        <MiniStar x={CX} y={CY - 35.5} r={3.6} fill="#FFD426" stroke="#1A1429" />
        <MiniStar x={CX + 35.5} y={CY} r={2.8} fill="#49A6F2" />
        <MiniStar x={CX - 35.5} y={CY} r={2.8} fill="#93D2FF" />
      </g>

      {/* 3. RISING MAGICAL VAPOR & BUBBLES OUT OF THE CAULDRON MOUTH */}
      <g aria-hidden="true">
        <g
          className="orias-cauldron-steam"
          style={{ '--steam-x': '-5px', animationDelay: '0ms' } as CSSProperties}
        >
          <MiniStar x={43} y={20} r={isBrewing ? 4.4 : 3.2} fill={steamColorA} stroke="#1A1429" />
        </g>
        <g
          className="orias-cauldron-steam"
          style={{ '--steam-x': '6px', animationDelay: '780ms' } as CSSProperties}
        >
          <circle
            cx={56}
            cy={21}
            r={isBrewing ? 3.2 : 2.3}
            fill={steamColorB}
            fillOpacity="0.82"
            stroke="#FFFFFF"
            strokeWidth="0.9"
          />
        </g>
        <g
          className="orias-cauldron-steam"
          style={{ '--steam-x': '0px', animationDelay: '1520ms' } as CSSProperties}
        >
          <MiniStar x={50} y={17} r={isBrewing ? 3.4 : 2.5} fill={steamColorC} />
        </g>
      </g>

      {/* 4. PLAYFUL SACRED CAULDRON VESSEL GROUP */}
      <g className="orias-cauldron-vessel-bob">
        {/* Sculpted Crystal-Amethyst Tripod Feet */}
        <path
          d="M 30 76 C 26 82 26 89 31 90 C 35 90 37 85 39 81 Z"
          fill={`url(#${uid}-sacred-metal)`}
          stroke="#4620B3"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M 70 76 C 74 82 74 89 69 90 C 65 90 63 85 61 81 Z"
          fill={`url(#${uid}-sacred-metal)`}
          stroke="#4620B3"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Center Brushed-Gold Pedestal */}
        <path
          d="M 44 82 L 56 82 L 53.5 91 Q 50 93 46.5 91 Z"
          fill={`url(#${uid}-sacred-gold)`}
          stroke="#D69E00"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Twin Brushed-Gold Side Ring Handles */}
        <circle
          cx={21}
          cy={50}
          r={5.5}
          fill="none"
          stroke={`url(#${uid}-sacred-gold)`}
          strokeWidth="3"
        />
        <circle cx={21} cy={50} r={6.8} fill="none" stroke="#E0AA00" strokeOpacity="0.65" strokeWidth="0.9" />

        <circle
          cx={79}
          cy={50}
          r={5.5}
          fill="none"
          stroke={`url(#${uid}-sacred-gold)`}
          strokeWidth="3"
        />
        <circle cx={79} cy={50} r={6.8} fill="none" stroke="#E0AA00" strokeOpacity="0.65" strokeWidth="0.9" />

        {/* Back Glass Fill (Translucent Crystal Belly) */}
        <circle cx={CX} cy={CY} r={R + 0.5} fill={`url(#${uid}-glass-bg)`} />

        {/* === LIVE SWIRLING BREW INSIDE TRANSPARENT GLASS BELLY === */}
        <g clipPath={`url(#${uid}-belly-clip)`}>
          {/* 1. Active Background Swirling Vortex */}
          <BackgroundBrewLayer styleId={backgroundStyle} swatches={primarySwatches} />

          {/* 2. Active Cursor Trail Counter-Swirl */}
          <CursorTrailBrewLayer styleId={cursorTrail} />

          {/* 3. Active Click FX Brisk Core Sparks */}
          <ClickFxBrewLayer styleId={clickEffect} />

          {/* 4. Active Typing FX Orbiting Symbols */}
          <TypingFxBrewLayer styleId={typingEffect} />

          {/* Subtle curved potion meniscus shadow right below the collar */}
          <ellipse cx={CX} cy={35} rx={21} ry={4.5} fill="#FFFFFF" opacity="0.34" />
        </g>

        {/* === FRONT TRANSPARENT GLASS DOME REFLECTIONS & CONTOUR === */}
        {/* Inner translucent glass rim highlight */}
        <circle
          cx={CX}
          cy={CY}
          r={R - 0.8}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.78"
          strokeWidth="1.7"
        />
        {/* Crisp Playful Top-Left Glass Crescent Reflection */}
        <path
          d="M 29.5 52 C 30.5 43.5 36.5 38 43.5 36.5"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.92"
        />
        <circle cx={29.5} cy={57.5} r={1.8} fill="#FFFFFF" opacity="0.88" />
        {/* Bottom-Right Caustic Glass Rim Reflection */}
        <path
          d="M 61 78.5 C 66.5 76 70.5 71 72 65"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Luminous 3-Color Prism Glass Rim around the Transparent Crystal Sphere */}
        <circle
          cx={CX}
          cy={CY}
          r={R + 0.9}
          fill="none"
          stroke={`url(#${uid}-crystal-rim)`}
          strokeWidth="1.9"
        />

        {/* Decorative Brushed-Gold Waistband Arc across lower glass */}
        <path
          d="M 27 68 Q 50 76 73 68"
          fill="none"
          stroke={`url(#${uid}-sacred-gold)`}
          strokeWidth="1.9"
          strokeLinecap="round"
          opacity="0.92"
        />
        <MiniStar x={50} y={72} r={3.6} fill="#FFD426" stroke="#D69E00" />

        {/* === SCULPTED AMETHYST COLLAR & OPEN MOUTH RIM === */}
        <path
          d="M 31 32 L 69 32 L 66 39.5 Q 50 43.5 34 39.5 Z"
          fill={`url(#${uid}-sacred-metal)`}
          stroke="#4620B3"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <MiniStar x={50} y={37.8} r={3.3} fill="#FFD426" stroke="#D69E00" />
        <circle cx={39.5} cy={36.8} r={1.5} fill="#93D2FF" />
        <circle cx={60.5} cy={36.8} r={1.5} fill="#93D2FF" />

        {/* 3D Open Cauldron Lip */}
        <ellipse
          cx={CX}
          cy={31}
          rx={21.5}
          ry={5.6}
          fill={`url(#${uid}-sacred-gold)`}
          stroke="#D69E00"
          strokeWidth="1.2"
        />
        {/* Glowing Swirling Meniscus Opening Inside the Mouth */}
        <ellipse
          cx={CX}
          cy={31}
          rx={16.5}
          ry={3.3}
          fill={`url(#${uid}-meniscus)`}
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="0.9"
        />
        {/* Bright Sparkle Glint on Rim */}
        <ellipse cx={42} cy={30.4} rx={4.5} ry={1.1} fill="#FFFFFF" opacity="0.82" />
      </g>
    </svg>
  );
}
