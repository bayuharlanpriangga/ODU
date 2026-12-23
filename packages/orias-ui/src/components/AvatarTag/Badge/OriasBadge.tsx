import { OriasBoltBadge } from './Bolt';
import { OriasCloudBadge } from './Cloud';
import { OriasCrownBadge } from './Crown';
import { OriasRadarBadge } from './Radar';
import { OriasSealBadge } from './Seal';
import { OriasShieldBadge } from './Shield';
import { OriasSproutBadge } from './Sprout';
import type { OriasBadgeProps, OriasCounterBadgeProps } from './shared';

export type {
  OriasBadgeBaseProps,
  OriasBadgeProps,
  OriasBadgeShape,
  OriasBadgeSize,
  OriasBadgeTone,
  OriasCounterBadgeProps,
} from './shared';

export { OriasCloudBadge } from './Cloud';
export { OriasSproutBadge } from './Sprout';
export { OriasShieldBadge } from './Shield';
export { OriasBoltBadge } from './Bolt';
export { OriasCrownBadge } from './Crown';
export { OriasSealBadge } from './Seal';
export { OriasRadarBadge } from './Radar';

/**
 * OriasBadge — 7 Playful Sculpted Enchanted Badges
 * Dispatches to modular activity-matched silhouettes:
 * - `'cloud'` (default): Fluffy floating cumulus cloud (`OriasCloudBadge`)
 * - `'sprout'`: Twin animated swaying growth leaves (`OriasSproutBadge`)
 * - `'shield'`: Chibi royal crest shield (`OriasShieldBadge`)
 * - `'bolt'`: Electric thunderbolt wing with crackle sparks (`OriasBoltBadge`)
 * - `'crown'`: Royal 3-peak mini crown with twinkling pearls (`OriasCrownBadge`)
 * - `'seal'`: Scalloped enchanted wax/bloom seal (`OriasSealBadge`)
 * - `'radar'`: Broadcasting telemetry antenna pod (`OriasRadarBadge`)
 */
export function OriasBadge({ shape = 'cloud', ...props }: OriasBadgeProps) {
  switch (shape) {
    case 'sprout':
      return <OriasSproutBadge {...props} />;
    case 'shield':
      return <OriasShieldBadge {...props} />;
    case 'bolt':
      return <OriasBoltBadge {...props} />;
    case 'crown':
      return <OriasCrownBadge {...props} />;
    case 'seal':
      return <OriasSealBadge {...props} />;
    case 'radar':
      return <OriasRadarBadge {...props} />;
    case 'cloud':
    default:
      return <OriasCloudBadge {...props} />;
  }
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
