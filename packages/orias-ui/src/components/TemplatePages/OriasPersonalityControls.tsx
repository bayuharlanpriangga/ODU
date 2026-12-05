import { useState, type CSSProperties } from 'react';
import {
  ORIAS_LIKERT_OPTIONS,
  type OriasLikertOption,
  type OriasLikertValue,
  type OriasPersonalityAnswerStyle,
} from '../../lib/utils/TemplatePages/personalityTest';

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

/**
 * Faceted 3D Crystal Diamond Gem SVG (used on Crystal Scale instead of plain circles!)
 */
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
        ? { top: '#B59BFA', left: '#6D44EA', right: '#3B1899', rim: '#1A1429', star: '#FFD426' }
        : { top: '#F2ECFF', left: '#D4C5FC', right: '#A78BFA', rim: '#5227CC', star: '#5227CC' }
      : side === 'disagree'
        ? selected
          ? { top: '#BFE4FF', left: '#49A6F2', right: '#0A549E', rim: '#1A1429', star: '#FFD426' }
          : { top: '#EEF8FF', left: '#BFE4FF', right: '#7BC3FA', rim: '#0A549E', star: '#0A549E' }
        : selected
          ? { top: '#FFF7C2', left: '#FFD426', right: '#D9A000', rim: '#1A1429', star: '#5227CC' }
          : { top: '#FFFFFF', left: '#E9ECF2', right: '#CBD5E6', rim: '#7C86A2', star: '#7C86A2' };

  return (
    <svg
      width={sizePx}
      height={sizePx}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={`overflow-visible transition-transform duration-200 ${
        selected ? 'scale-115' : hovered ? 'scale-108' : 'scale-100'
      }`}
    >
      {/* Faceted Diamond Polygon */}
      <polygon
        points="22,3 38,16 32,39 12,39 6,16"
        fill={palette.left}
        stroke={palette.rim}
        strokeWidth={selected ? '2.4' : '1.8'}
        strokeLinejoin="round"
      />
      {/* Top Crown Facet */}
      <polygon points="22,3 38,16 22,19 6,16" fill={palette.top} opacity="0.92" />
      {/* Right Shaded Facet */}
      <polygon points="22,19 38,16 32,39 22,39" fill={palette.right} opacity="0.72" />
      {/* Specular Glint */}
      <path d="M13 15 L20 7.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
      {/* Embedded 4-Point Crystal Star */}
      <path
        d="M22 15.5 L23.7 20.3 L28.5 22 L23.7 23.7 L22 28.5 L20.3 23.7 L15.5 22 L20.3 20.3 Z"
        fill={selected ? palette.star : '#FFFFFF'}
        opacity={selected ? 1 : 0.72}
      />
    </svg>
  );
}

/**
 * 1. NERACA KRISTAL (`crystal-scale`)
 * 3D Tilting Astral Balance Scale with 7 Faceted Diamond Gems & Physics Beam!
 */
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

  return (
    <div data-testid={testId} className="w-full space-y-4 select-none">
      {/* Sculpted Tilting Crystal Balance Scale Visualization */}
      <div className="relative mx-auto w-full max-w-[420px] h-[116px] flex flex-col items-center justify-end">
        {/* Ambient Side Glows Responding to Tilt */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-2 w-24 h-24 rounded-full blur-2xl transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle, rgba(124,90,240,0.45), transparent 72%)',
            opacity: tiltDeg < 0 ? 0.95 : 0.22,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-2 w-24 h-24 rounded-full blur-2xl transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle, rgba(73,166,242,0.45), transparent 72%)',
            opacity: tiltDeg > 0 ? 0.95 : 0.22,
          }}
        />

        {/* Dynamic Tilting Beam + Twin Crystal Pans */}
        <div
          className="relative w-[84%] h-3 mb-7 flex items-center justify-between transition-transform duration-500 ease-[cubic-bezier(0.34,1.45,0.64,1)]"
          style={{ transform: `rotate(${tiltDeg}deg)` }}
        >
          {/* Left Agree Crystal Pan */}
          <div
            className="flex flex-col items-center -ml-3 transition-transform duration-500"
            style={{ transform: `rotate(${-tiltDeg}deg)` }}
          >
            <div className="w-[1.5px] h-5 bg-[#5227CC]/55" />
            <div
              className={`w-16 h-4 rounded-b-full border-2 border-[#1A1429] transition-all ${
                tiltDeg < 0
                  ? 'bg-gradient-to-r from-[#6D44EA] to-[#9C7CF8] shadow-[0_0_16px_rgba(82,39,204,0.6)]'
                  : 'bg-[#EFEAFE]'
              }`}
            />
          </div>

          {/* Sculpted Prism Beam Bar */}
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-2.5 rounded-full border-2 border-[#1A1429] bg-gradient-to-r from-[#5227CC] via-[#FFD426] to-[#49A6F2] shadow-sm" />

          {/* Center Pivot Gem */}
          <div className="relative z-10 w-6 h-6 rounded-full border-2 border-[#1A1429] bg-[#FFD426] flex items-center justify-center text-[10px] font-bold text-[#5227CC] shadow-xs">
            ✦
          </div>

          {/* Right Disagree Crystal Pan */}
          <div
            className="flex flex-col items-center -mr-3 transition-transform duration-500"
            style={{ transform: `rotate(${-tiltDeg}deg)` }}
          >
            <div className="w-[1.5px] h-5 bg-[#49A6F2]/65" />
            <div
              className={`w-16 h-4 rounded-b-full border-2 border-[#1A1429] transition-all ${
                tiltDeg > 0
                  ? 'bg-gradient-to-r from-[#49A6F2] to-[#93D2FF] shadow-[0_0_16px_rgba(73,166,242,0.6)]'
                  : 'bg-[#E5F4FF]'
              }`}
            />
          </div>
        </div>

        {/* Center Pedestal Pillar & Base */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 flex flex-col items-center pointer-events-none"
        >
          <div className="w-2.5 h-9 bg-gradient-to-b from-[#7C5AF0] to-[#3B1899] border-x-2 border-[#1A1429]" />
          <div className="w-20 h-3.5 rounded-t-full border-2 border-[#1A1429] bg-gradient-to-r from-[#FFFFFF] via-[#EFEAFE] to-[#E5F4FF]" />
        </div>
      </div>

      {/* 7 Interactive Faceted Crystal Diamond Gems */}
      <div className="flex items-center justify-between gap-1 sm:gap-2.5 max-w-[480px] mx-auto px-1">
        {ORIAS_LIKERT_OPTIONS.map((opt) => {
          const isSelected = value === opt.value;
          const isHovered = hoveredVal === opt.value;
          const sizePx = opt.weight === 3 ? 46 : opt.weight === 2 ? 39 : 33;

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
              className="group relative flex flex-col items-center gap-1 p-1 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] cursor-pointer disabled:opacity-50"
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
              <span
                className={`font-mono text-[9px] font-extrabold transition-colors ${
                  isSelected
                    ? 'text-[#5227CC]'
                    : 'text-[#8A94AC] group-hover:text-[#1A1429]'
                }`}
              >
                {opt.keyHint}
              </span>
            </button>
          );
        })}
      </div>

      {/* Pole Labels + Active Selection Pill */}
      <div className="flex items-center justify-between gap-2 max-w-[480px] mx-auto px-1 pt-0.5">
        <span className="font-display text-xs font-extrabold text-[#5227CC]">
          ✦ {agreeLabel}
        </span>
        <span className="rounded-full border border-[#DCE6F7] bg-white px-3 py-0.5 font-mono text-[10px] font-extrabold text-[#1A1429]">
          {activeOption?.fullLabel ?? selectedOption?.fullLabel ?? 'Pilih batu kristal'}
        </span>
        <span className="font-display text-xs font-extrabold text-[#0A549E]">
          {disagreeLabel} ✦
        </span>
      </div>
    </div>
  );
}

/**
 * 2. KOMPAS RESONANSI ASTRAL (`astral-compass`)
 * 180-Degree Curved Astrolabe Arc with Spring-Rotating Citrine Crystal Needle & 7 Star Nodes!
 */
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
  const needleDeg = activeOption ? activeOption.compassDeg : 0;
  const hasDirection = previewVal !== undefined;

  const cx = 210;
  const cy = 172;
  const radius = 132;

  return (
    <div data-testid={testId} className="w-full space-y-2 select-none">
      <div className="relative mx-auto w-full max-w-[440px]">
        <svg
          viewBox="0 0 420 202"
          fill="none"
          className="w-full h-auto overflow-visible"
        >
          <defs>
            <linearGradient id="orias-compass-arc" x1="50" y1="170" x2="370" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5227CC" />
              <stop offset="50%" stopColor="#FFD426" />
              <stop offset="100%" stopColor="#49A6F2" />
            </linearGradient>
          </defs>

          {/* Outer Decorative Celestial Semicircle Track */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            stroke="url(#orias-compass-arc)"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d={`M ${cx - (radius - 24)} ${cy} A ${radius - 24} ${radius - 24} 0 0 1 ${cx + (radius - 24)} ${cy}`}
            stroke="#C9D7F0"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />

          {/* Glowing Energy Ray from Center Hub to Active Star */}
          {hasDirection && activeOption && (() => {
            const rad = ((activeOption.compassDeg - 90) * Math.PI) / 180;
            const tx = cx + Math.cos(rad) * radius;
            const ty = cy + Math.sin(rad) * radius;
            return (
              <line
                x1={cx}
                y1={cy}
                x2={tx}
                y2={ty}
                stroke={
                  activeOption.side === 'agree'
                    ? '#7C5AF0'
                    : activeOption.side === 'disagree'
                      ? '#49A6F2'
                      : '#FFD426'
                }
                strokeWidth="3.2"
                strokeDasharray="6 4"
                opacity="0.65"
              />
            );
          })()}

          {/* Spring-Rotating Sculpted Citrine Crystal Compass Needle */}
          <g
            style={{
              transformOrigin: `${cx}px ${cy}px`,
              transform: `rotate(${needleDeg}deg)`,
              transition: 'transform 420ms cubic-bezier(0.34, 1.48, 0.64, 1)',
            }}
          >
            <path
              d={`M ${cx} ${cy - 98} L ${cx + 9} ${cy - 10} L ${cx} ${cy + 10} L ${cx - 9} ${cy - 10} Z`}
              fill="#FFD426"
              stroke="#1A1429"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d={`M ${cx} ${cy - 92} L ${cx + 3} ${cy - 16} L ${cx} ${cy - 10} Z`}
              fill="#FFFFFF"
              opacity="0.75"
            />
          </g>

          {/* Central Pivot Crystal Crest */}
          <circle cx={cx} cy={cy} r="18" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2.4" />
          <circle cx={cx} cy={cy} r="10" fill="#5227CC" />
          <text
            x={cx}
            y={cy + 0.5}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#FFD426"
            className="text-[11px] font-bold"
          >
            ✦
          </text>

          {/* 7 Interactive Constellation Star Nodes Along the Arc */}
          {ORIAS_LIKERT_OPTIONS.map((opt) => {
            const rad = ((opt.compassDeg - 90) * Math.PI) / 180;
            const nx = cx + Math.cos(rad) * radius;
            const ny = cy + Math.sin(rad) * radius;
            const isSelected = value === opt.value;
            const isHovered = hoveredVal === opt.value;
            const r = opt.weight === 3 ? 19 : opt.weight === 2 ? 16 : 14;
            const fill =
              opt.side === 'agree'
                ? isSelected
                  ? '#5227CC'
                  : '#EFEAFE'
                : opt.side === 'disagree'
                  ? isSelected
                    ? '#49A6F2'
                    : '#E5F4FF'
                  : isSelected
                    ? '#FFD426'
                    : '#FFFFFF';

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
                {/* Halo Ring on Selection/Hover */}
                {(isSelected || isHovered) && (
                  <circle
                    cx={nx}
                    cy={ny}
                    r={r + 7}
                    fill="none"
                    stroke={isSelected ? '#FFD426' : '#93D2FF'}
                    strokeWidth="2.2"
                    opacity="0.85"
                  />
                )}
                <circle
                  cx={nx}
                  cy={ny}
                  r={isSelected ? r + 2 : isHovered ? r + 1 : r}
                  fill={fill}
                  stroke="#1A1429"
                  strokeWidth={isSelected ? '2.5' : '1.8'}
                />
                <text
                  x={nx}
                  y={ny + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={
                    isSelected
                      ? opt.side === 'neutral'
                        ? '#1A1429'
                        : '#FFD426'
                      : opt.side === 'agree'
                        ? '#5227CC'
                        : opt.side === 'disagree'
                          ? '#0A549E'
                          : '#6F7894'
                  }
                  className="font-mono text-[11px] font-extrabold select-none"
                >
                  {isSelected ? '✦' : opt.keyHint}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Bottom Pole Labels & Live Compass Reading */}
        <div className="flex items-center justify-between gap-2 px-2 -mt-2">
          <span className="font-display text-xs font-extrabold text-[#5227CC]">
            ✦ {agreeLabel}
          </span>
          <span className="rounded-full border border-[#D4C5FC] bg-white px-3 py-0.5 font-mono text-[10px] font-extrabold text-[#1A1429]">
            {activeOption?.fullLabel ?? 'Arahkan kompas ke bintang'}
          </span>
          <span className="font-display text-xs font-extrabold text-[#0A549E]">
            {disagreeLabel} ✦
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. ALIRAN RAMUAN SIHIR (`elixir-meter`)
 * Dual-Chamber Bubbling Crystal Elixir Conduit with 7 Alchemist Vial Notches!
 */
function ElixirMeterControl({
  value,
  onChange,
  agreeLabel = 'Sangat Setuju',
  disagreeLabel = 'Sangat Tidak Setuju',
  disabled = false,
  testId = 'orias-answer-elixir-meter',
}: Omit<OriasPersonalityAnswerControlProps, 'styleVariant'>) {
  const [hoveredVal, setHoveredVal] = useState<OriasLikertValue | null>(null);
  const previewVal = hoveredVal ?? value;
  const activeOption = ORIAS_LIKERT_OPTIONS.find((o) => o.value === previewVal);

  const agreePct = previewVal !== undefined && previewVal > 0 ? (previewVal / 3) * 100 : 0;
  const disagreePct =
    previewVal !== undefined && previewVal < 0 ? (Math.abs(previewVal) / 3) * 100 : 0;
  const isNeutralActive = previewVal === 0;

  return (
    <div data-testid={testId} className="w-full max-w-[480px] mx-auto space-y-4 select-none">
      {/* Sculpted Dual-Chamber Crystal Elixir Tube */}
      <div className="relative flex items-center gap-0 rounded-full border-[2.4px] border-[#1A1429] bg-[#F5F8FD] p-1.5 shadow-[inset_0_3px_8px_rgba(26,20,41,0.12),0_6px_18px_-10px_rgba(82,39,204,0.3)]">
        {/* Left Chamber (Agree — Royal Amethyst Elixir fills right-to-left from center!) */}
        <div className="relative flex-1 h-9 rounded-l-full bg-[#ECE8FA]/65 overflow-hidden flex justify-end">
          <div
            className="relative h-full transition-all duration-500 ease-[cubic-bezier(0.34,1.35,0.64,1)] overflow-hidden"
            style={{
              width: `${agreePct}%`,
              background: 'linear-gradient(90deg, #3B1899 0%, #5227CC 48%, #8F6BF8 100%)',
              boxShadow: agreePct > 0 ? '0 0 18px rgba(82,39,204,0.55)' : 'none',
            }}
          >
            <div className="orias-slider-shimmer absolute inset-0 opacity-70" />
            {agreePct > 0 && (
              <>
                <span className="orias-potion-bubble absolute left-4 bottom-1 w-2 h-2 rounded-full bg-white/75" />
                <span
                  className="orias-potion-bubble absolute right-5 bottom-1 w-1.5 h-1.5 rounded-full bg-[#FFD426]"
                  style={{ animationDelay: '450ms' }}
                />
              </>
            )}
          </div>
          {/* Glass Tube Specular Shine */}
          <div className="pointer-events-none absolute inset-x-2 top-1 h-1.5 rounded-full bg-white/55" />
        </div>

        {/* Center Citrine Core Valve */}
        <div
          className={`relative z-10 w-10 h-10 -mx-1 rounded-full border-[2.4px] border-[#1A1429] flex items-center justify-center transition-all duration-300 ${
            isNeutralActive
              ? 'bg-[#FFD426] scale-112 shadow-[0_0_18px_rgba(255,212,38,0.85)]'
              : 'bg-white'
          }`}
        >
          <span
            className={`text-sm font-bold ${
              isNeutralActive ? 'text-[#5227CC]' : 'text-[#FFD426] drop-shadow-[0_1px_1px_#1A1429]'
            }`}
          >
            ✦
          </span>
        </div>

        {/* Right Chamber (Disagree — Ice Crystal Elixir fills left-to-right from center!) */}
        <div className="relative flex-1 h-9 rounded-r-full bg-[#E5F4FF]/65 overflow-hidden flex justify-start">
          <div
            className="relative h-full transition-all duration-500 ease-[cubic-bezier(0.34,1.35,0.64,1)] overflow-hidden"
            style={{
              width: `${disagreePct}%`,
              background: 'linear-gradient(90deg, #93D2FF 0%, #49A6F2 55%, #0A549E 100%)',
              boxShadow: disagreePct > 0 ? '0 0 18px rgba(73,166,242,0.55)' : 'none',
            }}
          >
            <div className="orias-slider-shimmer absolute inset-0 opacity-70" />
            {disagreePct > 0 && (
              <>
                <span className="orias-potion-bubble absolute left-5 bottom-1 w-2 h-2 rounded-full bg-white/80" />
                <span
                  className="orias-potion-bubble absolute right-4 bottom-1 w-1.5 h-1.5 rounded-full bg-[#FFD426]"
                  style={{ animationDelay: '380ms' }}
                />
              </>
            )}
          </div>
          <div className="pointer-events-none absolute inset-x-2 top-1 h-1.5 rounded-full bg-white/55" />
        </div>
      </div>

      {/* 7 Sculpted Alchemist Vial Buttons */}
      <div className="grid grid-cols-7 gap-1.5">
        {ORIAS_LIKERT_OPTIONS.map((opt) => {
          const isSelected = value === opt.value;
          const activeClass =
            opt.side === 'agree'
              ? 'border-[#1A1429] bg-gradient-to-b from-[#6D44EA] to-[#5227CC] text-white shadow-[0_3px_0_#3B1899] -translate-y-0.5'
              : opt.side === 'disagree'
                ? 'border-[#1A1429] bg-gradient-to-b from-[#64B7F7] to-[#2487DC] text-white shadow-[0_3px_0_#0A549E] -translate-y-0.5'
                : 'border-[#1A1429] bg-gradient-to-b from-[#FFE678] to-[#FFD426] text-[#1A1429] shadow-[0_3px_0_#C99700] -translate-y-0.5';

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
              onClick={() => onChange(opt.value)}
              className={`rounded-[13px] border-2 py-2 px-1 flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer disabled:opacity-50 ${
                isSelected
                  ? activeClass
                  : 'border-[#DCE6F7] bg-white text-[#4A5168] hover:border-[#7C5AF0] hover:-translate-y-0.5'
              }`}
            >
              <span className="font-mono text-xs font-extrabold leading-none">
                {isSelected ? '✦' : opt.keyHint}
              </span>
              <span className="font-mono text-[8px] font-bold opacity-85">
                {opt.value > 0 ? `+${opt.value}` : opt.value === 0 ? '0' : opt.value}
              </span>
            </button>
          );
        })}
      </div>

      {/* Pole Labels + Active Reading */}
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="font-display text-xs font-extrabold text-[#5227CC]">
          ✦ {agreeLabel}
        </span>
        <span className="rounded-full border border-[#DCE6F7] bg-white px-3 py-0.5 font-mono text-[10px] font-extrabold text-[#1A1429]">
          {activeOption?.fullLabel ?? 'Pilih takaran ramuan'}
        </span>
        <span className="font-display text-xs font-extrabold text-[#0A549E]">
          {disagreeLabel} ✦
        </span>
      </div>
    </div>
  );
}

/**
 * OriasPersonalityAnswerControl — Dispatcher for all 3 Unique Orias Psychometric Controls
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
