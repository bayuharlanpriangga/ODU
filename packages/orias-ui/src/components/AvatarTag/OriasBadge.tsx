import { useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasBadgeTone =
  | 'prism'
  | 'amethyst'
  | 'ice'
  | 'citrine'
  | 'emerald'
  | 'rose'
  | 'glass';

export type OriasBadgeSize = 'sm' | 'md' | 'lg';

export interface OriasBadgeProps {
  /** Semantic / visual color tone (default `'prism'`; use `'glass'` on dark surfaces) */
  tone?: OriasBadgeTone;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Live sonar indicator dot (great for `'Sinkron Live'`, `'Online'`) */
  live?: boolean;
  /** Decorative Citrine 4-point star */
  sparkle?: boolean;
  /** Optional leading OriasAnimatedIcon ID */
  iconId?: string;
  children: ReactNode;
  className?: string;
  testId?: string;
}

export interface OriasCounterBadgeProps {
  /** Numeric notification / item count (hidden when <= 0 unless `showZero` or `dot`) */
  count?: number;
  /** Cap display at `max+` (default 99 -> `'99+'`) */
  max?: number;
  /** Render a compact glowing dot instead of a number */
  dot?: boolean;
  /** Mini badge silhouette (default `'umbrella'`; also supports `'cloud'`, `'star'`, `'seal'`, `'puzzle'`) */
  shape?: 'umbrella' | 'puzzle' | 'cloud' | 'star' | 'seal' | 'duck';
  /** Counter color tone (default `'rose'`) */
  tone?: 'rose' | 'amethyst' | 'citrine' | 'emerald' | 'ice';
  /** Animate sonar pulse ring on the counter (default false) */
  pulse?: boolean;
  showZero?: boolean;
  /** Target element (icon, button, avatar) that the counter attaches to */
  children: ReactNode;
  className?: string;
  testId?: string;
}

interface UmbrellaToneSpec {
  canopyTop: string;
  canopyMid: string;
  canopyLow: string;
  outerPanelTint: string;
  underside: string;
  borderStart: string;
  borderMid: string;
  borderEnd: string;
  ribColor: string;
  handleTop: string;
  handleBot: string;
  handleStroke: string;
  ferruleTop: string;
  ferruleBot: string;
  text: string;
  dot: string;
  dropShadow: string;
}

const BADGE_TONE_SPEC: Record<OriasBadgeTone, UmbrellaToneSpec> = {
  prism: {
    canopyTop: '#FFFFFF',
    canopyMid: '#F4EEFF',
    canopyLow: '#DDCEFF',
    outerPanelTint: 'rgba(130, 102, 240, 0.16)',
    underside: '#5E39C9',
    borderStart: '#6A3EE6',
    borderMid: '#49A6F2',
    borderEnd: '#FFD426',
    ribColor: 'rgba(106, 62, 230, 0.24)',
    handleTop: '#FFE06E',
    handleBot: '#D49208',
    handleStroke: '#9E6A04',
    ferruleTop: '#FFF3B0',
    ferruleBot: '#E5A800',
    text: '#32147D',
    dot: '#5227CC',
    dropShadow: 'drop-shadow(0 6px 12px rgba(82, 39, 204, 0.22))',
  },
  amethyst: {
    canopyTop: '#FDFCFF',
    canopyMid: '#EFE4FF',
    canopyLow: '#D4BEFE',
    outerPanelTint: 'rgba(109, 66, 236, 0.18)',
    underside: '#4A24B5',
    borderStart: '#6D42EC',
    borderMid: '#9B7CF8',
    borderEnd: '#7EC4FA',
    ribColor: 'rgba(109, 66, 236, 0.28)',
    handleTop: '#A482FA',
    handleBot: '#5A32CC',
    handleStroke: '#3D1D99',
    ferruleTop: '#FFE27A',
    ferruleBot: '#D99B00',
    text: '#3E167E',
    dot: '#6D4AFF',
    dropShadow: 'drop-shadow(0 6px 12px rgba(109, 74, 255, 0.24))',
  },
  ice: {
    canopyTop: '#FFFFFF',
    canopyMid: '#EAF7FF',
    canopyLow: '#C4E6FF',
    outerPanelTint: 'rgba(52, 152, 240, 0.16)',
    underside: '#1C6BB5',
    borderStart: '#3296EC',
    borderMid: '#76C2FA',
    borderEnd: '#8E6FF8',
    ribColor: 'rgba(37, 132, 223, 0.26)',
    handleTop: '#8BD0FF',
    handleBot: '#247FD1',
    handleStroke: '#145594',
    ferruleTop: '#E2F3FF',
    ferruleBot: '#3C9AE8',
    text: '#084685',
    dot: '#1D8FE8',
    dropShadow: 'drop-shadow(0 6px 12px rgba(37, 148, 232, 0.24))',
  },
  citrine: {
    canopyTop: '#FFFDF0',
    canopyMid: '#FFF3B0',
    canopyLow: '#FFD859',
    outerPanelTint: 'rgba(217, 154, 0, 0.16)',
    underside: '#A36F04',
    borderStart: '#E5A800',
    borderMid: '#FFD426',
    borderEnd: '#8A66F2',
    ribColor: 'rgba(186, 126, 0, 0.28)',
    handleTop: '#B596FA',
    handleBot: '#6238D4',
    handleStroke: '#411E9E',
    ferruleTop: '#FFF6C2',
    ferruleBot: '#D99B00',
    text: '#5A3A00',
    dot: '#D99B00',
    dropShadow: 'drop-shadow(0 6px 12px rgba(217, 158, 8, 0.26))',
  },
  emerald: {
    canopyTop: '#FFFFFF',
    canopyMid: '#E7FDF3',
    canopyLow: '#B8EED6',
    outerPanelTint: 'rgba(16, 185, 129, 0.16)',
    underside: '#0A7550',
    borderStart: '#10B981',
    borderMid: '#34D399',
    borderEnd: '#49A6F2',
    ribColor: 'rgba(5, 150, 105, 0.26)',
    handleTop: '#6EE7B7',
    handleBot: '#0D9468',
    handleStroke: '#065F46',
    ferruleTop: '#D1FAE5',
    ferruleBot: '#10B981',
    text: '#054E3A',
    dot: '#0EA56E',
    dropShadow: 'drop-shadow(0 6px 12px rgba(16, 185, 129, 0.24))',
  },
  rose: {
    canopyTop: '#FFF9FB',
    canopyMid: '#FFE6EF',
    canopyLow: '#FFC4D8',
    outerPanelTint: 'rgba(225, 29, 72, 0.14)',
    underside: '#A31C44',
    borderStart: '#E11D48',
    borderMid: '#FB7185',
    borderEnd: '#FFD426',
    ribColor: 'rgba(204, 34, 78, 0.24)',
    handleTop: '#FDA4AF',
    handleBot: '#D62856',
    handleStroke: '#961237',
    ferruleTop: '#FFE4EC',
    ferruleBot: '#E11D48',
    text: '#880E31',
    dot: '#E11D48',
    dropShadow: 'drop-shadow(0 6px 12px rgba(225, 29, 72, 0.24))',
  },
  glass: {
    canopyTop: 'rgba(104, 78, 198, 0.94)',
    canopyMid: 'rgba(56, 38, 124, 0.92)',
    canopyLow: 'rgba(32, 20, 78, 0.95)',
    outerPanelTint: 'rgba(18, 10, 48, 0.28)',
    underside: '#140A34',
    borderStart: 'rgba(186, 230, 253, 0.72)',
    borderMid: 'rgba(196, 181, 253, 0.78)',
    borderEnd: 'rgba(255, 212, 38, 0.75)',
    ribColor: 'rgba(224, 242, 254, 0.24)',
    handleTop: '#FFE480',
    handleBot: '#D9960A',
    handleStroke: '#8F5F00',
    ferruleTop: '#FFF3B8',
    ferruleBot: '#E5A800',
    text: '#F5F7FF',
    dot: '#7DD3FC',
    dropShadow: 'drop-shadow(0 6px 14px rgba(10, 6, 30, 0.5))',
  },
};

const BADGE_SIZE_SPEC: Record<
  OriasBadgeSize,
  {
    text: string;
    icon: number;
    defaultW: number;
    defaultH: number;
    box: string;
  }
> = {
  sm: {
    text: 'text-[10.5px]',
    icon: 11,
    defaultW: 124,
    defaultH: 50,
    box: 'min-h-[50px] pl-[20px] pr-[20px] pt-[12px] pb-[20px]',
  },
  md: {
    text: 'text-[11.5px]',
    icon: 12,
    defaultW: 142,
    defaultH: 56,
    box: 'min-h-[56px] pl-[23px] pr-[23px] pt-[14px] pb-[22px]',
  },
  lg: {
    text: 'text-xs',
    icon: 14,
    defaultW: 162,
    defaultH: 62,
    box: 'min-h-[62px] pl-[26px] pr-[26px] pt-[16px] pb-[25px]',
  },
};

interface UmbrellaGeometry {
  canopyPath: string;
  undersidePath: string;
  leftOuterPanel: string;
  rightOuterPanel: string;
  ribPaths: string[];
  ribTips: { x: number; y: number }[];
  sheenArc: string;
  finialX: number;
  finialY: number;
  shaftTopY: number;
  shaftBotY: number;
  hookPath: string;
  hookSheenPath: string;
  midX: number;
}

/**
 * Builds an exact 1:1 Full-HD 3D Umbrella silhouette matching the user's sketch:
 * - Sculpted metallic top finial button on the dome crown
 * - Plump convex silk canopy with 4 scalloped bottom arches & 5 rib-tips
 * - 3D recessed darker underside dome depth peeking cleanly beneath the scallops
 * - Compact, short chrome shaft + glossy curved J-hook handle (not overly tall!)
 */
function buildUmbrellaGeometry(rawW: number, rawH: number): UmbrellaGeometry {
  const h = Math.max(48, rawH);
  const w = Math.max(h * 1.7, rawW);
  const midX = w / 2;

  const finialY = 3.2;
  const domeTopY = 6.2;
  const handleDrop = Math.min(13.5, Math.max(10.5, h * 0.22));
  const scallopTipY = h - handleDrop - 1.2;
  const scallopArchDip = Math.min(4.8, Math.max(3.4, h * 0.08));

  const leftX = 3.2;
  const rightX = w - 3.2;
  const span = rightX - leftX;

  // 5 scallop rib-tip X positions creating 4 authentic umbrella canopy panels
  const x0 = leftX;
  const x1 = leftX + span * 0.245;
  const x2 = midX;
  const x3 = leftX + span * 0.755;
  const x4 = rightX;

  // Slight natural dome perspective: outer tips sit 1px lower than center tip
  const y0 = scallopTipY + 0.6;
  const y1 = scallopTipY + 0.2;
  const y2 = scallopTipY - 0.5;
  const y3 = scallopTipY + 0.2;
  const y4 = scallopTipY + 0.6;

  // 1. Main Plump Domed Canopy with 4 Upward-Curving Scalloped Arches
  const canopyPath = [
    `M ${x0.toFixed(2)} ${y0.toFixed(2)}`,
    // Left steep convex umbrella shoulder sweeping smoothly up to dome crown
    `C ${(leftX - 1.2).toFixed(2)} ${(domeTopY + (y0 - domeTopY) * 0.34).toFixed(2)}, ${(leftX + span * 0.16).toFixed(2)} ${domeTopY.toFixed(2)}, ${midX.toFixed(2)} ${domeTopY.toFixed(2)}`,
    // Right symmetrical dome crown curving cleanly down to far-right rib tip
    `C ${(rightX - span * 0.16).toFixed(2)} ${domeTopY.toFixed(2)}, ${(rightX + 1.2).toFixed(2)} ${(domeTopY + (y4 - domeTopY) * 0.34).toFixed(2)}, ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    // 4 scalloped upward-curving arches right -> left
    `Q ${((x3 + x4) / 2).toFixed(2)} ${(scallopTipY - scallopArchDip).toFixed(2)}, ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `Q ${((x2 + x3) / 2).toFixed(2)} ${(scallopTipY - scallopArchDip - 0.8).toFixed(2)}, ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    `Q ${((x1 + x2) / 2).toFixed(2)} ${(scallopTipY - scallopArchDip - 0.8).toFixed(2)}, ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `Q ${((x0 + x1) / 2).toFixed(2)} ${(scallopTipY - scallopArchDip).toFixed(2)}, ${x0.toFixed(2)} ${y0.toFixed(2)}`,
    'Z',
  ].join(' ');

  // 2. 3D Underside Dark Canopy Interior Shadow (peeks cleanly beneath the scalloped arches!)
  const underDepth = 3.2;
  const undersidePath = [
    `M ${(x0 + 1.8).toFixed(2)} ${(y0 - 0.4).toFixed(2)}`,
    `Q ${midX.toFixed(2)} ${(scallopTipY + underDepth).toFixed(2)}, ${(x4 - 1.8).toFixed(2)} ${(y4 - 0.4).toFixed(2)}`,
    `Q ${midX.toFixed(2)} ${(scallopTipY - scallopArchDip - 1.5).toFixed(2)}, ${(x0 + 1.8).toFixed(2)} ${(y0 - 0.4).toFixed(2)}`,
    'Z',
  ].join(' ');

  // 3. Outer Left & Right Curved Gore Panels (gives real 3D spherical wrap shading!)
  const leftOuterPanel = [
    `M ${x0.toFixed(2)} ${y0.toFixed(2)}`,
    `C ${(leftX - 1.2).toFixed(2)} ${(domeTopY + (y0 - domeTopY) * 0.34).toFixed(2)}, ${(leftX + span * 0.16).toFixed(2)} ${domeTopY.toFixed(2)}, ${midX.toFixed(2)} ${domeTopY.toFixed(2)}`,
    `C ${(leftX + span * 0.32).toFixed(2)} ${(domeTopY + (y1 - domeTopY) * 0.24).toFixed(2)}, ${(x1 + 3).toFixed(2)} ${(domeTopY + (y1 - domeTopY) * 0.62).toFixed(2)}, ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `Q ${((x0 + x1) / 2).toFixed(2)} ${(scallopTipY - scallopArchDip).toFixed(2)}, ${x0.toFixed(2)} ${y0.toFixed(2)}`,
    'Z',
  ].join(' ');

  const rightOuterPanel = [
    `M ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    `C ${(rightX + 1.2).toFixed(2)} ${(domeTopY + (y4 - domeTopY) * 0.34).toFixed(2)}, ${(rightX - span * 0.16).toFixed(2)} ${domeTopY.toFixed(2)}, ${midX.toFixed(2)} ${domeTopY.toFixed(2)}`,
    `C ${(rightX - span * 0.32).toFixed(2)} ${(domeTopY + (y3 - domeTopY) * 0.24).toFixed(2)}, ${(x3 - 3).toFixed(2)} ${(domeTopY + (y3 - domeTopY) * 0.62).toFixed(2)}, ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `Q ${((x3 + x4) / 2).toFixed(2)} ${(scallopTipY - scallopArchDip).toFixed(2)}, ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    'Z',
  ].join(' ');

  // 4. 3 Curved Stitched Umbrella Rib Seams (matching the user's sketch!)
  const ribPaths = [
    // Left inner curved rib
    `M ${(midX - 6).toFixed(2)} ${(domeTopY + 1.5).toFixed(2)} C ${(leftX + span * 0.31).toFixed(2)} ${(domeTopY + (y1 - domeTopY) * 0.32).toFixed(2)}, ${(x1 + 2.6).toFixed(2)} ${(domeTopY + (y1 - domeTopY) * 0.66).toFixed(2)}, ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    // Center subtle top-crown seam (stops softly near top so text stays ultra-clean!)
    `M ${midX.toFixed(2)} ${(domeTopY + 1.2).toFixed(2)} L ${midX.toFixed(2)} ${(domeTopY + 7.5).toFixed(2)}`,
    // Right inner curved rib
    `M ${(midX + 6).toFixed(2)} ${(domeTopY + 1.5).toFixed(2)} C ${(rightX - span * 0.31).toFixed(2)} ${(domeTopY + (y3 - domeTopY) * 0.32).toFixed(2)}, ${(x3 - 2.6).toFixed(2)} ${(domeTopY + (y3 - domeTopY) * 0.66).toFixed(2)}, ${x3.toFixed(2)} ${y3.toFixed(2)}`,
  ];

  const ribTips = [
    { x: x0, y: y0 },
    { x: x1, y: y1 },
    { x: x2, y: y2 },
    { x: x3, y: y3 },
    { x: x4, y: y4 },
  ];

  // Glossy Curved Satin-Silk Specular Highlight Along Upper-Left Dome
  const sheenArc = [
    `M ${(leftX + span * 0.11).toFixed(2)} ${(domeTopY + (y0 - domeTopY) * 0.38).toFixed(2)}`,
    `Q ${(leftX + span * 0.25).toFixed(2)} ${(domeTopY + 2.6).toFixed(2)}, ${(midX - 5).toFixed(2)} ${(domeTopY + 2.6).toFixed(2)}`,
  ].join(' ');

  // 5. Compact, Short Curved 3D J-Hook Handle (neatly proportioned, NOT overly long!)
  const shaftTopY = y2 - 1.2;
  const shaftBotY = y2 + handleDrop * 0.42;
  const hookBotY = h - 2.2;
  const hookR = Math.min(4.6, Math.max(3.6, handleDrop * 0.34));
  const hookLeftX = midX - hookR * 2;

  const hookPath = [
    `M ${midX.toFixed(2)} ${shaftBotY.toFixed(2)}`,
    `L ${midX.toFixed(2)} ${(hookBotY - hookR).toFixed(2)}`,
    `A ${hookR.toFixed(2)} ${hookR.toFixed(2)} 0 0 1 ${hookLeftX.toFixed(2)} ${(hookBotY - hookR).toFixed(2)}`,
    `L ${hookLeftX.toFixed(2)} ${(hookBotY - hookR - 1.6).toFixed(2)}`,
  ].join(' ');

  const hookSheenPath = [
    `M ${(midX - 0.55).toFixed(2)} ${(shaftBotY + 0.5).toFixed(2)}`,
    `L ${(midX - 0.55).toFixed(2)} ${(hookBotY - hookR).toFixed(2)}`,
    `A ${(hookR - 0.55).toFixed(2)} ${(hookR - 0.55).toFixed(2)} 0 0 1 ${(hookLeftX + 0.55).toFixed(2)} ${(hookBotY - hookR).toFixed(2)}`,
  ].join(' ');

  return {
    canopyPath,
    undersidePath,
    leftOuterPanel,
    rightOuterPanel,
    ribPaths,
    ribTips,
    sheenArc,
    finialX: midX,
    finialY,
    shaftTopY,
    shaftBotY,
    hookPath,
    hookSheenPath,
    midX,
  };
}

/**
 * OriasBadge — Full-HD 3D Sculpted Umbrella Badge (`Umbrella`)
 * Precision domed silk canopy with 4 scalloped arches, stitched 3D panel ribs,
 * recessed underside depth, top pearl-gold finial tip, and a compact curved J-hook handle.
 */
export function OriasBadge({
  tone = 'prism',
  size: rawSize,
  live = false,
  sparkle = false,
  iconId,
  children,
  className = '',
  testId = 'orias-badge',
}: OriasBadgeProps) {
  const size = useOriasSize(rawSize);
  const t = BADGE_TONE_SPEC[tone];
  const s = BADGE_SIZE_SPEC[size];
  const uid = useId().replace(/:/g, '');
  const canopyGradId = `orias-umb-canopy-${uid}`;
  const borderGradId = `orias-umb-border-${uid}`;
  const handleGradId = `orias-umb-handle-${uid}`;
  const finialGradId = `orias-umb-finial-${uid}`;
  const clipId = `orias-umb-clip-${uid}`;

  const hostRef = useRef<HTMLSpanElement | null>(null);
  const [dims, setDims] = useState<{ w: number; h: number }>({
    w: s.defaultW,
    h: s.defaultH,
  });

  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const measure = () => {
      const nextW = Math.round(el.offsetWidth);
      const nextH = Math.round(el.offsetHeight);
      if (nextW > 0 && nextH > 0) {
        setDims((prev) =>
          prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }
        );
      }
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [s.defaultW, s.defaultH]);

  const umb = useMemo(() => buildUmbrellaGeometry(dims.w, dims.h), [dims.w, dims.h]);

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-tone={tone}
      className={`orias-umbrella-badge relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.box} ${s.text} ${className}`}
      style={{
        color: t.text,
        filter: t.dropShadow,
      }}
    >
      <svg
        width={dims.w}
        height={dims.h}
        viewBox={`0 0 ${dims.w} ${dims.h}`}
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <radialGradient id={canopyGradId} cx="46%" cy="22%" r="78%">
            <stop offset="0%" stopColor={t.canopyTop} />
            <stop offset="56%" stopColor={t.canopyMid} />
            <stop offset="100%" stopColor={t.canopyLow} />
          </radialGradient>
          <linearGradient id={borderGradId} x1="0" y1="0" x2="1" y2="0.25">
            <stop offset="0%" stopColor={t.borderStart} />
            <stop offset="52%" stopColor={t.borderMid} />
            <stop offset="100%" stopColor={t.borderEnd} />
          </linearGradient>
          <linearGradient id={handleGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={t.handleTop} />
            <stop offset="100%" stopColor={t.handleBot} />
          </linearGradient>
          <linearGradient id={finialGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.ferruleTop} />
            <stop offset="100%" stopColor={t.ferruleBot} />
          </linearGradient>
          <clipPath id={clipId}>
            <path d={umb.canopyPath} />
          </clipPath>
        </defs>

        {/* 1. Compact Short Chrome Shaft + Curved 3D J-Hook Handle (Behind Canopy Lip) */}
        <g>
          {/* Short Metallic Silver Shaft */}
          <line
            x1={umb.midX}
            y1={umb.shaftTopY}
            x2={umb.midX}
            y2={umb.shaftBotY + 1}
            stroke="#64748B"
            strokeWidth="3.3"
            strokeLinecap="round"
          />
          <line
            x1={umb.midX - 0.5}
            y1={umb.shaftTopY}
            x2={umb.midX - 0.5}
            y2={umb.shaftBotY + 0.5}
            stroke="#F8FAFC"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Short Curved J-Hook Handle Outer Contour */}
          <path
            d={umb.hookPath}
            stroke={t.handleStroke}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Short Curved J-Hook Glossy Body */}
          <path
            d={umb.hookPath}
            stroke={`url(#${handleGradId})`}
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Glossy Specular Rim Highlight Along Handle Curve */}
          <path
            d={umb.hookSheenPath}
            stroke="rgba(255, 255, 255, 0.78)"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          {/* Tiny Metallic Collar Ring Joining Shaft & Handle */}
          <rect
            x={umb.midX - 2.4}
            y={umb.shaftBotY - 1.1}
            width="4.8"
            height="2.1"
            rx="1"
            fill="#E2E8F0"
            stroke="#64748B"
            strokeWidth="0.6"
          />
        </g>

        {/* 2. Recessed 3D Dark Underside Canopy Cavity (Creates Authentic 3D Dome Depth!) */}
        <path d={umb.undersidePath} fill={t.underside} opacity="0.72" />

        {/* 3. Sculpted Top Metallic Pearl-Gold Finial Ferrule Cap */}
        <g>
          <path
            d={`M ${(umb.finialX - 2.6).toFixed(2)} ${(umb.finialY + 3.4).toFixed(2)} C ${(umb.finialX - 2.6).toFixed(2)} ${(umb.finialY - 1.6).toFixed(2)}, ${(umb.finialX + 2.6).toFixed(2)} ${(umb.finialY - 1.6).toFixed(2)}, ${(umb.finialX + 2.6).toFixed(2)} ${(umb.finialY + 3.4).toFixed(2)} Z`}
            fill={`url(#${finialGradId})`}
            stroke={t.handleStroke}
            strokeWidth="0.95"
          />
          <circle
            cx={umb.finialX - 0.7}
            cy={umb.finialY + 1.1}
            r="0.75"
            fill="rgba(255, 255, 255, 0.9)"
          />
        </g>

        {/* 4. Plump Domed 3D Umbrella Canopy with 4 Scalloped Arches */}
        <path
          d={umb.canopyPath}
          fill={`url(#${canopyGradId})`}
          stroke={`url(#${borderGradId})`}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* 5. Volumetric Gore Panel Shading, Curved Stitched Ribs & Satin Sheen */}
        <g clipPath={`url(#${clipId})`}>
          {/* Outer Left & Right Curved Panels for True Spherical 3D Wrap */}
          <path d={umb.leftOuterPanel} fill={t.outerPanelTint} />
          <path d={umb.rightOuterPanel} fill={t.outerPanelTint} />

          {/* Delicate Curved Rib Seams (Matching Sketch, Leaving Center Ultra-Legible!) */}
          {umb.ribPaths.map((d, idx) => (
            <g key={idx}>
              <path
                d={d}
                stroke={t.ribColor}
                strokeWidth="1.15"
                strokeLinecap="round"
              />
              <path
                d={d}
                stroke={tone === 'glass' ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.72)'}
                strokeWidth="0.8"
                strokeLinecap="round"
                transform="translate(0.9, 0)"
              />
            </g>
          ))}

          {/* Satin-Silk Specular Highlight Arc on Upper-Left Dome */}
          <path
            d={umb.sheenArc}
            stroke={tone === 'glass' ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.92)'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </g>

        {/* 6. Tiny Pearl-Gold Metal Beads at Each of the 5 Scalloped Rib Tips */}
        {umb.ribTips.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r="1.35"
            fill={`url(#${finialGradId})`}
            stroke={t.handleStroke}
            strokeWidth="0.55"
          />
        ))}
      </svg>

      {/* Badge Content Centered Cleanly Inside the Wide Umbrella Canopy Dome */}
      <span className="relative z-10 inline-flex items-center gap-1.5 leading-none whitespace-nowrap">
        {live && (
          <span className="relative inline-flex w-2 h-2 shrink-0" aria-hidden="true">
            <span
              className="orias-badge-sonar absolute inset-0 rounded-full opacity-75"
              style={{ backgroundColor: t.dot }}
            />
            <span
              className="relative inline-flex w-2 h-2 rounded-full"
              style={{ backgroundColor: t.dot }}
            />
          </span>
        )}

        {iconId && (
          <OriasAnimatedIcon
            iconId={iconId}
            size={s.icon}
            variant={
              tone === 'glass'
                ? 'inverse'
                : tone === 'citrine'
                  ? 'citrine-accent'
                  : tone === 'ice'
                    ? 'duotone-ice'
                    : 'duotone-purple'
            }
            compact
          />
        )}

        <span>{children}</span>

        {sparkle && (
          <svg
            width="10"
            height="10"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M8 0.6L9.9 6.1L15.4 8L9.9 9.9L8 15.4L6.1 9.9L0.6 8L6.1 6.1L8 0.6Z"
              fill="#FFD426"
              stroke="#C99700"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </span>
  );
}

const COUNTER_TONES: Record<
  NonNullable<OriasCounterBadgeProps['tone']>,
  { bg: string; text: string; ring: string }
> = {
  rose: { bg: '#E11D48', text: '#FFFFFF', ring: '#FFFFFF' },
  amethyst: { bg: '#5227CC', text: '#FFFFFF', ring: '#FFFFFF' },
  citrine: { bg: '#FFD426', text: '#1A1429', ring: '#FFFFFF' },
  emerald: { bg: '#10B981', text: '#FFFFFF', ring: '#FFFFFF' },
  ice: { bg: '#2563EB', text: '#FFFFFF', ring: '#FFFFFF' },
};

/**
 * OriasCounterBadge — Floating Notification / Item Counter Overlay
 * Pins a mini 3D Umbrella (default), Cloud, Citrine Star, or Scalloped Seal counter onto icons/avatars.
 */
export function OriasCounterBadge({
  count = 0,
  max = 99,
  dot = false,
  shape = 'umbrella',
  tone = 'rose',
  pulse = false,
  showZero = false,
  children,
  className = '',
  testId = 'orias-counter-badge',
}: OriasCounterBadgeProps) {
  const visible = dot || showZero || count > 0;
  const label = count > max ? `${max}+` : String(Math.max(0, count));
  const c = COUNTER_TONES[tone];
  const isWide = label.length >= 3;

  return (
    <span
      data-testid={testId}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      {children}

      {visible &&
        (dot ? (
          <span
            aria-label="Notifikasi baru"
            className="absolute -top-1 -right-1 z-20 inline-flex items-center justify-center w-3 h-3 rounded-full ring-2 ring-white"
            style={{ backgroundColor: c.bg }}
          >
            {pulse && (
              <span
                aria-hidden="true"
                className="orias-badge-sonar absolute inset-0 rounded-full"
                style={{ backgroundColor: c.bg }}
              />
            )}
          </span>
        ) : shape === 'star' ? (
          <span
            aria-label={`${label} notifikasi`}
            className="pointer-events-none absolute -top-2.5 -right-2.5 z-20 inline-flex items-center justify-center min-w-[24px] h-[24px]"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 drop-shadow-[0_2px_4px_rgba(26,20,41,0.22)]"
            >
              <path
                d="M14 1L17.4 7.8L25 8.8L19.6 14.2L21 21.8L14 18.2L7 21.8L8.4 14.2L3 8.8L10.6 7.8L14 1Z"
                fill={c.bg}
                stroke={c.ring}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="relative z-10 font-mono text-[9.5px] font-extrabold leading-none"
              style={{ color: c.text }}
            >
              {label}
            </span>
          </span>
        ) : shape === 'seal' ? (
          <span
            aria-label={`${label} notifikasi`}
            className="pointer-events-none absolute -top-2.5 -right-2.5 z-20 inline-flex items-center justify-center min-w-[24px] h-[24px]"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 drop-shadow-[0_2px_4px_rgba(26,20,41,0.22)]"
            >
              <path
                d="M14 2C15.8 2 16.5 3.6 18.1 4.1C19.7 4.6 21.2 3.8 22.3 5.1C23.5 6.3 22.8 7.9 23.4 9.5C24 11.1 25.6 11.8 25.6 13.6C25.6 15.4 24 16.1 23.4 17.7C22.8 19.3 23.5 20.8 22.3 22.1C21.2 23.3 19.7 22.6 18.1 23.1C16.5 23.6 15.8 25.2 14 25.2C12.2 25.2 11.5 23.6 9.9 23.1C8.3 22.6 6.8 23.3 5.7 22.1C4.5 20.8 5.2 19.3 4.6 17.7C4 16.1 2.4 15.4 2.4 13.6C2.4 11.8 4 11.1 4.6 9.5C5.2 7.9 4.5 6.3 5.7 5.1C6.8 3.8 8.3 4.6 9.9 4.1C11.5 3.6 12.2 2 14 2Z"
                fill={c.bg}
                stroke={c.ring}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="relative z-10 font-mono text-[9.5px] font-extrabold leading-none"
              style={{ color: c.text }}
            >
              {label}
            </span>
          </span>
        ) : shape === 'cloud' ? (
          <span
            aria-label={`${label} notifikasi`}
            className={`pointer-events-none absolute -top-3 -right-3 z-20 inline-flex items-center justify-center ${
              isWide ? 'w-[36px] h-[26px]' : 'w-[30px] h-[24px]'
            }`}
          >
            {pulse && (
              <span
                aria-hidden="true"
                className="orias-badge-sonar absolute inset-1 rounded-full opacity-60"
                style={{ backgroundColor: c.bg }}
              />
            )}
            <svg
              width={isWide ? 36 : 30}
              height={isWide ? 26 : 24}
              viewBox="0 0 38 28"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full drop-shadow-[0_2px_4px_rgba(26,20,41,0.22)]"
            >
              <path
                d="M 10.5 11.2 C 11.2 5.4, 16.5 2.4, 21.6 4.4 C 24.4 5.5, 26.2 7.8, 26.8 9.8 C 31.6 9.4, 35.6 13.0, 35.4 17.6 C 35.2 21.8, 31.8 24.4, 27.6 24.2 C 25.0 25.6, 21.4 25.6, 18.8 24.4 C 16.0 25.6, 12.2 25.4, 9.8 24.0 C 5.4 24.2, 2.2 21.2, 2.4 17.0 C 2.6 12.8, 6.2 10.4, 10.5 11.2 Z"
                fill={c.bg}
                stroke={c.ring}
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="relative z-10 font-mono text-[9.5px] font-extrabold leading-none pt-[3px]"
              style={{ color: c.text }}
            >
              {label}
            </span>
          </span>
        ) : (
          /* Default Mini 3D Umbrella Counter Overlay with Compact Short J-Hook */
          <span
            aria-label={`${label} notifikasi`}
            className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 inline-flex items-center justify-center ${
              isWide ? 'w-[40px] h-[32px]' : 'w-[34px] h-[30px]'
            }`}
          >
            {pulse && (
              <span
                aria-hidden="true"
                className="orias-badge-sonar absolute inset-1 rounded-full opacity-60"
                style={{ backgroundColor: c.bg }}
              />
            )}
            <svg
              width={isWide ? 40 : 34}
              height={isWide ? 32 : 30}
              viewBox="0 0 40 32"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full drop-shadow-[0_2px_4px_rgba(26,20,41,0.26)]"
            >
              {/* Short Curved Handle */}
              <path
                d="M 20 20 L 20 26.2 A 2.8 2.8 0 0 1 14.4 26.2 L 14.4 25"
                stroke={c.ring}
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <path
                d="M 20 20 L 20 26.2 A 2.8 2.8 0 0 1 14.4 26.2 L 14.4 25"
                stroke="#F5B81D"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              {/* Top Finial */}
              <circle cx="20" cy="3.4" r="2" fill="#FFD426" stroke={c.ring} strokeWidth="1" />
              {/* Scalloped Mini Umbrella Canopy */}
              <path
                d="M 3 21.2 C 2.5 11.5, 9.5 4.5, 20 4.5 C 30.5 4.5, 37.5 11.5, 37 21.2 Q 32.5 18.2, 28.5 21 Q 24.2 17.8, 20 20.6 Q 15.8 17.8, 11.5 21 Q 7.5 18.2, 3 21.2 Z"
                fill={c.bg}
                stroke={c.ring}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="relative z-10 font-mono text-[9px] font-extrabold leading-none pb-[4px]"
              style={{ color: c.text }}
            >
              {label}
            </span>
          </span>
        ))}
    </span>
  );
}
