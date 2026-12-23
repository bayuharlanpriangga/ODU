import type { ReactNode } from 'react';
import { OriasAvatar } from '../../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { HD_CARD_SHELL, HdSparkle } from './shared';

export interface OriasHumanDesignProfileBannerProps {
  /** System heading (default `'Human Design'`) */
  title?: string;
  /** Playful cloud badge label (e.g. `'Manifesting Generator'`, `'BodyGraph'`) */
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
  /** Optional compact profile/authority note (e.g. `'2/5 · Sacral'`) */
  blueprintNote?: string;
  /** Optional right-side CTA slot (e.g. `'Tanya AI'` button) */
  action?: ReactNode;
  className?: string;
  testId?: string;
}

/**
 * OriasHumanDesignProfileBanner — Playful Aura & 9-Center Dual-Stream Identity Banner
 * Distinctly Human Design (zero clouds): adorned with miniature 9-center geometry nodes
 * connected by rose (Design) and amethyst (Personality) energy conduits.
 */
export function OriasHumanDesignProfileBanner({
  title = 'Human Design',
  badgeLabel = 'BodyGraph',
  name,
  avatarSrc,
  birthDate,
  birthTime,
  location,
  blueprintNote,
  action,
  className = '',
  testId = 'orias-hd-profile-banner',
}: OriasHumanDesignProfileBannerProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: HD_CARD_SHELL.rim,
        boxShadow: HD_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] overflow-hidden px-5 py-5 sm:px-7 sm:py-5 text-[#1A1429]"
        style={{ background: HD_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Lively 9-Center 3D Energy Playground & Braided Dual Streams */}
        <svg
          aria-hidden="true"
          viewBox="0 0 820 130"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Soft Pastel Aura Bokeh Orbs */}
          <circle cx="430" cy="40" r="34" fill="#F3EEFF" opacity="0.7" />
          <circle cx="556" cy="76" r="38" fill="#FFF0F6" opacity="0.65" />
          <circle cx="640" cy="36" r="30" fill="#EBF6FF" opacity="0.7" />

          {/* Braided Rose (Design) + Amethyst (Personality) + Sky Energy Ribbons */}
          <path
            d="M 290 106 C 378 14 476 122 574 26 C 626 -8 672 58 724 22"
            stroke="#F43F5E"
            strokeWidth="2.8"
            strokeDasharray="7 6"
            strokeLinecap="round"
            opacity="0.52"
          />
          <path
            d="M 304 114 C 392 22 490 128 588 34 C 638 0 684 68 738 30"
            stroke="#7C5AF0"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.48"
          />
          <path
            d="M 340 24 Q 484 78 656 18"
            stroke="#60B8FA"
            strokeWidth="1.8"
            strokeDasharray="3 6"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* 3D Plump Geometric Energy Center Charms */}
          {/* Crown Golden Triangle */}
          <g transform="translate(362 18)">
            <path d="M12 0 L24 20 H0 Z" transform="translate(0 2.5)" fill="#E6C55C" opacity="0.65" />
            <path d="M12 0 L24 20 H0 Z" fill="#FFF6CC" stroke="#D99B00" strokeWidth="1.7" strokeLinejoin="round" />
            <circle cx="12" cy="13" r="2.2" fill="#FFD426" />
          </g>
          {/* Ajna Mint Inverted Triangle */}
          <g transform="translate(422 68)">
            <path d="M0 0 H24 L12 20 Z" transform="translate(0 2.5)" fill="#8FE0BE" opacity="0.65" />
            <path d="M0 0 H24 L12 20 Z" fill="#E4FDF3" stroke="#059669" strokeWidth="1.7" strokeLinejoin="round" />
            <circle cx="12" cy="7" r="2" fill="#34D399" />
          </g>
          {/* G-Center Citrine Diamond */}
          <g transform="translate(486 24)">
            <path d="M15 0 L30 15 L15 30 L0 15 Z" transform="translate(0 3)" fill="#E9CA68" opacity="0.6" />
            <path d="M15 0 L30 15 L15 30 L0 15 Z" fill="#FFF9DC" stroke="#D99B00" strokeWidth="1.7" strokeLinejoin="round" />
            <circle cx="15" cy="15" r="3.4" fill="#FFD426" stroke="#B45309" strokeWidth="1.1" />
          </g>
          {/* Sacral Rose Rounded Square */}
          <g transform="translate(556 58)">
            <rect x="0" y="3" width="24" height="24" rx="6.5" fill="#F4A7C0" opacity="0.65" />
            <rect x="0" y="0" width="24" height="24" rx="6.5" fill="#FFF0F5" stroke="#E11D48" strokeWidth="1.7" />
            <path d="M6 6 H14" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="12" cy="13" r="3.2" fill="#FB7185" />
          </g>
          {/* Throat Sky Rounded Square */}
          <g transform="translate(612 16)">
            <rect x="0" y="3" width="22" height="22" rx="6" fill="#9BCFFC" opacity="0.65" />
            <rect x="0" y="0" width="22" height="22" rx="6" fill="#ECF7FF" stroke="#0284C7" strokeWidth="1.7" />
            <path d="M5.5 5.5 H12.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Spleen Amethyst Side Triangle */}
          <g transform="translate(658 64)">
            <path d="M0 0 L22 12 L0 24 Z" transform="translate(0 2.5)" fill="#C0AEF8" opacity="0.65" />
            <path d="M0 0 L22 12 L0 24 Z" fill="#F4EEFF" stroke="#6D3AE6" strokeWidth="1.7" strokeLinejoin="round" />
          </g>

          {/* Playful Floating Gate Bead Pills & Star Confetti */}
          <circle cx="404" cy="48" r="5" fill="#FFE4EC" stroke="#E11D48" strokeWidth="1.4" />
          <circle cx="536" cy="34" r="5.5" fill="#EDE6FF" stroke="#5227CC" strokeWidth="1.4" />
          <circle cx="596" cy="96" r="4.5" fill="#E8F5FF" stroke="#2563EB" strokeWidth="1.4" />
          <HdSparkle cx={466} cy={20} r={5} />
          <HdSparkle cx={526} cy={88} r={4.4} fill="#F43F5E" stroke="#BE123C" />
          <HdSparkle cx={602} cy={48} r={4.6} fill="#7DC5FA" stroke="#2563EB" />
          <HdSparkle cx={686} cy={28} r={4.4} fill="#C4B5FD" stroke="#5227CC" />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            {/* Aura-Ringed Avatar Medallion with Dual Rose/Amethyst Pips */}
            <div className="relative shrink-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full border-[1.5px] border-dashed border-[#C7B6F8]"
              />
              <OriasAvatar name={name} src={avatarSrc} size="md" ring />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -left-1 h-3 w-3 rounded-full bg-[#E11D48] border-2 border-white shadow-sm"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-[#5227CC] border-2 border-white shadow-sm"
              />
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
                {blueprintNote && (
                  <span
                    translate="no"
                    className="notranslate hidden md:inline-flex items-center rounded-full border border-[#E5DCFA] bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#6E678A]"
                  >
                    {blueprintNote}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-extrabold text-[#1A1429]">
                  {name}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C7D8] bg-[#FFF4F7] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#BE123C] shadow-[0_2px_0_rgba(244,184,205,0.6)]">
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
