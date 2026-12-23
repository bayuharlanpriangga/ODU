import type { ReactNode } from 'react';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { ASTROLOGY_CARD_SHELL, AstrologySparkle } from './shared';

export interface OriasAstrologyWheelFrameProps {
  /** Frame heading (default `'Natal Wheel'`) */
  title?: string;
  /** Optional bouncy cloud badge next to title (e.g. `'Placidus · Tropical'`) */
  badgeLabel?: string;
  /** Optional top-right action slot (e.g. PNG export OriasButton or view toggles) */
  action?: ReactNode;
  /** Optional bottom caption / angular legend strip */
  footer?: ReactNode;
  /** Wheel content — typically OriasAstrologyChart or OriasAstrologySynastryChart */
  children: ReactNode;
  className?: string;
  testId?: string;
}

function ObservatoryTelescopeCharm() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Tripod legs */}
      <path
        d="M15 18 L11 27 M15 18 L19.5 27 M15 18 L15 26"
        stroke="#7C5AF0"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Brass-lavender telescope tube */}
      <g transform="rotate(-28 16 14)">
        <rect
          x="6"
          y="10.5"
          width="17"
          height="6.2"
          rx="3.1"
          fill="#EDE6FF"
          stroke="#5227CC"
          strokeWidth="1.5"
        />
        <rect
          x="20.5"
          y="9.4"
          width="4.8"
          height="8.4"
          rx="2.2"
          fill="#FFF3BF"
          stroke="#D99B00"
          strokeWidth="1.4"
        />
        <path
          d="M9 12.6 H18"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
      <circle cx="15" cy="18" r="2.2" fill="#FFD426" stroke="#B47B00" strokeWidth="1.1" />
      <AstrologySparkle cx={26} cy={6} r={3.2} />
    </svg>
  );
}

/**
 * OriasAstrologyWheelFrame — Playful Celestial Observatory Astrolabe Frame
 * Wraps OriasAstrologyChart or OriasAstrologySynastryChart inside a tactile 3D
 * observatory stage complete with corner degree-ruler arcs, planetarium reticle rings,
 * miniature telescope emblem, header action slot (e.g. PNG download), and footer strip.
 */
export function OriasAstrologyWheelFrame({
  title = 'Natal Wheel',
  badgeLabel,
  action,
  footer,
  children,
  className = '',
  testId = 'orias-astrology-wheel-frame',
}: OriasAstrologyWheelFrameProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[28px] p-[2px] ${className}`}
      style={{
        background: ASTROLOGY_CARD_SHELL.rim,
        boxShadow: ASTROLOGY_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[26px] overflow-hidden p-5 sm:p-6 flex flex-col gap-4 text-[#1A1429]"
        style={{ background: ASTROLOGY_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Observatory Astrolabe Corner Degree Arcs & Planetarium Reticle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]"
        >
          {/* 4 Corner Brass-Prism Astrolabe Rulers */}
          <svg
            viewBox="0 0 600 600"
            fill="none"
            className="absolute inset-0 h-full w-full opacity-65"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Subtle planetarium halo behind the wheel */}
            <circle
              cx="300"
              cy="318"
              r="238"
              stroke="#D8CBFA"
              strokeWidth="1.2"
              strokeDasharray="4 7"
            />
            <circle
              cx="300"
              cy="318"
              r="268"
              stroke="#BFE1FD"
              strokeWidth="1"
              strokeDasharray="2 9"
            />

            {/* Top-left corner observatory arc */}
            <path d="M 16 96 A 80 80 0 0 1 96 16" stroke="#CFC0F8" strokeWidth="1.5" />
            <path
              d="M 24 88 A 64 64 0 0 1 88 24"
              stroke="#F2D57E"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            <AstrologySparkle cx={44} cy={44} r={3.6} fill="#7DC5FA" stroke="#2D8CE0" />

            {/* Top-right corner observatory arc */}
            <path d="M 504 16 A 80 80 0 0 1 584 96" stroke="#8ED0FA" strokeWidth="1.5" />
            <path
              d="M 512 24 A 64 64 0 0 1 576 88"
              stroke="#CFC0F8"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />

            {/* Bottom-left corner observatory arc */}
            <path d="M 16 504 A 80 80 0 0 0 96 584" stroke="#8ED0FA" strokeWidth="1.5" />
            <path
              d="M 24 512 A 64 64 0 0 0 88 576"
              stroke="#F2D57E"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            <AstrologySparkle cx={42} cy={556} r={4.2} />

            {/* Bottom-right corner observatory arc */}
            <path d="M 504 584 A 80 80 0 0 0 584 504" stroke="#F2D57E" strokeWidth="1.5" />
            <path
              d="M 512 576 A 64 64 0 0 0 576 512"
              stroke="#CFC0F8"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            <AstrologySparkle cx={556} cy={556} r={3.6} fill="#C7B6F8" stroke="#6B3FE8" />
          </svg>
        </div>

        {/* Observatory Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap min-w-0">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border-[1.5px]"
              style={{
                background: ASTROLOGY_CARD_SHELL.medallionBg,
                borderColor: ASTROLOGY_CARD_SHELL.medallionBorder,
                boxShadow: ASTROLOGY_CARD_SHELL.medallionShadow,
              }}
            >
              <ObservatoryTelescopeCharm />
            </span>
            <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#1A1429]">
              {title}
            </h3>
            {badgeLabel && (
              <OriasBadge tone="prism" size="sm" sparkle>
                <span translate="no" className="notranslate">
                  {badgeLabel}
                </span>
              </OriasBadge>
            )}
          </div>

          {action && <div className="shrink-0 flex items-center gap-2">{action}</div>}
        </div>

        {/* Centered Wheel Stage */}
        <div className="relative z-10 flex items-center justify-center py-1">
          {children}
        </div>

        {/* Optional Observatory Footer Strip */}
        {footer && (
          <div className="relative z-10 rounded-[16px] border border-[#E7E0FA] bg-white/90 px-4 py-2.5 text-xs text-[#545A6E] shadow-[0_2.5px_0_rgba(218,208,246,0.55)]">
            {footer}
          </div>
        )}
      </div>
    </section>
  );
}
