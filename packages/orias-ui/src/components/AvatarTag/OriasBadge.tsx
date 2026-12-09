import { useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasBadgeShape = 'cloud' | 'crystal' | 'ribbon' | 'ticket';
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
  /** Sculpted badge silhouette (default `'cloud'`) */
  shape?: OriasBadgeShape;
  /** Semantic / visual color tone (default `'prism'`; use `'glass'` on dark surfaces) */
  tone?: OriasBadgeTone;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Animated live sonar indicator dot (great for `'Sinkron Live'`, `'Online'`) */
  live?: boolean;
  /** Decorative twinkling Citrine 4-point star */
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
  /** Mini badge silhouette (default `'cloud'`) */
  shape?: 'cloud' | 'star' | 'crystal';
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

interface ToneSpec {
  bg: string;
  cloudTopBg: string;
  border: string;
  text: string;
  dot: string;
  shadow: string;
  dropShadow: string;
  backdrop?: boolean;
}

const TONE_SPEC: Record<OriasBadgeTone, ToneSpec> = {
  prism: {
    bg: '#F3EEFF',
    cloudTopBg: '#FFFFFF',
    border: '#A78BFA',
    text: '#431BA8',
    dot: '#5227CC',
    shadow: '0 6px 14px -8px rgba(82, 39, 204, 0.35)',
    dropShadow: 'drop-shadow(0 5px 10px rgba(82, 39, 204, 0.18))',
  },
  amethyst: {
    bg: '#ECE5FE',
    cloudTopBg: '#FDFCFF',
    border: '#9F7AEA',
    text: '#4C1D95',
    dot: '#6D4AFF',
    shadow: '0 6px 14px -8px rgba(109, 74, 255, 0.35)',
    dropShadow: 'drop-shadow(0 5px 10px rgba(109, 74, 255, 0.2))',
  },
  ice: {
    bg: '#E3F4FF',
    cloudTopBg: '#FFFFFF',
    border: '#63BDFC',
    text: '#0A549E',
    dot: '#38BDF8',
    shadow: '0 6px 14px -8px rgba(56, 189, 248, 0.35)',
    dropShadow: 'drop-shadow(0 5px 10px rgba(56, 189, 248, 0.22))',
  },
  citrine: {
    bg: '#FFF6CC',
    cloudTopBg: '#FFFEF5',
    border: '#EAB91C',
    text: '#7A5400',
    dot: '#E5A800',
    shadow: '0 6px 14px -8px rgba(229, 168, 0, 0.38)',
    dropShadow: 'drop-shadow(0 5px 10px rgba(229, 168, 0, 0.22))',
  },
  emerald: {
    bg: '#E2FCF0',
    cloudTopBg: '#FFFFFF',
    border: '#52DCA4',
    text: '#065F46',
    dot: '#10B981',
    shadow: '0 6px 14px -8px rgba(16, 185, 129, 0.32)',
    dropShadow: 'drop-shadow(0 5px 10px rgba(16, 185, 129, 0.2))',
  },
  rose: {
    bg: '#FFE4EC',
    cloudTopBg: '#FFF9FB',
    border: '#FB7185',
    text: '#9F1239',
    dot: '#F43F5E',
    shadow: '0 6px 14px -8px rgba(244, 63, 94, 0.32)',
    dropShadow: 'drop-shadow(0 5px 10px rgba(244, 63, 94, 0.22))',
  },
  glass: {
    bg: 'rgba(34, 22, 82, 0.78)',
    cloudTopBg: 'rgba(66, 44, 138, 0.86)',
    border: 'rgba(186, 230, 253, 0.5)',
    text: '#F1F5FF',
    dot: '#34D399',
    shadow: '0 8px 18px -10px rgba(10, 6, 30, 0.65)',
    dropShadow: 'drop-shadow(0 6px 12px rgba(10, 6, 30, 0.45))',
    backdrop: true,
  },
};

const SIZE_SPEC: Record<
  OriasBadgeSize,
  {
    height: string;
    padX: string;
    ribbonPadX: string;
    crystalPadX: string;
    cloudBox: string;
    text: string;
    icon: number;
    defaultCloudW: number;
    defaultCloudH: number;
  }
> = {
  sm: {
    height: 'h-6',
    padX: 'px-2.5',
    ribbonPadX: 'px-3.5',
    crystalPadX: 'px-3.5',
    cloudBox: 'min-h-[32px] px-[17px] pt-[10px] pb-[6px]',
    text: 'text-[10.5px]',
    icon: 11,
    defaultCloudW: 108,
    defaultCloudH: 32,
  },
  md: {
    height: 'h-7',
    padX: 'px-3',
    ribbonPadX: 'px-4',
    crystalPadX: 'px-4',
    cloudBox: 'min-h-[38px] px-[20px] pt-[12px] pb-[7px]',
    text: 'text-[11.5px]',
    icon: 12,
    defaultCloudW: 128,
    defaultCloudH: 38,
  },
  lg: {
    height: 'h-8',
    padX: 'px-3.5',
    ribbonPadX: 'px-5',
    crystalPadX: 'px-5',
    cloudBox: 'min-h-[44px] px-[24px] pt-[14px] pb-[8px]',
    text: 'text-xs',
    icon: 14,
    defaultCloudW: 148,
    defaultCloudH: 44,
  },
};

interface CloudGeometry {
  outlinePath: string;
  highlights: readonly string[];
}

/**
 * Generates a full-perimeter fluffy cumulus cloud silhouette tailored to any `(w, h)`
 * so puffs stay genuinely plump and organic without stretching at short or wide text lengths.
 */
function buildCloudGeometry(rawW: number, rawH: number): CloudGeometry {
  const w = Math.max(56, rawW);
  const h = Math.max(28, rawH);
  const pad = 1.6;

  const yBot = h - 4.4;
  const shoulderY = h * 0.43;
  const cheekInset = Math.min(h * 0.42, w * 0.22);
  const leftX = cheekInset;
  const rightX = w - cheekInset;
  const topSpan = Math.max(14, rightX - leftX);

  // Number of cumulus domes across the top scales cleanly with aspect ratio
  const nTop = Math.max(3, Math.min(7, Math.round(topSpan / (h * 0.56))));

  // Slightly fuller central domes for charming storybook cloud rhythm
  const weights: number[] = [];
  let totalWeight = 0;
  for (let i = 0; i < nTop; i++) {
    const centerRatio = Math.sin(Math.PI * ((i + 0.5) / nTop));
    const wt = 0.88 + 0.34 * centerRatio;
    weights.push(wt);
    totalWeight += wt;
  }

  const topPts: { x: number; y: number }[] = [];
  let cursorX = leftX;
  for (let i = 0; i <= nTop; i++) {
    const t = (cursorX - leftX) / topSpan;
    const archLift = Math.sin(Math.PI * t) * (h * 0.13);
    topPts.push({ x: cursorX, y: shoulderY - archLift });
    if (i < nTop) {
      cursorX += (weights[i] / totalWeight) * topSpan;
    }
  }
  topPts[nTop].x = rightX;
  topPts[nTop].y = shoulderY;

  const segs: string[] = [`M ${topPts[0].x.toFixed(2)} ${topPts[0].y.toFixed(2)}`];
  const puffPeaks: { x1: number; y1: number; x2: number; y2: number; apexY: number; rise: number }[] = [];

  for (let i = 0; i < nTop; i++) {
    const p1 = topPts[i];
    const p2 = topPts[i + 1];
    const dx = p2.x - p1.x;
    const avgY = (p1.y + p2.y) / 2;
    const centerRatio = Math.sin(Math.PI * ((i + 0.5) / nTop));
    const maxAllowedRise = Math.max(4.5, avgY - pad - 0.6);
    const desiredRise = Math.min(maxAllowedRise, dx * (0.42 + 0.12 * centerRatio));

    const cp1x = p1.x - dx * 0.06;
    const cp1y = p1.y - desiredRise * 1.32;
    const cp2x = p2.x + dx * 0.06;
    const cp2y = p2.y - desiredRise * 1.32;

    segs.push(
      `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
    );
    puffPeaks.push({
      x1: p1.x,
      y1: p1.y,
      x2: p2.x,
      y2: p2.y,
      apexY: avgY - desiredRise,
      rise: desiredRise,
    });
  }

  // Plump right cloud cheek
  const rightBotX = w - cheekInset * 0.86;
  const leftBotX = cheekInset * 0.86;
  segs.push(
    `C ${(w - pad + 0.8).toFixed(2)} ${(shoulderY - 1.2).toFixed(2)}, ${(w - pad + 0.8).toFixed(2)} ${(yBot + 0.6).toFixed(2)}, ${rightBotX.toFixed(2)} ${yBot.toFixed(2)}`
  );

  // Soft pillowy bottom cloud billows (right -> left)
  const botSpan = Math.max(12, rightBotX - leftBotX);
  const nBot = Math.max(2, Math.min(6, Math.round(botSpan / (h * 0.72))));
  const bdx = botSpan / nBot;
  const billowDepth = Math.min(2.6, h * 0.075);

  for (let i = 0; i < nBot; i++) {
    const bx1 = rightBotX - i * bdx;
    const bx2 = i === nBot - 1 ? leftBotX : rightBotX - (i + 1) * bdx;
    const cp1x = bx1 - bdx * 0.14;
    const cp2x = bx2 + bdx * 0.14;
    const cpy = yBot + billowDepth * 1.35;
    segs.push(
      `C ${cp1x.toFixed(2)} ${cpy.toFixed(2)}, ${cp2x.toFixed(2)} ${cpy.toFixed(2)}, ${bx2.toFixed(2)} ${yBot.toFixed(2)}`
    );
  }

  // Plump left cloud cheek closing seamlessly back to top-left shoulder
  segs.push(
    `C ${(pad - 0.8).toFixed(2)} ${(yBot + 0.6).toFixed(2)}, ${(pad - 0.8).toFixed(2)} ${(shoulderY - 1.2).toFixed(2)}, ${topPts[0].x.toFixed(2)} ${topPts[0].y.toFixed(2)} Z`
  );

  // Subtle pearlescent specular curves nestled inside the tallest 2 cumulus puffs
  const sortedPeaks = [...puffPeaks].sort((a, b) => a.apexY - b.apexY).slice(0, 2);
  const highlights = sortedPeaks.map((pk) => {
    const dx = pk.x2 - pk.x1;
    const hx1 = pk.x1 + dx * 0.24;
    const hx2 = pk.x1 + dx * 0.68;
    const hy = pk.apexY + Math.max(2.6, pk.rise * 0.28);
    const hcpY = pk.apexY + Math.max(1.1, pk.rise * 0.08);
    return `M ${hx1.toFixed(2)} ${(hy + 1.4).toFixed(2)} Q ${((hx1 + hx2) / 2).toFixed(2)} ${hcpY.toFixed(2)}, ${hx2.toFixed(2)} ${(hy + 0.7).toFixed(2)}`;
  });

  return { outlinePath: segs.join(' '), highlights };
}

function CloudBadgeShell({
  t,
  s,
  tone,
  className,
  testId,
  children,
}: {
  t: ToneSpec;
  s: (typeof SIZE_SPEC)[OriasBadgeSize];
  tone: OriasBadgeTone;
  className: string;
  testId: string;
  children: ReactNode;
}) {
  const hostRef = useRef<HTMLSpanElement | null>(null);
  const uid = useId().replace(/:/g, '');
  const gradId = `orias-cloud-grad-${uid}`;
  const [dims, setDims] = useState<{ w: number; h: number }>({
    w: s.defaultCloudW,
    h: s.defaultCloudH,
  });

  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const measure = () => {
      const nextW = Math.round(el.offsetWidth);
      const nextH = Math.round(el.offsetHeight);
      if (nextW > 0 && nextH > 0) {
        setDims((prev) => (prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }));
      }
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [s.defaultCloudW, s.defaultCloudH]);

  const geom = useMemo(() => buildCloudGeometry(dims.w, dims.h), [dims.w, dims.h]);

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-shape="cloud"
      data-tone={tone}
      className={`relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.cloudBox} ${s.text} ${className}`}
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
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2={dims.h} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={t.cloudTopBg} />
            <stop offset="58%" stopColor={t.bg} />
            <stop offset="100%" stopColor={t.bg} />
          </linearGradient>
        </defs>
        <path
          d={geom.outlinePath}
          fill={`url(#${gradId})`}
          stroke={t.border}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        {geom.highlights.map((d, idx) => (
          <path
            key={idx}
            d={d}
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={tone === 'glass' ? 0.3 : 0.85}
          />
        ))}
      </svg>

      {children}
    </span>
  );
}

function BadgeStar({ size = 10 }: { size?: number }) {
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
        d="M8 0.8L9.9 6.1L15.2 8L9.9 9.9L8 15.2L6.1 9.9L0.8 8L6.1 6.1L8 0.8Z"
        fill="#FFD426"
        stroke="#B47800"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BadgeLiveDot({ color }: { color: string }) {
  return (
    <span className="relative inline-flex items-center justify-center w-2 h-2 shrink-0">
      <span
        aria-hidden="true"
        className="orias-badge-sonar absolute inset-0 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span
        aria-hidden="true"
        className="relative w-2 h-2 rounded-full"
        style={{ backgroundColor: color }}
      />
    </span>
  );
}

/**
 * OriasBadge — Sculpted Magical & Playful Read-Only Badge
 * Supports 4 signature iconic shapes: Cloud (`cloud`), Faceted Crystal (`crystal`),
 * Heraldic Ribbon (`ribbon`), and Magic Ticket (`ticket`).
 */
export function OriasBadge({
  shape = 'cloud',
  tone = 'prism',
  size: rawSize,
  live = false,
  sparkle = false,
  iconId,
  children,
  className = '',
  testId = `orias-badge-${shape}`,
}: OriasBadgeProps) {
  const size = useOriasSize(rawSize);
  const t = TONE_SPEC[tone];
  const s = SIZE_SPEC[size];

  const innerContent = (
    <span className="relative z-10 inline-flex items-center gap-1.5 leading-none whitespace-nowrap">
      {live && <BadgeLiveDot color={t.dot} />}
      {iconId && (
        <OriasAnimatedIcon
          iconId={iconId}
          size={s.icon}
          variant={
            tone === 'glass'
              ? 'inverse'
              : tone === 'ice'
                ? 'duotone-ice'
                : tone === 'citrine'
                  ? 'citrine-accent'
                  : 'duotone-purple'
          }
          compact
        />
      )}
      {sparkle && <BadgeStar size={size === 'lg' ? 11 : 9.5} />}
      <span>{children}</span>
    </span>
  );

  // 1. CRYSTAL — Sharp Faceted 6-Edge Crystal Bevel Plaque
  if (shape === 'crystal') {
    const outerClip =
      'polygon(9px 0%, calc(100% - 9px) 0%, 100% 50%, calc(100% - 9px) 100%, 9px 100%, 0% 50%)';
    const innerClip =
      'polygon(8.5px 0%, calc(100% - 8.5px) 0%, 100% 50%, calc(100% - 8.5px) 100%, 8.5px 100%, 0% 50%)';

    return (
      <span
        data-testid={testId}
        data-shape="crystal"
        data-tone={tone}
        className={`relative inline-flex items-center justify-center p-[1.5px] select-none ${className}`}
        style={{
          backgroundColor: t.border,
          clipPath: outerClip,
          filter: `drop-shadow(0 4px 8px rgba(82,39,204,0.16))`,
        }}
      >
        <span
          className={`inline-flex items-center justify-center font-mono font-extrabold tracking-tight ${s.height} ${s.crystalPadX} ${s.text} ${
            t.backdrop ? 'backdrop-blur-md' : ''
          }`}
          style={{
            backgroundColor: t.bg,
            color: t.text,
            clipPath: innerClip,
          }}
        >
          {innerContent}
        </span>
      </span>
    );
  }

  // 2. RIBBON — Notched Swallowtail Magic Banner
  if (shape === 'ribbon') {
    const outerClip =
      'polygon(0% 0%, 100% 0%, calc(100% - 8px) 50%, 100% 100%, 0% 100%, 8px 50%)';
    const innerClip =
      'polygon(0% 0%, 100% 0%, calc(100% - 7.5px) 50%, 100% 100%, 0% 100%, 7.5px 50%)';

    return (
      <span
        data-testid={testId}
        data-shape="ribbon"
        data-tone={tone}
        className={`relative inline-flex items-center justify-center p-[1.5px] select-none ${className}`}
        style={{
          backgroundColor: t.border,
          clipPath: outerClip,
          filter: `drop-shadow(0 4px 8px rgba(82,39,204,0.15))`,
        }}
      >
        <span
          className={`inline-flex items-center justify-center font-mono font-extrabold tracking-tight ${s.height} ${s.ribbonPadX} ${s.text} ${
            t.backdrop ? 'backdrop-blur-md' : ''
          }`}
          style={{
            backgroundColor: t.bg,
            color: t.text,
            clipPath: innerClip,
          }}
        >
          {innerContent}
        </span>
      </span>
    );
  }

  // 3. TICKET — Scalloped Magic Pass with Side Punch Notches
  if (shape === 'ticket') {
    return (
      <span
        data-testid={testId}
        data-shape="ticket"
        data-tone={tone}
        className={`relative inline-flex items-center justify-center rounded-[9px] select-none font-mono font-extrabold tracking-tight ${s.height} ${s.crystalPadX} ${s.text} ${
          t.backdrop ? 'backdrop-blur-md' : ''
        } ${className}`}
        style={{
          backgroundColor: t.bg,
          color: t.text,
          border: `1.5px dashed ${t.border}`,
          boxShadow: t.shadow,
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white"
          style={{ borderRight: `1.5px solid ${t.border}` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white"
          style={{ borderLeft: `1.5px solid ${t.border}` }}
        />
        {innerContent}
      </span>
    );
  }

  // 4. CLOUD (Default) — Full-Perimeter Sculpted Fluffy Cumulus Cloud Silhouette
  return (
    <CloudBadgeShell t={t} s={s} tone={tone} className={className} testId={testId}>
      {innerContent}
    </CloudBadgeShell>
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
 * Pins a mini Cloud, Citrine Star, or Crystal counter onto icons, buttons, or avatars.
 */
export function OriasCounterBadge({
  count = 0,
  max = 99,
  dot = false,
  shape = 'cloud',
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
    <span data-testid={testId} className={`relative inline-flex items-center justify-center ${className}`}>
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
        ) : shape === 'crystal' ? (
          <span
            aria-label={`${label} notifikasi`}
            className="pointer-events-none absolute -top-2.5 -right-2.5 z-20 inline-flex items-center justify-center p-[1.5px]"
            style={{
              backgroundColor: c.ring,
              clipPath: 'polygon(6px 0%, calc(100% - 6px) 0%, 100% 50%, calc(100% - 6px) 100%, 6px 100%, 0% 50%)',
              filter: 'drop-shadow(0 2px 4px rgba(26,20,41,0.22))',
            }}
          >
            <span
              className="inline-flex items-center justify-center min-w-[22px] h-[18px] px-2 font-mono text-[9.5px] font-extrabold leading-none"
              style={{
                backgroundColor: c.bg,
                color: c.text,
                clipPath: 'polygon(5.5px 0%, calc(100% - 5.5px) 0%, 100% 50%, calc(100% - 5.5px) 100%, 5.5px 100%, 0% 50%)',
              }}
            >
              {label}
            </span>
          </span>
        ) : (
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
        ))}
    </span>
  );
}
