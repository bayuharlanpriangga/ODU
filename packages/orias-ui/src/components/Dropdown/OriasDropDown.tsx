import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';
import {
  doesDropDownBranchContainValue,
  findDropDownOptionPath,
  hasDropDownChildren,
  resolveDropDownLevel,
} from '../../lib/utils/Dropdown/dropdownTree';

export interface OriasDropDownOption {
  value: string;
  label: string;
  /** Optional secondary description line shown inside the dropdown menu */
  description?: string;
  /** Custom leading visual: any ReactNode (SVG logo, icon component, emoji, avatar, etc.) */
  icon?: ReactNode;
  /** Built-in Orias UI icon ID shortcut (e.g. `'spark-prism'`, `'wand'`, `'shield'`) */
  iconId?: string;
  /** Optional image/logo URL rendered inside a clean rounded mini medallion */
  logoSrc?: string;
  /** Accessible alt text for `logoSrc` (defaults to empty decorative string) */
  logoAlt?: string;
  /** Optional color swatch dot (only rendered when explicitly provided) */
  swatch?: string;
  /** Optional trailing compact badge pill */
  badge?: string;
  /** Optional nested sub-options for cascading / drill-down filter groups (drills in instead of closing) */
  children?: readonly OriasDropDownOption[];
}

function renderDropDownLeading(
  opt: OriasDropDownOption | undefined,
  iconSize: number,
  isSelected: boolean
): ReactNode {
  if (!opt) return null;
  if (opt.icon !== undefined && opt.icon !== null) {
    return (
      <span className="inline-flex items-center justify-center shrink-0">
        {opt.icon}
      </span>
    );
  }
  if (opt.logoSrc) {
    return (
      <img
        src={opt.logoSrc}
        alt={opt.logoAlt ?? ''}
        className="w-4.5 h-4.5 rounded-[5px] object-contain shrink-0 border border-[#1A1429]/10 bg-white"
      />
    );
  }
  if (opt.iconId) {
    return (
      <OriasAnimatedIcon
        iconId={opt.iconId}
        size={iconSize}
        variant={isSelected ? 'duotone-ice' : 'duotone-purple'}
        compact
      />
    );
  }
  if (opt.swatch) {
    return (
      <span
        aria-hidden="true"
        className="w-3.5 h-3.5 rounded-full border border-[#1A1429]/18 shadow-[inset_0_1px_2px_rgba(255,255,255,0.75)] shrink-0"
        style={{ backgroundColor: opt.swatch }}
      />
    );
  }
  return null;
}

export interface OriasDropDownProps {
  id?: string;
  label?: string;
  required?: boolean;
  placeholder?: string;
  disabled?: boolean;
  value: string;
  options: readonly OriasDropDownOption[];
  onChange: (nextValue: string) => void;
  ariaLabel?: string;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Stagger option entrance with Orias cascade animation. Defaults to `true`. */
  cascade?: boolean;
  /** Enable an inline crystal search filter inside the dropdown popover. Defaults to `false`. */
  searchable?: boolean;
  /** Placeholder text for the inline search filter when `searchable` is enabled */
  searchPlaceholder?: string;
  /** When selecting a nested child option, show full category trail on the trigger (e.g. `B › B2`). Defaults to `true`. */
  displayPath?: boolean;
  /** Separator used between category levels when `displayPath` is enabled (default `' › '`). */
  pathSeparator?: string;
  /** Optional extra className for the floating options popover */
  popoverClassName?: string;
  containerClassName?: string;
  className?: string;
}

function DrillChevronIcon({ direction, size = 14 }: { direction: 'left' | 'right'; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d={direction === 'right' ? 'M6 3.5L10.5 8L6 12.5' : 'M10 3.5L5.5 8L10 12.5'}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SelectStar({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#E5B800"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RequiredSpark({ size = 8 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1L9.9 6.1L15 8L9.9 9.9L8 15L6.1 9.9L1 8L6.1 6.1L8 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface EnvelopeSizeSpec {
  height: string;
  defaultW: number;
  defaultH: number;
  flapH: number;
  pad: string;
  text: string;
  iconSize: number;
  chevronSize: number;
  sealSize: number;
}

const ENVELOPE_SIZE_CONFIG: Record<'sm' | 'md' | 'lg', EnvelopeSizeSpec> = {
  sm: {
    height: 'h-[48px]',
    defaultW: 248,
    defaultH: 48,
    flapH: 20,
    pad: 'pl-3.5 pr-9 pt-[16px] pb-[5px]',
    text: 'text-xs font-medium',
    iconSize: 14,
    chevronSize: 11,
    sealSize: 15,
  },
  md: {
    height: 'h-[54px]',
    defaultW: 288,
    defaultH: 54,
    flapH: 23,
    pad: 'pl-4 pr-10 pt-[19px] pb-[6px]',
    text: 'text-sm font-medium',
    iconSize: 15,
    chevronSize: 12,
    sealSize: 17,
  },
  lg: {
    height: 'h-[60px]',
    defaultW: 328,
    defaultH: 60,
    flapH: 26,
    pad: 'pl-4.5 pr-11 pt-[22px] pb-[7px]',
    text: 'text-base font-medium',
    iconSize: 16,
    chevronSize: 13,
    sealSize: 19,
  },
};

/**
 * Generates an organic 8-lobe scalloped wax-seal silhouette centered at (0, 0).
 */
function buildWaxSealPath(radius: number): string {
  const lobes = 8;
  const steps = 64;
  const pts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const r = radius * (0.94 + 0.08 * Math.cos(lobes * theta));
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${pts.join(' ')} Z`;
}

/**
 * Computes exact shared envelope geometry so Pocket and 3D Flap align pixel-for-pixel
 * with ZERO gaps, ZERO elbow kinks, and tight sealed seams at ANY width (160px..900px+).
 */
function buildEnvelopeMetrics(width: number, height: number, flapH: number) {
  const w = Math.max(120, width);
  const h = Math.max(44, height);
  const r = 5;
  const inset = 1.2;
  const plinth = 2.2;
  const bodyH = h - plinth;
  const midX = w / 2;

  // Laser-straight V-flap from exact top corner (inset, r) to apex (midX, tipY) with C1-tangent curve
  const tipY = Math.min(bodyH * 0.48, flapH);
  const dx = midX - inset;
  const dy = tipY - r;
  const len = Math.max(1, Math.hypot(dx, dy));
  const apexBack = Math.min(10, len * 0.14);
  const ux = dx / len;
  const uy = dy / len;

  const leftApexX = midX - ux * apexBack;
  const leftApexY = tipY - uy * apexBack;
  const rightApexX = midX + ux * apexBack;
  const rightApexY = leftApexY;

  const flapPath = [
    `M ${inset} ${r}`,
    `Q ${inset} ${inset} ${r} ${inset}`,
    `H ${(w - r).toFixed(2)}`,
    `Q ${(w - inset).toFixed(2)} ${inset} ${(w - inset).toFixed(2)} ${r}`,
    `L ${rightApexX.toFixed(2)} ${rightApexY.toFixed(2)}`,
    `Q ${midX.toFixed(2)} ${tipY.toFixed(2)} ${leftApexX.toFixed(2)} ${leftApexY.toFixed(2)}`,
    'Z',
  ].join(' ');

  // Outer pocket silhouette sharing IDENTICAL corners (inset, r)
  const pocketPath = [
    `M ${r} ${inset}`,
    `H ${(w - r).toFixed(2)}`,
    `Q ${(w - inset).toFixed(2)} ${inset} ${(w - inset).toFixed(2)} ${r}`,
    `V ${(bodyH - r).toFixed(2)}`,
    `Q ${(w - inset).toFixed(2)} ${bodyH.toFixed(2)} ${(w - r).toFixed(2)} ${bodyH.toFixed(2)}`,
    `H ${r}`,
    `Q ${inset} ${bodyH.toFixed(2)} ${inset} ${(bodyH - r).toFixed(2)}`,
    `V ${r}`,
    `Q ${inset} ${inset} ${r} ${inset} Z`,
  ].join(' ');

  // Bottom overlapping pocket seam tucked tightly UNDER the top V-flap (zero gaping cavity!)
  // Side diagonal creases meet the exact V-flap slope cleanly at ~24% width from each edge
  const creaseJoinFrac = 0.24;
  const joinLeftX = inset + dx * creaseJoinFrac;
  const joinRightX = w - inset - dx * creaseJoinFrac;
  const joinY = r + dy * creaseJoinFrac + 2.5;
  const seamY = tipY - 2.4; // tucked directly behind the closed V-flap & wax seal!

  // Clean bottom front pocket trapezoid extending all the way up behind the V-flap seam
  const bottomFlapPath = [
    `M ${inset} ${bodyH.toFixed(2)}`,
    `L ${joinLeftX.toFixed(2)} ${joinY.toFixed(2)}`,
    `L ${midX.toFixed(2)} ${seamY.toFixed(2)}`,
    `L ${joinRightX.toFixed(2)} ${joinY.toFixed(2)}`,
    `L ${(w - inset).toFixed(2)} ${bodyH.toFixed(2)}`,
    'Z',
  ].join(' ');

  // Delicate crease lines along left & right lower diagonal folds ONLY (clean, zero clutter)
  const leftLowerCrease = `M ${(inset + 2).toFixed(2)} ${(bodyH - 1.2).toFixed(2)} L ${joinLeftX.toFixed(2)} ${joinY.toFixed(2)}`;
  const rightLowerCrease = `M ${(w - inset - 2).toFixed(2)} ${(bodyH - 1.2).toFixed(2)} L ${joinRightX.toFixed(2)} ${joinY.toFixed(2)}`;

  return {
    w,
    h,
    r,
    inset,
    plinth,
    bodyH,
    midX,
    tipY,
    flapPath,
    pocketPath,
    bottomFlapPath,
    leftLowerCrease,
    rightLowerCrease,
    joinLeftX,
    joinRightX,
    joinY,
    seamY,
    ux,
    uy,
  };
}

/**
 * Full-HD Precision Sealed 3D Envelope Pocket SVG:
 * - Zero gaping cavity when closed: bright sealed cotton side wings + overlapping bottom pocket
 *   tucked seamlessly behind the closed V-flap!
 * - When opened: reveals the recessed silk-lined throat + crisp peeking white stationery card
 *   strictly inside the exact V-mouth behind the raised flap!
 */
export function OriasEnvelopePocketSvg({
  width,
  height,
  flapH,
  open,
  hovered,
  uid,
}: {
  width: number;
  height: number;
  flapH: number;
  open: boolean;
  hovered: boolean;
  uid: string;
}) {
  const m = buildEnvelopeMetrics(width, height, flapH);

  const borderStart = open ? '#6A3EE6' : hovered ? '#9676F6' : '#C3B4F2';
  const borderMid = open ? '#49A6F2' : hovered ? '#72BFF9' : '#ACCFF5';
  const borderEnd = open ? '#FFD426' : hovered ? '#F5D464' : '#CFC2F2';
  const strokeW = open ? 1.6 : 1.35;

  return (
    <svg
      viewBox={`0 0 ${m.w} ${m.h}`}
      width={m.w}
      height={m.h}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
    >
      <defs>
        <linearGradient id={`${uid}-env-stroke`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={borderStart} />
          <stop offset="52%" stopColor={borderMid} />
          <stop offset="100%" stopColor={borderEnd} />
        </linearGradient>

        {/* Clean Sealed Envelope Cotton Paper Base (Bright & Crisp, Zero Gaping Dark Gaps!) */}
        <linearGradient id={`${uid}-env-paper`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FAF8FF" />
          <stop offset="52%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F4F0FF" />
        </linearGradient>

        {/* Left & Right Subtle Directional Side Wing Shading */}
        <linearGradient id={`${uid}-env-wing-l`} x1="0%" y1="0%" x2="100%" y2="60%">
          <stop offset="0%" stopColor="#F2ECFF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={`${uid}-env-wing-r`} x1="100%" y1="0%" x2="0%" y2="60%">
          <stop offset="0%" stopColor="#ECF5FF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>

        {/* Bottom Overlapping Front Pocket Paper Gradient */}
        <linearGradient id={`${uid}-env-bottom`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FDFCFF" />
          <stop offset="100%" stopColor="#F2EDFF" />
        </linearGradient>

        {/* Recessed Open Throat Interior (Revealed Strictly Inside V-Mouth When Open!) */}
        <linearGradient id={`${uid}-env-open-throat`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C5CE6" stopOpacity="0.34" />
          <stop offset="58%" stopColor="#8CC7FA" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <clipPath id={`${uid}-env-clip`}>
          <path d={m.pocketPath} />
        </clipPath>
        <clipPath id={`${uid}-mouth-clip`}>
          <path d={m.flapPath} />
        </clipPath>
      </defs>

      {/* Crisp Flush 3D Paper-Thickness Underside Plinth (exact pocket silhouette shifted down) */}
      <path
        d={m.pocketPath}
        transform={`translate(0 ${m.plinth})`}
        fill={open ? 'rgba(128, 182, 248, 0.56)' : 'rgba(182, 170, 232, 0.44)'}
      />

      {/* Base Crisp White Cotton Envelope */}
      <path d={m.pocketPath} fill={`url(#${uid}-env-paper)`} />

      <g clipPath={`url(#${uid}-env-clip)`}>
        {/* Sealed Left & Right Folded Side Wings (Flush with Corners, Zero Gaps!) */}
        <path
          d={`M ${m.inset} ${m.inset} L ${m.joinLeftX.toFixed(2)} ${m.joinY.toFixed(2)} L ${m.inset} ${m.bodyH.toFixed(2)} Z`}
          fill={`url(#${uid}-env-wing-l)`}
        />
        <path
          d={`M ${(m.w - m.inset).toFixed(2)} ${m.inset} L ${m.joinRightX.toFixed(2)} ${m.joinY.toFixed(2)} L ${(m.w - m.inset).toFixed(2)} ${m.bodyH.toFixed(2)} Z`}
          fill={`url(#${uid}-env-wing-r)`}
        />

        {/* Recessed Throat & Peeking Stationery Card — STRICTLY Inside the V-Mouth When Opened! */}
        <g
          clipPath={`url(#${uid}-mouth-clip)`}
          style={{
            opacity: open ? 1 : 0,
            transition: 'opacity 220ms ease',
          }}
        >
          <path d={m.flapPath} fill={`url(#${uid}-env-open-throat)`} />
          <g
            style={{
              transform: open ? 'translateY(0px)' : 'translateY(5px)',
              transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <rect
              x="10"
              y="3.8"
              width={Math.max(24, m.w - 20)}
              height={m.tipY + 8}
              rx="2.5"
              fill="#FFFFFF"
              stroke="rgba(138, 102, 245, 0.3)"
              strokeWidth="0.95"
            />
            <line
              x1="24"
              y1="8.2"
              x2={m.w - 24}
              y2="8.2"
              stroke="rgba(255, 212, 38, 0.72)"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Overlapping Front Pocket Body (Clean Bright Writing Area for Selected Text!) */}
        <path d={m.bottomFlapPath} fill={`url(#${uid}-env-bottom)`} />

        {/* Ultra-Clean Embossed Lower Diagonal Fold Creases (Left & Right Only) */}
        <path
          d={m.leftLowerCrease}
          stroke="rgba(132, 108, 228, 0.22)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d={m.leftLowerCrease}
          stroke="rgba(255, 255, 255, 0.92)"
          strokeWidth="0.9"
          transform="translate(0 1.05)"
          strokeLinecap="round"
        />
        <path
          d={m.rightLowerCrease}
          stroke="rgba(86, 174, 244, 0.24)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d={m.rightLowerCrease}
          stroke="rgba(255, 255, 255, 0.92)"
          strokeWidth="0.9"
          transform="translate(0 1.05)"
          strokeLinecap="round"
        />

        {/* Crisp Specular Bottom Rim Highlight */}
        <line
          x1={m.r + 2}
          y1={m.bodyH - 1.1}
          x2={m.w - m.r - 2}
          y2={m.bodyH - 1.1}
          stroke="rgba(255, 255, 255, 0.94)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>

      {/* Unified Precision Outer Envelope Outline */}
      <path
        d={m.pocketPath}
        fill="none"
        stroke={`url(#${uid}-env-stroke)`}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Full-HD Real CSS 3D Hinged Triangular Envelope Flap (`rotateX(0deg)` ↔ `rotateX(166deg)`):
 * Uses the EXACT shared `buildEnvelopeMetrics` corner & slope geometry so when closed,
 * the left/right edges hug the envelope perimeter pixel-for-pixel rapat with laser-straight
 * V-slopes (zero elbow kink, zero gaps) and a 3D embossed 8-lobe wax seal at the apex!
 */
export function OriasEnvelopeFlap3D({
  width,
  flapH,
  sealSize,
  open,
  hovered,
  uid,
  durationMs,
  delayMs,
}: {
  width: number;
  flapH: number;
  sealSize: number;
  open: boolean;
  hovered: boolean;
  uid: string;
  durationMs?: number;
  delayMs?: number;
}) {
  const m = buildEnvelopeMetrics(width, flapH * 2.4, flapH);
  const svgH = m.tipY + 7;

  // Inner luxury silk triangular liner on back face inset cleanly by crisp paper margin
  const linerInsetX = 11;
  const linerTopY = 4.2;
  const linerTipY = Math.max(linerTopY + 5, m.tipY - 4.2);
  const linerBack = Math.min(7, (m.midX - linerInsetX) * 0.14);
  const linerPath = [
    `M ${linerInsetX} ${linerTopY}`,
    `H ${(m.w - linerInsetX).toFixed(2)}`,
    `L ${(m.midX + m.ux * linerBack).toFixed(2)} ${(linerTipY - m.uy * linerBack).toFixed(2)}`,
    `Q ${m.midX.toFixed(2)} ${linerTipY.toFixed(2)} ${(m.midX - m.ux * linerBack).toFixed(2)} ${(linerTipY - m.uy * linerBack).toFixed(2)}`,
    'Z',
  ].join(' ');

  const sealR = sealSize / 2;
  const waxPath = buildWaxSealPath(sealR);

  const vEdgeStart = open ? '#6A3EE6' : hovered ? '#9676F6' : '#BFB0F0';
  const vEdgeMid = open ? '#49A6F2' : hovered ? '#59B4F7' : '#96C4F6';
  const vEdgeEnd = open ? '#FFD426' : hovered ? '#F5D464' : '#C8B9F2';

  return (
    <span
      aria-hidden="true"
      className="orias-envelope-flap-stage pointer-events-none absolute top-0 left-0 right-0"
      style={{ height: `${svgH}px` }}
    >
      <span
        className={`orias-envelope-flap-3d block w-full h-full ${
          open ? 'orias-envelope-flap-open' : ''
        }`}
        style={{
          ...(durationMs !== undefined ? { transitionDuration: `${durationMs}ms` } : undefined),
          ...(delayMs !== undefined ? { transitionDelay: `${delayMs}ms` } : undefined),
        }}
      >
        {/* FRONT FACE (Closed Envelope Laser-Straight V-Flap + 3D 8-Lobe Wax Seal) */}
        <span className="orias-envelope-flap-face orias-envelope-flap-front">
          <svg
            viewBox={`0 0 ${m.w} ${svgH}`}
            width={m.w}
            height={svgH}
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient id={`${uid}-flap-paper`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="56%" stopColor="#F8F5FF" />
                <stop offset="100%" stopColor="#EEE8FF" />
              </linearGradient>
              <linearGradient id={`${uid}-flap-stroke`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={vEdgeStart} />
                <stop offset="50%" stopColor={vEdgeMid} />
                <stop offset="100%" stopColor={vEdgeEnd} />
              </linearGradient>
              <radialGradient id={`${uid}-wax-outer`} cx="32%" cy="28%" r="76%">
                <stop offset="0%" stopColor="#B899FF" />
                <stop offset="48%" stopColor="#6A3EE6" />
                <stop offset="100%" stopColor="#3F19A6" />
              </radialGradient>
              <radialGradient id={`${uid}-wax-well`} cx="65%" cy="68%" r="70%">
                <stop offset="0%" stopColor="#8662F5" />
                <stop offset="65%" stopColor="#5628D1" />
                <stop offset="100%" stopColor="#381494" />
              </radialGradient>
            </defs>

            {/* Tight Realistic Paper Contact Shadow Directly Beneath the Sealed V-Edge */}
            <path
              d={m.flapPath}
              fill="rgba(72, 34, 184, 0.065)"
              transform="translate(0 2.4)"
            />
            <path
              d={m.flapPath}
              fill="rgba(72, 34, 184, 0.095)"
              transform="translate(0 1.1)"
            />

            {/* Main Crisp Sealed Porcelain Cotton V-Flap */}
            <path
              d={m.flapPath}
              fill={`url(#${uid}-flap-paper)`}
              stroke={`url(#${uid}-flap-stroke)`}
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            {/* Top Hinge Specular Paper Edge */}
            <line
              x1={m.r + 1}
              y1="2.35"
              x2={m.w - m.r - 1}
              y2="2.35"
              stroke="rgba(255, 255, 255, 0.98)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Full-HD 3D Embossed 8-Lobe Scalloped Royal Wax Seal Centered Tightly on V-Apex */}
            <g transform={`translate(${m.midX.toFixed(2)}, ${(m.tipY - 1.2).toFixed(2)})`}>
              <path
                d={waxPath}
                fill="rgba(54, 22, 148, 0.26)"
                transform="translate(0 1.3) scale(1.03)"
              />
              <path
                d={waxPath}
                fill={`url(#${uid}-wax-outer)`}
                stroke="rgba(255, 255, 255, 0.78)"
                strokeWidth="0.8"
              />
              <circle
                cx="0"
                cy="0"
                r={(sealR * 0.67).toFixed(2)}
                fill={`url(#${uid}-wax-well)`}
                stroke="rgba(255, 232, 138, 0.6)"
                strokeWidth="0.7"
              />
              <path
                d={`M ${(-sealR * 0.52).toFixed(2)} ${(-sealR * 0.25).toFixed(2)} A ${(sealR * 0.58).toFixed(2)} ${(sealR * 0.58).toFixed(2)} 0 0 1 ${(sealR * 0.28).toFixed(2)} ${(-sealR * 0.5).toFixed(2)}`}
                fill="none"
                stroke="rgba(255, 255, 255, 0.8)"
                strokeWidth="0.95"
                strokeLinecap="round"
              />
              <path
                d={`M 0 ${(-sealR * 0.48).toFixed(2)} L ${(sealR * 0.14).toFixed(2)} ${(-sealR * 0.14).toFixed(2)} L ${(sealR * 0.48).toFixed(2)} 0 L ${(sealR * 0.14).toFixed(2)} ${(sealR * 0.14).toFixed(2)} L 0 ${(sealR * 0.48).toFixed(2)} L ${(-sealR * 0.14).toFixed(2)} ${(sealR * 0.14).toFixed(2)} L ${(-sealR * 0.48).toFixed(2)} 0 L ${(-sealR * 0.14).toFixed(2)} ${(-sealR * 0.14).toFixed(2)} Z`}
                fill="#FFD426"
                stroke="#E5AD00"
                strokeWidth="0.35"
              />
              <circle cx="0" cy="0" r={(sealR * 0.1).toFixed(2)} fill="#FFFDF2" />
            </g>
          </svg>
        </span>

        {/* BACK FACE (Luxury Crisp White Paper Margin + Celestial Woven Silk Liner Revealed on Open!) */}
        <span className="orias-envelope-flap-face orias-envelope-flap-back">
          <svg
            viewBox={`0 0 ${m.w} ${svgH}`}
            width={m.w}
            height={svgH}
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient id={`${uid}-back-paper`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F2FF" />
              </linearGradient>
              <linearGradient id={`${uid}-back-border`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6A3EE6" />
                <stop offset="50%" stopColor="#49A6F2" />
                <stop offset="100%" stopColor="#FFD426" />
              </linearGradient>
              <linearGradient id={`${uid}-silk-liner`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DDD2FF" />
                <stop offset="48%" stopColor="#CFE8FF" />
                <stop offset="100%" stopColor="#FFF0B8" />
              </linearGradient>
              <pattern
                id={`${uid}-silk-weave`}
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 5 0 L 10 5 L 5 10 L 0 5 Z"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.45)"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>

            <path
              d={m.flapPath}
              fill={`url(#${uid}-back-paper)`}
              stroke={`url(#${uid}-back-border)`}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            <path
              d={linerPath}
              fill={`url(#${uid}-silk-liner)`}
              stroke="rgba(106, 62, 230, 0.24)"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
            <path d={linerPath} fill={`url(#${uid}-silk-weave)`} />
            <path
              d={`M ${m.midX.toFixed(2)} ${(m.tipY * 0.24).toFixed(2)} L ${(m.midX + 1.5).toFixed(2)} ${(m.tipY * 0.39).toFixed(2)} L ${(m.midX + 4.4).toFixed(2)} ${(m.tipY * 0.44).toFixed(2)} L ${(m.midX + 1.5).toFixed(2)} ${(m.tipY * 0.49).toFixed(2)} L ${m.midX.toFixed(2)} ${(m.tipY * 0.64).toFixed(2)} L ${(m.midX - 1.5).toFixed(2)} ${(m.tipY * 0.49).toFixed(2)} L ${(m.midX - 4.4).toFixed(2)} ${(m.tipY * 0.44).toFixed(2)} L ${(m.midX - 1.5).toFixed(2)} ${(m.tipY * 0.39).toFixed(2)} Z`}
              fill="#FFD426"
              stroke="#D9A300"
              strokeWidth="0.4"
            />
          </svg>
        </span>
      </span>
    </span>
  );
}

/**
 * OriasDropDown — Full-HD 3D Opening Royal Envelope Dropdown
 * Trigger renders as a precision folded Orias envelope with a real CSS 3D hinged
 * triangular flap and miniature wax-seal star clasp. Clicking flips the flap open
 * upward to reveal its celestial silk lining while a crisp stationery letter sheet
 * smoothly slides out (`merosot`) from inside the envelope pocket.
 */
export function OriasDropDown({
  id,
  label,
  required,
  placeholder,
  disabled = false,
  value,
  options,
  onChange,
  ariaLabel,
  size,
  cascade = true,
  searchable = false,
  searchPlaceholder = 'Cari pilihan...',
  displayPath = true,
  pathSeparator = ' › ',
  popoverClassName = '',
  containerClassName = '',
  className = '',
}: OriasDropDownProps) {
  const resolvedSize = useOriasSize(size);
  const envSpec = ENVELOPE_SIZE_CONFIG[resolvedSize];
  const autoId = useId();
  const uid = `orias-env-${autoId.replace(/:/g, '')}`;
  const triggerId = id ?? autoId;

  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [closing, setClosing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [boxSize, setBoxSize] = useState<{ w: number; h: number }>({
    w: envSpec.defaultW,
    h: envSpec.defaultH,
  });
  const [burstTick, setBurstTick] = useState(0);
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);
  const [placement, setPlacement] = useState<'bottom' | 'top'>('top');
  const [drillPath, setDrillPath] = useState<string[]>([]);
  const [levelTick, setLevelTick] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);
  const [pillRect, setPillRect] = useState<{ top: number; height: number } | null>(null);
  const [valueChangeTick, setValueChangeTick] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listContainerRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prevValueRef = useRef<string>(value);
  const closeTimerRef = useRef<number | null>(null);

  const openEnvelope = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setClosing(false);
    setRendered(true);
    setOpen(true);
    setBurstTick((n) => n + 1);
  }, []);

  const closeEnvelope = useCallback(() => {
    setOpen(false);
    setClosing(true);
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setRendered(false);
      setClosing(false);
      setMenuStyle(null);
      setDrillPath([]);
      setSearchQuery('');
      setHighlightedIdx(null);
      setPillRect(null);
      closeTimerRef.current = null;
    }, 260);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const nextW = Math.round(rect.width);
      const nextH = Math.round(rect.height);
      if (nextW <= 0 || nextH <= 0) return;
      setBoxSize((prev) =>
        prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }
      );
    };

    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    return undefined;
  }, [envSpec.defaultW, envSpec.defaultH]);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      prevValueRef.current = value;
      setValueChangeTick((n) => n + 1);
    }
  }, [value]);

  const isHierarchical = useMemo(() => hasDropDownChildren(options), [options]);

  const selectedPath = useMemo(
    () => findDropDownOptionPath(options, value),
    [options, value]
  );

  const selected =
    selectedPath && selectedPath.length > 0
      ? selectedPath[selectedPath.length - 1]
      : options[0];

  const triggerLabel =
    displayPath && selectedPath && selectedPath.length > 1
      ? selectedPath.map((node) => node.label).join(pathSeparator)
      : (selected?.label ?? placeholder ?? '');

  const { trail, items: levelItems } = useMemo(
    () => (isHierarchical ? resolveDropDownLevel(options, drillPath) : { trail: [], items: options }),
    [isHierarchical, options, drillPath]
  );

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!searchable || !q) return levelItems;
    return levelItems.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.value.toLowerCase().includes(q) ||
        (opt.description && opt.description.toLowerCase().includes(q))
    );
  }, [levelItems, searchable, searchQuery]);

  const drillInto = useCallback((branchValue: string) => {
    setDrillPath((prev) => [...prev, branchValue]);
    setSearchQuery('');
    setHighlightedIdx(0);
    setLevelTick((t) => t + 1);
  }, []);

  const drillBack = useCallback(() => {
    setDrillPath((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
    setSearchQuery('');
    setHighlightedIdx(0);
    setLevelTick((t) => t + 1);
  }, []);

  const selectOption = useCallback(
    (opt: OriasDropDownOption) => {
      const hasChildren = Boolean(opt.children && opt.children.length > 0);
      if (hasChildren) {
        drillInto(opt.value);
        return;
      }
      onChange(opt.value);
      closeEnvelope();
      triggerRef.current?.focus();
    },
    [drillInto, onChange, closeEnvelope]
  );

  const updateMenuPosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const headerExtra = (trail.length > 0 ? 40 : 0) + (searchable ? 46 : 0) + 18;
    const estimatedHeight = Math.min(316, Math.max(1, visibleItems.length) * 42 + 28 + headerExtra);
    const spaceBelow = viewportH - rect.bottom - 6;
    const spaceAbove = rect.top - 6;
    // Prioritize opening UPWARD (emerging from the open top envelope mouth); flexibly flip downward only if space above is insufficient
    const openDownward = spaceAbove < estimatedHeight && spaceBelow > spaceAbove;
    const openUpward = !openDownward;

    // Letter sheet is slightly narrower (5px inset each side) than the envelope so it physically emerges from INSIDE!
    const letterInset = rect.width >= 190 ? 5 : 2;
    const letterWidth = Math.max(168, rect.width - letterInset * 2);
    const clampedLeft = Math.min(
      Math.max(8, rect.left + letterInset),
      Math.max(8, viewportW - letterWidth - 8)
    );

    setPlacement(openUpward ? 'top' : 'bottom');

    if (openUpward) {
      setMenuStyle({
        position: 'fixed',
        left: clampedLeft,
        width: letterWidth,
        bottom: viewportH - rect.top - 5,
        maxHeight: Math.min(320, Math.max(136, spaceAbove - 10)),
      });
    } else {
      setMenuStyle({
        position: 'fixed',
        left: clampedLeft,
        width: letterWidth,
        top: rect.bottom - 3,
        maxHeight: Math.min(320, Math.max(136, spaceBelow - 10)),
      });
    }
  }, [visibleItems.length, trail.length, searchable]);

  useLayoutEffect(() => {
    if (!rendered) return;
    updateMenuPosition();
  }, [rendered, updateMenuPosition]);

  // Focus inline search box cleanly when searchable letter slides out
  useEffect(() => {
    if (open && searchable) {
      const idRaf = window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(idRaf);
    }
  }, [open, searchable]);

  // Measure and glide the magnetic glass hover/keyboard pill
  useLayoutEffect(() => {
    if (!open || highlightedIdx === null) {
      setPillRect(null);
      return;
    }
    const targetBtn = optionRefs.current[highlightedIdx];
    const container = listContainerRef.current;
    if (!targetBtn || !container) {
      setPillRect(null);
      return;
    }
    setPillRect({
      top: targetBtn.offsetTop,
      height: targetBtn.offsetHeight,
    });
  }, [open, highlightedIdx, visibleItems, drillPath, levelTick]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const inWrap = wrapRef.current?.contains(target);
      const inMenu = menuRef.current?.contains(target);
      if (!inWrap && !inMenu) {
        closeEnvelope();
      }
    };

    const handleWindowKeyDown = (event: KeyboardEvent) => {
      const isTypingInSearch = document.activeElement === searchInputRef.current;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeEnvelope();
        triggerRef.current?.focus();
        return;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (visibleItems.length === 0) return;
        setHighlightedIdx((prev) => {
          if (prev === null) return 0;
          return (prev + 1) % visibleItems.length;
        });
        return;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (visibleItems.length === 0) return;
        setHighlightedIdx((prev) => {
          if (prev === null) return visibleItems.length - 1;
          return (prev - 1 + visibleItems.length) % visibleItems.length;
        });
        return;
      }

      if (event.key === 'ArrowRight' && !isTypingInSearch && highlightedIdx !== null) {
        const opt = visibleItems[highlightedIdx];
        if (opt?.children && opt.children.length > 0) {
          event.preventDefault();
          drillInto(opt.value);
        }
        return;
      }

      if (
        (event.key === 'ArrowLeft' || (event.key === 'Backspace' && !isTypingInSearch)) &&
        drillPath.length > 0
      ) {
        event.preventDefault();
        drillBack();
        return;
      }

      if (event.key === 'Enter' && highlightedIdx !== null) {
        const opt = visibleItems[highlightedIdx];
        if (opt) {
          event.preventDefault();
          selectOption(opt);
        }
      }
    };

    const handleViewportChange = () => {
      updateMenuPosition();
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleWindowKeyDown);
    window.addEventListener('resize', handleViewportChange, { passive: true });
    window.addEventListener('scroll', handleViewportChange, { capture: true, passive: true });

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleWindowKeyDown);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange, true);
    };
  }, [
    open,
    closeEnvelope,
    updateMenuPosition,
    drillPath.length,
    drillBack,
    drillInto,
    visibleItems,
    highlightedIdx,
    selectOption,
  ]);

  const handleTriggerKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;
    if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      openEnvelope();
      const currentIdx = visibleItems.findIndex((o) => o.value === value);
      setHighlightedIdx(currentIdx >= 0 ? currentIdx : 0);
    } else if (event.key === 'Enter' || event.key === ' ') {
      if (open && highlightedIdx !== null && visibleItems[highlightedIdx]) {
        event.preventDefault();
        selectOption(visibleItems[highlightedIdx]);
        return;
      }
      event.preventDefault();
      if (open) closeEnvelope();
      else openEnvelope();
    }
  };

  const highlightedOpt = highlightedIdx !== null ? visibleItems[highlightedIdx] : undefined;
  const highlightedIsSelected = Boolean(
    highlightedOpt &&
      !(highlightedOpt.children && highlightedOpt.children.length > 0) &&
      highlightedOpt.value === value
  );

  // Outer chute masks ONLY the seam where the letter slides out of the envelope pocket
  const chuteStyle: CSSProperties | null = menuStyle
    ? {
        position: 'fixed',
        left: typeof menuStyle.left === 'number' ? menuStyle.left - 12 : menuStyle.left,
        width: typeof menuStyle.width === 'number' ? menuStyle.width + 24 : menuStyle.width,
        ...(placement === 'top'
          ? { bottom: menuStyle.bottom, paddingTop: 18, paddingBottom: 0 }
          : { top: menuStyle.top, paddingTop: 0, paddingBottom: 22 }),
        paddingLeft: 12,
        paddingRight: 12,
      }
    : null;

  const popover =
    rendered && chuteStyle && menuStyle && typeof document !== 'undefined'
      ? createPortal(
          <div
            style={chuteStyle}
            data-placement={placement}
            className="orias-envelope-chute z-[90] pointer-events-none overflow-hidden"
          >
            <div
              ref={menuRef}
              role="listbox"
              aria-label={ariaLabel ?? label}
              data-placement={placement}
              data-closing={closing ? 'true' : 'false'}
              style={{
                maxHeight: menuStyle.maxHeight,
              }}
              className={`orias-envelope-paper pointer-events-auto relative overflow-hidden ${popoverClassName}`}
            >
              {/* Embossed Stationery Inset Margin Frame */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-[5px] border border-[#D8CEFA]/45 ${
                  placement === 'top'
                    ? 'rounded-[11px_11px_3px_3px]'
                    : 'rounded-[3px_3px_11px_11px]'
                }`}
              />

              {/* Soft Envelope Pocket Lip Cast Shadow & Royal Stationery Letterhead Crest */}
              <div
                aria-hidden="true"
                className="orias-envelope-letterhead relative flex items-center justify-center px-5 pt-2.5 pb-1"
              >
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#CBBDF7]/80 to-[#8AC8FA]/85" />
                <span className="mx-2.5 inline-flex items-center gap-1.5 shrink-0">
                  <span className="w-1 h-1 rounded-full bg-[#B9A4F8]" />
                  <SelectStar size={10} />
                  <span className="w-1 h-1 rounded-full bg-[#8AC8FA]" />
                </span>
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#F6D76F]/85 to-[#8AC8FA]/85" />
              </div>

              {/* Subtle Horizontal Folded-Letter Trifold Crease Highlight */}
              <div
                aria-hidden="true"
                className="orias-envelope-paper-crease pointer-events-none absolute inset-x-2 top-[52%] h-[2px]"
              />

              {/* Optional Built-In Crystal Search Bar */}
              {searchable && (
                <div className="px-2.5 pt-1 pb-1.5 border-b border-[#E8E2FA]/85">
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex"
                    >
                      <OriasAnimatedIcon iconId="search" size={13} variant="duotone-purple" compact />
                    </span>
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setHighlightedIdx(0);
                      }}
                      placeholder={searchPlaceholder}
                      className="w-full h-8 pl-8 pr-7 rounded-[10px] border border-[#DFD7FA] bg-white/95 text-xs text-[#1A1429] placeholder:text-[#8E95AC] focus:outline-none focus:border-[#7A57EA] focus:ring-2 focus:ring-[#93D2FF]/30 transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          searchInputRef.current?.focus();
                        }}
                        aria-label="Bersihkan pencarian"
                        className="orias-input-clear-btn absolute right-1.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 rounded-full inline-flex items-center justify-center cursor-pointer"
                      >
                        <svg width="8" height="8" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M4 4L12 12M12 4L4 12"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              )}

              <OriasScrollArea
                surface="inset"
                edgeInset={10}
                depKey={`${drillPath.join('/')}-${visibleItems.length}-${searchQuery}`}
                viewportClassName="px-2 pt-1 pb-2.5"
                viewportStyle={{
                  maxHeight:
                    typeof menuStyle.maxHeight === 'number'
                      ? Math.max(96, menuStyle.maxHeight - (searchable ? 68 : 26))
                      : menuStyle.maxHeight,
                }}
              >
                {/* Optional Drill-Down Back Header (rendered ONLY when inside a nested category) */}
                {trail.length > 0 && (
                  <div className="pb-1.5 mb-1.5 border-b border-[#E8E2FA]/85">
                    <button
                      type="button"
                      onClick={drillBack}
                      data-testid="orias-dropdown-back"
                      className={`w-full px-2.5 py-1.5 rounded-[10px] text-left flex items-center gap-2 font-display font-bold text-[#5227CC] bg-[#F5F1FF]/85 hover:bg-[#ECE4FF] transition-colors cursor-pointer ${
                        resolvedSize === 'sm' ? 'text-[11.5px]' : 'text-xs'
                      }`}
                    >
                      <DrillChevronIcon direction="left" size={13} />
                      <span className="truncate">
                        {trail.map((node) => node.label).join(pathSeparator)}
                      </span>
                    </button>
                  </div>
                )}

                <div
                  ref={listContainerRef}
                  key={`level-${drillPath.join('/')}-${levelTick}`}
                  onMouseLeave={() => setHighlightedIdx(null)}
                  className="relative space-y-1"
                >
                  {/* Magnetic Gliding Optical Glass Hover / Keyboard Pill */}
                  <div
                    aria-hidden="true"
                    className="orias-dropdown-hover-pill"
                    style={{
                      opacity: pillRect && !highlightedIsSelected ? 1 : 0,
                      height: pillRect ? pillRect.height : 0,
                      transform: pillRect
                        ? `translate3d(0, ${pillRect.top}px, 0)`
                        : 'translate3d(0, 0, 0)',
                    }}
                  />

                  {visibleItems.length === 0 ? (
                    <div className="px-3 py-4 text-center text-xs text-[#7A819A]">
                      Tidak ada pilihan yang cocok.
                    </div>
                  ) : (
                    visibleItems.map((opt, idx) => {
                      const hasChildren = Boolean(opt.children && opt.children.length > 0);
                      const isSelected = !hasChildren && opt.value === value;
                      const branchActive = hasChildren && doesDropDownBranchContainValue(opt, value);

                      return (
                        <button
                          key={opt.value}
                          ref={(el) => {
                            optionRefs.current[idx] = el;
                          }}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          aria-haspopup={hasChildren ? 'listbox' : undefined}
                          onMouseEnter={() => setHighlightedIdx(idx)}
                          onClick={() => selectOption(opt)}
                          style={
                            cascade
                              ? { animationDelay: `${Math.min(75 + idx * 28, 220)}ms` }
                              : undefined
                          }
                          className={`${
                            cascade ? 'orias-dropdown-item-cascade ' : ''
                          }relative z-10 w-full px-3 py-2 rounded-[11px] text-left flex items-center justify-between gap-2.5 transition-colors duration-150 active:scale-[0.985] cursor-pointer ${
                            resolvedSize === 'sm' ? 'text-xs' : 'text-sm'
                          } ${
                            isSelected
                              ? 'orias-dropdown-item-selected font-semibold text-[#1A1429]'
                              : branchActive
                                ? 'border border-[#DDD4FC]/90 bg-[#F8F5FF]/75 font-semibold text-[#1A1429]'
                                : 'border border-transparent font-medium text-[#1A1429]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2.5 min-w-0">
                            {renderDropDownLeading(
                              opt,
                              resolvedSize === 'sm' ? 14 : 15,
                              isSelected || branchActive
                            )}
                            <span className="min-w-0">
                              <span className="block truncate">{opt.label}</span>
                              {opt.description && (
                                <span className="block text-[10.5px] font-normal text-[#6F7894] truncate">
                                  {opt.description}
                                </span>
                              )}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 shrink-0">
                            {opt.badge && (
                              <span className="rounded-full bg-[#F3EEFF] border border-[#DDD4FC] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[#5227CC]">
                                {opt.badge}
                              </span>
                            )}
                            {hasChildren ? (
                              <span className="inline-flex items-center gap-1 text-[#5227CC]/75">
                                {branchActive && (
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-[#5227CC]"
                                  />
                                )}
                                <DrillChevronIcon direction="right" size={14} />
                              </span>
                            ) : (
                              isSelected && (
                                <span className="orias-nav-star-land inline-flex shrink-0 drop-shadow-[0_1px_2px_rgba(229,184,0,0.45)]">
                                  <SelectStar size={12} />
                                </span>
                              )
                            )}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </OriasScrollArea>

              {/* Full-HD 3D Curled Dog-Ear Stationery Corner with Cast Shadow */}
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                className={`pointer-events-none absolute right-0 ${
                  placement === 'top' ? 'top-0 -scale-y-100' : 'bottom-0'
                }`}
              >
                <defs>
                  <linearGradient id={`${uid}-curl`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#EFE9FF" />
                    <stop offset="100%" stopColor="#D7CAFA" />
                  </linearGradient>
                </defs>
                {/* Cut-away corner reveal */}
                <path d="M18 0 L18 18 L0 18 Z" fill="#EAE4FA" />
                {/* Soft drop shadow cast underneath the curled flap */}
                <path d="M1.5 18 Q 5 11.5 18 1.5 L 18 4.5 Q 8 13 4.5 18 Z" fill="rgba(72, 34, 184, 0.14)" />
                {/* Curled 3D paper corner */}
                <path
                  d="M0 18 Q 4 12.5 18 0 Q 13 13 0 18 Z"
                  fill={`url(#${uid}-curl)`}
                  stroke="rgba(138, 102, 245, 0.3)"
                  strokeWidth="0.8"
                />
              </svg>
            </div>
          </div>,
          document.body
        )
      : null;

  const labelAlreadyHasAsterisk = Boolean(label && label.trimEnd().endsWith('*'));

  const controlNode = (
    <div
      ref={wrapRef}
      data-open={open ? 'true' : 'false'}
      data-disabled={disabled ? 'true' : 'false'}
      onMouseEnter={() => {
        if (!disabled) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      className={`orias-input-wrap orias-envelope-wrap relative w-full min-w-0 ${
        open ? 'orias-input-wrap-open z-40' : ''
      } ${className}`}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel ?? label}
        onClick={() => {
          if (disabled) return;
          if (open) closeEnvelope();
          else openEnvelope();
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`orias-envelope-trigger relative w-full min-w-0 ${envSpec.height} ${envSpec.pad} ${envSpec.text} text-left text-[#1A1429] flex items-center justify-between gap-2 bg-transparent border-0 outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer`}
      >
        {/* 3D Royal Envelope Pocket Body & 4-Layer Folded Gussets */}
        <OriasEnvelopePocketSvg
          width={boxSize.w}
          height={boxSize.h}
          flapH={envSpec.flapH}
          open={open}
          hovered={hovered}
          uid={uid}
        />

        {/* Selected Option Content Positioned Cleanly in Lower Envelope Pocket */}
        <span className="relative z-10 inline-flex items-center gap-2 min-w-0 overflow-hidden">
          {renderDropDownLeading(selected, envSpec.iconSize, true)}
          <span
            key={valueChangeTick > 0 ? `${triggerLabel}-${valueChangeTick}` : 'initial'}
            className={`truncate ${valueChangeTick > 0 ? 'orias-dropdown-value-morph' : ''}`}
          >
            {triggerLabel}
          </span>
        </span>

        {/* Subtle Crystal Chevron Gem on Right Pocket Edge */}
        <span
          aria-hidden="true"
          className={`orias-dropdown-chevron-gem pointer-events-none absolute right-2.5 top-[64%] -translate-y-1/2 z-10 ${
            resolvedSize === 'sm' ? 'w-5 h-5' : 'w-5.5 h-5.5'
          } rounded-full inline-flex items-center justify-center ${
            open ? 'rotate-180' : ''
          }`}
        >
          <OriasAnimatedIcon
            iconId="chevron-down"
            size={envSpec.chevronSize}
            variant="duotone-purple"
            burstKey={burstTick}
            compact
          />
        </span>

        {/* Real 3D Hinged Triangular Envelope Flap + 8-Lobe Embossed Wax Seal */}
        <OriasEnvelopeFlap3D
          width={boxSize.w}
          flapH={envSpec.flapH}
          sealSize={envSpec.sealSize}
          open={open}
          hovered={hovered}
          uid={uid}
          delayMs={open ? 0 : 75}
        />
      </button>

      {/* Portaled Sliding Stationery Letter Sheet */}
      {popover}
    </div>
  );

  if (!label) {
    return controlNode;
  }

  return (
    <div className={`orias-field-group space-y-1.5 ${containerClassName}`}>
      <label
        htmlFor={triggerId}
        className="orias-field-label inline-flex items-center gap-1 text-xs font-semibold text-[#1A1429]"
      >
        <span>{label}</span>
        {required && !labelAlreadyHasAsterisk && (
          <span className="orias-field-required" aria-hidden="true">
            <RequiredSpark size={8} />
          </span>
        )}
      </label>
      {controlNode}
    </div>
  );
}
