import { Fragment, useId, useMemo, useState } from 'react';
import type { OriasAstrologyPlanetId } from '../../../lib/catalogs/Metaphysics/astrology';
import {
  INTEGRATION_JUNCTION,
  ORIAS_HD_CENTERS,
  ORIAS_HD_CENTER_BY_ID,
  ORIAS_HD_CENTER_POLYGONS,
  ORIAS_HD_CHANNELS,
  ORIAS_HD_GATE_BY_NUMBER,
  ORIAS_HD_GATE_POSITIONS,
  ORIAS_HD_PLANETS,
  buildChannelHalves,
  computeHumanDesignChart,
  type OriasHdActivation,
  type OriasHdActivationSide,
  type OriasHdCenterId,
  type OriasHdCenterMeta,
  type OriasHdPlanetId,
  type OriasHdVariables,
} from '../../../lib/utils/Metaphysics/humanDesign';
import { OriasAstrologyIcon } from '../Astrology/Icons/OriasAstrologyIcon';

export type OriasHdSelection =
  | { kind: 'center'; centerId: OriasHdCenterId }
  | { kind: 'channel'; channelId: string }
  | { kind: 'gate'; gate: number }
  | null;

export interface OriasHumanDesignChartProps {
  /** 13 Unconscious / Body planetary activations (Design — Left column, Ruby-Rose) */
  designActivations: readonly OriasHdActivation[];
  /** 13 Conscious / Mind planetary activations (Personality — Right column, Royal Amethyst) */
  personalityActivations: readonly OriasHdActivation[];
  /** Optional 4 Variable arrows flanking Head & Ajna */
  variables?: OriasHdVariables;
  /** Show left (Design) and right (Personality) planetary columns (default true) */
  showPlanetColumns?: boolean;
  /** Show subtle numbers for inactive gates (default true) */
  showInactiveGates?: boolean;
  /** Show the 4 Variable arrows flanking the Head/Ajna (default true) */
  showVariables?: boolean;
  /** Show the 3 compact legend pills (Design, Personality, Both) below the BodyGraph (default true) */
  showLegend?: boolean;
  /** Controlled selection */
  selection?: OriasHdSelection;
  /** Callback when a center, channel, or gate is clicked or deselected */
  onSelectionChange?: (next: OriasHdSelection) => void;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const DESIGN_COLOR = '#E53E6A';
const DESIGN_GLOW = 'rgba(229, 62, 106, 0.24)';

const PERSONALITY_COLOR = '#4E25C4';
const PERSONALITY_GLOW = 'rgba(78, 37, 196, 0.24)';

const DEFAULT_VARIABLES: OriasHdVariables = {
  digestion: 'left',
  environment: 'right',
  perspective: 'right',
  motivation: 'left',
};

const CELESTIAL_SPARKLES = [
  { x: 156, y: 42, r: 4.8, color: '#FFD426', delay: '0s' },
  { x: 324, y: 46, r: 4.2, color: '#49A6F2', delay: '0.8s' },
  { x: 112, y: 204, r: 4.4, color: '#7C5AF0', delay: '1.4s' },
  { x: 368, y: 200, r: 4.8, color: '#FFD426', delay: '0.5s' },
  { x: 48, y: 380, r: 4.2, color: '#49A6F2', delay: '1.9s' },
  { x: 432, y: 376, r: 4.4, color: '#7C5AF0', delay: '1.1s' },
  { x: 84, y: 626, r: 4.6, color: '#FFD426', delay: '1.6s' },
  { x: 396, y: 624, r: 4.2, color: '#49A6F2', delay: '2.2s' },
] as const;

function fourPointStarPath(cx: number, cy: number, r: number): string {
  const ir = r * 0.28;
  return `M ${cx} ${cy - r} Q ${cx + ir * 0.4} ${cy - ir * 0.4} ${cx + r} ${cy} Q ${cx + ir * 0.4} ${cy + ir * 0.4} ${cx} ${cy + r} Q ${cx - ir * 0.4} ${cy + ir * 0.4} ${cx - r} ${cy} Q ${cx - ir * 0.4} ${cy - ir * 0.4} ${cx} ${cy - r} Z`;
}

/** Builds a refined micro-rounded SVG path directly from the canonical center polygon vertices */
function getCenterShapePath(center: OriasHdCenterMeta): string {
  const pts = ORIAS_HD_CENTER_POLYGONS[center.id];
  if (center.shape === 'square') {
    const [x1, y1] = pts[0];
    const [x2, y2] = pts[2];
    const r = 11;
    return `M ${x1 + r} ${y1} H ${x2 - r} Q ${x2} ${y1} ${x2} ${y1 + r} V ${y2 - r} Q ${x2} ${y2} ${x2 - r} ${y2} H ${x1 + r} Q ${x1} ${y2} ${x1} ${y2 - r} V ${y1 + r} Q ${x1} ${y1} ${x1 + r} ${y1} Z`;
  }
  const cornerRadius = 4.5;
  const segments: string[] = [];
  for (let i = 0; i < pts.length; i += 1) {
    const prev = pts[(i - 1 + pts.length) % pts.length];
    const curr = pts[i];
    const next = pts[(i + 1) % pts.length];
    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const len1 = Math.hypot(v1x, v1y) || 1;
    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const len2 = Math.hypot(v2x, v2y) || 1;
    const r = Math.min(cornerRadius, len1 * 0.25, len2 * 0.25);
    const pStartX = curr[0] + (v1x / len1) * r;
    const pStartY = curr[1] + (v1y / len1) * r;
    const pEndX = curr[0] + (v2x / len2) * r;
    const pEndY = curr[1] + (v2y / len2) * r;
    if (i === 0) {
      segments.push(`M ${pStartX.toFixed(2)} ${pStartY.toFixed(2)}`);
    } else {
      segments.push(`L ${pStartX.toFixed(2)} ${pStartY.toFixed(2)}`);
    }
    segments.push(
      `Q ${curr[0].toFixed(2)} ${curr[1].toFixed(2)} ${pEndX.toFixed(2)} ${pEndY.toFixed(2)}`
    );
  }
  segments.push('Z');
  return segments.join(' ');
}

/** Crisp matching Orias vector icon for Earth (⊕) alongside official OriasAstrologyIcon */
function HdPlanetGlyph({
  planet,
  active,
  tint,
}: {
  planet: OriasHdPlanetId;
  active: boolean;
  tint: string;
}) {
  if (planet === 'earth') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="12"
          cy="12"
          r="7.5"
          fill={tint}
          fillOpacity={active ? 0.2 : 0.1}
          stroke={tint}
          strokeWidth="1.8"
        />
        <path
          d="M12 4.5V19.5M4.5 12H19.5"
          stroke={tint}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <OriasAstrologyIcon
      id={planet as OriasAstrologyPlanetId}
      size={16}
      strokeWidth={1.75}
      active={active}
      showSpark={false}
    />
  );
}

/** Graceful calligraphic celestial variable arrow (no bulky pill box!) */
function CelestialVariableArrow({
  x,
  y,
  dir,
  color,
  label,
}: {
  x: number;
  y: number;
  dir: 'left' | 'right';
  color: string;
  label: string;
}) {
  const isLeft = dir === 'left';
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Delicate tapered arrow shaft */}
      <line
        x1="-18"
        y1="0"
        x2="18"
        y2="0"
        stroke={color}
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Arrowhead */}
      {isLeft ? (
        <path
          d="M -11 -4.8 L -19 0 L -11 4.8 L -13.5 0 Z"
          fill={color}
        />
      ) : (
        <path
          d="M 11 -4.8 L 19 0 L 11 4.8 L 13.5 0 Z"
          fill={color}
        />
      )}
      {/* Tiny 4-point star fletching at tail */}
      <path
        d={fourPointStarPath(isLeft ? 18 : -18, 0, 3.6)}
        fill="#FFD426"
        stroke={color}
        strokeWidth="0.7"
      />
      {/* Refined micro-label */}
      <text
        x="0"
        y="12"
        textAnchor="middle"
        fontSize="6.6"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="var(--font-mono, monospace)"
        fill={color}
        fillOpacity="0.75"
      >
        {label}
      </text>
    </g>
  );
}

/**
 * OriasHumanDesignChart — Luxury Magical & Playful Human Design BodyGraph
 * Sacred-geometry celestial backdrop, faceted crystal 9 Centers, luminous energy meridians
 * across 36 canonical Channels & 64 precision Gates, graceful Variable arrows, and unified
 * Design / Personality planetary columns powered by OriasAstrologyIcon.
 */
export function OriasHumanDesignChart({
  designActivations,
  personalityActivations,
  variables = DEFAULT_VARIABLES,
  showPlanetColumns = true,
  showInactiveGates = true,
  showVariables = true,
  showLegend = true,
  selection,
  onSelectionChange,
  ariaLabel = 'Diagram BodyGraph Human Design Orias',
  className = '',
  testId = 'orias-human-design-chart',
}: OriasHumanDesignChartProps) {
  const uid = useId().replace(/:/g, '');
  const stripePatternId = `orias-hd-stripe-${uid}`;
  const prismGradId = `orias-hd-prism-${uid}`;
  const auraCoreGradId = `orias-hd-aura-core-${uid}`;
  const spineGradId = `orias-hd-spine-${uid}`;
  const crystalShadowId = `orias-hd-cshadow-${uid}`;
  const glassFacetGradId = `orias-hd-facet-${uid}`;

  const [internalSelection, setInternalSelection] = useState<OriasHdSelection>(null);
  const isControlled = selection !== undefined;
  const activeSelection = isControlled ? selection : internalSelection;

  const setSelection = (next: OriasHdSelection) => {
    if (!isControlled) setInternalSelection(next);
    onSelectionChange?.(next);
  };

  const computed = useMemo(
    () => computeHumanDesignChart(designActivations, personalityActivations),
    [designActivations, personalityActivations]
  );

  const channelGeometries = useMemo(
    () => ORIAS_HD_CHANNELS.map((ch) => ({ channel: ch, geom: buildChannelHalves(ch) })),
    []
  );

  const definedChannelIdSet = useMemo(
    () => new Set(computed.definedChannels.map((c) => c.id)),
    [computed.definedChannels]
  );

  const designByPlanet = useMemo(
    () => new Map(designActivations.map((a) => [a.planet, a])),
    [designActivations]
  );
  const personalityByPlanet = useMemo(
    () => new Map(personalityActivations.map((a) => [a.planet, a])),
    [personalityActivations]
  );

  const highlighted = useMemo(() => {
    const centers = new Set<OriasHdCenterId>();
    const channels = new Set<string>();
    const gates = new Set<number>();

    if (!activeSelection) return { centers, channels, gates };

    if (activeSelection.kind === 'center') {
      centers.add(activeSelection.centerId);
      for (const ch of ORIAS_HD_CHANNELS) {
        if (ch.centers[0] === activeSelection.centerId || ch.centers[1] === activeSelection.centerId) {
          if (computed.activeGates.has(ch.gates[0]) || computed.activeGates.has(ch.gates[1])) {
            channels.add(ch.id);
          }
        }
      }
      for (const g of ORIAS_HD_CENTER_BY_ID[activeSelection.centerId].gates) {
        if (computed.activeGates.has(g)) gates.add(g);
      }
    } else if (activeSelection.kind === 'channel') {
      channels.add(activeSelection.channelId);
      const found = ORIAS_HD_CHANNELS.find((c) => c.id === activeSelection.channelId);
      if (found) {
        gates.add(found.gates[0]);
        gates.add(found.gates[1]);
        centers.add(found.centers[0]);
        centers.add(found.centers[1]);
      }
    } else if (activeSelection.kind === 'gate') {
      gates.add(activeSelection.gate);
      const pos = ORIAS_HD_GATE_BY_NUMBER[activeSelection.gate];
      if (pos) centers.add(pos.center);
      for (const ch of ORIAS_HD_CHANNELS) {
        if (ch.gates[0] === activeSelection.gate || ch.gates[1] === activeSelection.gate) {
          channels.add(ch.id);
          // Also keep connected partner center luminous when the channel is defined
          if (definedChannelIdSet.has(ch.id)) {
            centers.add(ch.centers[0]);
            centers.add(ch.centers[1]);
          }
        }
      }
    }

    return { centers, channels, gates };
  }, [activeSelection, computed.activeGates, definedChannelIdSet]);

  const getActivationStroke = (side: OriasHdActivationSide | undefined): string => {
    if (side === 'design') return DESIGN_COLOR;
    if (side === 'personality') return PERSONALITY_COLOR;
    if (side === 'both') return `url(#${stripePatternId})`;
    return 'transparent';
  };

  const getActivationGlow = (side: OriasHdActivationSide | undefined): string => {
    if (side === 'design') return DESIGN_GLOW;
    if (side === 'personality') return PERSONALITY_GLOW;
    return 'rgba(124, 90, 240, 0.28)';
  };

  const toggleCenter = (centerId: OriasHdCenterId) => {
    if (activeSelection?.kind === 'center' && activeSelection.centerId === centerId) {
      setSelection(null);
    } else {
      setSelection({ kind: 'center', centerId });
    }
  };

  const toggleChannel = (channelId: string) => {
    if (activeSelection?.kind === 'channel' && activeSelection.channelId === channelId) {
      setSelection(null);
    } else {
      setSelection({ kind: 'channel', channelId });
    }
  };

  const toggleGate = (gate: number) => {
    if (activeSelection?.kind === 'gate' && activeSelection.gate === gate) {
      setSelection(null);
    } else {
      setSelection({ kind: 'gate', gate });
    }
  };

  const renderPlanetColumn = (side: 'design' | 'personality') => {
    const isDesign = side === 'design';
    const map = isDesign ? designByPlanet : personalityByPlanet;
    const title = isDesign ? 'Design' : 'Personality';
    const sub = isDesign ? 'Bawah Sadar' : 'Sadar';
    const accent = isDesign ? DESIGN_COLOR : PERSONALITY_COLOR;

    return (
      <div
        data-testid={`${testId}-col-${side}`}
        className={`relative overflow-hidden rounded-[20px] border p-2.5 flex flex-col gap-1 backdrop-blur-xs shadow-[0_10px_28px_-18px_rgba(82,39,204,0.24)] ${
          isDesign
            ? 'bg-gradient-to-b from-[#FFF6F8]/95 via-white/95 to-[#FFF9FA]/95 border-[#F4CAD7]'
            : 'bg-gradient-to-b from-[#F5F1FF]/95 via-white/95 to-[#F6FAFF]/95 border-[#D6CBFA]'
        }`}
      >
        {/* Top Iridescent Hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2.5px]"
          style={{
            background: isDesign
              ? 'linear-gradient(90deg, #E53E6A 0%, #FFB3C6 55%, #FFD426 100%)'
              : 'linear-gradient(90deg, #5227CC 0%, #49A6F2 60%, #FFD426 100%)',
          }}
        />

        <div className="px-1.5 pt-1 pb-2 mb-0.5 border-b border-[#EAEFF8] flex items-center justify-between gap-1.5">
          <div className="min-w-0">
            <p
              className="font-display text-xs font-extrabold leading-tight truncate flex items-center gap-1"
              style={{ color: accent }}
            >
              <span className="text-[10px]">✦</span>
              <span>{title}</span>
            </p>
            <p className="font-mono text-[9px] text-[#64748B] uppercase tracking-wider mt-0.5">
              {sub}
            </p>
          </div>
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0 ring-2 ring-white shadow-xs"
            style={{ backgroundColor: accent }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-0.5">
          {ORIAS_HD_PLANETS.map((planet) => {
            const act = map.get(planet.id);
            if (!act) return null;
            const isGateHighlighted = highlighted.gates.has(act.gate);
            const gateSide = computed.activeGates.get(act.gate);

            return (
              <button
                key={`${side}-${planet.id}`}
                type="button"
                onClick={() => toggleGate(act.gate)}
                data-testid={`${testId}-planet-${side}-${planet.id}`}
                title={`${planet.label}: Gate ${act.gate}.${act.line}`}
                className={`group w-full px-2 py-1.5 rounded-[11px] border text-left flex items-center justify-between gap-1.5 transition-all duration-150 cursor-pointer ${
                  isGateHighlighted
                    ? isDesign
                      ? 'bg-[#FFE6EE] border-[#E53E6A] shadow-[0_3px_10px_-6px_rgba(229,62,106,0.45)]'
                      : 'bg-[#ECE4FF] border-[#5227CC] shadow-[0_3px_10px_-6px_rgba(82,39,204,0.45)]'
                    : 'bg-white/70 border-transparent hover:border-[#DCE5F5] hover:bg-white'
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <HdPlanetGlyph
                    planet={planet.id}
                    active={isGateHighlighted}
                    tint={accent}
                  />
                  <span className="font-mono text-[11.5px] font-extrabold tabular-nums text-[#1A1429]">
                    {act.gate}
                    <span className="text-[#78829A] font-semibold">.{act.line}</span>
                  </span>
                </span>
                {gateSide === 'both' && (
                  <span
                    title="Aktif di Design & Personality"
                    className="text-[9.5px] text-[#E5B800] font-bold shrink-0"
                  >
                    ✦
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div data-testid={testId} className={`w-full space-y-4 ${className}`}>
      {/* Tight, Unified Museum-Grade 3-Column Composition */}
      <div
        className={
          showPlanetColumns
            ? 'w-full max-w-[828px] mx-auto grid grid-cols-1 lg:grid-cols-[158px_minmax(0,1fr)_158px] gap-4 items-center'
            : 'flex justify-center'
        }
      >
        {showPlanetColumns && (
          <div className="order-2 lg:order-1">{renderPlanetColumn('design')}</div>
        )}

        {/* Center: Luxury Magical & Playful BodyGraph SVG */}
        <div className="order-1 lg:order-2 flex justify-center w-full">
          <div className="relative w-full max-w-[476px]">
            <svg
              viewBox="0 0 480 680"
              role="img"
              aria-label={ariaLabel}
              onClick={() => setSelection(null)}
              className="w-full h-auto block select-none overflow-visible"
            >
              <defs>
                {/* 4-Color Orias Iridescent Prism Gradient */}
                <linearGradient id={prismGradId} x1="60" y1="24" x2="420" y2="656" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#5227CC" />
                  <stop offset="35%" stopColor="#49A6F2" />
                  <stop offset="70%" stopColor="#93D2FF" />
                  <stop offset="100%" stopColor="#FFD426" />
                </linearGradient>

                {/* Soft Celestial Aura Mist Behind Sacred Geometry */}
                <radialGradient id={auraCoreGradId} cx="50%" cy="52%" r="50%">
                  <stop offset="0%" stopColor="#EFEAFE" stopOpacity="0.62" />
                  <stop offset="44%" stopColor="#E6F4FF" stopOpacity="0.38" />
                  <stop offset="76%" stopColor="#FFFBE6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>

                {/* Gossamer Central Spine Light Meridian */}
                <linearGradient id={spineGradId} x1="240" y1="16" x2="240" y2="668" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFD426" stopOpacity="0" />
                  <stop offset="14%" stopColor="#FFD426" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#49A6F2" stopOpacity="0.35" />
                  <stop offset="86%" stopColor="#7C5AF0" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0" />
                </linearGradient>

                {/* Diagonal Faceted Glass Reflection Overlay for Cut-Crystal Centers */}
                <linearGradient id={glassFacetGradId} x1="0%" y1="0%" x2="85%" y2="85%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
                  <stop offset="44%" stopColor="#FFFFFF" stopOpacity="0.16" />
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>

                {/* Soft Luminous Ambient Shadow for Floating Crystal Centers */}
                <filter id={crystalShadowId} x="-22%" y="-22%" width="144%" height="144%">
                  <feDropShadow dx="0" dy="4" stdDeviation="4.5" floodColor="#5227CC" floodOpacity="0.13" />
                </filter>

                {/* Dual-Activated (Design + Personality) Refined Diagonal Stripe Pattern */}
                <pattern
                  id={stripePatternId}
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <rect width="4" height="8" fill={DESIGN_COLOR} />
                  <rect x="4" width="4" height="8" fill={PERSONALITY_COLOR} />
                </pattern>

                {/* Individual Silk-Luminous Crystal Gradients + ClipPaths for all 9 Centers */}
                {ORIAS_HD_CENTERS.map((center) => (
                  <Fragment key={`defs-${center.id}`}>
                    <linearGradient
                      id={`orias-hd-c-${center.id}-${uid}`}
                      x1="15%"
                      y1="0%"
                      x2="85%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor={center.fillStart} />
                      <stop offset="100%" stopColor={center.fillEnd} />
                    </linearGradient>
                    <clipPath id={`orias-hd-clip-${center.id}-${uid}`}>
                      <path d={getCenterShapePath(center)} />
                    </clipPath>
                  </Fragment>
                ))}
              </defs>

              {/* LAYER 0: SACRED GEOMETRY CELESTIAL AURA & ASTROLABE MANDALA (No Cartoon Outline!) */}
              <g aria-hidden="true">
                {/* Soft Atmospheric Nebula Veil */}
                <ellipse cx="240" cy="368" rx="224" ry="306" fill={`url(#${auraCoreGradId})`} />

                {/* Central Spine Light Axis */}
                <line
                  x1="240"
                  y1="14"
                  x2="240"
                  y2="670"
                  stroke={`url(#${spineGradId})`}
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                />

                {/* Sacred Geometry Astrolabe Rings Centered on the G Center (Heart of the Chart!) */}
                <circle
                  cx="240"
                  cy="378"
                  r="142"
                  fill="none"
                  stroke={`url(#${prismGradId})`}
                  strokeWidth="1"
                  strokeOpacity="0.34"
                />
                <circle
                  cx="240"
                  cy="378"
                  r="186"
                  fill="none"
                  stroke={`url(#${prismGradId})`}
                  strokeWidth="1.05"
                  strokeDasharray="2 7"
                  strokeOpacity="0.48"
                  className="orias-bc-orbit-spin-slow"
                />
                <circle
                  cx="240"
                  cy="378"
                  r="222"
                  fill="none"
                  stroke="#C7D7F2"
                  strokeWidth="0.85"
                  strokeOpacity="0.45"
                />

                {/* Delicate Crown Halo Arc Above the Head Center */}
                <path
                  d="M 176 92 A 74 74 0 0 1 304 92"
                  fill="none"
                  stroke={`url(#${prismGradId})`}
                  strokeWidth="1.15"
                  strokeDasharray="2.5 5"
                  strokeOpacity="0.52"
                />
                <path
                  d="M 190 78 A 56 56 0 0 1 290 78"
                  fill="none"
                  stroke="#FFD426"
                  strokeWidth="0.9"
                  strokeOpacity="0.48"
                />

                {/* Four Tiny Sacred Compass Diamonds on the Outer Astrolabe Ring */}
                {[
                  { x: 240, y: 156 },
                  { x: 426, y: 378 },
                  { x: 54, y: 378 },
                  { x: 240, y: 600 },
                ].map((pt, i) => (
                  <path
                    key={`compass-${i}`}
                    d={fourPointStarPath(pt.x, pt.y, 3.2)}
                    fill="#FFFFFF"
                    stroke="#8EA8D8"
                    strokeWidth="0.85"
                    opacity="0.7"
                  />
                ))}

                {/* Editorial Twinkling 4-Point Orias Stardust */}
                {CELESTIAL_SPARKLES.map((sp, idx) => (
                  <path
                    key={idx}
                    d={fourPointStarPath(sp.x, sp.y, sp.r)}
                    fill={sp.color}
                    stroke="#5227CC"
                    strokeWidth="0.45"
                    strokeLinejoin="round"
                    className="orias-bc-twinkle"
                    style={{ animationDelay: sp.delay }}
                  />
                ))}
              </g>

              {/* LAYER 0B: GRACEFUL CELESTIAL VARIABLE ARROWS */}
              {showVariables && (
                <g data-testid={`${testId}-variables`} aria-hidden="true">
                  <CelestialVariableArrow
                    x={136}
                    y={64}
                    dir={variables.digestion}
                    color={DESIGN_COLOR}
                    label="PHS"
                  />
                  <CelestialVariableArrow
                    x={136}
                    y={104}
                    dir={variables.environment}
                    color={DESIGN_COLOR}
                    label="ENV"
                  />
                  <CelestialVariableArrow
                    x={344}
                    y={64}
                    dir={variables.perspective}
                    color={PERSONALITY_COLOR}
                    label="PER"
                  />
                  <CelestialVariableArrow
                    x={344}
                    y={104}
                    dir={variables.motivation}
                    color={PERSONALITY_COLOR}
                    label="MOT"
                  />
                </g>
              )}

              {/* LAYER 1 + LAYER 2 FUSED: ONE UNIFIED SCULPTURAL BODYGRAPH (Channels & Centers Joined Seamlessly!) */}
              <g filter={`url(#${crystalShadowId})`}>
                {/* 1. ALL 36 CHANNELS (Translucent Crystal Tracks + Seamless Luminous Energy Conduits) */}
                <g data-testid={`${testId}-channels`}>
                  {/* 1a. Unified Seamless Outer Crystal Conduit Skeleton */}
                  {channelGeometries.map(({ channel, geom }) => {
                    const isHighlighted = highlighted.channels.has(channel.id);
                    const isDimmed = activeSelection !== null && !isHighlighted;
                    return (
                      <g key={`track-${channel.id}`}>
                        <path
                          d={geom.fullPath}
                          fill="none"
                          stroke={isDimmed ? '#E1E8F4' : '#CBD8EE'}
                          strokeWidth="5.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d={geom.fullPath}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="3.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    );
                  })}

                  {/* 1b. Luminous Active Energy Conduits Flowing Directly Into Centers */}
                  {channelGeometries.map(({ channel, geom }) => {
                    const [gA, gB] = channel.gates;
                    const sideA = computed.activeGates.get(gA);
                    const sideB = computed.activeGates.get(gB);
                    const isDefined = definedChannelIdSet.has(channel.id);
                    const hasAny = Boolean(sideA || sideB);
                    const isHighlighted = highlighted.channels.has(channel.id);
                    const isDimmed = activeSelection !== null && !isHighlighted;

                    return (
                      <g
                        key={channel.id}
                        role="button"
                        tabIndex={0}
                        data-testid={`${testId}-channel-${channel.id}`}
                        aria-label={`Kanal ${channel.id} ${channel.labelId} (${
                          isDefined ? 'Terdefinisi' : hasAny ? 'Hanging Gate' : 'Terbuka'
                        })`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleChannel(channel.id);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleChannel(channel.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        {/* Generous Transparent Hit Target */}
                        <path
                          d={geom.fullPath}
                          fill="none"
                          stroke="transparent"
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Soft Colored Energy Bloom Behind Highlighted or Defined Conduits */}
                        {isHighlighted && hasAny && (
                          <path
                            d={geom.fullPath}
                            fill="none"
                            stroke="#FFD426"
                            strokeWidth="10"
                            strokeOpacity="0.45"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                        {!isHighlighted && !isDimmed && sideA && (
                          <path
                            d={geom.halfAPath}
                            fill="none"
                            stroke={getActivationGlow(sideA)}
                            strokeWidth="7.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                        {!isHighlighted && !isDimmed && sideB && (
                          <path
                            d={geom.halfBPath}
                            fill="none"
                            stroke={getActivationGlow(sideB)}
                            strokeWidth="7.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}

                        {/* Sleek Active Energy Ribbon — Gate A Half */}
                        {sideA && (
                          <path
                            d={geom.halfAPath}
                            fill="none"
                            stroke={getActivationStroke(sideA)}
                            strokeWidth="4.2"
                            strokeOpacity={isDimmed ? 0.28 : 1}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}

                        {/* Sleek Active Energy Ribbon — Gate B Half */}
                        {sideB && (
                          <path
                            d={geom.halfBPath}
                            fill="none"
                            stroke={getActivationStroke(sideB)}
                            strokeWidth="4.2"
                            strokeOpacity={isDimmed ? 0.28 : 1}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}

                        {/* Delicate Inner Light Thread Along Defined Full Channels */}
                        {isDefined && !isDimmed && (
                          <path
                            d={geom.fullPath}
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth={isHighlighted ? '1.35' : '0.95'}
                            strokeOpacity={isHighlighted ? 0.72 : 0.42}
                            strokeDasharray={isHighlighted ? '5 5' : undefined}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={isHighlighted ? 'orias-bc-aspect-flow' : undefined}
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Jeweled 4-Point Star Node at Integration Circuit Hub (20-10-34-57) */}
                  <g aria-hidden="true">
                    <circle
                      cx={INTEGRATION_JUNCTION.x}
                      cy={INTEGRATION_JUNCTION.y}
                      r="6"
                      fill="#FFFFFF"
                      stroke="#C7D7F2"
                      strokeWidth="1.15"
                    />
                    <path
                      d={fourPointStarPath(INTEGRATION_JUNCTION.x, INTEGRATION_JUNCTION.y, 4.4)}
                      fill={
                        computed.activeGates.has(20) ||
                        computed.activeGates.has(10) ||
                        computed.activeGates.has(34) ||
                        computed.activeGates.has(57)
                          ? '#FFD426'
                          : '#D5E0F3'
                      }
                      stroke="#5227CC"
                      strokeWidth="0.7"
                    />
                  </g>
                </g>

                {/* 2. THE 9 FACETED CRYSTAL ENERGY CENTERS (100% Opaque Solid Base — Zero Bleed-Through!) */}
                <g data-testid={`${testId}-centers`}>
                  {ORIAS_HD_CENTERS.map((center) => {
                    const isDefined = computed.definedCenters.has(center.id);
                    const isSelected =
                      activeSelection?.kind === 'center' && activeSelection.centerId === center.id;
                    const isRelated = highlighted.centers.has(center.id);
                    const isDimmed = activeSelection !== null && !isRelated;
                    const shapePath = getCenterShapePath(center);

                    return (
                      <g
                        key={center.id}
                        role="button"
                        tabIndex={0}
                        data-testid={`${testId}-center-${center.id}`}
                        aria-pressed={isSelected}
                        aria-label={`${center.labelId} — ${isDefined ? 'Terdefinisi' : 'Terbuka'}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCenter(center.id);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleCenter(center.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        {/* Click-Only Glowing Orias Prismatic Selection Ring */}
                        {isSelected && (
                          <path
                            d={shapePath}
                            fill="none"
                            stroke="#5227CC"
                            strokeWidth="6.5"
                            strokeOpacity="0.28"
                            strokeLinejoin="round"
                          />
                        )}

                        {/* 100% OPAQUE White Crystal Core Backing (Completely Seals Channel Anchors & Backdrop!) */}
                        <path
                          d={shapePath}
                          fill="#FFFFFF"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />

                        {/* Silk Luminous Gemstone Fill (Defined) or Pure Frosted Quartz (Open) */}
                        <path
                          d={shapePath}
                          fill={
                            isDefined
                              ? `url(#orias-hd-c-${center.id}-${uid})`
                              : '#FFFFFF'
                          }
                          fillOpacity={isDimmed && isDefined ? 0.42 : 1}
                          stroke={
                            isSelected
                              ? '#5227CC'
                              : isDimmed
                              ? '#CBD6EA'
                              : isDefined
                              ? center.stroke
                              : '#B4C4E0'
                          }
                          strokeWidth={isSelected ? '2.1' : isDefined ? '1.55' : '1.35'}
                          strokeLinejoin="round"
                        />

                        {/* Clipped Diagonal Faceted Glass Reflection Sheen */}
                        <path
                          d={shapePath}
                          fill={`url(#${glassFacetGradId})`}
                          clipPath={`url(#orias-hd-clip-${center.id}-${uid})`}
                          pointerEvents="none"
                        />

                        {/* Delicate Sparkle Accent When Center Is Selected */}
                        {isSelected && (
                          <path
                            d={fourPointStarPath(center.cx + 26, center.cy - 22, 5.2)}
                            fill="#FFD426"
                            stroke="#5227CC"
                            strokeWidth="0.65"
                            className="orias-bc-twinkle"
                          />
                        )}
                      </g>
                    );
                  })}
                </g>
              </g>

              {/* LAYER 3: ALL 64 PRECISION GATE NUMBERS & SLEEK JEWEL BADGES */}
              <g data-testid={`${testId}-gates`}>
                {ORIAS_HD_GATE_POSITIONS.map((gp) => {
                  const side = computed.activeGates.get(gp.gate);
                  const isActive = Boolean(side);
                  if (!isActive && !showInactiveGates) return null;

                  const isCenterDefined = computed.definedCenters.has(gp.center);
                  const isSelected =
                    activeSelection?.kind === 'gate' && activeSelection.gate === gp.gate;
                  const isHighlighted = highlighted.gates.has(gp.gate);
                  const isDimmed = activeSelection !== null && !isHighlighted && !isSelected;

                  const badgeFill =
                    side === 'design'
                      ? DESIGN_COLOR
                      : side === 'personality'
                      ? PERSONALITY_COLOR
                      : '#5227CC';

                  return (
                    <g
                      key={gp.gate}
                      role="button"
                      tabIndex={0}
                      data-testid={`${testId}-gate-${gp.gate}`}
                      aria-label={`Gate ${gp.gate} (${ORIAS_HD_CENTER_BY_ID[gp.center].name})${
                        isActive ? ` — Aktif (${side})` : ' — Tidak aktif'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleGate(gp.gate);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleGate(gp.gate);
                        }
                      }}
                      style={{ opacity: isDimmed ? 0.3 : 1 }}
                      className="cursor-pointer transition-opacity duration-200 focus:outline-none"
                    >
                      {/* Sleek Active Gate Crystal Node */}
                      {isActive && (
                        <>
                          {isSelected && (
                            <circle
                              cx={gp.x}
                              cy={gp.y}
                              r="9"
                              fill="#FFD426"
                              fillOpacity="0.45"
                            />
                          )}
                          <circle
                            cx={gp.x}
                            cy={gp.y}
                            r="6.1"
                            fill={side === 'both' ? `url(#${stripePatternId})` : badgeFill}
                            stroke={isSelected || side === 'both' ? '#FFD426' : '#FFFFFF'}
                            strokeWidth={isSelected ? '1.6' : '1.25'}
                          />
                        </>
                      )}

                      {/* Subtle Click Hit Target for Inactive Gates */}
                      {!isActive && <circle cx={gp.x} cy={gp.y} r="6.1" fill="transparent" />}

                      <text
                        x={gp.x}
                        y={gp.y + 2.5}
                        textAnchor="middle"
                        fontSize={isActive ? '6.9' : '7.2'}
                        fontWeight={isActive ? '800' : '700'}
                        fontFamily="var(--font-mono, monospace)"
                        fill={
                          isActive
                            ? '#FFFFFF'
                            : isCenterDefined
                            ? '#2D2347'
                            : '#5B6780'
                        }
                        fillOpacity={isActive ? 1 : isCenterDefined ? 0.85 : 0.88}
                      >
                        {gp.gate}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>

        {showPlanetColumns && (
          <div className="order-3">{renderPlanetColumn('personality')}</div>
        )}
      </div>

      {/* Compact Legend Directly Below BodyGraph */}
      {showLegend && (
        <div
          data-testid={`${testId}-legend`}
          className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#545A6E]"
        >
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#DCE4F2] shadow-[0_1.5px_0_rgba(212,219,230,0.65)]">
            <span className="w-3 h-1.5 rounded-full" style={{ backgroundColor: DESIGN_COLOR }} />
            <span className="font-medium text-[#1A1429]">Design (Bawah Sadar)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#DCE4F2] shadow-[0_1.5px_0_rgba(212,219,230,0.65)]">
            <span
              className="w-3 h-1.5 rounded-full"
              style={{ backgroundColor: PERSONALITY_COLOR }}
            />
            <span className="font-medium text-[#1A1429]">Personality (Sadar)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#DCE4F2] shadow-[0_1.5px_0_rgba(212,219,230,0.65)]">
            <span
              className="w-3 h-1.5 rounded-full"
              style={{
                background: `repeating-linear-gradient(45deg, ${DESIGN_COLOR} 0 3px, ${PERSONALITY_COLOR} 3px 6px)`,
              }}
            />
            <span className="font-medium text-[#1A1429]">Aktif Keduanya</span>
          </span>
        </div>
      )}
    </div>
  );
}
