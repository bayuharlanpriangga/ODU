import type { ReactNode } from 'react';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { HD_CARD_SHELL, HdSparkle } from './shared';

export interface OriasHumanDesignBodyGraphFrameProps {
  /** Frame heading (default `'BodyGraph'`) */
  title?: string;
  /** Optional cloud badge label (e.g. `'Manifesting Generator'`, `'Synastry'`) */
  badgeLabel?: string;
  /** Optional top-right action slot (e.g. PNG export OriasButton) */
  action?: ReactNode;
  /** Optional extra legend pills (default `false`, since OriasHumanDesignChart renders its own legend) */
  showLegend?: boolean;
  /** Optional custom footer slot below or replacing legend */
  footer?: ReactNode;
  /** BodyGraph content — typically OriasHumanDesignChart or OriasHumanDesignSynastryChart */
  children: ReactNode;
  className?: string;
  testId?: string;
}

function MiniBodyGraphEmblem() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {/* Center channels */}
      <line x1="16" y1="8" x2="16" y2="25" stroke="#5227CC" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="16" y1="16" x2="8" y2="21" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="16" y1="16" x2="24" y2="21" stroke="#5227CC" strokeWidth="1.8" strokeLinecap="round" />
      {/* Head triangle */}
      <path d="M16 3 L20.5 9.5 H11.5 Z" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.3" strokeLinejoin="round" />
      {/* G-Center diamond */}
      <path d="M16 11.5 L20.5 16 L16 20.5 L11.5 16 Z" fill="#EDE6FF" stroke="#5227CC" strokeWidth="1.3" strokeLinejoin="round" />
      {/* Spleen & Solar triangles */}
      <path d="M5.5 18 L10.5 21 L5.5 24 Z" fill="#FFE4EC" stroke="#E11D48" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M26.5 18 L21.5 21 L26.5 24 Z" fill="#E8F5FF" stroke="#2563EB" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Sacral square */}
      <rect x="13" y="23" width="6" height="5.5" rx="1.5" fill="#FFE4EC" stroke="#E11D48" strokeWidth="1.3" />
    </svg>
  );
}

/**
 * OriasHumanDesignBodyGraphFrame — Playful Sacred Geometry BodyGraph Stage
 * Wraps OriasHumanDesignChart or OriasHumanDesignSynastryChart with Rave Mandala
 * corner geometry brackets, mini 3D BodyGraph medallion, PNG action slot, and built-in
 * Design (Bawah Sadar) · Personality (Sadar) · Aktif Keduanya tactile legend pills.
 */
export function OriasHumanDesignBodyGraphFrame({
  title = 'BodyGraph',
  badgeLabel,
  action,
  showLegend = false,
  footer,
  children,
  className = '',
  testId = 'orias-hd-bodygraph-frame',
}: OriasHumanDesignBodyGraphFrameProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[28px] p-[2px] ${className}`}
      style={{
        background: HD_CARD_SHELL.rim,
        boxShadow: HD_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[26px] overflow-hidden p-5 sm:p-6 flex flex-col gap-4 text-[#1A1429]"
        style={{ background: HD_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Lively 4-Corner 3D Sacred Geometry Rave Mandala Playground */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]"
        >
          <svg
            viewBox="0 0 640 520"
            fill="none"
            className="absolute inset-0 h-full w-full opacity-80"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Double Sacred Geometry Mandala Hexagons + Halo Ring */}
            <polygon
              points="320,26 544,148 544,380 320,502 96,380 96,148"
              stroke="#D8CBFA"
              strokeWidth="1.4"
              strokeDasharray="6 7"
            />
            <circle
              cx="320"
              cy="264"
              r="224"
              stroke="#C5E2FD"
              strokeWidth="1.2"
              strokeDasharray="3 8"
            />

            {/* Top-Left Corner: Rose Design Bracket + 3D Crown Triangle & Arrow */}
            <path d="M 16 86 V 24 Q 16 16 24 16 H 86" stroke="#F4729B" strokeWidth="2.2" strokeLinecap="round" />
            <g transform="translate(26 30)">
              <path d="M11 0 L22 18 H0 Z" transform="translate(0 2.5)" fill="#F3DC86" opacity="0.65" />
              <path d="M11 0 L22 18 H0 Z" fill="#FFF7D4" stroke="#D99B00" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
            <path d="M 78 38 H 56 M 62 33 L 55 38 L 62 43" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <HdSparkle cx={48} cy={66} r={4.2} fill="#F43F5E" stroke="#BE123C" />

            {/* Top-Right Corner: Amethyst Personality Bracket + 3D G-Center Diamond & Arrow */}
            <path d="M 554 16 H 616 Q 624 16 624 24 V 86" stroke="#8B6BF2" strokeWidth="2.2" strokeLinecap="round" />
            <g transform="translate(590 26)">
              <path d="M12 0 L24 12 L12 24 L0 12 Z" transform="translate(0 2.5)" fill="#C6B4FA" opacity="0.65" />
              <path d="M12 0 L24 12 L12 24 L0 12 Z" fill="#F4EEFF" stroke="#5227CC" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
            <path d="M 560 38 H 582 M 576 33 L 583 38 L 576 43" stroke="#5227CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <HdSparkle cx={596} cy={70} r={4.4} />

            {/* Bottom-Left Corner: Sky Bracket + 3D Spleen Triangle & Mini Candy Conduit */}
            <path d="M 16 434 V 496 Q 16 504 24 504 H 86" stroke="#60B8FA" strokeWidth="2.2" strokeLinecap="round" />
            <g transform="translate(26 462)">
              <path d="M0 0 L22 12 L0 24 Z" transform="translate(0 2.5)" fill="#C2B0FA" opacity="0.65" />
              <path d="M0 0 L22 12 L0 24 Z" fill="#F3EEFF" stroke="#6D3AE6" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
            <rect x="56" y="478" width="26" height="7" rx="3.5" fill="#FFE4EC" stroke="#E11D48" strokeWidth="1.4" />
            <circle cx="58" cy="481.5" r="3.2" fill="#5227CC" />
            <HdSparkle cx={44} cy={444} r={4.4} />

            {/* Bottom-Right Corner: Rose-Gold Bracket + 3D Sacral Square & Mini I-Ching Trigram */}
            <path d="M 554 504 H 616 Q 624 504 624 496 V 434" stroke="#F4729B" strokeWidth="2.2" strokeLinecap="round" />
            <g transform="translate(590 466)">
              <rect x="0" y="2.5" width="22" height="22" rx="6" fill="#F6B2C8" opacity="0.65" />
              <rect x="0" y="0" width="22" height="22" rx="6" fill="#FFF0F5" stroke="#E11D48" strokeWidth="1.5" />
              <circle cx="11" cy="11" r="3" fill="#FB7185" />
            </g>
            <g transform="translate(556 472)">
              <rect x="0" y="0" width="24" height="3.5" rx="1.75" fill="#8B6BF2" />
              <rect x="0" y="7" width="10" height="3.5" rx="1.75" fill="#49A6F2" />
              <rect x="14" y="7" width="10" height="3.5" rx="1.75" fill="#49A6F2" />
              <rect x="0" y="14" width="24" height="3.5" rx="1.75" fill="#F43F5E" />
            </g>
            <HdSparkle cx={596} cy={446} r={4.2} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        {/* Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap min-w-0">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border-[1.5px]"
              style={{
                background: HD_CARD_SHELL.medallionBg,
                borderColor: HD_CARD_SHELL.medallionBorder,
                boxShadow: HD_CARD_SHELL.medallionShadow,
              }}
            >
              <MiniBodyGraphEmblem />
            </span>
            <h3
              translate="no"
              className="notranslate font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#1A1429]"
            >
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

        {/* Centered BodyGraph Stage */}
        <div className="relative z-10 flex items-center justify-center py-1">{children}</div>

        {/* Built-in Tactile Dual-Stream Legend Pills */}
        {showLegend && (
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#F6C4D4] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1A1429] shadow-[0_2.5px_0_rgba(244,184,205,0.65)]">
              <span
                aria-hidden="true"
                className="h-2.5 w-4 rounded-full"
                style={{ background: HD_CARD_SHELL.designFill }}
              />
              <span>Design (Bawah Sadar)</span>
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#D7C9FA] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1A1429] shadow-[0_2.5px_0_rgba(218,208,246,0.7)]">
              <span
                aria-hidden="true"
                className="h-2.5 w-4 rounded-full"
                style={{ background: HD_CARD_SHELL.personalityFill }}
              />
              <span>Personality (Sadar)</span>
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#E0CEFA] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1A1429] shadow-[0_2.5px_0_rgba(218,208,246,0.7)]">
              <span
                aria-hidden="true"
                className="h-2.5 w-5 rounded-full"
                style={{ background: HD_CARD_SHELL.dualStripe }}
              />
              <span>Aktif Keduanya</span>
            </span>
          </div>
        )}

        {footer && (
          <div className="relative z-10 rounded-[16px] border border-[#E7E0FA] bg-white/90 px-4 py-2.5 text-xs text-[#545A6E]">
            {footer}
          </div>
        )}
      </div>
    </section>
  );
}
