import { useId, useState, type CSSProperties } from 'react';
import {
  ORIAS_LIKERT_OPTIONS,
  type OriasLikertOption,
  type OriasLikertValue,
  type OriasPersonalityAnswerStyle,
} from '../../../lib/utils/TemplatePages/personalityTest';

export interface OriasPersonalityAnswerControlProps {
  styleVariant: OriasPersonalityAnswerStyle;
  value?: OriasLikertValue;
  onChange: (value: OriasLikertValue) => void;
  agreeLabel?: string;
  disagreeLabel?: string;
  disabled?: boolean;
  testId?: string;
}

const GEM_BURST_SPARKS = [
  { sx: '-24px', sy: '-24px', color: '#FFD426' },
  { sx: '24px', sy: '-22px', color: '#49A6F2' },
  { sx: '0px', sy: '-32px', color: '#7C5AF0' },
  { sx: '-22px', sy: '14px', color: '#93D2FF' },
  { sx: '22px', sy: '14px', color: '#FFD426' },
] as const;

function GemSparkBurst({ burstKey }: { burstKey: number }) {
  if (burstKey <= 0) return null;
  return (
    <span
      key={`gem-spark-${burstKey}`}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-30"
    >
      {GEM_BURST_SPARKS.map((sp, idx) => (
        <svg
          key={idx}
          width="10"
          height="10"
          viewBox="0 0 16 16"
          fill="none"
          className="orias-spark-particle"
          style={{ '--sx': sp.sx, '--sy': sp.sy } as CSSProperties}
        >
          <path
            d="M8 0.5L10 6L15.5 8L10 10L8 15.5L6 10L0.5 8L6 6L8 0.5Z"
            fill={sp.color}
          />
        </svg>
      ))}
    </span>
  );
}

/* ============================================================================
 * 1. NERACA KRISTAL (`crystal-scale`) — Enchanted Celestial Balance Altar
 * Sculpted metallic silver-lavender pedestal, arched prism beam, twin delicate
 * chains, translucent crystal saucers where 1–3 glowing gems literally land &
 * stack inside the weighted pan, and 7 multi-faceted 3D floating crystal stones.
 * ============================================================================ */

function FacetedCrystalGem({
  side,
  sizePx,
  selected,
  hovered,
}: {
  side: OriasLikertOption['side'];
  sizePx: number;
  selected: boolean;
  hovered: boolean;
}) {
  const palette =
    side === 'agree'
      ? selected
        ? {
            crown: '#DED3FF',
            left: '#7C5AF0',
            right: '#4E24C7',
            bottom: '#39159C',
            rim: '#5227CC',
            star: '#FFD426',
            glow: 'rgba(106,62,230,0.42)',
          }
        : {
            crown: '#F8F4FF',
            left: '#DFD4FF',
            right: '#AE94FA',
            bottom: '#8868EE',
            rim: '#7C5AF0',
            star: '#FFFFFF',
            glow: 'rgba(124,90,240,0.18)',
          }
      : side === 'disagree'
        ? selected
          ? {
              crown: '#DCF1FF',
              left: '#52AEF5',
              right: '#1D7ED6',
              bottom: '#0D5AA8',
              rim: '#2487DC',
              star: '#FFD426',
              glow: 'rgba(73,166,242,0.42)',
            }
          : {
              crown: '#F4FAFF',
              left: '#CBE9FF',
              right: '#84C7FA',
              bottom: '#52AEF5',
              rim: '#49A6F2',
              star: '#FFFFFF',
              glow: 'rgba(73,166,242,0.18)',
            }
        : selected
          ? {
              crown: '#FFFBE0',
              left: '#FFE266',
              right: '#F2B900',
              bottom: '#C98F00',
              rim: '#D99B00',
              star: '#6A3EE6',
              glow: 'rgba(255,212,38,0.52)',
            }
          : {
              crown: '#FFFFFF',
              left: '#F1EFFC',
              right: '#D6D1F0',
              bottom: '#BDB6E2',
              rim: '#A39AD1',
              star: '#FFFFFF',
              glow: 'rgba(147,138,210,0.16)',
            };

  return (
    <svg
      width={sizePx}
      height={sizePx}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      style={{
        filter: selected || hovered ? `drop-shadow(0 6px 12px ${palette.glow})` : 'drop-shadow(0 3px 6px rgba(82,39,204,0.12))',
      }}
      className={`overflow-visible transition-transform duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        selected ? 'scale-116 -translate-y-1' : hovered ? 'scale-110 -translate-y-0.5' : 'scale-100'
      }`}
    >
      {/* Main 6-Facet Cut Crystal Silhouette */}
      <polygon
        points="24,3 41,16.5 34.5,41.5 13.5,41.5 7,16.5"
        fill={palette.left}
        stroke={palette.rim}
        strokeWidth={selected ? '1.8' : '1.35'}
        strokeLinejoin="round"
      />
      {/* Top Sunlit Crown Facet */}
      <polygon points="24,3 41,16.5 24,20.5 7,16.5" fill={palette.crown} opacity="0.95" />
      {/* Right Deep Facet */}
      <polygon points="24,20.5 41,16.5 34.5,41.5 24,41.5" fill={palette.right} opacity="0.78" />
      {/* Bottom Table Caustic Facet */}
      <polygon points="13.5,41.5 24,33 34.5,41.5" fill={palette.bottom} opacity="0.42" />
      {/* Center Inner Diamond Caustic */}
      <polygon points="24,13 31,20.5 24,33 17,20.5" fill="#FFFFFF" opacity={selected ? 0.24 : 0.34} />
      {/* Crisp Glass Specular Glints */}
      <path d="M14.5 15.5 L21.5 7.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.92" />
      <circle cx="13" cy="18.8" r="1.2" fill="#FFFFFF" opacity="0.88" />
      {/* Embedded 4-Point Crystal Heart Star */}
      <path
        d="M24 15.5 Q25.3 20.8 30.5 22 Q25.3 23.2 24 28.5 Q22.7 23.2 17.5 22 Q22.7 20.8 24 15.5 Z"
        fill={palette.star}
        opacity={selected ? 1 : 0.82}
      />
    </svg>
  );
}

/** Stacked glowing mini crystal shards that physically appear inside the weighted balance pan */
function PanStackedGems({
  count,
  tone,
}: {
  count: number;
  tone: 'ice' | 'amethyst';
}) {
  if (count <= 0) return null;
  const fillTop = tone === 'ice' ? '#EBF7FF' : '#F4EEFF';
  const fillMid = tone === 'ice' ? '#63B8F7' : '#8C6CF5';
  const fillDeep = tone === 'ice' ? '#1E7FD9' : '#5227CC';
  const stroke = tone === 'ice' ? '#3698EA' : '#6A3EE6';

  // Layouts for 1, 2, or 3 stacked crystal stones nestled inside the saucer
  const layouts: Record<number, Array<{ x: number; y: number; s: number; r: number }>> = {
    1: [{ x: 0, y: -3, s: 1.05, r: 0 }],
    2: [
      { x: -10, y: -2, s: 0.94, r: -10 },
      { x: 10, y: -2, s: 0.94, r: 10 },
    ],
    3: [
      { x: -13, y: -1, s: 0.88, r: -14 },
      { x: 13, y: -1, s: 0.88, r: 14 },
      { x: 0, y: -11, s: 1.08, r: 0 },
    ],
  };

  const gems = layouts[Math.min(3, count)] ?? layouts[1];

  return (
    <g className="orias-pan-gems-pop">
      {gems.map((g, i) => (
        <g
          key={`${tone}-${count}-${i}`}
          transform={`translate(${g.x} ${g.y}) rotate(${g.r}) scale(${g.s})`}
        >
          <polygon
            points="0,-13 10,-3 7,10 -7,10 -10,-3"
            fill={fillMid}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <polygon points="0,-13 10,-3 0,-1 -10,-3" fill={fillTop} opacity="0.95" />
          <polygon points="0,-1 10,-3 7,10 0,10" fill={fillDeep} opacity="0.6" />
          <path d="M-5 -4 L-1 -9.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
        </g>
      ))}
      {/* Floating Rising Micro-Sparkles Above Weighted Pan */}
      <path
        d="M-18 -18 Q-17 -14.5 -13.5 -13.5 Q-17 -12.5 -18 -9 Q-19 -12.5 -22.5 -13.5 Q-19 -14.5 -18 -18 Z"
        fill="#FFD426"
        className="orias-scrying-sparkle"
        style={{ transformOrigin: '-18px -13.5px' }}
      />
      <circle cx="20" cy="-16" r="2.2" fill={fillTop} opacity="0.92" />
    </g>
  );
}

function CrystalScaleControl({
  value,
  onChange,
  agreeLabel = 'Sangat Setuju',
  disagreeLabel = 'Sangat Tidak Setuju',
  disabled = false,
  testId = 'orias-answer-crystal-scale',
}: Omit<OriasPersonalityAnswerControlProps, 'styleVariant'>) {
  const [hoveredVal, setHoveredVal] = useState<OriasLikertValue | null>(null);
  const [burstTarget, setBurstTarget] = useState<{ val: OriasLikertValue; key: number } | null>(
    null
  );

  const previewValue = hoveredVal ?? value;
  const activeOption = ORIAS_LIKERT_OPTIONS.find((o) => o.value === previewValue);
  const selectedOption = ORIAS_LIKERT_OPTIONS.find((o) => o.value === value);
  const tiltDeg = activeOption ? activeOption.tiltDeg : 0;

  const leftGemCount =
    previewValue !== undefined && previewValue < 0 ? Math.abs(previewValue) : 0;
  const rightGemCount =
    previewValue !== undefined && previewValue > 0 ? previewValue : 0;
  const isNeutral = previewValue === 0;

  const readingOption = activeOption ?? selectedOption;

  return (
    <div data-testid={testId} className="w-full space-y-3 select-none">
      {/* Sculpted Full-SVG Celestial Crystal Balance Altar */}
      <div className="relative mx-auto w-full max-w-[460px]">
        <svg
          viewBox="0 0 460 156"
          fill="none"
          aria-hidden="true"
          className="w-full h-auto overflow-visible"
        >
          <defs>
            <linearGradient id="orias-scale-beam" x1="60" y1="48" x2="400" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#49A6F2" />
              <stop offset="48%" stopColor="#FFD426" />
              <stop offset="100%" stopColor="#6A3EE6" />
            </linearGradient>
            <linearGradient id="orias-scale-pillar" x1="220" y1="44" x2="240" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="38%" stopColor="#DDD2FF" />
              <stop offset="100%" stopColor="#7C5AF0" />
            </linearGradient>
            <linearGradient id="orias-scale-base" x1="158" y1="128" x2="302" y2="152" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="48%" stopColor="#ECE6FF" />
              <stop offset="100%" stopColor="#C4B5FC" />
            </linearGradient>
            <linearGradient id="orias-pan-ice" x1="0" y1="0" x2="0" y2="18">
              <stop offset="0%" stopColor="#F0F9FF" />
              <stop offset="55%" stopColor="#93D2FF" />
              <stop offset="100%" stopColor="#3B9BEF" />
            </linearGradient>
            <linearGradient id="orias-pan-ame" x1="0" y1="0" x2="0" y2="18">
              <stop offset="0%" stopColor="#F7F3FF" />
              <stop offset="55%" stopColor="#B89DFB" />
              <stop offset="100%" stopColor="#6A3EE6" />
            </linearGradient>
            <radialGradient id="orias-scale-ice-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#49A6F2" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#49A6F2" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="orias-scale-ame-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="orias-scale-gold-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD426" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFD426" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft Dynamic Atmospheric Glows Responding to Pan Weight */}
          <circle
            cx="94"
            cy="102"
            r="62"
            fill="url(#orias-scale-ice-halo)"
            style={{
              opacity: tiltDeg < 0 ? 1 : 0.22,
              transition: 'opacity 360ms ease',
            }}
          />
          <circle
            cx="366"
            cy="102"
            r="62"
            fill="url(#orias-scale-ame-halo)"
            style={{
              opacity: tiltDeg > 0 ? 1 : 0.22,
              transition: 'opacity 360ms ease',
            }}
          />
          {isNeutral && (
            <circle cx="230" cy="48" r="54" fill="url(#orias-scale-gold-halo)" />
          )}

          {/* Soft Ground Cushion Shadow */}
          <ellipse cx="230" cy="148" rx="84" ry="7" fill="#7C5AF0" opacity="0.12" />

          {/* Ornate Silver-Lavender Pedestal Base */}
          <path
            d="M164 144 C172 128, 288 128, 296 144 C296 148, 268 150, 230 150 C192 150, 164 148, 164 144 Z"
            fill="url(#orias-scale-base)"
            stroke="#9E8BF5"
            strokeWidth="1.5"
          />
          <path
            d="M184 137.5 C204 133, 256 133, 276 137.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.92"
          />
          {/* Subtle Crescent Filigree Collar Around Shaft Base */}
          <path
            d="M210 130 C216 121, 244 121, 250 130"
            stroke="#D99B00"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Sculpted Tapered Crystal Center Column */}
          <path
            d="M224 48 L236 48 L240 131 L220 131 Z"
            fill="url(#orias-scale-pillar)"
            stroke="#8B6FF0"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M227.5 55 L226 125" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
          {/* Decorative Gold Collar Ring on Column */}
          <rect x="221.5" y="70" width="17" height="4.5" rx="2.25" fill="#FFD426" stroke="#D99B00" strokeWidth="0.9" />

          {/* Neutral Harmony Levitating Citrine Star Above Fulcrum */}
          {isNeutral && (
            <g className="orias-cball-levitate" style={{ transformOrigin: '230px 18px' }}>
              <path
                d="M230 6 Q232.2 15.8 242 18 Q232.2 20.2 230 30 Q227.8 20.2 218 18 Q227.8 15.8 230 6 Z"
                fill="#FFD426"
                stroke="#D99B00"
                strokeWidth="1.2"
              />
              <circle cx="212" cy="18" r="2.2" fill="#93D2FF" />
              <circle cx="248" cy="18" r="2.2" fill="#B89DFB" />
            </g>
          )}

          {/* ============================================================
              DYNAMIC SPRING-TILTING BEAM + TWIN CHAINED CRYSTAL PANS
             ============================================================ */}
          <g
            style={{
              transformOrigin: '230px 52px',
              transform: `rotate(${tiltDeg}deg)`,
              transition: 'transform 560ms cubic-bezier(0.34, 1.48, 0.64, 1)',
            }}
          >
            {/* Left Hanging Crystal Pan (Disagree — Ice Crystal) */}
            <g
              transform="translate(92, 54)"
              style={{
                transformOrigin: '0px 0px',
              }}
            >
              <g
                style={{
                  transform: `rotate(${-tiltDeg}deg)`,
                  transition: 'transform 560ms cubic-bezier(0.34, 1.48, 0.64, 1)',
                }}
              >
                {/* Twin Beaded Silver-Gold V-Chains */}
                <line x1="0" y1="0" x2="-34" y2="48" stroke="#9DB6EA" strokeWidth="1.6" strokeDasharray="3 2.5" />
                <line x1="0" y1="0" x2="34" y2="48" stroke="#9DB6EA" strokeWidth="1.6" strokeDasharray="3 2.5" />
                <line x1="0" y1="0" x2="0" y2="46" stroke="#C5D9FA" strokeWidth="1" opacity="0.6" />

                {/* Physically Stacked Ice Crystal Shards Inside the Weighted Pan! */}
                <g transform="translate(0, 44)">
                  <PanStackedGems count={leftGemCount} tone="ice" />
                </g>

                {/* Translucent Scalloped Ice Crystal Saucer */}
                <path
                  d="M-40 48 Q0 67 40 48 Q34 45 0 45 Q-34 45 -40 48 Z"
                  fill="url(#orias-pan-ice)"
                  stroke={leftGemCount > 0 ? '#268AE0' : '#7BC3FA'}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M-28 50.5 Q0 57.5 28 50.5"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.88"
                />
                {/* Ornate Drop Jewel Below Saucer */}
                <path d="M0 59 L3.5 64 L0 69 L-3.5 64 Z" fill="#93D2FF" stroke="#49A6F2" strokeWidth="0.9" />
              </g>
            </g>

            {/* Right Hanging Crystal Pan (Agree — Royal Amethyst) */}
            <g transform="translate(368, 54)">
              <g
                style={{
                  transform: `rotate(${-tiltDeg}deg)`,
                  transition: 'transform 560ms cubic-bezier(0.34, 1.48, 0.64, 1)',
                }}
              >
                {/* Twin Beaded Silver-Gold V-Chains */}
                <line x1="0" y1="0" x2="-34" y2="48" stroke="#B6A5F5" strokeWidth="1.6" strokeDasharray="3 2.5" />
                <line x1="0" y1="0" x2="34" y2="48" stroke="#B6A5F5" strokeWidth="1.6" strokeDasharray="3 2.5" />
                <line x1="0" y1="0" x2="0" y2="46" stroke="#D5CAFA" strokeWidth="1" opacity="0.6" />

                {/* Physically Stacked Amethyst Crystal Shards Inside the Weighted Pan! */}
                <g transform="translate(0, 44)">
                  <PanStackedGems count={rightGemCount} tone="amethyst" />
                </g>

                {/* Translucent Scalloped Amethyst Crystal Saucer */}
                <path
                  d="M-40 48 Q0 67 40 48 Q34 45 0 45 Q-34 45 -40 48 Z"
                  fill="url(#orias-pan-ame)"
                  stroke={rightGemCount > 0 ? '#5227CC' : '#9C82F6'}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M-28 50.5 Q0 57.5 28 50.5"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.88"
                />
                {/* Ornate Drop Jewel Below Saucer */}
                <path d="M0 59 L3.5 64 L0 69 L-3.5 64 Z" fill="#C8B8FC" stroke="#7C5AF0" strokeWidth="0.9" />
              </g>
            </g>

            {/* Sculpted Arched Prism Balance Beam */}
            <path
              d="M84 54 Q230 36 376 54 Q230 60 84 54 Z"
              fill="url(#orias-scale-beam)"
              stroke="#7C5AF0"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M116 49.8 Q230 41.2 344 49.8"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.78"
            />

            {/* Ornate Golden Finial Hooks at Beam Ends */}
            <circle cx="92" cy="54" r="5" fill="#FFF7C7" stroke="#D99B00" strokeWidth="1.3" />
            <circle cx="92" cy="54" r="2" fill="#49A6F2" />
            <circle cx="368" cy="54" r="5" fill="#FFF7C7" stroke="#D99B00" strokeWidth="1.3" />
            <circle cx="368" cy="54" r="2" fill="#6A3EE6" />
          </g>

          {/* Central Jewel-Cut Citrine Sun-Star Fulcrum Medallion */}
          <circle cx="230" cy="50" r="15.5" fill="#FFFFFF" stroke="#C5B6FA" strokeWidth="1.8" />
          <circle cx="230" cy="50" r="11" fill="#FFD426" stroke="#D99B00" strokeWidth="1.2" />
          <path
            d="M230 42 Q231.5 48.5 238 50 Q231.5 51.5 230 58 Q228.5 51.5 222 50 Q228.5 48.5 230 42 Z"
            fill="#5227CC"
          />
        </svg>
      </div>

      {/* 7 Interactive Multi-Faceted 3D Floating Crystal Stones */}
      <div className="flex items-center justify-between gap-1 sm:gap-2.5 max-w-[490px] mx-auto px-1">
        {ORIAS_LIKERT_OPTIONS.map((opt) => {
          const isSelected = value === opt.value;
          const isHovered = hoveredVal === opt.value;
          const sizePx = opt.weight === 3 ? 48 : opt.weight === 2 ? 41 : 35;

          return (
            <button
              key={opt.value}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              aria-label={opt.fullLabel}
              data-testid={`${testId}-opt-${opt.value}`}
              onMouseEnter={() => setHoveredVal(opt.value)}
              onMouseLeave={() => setHoveredVal((prev) => (prev === opt.value ? null : prev))}
              onClick={() => {
                setBurstTarget({ val: opt.value, key: Date.now() });
                onChange(opt.value);
              }}
              className="group relative flex flex-col items-center gap-1 p-1 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3EE6]/60 cursor-pointer disabled:opacity-50"
            >
              <GemSparkBurst
                burstKey={burstTarget?.val === opt.value ? burstTarget.key : 0}
              />
              <FacetedCrystalGem
                side={opt.side}
                sizePx={sizePx}
                selected={isSelected}
                hovered={isHovered}
              />
              {/* Soft Luminous Cushion Dot Below Active Gem */}
              <span
                aria-hidden="true"
                className={`h-1 rounded-full transition-all duration-200 ${
                  isSelected
                    ? opt.side === 'agree'
                      ? 'w-5 bg-[#6A3EE6]'
                      : opt.side === 'disagree'
                        ? 'w-5 bg-[#49A6F2]'
                        : 'w-5 bg-[#FFD426]'
                    : 'w-1.5 bg-[#D4C5FC]/60 group-hover:w-3 group-hover:bg-[#9E84F7]'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Clean Harmonious Pole Labels + Glowing Reading (No Plain White Pill Box!) */}
      <div className="flex items-center justify-between gap-2 max-w-[490px] mx-auto px-1 pt-1">
        <span className="font-display text-xs font-extrabold text-[#1E75C9]">
          ✦ {disagreeLabel}
        </span>
        <span
          className={`font-display text-[11.5px] font-extrabold transition-colors duration-200 ${
            readingOption?.side === 'agree'
              ? 'text-[#5227CC]'
              : readingOption?.side === 'disagree'
                ? 'text-[#1E75C9]'
                : readingOption?.side === 'neutral'
                  ? 'text-[#B88200]'
                  : 'text-[#8B86A8]'
          }`}
        >
          {readingOption?.fullLabel ?? '✦'}
        </span>
        <span className="font-display text-xs font-extrabold text-[#5227CC]">
          {agreeLabel} ✦
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. KOMPAS ASTRAL (`astral-compass`) — Living Enchanted Astrolabe
 * Multi-ring celestial dial with rotating fine degree filigree, live glowing
 * deflection arc trail, 3D beveled dual-tone crystal needle, and 7 sculpted
 * celestial star-jewel nodes.
 * ============================================================================ */

function describeArcPath(
  cx: number,
  cy: number,
  radius: number,
  startDeg: number,
  endDeg: number
): string {
  const startRad = ((startDeg - 90) * Math.PI) / 180;
  const endRad = ((endDeg - 90) * Math.PI) / 180;
  const x1 = cx + Math.cos(startRad) * radius;
  const y1 = cy + Math.sin(startRad) * radius;
  const x2 = cx + Math.cos(endRad) * radius;
  const y2 = cy + Math.sin(endRad) * radius;
  const sweepFlag = endDeg >= startDeg ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 0 ${sweepFlag} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function AstralCompassControl({
  value,
  onChange,
  agreeLabel = 'Sangat Setuju',
  disagreeLabel = 'Sangat Tidak Setuju',
  disabled = false,
  testId = 'orias-answer-astral-compass',
}: Omit<OriasPersonalityAnswerControlProps, 'styleVariant'>) {
  const [hoveredVal, setHoveredVal] = useState<OriasLikertValue | null>(null);
  const previewVal = hoveredVal ?? value;
  const activeOption = ORIAS_LIKERT_OPTIONS.find((o) => o.value === previewVal);
  const selectedOption = ORIAS_LIKERT_OPTIONS.find((o) => o.value === value);
  const needleDeg = activeOption ? activeOption.compassDeg : 0;
  const hasDirection = previewVal !== undefined;
  const readingOption = activeOption ?? selectedOption;

  const cx = 230;
  const cy = 192;
  const radius = 146;

  // 25 delicate radial astrolabe degree ticks along the 180-deg dome
  const degreeTicks = Array.from({ length: 25 }, (_, i) => {
    const deg = -84 + i * 7;
    const rad = ((deg - 90) * Math.PI) / 180;
    const isMajor = i % 4 === 0;
    const rInner = isMajor ? radius - 22 : radius - 16;
    const rOuter = radius - 10;
    return {
      x1: cx + Math.cos(rad) * rInner,
      y1: cy + Math.sin(rad) * rInner,
      x2: cx + Math.cos(rad) * rOuter,
      y2: cy + Math.sin(rad) * rOuter,
      isMajor,
    };
  });

  return (
    <div data-testid={testId} className="w-full space-y-2 select-none">
      <div className="relative mx-auto w-full max-w-[468px]">
        <svg
          viewBox="0 0 460 222"
          fill="none"
          className="w-full h-auto overflow-visible"
        >
          <defs>
            <radialGradient id="orias-astro-dome" cx="50%" cy="76%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="56%" stopColor="#F6F3FF" />
              <stop offset="88%" stopColor="#ECE9FF" />
              <stop offset="100%" stopColor="#E1D8FD" stopOpacity="0.65" />
            </radialGradient>
            <linearGradient id="orias-compass-arc" x1="76" y1="192" x2="384" y2="192" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#49A6F2" />
              <stop offset="50%" stopColor="#FFD426" />
              <stop offset="100%" stopColor="#6A3EE6" />
            </linearGradient>
            <linearGradient id="orias-needle-gold" x1="230" y1="74" x2="230" y2="192" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF7C7" />
              <stop offset="48%" stopColor="#FFD426" />
              <stop offset="100%" stopColor="#D69A00" />
            </linearGradient>
            <linearGradient id="orias-chord-silver" x1="76" y1="192" x2="384" y2="192" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#CBE8FF" />
              <stop offset="50%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#D6CBFC" />
            </linearGradient>
          </defs>

          {/* Translucent Sunlit Astrolabe Glass Semicircle Dome */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy} Z`}
            fill="url(#orias-astro-dome)"
          />

          {/* Subtle Inner Filigree Rings */}
          <path
            d={`M ${cx - (radius - 34)} ${cy} A ${radius - 34} ${radius - 34} 0 0 1 ${cx + (radius - 34)} ${cy}`}
            stroke="#C9BCFA"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <path
            d={`M ${cx - (radius - 68)} ${cy} A ${radius - 68} ${radius - 68} 0 0 1 ${cx + (radius - 68)} ${cy}`}
            stroke="#D9E6FA"
            strokeWidth="1.1"
          />

          {/* Fine Astrolabe Degree Ticks */}
          {degreeTicks.map((tk, idx) => (
            <line
              key={idx}
              x1={tk.x1}
              y1={tk.y1}
              x2={tk.x2}
              y2={tk.y2}
              stroke={tk.isMajor ? '#8E75F0' : '#C8BFFA'}
              strokeWidth={tk.isMajor ? '1.6' : '1'}
              strokeLinecap="round"
              opacity={tk.isMajor ? 0.72 : 0.48}
            />
          ))}

          {/* Base Outer Celestial Semicircle Track */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            stroke="url(#orias-compass-arc)"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0.48"
          />

          {/* Live Illuminated Sweep Arc Trail From 0° Center to Active Star! */}
          {hasDirection && activeOption && activeOption.compassDeg !== 0 && (
            <path
              d={describeArcPath(cx, cy, radius, 0, activeOption.compassDeg)}
              stroke={activeOption.side === 'agree' ? '#6A3EE6' : '#49A6F2'}
              strokeWidth="5.2"
              strokeLinecap="round"
              opacity="0.88"
              style={{
                filter:
                  activeOption.side === 'agree'
                    ? 'drop-shadow(0 0 8px rgba(106,62,230,0.55))'
                    : 'drop-shadow(0 0 8px rgba(73,166,242,0.55))',
              }}
            />
          )}

          {/* Glowing Starlight Energy Beam From Hub to Active Celestial Star */}
          {hasDirection && activeOption && (() => {
            const rad = ((activeOption.compassDeg - 90) * Math.PI) / 180;
            const tx = cx + Math.cos(rad) * radius;
            const ty = cy + Math.sin(rad) * radius;
            const rayColor =
              activeOption.side === 'agree'
                ? '#7C5AF0'
                : activeOption.side === 'disagree'
                  ? '#49A6F2'
                  : '#FFD426';
            return (
              <line
                x1={cx}
                y1={cy}
                x2={tx}
                y2={ty}
                stroke={rayColor}
                strokeWidth="2.8"
                strokeDasharray="5 5"
                opacity="0.65"
              />
            );
          })()}

          {/* Soft Ground Base Chord */}
          <rect
            x={cx - radius - 4}
            y={cy - 4}
            width={radius * 2 + 8}
            height="9"
            rx="4.5"
            fill="url(#orias-chord-silver)"
            stroke="#C5B6FA"
            strokeWidth="1.2"
          />

          {/* 3D Beveled Dual-Tone Crystal Compass Needle With Elastic Spring Inertia */}
          <g
            style={{
              transformOrigin: `${cx}px ${cy}px`,
              transform: `rotate(${needleDeg}deg)`,
              transition: 'transform 520ms cubic-bezier(0.34, 1.5, 0.64, 1)',
              filter: 'drop-shadow(0 6px 10px rgba(82,39,204,0.24))',
            }}
          >
            {/* Amethyst Counterweight Tail */}
            <path
              d={`M ${cx} ${cy + 22} L ${cx + 6.5} ${cy + 2} L ${cx} ${cy - 4} L ${cx - 6.5} ${cy + 2} Z`}
              fill="#6A3EE6"
              stroke="#5227CC"
              strokeWidth="1"
            />
            <circle cx={cx} cy={cy + 16} r="2.2" fill="#E9E2FF" />

            {/* Sunlit Citrine Pointer Blade */}
            <path
              d={`M ${cx} ${cy - 114} L ${cx + 10.5} ${cy - 6} L ${cx} ${cy + 6} L ${cx - 10.5} ${cy - 6} Z`}
              fill="url(#orias-needle-gold)"
              stroke="#D69A00"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Bright Left Bevel Facet for Crisp 3D Volume */}
            <path
              d={`M ${cx} ${cy - 110} L ${cx} ${cy + 3} L ${cx - 8.2} ${cy - 6.5} Z`}
              fill="#FFFFFF"
              opacity="0.6"
            />
            {/* Tiny Diamond Tip Jewel */}
            <circle cx={cx} cy={cy - 92} r="2.4" fill="#FFFFFF" opacity="0.92" />
          </g>

          {/* Multi-Ring Ornate Central Astrolabe Hub Crest */}
          <circle cx={cx} cy={cy} r="21" fill="#FFFFFF" stroke="#C5B6FA" strokeWidth="1.8" />
          <circle cx={cx} cy={cy} r="15" fill="#F4EEFF" stroke="#8F75F0" strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r="10.5" fill="#6A3EE6" />
          <path
            d={`M ${cx} ${cy - 6.8} Q${cx + 1.4} ${cy - 1.4} ${cx + 6.8} ${cy} Q${cx + 1.4} ${cy + 1.4} ${cx} ${cy + 6.8} Q${cx - 1.4} ${cy + 1.4} ${cx - 6.8} ${cy} Q${cx - 1.4} ${cy - 1.4} ${cx} ${cy - 6.8} Z`}
            fill="#FFD426"
          />

          {/* 7 Sculpted Celestial Star-Jewel Nodes Along the Astrolabe Arc */}
          {ORIAS_LIKERT_OPTIONS.map((opt) => {
            const rad = ((opt.compassDeg - 90) * Math.PI) / 180;
            const nx = cx + Math.cos(rad) * radius;
            const ny = cy + Math.sin(rad) * radius;
            const isSelected = value === opt.value;
            const isHovered = hoveredVal === opt.value;
            const r = opt.weight === 3 ? 19.5 : opt.weight === 2 ? 16.5 : 14;

            const fill =
              opt.side === 'agree'
                ? isSelected
                  ? '#6A3EE6'
                  : '#F3EEFF'
                : opt.side === 'disagree'
                  ? isSelected
                    ? '#49A6F2'
                    : '#ECF7FF'
                  : isSelected
                    ? '#FFD426'
                    : '#FFFFFF';

            const stroke =
              opt.side === 'agree'
                ? isSelected
                  ? '#4E24C7'
                  : '#9F86F6'
                : opt.side === 'disagree'
                  ? isSelected
                    ? '#1E7FD9'
                    : '#7AC2FA'
                  : isSelected
                    ? '#D99B00'
                    : '#C5B6FA';

            const starFill = isSelected
              ? opt.side === 'neutral'
                ? '#5227CC'
                : '#FFD426'
              : opt.side === 'agree'
                ? '#6A3EE6'
                : opt.side === 'disagree'
                  ? '#2487DC'
                  : '#B5A9DE';

            const starR = r * 0.56;

            return (
              <g
                key={opt.value}
                role="button"
                tabIndex={disabled ? -1 : 0}
                aria-label={opt.fullLabel}
                aria-pressed={isSelected}
                data-testid={`${testId}-opt-${opt.value}`}
                onMouseEnter={() => !disabled && setHoveredVal(opt.value)}
                onMouseLeave={() => setHoveredVal((p) => (p === opt.value ? null : p))}
                onClick={() => !disabled && onChange(opt.value)}
                onKeyDown={(e) => {
                  if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onChange(opt.value);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {/* Orbiting Halo Ring on Selection / Hover */}
                {(isSelected || isHovered) && (
                  <circle
                    cx={nx}
                    cy={ny}
                    r={r + 6.5}
                    fill="none"
                    stroke={isSelected ? '#FFD426' : '#93D2FF'}
                    strokeWidth="2"
                    strokeDasharray={isSelected ? undefined : '4 4'}
                    opacity="0.92"
                  />
                )}
                {/* Sculpted Bezel Gem Circle */}
                <circle
                  cx={nx}
                  cy={ny}
                  r={isSelected ? r + 2 : isHovered ? r + 1.2 : r}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isSelected ? '2.2' : '1.5'}
                  style={{
                    filter: isSelected
                      ? 'drop-shadow(0 5px 10px rgba(82,39,204,0.32))'
                      : 'drop-shadow(0 2px 5px rgba(82,39,204,0.12))',
                  }}
                />
                {/* Glass Highlight Arc */}
                <path
                  d={`M ${nx - r * 0.5} ${ny - r * 0.35} Q ${nx} ${ny - r * 0.72} ${nx + r * 0.42} ${ny - r * 0.35}`}
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity={isSelected ? 0.65 : 0.85}
                />
                {/* Sculpted 4-Point Celestial Star Inside Bezel */}
                <path
                  d={`M ${nx} ${ny - starR} Q${nx + starR * 0.24} ${ny - starR * 0.24} ${nx + starR} ${ny} Q${nx + starR * 0.24} ${ny + starR * 0.24} ${nx} ${ny + starR} Q${nx - starR * 0.24} ${ny + starR * 0.24} ${nx - starR} ${ny} Q${nx - starR * 0.24} ${ny - starR * 0.24} ${nx} ${ny - starR} Z`}
                  fill={starFill}
                />
              </g>
            );
          })}
        </svg>

        {/* Clean Harmonious Pole Labels + Glowing Reading */}
        <div className="flex items-center justify-between gap-2 px-2 -mt-1">
          <span className="font-display text-xs font-extrabold text-[#1E75C9]">
            ✦ {disagreeLabel}
          </span>
          <span
            className={`font-display text-[11.5px] font-extrabold transition-colors duration-200 ${
              readingOption?.side === 'agree'
                ? 'text-[#5227CC]'
                : readingOption?.side === 'disagree'
                  ? 'text-[#1E75C9]'
                  : readingOption?.side === 'neutral'
                    ? 'text-[#B88200]'
                    : 'text-[#8B86A8]'
            }`}
          >
            {readingOption?.fullLabel ?? '✦'}
          </span>
          <span className="font-display text-xs font-extrabold text-[#5227CC]">
            {agreeLabel} ✦
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. RAMUAN SIHIR (`elixir-meter`) — Blown-Glass Alchemist Vessel + 7 Mini Potion Vials
 * Spherical blown-glass end-bulbs, champagne-gold metallic collars, live animated
 * flowing elixir with rising sparkling bubbles, rotating Citrine alchemy core valve,
 * and 7 adorable miniature corked glass potion vials below (zero "+3/-3" calc boxes!).
 * ============================================================================ */

function MiniPotionVial({
  side,
  weight,
  selected,
  hovered,
}: {
  side: OriasLikertOption['side'];
  weight: 1 | 2 | 3;
  selected: boolean;
  hovered: boolean;
}) {
  // Liquid top Y inside the flask belly (y=40 bottom .. y=18 full top)
  const liquidY = side === 'neutral' ? 24 : weight === 3 ? 20 : weight === 2 ? 25.5 : 30.5;
  const tilt = hovered ? (side === 'disagree' ? -8 : side === 'agree' ? 8 : 0) : 0;

  const liquidGrad =
    side === 'agree'
      ? { top: '#B69BFA', mid: '#7C5AF0', bot: '#4F24C6', rim: '#6A3EE6', glow: 'rgba(106,62,230,0.4)' }
      : side === 'disagree'
        ? { top: '#B5E1FF', mid: '#49A6F2', bot: '#1B7AD4', rim: '#3896EB', glow: 'rgba(73,166,242,0.4)' }
        : { top: '#FFF5B8', mid: '#FFD426', bot: '#E0A100', rim: '#D99B00', glow: 'rgba(255,212,38,0.48)' };

  const uid = useId().replace(/:/g, '');
  const clipId = `vial-clip-${uid}`;
  const gradId = `vial-liq-${uid}`;

  return (
    <svg
      width={weight === 3 ? 42 : weight === 2 ? 38 : 34}
      height={weight === 3 ? 48 : weight === 2 ? 44 : 40}
      viewBox="0 0 42 48"
      fill="none"
      aria-hidden="true"
      style={{
        transform: `translateY(${selected ? -5 : hovered ? -3 : 0}px) rotate(${tilt}deg) scale(${
          selected ? 1.12 : hovered ? 1.06 : 1
        })`,
        filter: selected || hovered ? `drop-shadow(0 6px 12px ${liquidGrad.glow})` : 'drop-shadow(0 3px 6px rgba(82,39,204,0.12))',
        transition: 'transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1), filter 220ms ease',
      }}
      className="overflow-visible"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M16 14 L16 18.5 C10 21, 6.5 26.5, 6.5 32.5 C6.5 39.2, 12.2 43.5, 21 43.5 C29.8 43.5, 35.5 39.2, 35.5 32.5 C35.5 26.5, 32 21, 26 18.5 L26 14 Z" />
        </clipPath>
        <linearGradient id={gradId} x1="21" y1={liquidY} x2="21" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={liquidGrad.top} />
          <stop offset="48%" stopColor={liquidGrad.mid} />
          <stop offset="100%" stopColor={liquidGrad.bot} />
        </linearGradient>
      </defs>

      {/* Cute Golden/Crystal Stopper Plug */}
      <rect
        x="16.5"
        y="3.5"
        width="9"
        height="6.5"
        rx="2.6"
        fill={selected ? '#FFD426' : '#F3E5AB'}
        stroke="#D49B00"
        strokeWidth="1.2"
      />
      <rect x="14.5" y="9.5" width="13" height="4.2" rx="2.1" fill="#FFFFFF" stroke="#C5B6FA" strokeWidth="1.2" />

      {/* Translucent Blown-Glass Flask Shell */}
      <path
        d="M16 13.5 L16 18.5 C10 21, 6.5 26.5, 6.5 32.5 C6.5 39.2, 12.2 43.5, 21 43.5 C29.8 43.5, 35.5 39.2, 35.5 32.5 C35.5 26.5, 32 21, 26 18.5 L26 13.5 Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
        stroke={selected ? liquidGrad.rim : '#C5B6FA'}
        strokeWidth={selected ? '1.9' : '1.4'}
      />

      {/* Glowing Potion Elixir Inside Clipped Flask Belly */}
      <g clipPath={`url(#${clipId})`}>
        <path
          d={`M 4 ${liquidY} Q 13 ${liquidY - 3}, 21 ${liquidY} T 38 ${liquidY} L 38 46 L 4 46 Z`}
          fill={`url(#${gradId})`}
          opacity={selected ? 0.98 : 0.82}
        />
        {/* Meniscus Top Rim Shine */}
        <path
          d={`M 6 ${liquidY} Q 13 ${liquidY - 2.6}, 21 ${liquidY} T 36 ${liquidY}`}
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.72"
        />
        {/* Rising Tiny Potion Bubbles */}
        <circle cx="16" cy={Math.min(39, liquidY + 8)} r="1.7" fill="#FFFFFF" opacity="0.85" />
        <circle cx="25" cy={Math.min(37, liquidY + 5)} r="1.3" fill="#FFD426" opacity="0.92" />
      </g>

      {/* Glossy Glass Specular Curve on Left Belly */}
      <path
        d="M11 26 C9.5 29.5, 10 34.5, 13.2 37.8"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.92"
      />
      <circle cx="13.5" cy="23.2" r="1.2" fill="#FFFFFF" opacity="0.9" />

      {/* Sparkling Star Emblem When Vial Is Selected */}
      {selected && (
        <path
          d="M21 26.5 Q22.1 30.9 26.5 32 Q22.1 33.1 21 37.5 Q19.9 33.1 15.5 32 Q19.9 30.9 21 26.5 Z"
          fill={side === 'neutral' ? '#6A3EE6' : '#FFD426'}
        />
      )}
    </svg>
  );
}

function ElixirMeterControl({
  value,
  onChange,
  agreeLabel = 'Sangat Setuju',
  disagreeLabel = 'Sangat Tidak Setuju',
  disabled = false,
  testId = 'orias-answer-elixir-meter',
}: Omit<OriasPersonalityAnswerControlProps, 'styleVariant'>) {
  const [hoveredVal, setHoveredVal] = useState<OriasLikertValue | null>(null);
  const [burstTarget, setBurstTarget] = useState<{ val: OriasLikertValue; key: number } | null>(
    null
  );
  const previewVal = hoveredVal ?? value;
  const activeOption = ORIAS_LIKERT_OPTIONS.find((o) => o.value === previewVal);
  const selectedOption = ORIAS_LIKERT_OPTIONS.find((o) => o.value === value);
  const readingOption = activeOption ?? selectedOption;

  const agreePct = previewVal !== undefined && previewVal > 0 ? (previewVal / 3) * 100 : 0;
  const disagreePct =
    previewVal !== undefined && previewVal < 0 ? (Math.abs(previewVal) / 3) * 100 : 0;
  const isNeutralActive = previewVal === 0;
  const valveSpinDeg = previewVal !== undefined ? previewVal * 32 : 0;

  return (
    <div data-testid={testId} className="w-full max-w-[490px] mx-auto space-y-4 select-none">
      {/* Sculpted Blown-Glass Twin-Chamber Alchemist Conduit With Rounded End-Bulbs */}
      <div className="relative flex items-center justify-center py-2">
        {/* Left Spherical End-Bulb (Disagree Ice Reservoir) */}
        <div
          aria-hidden="true"
          className={`relative z-0 -mr-4 w-14 h-14 rounded-full border-[1.8px] transition-all duration-400 overflow-hidden flex items-end justify-center ${
            disagreePct >= 95
              ? 'border-[#3B9BEF] bg-[#E8F6FF] shadow-[0_0_24px_rgba(73,166,242,0.55)]'
              : 'border-[#BFDDF8] bg-[#F5FAFF] shadow-[inset_0_2px_6px_rgba(73,166,242,0.14)]'
          }`}
        >
          <div
            className="w-full transition-all duration-500 ease-[cubic-bezier(0.34,1.35,0.64,1)]"
            style={{
              height: `${disagreePct >= 95 ? 84 : disagreePct >= 60 ? 48 : disagreePct > 0 ? 22 : 0}%`,
              background: 'linear-gradient(180deg, #93D2FF 0%, #49A6F2 48%, #1C7DD6 100%)',
            }}
          />
          <span className="pointer-events-none absolute top-2 left-2.5 w-3.5 h-2 rounded-full bg-white/90 -rotate-30" />
        </div>

        {/* Left Metallic Gold Collar Ring */}
        <div
          aria-hidden="true"
          className="relative z-20 w-2 h-11 rounded-full bg-gradient-to-b from-[#FFF3A8] via-[#FFD426] to-[#D69A00] border border-[#C88D00]/70 shadow-xs"
        />

        {/* Central Blown-Glass Twin Bridge Chamber */}
        <div className="relative z-10 flex-1 flex items-center rounded-full border-[1.8px] border-[#CBBDF9] bg-gradient-to-b from-[#FFFFFF] to-[#F7F4FF] p-1.5 shadow-[inset_0_3px_10px_rgba(82,39,204,0.1),0_10px_24px_-14px_rgba(82,39,204,0.3)]">
          {/* Left Chamber (Disagree — Ice Crystal Elixir fills right-to-left from center!) */}
          <div className="relative flex-1 h-9 rounded-l-full bg-[#EDF7FF]/75 overflow-hidden flex justify-end">
            <div
              className="relative h-full transition-all duration-500 ease-[cubic-bezier(0.34,1.35,0.64,1)] overflow-hidden"
              style={{
                width: `${disagreePct}%`,
                background: 'linear-gradient(90deg, #1E7FD9 0%, #49A6F2 50%, #A9DCFF 100%)',
                boxShadow: disagreePct > 0 ? '0 0 18px rgba(73,166,242,0.52)' : 'none',
              }}
            >
              <div className="orias-slider-shimmer absolute inset-0 opacity-75" />
              {disagreePct > 0 && (
                <>
                  <span className="orias-potion-bubble absolute left-4 bottom-1 w-2 h-2 rounded-full bg-white/85" />
                  <span
                    className="orias-potion-bubble absolute right-6 bottom-1.5 w-1.5 h-1.5 rounded-full bg-[#FFD426]"
                    style={{ animationDelay: '340ms' }}
                  />
                </>
              )}
            </div>
            <div className="pointer-events-none absolute inset-x-2 top-1 h-1.5 rounded-full bg-white/75" />
          </div>

          {/* Center Rotating Golden Alchemy Core Valve */}
          <div
            className={`relative z-20 w-12 h-12 -mx-2 rounded-full border-2 flex items-center justify-center transition-all duration-350 ${
              isNeutralActive
                ? 'border-[#D99B00] bg-gradient-to-br from-[#FFF4B2] via-[#FFD426] to-[#E6A900] scale-112 shadow-[0_0_24px_rgba(255,212,38,0.85)]'
                : 'border-[#C5B6FA] bg-white shadow-[0_4px_12px_rgba(82,39,204,0.22)]'
            }`}
          >
            <span
              className="inline-flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.45,0.64,1)]"
              style={{ transform: `rotate(${valveSpinDeg}deg)` }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  stroke={isNeutralActive ? '#5227CC' : '#D99B00'}
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  opacity="0.7"
                />
                <path
                  d="M10 2.5 Q11.5 8.5 17.5 10 Q11.5 11.5 10 17.5 Q8.5 11.5 2.5 10 Q8.5 8.5 10 2.5 Z"
                  fill={isNeutralActive ? '#5227CC' : '#FFD426'}
                  stroke={isNeutralActive ? 'none' : '#D99B00'}
                  strokeWidth="0.9"
                />
              </svg>
            </span>
          </div>

          {/* Right Chamber (Agree — Royal Amethyst Elixir fills left-to-right from center!) */}
          <div className="relative flex-1 h-9 rounded-r-full bg-[#F2EEFF]/75 overflow-hidden flex justify-start">
            <div
              className="relative h-full transition-all duration-500 ease-[cubic-bezier(0.34,1.35,0.64,1)] overflow-hidden"
              style={{
                width: `${agreePct}%`,
                background: 'linear-gradient(90deg, #BFA8FA 0%, #7C5AF0 52%, #5227CC 100%)',
                boxShadow: agreePct > 0 ? '0 0 18px rgba(106,62,230,0.52)' : 'none',
              }}
            >
              <div className="orias-slider-shimmer absolute inset-0 opacity-75" />
              {agreePct > 0 && (
                <>
                  <span className="orias-potion-bubble absolute left-6 bottom-1.5 w-2 h-2 rounded-full bg-white/85" />
                  <span
                    className="orias-potion-bubble absolute right-4 bottom-1 w-1.5 h-1.5 rounded-full bg-[#FFD426]"
                    style={{ animationDelay: '420ms' }}
                  />
                </>
              )}
            </div>
            <div className="pointer-events-none absolute inset-x-2 top-1 h-1.5 rounded-full bg-white/75" />
          </div>
        </div>

        {/* Right Metallic Gold Collar Ring */}
        <div
          aria-hidden="true"
          className="relative z-20 w-2 h-11 rounded-full bg-gradient-to-b from-[#FFF3A8] via-[#FFD426] to-[#D69A00] border border-[#C88D00]/70 shadow-xs"
        />

        {/* Right Spherical End-Bulb (Agree Amethyst Reservoir) */}
        <div
          aria-hidden="true"
          className={`relative z-0 -ml-4 w-14 h-14 rounded-full border-[1.8px] transition-all duration-400 overflow-hidden flex items-end justify-center ${
            agreePct >= 95
              ? 'border-[#6A3EE6] bg-[#F3EEFF] shadow-[0_0_24px_rgba(106,62,230,0.55)]'
              : 'border-[#D5CAFA] bg-[#FAF8FF] shadow-[inset_0_2px_6px_rgba(106,62,230,0.12)]'
          }`}
        >
          <div
            className="w-full transition-all duration-500 ease-[cubic-bezier(0.34,1.35,0.64,1)]"
            style={{
              height: `${agreePct >= 95 ? 84 : agreePct >= 60 ? 48 : agreePct > 0 ? 22 : 0}%`,
              background: 'linear-gradient(180deg, #BFA8FA 0%, #7C5AF0 48%, #5227CC 100%)',
            }}
          />
          <span className="pointer-events-none absolute top-2 right-2.5 w-3.5 h-2 rounded-full bg-white/90 rotate-30" />
        </div>
      </div>

      {/* 7 Handcrafted Miniature Corked Potion Vials (Zero Ugly "+3/-3" Boxes!) */}
      <div className="flex items-end justify-between gap-1 sm:gap-2 px-1">
        {ORIAS_LIKERT_OPTIONS.map((opt) => {
          const isSelected = value === opt.value;
          const isHovered = hoveredVal === opt.value;

          return (
            <button
              key={opt.value}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              aria-label={opt.fullLabel}
              data-testid={`${testId}-opt-${opt.value}`}
              onMouseEnter={() => setHoveredVal(opt.value)}
              onMouseLeave={() => setHoveredVal((p) => (p === opt.value ? null : p))}
              onClick={() => {
                setBurstTarget({ val: opt.value, key: Date.now() });
                onChange(opt.value);
              }}
              className="group relative flex flex-col items-center gap-1 p-1 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3EE6]/60 cursor-pointer disabled:opacity-50"
            >
              <GemSparkBurst
                burstKey={burstTarget?.val === opt.value ? burstTarget.key : 0}
              />
              <MiniPotionVial
                side={opt.side}
                weight={opt.weight}
                selected={isSelected}
                hovered={isHovered}
              />
              <span
                aria-hidden="true"
                className={`h-1 rounded-full transition-all duration-200 ${
                  isSelected
                    ? opt.side === 'agree'
                      ? 'w-5 bg-[#6A3EE6]'
                      : opt.side === 'disagree'
                        ? 'w-5 bg-[#49A6F2]'
                        : 'w-5 bg-[#FFD426]'
                    : 'w-1.5 bg-[#D4C5FC]/60 group-hover:w-3 group-hover:bg-[#9E84F7]'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Clean Harmonious Pole Labels + Glowing Reading */}
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="font-display text-xs font-extrabold text-[#1E75C9]">
          ✦ {disagreeLabel}
        </span>
        <span
          className={`font-display text-[11.5px] font-extrabold transition-colors duration-200 ${
            readingOption?.side === 'agree'
              ? 'text-[#5227CC]'
              : readingOption?.side === 'disagree'
                ? 'text-[#1E75C9]'
                : readingOption?.side === 'neutral'
                  ? 'text-[#B88200]'
                  : 'text-[#8B86A8]'
          }`}
        >
          {readingOption?.fullLabel ?? '✦'}
        </span>
        <span className="font-display text-xs font-extrabold text-[#5227CC]">
          {agreeLabel} ✦
        </span>
      </div>
    </div>
  );
}

/**
 * OriasPersonalityAnswerControl — Dispatcher for all 3 High-Craft Orias Psychometric Controls
 */
export function OriasPersonalityAnswerControl(props: OriasPersonalityAnswerControlProps) {
  switch (props.styleVariant) {
    case 'astral-compass':
      return <AstralCompassControl {...props} />;
    case 'elixir-meter':
      return <ElixirMeterControl {...props} />;
    case 'crystal-scale':
    default:
      return <CrystalScaleControl {...props} />;
  }
}
