import type { ReactNode } from 'react';
import { OriasButton } from '../Buttons/OriasButton';

export type OriasEmptyIllustration = 'empty' | 'search' | 'offline' | 'error' | 'inbox';
export type OriasEmptyStateSize = 'sm' | 'md' | 'lg';

export interface OriasEmptyStateProps {
  /** Handcrafted Orias magical vector illustration or custom ReactNode (default `'empty'`) */
  illustration?: OriasEmptyIllustration | ReactNode;
  /** Main headline */
  title: string;
  /** Helpful concise guidance */
  description?: string;
  /** Primary action button label */
  actionLabel?: string;
  /** Primary action handler */
  onAction?: () => void;
  /** Optional secondary action label */
  secondaryActionLabel?: string;
  /** Secondary action handler */
  onSecondaryAction?: () => void;
  /** Custom action slot (overrides default buttons when provided) */
  actions?: ReactNode;
  /** Visual scale (default `'md'`) */
  size?: OriasEmptyStateSize;
  /** Render without outer crystal frame so it blends directly into any container (default false) */
  frameless?: boolean;
  className?: string;
  testId?: string;
}

function EmptyIllustrationSvg({
  kind,
  size,
}: {
  kind: OriasEmptyIllustration;
  size: number;
}) {
  return (
    <svg
      width={size}
      height={size * 0.84}
      viewBox="0 0 140 118"
      fill="none"
      aria-hidden="true"
      className="orias-empty-float overflow-visible drop-shadow-[0_12px_20px_rgba(82,39,204,0.16)]"
    >
      <defs>
        <radialGradient id={`orias-es-aura-${kind}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EFEAFE" stopOpacity="0.95" />
          <stop offset="58%" stopColor="#E6F4FF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`orias-es-prism-${kind}`} x1="20" y1="16" x2="120" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D44EA" />
          <stop offset="50%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      {/* Atmospheric Prism Halo */}
      <ellipse cx="70" cy="60" rx="58" ry="46" fill={`url(#orias-es-aura-${kind})`} />
      {/* Ground Shadow */}
      <ellipse cx="70" cy="107" rx="34" ry="5" fill="#5227CC" fillOpacity="0.12" />

      {/* Decorative Orbit Sparkles */}
      <path
        d="M24 30L25.6 34.4L30 36L25.6 37.6L24 42L22.4 37.6L18 36L22.4 34.4L24 30Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="1"
        strokeLinejoin="round"
        className="orias-bc-twinkle"
      />
      <path
        d="M116 24L117.3 27.7L121 29L117.3 30.3L116 34L114.7 30.3L111 29L114.7 27.7L116 24Z"
        fill="#49A6F2"
        stroke="#1A1429"
        strokeWidth="0.9"
        strokeLinejoin="round"
        className="orias-bc-twinkle"
        style={{ animationDelay: '0.8s' }}
      />
      <circle cx="112" cy="76" r="2.8" fill="#7C5AF0" fillOpacity="0.55" />
      <circle cx="28" cy="80" r="2.3" fill="#FFD426" fillOpacity="0.85" />

      {kind === 'empty' && (
        <g>
          {/* Floating Open Crystal Jar / Prism Box */}
          <path
            d="M42 54L70 40L98 54V82L70 96L42 82V54Z"
            fill="#FFFFFF"
            stroke="#1A1429"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M42 54L70 68L98 54" stroke="#1A1429" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M70 68V96" stroke="#1A1429" strokeWidth="1.9" />
          {/* Left & Right Pastel Crystal Faces */}
          <path d="M43 55.2L69 68.5V94.5L43 81.2Z" fill="#EFEAFE" />
          <path d="M97 55.2L71 68.5V94.5L97 81.2Z" fill="#E6F4FF" />
          {/* Open Lid Flaps */}
          <path
            d="M42 54L29 44L57 30L70 40Z"
            fill="#F5F1FF"
            stroke="#1A1429"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M98 54L111 44L83 30L70 40Z"
            fill="#FFF7D1"
            stroke="#1A1429"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Rising Star Emerging from Empty Box */}
          <path
            d="M70 18L73 26L81 29L73 32L70 40L67 32L59 29L67 26L70 18Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="70" cy="29" r="2.2" fill="#FFFFFF" />
        </g>
      )}

      {kind === 'search' && (
        <g>
          {/* Floating Crystal Magnifying Glass + Constellation */}
          <path
            d="M84 72L104 92"
            stroke="#5227CC"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M84 72L104 92"
            stroke="#1A1429"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle
            cx="64"
            cy="52"
            r="26"
            fill="#FFFFFF"
            stroke={`url(#orias-es-prism-${kind})`}
            strokeWidth="4.5"
          />
          <circle cx="64" cy="52" r="28" fill="none" stroke="#1A1429" strokeWidth="1.8" />
          <circle cx="64" cy="52" r="20" fill="#F4F8FF" />
          {/* Cute Question Mark + Star Inside Lens */}
          <path
            d="M58.5 46.5C58.5 42.8 61.1 40.5 64.5 40.5C67.8 40.5 70 42.5 70 45.4C70 48 68.1 49.4 66 50.8C64.6 51.7 64 52.8 64 54.5"
            stroke="#5227CC"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="64" cy="60.5" r="2.1" fill="#FFD426" stroke="#1A1429" strokeWidth="1.1" />
        </g>
      )}

      {kind === 'offline' && (
        <g>
          {/* Dreamy Floating Cloud + Star Spark */}
          <path
            d="M42 78H96C104.8 78 112 70.8 112 62C112 53.8 105.8 47.1 97.8 46.2C95.1 34.6 84.8 26 72.4 26C58.8 26 47.6 36.4 46.5 49.8C38.4 50.9 32 57.8 32 66.2C32 72.8 36.5 78 42 78Z"
            fill="#FFFFFF"
            stroke="#1A1429"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M44 74H94C100 74 105 69.5 106 64"
            stroke="#93D2FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Sleepy Cute Cloud Face */}
          <path d="M56 58Q59 61 62 58" stroke="#1A1429" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M78 58Q81 61 84 58" stroke="#1A1429" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M67 64Q70 62 73 64" stroke="#5227CC" strokeWidth="1.8" strokeLinecap="round" />
          {/* Little Lightning-Star Disconnected Emblem */}
          <path
            d="M72 78L65 90H72L68 100L79 87H72L76 78Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      )}

      {kind === 'error' && (
        <g>
          {/* Crystal Orb With Playful Crack & Patch */}
          <circle
            cx="70"
            cy="58"
            r="30"
            fill="#FFFFFF"
            stroke="#1A1429"
            strokeWidth="2.1"
          />
          <circle cx="70" cy="58" r="24" fill="#FFF3F6" />
          <path
            d="M70 32L65 48L74 56L66 72L72 84"
            stroke="#E53E6A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Playful Golden Star Band-Aid */}
          <rect
            x="57"
            y="50"
            width="26"
            height="12"
            rx="6"
            transform="rotate(-18 70 56)"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.6"
          />
          <circle cx="70" cy="56" r="2" fill="#FFFFFF" />
        </g>
      )}

      {kind === 'inbox' && (
        <g>
          {/* Winged Starlight Envelope */}
          <path
            d="M36 56C25 51 20 42 22 36C29 38 35 43 40 49"
            fill="#E6F4FF"
            stroke="#1A1429"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M104 56C115 51 120 42 118 36C111 38 105 43 100 49"
            fill="#EFEAFE"
            stroke="#1A1429"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect
            x="38"
            y="42"
            width="64"
            height="44"
            rx="10"
            fill="#FFFFFF"
            stroke="#1A1429"
            strokeWidth="2.1"
          />
          <path
            d="M40 45L70 67L100 45"
            stroke="#5227CC"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Wax Star Seal */}
          <circle cx="70" cy="66" r="7.5" fill="#FFD426" stroke="#1A1429" strokeWidth="1.5" />
          <path
            d="M70 61.5L71.2 64.8L74.5 66L71.2 67.2L70 70.5L68.8 67.2L65.5 66L68.8 64.8L70 61.5Z"
            fill="#5227CC"
          />
        </g>
      )}
    </svg>
  );
}

const SIZE_CONFIG: Record<
  OriasEmptyStateSize,
  { pad: string; art: number; title: string; desc: string }
> = {
  sm: {
    pad: 'px-5 py-7',
    art: 96,
    title: 'text-base',
    desc: 'text-xs max-w-xs',
  },
  md: {
    pad: 'px-6 py-10',
    art: 126,
    title: 'text-lg sm:text-xl',
    desc: 'text-xs sm:text-sm max-w-md',
  },
  lg: {
    pad: 'px-8 py-14',
    art: 148,
    title: 'text-xl sm:text-2xl',
    desc: 'text-sm max-w-lg',
  },
};

/**
 * OriasEmptyState — Magical & Playful Empty / Search-Miss / Offline / Error State
 * Pairs handcrafted levitating Orias vector art with crisp typography and tactile actions.
 */
export function OriasEmptyState({
  illustration = 'empty',
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  actions,
  size = 'md',
  frameless = false,
  className = '',
  testId = 'orias-empty-state',
}: OriasEmptyStateProps) {
  const cfg = SIZE_CONFIG[size];
  const isPreset =
    typeof illustration === 'string' &&
    (['empty', 'search', 'offline', 'error', 'inbox'] as const).includes(
      illustration as OriasEmptyIllustration
    );

  return (
    <div
      data-testid={testId}
      className={`w-full flex flex-col items-center justify-center text-center ${cfg.pad} ${
        frameless
          ? ''
          : 'rounded-[24px] border border-dashed border-[#C7D4EC] bg-gradient-to-b from-[#FAF9FF] via-[#FFFFFF] to-[#F5FAFF] shadow-[0_12px_32px_-24px_rgba(82,39,204,0.22)]'
      } ${className}`}
    >
      <div className="mb-3 flex items-center justify-center">
        {isPreset ? (
          <EmptyIllustrationSvg
            kind={illustration as OriasEmptyIllustration}
            size={cfg.art}
          />
        ) : (
          illustration
        )}
      </div>

      <h3 className={`font-display font-extrabold text-[#1A1429] tracking-tight ${cfg.title}`}>
        {title}
      </h3>

      {description && (
        <p className={`mt-1.5 text-[#545A6E] leading-relaxed ${cfg.desc}`}>
          {description}
        </p>
      )}

      {(actions || actionLabel || secondaryActionLabel) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {actions ?? (
            <>
              {actionLabel && (
                <OriasButton variant="primary" size="sm" onClick={onAction}>
                  <span>{actionLabel}</span>
                </OriasButton>
              )}
              {secondaryActionLabel && (
                <OriasButton variant="outline" size="sm" onClick={onSecondaryAction}>
                  <span>{secondaryActionLabel}</span>
                </OriasButton>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
