import { useEffect, useId, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { OriasBadge } from '../AvatarTag/OriasBadge';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import {
  type OriasInterpretationItem,
  type OriasInterpretationTone,
} from '../../lib/utils/Modals/interpretation';

export type OriasMetaphysicsSystem =
  | 'astrology'
  | 'human-design'
  | 'tarot'
  | 'tzolkin'
  | 'bazi'
  | 'numerology'
  | 'ziwei';

export interface OriasSystemInterpretationModalProps {
  open: boolean;
  onClose: () => void;
  item: OriasInterpretationItem | null;
  /** Optional current position (kept for backward API compatibility) */
  currentIndex?: number;
  /** Optional total count (kept for backward API compatibility) */
  totalCount?: number;
  /** Optional previous callback (kept for backward API compatibility) */
  onPrev?: () => void;
  /** Optional next callback (kept for backward API compatibility) */
  onNext?: () => void;
  /** Optional tone prop (kept for backward API compatibility) */
  tone?: OriasInterpretationTone;
  /** Close on backdrop click (default `true`) */
  closeOnBackdrop?: boolean;
  testId?: string;
}

/**
 * Unified clean & playful Orias Signature Prism tokens shared across all 6 Metaphysics modals.
 * Pearl-white & soft lavender-sky surface with tactile 3D Orias cushion lips and gentle citrine sparks.
 */
export const ORIAS_METAPHYSICS_MODAL_SURFACE = {
  bg: 'linear-gradient(172deg, #FFFFFF 0%, #FAF8FF 52%, #F1F7FF 100%)',
  borderGrad: 'linear-gradient(135deg, #C7B6F8 0%, #8FD0FA 50%, #F5DE85 100%)',
  border: '#D9CEF7',
  hairline: '#E8E2FA',
  accent: '#5227CC',
  accentSoft: '#7C5AF0',
  secondary: '#49A6F2',
  citrine: '#FFD426',
  citrineStroke: '#D99B00',
  ink: '#1A1429',
  muted: '#5C6278',
  chipBg: '#F6F3FF',
  chipBorder: '#E3DAFA',
  chipText: '#4A24B8',
  cardBg: 'rgba(255, 255, 255, 0.96)',
  cardBorder: '#E5DEF7',
  shadow:
    '0 8px 0 rgba(202, 190, 240, 0.62), 0 28px 64px -18px rgba(38, 24, 78, 0.34), 0 10px 26px -10px rgba(82, 39, 204, 0.18)',
} as const;

export function useMetaphysicsModalKeyboard(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);
}

/** Plump glossy 4-point Orias sparkle star for playful storybook charm */
export function PlayfulSparkle({
  cx,
  cy,
  r = 5,
  fill = '#FFD426',
  stroke = '#D99B00',
  strokeWidth = 0.85,
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  const k = r * 0.36;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + k * 0.58} ${cy - k * 0.58} ${cx + r} ${cy}`,
    `Q ${cx + k * 0.58} ${cy + k * 0.58} ${cx} ${cy + r}`,
    `Q ${cx - k * 0.58} ${cy + k * 0.58} ${cx - r} ${cy}`,
    `Q ${cx - k * 0.58} ${cy - k * 0.58} ${cx} ${cy - r} Z`,
  ].join(' ');
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke === 'none' ? 0 : strokeWidth}
      strokeLinejoin="round"
    />
  );
}

/** Chunky 3D glossy storybook cloud SVG primitive with soft pillow underside */
export function PlayfulCloud({
  x,
  y,
  scale = 1,
  fill = '#FFFFFF',
  shade = '#EAE3FD',
  stroke = '#CBBDF6',
  opacity = 0.98,
}: {
  x: number;
  y: number;
  scale?: number;
  fill?: string;
  shade?: string;
  stroke?: string;
  opacity?: number;
}) {
  const d =
    'M 11 25 H 49 C 54.5 25 58 21.4 58 16.8 C 58 12.4 54.6 9.1 50.2 8.7 C 48.6 3.7 43.9 0.5 38.4 0.5 C 33.6 0.5 29.4 3.1 27.3 6.9 C 25.5 5.8 23.4 5.2 21.2 5.2 C 16 5.2 11.8 9.1 11.4 14 C 7.2 14.5 4.2 17.8 4.2 21.6 C 4.2 23.8 6.8 25 11 25 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {/* Tactile 3D Underside Plinth */}
      <path d={d} transform="translate(0 2.4)" fill={shade} />
      <path d={d} fill={fill} stroke={stroke} strokeWidth="1.45" strokeLinejoin="round" />
      {/* Glossy Top Puff Shine */}
      <path
        d="M 33.5 5.2 C 36.2 3.4 40.4 3.4 43.2 5.2"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.96"
      />
      <path
        d="M 16.5 9.8 C 18.2 8.4 20.8 8.3 22.6 9.3"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.88"
      />
    </g>
  );
}

/** Sculpted puffy cloud cradle perched right over the top rim of the modal */
function TopCloudCradle({ uid }: { uid: string }) {
  const gradId = `orias-modal-cradle-${uid}`;
  return (
    <svg
      aria-hidden="true"
      width="206"
      height="54"
      viewBox="0 0 206 54"
      fill="none"
      className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 z-20 drop-shadow-[0_6px_12px_rgba(82,39,204,0.14)]"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F8F4FF" />
          <stop offset="100%" stopColor="#EDE6FF" />
        </linearGradient>
      </defs>
      {/* Plump 3D Cloud Cradle Silhouette */}
      <path
        d="M 28 42 C 18 42 12 36 14 28 C 16 21 24 18 32 20 C 37 10 51 6 64 11 C 72 3 87 1 103 1 C 119 1 134 3 142 11 C 155 6 169 10 174 20 C 182 18 190 21 192 28 C 194 36 188 42 178 42 C 168 47 154 47 142 43 C 130 49 116 50 103 46 C 90 50 76 49 64 43 C 52 47 38 47 28 42 Z"
        transform="translate(0 2.5)"
        fill="#D5C8FA"
        opacity="0.72"
      />
      <path
        d="M 28 42 C 18 42 12 36 14 28 C 16 21 24 18 32 20 C 37 10 51 6 64 11 C 72 3 87 1 103 1 C 119 1 134 3 142 11 C 155 6 169 10 174 20 C 182 18 190 21 192 28 C 194 36 188 42 178 42 C 168 47 154 47 142 43 C 130 49 116 50 103 46 C 90 50 76 49 64 43 C 52 47 38 47 28 42 Z"
        fill={`url(#${gradId})`}
        stroke="#CBBDF6"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Glossy Cloud Highlights */}
      <path
        d="M 43 16 C 48 12.5 55 12 60 14"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 146 14 C 151 12 158 12.5 163 16"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Perched Tiny Sparkles */}
      <PlayfulSparkle cx={24} cy={14} r={4.6} fill="#FFD426" stroke="#D99B00" strokeWidth={0.8} />
      <PlayfulSparkle cx={182} cy={14} r={4.6} fill="#76C7FF" stroke="#2D8CE0" strokeWidth={0.8} />
    </svg>
  );
}

export interface OriasMetaphysicsModalShellProps {
  open: boolean;
  onClose: () => void;
  item: OriasInterpretationItem | null;
  system: OriasMetaphysicsSystem;
  closeOnBackdrop?: boolean;
  testId: string;
  /** Playful handcrafted static 3D-pastel SVG header illustration unique to each system */
  headerScene: ReactNode;
  /** Optional tiny playful system badge beside the eyebrow */
  systemTag?: ReactNode;
  /** Playful system-specific divider motif */
  divider: ReactNode;
  /** Optional playful summary style ('default' | 'oracle') */
  summaryVariant?: 'default' | 'oracle';
  /** Playful custom bullet icon rendered before each section label */
  renderSectionBullet?: (index: number) => ReactNode;
}

/**
 * OriasMetaphysicsModalShell — Unified Playful Storybook Cloud Arch Modal
 * Shared silhouette across all 6 Metaphysics systems:
 * - Sculpted 3D cloud cradle perched above the observatory arch
 * - Glossy tactile crystal-bubble medallion floating inside the cloud crown
 * - Clean Orias pearl-lavender prism surface, zero looping animations, zero X button, zero Prev/Next
 * - Dismissed cleanly by clicking outside on the frosted backdrop or pressing Escape
 */
export function OriasMetaphysicsModalShell({
  open,
  onClose,
  item,
  system,
  closeOnBackdrop = true,
  testId,
  headerScene,
  systemTag,
  divider,
  summaryVariant = 'default',
  renderSectionBullet,
}: OriasMetaphysicsModalShellProps) {
  useMetaphysicsModalKeyboard(open, onClose);
  const uid = useId().replace(/:/g, '');

  if (!open || !item || typeof document === 'undefined') return null;

  const S = ORIAS_METAPHYSICS_MODAL_SURFACE;

  return createPortal(
    <div
      data-testid={`${testId}-backdrop`}
      role="presentation"
      onClick={closeOnBackdrop ? onClose : undefined}
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 pt-10 sm:p-6 sm:pt-12"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.22) 0%, rgba(26,20,41,0.44) 100%)',
        backdropFilter: 'blur(6px)',
      }}
    >
      {/* Outer Shell (overflow-visible so the playful cloud crown & medallion float above the arch!) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${testId}-title`}
        data-testid={testId}
        data-metaphysics-system={system}
        onClick={(e) => e.stopPropagation()}
        className="orias-interp-pane-in relative w-full max-w-[540px] max-h-[84vh] flex flex-col rounded-t-[46px] rounded-b-[30px] p-[2.5px]"
        style={{
          background: S.borderGrad,
          boxShadow: S.shadow,
        }}
      >
        {/* Sculpted Playful Cloud Cradle Perched on Top Edge */}
        <TopCloudCradle uid={uid} />

        {/* Glossy 3D Puffy Crystal Medallion Floating Inside the Cloud Cradle */}
        {item.icon && (
          <div className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center">
            <div
              className="relative flex h-[74px] w-[74px] items-center justify-center rounded-[25px] border-[2px] bg-white"
              style={{
                borderColor: '#CBBDF6',
                boxShadow:
                  '0 5px 0 rgba(196, 182, 244, 0.85), 0 14px 26px -10px rgba(82, 39, 204, 0.28), inset 0 2.5px 0 #FFFFFF',
              }}
            >
              {/* Glossy Candy Specular Pill Highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 left-3 h-2 w-6 rounded-full bg-[#F2ECFF]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 left-10 h-1.5 w-1.5 rounded-full bg-[#E5DCFA]"
              />
              {item.icon}
            </div>
            {/* Twin Plump Sparkle Charms */}
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="pointer-events-none absolute -top-2 -right-3"
            >
              <PlayfulSparkle cx={10} cy={10} r={7.2} fill="#FFD426" stroke="#D99B00" strokeWidth={0.95} />
            </svg>
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="pointer-events-none absolute -bottom-1.5 -left-2.5"
            >
              <PlayfulSparkle cx={7} cy={7} r={5.2} fill="#76C7FF" stroke="#2D8CE0" strokeWidth={0.8} />
            </svg>
          </div>
        )}

        {/* Inner Clipped Surface */}
        <div
          className="relative flex-1 min-h-0 flex flex-col overflow-hidden rounded-t-[43.5px] rounded-b-[27.5px]"
          style={{ background: S.bg }}
        >
          {/* Soft Pastel Sky Wash in Upper Arch */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-40 w-96 rounded-full blur-2xl opacity-60"
            style={{
              background:
                'radial-gradient(circle, rgba(168,216,255,0.55) 0%, rgba(196,178,255,0.36) 54%, transparent 78%)',
            }}
          />

          {/* System-Specific Handcrafted Playful 3D Pastel Header Scene */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[142px] overflow-hidden"
          >
            {headerScene}
          </div>

          {/* Scrollable Reading Body */}
          <OriasScrollArea
            surface="inset"
            edgeInset={10}
            depKey={item.id}
            className="relative z-10 flex-1 min-h-0 flex flex-col"
            viewportClassName={`flex-1 min-h-0 px-6 ${item.icon ? 'pt-14' : 'pt-10'} pb-7 sm:px-9 space-y-5`}
          >
            {/* Clean Playful Title Stack */}
            <div className="flex flex-col items-center text-center space-y-2.5">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {systemTag}
                {item.eyebrow && (
                  <span
                    className="font-mono text-[10px] font-extrabold uppercase tracking-[0.13em]"
                    style={{ color: S.accent }}
                  >
                    {item.eyebrow}
                  </span>
                )}
                {item.badge && (
                  <OriasBadge tone="prism" size="sm">
                    {item.badge}
                  </OriasBadge>
                )}
              </div>

              <h2
                id={`${testId}-title`}
                className="font-display text-xl sm:text-2xl font-extrabold tracking-tight leading-tight"
                style={{ color: S.ink }}
              >
                {item.title}
              </h2>

              {item.subtitle && (
                <p className="font-mono text-[11px] font-semibold" style={{ color: S.muted }}>
                  {item.subtitle}
                </p>
              )}
            </div>

            {/* Tactile Candy Keyword Sticker Pills */}
            {item.keywords && item.keywords.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {item.keywords.map((kw, idx) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] bg-white px-3 py-1 font-mono text-[10.5px] font-bold shadow-[0_2.5px_0_rgba(214,204,246,0.78)]"
                    style={{ borderColor: S.chipBorder, color: S.chipText }}
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor:
                          idx % 3 === 0 ? '#7C5AF0' : idx % 3 === 1 ? '#49A6F2' : '#E5AE00',
                      }}
                    />
                    {kw}
                  </span>
                ))}
              </div>
            )}

            {/* System-Specific Playful Charm Divider */}
            <div className="flex items-center justify-center gap-3" aria-hidden="true">
              <span
                className="h-[1.5px] flex-1 rounded-full"
                style={{ background: `linear-gradient(90deg, transparent, ${S.hairline})` }}
              />
              {divider}
              <span
                className="h-[1.5px] flex-1 rounded-full"
                style={{ background: `linear-gradient(90deg, ${S.hairline}, transparent)` }}
              />
            </div>

            {/* Lead Summary */}
            {item.summary &&
              (summaryVariant === 'oracle' ? (
                <div
                  className="rounded-[20px] border-[1.5px] bg-white/92 px-5 py-3.5 text-[13.5px] italic leading-relaxed text-center shadow-[0_3.5px_0_rgba(218,208,246,0.68)]"
                  style={{ borderColor: S.chipBorder, color: '#2D3244' }}
                >
                  “{item.summary}”
                </div>
              ) : (
                <p
                  className="text-[13.5px] leading-relaxed text-center px-1.5"
                  style={{ color: '#2D3244' }}
                >
                  {item.summary}
                </p>
              ))}

            {/* Playful Storybook Pillowy Reading Cards */}
            {item.sections && item.sections.length > 0 && (
              <div className="space-y-3">
                {item.sections.map((sec, idx) => (
                  <div
                    key={sec.label}
                    className="rounded-[20px] border-[1.5px] px-4.5 py-3.5 shadow-[0_4px_0_rgba(218,208,246,0.72)]"
                    style={{ backgroundColor: S.cardBg, borderColor: S.cardBorder }}
                  >
                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5" style={{ backgroundColor: S.chipBg, borderColor: S.chipBorder }}>
                      {renderSectionBullet ? (
                        renderSectionBullet(idx)
                      ) : (
                        <span
                          aria-hidden="true"
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: idx % 2 === 0 ? S.accentSoft : S.secondary }}
                        />
                      )}
                      <span
                        className="font-mono text-[10px] font-extrabold uppercase tracking-[0.11em]"
                        style={{ color: S.accent }}
                      >
                        {sec.label}
                      </span>
                    </div>
                    <div className="text-[13px] leading-relaxed text-[#383E52]">{sec.content}</div>
                  </div>
                ))}
              </div>
            )}

            {item.content}

            {item.note && (
              <div
                className="flex items-start gap-2 rounded-[16px] border-[1.5px] px-3.5 py-2.5 text-xs leading-relaxed shadow-[0_2.5px_0_rgba(218,208,246,0.6)]"
                style={{
                  backgroundColor: S.chipBg,
                  borderColor: S.chipBorder,
                  color: S.chipText,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
                  <PlayfulSparkle cx={8} cy={8} r={5.5} fill="#FFD426" stroke="#D99B00" strokeWidth={0.8} />
                </svg>
                <div>{item.note}</div>
              </div>
            )}
          </OriasScrollArea>
        </div>
      </div>
    </div>,
    document.body
  );
}
