import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import {
  calculateSlingshotBridge,
  computeTargetTabScrollLeft,
  getTabDirection,
  type SlingshotBridge,
} from '../../lib/physics/Tabs/tabs';

export interface OriasTabOption<T extends string> {
  id: T;
  label: string;
  /** Optional custom leading icon or element */
  icon?: ReactNode;
  /** Built-in Orias animated icon ID shortcut (e.g. `'spark-prism'`, `'wand'`) */
  iconId?: string;
  /** Optional compact trailing counter or status tag */
  badge?: string | number;
  /** Disable individual tab option */
  disabled?: boolean;
}

export type OriasTabsTrackStyle = 'enchanted' | 'none';

interface IndicatorBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface OriasTabsProps<T extends string> {
  tabs: readonly OriasTabOption<T>[];
  value: T;
  onChange: (nextId: T, direction: 1 | -1) => void;
  ariaLabel?: string;
  speedMultiplier?: 1 | 2;
  size?: 'xs' | 'sm' | 'md';
  /** Gaya jalur pembungkus tab: `'enchanted'` (jalur laut biru perak Orias bergelombang, default) atau `'none'` (tanpa jalur) */
  track?: OriasTabsTrackStyle;
  fullWidth?: boolean;
  wrap?: boolean;
  uppercase?: boolean;
  mono?: boolean;
  className?: string;
  onTelemetry?: (bridge: SlingshotBridge) => void;
}

interface SeaSizeSpec {
  pad: string;
  iconSize: number;
  sailZoneH: number;
  waveFrontH: number;
  trackPadX: string;
}

const SEA_SIZE_SPECS: Record<'xs' | 'sm' | 'md', SeaSizeSpec> = {
  xs: {
    pad: 'px-3 pt-[16px] pb-[8px] text-[11px]',
    iconSize: 12,
    sailZoneH: 16,
    waveFrontH: 9,
    trackPadX: 'px-1.5',
  },
  sm: {
    pad: 'px-3.5 pt-[20px] pb-[10px] text-xs',
    iconSize: 13,
    sailZoneH: 20,
    waveFrontH: 11,
    trackPadX: 'px-2',
  },
  md: {
    pad: 'px-4.5 pt-[23px] pb-[12px] text-[13px]',
    iconSize: 15,
    sailZoneH: 23,
    waveFrontH: 13,
    trackPadX: 'px-2.5',
  },
};

/**
 * Generates a smooth, non-repeating organic multi-crest static ocean wave SVG path
 * across ANY width `w` so the water channel stays razor-crisp and never stretches.
 */
function buildStaticWavePath(
  w: number,
  h: number,
  baseY: number,
  amplitude: number,
  wavelength: number,
  phaseOffset: number
): string {
  const safeW = Math.max(80, w);
  const step = Math.max(14, wavelength / 2);
  const pts: { x: number; y: number }[] = [];

  for (let x = -step; x <= safeW + step; x += step) {
    const t = (x + phaseOffset) / wavelength;
    const harmonic =
      Math.sin(t * Math.PI * 2) * amplitude +
      Math.cos(t * Math.PI * 3.4 + 0.8) * (amplitude * 0.28);
    pts.push({ x, y: baseY + harmonic });
  }

  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = (p0.x + p1.x) / 2;
    const cy = (p0.y + p1.y) / 2;
    d += ` Q ${p0.x.toFixed(2)} ${p0.y.toFixed(2)}, ${cx.toFixed(2)} ${cy.toFixed(2)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(2)} ${(h + 2).toFixed(2)} L ${pts[0].x.toFixed(2)} ${(h + 2).toFixed(2)} Z`;
  return d;
}

function buildStaticWaveCrestLine(
  w: number,
  baseY: number,
  amplitude: number,
  wavelength: number,
  phaseOffset: number
): string {
  const safeW = Math.max(80, w);
  const step = Math.max(14, wavelength / 2);
  const pts: { x: number; y: number }[] = [];

  for (let x = -step; x <= safeW + step; x += step) {
    const t = (x + phaseOffset) / wavelength;
    const harmonic =
      Math.sin(t * Math.PI * 2) * amplitude +
      Math.cos(t * Math.PI * 3.4 + 0.8) * (amplitude * 0.28);
    pts.push({ x, y: baseY + harmonic });
  }

  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = (p0.x + p1.x) / 2;
    const cy = (p0.y + p1.y) / 2;
    d += ` Q ${p0.x.toFixed(2)} ${p0.y.toFixed(2)}, ${cx.toFixed(2)} ${cy.toFixed(2)}`;
  }
  return d;
}

/**
 * Layer 1 (Back Sea Swell — Open-Air Static Full-HD Orias Silver-Ice Ocean Ribbon)
 * Zero outer container box and zero sky fill — purely the rear sculpted wavy water band
 * sitting directly behind the sailboat hull!
 */
function OriasSeaBackLayer({
  width,
  height,
  waveFrontH,
  uid,
}: {
  width: number;
  height: number;
  waveFrontH: number;
  uid: string;
}) {
  const w = Math.max(96, width);
  const h = Math.max(36, height);

  const farWaveY = h - waveFrontH - 6.5;
  const midWaveY = h - waveFrontH - 2.6;
  const waterBotY = h - 1;
  const waterTopClip = Math.max(0, farWaveY - 5);
  const waterBandH = Math.max(12, waterBotY - waterTopClip);

  const farWavePath = buildStaticWavePath(w, waterBotY, farWaveY, 2.2, 62, 12);
  const farWaveLine = buildStaticWaveCrestLine(w, farWaveY, 2.2, 62, 12);
  const midWavePath = buildStaticWavePath(w, waterBotY, midWaveY, 2.4, 52, 34);
  const midWaveLine = buildStaticWaveCrestLine(w, midWaveY, 2.4, 52, 34);

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 w-full h-full overflow-visible"
    >
      <defs>
        {/* Distant Silver-Periwinkle Sea Swell */}
        <linearGradient id={`${uid}-far-sea`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DDEBFB" stopOpacity="0.92" />
          <stop offset="58%" stopColor="#C3DDF9" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#B8CEF6" stopOpacity="0.96" />
        </linearGradient>

        {/* Mid Orias Silver-Ice Sea Body */}
        <linearGradient id={`${uid}-mid-sea`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C5E2FC" />
          <stop offset="50%" stopColor="#A9D4FA" />
          <stop offset="100%" stopColor="#BCCAF7" />
        </linearGradient>

        {/* Organic rounded-bottom ribbon mask (zero outer box!) */}
        <clipPath id={`${uid}-back-clip`}>
          <rect x="0" y={waterTopClip} width={w} height={waterBandH} rx={Math.min(12, waterBandH / 2)} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-back-clip)`}>
        {/* Distant Silver-Ice Wave Swell */}
        <path d={farWavePath} fill={`url(#${uid}-far-sea)`} />
        <path
          d={farWaveLine}
          fill="none"
          stroke="rgba(255, 255, 255, 0.85)"
          strokeWidth="1.2"
        />

        {/* Mid Sea Swell Behind Boat Hull */}
        <path d={midWavePath} fill={`url(#${uid}-mid-sea)`} />
        <path
          d={midWaveLine}
          fill="none"
          stroke="rgba(255, 255, 255, 0.8)"
          strokeWidth="1.25"
        />
      </g>
    </svg>
  );
}

/**
 * Layer 3 (Foreground Translucent Silver-Ice Wave Crest + Crisp Sea Foam — IN FRONT OF BOAT HULL!)
 * Physically overlaps the bottom ~30% of the sailboat hull so the boat genuinely looks
 * buoyantly submerged IN the open wavy sea ribbon instead of trapped in a box!
 */
function OriasSeaFrontLayer({
  width,
  height,
  waveFrontH,
  uid,
}: {
  width: number;
  height: number;
  waveFrontH: number;
  uid: string;
}) {
  const w = Math.max(96, width);
  const h = Math.max(36, height);

  const frontY = h - waveFrontH + 0.4;
  const waterBotY = h - 1;
  const waterTopClip = Math.max(0, frontY - 4);
  const waterBandH = Math.max(10, waterBotY - waterTopClip);

  const frontWavePath = buildStaticWavePath(w, waterBotY, frontY, 2.3, 44, 4);
  const frontCrestLine = buildStaticWaveCrestLine(w, frontY, 2.3, 44, 4);
  const foamHighlightLine = buildStaticWaveCrestLine(w, frontY + 3.2, 1.6, 38, 22);

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 w-full h-full overflow-visible"
    >
      <defs>
        {/* Translucent Orias Silver-Ice Glass Water (lets submerged boat keel softly show through!) */}
        <linearGradient id={`${uid}-front-sea`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DCEEFF" stopOpacity="0.82" />
          <stop offset="38%" stopColor="#A2D3FA" stopOpacity="0.88" />
          <stop offset="82%" stopColor="#86BFF4" stopOpacity="0.93" />
          <stop offset="100%" stopColor="#94B1EC" stopOpacity="0.96" />
        </linearGradient>

        {/* Crisp Luminous Sea-Foam Crest Gradient */}
        <linearGradient id={`${uid}-foam`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.92)" />
          <stop offset="50%" stopColor="rgba(248, 252, 255, 0.98)" />
          <stop offset="100%" stopColor="rgba(235, 245, 255, 0.92)" />
        </linearGradient>

        <clipPath id={`${uid}-front-clip`}>
          <rect x="0" y={waterTopClip} width={w} height={waterBandH} rx={Math.min(10, waterBandH / 2)} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-front-clip)`}>
        {/* Translucent Foreground Wave Submerging the Boat's Lower Hull */}
        <path d={frontWavePath} fill={`url(#${uid}-front-sea)`} />

        {/* Glistening Pure-White Sea-Foam Rim Hugging the Waterline */}
        <path
          d={frontCrestLine}
          fill="none"
          stroke={`url(#${uid}-foam)`}
          strokeWidth="1.95"
          strokeLinecap="round"
        />

        {/* Delicate Secondary Silver Water Caustic Glint Below Crest */}
        <path
          d={foamHighlightLine}
          fill="none"
          stroke="rgba(255, 255, 255, 0.48)"
          strokeWidth="1.05"
          strokeDasharray="10 8 4 9"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/**
 * Full-HD Cute 3D Sailboat (`Kapal Layar 3D Lucu & Imut`) Indicator:
 * Matches the user's sailboat sketch with:
 * - Warm wooden mast + fluttering Orias Citrine triangular pennant flag
 * - Dual billowing silk sails (left rigged lavender jib + right porcelain-ice mainsail with royal trim)
 * - Plump 3D sculpted porcelain-lavender boat hull with honey-gold gunwale rim, porthole rivets,
 *   and curved keel that extends down into the translucent foreground sea wave!
 */
function Sailboat3DSvg({
  width,
  height,
  sailZoneH,
  waveFrontH,
  showOwnRipple,
  uid,
}: {
  width: number;
  height: number;
  sailZoneH: number;
  waveFrontH: number;
  showOwnRipple: boolean;
  uid: string;
}) {
  const w = Math.max(54, width);
  const h = Math.max(34, height);

  // Hull deck begins right below the billowing sails; keel sits cleanly submerged inside the foreground wave!
  const deckY = Math.max(12, sailZoneH);
  const hullBotY = h - (showOwnRipple ? 0.5 : 0.8);
  const svgH = Math.ceil(hullBotY + (showOwnRipple ? 3.5 : 1));

  const hullLeftTop = 2;
  const hullRightTop = w - 2;
  const hullLeftBot = Math.min(w * 0.24, 15);
  const hullRightBot = w - Math.min(w * 0.24, 15);
  const deckMidX = w * 0.5;
  const deckCurveY = deckY + 2.2;

  // Mast, billowing dual sails & pennant flag scale proportionally with boat width `w` (~64% hull span!)
  const mastX = w * 0.45;
  const mastTopY = 2.0;
  const sailBotY = deckY - 0.8;
  const leftSailSpan = Math.max(13, Math.min(w * 0.28, w * 0.36 - 4));
  const rightSailSpan = Math.max(17, Math.min(w * 0.37, w * 0.46 - 4));
  const flagLen = Math.min(24, Math.max(8.5, w * 0.135));
  const flagH = Math.min(5.6, Math.max(3.6, sailZoneH * 0.26));

  // 1. Plump Cute 3D Boat Hull Path (curvy bow & stern tapering smoothly into submerged keel)
  const hullPath = [
    `M ${hullLeftTop.toFixed(2)} ${(deckY + 0.5).toFixed(2)}`,
    // Gentle curved boat gunwale deck line
    `Q ${deckMidX.toFixed(2)} ${deckCurveY.toFixed(2)}, ${hullRightTop.toFixed(2)} ${(deckY - 0.5).toFixed(2)}`,
    // Right curved bow plunging gracefully down into the water
    `C ${(hullRightTop - 0.6).toFixed(2)} ${(deckY + (hullBotY - deckY) * 0.56).toFixed(2)}, ${(hullRightBot + 6).toFixed(2)} ${hullBotY.toFixed(2)}, ${hullRightBot.toFixed(2)} ${hullBotY.toFixed(2)}`,
    // Plump submerged keel base
    `L ${hullLeftBot.toFixed(2)} ${hullBotY.toFixed(2)}`,
    // Left curved stern rising back to top deck
    `C ${(hullLeftBot - 6).toFixed(2)} ${hullBotY.toFixed(2)}, ${(hullLeftTop + 0.6).toFixed(2)} ${(deckY + (hullBotY - deckY) * 0.56).toFixed(2)}, ${hullLeftTop.toFixed(2)} ${(deckY + 0.5).toFixed(2)}`,
    'Z',
  ].join(' ');

  // 2. Left / Rear Billowing Jib Sail (with subtle rigging lines like the sketch!)
  const leftSailTipX = Math.max(4, mastX - leftSailSpan);
  const leftSailPath = [
    `M ${(mastX - 1.3).toFixed(2)} ${(mastTopY + 3.2).toFixed(2)}`,
    `Q ${(mastX - leftSailSpan * 0.52).toFixed(2)} ${(mastTopY + (sailBotY - mastTopY) * 0.54).toFixed(2)}, ${leftSailTipX.toFixed(2)} ${sailBotY.toFixed(2)}`,
    `Q ${(mastX - leftSailSpan * 0.45).toFixed(2)} ${(sailBotY - 1.3).toFixed(2)}, ${(mastX - 1.3).toFixed(2)} ${sailBotY.toFixed(2)}`,
    'Z',
  ].join(' ');

  // 3. Right / Main Billowing Sail (larger graceful belly!)
  const rightSailTipX = Math.min(w - 4, mastX + rightSailSpan);
  const rightSailPath = [
    `M ${(mastX + 1.3).toFixed(2)} ${(mastTopY + 2.4).toFixed(2)}`,
    `C ${(mastX + rightSailSpan * 0.46).toFixed(2)} ${(mastTopY + (sailBotY - mastTopY) * 0.34).toFixed(2)}, ${(rightSailTipX - 2.5).toFixed(2)} ${(sailBotY - 3.6).toFixed(2)}, ${rightSailTipX.toFixed(2)} ${(sailBotY - 0.4).toFixed(2)}`,
    `Q ${(mastX + rightSailSpan * 0.48).toFixed(2)} ${(sailBotY - 2.2).toFixed(2)}, ${(mastX + 1.3).toFixed(2)} ${sailBotY.toFixed(2)}`,
    'Z',
  ].join(' ');

  // 4. Cute Fluttering Citrine Pennant Flag at Mast Top (scales proportionally with boat width!)
  const flagPath = [
    `M ${mastX.toFixed(2)} ${mastTopY.toFixed(2)}`,
    `Q ${(mastX + flagLen * 0.52).toFixed(2)} ${(mastTopY - 0.9).toFixed(2)}, ${(mastX + flagLen).toFixed(2)} ${(mastTopY + flagH * 0.44).toFixed(2)}`,
    `Q ${(mastX + flagLen * 0.5).toFixed(2)} ${(mastTopY + flagH * 0.88).toFixed(2)}, ${mastX.toFixed(2)} ${(mastTopY + flagH).toFixed(2)}`,
    'Z',
  ].join(' ');

  // Waterline hull stripe sitting near the lower submerged hull curve
  const stripeY = deckY + (hullBotY - deckY) * 0.66;

  return (
    <svg
      viewBox={`0 0 ${w} ${svgH}`}
      width={w}
      height={svgH}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 w-full overflow-visible"
      style={{ height: `${svgH}px` }}
    >
      <defs>
        {/* Porcelain-Lavender 3D Glossy Boat Hull */}
        <linearGradient id={`${uid}-hull`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#F6F2FF" />
          <stop offset="84%" stopColor="#DFD5FB" />
          <stop offset="100%" stopColor="#A9BFEF" />
        </linearGradient>

        {/* Signature Orias 4-Color Hull Outline */}
        <linearGradient id={`${uid}-hull-stroke`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6A3EE6" />
          <stop offset="52%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#E8B916" />
        </linearGradient>

        {/* Warm Honey-Gold Wooden Deck Gunwale Rim */}
        <linearGradient id={`${uid}-deck`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8A64F2" />
          <stop offset="50%" stopColor="#5BB2F7" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>

        {/* Left Lavender-Silk Sail */}
        <linearGradient id={`${uid}-sail-l`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#EFE9FF" />
          <stop offset="100%" stopColor="#D3C4FC" />
        </linearGradient>

        {/* Right Porcelain-Ice Main Sail */}
        <linearGradient id={`${uid}-sail-r`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#F2F9FF" />
          <stop offset="100%" stopColor="#D0E8FF" />
        </linearGradient>

        {/* Wooden Mast Gradient */}
        <linearGradient id={`${uid}-mast`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F5D38E" />
          <stop offset="55%" stopColor="#C98A3E" />
          <stop offset="100%" stopColor="#8E5B1E" />
        </linearGradient>

        {/* Citrine Pennant Flag */}
        <linearGradient id={`${uid}-flag`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE878" />
          <stop offset="100%" stopColor="#F0AE00" />
        </linearGradient>

        <clipPath id={`${uid}-hull-clip`}>
          <path d={hullPath} />
        </clipPath>
      </defs>

      {/* 1. Fine Forestay Rigging Lines on Left Side (Matching Reference Sketch!) */}
      <line
        x1={mastX - 1.2}
        y1={mastTopY + 3.4}
        x2={Math.max(4, leftSailTipX - Math.min(10, w * 0.06))}
        y2={deckY + 0.4}
        stroke="rgba(106, 62, 230, 0.3)"
        strokeWidth="0.8"
      />
      <line
        x1={mastX - 1.2}
        y1={mastTopY + 5.2}
        x2={Math.max(5.5, leftSailTipX - Math.min(5, w * 0.03))}
        y2={deckY + 0.4}
        stroke="rgba(73, 166, 242, 0.3)"
        strokeWidth="0.7"
      />

      {/* 2. Left & Right Billowing 3D Silk Sails */}
      <path
        d={leftSailPath}
        fill={`url(#${uid}-sail-l)`}
        stroke="#8B6EF2"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <path
        d={rightSailPath}
        fill={`url(#${uid}-sail-r)`}
        stroke="#5EAFF4"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      {/* Cute Miniature Citrine-Amethyst Sail Accent Ribbon on Right Mainsail */}
      <path
        d={`M ${(mastX + 2.2).toFixed(2)} ${(sailBotY - 3.2).toFixed(2)} Q ${(mastX + rightSailSpan * 0.44).toFixed(2)} ${(sailBotY - 4.4).toFixed(2)}, ${(rightSailTipX - 4).toFixed(2)} ${(sailBotY - 2.6).toFixed(2)}`}
        fill="none"
        stroke="#FFD426"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* 3. Sculpted Wooden Mast + Tiny Golden Finial + Fluttering Pennant Flag */}
      <path d={flagPath} fill={`url(#${uid}-flag)`} stroke="#C98A00" strokeWidth="0.7" strokeLinejoin="round" />
      <rect
        x={mastX - 1.1}
        y={mastTopY}
        width="2.2"
        height={Math.max(6, deckY - mastTopY + 1.8)}
        rx="1.1"
        fill={`url(#${uid}-mast)`}
        stroke="#7A4C18"
        strokeWidth="0.5"
      />
      <circle cx={mastX} cy={mastTopY} r="1.4" fill="#FFD426" stroke="#B87E00" strokeWidth="0.55" />

      {/* 4. Plump Cute 3D Boat Hull (Delicate Refined Prism Outline!) */}
      <path
        d={hullPath}
        fill={`url(#${uid}-hull)`}
        stroke={`url(#${uid}-hull-stroke)`}
        strokeWidth="1.05"
        strokeLinejoin="round"
      />

      {/* Clipped Hull Details: Delicate Deck Rim, Specular Gloss, Submerged Keel Stripe & Portholes */}
      <g clipPath={`url(#${uid}-hull-clip)`}>
        {/* Delicate Fine Top Deck Accent Hairline */}
        <path
          d={`M ${hullLeftTop.toFixed(2)} ${(deckY + 0.9).toFixed(2)} Q ${deckMidX.toFixed(2)} ${(deckCurveY + 0.5).toFixed(2)}, ${hullRightTop.toFixed(2)} ${(deckY - 0.1).toFixed(2)}`}
          fill="none"
          stroke={`url(#${uid}-deck)`}
          strokeOpacity="0.68"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Crisp White Ceramic Specular Highlight Just Under Deck Rim */}
        <path
          d={`M ${(hullLeftTop + 6).toFixed(2)} ${(deckY + 2.6).toFixed(2)} Q ${deckMidX.toFixed(2)} ${(deckCurveY + 2.1).toFixed(2)}, ${(hullRightTop - 6).toFixed(2)} ${(deckY + 1.6).toFixed(2)}`}
          fill="none"
          stroke="rgba(255, 255, 255, 0.92)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* Lower Waterline Painted Hull Band (Partially Submerged Behind Front Wave!) */}
        <rect
          x="0"
          y={stripeY}
          width={w}
          height="3.2"
          fill="#6A46E8"
          opacity="0.22"
        />
        <rect
          x="0"
          y={stripeY + 3.2}
          width={w}
          height={Math.max(4, hullBotY - stripeY)}
          fill="#6BA8EC"
          opacity="0.28"
        />
        {/* Tiny Cute Brass-Framed Porthole Dots Near Stern & Bow (Strictly Clear of Center Label!) */}
        {w >= 76 && (
          <>
            <circle
              cx={hullLeftTop + 7.5}
              cy={deckY + (hullBotY - deckY) * 0.44}
              r="1.8"
              fill="#B9E2FF"
              stroke="#7A56EC"
              strokeWidth="0.7"
            />
            <circle
              cx={hullRightTop - 7.5}
              cy={deckY + (hullBotY - deckY) * 0.44}
              r="1.8"
              fill="#B9E2FF"
              stroke="#49A6F2"
              strokeWidth="0.7"
            />
          </>
        )}
      </g>

      {/* Trackless Mode (`track="none"`): Individual Mini Translucent Silver-Ice Wave Hugging Submerged Keel! */}
      {showOwnRipple && (
        <g>
          <path
            d={`M ${(hullLeftBot - 8).toFixed(2)} ${(hullBotY - 4.2).toFixed(2)} Q ${(w * 0.25).toFixed(2)} ${(hullBotY - 6.8).toFixed(2)}, ${(w * 0.5).toFixed(2)} ${(hullBotY - 4.2).toFixed(2)} Q ${(w * 0.75).toFixed(2)} ${(hullBotY - 1.8).toFixed(2)}, ${(hullRightBot + 8).toFixed(2)} ${(hullBotY - 4.2).toFixed(2)} Q ${(w * 0.72).toFixed(2)} ${(hullBotY + 2.4).toFixed(2)}, ${(w * 0.5).toFixed(2)} ${(hullBotY + 2).toFixed(2)} Q ${(w * 0.28).toFixed(2)} ${(hullBotY + 2.4).toFixed(2)}, ${(hullLeftBot - 8).toFixed(2)} ${(hullBotY - 4.2).toFixed(2)} Z`}
            fill="rgba(164, 212, 252, 0.86)"
          />
          <path
            d={`M ${(hullLeftBot - 6).toFixed(2)} ${(hullBotY - 4.2).toFixed(2)} Q ${(w * 0.25).toFixed(2)} ${(hullBotY - 6.6).toFixed(2)}, ${(w * 0.5).toFixed(2)} ${(hullBotY - 4.2).toFixed(2)} Q ${(w * 0.75).toFixed(2)} ${(hullBotY - 1.9).toFixed(2)}, ${(hullRightBot + 6).toFixed(2)} ${(hullBotY - 4.2).toFixed(2)}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.96)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}

/**
 * OriasTabs — Full-HD 3D Sailboat & Orias Silver-Ice Wavy Sea Regular Tabs
 * Features a static photorealistic Orias silver-ice wavy ocean channel where the active
 * tab renders as a cute 3D sailboat whose lower hull genuinely sits submerged behind
 * the translucent foreground sea wave crest and white sea-foam rim.
 */
export function OriasTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel = 'Navigasi tab',
  speedMultiplier = 1,
  size = 'sm',
  track = 'enchanted',
  fullWidth = false,
  wrap = false,
  uppercase = false,
  mono = false,
  className = '',
  onTelemetry,
}: OriasTabsProps<T>) {
  const autoId = useId();
  const uid = `orias-sea-tab-${autoId.replace(/:/g, '')}`;
  const spec = SEA_SIZE_SPECS[size];

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevBoxRef = useRef<IndicatorBox | null>(null);
  const prevValueRef = useRef<T>(value);
  const timersRef = useRef<number[]>([]);

  const [trackBox, setTrackBox] = useState<{ w: number; h: number }>({ w: 280, h: 48 });
  const [box, setBox] = useState<IndicatorBox | null>(null);
  const [hoverBox, setHoverBox] = useState<IndicatorBox | null>(null);
  const [hoveredId, setHoveredId] = useState<T | null>(null);
  const [phase, setPhase] = useState<'idle' | 'stretching' | 'settling'>('idle');
  const [phaseDurationMs, setPhaseDurationMs] = useState(0);
  const [sailDir, setSailDir] = useState<1 | -1>(1);
  const [snapTick, setSnapTick] = useState(0);
  const [wakeBridge, setWakeBridge] = useState<IndicatorBox | null>(null);

  const clearTimers = () => {
    for (const timer of timersRef.current) {
      window.clearTimeout(timer);
    }
    timersRef.current = [];
  };

  const measureTab = (tabId: T): IndicatorBox | null => {
    const el = buttonRefs.current[tabId];
    if (!el) return null;
    return {
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
    };
  };

  useLayoutEffect(() => {
    const nextBox = measureTab(value);
    if (!nextBox) return;

    const prevBox = prevBoxRef.current;
    const prevValue = prevValueRef.current;

    if (!prevBox || prevValue === value) {
      prevBoxRef.current = nextBox;
      prevValueRef.current = value;
      setBox(nextBox);
      setWakeBridge(null);
      setPhase('idle');
      return;
    }

    clearTimers();

    const sameRow = Math.abs(prevBox.top - nextBox.top) < 8;
    const bridge = calculateSlingshotBridge(prevBox, nextBox, speedMultiplier);
    onTelemetry?.(bridge);
    setSailDir(bridge.direction);

    const sailMs = Math.round((bridge.stretchDurationMs + bridge.settleDurationMs) * 0.92);

    if (!sameRow) {
      setPhase('settling');
      setPhaseDurationMs(bridge.settleDurationMs);
      setBox(nextBox);
      setWakeBridge(null);
      setSnapTick((n) => n + 1);
      prevBoxRef.current = nextBox;
      prevValueRef.current = value;

      const tDone = window.setTimeout(() => setPhase('idle'), bridge.settleDurationMs + 40);
      timersRef.current.push(tDone);
      return;
    }

    // Sail smoothly across the waves with foamy wake bridge + subtle windward tilt!
    setWakeBridge({
      left: bridge.bridgeLeft,
      top: nextBox.top,
      width: bridge.bridgeWidth,
      height: nextBox.height,
    });
    setPhase('stretching');
    setPhaseDurationMs(sailMs);
    setBox(nextBox);

    const tSettle = window.setTimeout(() => {
      setPhase('settling');
      setSnapTick((n) => n + 1);
    }, Math.round(sailMs * 0.72));

    const tIdle = window.setTimeout(() => {
      setPhase('idle');
      setWakeBridge(null);
    }, sailMs + 140);

    timersRef.current.push(tSettle, tIdle);
    prevBoxRef.current = nextBox;
    prevValueRef.current = value;
  }, [value, speedMultiplier]);

  useLayoutEffect(() => {
    if (!hoveredId || hoveredId === value) return;
    const measured = measureTab(hoveredId);
    if (measured) setHoverBox(measured);
  }, [hoveredId, value]);

  useEffect(() => {
    const scrollEl = scrollContainerRef.current;
    const activeBtn = buttonRefs.current[value];
    if (!scrollEl || !activeBtn || fullWidth || wrap) return;
    if (scrollEl.scrollWidth <= scrollEl.clientWidth + 1) return;

    const targetLeft = computeTargetTabScrollLeft(
      activeBtn.offsetLeft,
      activeBtn.offsetWidth,
      scrollEl.clientWidth,
      scrollEl.scrollWidth
    );
    scrollEl.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }, [value, fullWidth, wrap]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const measureAll = () => {
      const nextW = Math.round(node.offsetWidth);
      const nextH = Math.round(node.offsetHeight);
      if (nextW > 0 && nextH > 0) {
        setTrackBox((prev) =>
          prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }
        );
      }
      const measured = measureTab(prevValueRef.current);
      if (measured) {
        prevBoxRef.current = measured;
        setBox(measured);
      }
    };

    measureAll();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measureAll);
    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, []);

  const handleSelect = (nextId: T) => {
    const target = tabs.find((t) => t.id === nextId);
    if (target?.disabled || nextId === value) return;
    const fromIdx = tabs.findIndex((t) => t.id === value);
    const toIdx = tabs.findIndex((t) => t.id === nextId);
    const dir = getTabDirection(fromIdx, toIdx);
    onChange(nextId, dir);
  };

  const handleKeyDown = (event: React.KeyboardEvent, idx: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    for (let step = 1; step <= tabs.length; step++) {
      const nextIdx = (idx + delta * step + tabs.length) % tabs.length;
      const nextTab = tabs[nextIdx];
      if (nextTab && !nextTab.disabled) {
        handleSelect(nextTab.id);
        buttonRefs.current[nextTab.id]?.focus();
        break;
      }
    }
  };

  const showHoverLens = hoveredId !== null && hoveredId !== value && hoverBox !== null && phase === 'idle';
  const isScrollableRow = !fullWidth && !wrap;
  const isTrackless = track === 'none';
  const trackSurfaceClass = isTrackless
    ? 'orias-tabs-track-none'
    : 'orias-tabs-sea-channel';

  const boatTiltDeg = phase === 'stretching' ? sailDir * 3.2 : 0;

  const trackContent = (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      data-slingshot-phase={phase}
      data-track={track}
      onMouseLeave={() => setHoveredId(null)}
      className={
        isScrollableRow
          ? `relative ${spec.trackPadX} py-0.5 gap-1 inline-flex items-end shrink-0`
          : `relative ${spec.trackPadX} py-0.5 ${trackSurfaceClass} gap-1 max-w-full ${
              fullWidth ? 'grid w-full items-end' : 'inline-flex flex-wrap items-end'
            } ${className}`
      }
      style={
        fullWidth
          ? { gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }
          : undefined
      }
    >
      {/* Layer 1 (Back Sea Swell & Silver-Ice Horizon — Static Full-HD Water) */}
      {!isTrackless && (
        <OriasSeaBackLayer
          width={trackBox.w}
          height={trackBox.h}
          waveFrontH={spec.waveFrontH}
          uid={uid}
        />
      )}

      {/* Soft Translucent Silver-Ice Hover Shimmer Over Inactive Tabs */}
      <span
        aria-hidden="true"
        className="orias-tab-hover-lens !z-[5]"
        style={{
          opacity: showHoverLens ? 1 : 0,
          width: hoverBox?.width ?? 0,
          height: hoverBox ? Math.max(20, hoverBox.height - spec.sailZoneH) : 0,
          transform: hoverBox
            ? `translate3d(${hoverBox.left}px, ${hoverBox.top + spec.sailZoneH - 1}px, 0)`
            : 'translate3d(0, 0, 0)',
        }}
      />

      {/* Foamy Shimmering Water Wake Trailing Behind Sailing Boat */}
      {phase !== 'idle' && wakeBridge && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute z-[8] rounded-full"
          style={{
            left: wakeBridge.left + 8,
            top: wakeBridge.top + wakeBridge.height - spec.waveFrontH - 2,
            width: Math.max(12, wakeBridge.width - 16),
            height: 7,
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.88) 38%, rgba(186,226,255,0.72) 72%, rgba(255,255,255,0) 100%)',
            filter: 'blur(1.2px)',
            opacity: phase === 'stretching' ? 0.95 : 0,
            transition: `opacity ${Math.round(phaseDurationMs * 0.75)}ms ease-out`,
          }}
        />
      )}

      {/* Layer 2 (Active Tab: Adorable Full-HD 3D Sailboat Gliding Submerged in the Sea!) */}
      {box && (
        <div
          aria-hidden="true"
          data-testid="orias-tab-indicator"
          className={`orias-boat-indicator pointer-events-none absolute z-10 overflow-visible ${
            phase === 'settling' ? 'orias-boat-dock-bob' : ''
          }`}
          style={{
            left: box.left,
            top: box.top,
            width: box.width,
            height: box.height,
            transform: `rotate(${boatTiltDeg}deg)`,
            transformOrigin: '50% 80%',
            transition:
              phase === 'idle'
                ? 'transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1)'
                : `left ${phaseDurationMs}ms cubic-bezier(0.22, 1.06, 0.36, 1), top ${phaseDurationMs}ms cubic-bezier(0.22, 1.06, 0.36, 1), width ${phaseDurationMs}ms cubic-bezier(0.22, 1.06, 0.36, 1), transform ${Math.round(
                    phaseDurationMs * 0.65
                  )}ms ease-out`,
          }}
        >
          <Sailboat3DSvg
            width={box.width}
            height={box.height}
            sailZoneH={spec.sailZoneH}
            waveFrontH={spec.waveFrontH}
            showOwnRipple={isTrackless}
            uid={uid}
          />

          {/* Tiny Citrine Star Sparkle Landing Near the Pennant Flag */}
          {snapTick > 0 && (
            <span
              key={`star-${snapTick}`}
              className="absolute top-0 left-[54%] z-20 inline-flex items-center justify-center drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.55)]"
              style={{
                animation: `orias-nav-star-land ${360 * speedMultiplier}ms cubic-bezier(0.34, 1.56, 0.64, 1) both`,
              }}
            >
              <svg width="9" height="9" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
                  fill="#FFD426"
                  stroke="#D9A300"
                  strokeWidth="0.7"
                />
              </svg>
            </span>
          )}
        </div>
      )}

      {/* Layer 3 (Foreground Translucent Orias Silver-Ice Wave + White Sea Foam — Submerging Lower Boat Hull!) */}
      {!isTrackless && (
        <OriasSeaFrontLayer
          width={trackBox.w}
          height={trackBox.h}
          waveFrontH={spec.waveFrontH}
          uid={uid}
        />
      )}

      {/* Layer 4 (Interactive Tab Labels — Always Crisp Above the Foreground Wave!) */}
      {tabs.map((tab, idx) => {
        const isActive = tab.id === value;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              buttonRefs.current[tab.id] = el;
            }}
            type="button"
            role="tab"
            disabled={tab.disabled}
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onMouseEnter={() => {
              if (!tab.disabled) setHoveredId(tab.id);
            }}
            onClick={() => handleSelect(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`orias-tab-item relative z-30 ${spec.pad} rounded-[10px] font-semibold whitespace-nowrap inline-flex items-center justify-center gap-1.5 border border-transparent ${
              tab.disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'
            } ${fullWidth ? 'w-full text-center' : 'shrink-0'} ${
              mono ? 'font-mono' : ''
            } ${uppercase ? 'uppercase' : ''} ${
              isActive ? 'text-[#1E1342]' : 'text-[#4B5675]'
            }`}
          >
            {tab.icon ? (
              <span className="inline-flex items-center justify-center shrink-0">
                {tab.icon}
              </span>
            ) : tab.iconId ? (
              <OriasAnimatedIcon
                iconId={tab.iconId}
                size={spec.iconSize}
                variant={isActive ? 'duotone-purple' : 'duotone-ice'}
                burstKey={isActive ? snapTick : 0}
                compact
              />
            ) : null}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span
                className={`px-1.5 py-0.2 rounded-full font-mono text-[10px] font-bold leading-4 transition-colors ${
                  isActive
                    ? 'bg-white/95 text-[#5227CC] border border-[#DDD4FC] shadow-[0_1px_2px_rgba(82,39,204,0.12)]'
                    : 'bg-white/70 text-[#54648C] border border-[#CFE0F5]'
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  if (isScrollableRow) {
    return (
      <div
        data-track={track}
        className={`inline-flex max-w-full ${trackSurfaceClass} ${className}`}
      >
        <div
          ref={scrollContainerRef}
          className="inline-flex max-w-full overflow-x-auto orias-no-scrollbar"
        >
          {trackContent}
        </div>
      </div>
    );
  }

  return trackContent;
}

interface OriasTabPanelProps {
  panelKey: string | number;
  direction: 1 | -1;
  speedMultiplier?: 1 | 2;
  className?: string;
  children: ReactNode;
}

export function OriasTabPanel({
  panelKey,
  direction,
  speedMultiplier = 1,
  className = '',
  children,
}: OriasTabPanelProps) {
  return (
    <div
      key={panelKey}
      data-direction={direction}
      className={`${
        direction >= 0 ? 'orias-aperture-forward' : 'orias-aperture-backward'
      } ${className}`}
      style={
        speedMultiplier > 1
          ? { animationDuration: `${240 * speedMultiplier}ms` }
          : undefined
      }
    >
      {children}
    </div>
  );
}
