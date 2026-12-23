import type { ReactNode } from 'react';
import { OriasAvatar } from '../../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { TZOLKIN_CARD_SHELL, TzolkinSparkle } from './shared';

export interface OriasTzolkinProfileBannerProps {
  /** System heading (default `'Tzolkin (Mayan Calendar)'`) */
  title?: string;
  /** Playful cloud badge label (e.g. `'Kin 5 · Overtone'`) */
  badgeLabel?: string;
  /** Subject full name */
  name: string;
  avatarSrc?: string;
  birthDate: string;
  birthTime: string;
  location: string;
  /** Optional extra note (e.g. `'Red Castle · Timur'`) */
  calendarNote?: string;
  /** Optional right-side CTA slot (e.g. `'Tanya AI'` button) */
  action?: ReactNode;
  className?: string;
  testId?: string;
}

/**
 * OriasTzolkinProfileBanner — Playful Mayan Calendar Identity Banner
 * Decorated with 3D carved Mayan Dot-and-Bar numerals, stepped Maya fretwork,
 * and 4-direction chromatic compass gems (Red · White · Blue · Yellow).
 */
export function OriasTzolkinProfileBanner({
  title = 'Tzolkin (Mayan Calendar)',
  badgeLabel = 'Galactic Signature',
  name,
  avatarSrc,
  birthDate,
  birthTime,
  location,
  calendarNote,
  action,
  className = '',
  testId = 'orias-tzolkin-profile-banner',
}: OriasTzolkinProfileBannerProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: TZOLKIN_CARD_SHELL.rim,
        boxShadow: TZOLKIN_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] overflow-hidden px-5 py-5 sm:px-7 sm:py-5 text-[#1A1429]"
        style={{ background: TZOLKIN_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Carved Mayan Fretwork · 3D Dot-and-Bar Numerals · 4-Color Sun Gems */}
        <svg
          aria-hidden="true"
          viewBox="0 0 820 130"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Subtle Carved Stepped Mayan Fretwork Ribbon */}
          <path
            d="M 350 94 H 388 V 68 H 424 V 94 H 466 V 52 H 510 V 94 H 554 V 70 H 592 V 94 H 648"
            stroke="#DFD5FA"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 3D Mayan Dot-and-Bar Numeral Tile #1 (Tone 8: 3 dots over 1 bar) */}
          <g transform="translate(428 18)">
            <rect x="0" y="3" width="54" height="32" rx="10" fill="#E8CA67" opacity="0.55" />
            <rect x="0" y="0" width="54" height="32" rx="10" fill="#FFF9E0" stroke="#D99B00" strokeWidth="1.6" />
            <circle cx="16" cy="10" r="3.2" fill="#D97706" />
            <circle cx="27" cy="10" r="3.2" fill="#D97706" />
            <circle cx="38" cy="10" r="3.2" fill="#D97706" />
            <rect x="11" y="19" width="32" height="5.5" rx="2.75" fill="#B45309" />
          </g>

          {/* 3D 4-Direction Mayan Compass Crest (Red · White · Blue · Yellow Gems) */}
          <g transform="translate(524 20)">
            <circle cx="24" cy="24" r="22" fill="#FFFFFF" stroke="#D4C5FA" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="42" cy="24" r="5.5" fill="#FFE4E2" stroke="#D93829" strokeWidth="1.5" />
            <circle cx="24" cy="6" r="5.5" fill="#F4F6FA" stroke="#64748B" strokeWidth="1.5" />
            <circle cx="6" cy="24" r="5.5" fill="#E6F4FF" stroke="#2563EB" strokeWidth="1.5" />
            <circle cx="24" cy="42" r="5.5" fill="#FFF7CC" stroke="#D97706" strokeWidth="1.5" />
            <circle cx="24" cy="24" r="6" fill="#DDF9EE" stroke="#059669" strokeWidth="1.5" />
          </g>

          {/* Mini 3D Stepped Temple Silhouette on Far Right */}
          <g transform="translate(612 36)">
            <rect x="0" y="32" width="54" height="12" rx="4" fill="#F2ECFF" stroke="#7C5AF0" strokeWidth="1.4" />
            <rect x="8" y="20" width="38" height="12" rx="4" fill="#FFF7D6" stroke="#D99B00" strokeWidth="1.4" />
            <rect x="16" y="8" width="22" height="12" rx="4" fill="#FFEAE8" stroke="#D93829" strokeWidth="1.4" />
          </g>

          <TzolkinSparkle cx={406} cy={30} r={4.6} />
          <TzolkinSparkle cx={506} cy={76} r={4.2} fill="#7DC5FA" stroke="#2563EB" />
          <TzolkinSparkle cx={596} cy={26} r={4.2} fill="#34D399" stroke="#059669" />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <div className="relative shrink-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full border-[1.5px] border-dashed border-[#F0CA65]"
              />
              <OriasAvatar name={name} src={avatarSrc} size="md" ring />
            </div>

            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#1A1429] leading-none">
                  {title}
                </h2>
                <OriasBadge tone="prism" size="sm" sparkle>
                  <span translate="no" className="notranslate">
                    {badgeLabel}
                  </span>
                </OriasBadge>
                {calendarNote && (
                  <span className="hidden md:inline-flex items-center rounded-full border border-[#EFE0B0] bg-[#FFFDF2] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#9A6700]">
                    {calendarNote}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-extrabold text-[#1A1429]">
                  {name}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#F3DC86] bg-[#FFFDF2] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#9A6700] shadow-[0_2px_0_rgba(235,205,112,0.55)]">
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
