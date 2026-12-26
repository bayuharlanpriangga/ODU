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
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';

export type OriasTooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export type OriasTooltipTone = 'prism' | 'astral' | 'citrine' | 'ice';
export type OriasTooltipTrigger = 'hover' | 'click';

export interface OriasTooltipProps {
  /** Primary tooltip message or rich custom content */
  content: ReactNode;
  /** Optional bold crystal header title inside the 3D cloud bubble */
  title?: string;
  /** Optional keyboard shortcut pill (e.g. "⌘K" or "Shift+R") */
  shortcut?: string;
  /** Which side of the trigger the floating 3D cloud spawns from */
  placement?: OriasTooltipPlacement;
  /** Visual 3D cloud surface style (default 'prism') */
  tone?: OriasTooltipTone;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Open on hover+focus (default) or toggle on click */
  trigger?: OriasTooltipTrigger;
  /** Hover open delay in ms (default 90ms) */
  delayMs?: number;
  /** Show decorative animated corner stardust glints (default true) */
  showSparkles?: boolean;
  /** Optional maximum width CSS class override */
  maxWidthClass?: string;
  /** Stretch tooltip trigger wrapper to full width of its container */
  fullWidth?: boolean;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
  testId?: string;
}

const TOOLTIP_SIZE_CFG: Record<
  OriasScaleSize,
  { maxWidth: string; pad: string; text: string; defaultW: number; defaultH: number }
> = {
  sm: {
    maxWidth: 'max-w-[min(248px,86vw)]',
    pad: 'px-5 py-4',
    text: 'text-[11px]',
    defaultW: 196,
    defaultH: 70,
  },
  md: {
    maxWidth: 'max-w-[min(286px,88vw)]',
    pad: 'px-6 py-4.5',
    text: 'text-xs',
    defaultW: 230,
    defaultH: 82,
  },
  lg: {
    maxWidth: 'max-w-[min(336px,90vw)]',
    pad: 'px-7 py-5',
    text: 'text-[13px]',
    defaultW: 270,
    defaultH: 94,
  },
};

const POP_ANIMATION: Record<OriasTooltipPlacement, string> = {
  top: 'orias-tooltip-pop-top',
  bottom: 'orias-tooltip-pop-bottom',
  left: 'orias-tooltip-pop-left',
  right: 'orias-tooltip-pop-right',
};

interface CloudTooltipToneSpec {
  topBg: string;
  midBg: string;
  lowBg: string;
  plinth: string;
  rim: string;
  title: string;
  body: string;
  star: string;
  shortcut: string;
  bubbleLight: string;
  bubbleShade: string;
  dropShadow: string;
}

const TONE_STYLES: Record<OriasTooltipTone, CloudTooltipToneSpec> = {
  prism: {
    topBg: '#FFFFFF',
    midBg: '#F6F3FF',
    lowBg: '#E4DCFF',
    plinth: '#8A6AE8',
    rim: 'rgba(124, 90, 240, 0.42)',
    title: 'text-[#5227CC]',
    body: 'text-[#2D334D]',
    star: '#FFD426',
    shortcut: 'bg-[#EFEAFE] border-[#D4C5FC] text-[#5227CC]',
    bubbleLight: '#FFFFFF',
    bubbleShade: '#D7CAFF',
    dropShadow: 'drop-shadow(0 12px 22px rgba(82, 39, 204, 0.22))',
  },
  astral: {
    topBg: '#46338A',
    midBg: '#271A58',
    lowBg: '#19113D',
    plinth: '#0D0726',
    rim: 'rgba(167, 139, 250, 0.56)',
    title: 'text-[#FFD426]',
    body: 'text-[#EEF2FF]',
    star: '#FFD426',
    shortcut: 'bg-white/12 border-white/25 text-[#FFE885]',
    bubbleLight: '#6A50C4',
    bubbleShade: '#231650',
    dropShadow: 'drop-shadow(0 14px 26px rgba(12, 6, 36, 0.56))',
  },
  citrine: {
    topBg: '#FFFDF2',
    midBg: '#FFF6C8',
    lowBg: '#FFE37A',
    plinth: '#C9960C',
    rim: 'rgba(218, 168, 16, 0.48)',
    title: 'text-[#5227CC]',
    body: 'text-[#3A2B00]',
    star: '#6E42EE',
    shortcut: 'bg-white/90 border-[#E5B800] text-[#5A3F00]',
    bubbleLight: '#FFFDF0',
    bubbleShade: '#FFE278',
    dropShadow: 'drop-shadow(0 12px 22px rgba(214, 164, 0, 0.28))',
  },
  ice: {
    topBg: '#FFFFFF',
    midBg: '#EFF8FF',
    lowBg: '#CFEAFF',
    plinth: '#3B95E5',
    rim: 'rgba(73, 166, 242, 0.48)',
    title: 'text-[#0A549E]',
    body: 'text-[#1E3F64]',
    star: '#49A6F2',
    shortcut: 'bg-white border-[#93D2FF] text-[#0A549E]',
    bubbleLight: '#FFFFFF',
    bubbleShade: '#B9E2FF',
    dropShadow: 'drop-shadow(0 12px 22px rgba(37, 148, 232, 0.24))',
  },
};

interface CloudBubbleGeometry {
  outlinePath: string;
  highlights: readonly string[];
}

/**
 * Generates a plump, symmetrical 3D cumulus cloud speech-bubble outline around any
 * dynamically measured tooltip width & height.
 */
function buildCloudSpeechGeometry(rawW: number, rawH: number): CloudBubbleGeometry {
  const w = Math.max(96, rawW);
  const h = Math.max(48, rawH);
  const pad = 2;
  const plinthGap = 3.5;

  const topShoulderY = Math.min(18, h * 0.24);
  const botShoulderY = h - plinthGap - Math.min(17, h * 0.23);
  const cheekInset = Math.min(24, h * 0.34, w * 0.16);
  const leftX = cheekInset;
  const rightX = w - cheekInset;
  const span = Math.max(24, rightX - leftX);

  const nPuffs = Math.max(3, Math.min(7, Math.round(span / 42)));

  const weights: number[] = [];
  let totalWeight = 0;
  for (let i = 0; i < nPuffs; i++) {
    const centerRatio = Math.sin(Math.PI * ((i + 0.5) / nPuffs));
    const wt = 0.88 + 0.32 * centerRatio;
    weights.push(wt);
    totalWeight += wt;
  }

  const topPts: { x: number; y: number }[] = [];
  const botPts: { x: number; y: number }[] = [];
  let cursorX = leftX;
  for (let i = 0; i <= nPuffs; i++) {
    const t = (cursorX - leftX) / span;
    const archCurve = Math.sin(Math.PI * t) * Math.min(5, h * 0.06);
    topPts.push({ x: cursorX, y: topShoulderY - archCurve });
    botPts.push({ x: cursorX, y: botShoulderY + archCurve });
    if (i < nPuffs) {
      cursorX += (weights[i] / totalWeight) * span;
    }
  }
  topPts[nPuffs] = { x: rightX, y: topShoulderY };
  botPts[nPuffs] = { x: rightX, y: botShoulderY };

  const segs: string[] = [`M ${topPts[0].x.toFixed(2)} ${topPts[0].y.toFixed(2)}`];
  const peaks: { x1: number; x2: number; apexY: number; rise: number }[] = [];

  for (let i = 0; i < nPuffs; i++) {
    const p1 = topPts[i];
    const p2 = topPts[i + 1];
    const dx = p2.x - p1.x;
    const avgY = (p1.y + p2.y) / 2;
    const centerRatio = Math.sin(Math.PI * ((i + 0.5) / nPuffs));
    const maxRise = Math.max(5, avgY - pad);
    const rise = Math.min(maxRise, dx * (0.36 + 0.1 * centerRatio));

    segs.push(
      `C ${(p1.x - dx * 0.04).toFixed(2)} ${(p1.y - rise * 1.32).toFixed(2)}, ${(p2.x + dx * 0.04).toFixed(2)} ${(p2.y - rise * 1.32).toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    );
    peaks.push({ x1: p1.x, x2: p2.x, apexY: avgY - rise, rise });
  }

  // Plump right side cloud cheek
  segs.push(
    `C ${(w - pad + 2.5).toFixed(2)} ${(topShoulderY - 1).toFixed(2)}, ${(w - pad + 2.5).toFixed(2)} ${(botShoulderY + 1).toFixed(2)}, ${botPts[nPuffs].x.toFixed(2)} ${botPts[nPuffs].y.toFixed(2)}`,
  );

  for (let i = nPuffs - 1; i >= 0; i--) {
    const p1 = botPts[i + 1];
    const p2 = botPts[i];
    const dx = p1.x - p2.x;
    const avgY = (p1.y + p2.y) / 2;
    const centerRatio = Math.sin(Math.PI * ((i + 0.5) / nPuffs));
    const maxDrop = Math.max(5, h - plinthGap - pad - avgY);
    const drop = Math.min(maxDrop, dx * (0.34 + 0.08 * centerRatio));

    segs.push(
      `C ${(p1.x + dx * 0.04).toFixed(2)} ${(p1.y + drop * 1.3).toFixed(2)}, ${(p2.x - dx * 0.04).toFixed(2)} ${(p2.y + drop * 1.3).toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    );
  }

  // Plump left side cloud cheek closing back to start
  segs.push(
    `C ${(pad - 2.5).toFixed(2)} ${(botShoulderY + 1).toFixed(2)}, ${(pad - 2.5).toFixed(2)} ${(topShoulderY - 1).toFixed(2)}, ${topPts[0].x.toFixed(2)} ${topPts[0].y.toFixed(2)} Z`,
  );

  const highlights = [...peaks]
    .sort((a, b) => a.apexY - b.apexY)
    .slice(0, 3)
    .map((pk) => {
      const dx = pk.x2 - pk.x1;
      const hx1 = pk.x1 + dx * 0.22;
      const hx2 = pk.x1 + dx * 0.72;
      const hy = pk.apexY + Math.max(2.6, pk.rise * 0.28);
      const hcpY = pk.apexY + Math.max(1.0, pk.rise * 0.06);
      return `M ${hx1.toFixed(2)} ${(hy + 1.4).toFixed(2)} Q ${((hx1 + hx2) / 2).toFixed(2)} ${hcpY.toFixed(2)}, ${hx2.toFixed(2)} ${(hy + 0.8).toFixed(2)}`;
    });

  return { outlinePath: segs.join(' '), highlights };
}

/**
 * OriasTooltip — Full-HD 3D Volumetric Cloud Speech-Bubble Tooltip
 * Dynamically wraps any tooltip copy in a sculpted 3D fluffy cumulus cloud silhouette with
 * glossy top highlights, soft underside pillow depth, and descending 3D speech-bubble puffs
 * pointing cleanly toward the trigger!
 */
export function OriasTooltip({
  content,
  title,
  shortcut,
  placement = 'top',
  tone = 'prism',
  size,
  trigger = 'hover',
  delayMs = 90,
  showSparkles = true,
  maxWidthClass,
  fullWidth = false,
  disabled = false,
  children,
  className = '',
  testId = 'orias-tooltip',
}: OriasTooltipProps) {
  const uid = useId().replace(/:/g, '');
  const resolvedSize = useOriasSize(size);
  const tipSz = TOOLTIP_SIZE_CFG[resolvedSize];
  const effectiveMaxWidth = maxWidthClass ?? tipSz.maxWidth;
  const tooltipId = useId();
  const [open, setOpen] = useState(false);
  const [resolvedPlacement, setResolvedPlacement] =
    useState<OriasTooltipPlacement>(placement);
  const [cloudDims, setCloudDims] = useState<{ w: number; h: number }>({
    w: tipSz.defaultW,
    h: tipSz.defaultH,
  });
  const [portalCoords, setPortalCoords] = useState<{
    left: number;
    top: number;
    tailOffsetPx: number;
  } | null>(null);

  const rootRef = useRef<HTMLSpanElement | null>(null);
  const bubbleRef = useRef<HTMLSpanElement | null>(null);
  const cloudInnerRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const updatePosition = useCallback(() => {
    const triggerEl = rootRef.current;
    const bubbleEl = bubbleRef.current;
    if (!triggerEl || !bubbleEl) return;

    const innerEl = cloudInnerRef.current;
    if (innerEl) {
      const nw = Math.round(innerEl.offsetWidth);
      const nh = Math.round(innerEl.offsetHeight);
      if (nw > 0 && nh > 0) {
        setCloudDims((prev) => (prev.w === nw && prev.h === nh ? prev : { w: nw, h: nh }));
      }
    }

    const triggerRect = triggerEl.getBoundingClientRect();
    const bubbleRect = bubbleEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 16;
    const pad = 10;

    let nextPlacement: OriasTooltipPlacement = placement;
    if (
      placement === 'top' &&
      triggerRect.top < bubbleRect.height + gap + pad &&
      vh - triggerRect.bottom > triggerRect.top
    ) {
      nextPlacement = 'bottom';
    } else if (
      placement === 'bottom' &&
      vh - triggerRect.bottom < bubbleRect.height + gap + pad &&
      triggerRect.top > vh - triggerRect.bottom
    ) {
      nextPlacement = 'top';
    } else if (
      placement === 'left' &&
      triggerRect.left < bubbleRect.width + gap + pad &&
      vw - triggerRect.right > triggerRect.left
    ) {
      nextPlacement = 'right';
    } else if (
      placement === 'right' &&
      vw - triggerRect.right < bubbleRect.width + gap + pad &&
      triggerRect.left > vw - triggerRect.right
    ) {
      nextPlacement = 'left';
    }

    const triggerCenterX = triggerRect.left + triggerRect.width / 2;
    const triggerCenterY = triggerRect.top + triggerRect.height / 2;

    let left = 0;
    let top = 0;
    let tailOffsetPx = 0;

    if (nextPlacement === 'top' || nextPlacement === 'bottom') {
      const idealLeft = triggerCenterX - bubbleRect.width / 2;
      left = Math.max(pad, Math.min(idealLeft, vw - bubbleRect.width - pad));
      top =
        nextPlacement === 'top'
          ? Math.max(pad, triggerRect.top - bubbleRect.height - gap)
          : Math.min(vh - bubbleRect.height - pad, triggerRect.bottom + gap);
      tailOffsetPx = Math.max(26, Math.min(triggerCenterX - left, bubbleRect.width - 26));
    } else {
      const idealTop = triggerCenterY - bubbleRect.height / 2;
      top = Math.max(pad, Math.min(idealTop, vh - bubbleRect.height - pad));
      left =
        nextPlacement === 'left'
          ? Math.max(pad, triggerRect.left - bubbleRect.width - gap)
          : Math.min(vw - bubbleRect.width - pad, triggerRect.right + gap);
      tailOffsetPx = Math.max(20, Math.min(triggerCenterY - top, bubbleRect.height - 20));
    }

    setResolvedPlacement(nextPlacement);
    setPortalCoords({ left, top, tailOffsetPx });
  }, [placement]);

  useLayoutEffect(() => {
    if (!open || disabled) {
      setPortalCoords(null);
      return;
    }
    updatePosition();
    const raf = window.requestAnimationFrame(updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, disabled, updatePosition, content, title]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (
        trigger === 'click' &&
        rootRef.current &&
        !rootRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open, trigger]);

  const scheduleOpen = () => {
    if (disabled) return;
    clearTimer();
    if (delayMs <= 0) {
      setOpen(true);
      return;
    }
    timerRef.current = window.setTimeout(() => setOpen(true), delayMs);
  };

  const scheduleClose = () => {
    clearTimer();
    setOpen(false);
  };

  const styleCfg = TONE_STYLES[tone];
  const cloudGeom = useMemo(
    () => buildCloudSpeechGeometry(cloudDims.w, cloudDims.h),
    [cloudDims.w, cloudDims.h]
  );

  // Trailing 3D Speech-Bubble Mini Cloud Puffs pointing cleanly toward trigger
  const renderSpeechTailPuffs = () => {
    const off = portalCoords?.tailOffsetPx ?? cloudDims.w / 2;
    const puffStyle = (wPx: number, hPx: number, pos: CSSProperties): CSSProperties => ({
      width: `${wPx}px`,
      height: `${hPx}px`,
      background: `radial-gradient(circle at 32% 28%, ${styleCfg.bubbleLight} 0%, ${styleCfg.bubbleShade} 100%)`,
      border: `1.25px solid ${styleCfg.rim}`,
      boxShadow: '0 2.5px 5px rgba(82, 39, 204, 0.22), inset 0 1px 1px rgba(255,255,255,0.9)',
      ...pos,
    });

    if (resolvedPlacement === 'top') {
      return (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full"
            style={puffStyle(11, 11, { left: `${off - 5.5}px`, bottom: '-6px' })}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full"
            style={puffStyle(6.5, 6.5, { left: `${off - 3.25}px`, bottom: '-14px' })}
          />
        </>
      );
    }
    if (resolvedPlacement === 'bottom') {
      return (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full"
            style={puffStyle(11, 11, { left: `${off - 5.5}px`, top: '-7px' })}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full"
            style={puffStyle(6.5, 6.5, { left: `${off - 3.25}px`, top: '-15px' })}
          />
        </>
      );
    }
    if (resolvedPlacement === 'left') {
      return (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full"
            style={puffStyle(10.5, 10.5, { top: `${off - 5.25}px`, right: '-7px' })}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full"
            style={puffStyle(6.5, 6.5, { top: `${off - 3.25}px`, right: '-15px' })}
          />
        </>
      );
    }
    return (
      <>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full"
          style={puffStyle(10.5, 10.5, { top: `${off - 5.25}px`, left: '-7px' })}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full"
          style={puffStyle(6.5, 6.5, { top: `${off - 3.25}px`, left: '-15px' })}
        />
      </>
    );
  };

  return (
    <span
      ref={rootRef}
      data-testid={testId}
      data-open={open ? 'true' : 'false'}
      className={`relative ${fullWidth ? 'flex w-full' : 'inline-flex'} items-center ${className}`}
      onMouseEnter={trigger === 'hover' ? scheduleOpen : undefined}
      onMouseLeave={trigger === 'hover' ? scheduleClose : undefined}
      onFocus={trigger === 'hover' ? scheduleOpen : undefined}
      onBlur={trigger === 'hover' ? scheduleClose : undefined}
      onClick={
        trigger === 'click' && !disabled
          ? () => setOpen((prev) => !prev)
          : undefined
      }
    >
      <span
        aria-describedby={open ? tooltipId : undefined}
        className={fullWidth ? 'block w-full' : 'inline-flex items-center'}
      >
        {children}
      </span>

      {/* Portal 3D Fluffy Cloud Speech-Bubble Tooltip */}
      {open &&
        !disabled &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            ref={bubbleRef}
            id={tooltipId}
            role="tooltip"
            data-testid={`${testId}-bubble`}
            data-placement={resolvedPlacement}
            data-tone={tone}
            data-size={resolvedSize}
            className={`pointer-events-none fixed z-[95] w-max ${effectiveMaxWidth}`}
            style={
              portalCoords
                ? { left: `${portalCoords.left}px`, top: `${portalCoords.top}px` }
                : { left: '-9999px', top: '-9999px', opacity: 0 }
            }
          >
            <span
              ref={cloudInnerRef}
              className={`relative block ${tipSz.pad} text-left ${POP_ANIMATION[resolvedPlacement]}`}
              style={{ filter: styleCfg.dropShadow }}
            >
              {/* Full-HD 3D Volumetric Cumulus Cloud Silhouette SVG */}
              <svg
                width={cloudDims.w}
                height={cloudDims.h}
                viewBox={`0 0 ${cloudDims.w} ${cloudDims.h}`}
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
              >
                <defs>
                  <linearGradient id={`tt-cloud-${uid}`} x1="0.1" y1="0" x2="0.2" y2="1">
                    <stop offset="0%" stopColor={styleCfg.topBg} />
                    <stop offset="56%" stopColor={styleCfg.midBg} />
                    <stop offset="100%" stopColor={styleCfg.lowBg} />
                  </linearGradient>
                </defs>
                {/* 3D Pillowy Underside Cloud Plinth */}
                <path
                  d={cloudGeom.outlinePath}
                  transform="translate(0, 3.2)"
                  fill={styleCfg.plinth}
                  opacity={tone === 'astral' ? '0.82' : '0.42'}
                />
                {/* Main Sculpted Fluffy Cloud Speech Bubble */}
                <path
                  d={cloudGeom.outlinePath}
                  fill={`url(#tt-cloud-${uid})`}
                  stroke={styleCfg.rim}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                {/* Glossy Top Cumulus Puff Rim Highlights */}
                {cloudGeom.highlights.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    stroke={tone === 'astral' ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.96)'}
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                ))}
              </svg>

              {/* Playful Animated Corner Stardust Sparkles */}
              {showSparkles && (
                <>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="orias-tooltip-glint pointer-events-none absolute -top-1.5 right-2 z-20"
                  >
                    <path
                      d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2L8 0.5Z"
                      fill="#FFD426"
                    />
                  </svg>
                  <svg
                    width="8"
                    height="8"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="orias-tooltip-glint pointer-events-none absolute bottom-0 left-2 z-20"
                    style={{ animationDelay: '220ms' }}
                  >
                    <path
                      d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2L8 0.5Z"
                      fill="#49A6F2"
                    />
                  </svg>
                </>
              )}

              {/* Content Centered Inside 3D Fluffy Cloud */}
              <span className="relative z-10 block">
                {(title || shortcut) && (
                  <span className="flex items-center justify-between gap-2 mb-1">
                    {title ? (
                      <span
                        className={`inline-flex items-center gap-1 font-display text-[11px] font-extrabold tracking-tight ${styleCfg.title}`}
                      >
                        <span
                          aria-hidden="true"
                          style={{ color: styleCfg.star }}
                          className="text-xs leading-none"
                        >
                          ✦
                        </span>
                        <span>{title}</span>
                      </span>
                    ) : (
                      <span />
                    )}
                    {shortcut && (
                      <kbd
                        className={`inline-flex items-center rounded-[6px] border px-1.5 py-0.5 font-mono text-[9px] font-extrabold leading-none ${styleCfg.shortcut}`}
                      >
                        {shortcut}
                      </kbd>
                    )}
                  </span>
                )}

                <span
                  className={`flex items-start gap-1.5 ${tipSz.text} font-semibold leading-snug ${styleCfg.body}`}
                >
                  {!title && (
                    <span
                      aria-hidden="true"
                      style={{ color: styleCfg.star }}
                      className="shrink-0 mt-0.5 text-[11px] leading-none"
                    >
                      ✦
                    </span>
                  )}
                  <span>{content}</span>
                </span>
              </span>

              {/* 3D Speech-Bubble Trailing Cloud Droplets Pointing to Trigger */}
              {renderSpeechTailPuffs()}
            </span>
          </span>,
          document.body
        )}
    </span>
  );
}
