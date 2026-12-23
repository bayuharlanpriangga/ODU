import type { ReactNode } from 'react';
import { OriasAvatar } from '../../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { ZIWEI_CARD_SHELL, ZiWeiSparkle } from './shared';

export interface OriasZiWeiProfileBannerProps {
  /** System heading (default `'Zi Wei Dou Shu'`) */
  title?: string;
  /** Playful cloud badge label (e.g. `'Earth 5th Bureau'`) */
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
  /** Optional compact note pill (e.g. `'Yin Male · 阴男'`) */
  polarityNote?: string;
  /** Optional right-side CTA slot (e.g. `'Tanya AI'` button) */
  action?: ReactNode;
  className?: string;
  testId?: string;
}

/**
 * OriasZiWeiProfileBanner — Playful Imperial Purple Star Observatory Identity Banner
 * Uniform with all Orias Metaphysics Profile Banners, adorned with Big Dipper (北斗七星),
 * 3D Purple Star Crown, carved `紫微` imperial seal, and 4 Si Hua pastel gems.
 */
export function OriasZiWeiProfileBanner({
  title = 'Zi Wei Dou Shu',
  badgeLabel = 'Earth 5th Bureau',
  name,
  avatarSrc,
  birthDate,
  birthTime,
  location,
  polarityNote,
  action,
  className = '',
  testId = 'orias-ziwei-profile-banner',
}: OriasZiWeiProfileBannerProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ZIWEI_CARD_SHELL.rim,
        boxShadow: ZIWEI_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] overflow-hidden px-5 py-5 sm:px-7 sm:py-5 text-[#1A1429]"
        style={{ background: ZIWEI_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Big Dipper 7-Star Constellation · 3D Imperial Crown · Carved 紫微 Seal · 4 Si Hua Gems */}
        <svg
          aria-hidden="true"
          viewBox="0 0 820 130"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-92"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Big Dipper (北斗七星) Constellation Path */}
          <path
            d="M 358 40 L 400 30 L 442 38 L 478 52 L 486 84 L 446 86 L 442 38"
            stroke="#C4B5FD"
            strokeWidth="1.9"
            strokeDasharray="4 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [358, 40],
            [400, 30],
            [442, 38],
            [478, 52],
            [486, 84],
            [446, 86],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx === 2 ? 4.8 : 3.6}
              fill="#FFD426"
              stroke="#B45309"
              strokeWidth="1.3"
            />
          ))}

          {/* 3D Carved Imperial Purple Star Stamp (紫微) */}
          <g transform="translate(520 20) rotate(-5)">
            <rect x="0" y="3" width="46" height="46" rx="12" fill="#C4B5FD" opacity="0.6" />
            <rect x="0" y="0" width="46" height="46" rx="12" fill="#F5F1FF" stroke="#6D3AE6" strokeWidth="2" />
            <rect x="4" y="4" width="38" height="38" rx="8" fill="none" stroke="#6D3AE6" strokeWidth="1" opacity="0.35" />
            <text
              x="23"
              y="29"
              textAnchor="middle"
              fill="#5227CC"
              fontSize="17"
              fontWeight="800"
              fontFamily="serif"
            >
              紫微
            </text>
          </g>

          {/* Plump 3D Emperor Star Crown */}
          <g transform="translate(596 18)">
            <path
              d="M 8 36 L 3 14 L 16 23 L 26 8 L 36 23 L 49 14 L 44 36 Z"
              fill="#EDE9FE"
              stroke="#6D3AE6"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <rect x="8" y="34" width="36" height="7" rx="3.5" fill="#FFD426" stroke="#B45309" strokeWidth="1.3" />
            <circle cx="26" cy="5" r="3.4" fill="#FFD426" stroke="#B45309" strokeWidth="1.1" />
          </g>

          {/* 4 Si Hua Floating Pastel Gems (禄 · 权 · 科 · 忌) */}
          <g transform="translate(588 72)">
            <circle cx="0" cy="0" r="7" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
            <circle cx="20" cy="0" r="7" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
            <circle cx="40" cy="0" r="7" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.4" />
            <circle cx="60" cy="0" r="7" fill="#FFF1F5" stroke="#E11D48" strokeWidth="1.4" />
          </g>

          <ZiWeiSparkle cx={506} cy={22} r={4.6} />
          <ZiWeiSparkle cx={576} cy={88} r={4.2} fill="#7DC5FA" stroke="#2563EB" />
          <ZiWeiSparkle cx={664} cy={28} r={4.4} fill="#C4B5FD" stroke="#5227CC" />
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
                {polarityNote && (
                  <span
                    translate="no"
                    className="notranslate hidden md:inline-flex items-center rounded-full border border-[#DFD5FA] bg-[#F6F2FF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]"
                  >
                    {polarityNote}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-extrabold text-[#1A1429]">
                  {name}
                </span>
                <span
                  translate="no"
                  className="notranslate inline-flex items-center gap-1 rounded-full border border-[#F3D88B] bg-[#FFFDF2] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#9A6700] shadow-[0_2px_0_rgba(235,205,112,0.55)]"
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
