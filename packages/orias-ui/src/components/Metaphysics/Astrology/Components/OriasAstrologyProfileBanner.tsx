import type { ReactNode } from 'react';
import { OriasAvatar } from '../../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import {
  ASTROLOGY_CARD_SHELL,
  AstrologyCloud,
  AstrologyMoonCharm,
  AstrologySaturnCharm,
  AstrologySparkle,
} from './shared';

export interface OriasAstrologyProfileBannerProps {
  /** System title (default `'Astrology'`) */
  title?: string;
  /** Chart mode cloud badge label (default `'Natal Chart'`) */
  badgeLabel?: string;
  /** Subject full name (e.g. `'Bayu Harlan Priangga'`) */
  name: string;
  /** Optional avatar image URL */
  avatarSrc?: string;
  /** Birth date string (e.g. `'2005-04-18'`) */
  birthDate: string;
  /** Birth time string (e.g. `'10:21'`) */
  birthTime: string;
  /** Birth location string (e.g. `'Cirebon, Indonesia'`) */
  location: string;
  /** Optional extra ephemeris note (e.g. `'Placidus · Tropical'`) */
  chartSystem?: string;
  /** Optional right-side CTA action slot (e.g. `'Tanya AI'` button) */
  action?: ReactNode;
  className?: string;
  testId?: string;
}

/**
 * OriasAstrologyProfileBanner — Playful Celestial Identity Banner
 * Storybook sky header adorned with fluffy 3D clouds, glossy crescent moon & Saturn charm,
 * starry ringed avatar, bouncy cloud mode badge, and tactile birth-ephemeris pills.
 */
export function OriasAstrologyProfileBanner({
  title = 'Astrology',
  badgeLabel = 'Natal Chart',
  name,
  avatarSrc,
  birthDate,
  birthTime,
  location,
  chartSystem,
  action,
  className = '',
  testId = 'orias-astrology-profile-banner',
}: OriasAstrologyProfileBannerProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ASTROLOGY_CARD_SHELL.rim,
        boxShadow: ASTROLOGY_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] overflow-hidden px-5 py-5 sm:px-7 sm:py-5 text-[#1A1429]"
        style={{ background: ASTROLOGY_CARD_SHELL.surface }}
      >
        {/* Playful Storybook Celestial Sky Backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 820 120"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M 180 102 Q 450 8 760 88"
            stroke="#CFC0F8"
            strokeWidth="1.4"
            strokeDasharray="4.5 6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <AstrologyCloud x={392} y={14} scale={0.78} />
          <AstrologyCloud x={614} y={62} scale={0.68} shade="#DDF0FF" stroke="#B6DAFB" />
          <AstrologyMoonCharm x={474} y={14} scale={0.86} />
          <AstrologySaturnCharm x={552} y={16} scale={0.84} />
          <AstrologySparkle cx={366} cy={30} r={4.4} />
          <AstrologySparkle cx={608} cy={28} r={3.6} fill="#7DC5FA" stroke="#2D8CE0" />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            {/* Starry Ringed Avatar Medallion */}
            <div className="relative shrink-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-[#C7B6F8]"
              />
              <OriasAvatar name={name} src={avatarSrc} size="md" ring />
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -right-1.5"
              >
                <AstrologySparkle cx={8} cy={8} r={6.2} />
              </svg>
            </div>

            <div className="min-w-0 space-y-2">
              {/* System Heading + Bouncy Cloud Mode Badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#1A1429] leading-none">
                  {title}
                </h2>
                <OriasBadge tone="prism" size="sm" sparkle>
                  {badgeLabel}
                </OriasBadge>
                {chartSystem && (
                  <span className="hidden md:inline-flex items-center rounded-full border border-[#E5DCFA] bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#6E678A]">
                    {chartSystem}
                  </span>
                )}
              </div>

              {/* Subject Name + Tactile Ephemeris Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-extrabold text-[#1A1429]">
                  {name}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E4DCFA] bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#4A24B8] shadow-[0_2px_0_rgba(220,211,246,0.65)]">
                  <span>{birthDate}</span>
                  <span className="opacity-40">·</span>
                  <span>{birthTime}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#D4E8FC] bg-[#F5FAFF] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#0A549E] shadow-[0_2px_0_rgba(186,222,252,0.6)]">
                  {location}
                </span>
              </div>
            </div>
          </div>

          {action && <div className="relative z-10 shrink-0 self-start sm:self-center">{action}</div>}
        </div>
      </div>
    </section>
  );
}
