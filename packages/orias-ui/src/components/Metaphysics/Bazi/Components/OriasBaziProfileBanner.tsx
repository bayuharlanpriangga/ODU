import type { ReactNode } from 'react';
import { OriasAvatar } from '../../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { BAZI_CARD_SHELL, BaziSparkle, BaziTaijiCharm } from './shared';

export interface OriasBaziProfileBannerProps {
  /** System heading (default `'BaZi (Four Pillars)'`) */
  title?: string;
  /** Playful cloud badge label (e.g. `'Ren 壬 · Yang Water'`) */
  badgeLabel?: string;
  /** Subject full name */
  name: string;
  avatarSrc?: string;
  birthDate: string;
  birthTime: string;
  location: string;
  /** Optional Chinese Solar Term note (e.g. `'Qing Ming · 清明'`) */
  solarTerm?: string;
  /** Optional right-side CTA action slot (e.g. `'Tanya AI'`) */
  action?: ReactNode;
  className?: string;
  testId?: string;
}

/**
 * OriasBaziProfileBanner — Playful Imperial Scroll & Hanko Seal Identity Banner
 * Distinctly BaZi: carved crimson Hanko seal (八字), bamboo sprig, Yin-Yang Taiji pearl,
 * and traditional Chinese scroll corner fretwork.
 */
export function OriasBaziProfileBanner({
  title = 'BaZi (Four Pillars)',
  badgeLabel = 'Four Pillars',
  name,
  avatarSrc,
  birthDate,
  birthTime,
  location,
  solarTerm,
  action,
  className = '',
  testId = 'orias-bazi-profile-banner',
}: OriasBaziProfileBannerProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: BAZI_CARD_SHELL.rim,
        boxShadow: BAZI_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] overflow-hidden px-5 py-5 sm:px-7 sm:py-5 text-[#1A1429]"
        style={{ background: BAZI_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Bamboo Sprig · Carved Crimson Hanko Seal (八字) · Taiji Pearl · Lucky Coin */}
        <svg
          aria-hidden="true"
          viewBox="0 0 820 130"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Delicate Porcelain Scroll Curve */}
          <path
            d="M 330 98 Q 490 12 690 92"
            stroke="#DFD5FA"
            strokeWidth="1.8"
            strokeDasharray="5 6"
            strokeLinecap="round"
          />

          {/* Playful 3D Jade Bamboo Stalk & Sprouting Leaves */}
          <g transform="translate(382 14)">
            <path d="M 16 96 L 22 14" stroke="#059669" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
            <line x1="15" y1="68" x2="23" y2="68" stroke="#065F46" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            <line x1="17" y1="42" x2="25" y2="42" stroke="#065F46" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            <path d="M 22 46 C 36 36 46 38 48 44 C 40 52 28 52 22 46 Z" fill="#A7F3D0" stroke="#059669" strokeWidth="1.4" />
            <path d="M 19 66 C 6 56 -2 58 -4 64 C 4 72 14 72 19 66 Z" fill="#DDF9EE" stroke="#059669" strokeWidth="1.4" />
            <path d="M 24 24 C 36 16 44 18 46 23 C 38 30 28 30 24 24 Z" fill="#DDF9EE" stroke="#059669" strokeWidth="1.4" />
          </g>

          {/* 3D Carved Crimson Imperial Hanko Stamp (八字) */}
          <g transform="translate(466 20) rotate(-6)">
            <rect x="0" y="3" width="44" height="44" rx="10" fill="#F4A5BA" opacity="0.6" />
            <rect x="0" y="0" width="44" height="44" rx="10" fill="#FFF2F5" stroke="#E11D48" strokeWidth="2" />
            <rect x="4" y="4" width="36" height="36" rx="7" fill="none" stroke="#E11D48" strokeWidth="1" opacity="0.35" />
            <text
              x="22"
              y="28"
              textAnchor="middle"
              fill="#BE123C"
              fontSize="17"
              fontWeight="800"
              fontFamily="serif"
            >
              八字
            </text>
          </g>

          {/* Glossy 3D Yin-Yang Taiji Pearl */}
          <BaziTaijiCharm x={544} y={24} scale={1.15} />

          {/* Golden Antique Lucky Coin (Square Hole) */}
          <g transform="translate(612 52)">
            <circle cx="18" cy="20" r="16" fill="#E8CA67" opacity="0.55" />
            <circle cx="18" cy="18" r="16" fill="#FFF7D6" stroke="#D97706" strokeWidth="1.8" />
            <circle cx="18" cy="18" r="12" fill="none" stroke="#D97706" strokeWidth="1" opacity="0.4" />
            <rect x="13" y="13" width="10" height="10" rx="1.5" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
          </g>

          <BaziSparkle cx={444} cy={22} r={4.6} />
          <BaziSparkle cx={530} cy={78} r={4.2} fill="#7DC5FA" stroke="#2563EB" />
          <BaziSparkle cx={602} cy={26} r={4.4} fill="#F43F5E" stroke="#BE123C" />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <div className="relative shrink-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full border-[1.5px] border-dashed border-[#E8C25D]"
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
                {solarTerm && (
                  <span
                    translate="no"
                    className="notranslate hidden md:inline-flex items-center rounded-full border border-[#A7E6CE] bg-[#EFFDF7] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#047857]"
                  >
                    {solarTerm}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-extrabold text-[#1A1429]">
                  {name}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#F3D88B] bg-[#FFFDF2] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#9A6700] shadow-[0_2px_0_rgba(235,205,112,0.55)]">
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
