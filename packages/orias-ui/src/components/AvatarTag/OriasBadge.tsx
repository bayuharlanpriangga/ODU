import type { ReactNode } from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasBadgeShape = 'cloud' | 'crystal' | 'ribbon' | 'ticket' | 'pill';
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
  shape?: 'cloud' | 'pill' | 'star';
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
  border: string;
  text: string;
  dot: string;
  shadow: string;
  backdrop?: boolean;
}

const TONE_SPEC: Record<OriasBadgeTone, ToneSpec> = {
  prism: {
    bg: '#F7F4FF',
    border: '#B9A6FA',
    text: '#431BA8',
    dot: '#5227CC',
    shadow: '0 6px 14px -8px rgba(82, 39, 204, 0.35)',
  },
  amethyst: {
    bg: '#EFEAFE',
    border: '#A78BFA',
    text: '#4C1D95',
    dot: '#6D4AFF',
    shadow: '0 6px 14px -8px rgba(109, 74, 255, 0.35)',
  },
  ice: {
    bg: '#EAF6FF',
    border: '#7CC8FF',
    text: '#0A549E',
    dot: '#38BDF8',
    shadow: '0 6px 14px -8px rgba(56, 189, 248, 0.35)',
  },
  citrine: {
    bg: '#FFFBE0',
    border: '#ECC22E',
    text: '#7A5400',
    dot: '#E5A800',
    shadow: '0 6px 14px -8px rgba(229, 168, 0, 0.38)',
  },
  emerald: {
    bg: '#ECFDF5',
    border: '#6EE7B7',
    text: '#065F46',
    dot: '#10B981',
    shadow: '0 6px 14px -8px rgba(16, 185, 129, 0.32)',
  },
  rose: {
    bg: '#FFF1F5',
    border: '#FDA4AF',
    text: '#9F1239',
    dot: '#F43F5E',
    shadow: '0 6px 14px -8px rgba(244, 63, 94, 0.32)',
  },
  glass: {
    bg: 'rgba(34, 22, 82, 0.72)',
    border: 'rgba(186, 230, 253, 0.38)',
    text: '#F1F5FF',
    dot: '#34D399',
    shadow: '0 8px 18px -10px rgba(10, 6, 30, 0.65)',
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
    text: string;
    icon: number;
    cloudW: number;
    cloudH: number;
    cloudTop: string;
  }
> = {
  sm: {
    height: 'h-6',
    padX: 'px-2.5',
    ribbonPadX: 'px-3.5',
    crystalPadX: 'px-3.5',
    text: 'text-[10.5px]',
    icon: 11,
    cloudW: 36,
    cloudH: 12,
    cloudTop: '-top-[8px]',
  },
  md: {
    height: 'h-7',
    padX: 'px-3',
    ribbonPadX: 'px-4',
    crystalPadX: 'px-4',
    text: 'text-[11.5px]',
    icon: 12,
    cloudW: 44,
    cloudH: 14,
    cloudTop: '-top-[9.5px]',
  },
  lg: {
    height: 'h-8',
    padX: 'px-3.5',
    ribbonPadX: 'px-5',
    crystalPadX: 'px-5',
    text: 'text-xs',
    icon: 14,
    cloudW: 52,
    cloudH: 16,
    cloudTop: '-top-[11px]',
  },
};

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
 * Supports 5 signature shapes: Cloud (`cloud`), Faceted Crystal (`crystal`),
 * Heraldic Ribbon (`ribbon`), Magic Ticket (`ticket`), and Classic Capsule (`pill`).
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

  // 1. CLOUD — Sculpted Fluffy Cumulus Cloud Silhouette (proportional at any text length!)
  if (shape === 'cloud') {
    return (
      <span
        data-testid={testId}
        data-shape="cloud"
        data-tone={tone}
        className={`relative inline-flex items-center justify-center mt-2 select-none font-mono font-extrabold tracking-tight ${s.height} ${s.padX} ${s.text} ${
          t.backdrop ? 'backdrop-blur-md' : ''
        } ${className}`}
        style={{
          backgroundColor: t.bg,
          color: t.text,
          border: `1.5px solid ${t.border}`,
          borderRadius: '9999px',
          boxShadow: t.shadow,
        }}
      >
        {/* Fluffy 3-puff cloud crown seamlessly fused onto the top edge */}
        <svg
          width={s.cloudW}
          height={s.cloudH}
          viewBox="0 0 56 18"
          fill="none"
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${s.cloudTop}`}
        >
          {/* Seamless fill bridge erasing the pill top border underneath the puffs */}
          <path
            d="M 4 17.5 C 4 11.2 9.4 7.4 15.2 8.4 C 17.8 2.6 24.4 0.8 30.2 3.2 C 34.4 4.8 36.8 7.8 37.8 9.2 C 42.6 7.8 48.2 10.6 49.4 15.4 L 51 17.5 Z"
            fill={t.bg}
          />
          {/* Crisp top cloud contour matching the pill border */}
          <path
            d="M 4.5 16.5 C 4.5 11.2 9.6 7.4 15.2 8.4 C 17.8 2.6 24.4 0.8 30.2 3.2 C 34.4 4.8 36.8 7.8 37.8 9.2 C 42.6 7.8 48.2 10.6 49.4 16.5"
            stroke={t.border}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle pearl specular curve inside the main cloud dome */}
          <path
            d="M 19.5 6.8 C 21.8 4.4 25.4 3.8 28.4 4.8"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={tone === 'glass' ? 0.35 : 0.85}
          />
        </svg>

        {innerContent}
      </span>
    );
  }

  // 2. CRYSTAL — Sharp Faceted 6-Edge Crystal Bevel Plaque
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

  // 3. RIBBON — Notched Swallowtail Magic Banner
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

  // 4. TICKET — Scalloped Magic Pass with Side Punch Notches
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

  // 5. PILL — Clean Classic Capsule with Live Pulse & Sparkle
  return (
    <span
      data-testid={testId}
      data-shape="pill"
      data-tone={tone}
      className={`relative inline-flex items-center justify-center rounded-full select-none font-mono font-extrabold tracking-tight ${s.height} ${s.padX} ${s.text} ${
        t.backdrop ? 'backdrop-blur-md' : ''
      } ${className}`}
      style={{
        backgroundColor: t.bg,
        color: t.text,
        border: `1.5px solid ${t.border}`,
        boxShadow: t.shadow,
      }}
    >
      {innerContent}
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
 * Pins a mini Cloud, Citrine Star, or Pill counter onto icons, buttons, or avatars.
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
        ) : (
          <span
            aria-label={`${label} notifikasi`}
            className="pointer-events-none absolute -top-2 -right-2 z-20 inline-flex items-center justify-center min-w-[20px] h-[18px] px-1.5 rounded-full font-mono text-[10px] font-extrabold leading-none ring-2 ring-white shadow-xs"
            style={{ backgroundColor: c.bg, color: c.text }}
          >
            {shape === 'cloud' && (
              <svg
                width="16"
                height="6"
                viewBox="0 0 20 8"
                fill="none"
                aria-hidden="true"
                className="absolute -top-[4px] left-1/2 -translate-x-1/2"
              >
                <path
                  d="M 2 7.5 C 2 4 4.5 2.5 7 3 C 8.5 0.6 12 0.5 13.8 2.8 C 16 2.2 18.2 4 18.2 7.5 Z"
                  fill={c.bg}
                />
              </svg>
            )}
            {pulse && (
              <span
                aria-hidden="true"
                className="orias-badge-sonar absolute inset-0 rounded-full"
                style={{ backgroundColor: c.bg }}
              />
            )}
            <span className="relative z-10">{label}</span>
          </span>
        ))}
    </span>
  );
}
