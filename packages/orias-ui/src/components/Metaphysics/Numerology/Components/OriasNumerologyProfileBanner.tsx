import type { ReactNode } from 'react';
import { OriasAvatar } from '../../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { NUMEROLOGY_CARD_SHELL, NumerologySparkle } from './shared';

export interface OriasNumerologyProfileBannerProps {
  /** System heading (default `'Numerology'`) */
  title?: string;
  /** Playful cloud badge label (e.g. `'Life Path 20/2'`) */
  badgeLabel?: string;
  /** Subject full name */
  name: string;
  /** Optional avatar image URL */
  avatarSrc?: string;
  /** Birth date string (e.g. `'2005-04-18'`) */
  birthDate: string;
  /** Birth time string (e.g. `'10:21'`) */
  birthTime: string;
  /** Birth location string (e.g. `'Cirebon, Indonesia'`) */
  location: string;
  /** Optional compact note pill (e.g. `'Pythagorean · Year 5'`) */
  systemNote?: string;
  /** Optional right-side CTA slot (e.g. `'Tanya AI'` button) */
  action?: ReactNode;
  className?: string;
  testId?: string;
}

/**
 * OriasNumerologyProfileBanner — Playful Pythagorean Sacred Geometry Identity Banner
 * Mirrors the Orias Metaphysics Profile Banner structure with bespoke 3D Numerology charms:
 * Golden Ratio curve, 3D Pythagorean Triangle, carved Φ crystal seal, Tetraktys pearls, and number beads.
 */
export function OriasNumerologyProfileBanner({
  title = 'Numerology',
  badgeLabel = 'Life Path 20/2',
  name,
  avatarSrc,
  birthDate,
  birthTime,
  location,
  systemNote,
  action,
  className = '',
  testId = 'orias-numerology-profile-banner',
}: OriasNumerologyProfileBannerProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: NUMEROLOGY_CARD_SHELL.rim,
        boxShadow: NUMEROLOGY_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] overflow-hidden px-5 py-5 sm:px-7 sm:py-5 text-[#1A1429]"
        style={{ background: NUMEROLOGY_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Golden Ratio Curve · 3D Pythagorean Triangle · Φ Crystal Seal · Tetraktys Pearls · Number Beads */}
        <svg
          aria-hidden="true"
          viewBox="0 0 820 130"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Flowing Golden Ratio Dashed Trajectory */}
          <path
            d="M 332 96 Q 486 10 688 88"
            stroke="#DFD5FA"
            strokeWidth="1.9"
            strokeDasharray="5 6"
            strokeLinecap="round"
          />

          {/* 3D Plump Pythagorean Triangle Charm (3-4-5 Golden Geometry) */}
          <g transform="translate(384 22)">
            <path
              d="M 22 4 L 44 42 H 0 Z"
              transform="translate(0 3)"
              fill="#DFD0FA"
              opacity="0.65"
            />
            <path
              d="M 22 4 L 44 42 H 0 Z"
              fill="#F7F3FF"
              stroke="#6D3AE6"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="22" cy="27" r="4.2" fill="#FFD426" stroke="#B45309" strokeWidth="1.3" />
          </g>

          {/* 3D Carved Golden Φ (Phi) Crystal Medallion */}
          <g transform="translate(464 20) rotate(-6)">
            <rect x="0" y="3" width="44" height="44" rx="12" fill="#E8CA67" opacity="0.58" />
            <rect x="0" y="0" width="44" height="44" rx="12" fill="#FFF9E0" stroke="#D97706" strokeWidth="1.9" />
            <rect x="4" y="4" width="36" height="36" rx="8" fill="none" stroke="#D97706" strokeWidth="1" opacity="0.35" />
            <text
              x="22"
              y="29"
              textAnchor="middle"
              fill="#B45309"
              fontSize="20"
              fontWeight="800"
              fontFamily="serif"
            >
              Φ
            </text>
          </g>

          {/* 3D Playful Tetraktys Sacred Pearl Pyramid (1-2-3-4) */}
          <g transform="translate(556 26)">
            {/* Row 1 */}
            <circle cx="0" cy="0" r="4" fill="#FFF7CC" stroke="#D97706" strokeWidth="1.3" />
            {/* Row 2 */}
            <circle cx="-8" cy="11" r="4" fill="#E6F4FF" stroke="#2563EB" strokeWidth="1.3" />
            <circle cx="8" cy="11" r="4" fill="#E6F4FF" stroke="#2563EB" strokeWidth="1.3" />
            {/* Row 3 */}
            <circle cx="-16" cy="22" r="4" fill="#F3EEFF" stroke="#6D3AE6" strokeWidth="1.3" />
            <circle cx="0" cy="22" r="4" fill="#F3EEFF" stroke="#6D3AE6" strokeWidth="1.3" />
            <circle cx="16" cy="22" r="4" fill="#F3EEFF" stroke="#6D3AE6" strokeWidth="1.3" />
            {/* Row 4 */}
            <circle cx="-24" cy="33" r="4" fill="#FFF0F5" stroke="#E11D48" strokeWidth="1.3" />
            <circle cx="-8" cy="33" r="4" fill="#FFF0F5" stroke="#E11D48" strokeWidth="1.3" />
            <circle cx="8" cy="33" r="4" fill="#FFF0F5" stroke="#E11D48" strokeWidth="1.3" />
            <circle cx="24" cy="33" r="4" fill="#FFF0F5" stroke="#E11D48" strokeWidth="1.3" />
          </g>

          {/* 3D Mini Crystal Number Tile (1 · 9) */}
          <g transform="translate(612 44)">
            <rect x="0" y="3" width="52" height="30" rx="10" fill="#B5D8FC" opacity="0.6" />
            <rect x="0" y="0" width="52" height="30" rx="10" fill="#EFF7FF" stroke="#0284C7" strokeWidth="1.7" />
            <text
              x="26"
              y="20"
              textAnchor="middle"
              fill="#0369A1"
              fontSize="12"
              fontWeight="800"
              fontFamily="monospace"
            >
              1 · 9
            </text>
          </g>

          <NumerologySparkle cx={444} cy={22} r={4.6} />
          <NumerologySparkle cx={524} cy={80} r={4.2} fill="#7DC5FA" stroke="#2563EB" />
          <NumerologySparkle cx={604} cy={24} r={4.4} fill="#C4B5FD" stroke="#5227CC" />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <div className="relative shrink-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full border-[1.5px] border-dashed border-[#C7B6F8]"
              />
              <OriasAvatar name={name} src={avatarSrc} size="md" ring />
            </div>

            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2
                  translate="no"
                  className="notranslate font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#1A1429] leading-none"
                >
                  {title}
                </h2>
                <OriasBadge tone="prism" size="sm" sparkle>
                  <span translate="no" className="notranslate">
                    {badgeLabel}
                  </span>
                </OriasBadge>
                {systemNote && (
                  <span
                    translate="no"
                    className="notranslate hidden md:inline-flex items-center rounded-full border border-[#B9DCFC] bg-[#F0F8FF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0369A1]"
                  >
                    {systemNote}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-extrabold text-[#1A1429]">
                  {name}
                </span>
                <span
                  translate="no"
                  className="notranslate inline-flex items-center gap-1 rounded-full border border-[#B9DCFC] bg-[#F0F8FF] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#0369A1] shadow-[0_2px_0_rgba(147,197,253,0.6)]"
                >
                  <span>{birthDate}</span>
                  <span className="opacity-40">·</span>
                  <span>{birthTime}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#DFD5FA] bg-[#F7F3FF] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#5227CC] shadow-[0_2px_0_rgba(218,208,246,0.65)]">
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
