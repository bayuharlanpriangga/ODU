import { useId } from 'react';
import type { OriasBackgroundStyle } from '../../../lib/utils/Backgrounds/background';
import type {
  OriasClickEffectStyle,
  OriasCursorTrailStyle,
  OriasTypingEffectStyle,
} from '../../../lib/utils/Effect/clickEffect';

/* ============================================================================
 * Miniature Live Visual Previews for OriasAtelierPanel Cards
 * Lightweight pure SVG + subtle CSS motion so all cards stay silky 60fps.
 * ============================================================================ */

function Star4({
  cx,
  cy,
  r,
  fill,
  opacity = 1,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  opacity?: number;
}) {
  const ir = r * 0.28;
  return (
    <path
      d={`M ${cx} ${cy - r} Q ${cx + ir} ${cy - ir} ${cx + r} ${cy} Q ${cx + ir} ${cy + ir} ${cx} ${cy + r} Q ${cx - ir} ${cy + ir} ${cx - r} ${cy} Q ${cx - ir} ${cy - ir} ${cx} ${cy - r} Z`}
      fill={fill}
      fillOpacity={opacity}
    />
  );
}

/** 1. Background Mini-Canvas Preview (12 Styles) */
export function AtelierBackgroundPreview({ variant }: { variant: OriasBackgroundStyle }) {
  const uid = useId().replace(/:/g, '');
  const aurId = `at-bg-aur-${uid}`;
  const met1Id = `at-bg-met1-${uid}`;
  const met2Id = `at-bg-met2-${uid}`;

  return (
    <div className="relative h-12 w-full rounded-[10px] overflow-hidden border border-[#DDE6F7] bg-gradient-to-br from-[#F9F7FF] via-[#FFFFFF] to-[#F0F7FF] shadow-[inset_0_1px_2px_rgba(82,39,204,0.06)]">
      <svg
        viewBox="0 0 120 48"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        {variant === 'aurora-prism' && (
          <>
            <defs>
              <linearGradient id={aurId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.85" />
                <stop offset="52%" stopColor="#7C5AF0" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#FFD426" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path
              d="M-6 34 C 24 8, 54 44, 86 16 C 102 4, 114 14, 126 10 L 126 52 L -6 52 Z"
              fill={`url(#${aurId})`}
              fillOpacity="0.48"
            />
            <path
              d="M-6 22 C 26 40, 56 6, 92 26 C 106 34, 116 24, 126 20"
              fill="none"
              stroke={`url(#${aurId})`}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <Star4 cx={26} cy={13} r={3.4} fill="#FFD426" />
            <Star4 cx={94} cy={12} r={2.8} fill="#7C5AF0" />
          </>
        )}

        {variant === 'constellation-grid' && (
          <>
            <path
              d="M12 0 Q 28 24 12 48 M36 0 Q 48 24 36 48 M60 0 Q 60 24 60 48 M84 0 Q 72 24 84 48 M108 0 Q 92 24 108 48"
              stroke="#49A6F2"
              strokeOpacity="0.35"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M0 12 Q 60 20 120 12 M0 24 Q 60 24 120 24 M0 36 Q 60 28 120 36"
              stroke="#5227CC"
              strokeOpacity="0.3"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="60" cy="24" r="10" fill="#93D2FF" fillOpacity="0.25" />
            <Star4 cx={60} cy={24} r={4.5} fill="#5227CC" />
            <circle cx="42" cy="18" r="2" fill="#FFD426" />
            <circle cx="78" cy="30" r="2" fill="#49A6F2" />
          </>
        )}

        {variant === 'starlight-drift' && (
          <>
            <rect width="120" height="48" fill="#F8F6FF" />
            <Star4 cx={20} cy={15} r={5} fill="#FFD426" />
            <Star4 cx={46} cy={32} r={3.8} fill="#5227CC" />
            <Star4 cx={66} cy={14} r={6} fill="#49A6F2" />
            <Star4 cx={94} cy={28} r={5.2} fill="#FFD426" />
            <Star4 cx={108} cy={11} r={3.2} fill="#7C5AF0" />
            <circle cx={34} cy={12} r={1.5} fill="#93D2FF" />
            <circle cx={80} cy={38} r={1.8} fill="#7C5AF0" />
            <circle cx={14} cy={38} r={1.6} fill="#49A6F2" />
          </>
        )}

        {variant === 'meteor-shower' && (
          <>
            <defs>
              <linearGradient id={met1Id} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#49A6F2" stopOpacity="0" />
                <stop offset="100%" stopColor="#5227CC" />
              </linearGradient>
              <linearGradient id={met2Id} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFD426" stopOpacity="0" />
                <stop offset="100%" stopColor="#E5B800" />
              </linearGradient>
            </defs>
            <line x1="12" y1="6" x2="46" y2="28" stroke={`url(#${met1Id})`} strokeWidth="2.4" strokeLinecap="round" />
            <Star4 cx={47} cy={29} r={4.2} fill="#5227CC" />
            <line x1="48" y1="4" x2="86" y2="26" stroke={`url(#${met2Id})`} strokeWidth="2.8" strokeLinecap="round" />
            <Star4 cx={87} cy={27} r={4.8} fill="#FFD426" />
            <line x1="78" y1="12" x2="110" y2="36" stroke={`url(#${met1Id})`} strokeWidth="2" strokeLinecap="round" />
            <Star4 cx={111} cy={37} r={3.5} fill="#49A6F2" />
          </>
        )}

        {variant === 'astrolabe-rings' && (
          <>
            <ellipse cx="60" cy="24" rx="44" ry="15" transform="rotate(-12 60 24)" fill="none" stroke="#5227CC" strokeWidth="1.4" strokeDasharray="4 3" strokeOpacity="0.65" />
            <ellipse cx="60" cy="24" rx="30" ry="18" transform="rotate(18 60 24)" fill="none" stroke="#49A6F2" strokeWidth="1.5" strokeOpacity="0.75" />
            <circle cx="60" cy="24" r="10" fill="none" stroke="#FFD426" strokeWidth="1.6" />
            <Star4 cx={60} cy={24} r={4.8} fill="#FFD426" />
            <circle cx="96" cy="18" r="2.6" fill="#5227CC" />
            <circle cx="28" cy="30" r="2.2" fill="#49A6F2" />
          </>
        )}

        {variant === 'prism-bokeh' && (
          <>
            <circle cx="24" cy="28" r="14" fill="#93D2FF" fillOpacity="0.45" stroke="#49A6F2" strokeOpacity="0.6" strokeWidth="1" />
            <circle cx="56" cy="18" r="16" fill="#FFD426" fillOpacity="0.34" stroke="#E5B800" strokeOpacity="0.6" strokeWidth="1" />
            <circle cx="88" cy="30" r="15" fill="#7C5AF0" fillOpacity="0.32" stroke="#5227CC" strokeOpacity="0.55" strokeWidth="1" />
            <circle cx="102" cy="12" r="8" fill="#93D2FF" fillOpacity="0.55" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="20" cy="23" r="3" fill="#FFFFFF" fillOpacity="0.75" />
            <circle cx="51" cy="13" r="3.5" fill="#FFFFFF" fillOpacity="0.75" />
          </>
        )}

        {variant === 'crystal-caustics' && (
          <>
            <rect width="120" height="48" fill="#EFF8FF" />
            <ellipse cx="42" cy="24" rx="28" ry="13" fill="none" stroke="#49A6F2" strokeOpacity="0.45" strokeWidth="1.6" />
            <ellipse cx="42" cy="24" rx="16" ry="7.5" fill="none" stroke="#93D2FF" strokeWidth="1.8" />
            <ellipse cx="78" cy="25" rx="26" ry="12" fill="none" stroke="#7C5AF0" strokeOpacity="0.38" strokeWidth="1.5" />
            <ellipse cx="78" cy="25" rx="13" ry="6" fill="none" stroke="#FFD426" strokeOpacity="0.8" strokeWidth="1.6" />
            <Star4 cx={58} cy={24} r={3.6} fill="#49A6F2" />
          </>
        )}

        {variant === 'arcane-rune-snow' && (
          <>
            <text x="16" y="20" fontSize="12" fill="#5227CC" fontWeight="700">✦</text>
            <text x="42" y="36" fontSize="13" fill="#49A6F2" fontWeight="700">☾</text>
            <text x="66" y="18" fontSize="12" fill="#E5B800" fontWeight="700">◈</text>
            <text x="92" y="34" fontSize="13" fill="#7C5AF0" fontWeight="700">✧</text>
            <text x="104" y="15" fontSize="10" fill="#49A6F2" fontWeight="700">✦</text>
            <circle cx="28" cy="36" r="1.8" fill="#93D2FF" />
            <circle cx="80" cy="14" r="1.8" fill="#FFD426" />
          </>
        )}

        {variant === 'gravity-star-web' && (
          <>
            <path
              d="M16 32 L42 14 L64 26 L92 12 L106 34 M42 14 L34 40 L64 26 L84 40 L106 34 M16 32 L34 40 M64 26 L92 12"
              stroke="#5227CC"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              fill="none"
            />
            {[
              [16, 32, '#49A6F2'],
              [42, 14, '#5227CC'],
              [64, 26, '#FFD426'],
              [92, 12, '#49A6F2'],
              [106, 34, '#5227CC'],
              [34, 40, '#7C5AF0'],
              [84, 40, '#FFD426'],
            ].map(([x, y, c], idx) => (
              <circle
                key={idx}
                cx={x as number}
                cy={y as number}
                r={idx === 2 ? 3.4 : 2.3}
                fill={c as string}
                stroke="#FFFFFF"
                strokeWidth="0.9"
              />
            ))}
          </>
        )}

        {variant === 'celestial-ribbons' && (
          <>
            <path d="M-4 34 C 28 8, 56 42, 124 14" fill="none" stroke="#7C5AF0" strokeWidth="2.8" strokeOpacity="0.7" strokeLinecap="round" />
            <path d="M-4 24 C 34 42, 74 4, 124 28" fill="none" stroke="#49A6F2" strokeWidth="2.6" strokeOpacity="0.75" strokeLinecap="round" />
            <path d="M-4 14 C 42 26, 78 36, 124 10" fill="none" stroke="#FFD426" strokeWidth="2.2" strokeOpacity="0.85" strokeLinecap="round" />
            <Star4 cx={58} cy={22} r={3.6} fill="#FFD426" />
          </>
        )}

        {variant === 'firefly-cloudscape' && (
          <>
            <path d="M8 38 C 8 28, 20 24, 28 28 C 34 20, 48 22, 50 32 C 56 32, 58 38, 52 40 H 12 Z" fill="#E5F4FF" />
            <path d="M68 40 C 68 30, 80 26, 88 30 C 94 22, 108 24, 110 34 C 116 34, 116 40, 110 42 H 72 Z" fill="#EFEAFE" />
            <circle cx="34" cy="14" r="5" fill="#FFD426" fillOpacity="0.32" />
            <circle cx="34" cy="14" r="2.2" fill="#FFD426" />
            <circle cx="62" cy="18" r="6" fill="#FFD426" fillOpacity="0.38" />
            <circle cx="62" cy="18" r="2.6" fill="#FFD426" />
            <circle cx="88" cy="12" r="4.5" fill="#93D2FF" fillOpacity="0.45" />
            <circle cx="88" cy="12" r="2" fill="#5227CC" />
          </>
        )}

        {variant === 'spell-bloom' && (
          <>
            <g transform="translate(60 24)">
              {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-10"
                  rx="4.2"
                  ry="8.5"
                  transform={`rotate(${deg})`}
                  fill={idx % 2 === 0 ? '#7C5AF0' : '#93D2FF'}
                  fillOpacity="0.55"
                  stroke="#5227CC"
                  strokeOpacity="0.45"
                  strokeWidth="0.8"
                />
              ))}
              <Star4 cx={0} cy={0} r={5.2} fill="#FFD426" />
            </g>
            <Star4 cx={22} cy={14} r={3} fill="#49A6F2" />
            <Star4 cx={98} cy={34} r={3.2} fill="#FFD426" />
          </>
        )}
      </svg>
    </div>
  );
}

/** 2. Cursor Trail Mini-Preview (6 Styles) */
export function AtelierTrailPreview({ style }: { style: OriasCursorTrailStyle }) {
  const uid = useId().replace(/:/g, '');
  const cometId = `at-tr-comet-${uid}`;

  return (
    <div className="relative h-10 w-full rounded-[10px] overflow-hidden border border-[#E5DDFD] bg-gradient-to-br from-[#FAF8FF] to-[#F2F7FF]">
      <svg viewBox="0 0 112 40" className="w-full h-full block" aria-hidden="true">
        {style === 'comet-ribbon' && (
          <>
            <defs>
              <linearGradient id={cometId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#5227CC" stopOpacity="0.08" />
                <stop offset="48%" stopColor="#49A6F2" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FFD426" />
              </linearGradient>
            </defs>
            <path
              d="M12 28 C 36 30, 56 10, 96 14"
              fill="none"
              stroke={`url(#${cometId})`}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <Star4 cx={96} cy={14} r={5.5} fill="#FFD426" />
            <circle cx={96} cy={14} r={2} fill="#FFFFFF" />
          </>
        )}

        {style === 'stardust-sprinkle' && (
          <>
            <Star4 cx={18} cy={27} r={2.6} fill="#7C5AF0" opacity={0.45} />
            <Star4 cx={34} cy={23} r={3.4} fill="#49A6F2" opacity={0.7} />
            <Star4 cx={52} cy={26} r={3} fill="#FFD426" opacity={0.85} />
            <Star4 cx={68} cy={16} r={4.2} fill="#5227CC" opacity={0.9} />
            <Star4 cx={84} cy={20} r={3.4} fill="#49A6F2" />
            <Star4 cx={96} cy={12} r={5.4} fill="#FFD426" />
          </>
        )}

        {style === 'bubble-beads' && (
          <>
            <circle cx="20" cy="28" r="3" fill="#93D2FF" fillOpacity="0.4" stroke="#49A6F2" strokeWidth="1" />
            <circle cx="38" cy="24" r="4.2" fill="#93D2FF" fillOpacity="0.45" stroke="#49A6F2" strokeWidth="1.1" />
            <circle cx="58" cy="20" r="5" fill="#EFEAFE" fillOpacity="0.65" stroke="#7C5AF0" strokeWidth="1.1" />
            <circle cx="78" cy="16" r="5.8" fill="#FFF8D4" fillOpacity="0.7" stroke="#E5B800" strokeWidth="1.2" />
            <circle cx="96" cy="13" r="4.4" fill="#93D2FF" fillOpacity="0.55" stroke="#5227CC" strokeWidth="1.2" />
            <circle cx="76" cy="14" r="1.4" fill="#FFFFFF" />
            <circle cx="56" cy="18" r="1.2" fill="#FFFFFF" />
          </>
        )}

        {style === 'constellation-thread' && (
          <>
            <path
              d="M16 28 L38 18 L58 26 L78 14 L96 18"
              fill="none"
              stroke="#5227CC"
              strokeOpacity="0.55"
              strokeWidth="1.4"
              strokeDasharray="2.5 2"
            />
            {[
              [16, 28, '#93D2FF'],
              [38, 18, '#5227CC'],
              [58, 26, '#49A6F2'],
              [78, 14, '#FFD426'],
              [96, 18, '#5227CC'],
            ].map(([x, y, c], idx) => (
              <circle
                key={idx}
                cx={x as number}
                cy={y as number}
                r={idx === 3 ? 3.3 : 2.5}
                fill={c as string}
                stroke="#FFFFFF"
                strokeWidth="0.9"
              />
            ))}
          </>
        )}

        {style === 'prism-triangles' && (
          <>
            <polygon points="18,22 24,31 12,30" fill="#93D2FF" fillOpacity="0.55" stroke="#49A6F2" strokeWidth="1" />
            <polygon points="42,14 49,25 36,24" fill="#7C5AF0" fillOpacity="0.5" stroke="#5227CC" strokeWidth="1" />
            <polygon points="68,16 76,27 62,28" fill="#FFD426" fillOpacity="0.65" stroke="#E5B800" strokeWidth="1" />
            <polygon points="94,9 102,21 88,19" fill="#5227CC" fillOpacity="0.7" stroke="#1A1429" strokeWidth="0.9" />
          </>
        )}

        {style === 'arcane-runes-trail' && (
          <>
            <text x="16" y="30" fontSize="11" fill="#7C5AF0" opacity="0.55" fontWeight="700">◈</text>
            <text x="38" y="25" fontSize="12" fill="#49A6F2" opacity="0.75" fontWeight="700">✧</text>
            <text x="62" y="21" fontSize="13" fill="#5227CC" fontWeight="700">☾</text>
            <text x="86" y="18" fontSize="14" fill="#E5B800" fontWeight="700">✦</text>
          </>
        )}
      </svg>
    </div>
  );
}

/** 3. Click Effect Mini-Preview (6 Styles) */
export function AtelierClickPreview({ style }: { style: OriasClickEffectStyle }) {
  return (
    <div className="relative h-10 w-full rounded-[10px] overflow-hidden border border-[#E5DDFD] bg-gradient-to-br from-[#FAF8FF] to-[#F2F7FF]">
      <svg viewBox="0 0 112 40" className="w-full h-full block" aria-hidden="true">
        {style === 'starlight-burst' && (
          <>
            <circle cx="56" cy="20" r="12" fill="none" stroke="#49A6F2" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 2" />
            <Star4 cx={56} cy={20} r={6.5} fill="#FFD426" />
            <Star4 cx={36} cy={12} r={3.6} fill="#5227CC" />
            <Star4 cx={76} cy={11} r={3.8} fill="#49A6F2" />
            <Star4 cx={38} cy={30} r={3.2} fill="#49A6F2" />
            <Star4 cx={75} cy={29} r={3.5} fill="#5227CC" />
          </>
        )}

        {style === 'prism-ripple' && (
          <>
            <circle cx="56" cy="20" r="16" fill="none" stroke="#93D2FF" strokeWidth="1.2" strokeOpacity="0.65" />
            <circle cx="56" cy="20" r="11.5" fill="none" stroke="#49A6F2" strokeWidth="1.5" strokeOpacity="0.8" />
            <circle cx="56" cy="20" r="7" fill="none" stroke="#7C5AF0" strokeWidth="1.7" />
            <circle cx="56" cy="20" r="2.8" fill="#FFD426" />
          </>
        )}

        {style === 'arcane-rune' && (
          <>
            <circle cx="56" cy="20" r="14" fill="none" stroke="#5227CC" strokeWidth="1.4" strokeDasharray="3 2" />
            <polygon points="56,9 66,26 46,26" fill="none" stroke="#7C5AF0" strokeWidth="1.1" strokeOpacity="0.7" />
            <text x="51" y="23" fontSize="11" fill="#E5B800" fontWeight="800">☾</text>
            <Star4 cx={35} cy={13} r={3.2} fill="#49A6F2" />
            <Star4 cx={77} cy={14} r={3.4} fill="#FFD426" />
          </>
        )}

        {style === 'crystal-shards' && (
          <>
            <polygon points="56,12 61,20 56,28 51,20" fill="#7C5AF0" stroke="#1A1429" strokeWidth="0.8" />
            <polygon points="36,11 42,15 38,20 33,16" fill="#49A6F2" />
            <polygon points="76,10 81,16 74,19 71,14" fill="#FFD426" />
            <polygon points="38,26 43,29 39,34 34,30" fill="#FFD426" />
            <polygon points="75,25 80,30 74,34 70,29" fill="#5227CC" />
          </>
        )}

        {style === 'comet-sparks' && (
          <>
            <path d="M56 20 Q 44 10, 32 10" fill="none" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M56 20 Q 70 10, 82 12" fill="none" stroke="#7C5AF0" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M56 20 Q 42 29, 30 30" fill="none" stroke="#49A6F2" strokeWidth="2" strokeLinecap="round" />
            <path d="M56 20 Q 70 30, 82 28" fill="none" stroke="#FFD426" strokeWidth="2" strokeLinecap="round" />
            <circle cx="32" cy="10" r="2.2" fill="#FFD426" />
            <circle cx="82" cy="12" r="2.2" fill="#5227CC" />
            <circle cx="30" cy="30" r="2" fill="#49A6F2" />
            <circle cx="82" cy="28" r="2" fill="#E5B800" />
            <Star4 cx={56} cy={20} r={4.5} fill="#5227CC" />
          </>
        )}

        {style === 'aurora-bloom' && (
          <>
            <circle cx="56" cy="20" r="15" fill="#93D2FF" fillOpacity="0.35" />
            <circle cx="56" cy="20" r="9.5" fill="#7C5AF0" fillOpacity="0.28" />
            <circle cx="56" cy="20" r="4.5" fill="#FFD426" fillOpacity="0.7" />
            <circle cx="38" cy="14" r="2" fill="#FFD426" />
            <circle cx="74" cy="13" r="2.2" fill="#49A6F2" />
            <circle cx="71" cy="29" r="1.9" fill="#7C5AF0" />
            <circle cx="42" cy="28" r="1.8" fill="#FFD426" />
          </>
        )}
      </svg>
    </div>
  );
}

/** 4. Typing Effect Mini-Preview (4 Styles) */
export function AtelierTypingPreview({ style }: { style: OriasTypingEffectStyle }) {
  const uid = useId().replace(/:/g, '');
  const comId = `at-tp-com-${uid}`;

  return (
    <div className="relative h-10 w-full rounded-[10px] overflow-hidden border border-[#E5DDFD] bg-gradient-to-br from-[#FAF8FF] to-[#F2F7FF]">
      <svg viewBox="0 0 112 40" className="w-full h-full block" aria-hidden="true">
        {/* Mini Input Pill Backdrop */}
        <rect x="10" y="11" width="92" height="18" rx="6" fill="#FFFFFF" stroke="#DCE5F7" strokeWidth="1.2" />
        <text x="20" y="23.5" fontSize="10.5" fontFamily="var(--font-mono, monospace)" fontWeight="700" fill="#1A1429">
          Orias
        </text>
        {/* Active Caret Line */}
        <line x1="56" y1="14.5" x2="56" y2="25.5" stroke="#5227CC" strokeWidth="1.6" strokeLinecap="round" />

        {style === 'sparkle-caret' && (
          <>
            <Star4 cx={56} cy={12} r={4.4} fill="#FFD426" />
            <Star4 cx={65} cy={17} r={3.2} fill="#49A6F2" />
            <Star4 cx={62} cy={27} r={2.8} fill="#7C5AF0" />
          </>
        )}

        {style === 'floating-echo' && (
          <>
            <text x="59" y="13" fontSize="9" fontFamily="var(--font-display, sans-serif)" fontWeight="800" fill="#7C5AF0" opacity="0.85">
              s
            </text>
            <text x="68" y="10" fontSize="7.5" fontFamily="var(--font-display, sans-serif)" fontWeight="800" fill="#49A6F2" opacity="0.6">
              a
            </text>
            <Star4 cx={77} cy={15} r={3} fill="#FFD426" />
          </>
        )}

        {style === 'prism-keystroke' && (
          <>
            <circle cx="56" cy="20" r="10" fill="none" stroke="#93D2FF" strokeWidth="1.3" strokeOpacity="0.85" />
            <circle cx="56" cy="20" r="6" fill="none" stroke="#5227CC" strokeWidth="1.3" strokeOpacity="0.7" />
            <Star4 cx={68} cy={14} r={3} fill="#FFD426" />
          </>
        )}

        {style === 'comet-typing' && (
          <>
            <defs>
              <linearGradient id={comId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#5227CC" stopOpacity="0.05" />
                <stop offset="60%" stopColor="#49A6F2" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#FFD426" />
              </linearGradient>
            </defs>
            <path d="M56 20 Q 72 13, 90 14" fill="none" stroke={`url(#${comId})`} strokeWidth="3.2" strokeLinecap="round" />
            <Star4 cx={91} cy={14} r={4.2} fill="#FFD426" />
          </>
        )}
      </svg>
    </div>
  );
}
