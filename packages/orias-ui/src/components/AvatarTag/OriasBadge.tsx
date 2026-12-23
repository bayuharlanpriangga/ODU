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
  /** Mini badge silhouette (default `'cloud'`) */
  shape?: 'cloud' | 'star' | 'seal';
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

interface BadgeToneSpec {
  bg: string;
  topBg: string;
  midBg: string;
  plinth: string;
  border: string;
  text: string;
  dot: string;
  dropShadow: string;
}

const BADGE_TONE_SPEC: Record<OriasBadgeTone, BadgeToneSpec> = {
  prism: {
    bg: '#EBE2FF',
    topBg: '#FFFFFF',
    midBg: '#F6F1FF',
    plinth: '#6D42E0',
    border: '#7C52E8',
    text: '#38158F',
    dot: '#5227CC',
    dropShadow: 'drop-shadow(0 5px 10px rgba(82, 39, 204, 0.24))',
  },
  amethyst: {
    bg: '#E4D8FE',
    topBg: '#FDFCFF',
    midBg: '#F3EBFF',
    plinth: '#5B34C7',
    border: '#7B54EB',
    text: '#3E167E',
    dot: '#6D4AFF',
    dropShadow: 'drop-shadow(0 5px 10px rgba(109, 74, 255, 0.24))',
  },
  ice: {
    bg: '#D4EEFF',
    topBg: '#FFFFFF',
    midBg: '#ECF7FF',
    plinth: '#1D74C4',
    border: '#349AEF',
    text: '#084685',
    dot: '#1D8FE8',
    dropShadow: 'drop-shadow(0 5px 10px rgba(37, 148, 232, 0.24))',
  },
  citrine: {
    bg: '#FFEBA1',
    topBg: '#FFFEF2',
    midBg: '#FFF7D1',
    plinth: '#C48A06',
    border: '#D99E08',
    text: '#684400',
    dot: '#D99B00',
    dropShadow: 'drop-shadow(0 5px 10px rgba(217, 158, 8, 0.26))',
  },
  emerald: {
    bg: '#CCF7E4',
    topBg: '#FFFFFF',
    midBg: '#E9FDF4',
    plinth: '#08875B',
    border: '#19B57D',
    text: '#054E3A',
    dot: '#0EA56E',
    dropShadow: 'drop-shadow(0 5px 10px rgba(16, 185, 129, 0.24))',
  },
  rose: {
    bg: '#FFD4E1',
    topBg: '#FFF9FB',
    midBg: '#FFEAF0',
    plinth: '#C81E49',
    border: '#E9456E',
    text: '#880E31',
    dot: '#E11D48',
    dropShadow: 'drop-shadow(0 5px 10px rgba(225, 29, 72, 0.26))',
  },
  glass: {
    bg: 'rgba(34, 22, 82, 0.88)',
    topBg: 'rgba(84, 58, 168, 0.94)',
    midBg: 'rgba(48, 32, 108, 0.9)',
    plinth: '#120A2E',
    border: 'rgba(186, 230, 253, 0.65)',
    text: '#F5F7FF',
    dot: '#7DD3FC',
    dropShadow: 'drop-shadow(0 6px 12px rgba(10, 6, 30, 0.48))',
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
    defaultW: 114,
    defaultH: 38,
    box: 'min-h-[36px] px-[18px] py-[10px]',
  },
  md: {
    text: 'text-[11.5px]',
    icon: 12,
    defaultW: 134,
    defaultH: 44,
    box: 'min-h-[42px] px-[21px] py-[11px]',
  },
  lg: {
    text: 'text-xs',
    icon: 14,
    defaultW: 158,
    defaultH: 50,
    box: 'min-h-[48px] px-[25px] py-[13px]',
  },
};

interface CloudGeometry {
  outlinePath: string;
  highlights: readonly string[];
}

/**
 * Builds a symmetrically plump, bouncy cumulus cloud path where BOTH the top
 * and bottom edges feature matching rounded puffs around the centered label.
 */
function buildCloudGeometry(rawW: number, rawH: number): CloudGeometry {
  const w = Math.max(58, rawW);
  const h = Math.max(32, rawH);
  const pad = 1.6;
  const plinthMargin = 2.6;

  // Symmetric shoulder lines so top puffs and bottom puffs bulge equally
  const topShoulderY = h * 0.34;
  const botShoulderY = h - plinthMargin - h * 0.31;
  const cheekInset = Math.min(h * 0.38, w * 0.21);
  const leftX = cheekInset;
  const rightX = w - cheekInset;
  const span = Math.max(14, rightX - leftX);

  const nPuffs = Math.max(3, Math.min(7, Math.round(span / (h * 0.54))));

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
    const archCurve = Math.sin(Math.PI * t) * (h * 0.08);
    topPts.push({ x: cursorX, y: topShoulderY - archCurve });
    botPts.push({ x: cursorX, y: botShoulderY + archCurve });
    if (i < nPuffs) {
      cursorX += (weights[i] / totalWeight) * span;
    }
  }
  topPts[nPuffs] = { x: rightX, y: topShoulderY };
  botPts[nPuffs] = { x: rightX, y: botShoulderY };

  const segs: string[] = [`M ${topPts[0].x.toFixed(2)} ${topPts[0].y.toFixed(2)}`];
  const puffPeaks: { x1: number; y1: number; x2: number; y2: number; apexY: number; rise: number }[] = [];

  // Top bouncy puffs (left -> right)
  for (let i = 0; i < nPuffs; i++) {
    const p1 = topPts[i];
    const p2 = topPts[i + 1];
    const dx = p2.x - p1.x;
    const avgY = (p1.y + p2.y) / 2;
    const centerRatio = Math.sin(Math.PI * ((i + 0.5) / nPuffs));
    const maxRise = Math.max(4.5, avgY - pad - 0.5);
    const rise = Math.min(maxRise, dx * (0.4 + 0.11 * centerRatio));

    const cp1x = p1.x - dx * 0.05;
    const cp1y = p1.y - rise * 1.32;
    const cp2x = p2.x + dx * 0.05;
    const cp2y = p2.y - rise * 1.32;

    segs.push(
      `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    );
    puffPeaks.push({
      x1: p1.x,
      y1: p1.y,
      x2: p2.x,
      y2: p2.y,
      apexY: avgY - rise,
      rise,
    });
  }

  // Right bouncy cheek puff
  segs.push(
    `C ${(w - pad + 1.2).toFixed(2)} ${(topShoulderY - 0.8).toFixed(2)}, ${(w - pad + 1.2).toFixed(2)} ${(botShoulderY + 0.8).toFixed(2)}, ${botPts[nPuffs].x.toFixed(2)} ${botPts[nPuffs].y.toFixed(2)}`,
  );

  // Bottom bouncy puffs (right -> left) — matching top puff fullness symmetrically!
  for (let i = nPuffs - 1; i >= 0; i--) {
    const p1 = botPts[i + 1];
    const p2 = botPts[i];
    const dx = p1.x - p2.x;
    const avgY = (p1.y + p2.y) / 2;
    const centerRatio = Math.sin(Math.PI * ((i + 0.5) / nPuffs));
    const maxDrop = Math.max(4.5, h - plinthMargin - pad - avgY);
    const drop = Math.min(maxDrop, dx * (0.4 + 0.11 * centerRatio));

    const cp1x = p1.x + dx * 0.05;
    const cp1y = p1.y + drop * 1.32;
    const cp2x = p2.x - dx * 0.05;
    const cp2y = p2.y + drop * 1.32;

    segs.push(
      `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    );
  }

  // Left bouncy cheek puff closing back to start
  segs.push(
    `C ${(pad - 1.2).toFixed(2)} ${(botShoulderY + 0.8).toFixed(2)}, ${(pad - 1.2).toFixed(2)} ${(topShoulderY - 0.8).toFixed(2)}, ${topPts[0].x.toFixed(2)} ${topPts[0].y.toFixed(2)} Z`,
  );

  const sortedPeaks = [...puffPeaks].sort((a, b) => a.apexY - b.apexY).slice(0, 2);
  const highlights = sortedPeaks.map((pk) => {
    const dx = pk.x2 - pk.x1;
    const hx1 = pk.x1 + dx * 0.24;
    const hx2 = pk.x1 + dx * 0.68;
    const hy = pk.apexY + Math.max(2.4, pk.rise * 0.28);
    const hcpY = pk.apexY + Math.max(1.0, pk.rise * 0.08);
    return `M ${hx1.toFixed(2)} ${(hy + 1.3).toFixed(2)} Q ${((hx1 + hx2) / 2).toFixed(2)} ${hcpY.toFixed(2)}, ${hx2.toFixed(2)} ${(hy + 0.6).toFixed(2)}`;
  });

  return { outlinePath: segs.join(' '), highlights };
}

/**
 * OriasBadge — Signature Fluffy Cumulus Cloud Badge
 * Symmetrically plump top and bottom cloud scallops with a crisp tactile 3D underside lip.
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
  const gradId = `orias-cloud-grad-${uid}`;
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
          prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH },
        );
      }
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [s.defaultW, s.defaultH]);

  const geom = useMemo(() => buildCloudGeometry(dims.w, dims.h), [dims.w, dims.h]);

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-tone={tone}
      className={`relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.box} ${s.text} ${className}`}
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
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.topBg} />
            <stop offset="56%" stopColor={t.midBg} />
            <stop offset="100%" stopColor={t.bg} />
          </linearGradient>
        </defs>
        {/* Soft 3D Pillowy Underside Plinth */}
        <path
          d={geom.outlinePath}
          transform="translate(0, 2.3)"
          fill={t.plinth}
          opacity="0.72"
        />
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
            stroke={tone === 'glass' ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.94)'}
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
          />
        ))}
      </svg>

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
              stroke="#5227CC"
              strokeWidth="0.65"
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
 * Pins a mini Cloud, Citrine Star, or Scalloped Seal counter onto icons, buttons, or avatars.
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
