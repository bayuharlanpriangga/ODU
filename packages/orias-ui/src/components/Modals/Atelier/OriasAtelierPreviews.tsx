import { useId } from 'react';
import {
  normalizeOriasBackgroundStyle,
  type OriasBackgroundStyle,
} from '../../../lib/utils/Backgrounds/background';
import { StarlightKingdom } from '../../Backgrounds/StarlightKingdom';
import { WitchCatVillage } from '../../Backgrounds/WitchCatVillage';
import { SleepyCloudHarbor } from '../../Backgrounds/SleepyCloudHarbor';
import { SweetPotionBakery } from '../../Backgrounds/SweetPotionBakery';
import { CrystalGardenMeadow } from '../../Backgrounds/CrystalGardenMeadow';
import { CozyMagicLibrary } from '../../Backgrounds/CozyMagicLibrary';
import { ChibiPetPicnic } from '../../Backgrounds/ChibiPetPicnic';
import { CelestialToyland } from '../../Backgrounds/CelestialToyland';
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

/** 1. Background Mini-Canvas Preview (Authentic Live Thumbnail of Each Full-HD Scenery) */
export function AtelierBackgroundPreview({ variant }: { variant: OriasBackgroundStyle }) {
  const uid = useId().replace(/:/g, '');
  const resolved = normalizeOriasBackgroundStyle(variant);

  return (
    <div className="relative h-14 w-full rounded-[10px] overflow-hidden border border-[#DDE6F7] bg-[#F7F6FC] shadow-[inset_0_1px_2px_rgba(82,39,204,0.06)]">
      {resolved === 'starlight-mix' && <StarlightKingdom uid={`pv-${uid}`} />}
      {resolved === 'witch-cats' && <WitchCatVillage uid={`pv-${uid}`} />}
      {resolved === 'sleepy-clouds' && <SleepyCloudHarbor uid={`pv-${uid}`} />}
      {resolved === 'sweet-bakery' && <SweetPotionBakery uid={`pv-${uid}`} />}
      {resolved === 'crystal-garden' && <CrystalGardenMeadow uid={`pv-${uid}`} />}
      {resolved === 'cozy-desk' && <CozyMagicLibrary uid={`pv-${uid}`} />}
      {resolved === 'chibi-pets' && <ChibiPetPicnic uid={`pv-${uid}`} />}
      {resolved === 'celestial-toys' && <CelestialToyland uid={`pv-${uid}`} />}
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
