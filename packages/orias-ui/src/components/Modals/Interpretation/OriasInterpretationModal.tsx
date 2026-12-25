import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasScrollArea } from '../../Bars/OriasScrollBar';
import {
  OriasInterpretationContext,
  useOriasInterpretation,
  useOptionalOriasInterpretation,
  type OriasInterpretationContextValue,
} from '../../../lib/context/OriasInterpretationContext';
import {
  INTERPRETATION_TONE_PALETTES,
  resolveNextInterpretationIndex,
  type OriasInterpretationItem,
  type OriasInterpretationPoint,
  type OriasInterpretationTone,
} from '../../../lib/utils/Modals/interpretation';
import { Star4 } from '../../Metaphysics/shared';
import { type OriasMetaphysicsSystem } from '../../Metaphysics/modalShared';
import { OriasInterpretationAstrologyModal } from '../../Metaphysics/Astrology/OriasInterpretationAstrologyModal';
import { OriasInterpretationHumanDesignModal } from '../../Metaphysics/HumanDesign/OriasInterpretationHumanDesignModal';
import { OriasInterpretationTarotModal } from '../../Metaphysics/Tarot/OriasInterpretationTarotModal';
import { OriasInterpretationTzolkinModal } from '../../Metaphysics/Tzolkin/OriasInterpretationTzolkinModal';
import { OriasInterpretationBaziModal } from '../../Metaphysics/Bazi/OriasInterpretationBaziModal';
import { OriasInterpretationNumerologyModal } from '../../Metaphysics/Numerology/OriasInterpretationNumerologyModal';
import { OriasInterpretationZiWeiModal } from '../../Metaphysics/ZiWei/OriasInterpretationZiWeiModal';
import {
  ArcaneViewportFlowCanvas,
  BrutalStrikeCanvas,
  type ActiveCanvasStrike,
} from './OriasInterpretationCanvas';

export {
  useOriasInterpretation,
  useOptionalOriasInterpretation,
  type OriasInterpretationContextValue,
};

// ============================================================================
// Shared Decorative SVG Helpers
// ============================================================================

function PrismCornerFiligree({
  position,
  color,
  starColor,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  color: string;
  starColor: string;
}) {
  const posClass =
    position === 'tl'
      ? 'top-3 left-3'
      : position === 'tr'
        ? 'top-3 right-3 -scale-x-100'
        : position === 'bl'
          ? 'bottom-3 left-3 -scale-y-100'
          : 'bottom-3 right-3 -scale-x-100 -scale-y-100';

  return (
    <svg
      aria-hidden="true"
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      className={`pointer-events-none absolute z-10 ${posClass}`}
    >
      <path
        d="M2 18V9C2 5.13401 5.13401 2 9 2H18"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M6.5 14V9.5C6.5 7.84315 7.84315 6.5 9.5 6.5H14"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.38"
      />
      <Star4 cx={20.5} cy={3.5} r={2.8} fill={starColor} stroke="none" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={direction === 'left' ? 'M10 3.5L5.5 8L10 12.5' : 'M6 3.5L10.5 8L6 12.5'}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ============================================================================
// Scrying Prism Glass Interpretation Modal (Standalone or Controlled)
// ============================================================================

export interface OriasInterpretationModalProps {
  open: boolean;
  onClose: () => void;
  item: OriasInterpretationItem | null;
  /** Optional current position (0-based) for Prev/Next indicator */
  currentIndex?: number;
  /** Optional total count of navigable items */
  totalCount?: number;
  /** Navigate to previous interpretation item */
  onPrev?: () => void;
  /** Navigate to next interpretation item */
  onNext?: () => void;
  /** Override tone palette (defaults to `item.tone ?? 'prism'`) */
  tone?: OriasInterpretationTone;
  /** Close on backdrop click (default `true`) */
  closeOnBackdrop?: boolean;
  testId?: string;
}

/**
 * OriasInterpretationModal — Arched Stained-Glass / Scrying Prism Reading Modal
 * Designed specifically for metaphysics interpretations (Astrology, Human Design, BaZi,
 * Zi Wei Dou Shu, Numerology, Tzolk'in). Pairs with `OriasInterpretationButton`.
 */
export function OriasInterpretationModal({
  open,
  onClose,
  item,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  tone: toneOverride,
  closeOnBackdrop = true,
  testId = 'orias-interpretation-modal',
}: OriasInterpretationModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose, onPrev, onNext]);

  if (!open || !item || typeof document === 'undefined') return null;

  const tone = toneOverride ?? item.tone ?? 'prism';
  const p = INTERPRETATION_TONE_PALETTES[tone];
  const hasNav = Boolean((onPrev || onNext) && totalCount && totalCount > 1);

  return createPortal(
    <div
      data-testid={`${testId}-backdrop`}
      role="presentation"
      onClick={closeOnBackdrop ? onClose : undefined}
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.22) 0%, rgba(26,20,41,0.44) 100%)',
        backdropFilter: 'blur(6px)',
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${testId}-title`}
        data-testid={testId}
        data-interpretation-tone={tone}
        onClick={(e) => e.stopPropagation()}
        className="orias-interp-pane-in relative w-full max-w-[540px] max-h-[88vh] flex flex-col overflow-hidden rounded-t-[44px] rounded-b-[26px] border-[1.75px]"
        style={{
          background: p.wash,
          borderColor: p.border,
          boxShadow: `0 0 0 1px rgba(255,255,255,0.85) inset, 0 0 42px -8px ${p.glow}, 0 28px 60px -22px rgba(26,20,41,0.42)`,
        }}
      >
        {/* Top Luminous Lantern Finial Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative flex items-center justify-center pt-3 pb-1"
        >
          <span
            className="h-[2px] w-24 rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${p.accent} 35%, ${p.secondary} 65%, transparent 100%)`,
              opacity: 0.6,
            }}
          />
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="absolute"
          >
            <Star4 cx={8} cy={8} r={6} fill="#FFD426" stroke={p.accent} strokeWidth={0.85} />
          </svg>
        </div>

        {/* Soft Top Prismatic Ambient Wash */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 h-36 w-72 rounded-full blur-3xl opacity-55"
          style={{
            background: `radial-gradient(circle, ${p.secondary} 0%, transparent 72%)`,
          }}
        />

        {/* Inner Beveled Hairline Arch Frame */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8px] rounded-t-[36px] rounded-b-[19px] border"
          style={{ borderColor: `${p.accent}24` }}
        />

        {/* Filigree Corners */}
        <PrismCornerFiligree position="tl" color={p.accent} starColor="#FFD426" />
        <PrismCornerFiligree position="tr" color={p.accent} starColor={p.secondary} />
        <PrismCornerFiligree position="bl" color={p.accent} starColor={p.secondary} />
        <PrismCornerFiligree position="br" color={p.accent} starColor="#FFD426" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal interpretasi"
          data-testid={`${testId}-close`}
          className="absolute top-4 right-4 z-30 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE3F2] bg-white/90 text-[#545A6E] shadow-xs transition-all duration-150 hover:scale-105 hover:border-[#7C5AF0] hover:text-[#1A1429] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2]"
        >
          <CloseIcon />
        </button>

        {/* Scrollable Crystal Pane Content */}
        <OriasScrollArea
          surface="inset"
          edgeInset={10}
          depKey={item.title}
          className="relative z-10 flex-1 min-h-0 flex flex-col"
          viewportClassName="flex-1 min-h-0 px-6 pt-3 pb-5 sm:px-8 space-y-4"
        >
          {/* Sigil Header */}
          <div className="flex flex-col items-center text-center space-y-2">
            {item.icon && (
              <div
                className="flex h-14 w-14 items-center justify-center rounded-[18px] border-[1.5px]"
                style={{
                  background: `linear-gradient(145deg, #FFFFFF 0%, ${p.badgeBg} 100%)`,
                  borderColor: p.badgeBorder,
                  boxShadow: `0 10px 24px -14px ${p.glow}, inset 0 1px 0 rgba(255,255,255,0.9)`,
                }}
              >
                {item.icon}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {item.eyebrow && (
                <span
                  className="font-mono text-[10px] font-extrabold uppercase tracking-wider"
                  style={{ color: p.accent }}
                >
                  {item.eyebrow}
                </span>
              )}
              {item.badge && (
                <span
                  className="rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold"
                  style={{
                    backgroundColor: p.badgeBg,
                    borderColor: p.badgeBorder,
                    color: p.badgeText,
                  }}
                >
                  {item.badge}
                </span>
              )}
            </div>

            <h2
              id={`${testId}-title`}
              className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#1A1429] leading-tight"
            >
              {item.title}
            </h2>

            {item.subtitle && (
              <p className="font-mono text-[11px] font-semibold text-[#545A6E]">
                {item.subtitle}
              </p>
            )}
          </div>

          {/* Keywords */}
          {item.keywords && item.keywords.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {item.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.85)',
                    borderColor: p.badgeBorder,
                    color: p.badgeText,
                  }}
                >
                  {kw}
                </span>
              ))}
            </div>
          )}

          {/* Soft Constellation Divider */}
          <div className="flex items-center gap-2" aria-hidden="true">
            <span
              className="h-px flex-1"
              style={{ background: `linear-gradient(90deg, transparent, ${p.border})` }}
            />
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <Star4 cx={6} cy={6} r={4.5} fill={p.secondary} stroke="none" />
            </svg>
            <span
              className="h-px flex-1"
              style={{ background: `linear-gradient(90deg, ${p.border}, transparent)` }}
            />
          </div>

          {/* Lead Summary */}
          {item.summary && (
            <div className="text-sm leading-relaxed text-[#2D3244] text-center px-1">
              {item.summary}
            </div>
          )}

          {/* Structured Interpretation Sections */}
          {item.sections && item.sections.length > 0 && (
            <div className="space-y-2.5">
              {item.sections.map((sec) => (
                <div
                  key={sec.label}
                  className="rounded-[15px] border bg-white/80 px-4 py-3"
                  style={{ borderColor: `${p.border}AA` }}
                >
                  <p
                    className="font-mono text-[10px] font-extrabold uppercase tracking-wider mb-1"
                    style={{ color: p.accent }}
                  >
                    {sec.label}
                  </p>
                  <div className="text-[13px] leading-relaxed text-[#383E52]">
                    {sec.content}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Custom Freeform Content */}
          {item.content}

          {/* Optional Note / Takeaway */}
          {item.note && (
            <div
              className="flex items-start gap-2 rounded-[13px] border px-3.5 py-2.5 text-xs leading-relaxed"
              style={{
                backgroundColor: p.badgeBg,
                borderColor: p.badgeBorder,
                color: p.badgeText,
              }}
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
                <Star4 cx={8} cy={8} r={6} fill="#FFD426" stroke={p.accent} strokeWidth={0.8} />
              </svg>
              <div>{item.note}</div>
            </div>
          )}
        </OriasScrollArea>

        {/* Footer Prev / Next Navigation Rail */}
        {hasNav && (
          <div
            className="relative z-20 flex items-center justify-between gap-3 border-t px-5 py-3 bg-white/75"
            style={{ borderColor: `${p.border}99` }}
          >
            <button
              type="button"
              onClick={onPrev}
              disabled={!onPrev}
              data-testid={`${testId}-prev`}
              className="inline-flex items-center gap-1 rounded-full border border-[#DCE3F2] bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-[#1A1429] transition-all hover:border-[#7C5AF0] hover:text-[#5227CC] disabled:opacity-40 cursor-pointer"
            >
              <ChevronIcon direction="left" />
              <span>Prev</span>
            </button>

            <span className="font-mono text-[11px] font-bold tabular-nums text-[#545A6E]">
              {currentIndex !== undefined ? currentIndex + 1 : 1} / {totalCount}
            </span>

            <button
              type="button"
              onClick={onNext}
              disabled={!onNext}
              data-testid={`${testId}-next`}
              className="inline-flex items-center gap-1 rounded-full border border-[#DCE3F2] bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-[#1A1429] transition-all hover:border-[#7C5AF0] hover:text-[#5227CC] disabled:opacity-40 cursor-pointer"
            >
              <span>Next</span>
              <ChevronIcon direction="right" />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

// ============================================================================
// Viewport Edge Aura & Brutal Energy Bolt Overlays (Portal — Non-blocking)
// ============================================================================

const EDGE_STARDUST_WISPS = [
  { pos: 'top-3 left-[18%]', size: 12, color: '#FFD426', delay: '0s' },
  { pos: 'top-4 left-[44%]', size: 9, color: '#49A6F2', delay: '0.7s' },
  { pos: 'top-3 right-[22%]', size: 11, color: '#7C5AF0', delay: '1.3s' },
  { pos: 'bottom-3 left-[24%]', size: 11, color: '#49A6F2', delay: '0.5s' },
  { pos: 'bottom-4 right-[42%]', size: 10, color: '#FFD426', delay: '1.1s' },
  { pos: 'bottom-3 right-[18%]', size: 12, color: '#7C5AF0', delay: '1.8s' },
  { pos: 'top-[28%] left-3', size: 10, color: '#FFD426', delay: '0.9s' },
  { pos: 'bottom-[30%] left-3.5', size: 9, color: '#7C5AF0', delay: '1.6s' },
  { pos: 'top-[32%] right-3', size: 11, color: '#49A6F2', delay: '0.4s' },
  { pos: 'bottom-[26%] right-3.5', size: 10, color: '#FFD426', delay: '1.4s' },
] as const;

function ViewportCornerSeal({
  position,
  accent,
  secondary,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  accent: string;
  secondary: string;
}) {
  const posClass =
    position === 'tl'
      ? 'top-0 left-0'
      : position === 'tr'
        ? 'top-0 right-0 -scale-x-100'
        : position === 'bl'
          ? 'bottom-0 left-0 -scale-y-100'
          : 'bottom-0 right-0 -scale-x-100 -scale-y-100';

  const tickAngles = [12, 26, 40, 54, 68, 82];

  return (
    <svg
      width="128"
      height="128"
      viewBox="0 0 128 128"
      fill="none"
      className={`pointer-events-none absolute ${posClass}`}
    >
      <path
        d="M 8 112 L 8 28 C 8 16.95 16.95 8 28 8 L 112 8"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M 15 88 L 15 30 C 15 21.72 21.72 15 30 15 L 88 15"
        stroke="#FFD426"
        strokeWidth="1.25"
        strokeDasharray="4 4"
        strokeLinecap="round"
        opacity="0.82"
      />
      <path
        d="M 8 66 A 58 58 0 0 1 66 8"
        stroke={secondary}
        strokeWidth="1.2"
        opacity="0.58"
      />
      <path
        d="M 8 48 A 40 40 0 0 1 48 8"
        stroke={accent}
        strokeWidth="0.95"
        strokeDasharray="2.5 3.5"
        opacity="0.52"
      />
      {tickAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 8 + Math.cos(rad) * 40;
        const y1 = 8 + Math.sin(rad) * 40;
        const x2 = 8 + Math.cos(rad) * 48;
        const y2 = 8 + Math.sin(rad) * 48;
        return (
          <line
            key={deg}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke={deg === 40 ? '#FFD426' : accent}
            strokeWidth={deg === 40 ? 1.5 : 0.85}
            strokeLinecap="round"
            opacity="0.65"
          />
        );
      })}
      <circle cx="24" cy="24" r="9" fill="#FFFFFF" fillOpacity="0.62" stroke={accent} strokeWidth="1.15" />
      <Star4 cx={24} cy={24} r={6.2} fill="#FFD426" stroke="#1A1429" strokeWidth={0.7} />
      <Star4 cx={62} cy={14} r={3.6} fill={secondary} stroke="none" />
      <Star4 cx={14} cy={62} r={3.6} fill={accent} stroke="none" />
    </svg>
  );
}

function ScreenEdgeEnergyAura({
  active,
  tone,
  lanternElRef,
}: {
  active: boolean;
  tone: OriasInterpretationTone;
  lanternElRef: RefObject<HTMLElement | null>;
}) {
  const uid = useId().replace(/:/g, '');
  if (!active || typeof document === 'undefined') return null;
  const p = INTERPRETATION_TONE_PALETTES[tone];

  return createPortal(
    <div
      aria-hidden="true"
      data-testid="orias-interpretation-edge-aura"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* 1. Soft Luminous Ambient Rim Glow */}
      <div
        className="orias-interp-edge-aura absolute inset-0"
        style={{
          boxShadow: `inset 0 0 58px 8px ${p.edgeA}, inset 0 0 120px 12px ${p.edgeB}`,
        }}
      />

      {/* 2. Live 60fps Braided Plasma Currents, 84 Edge Motes & Hover Target-Lock Tether */}
      <ArcaneViewportFlowCanvas active={active} tone={tone} lanternElRef={lanternElRef} />

      {/* 3. Crisp Counter-Flowing Architectural Perimeter Rails */}
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={`${uid}-edge-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.accent} />
            <stop offset="32%" stopColor="#FFD426" />
            <stop offset="68%" stopColor={p.secondary} />
            <stop offset="100%" stopColor={p.accent} />
          </linearGradient>
        </defs>

        <rect
          x="3"
          y="3"
          width="994"
          height="994"
          rx="14"
          stroke={`url(#${uid}-edge-grad)`}
          strokeWidth="3.2"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="110 38 28 34"
          strokeLinecap="round"
          opacity="0.72"
          className="orias-interp-edge-stream"
        />

        <rect
          x="10"
          y="10"
          width="980"
          height="980"
          rx="11"
          stroke="#FFD426"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="48 44 12 44"
          strokeLinecap="round"
          opacity="0.65"
          className="orias-interp-edge-stream-rev"
        />
      </svg>

      {/* 4. 4 Intricate Astrolabe Corner Seals */}
      <ViewportCornerSeal position="tl" accent={p.accent} secondary={p.secondary} />
      <ViewportCornerSeal position="tr" accent={p.accent} secondary={p.secondary} />
      <ViewportCornerSeal position="bl" accent={p.accent} secondary={p.secondary} />
      <ViewportCornerSeal position="br" accent={p.accent} secondary={p.secondary} />

      {/* 5. Floating Edge Stardust Wisps */}
      {EDGE_STARDUST_WISPS.map((wisp, idx) => (
        <svg
          key={idx}
          width={wisp.size}
          height={wisp.size}
          viewBox="0 0 16 16"
          fill="none"
          className={`orias-interp-wisp absolute ${wisp.pos}`}
          style={{ animationDelay: wisp.delay }}
        >
          <Star4 cx={8} cy={8} r={6.2} fill={wisp.color} stroke={p.accent} strokeWidth={0.55} />
        </svg>
      ))}
    </div>,
    document.body
  );
}

function EnergyBoltStrikeOverlay({ strikes }: { strikes: readonly ActiveCanvasStrike[] }) {
  if (strikes.length === 0 || typeof document === 'undefined') return null;
  return createPortal(<BrutalStrikeCanvas strikes={strikes} />, document.body);
}

// ============================================================================
// Provider (Connects OriasInterpretationButton + Any Clickable Target + Modal)
// ============================================================================

export interface OriasInterpretationProviderProps {
  /** Optional ordered list of items to enable Prev/Next navigation inside the modal */
  items?: readonly OriasInterpretationItem[];
  /**
   * Selects a bespoke Metaphysics interpretation modal style:
   * `'astrology' | 'human-design' | 'tarot' | 'tzolkin' | 'bazi' | 'numerology'`.
   * Falls back to `OriasInterpretationModal` when omitted.
   */
  system?: OriasMetaphysicsSystem;
  /** Optional custom modal renderer overriding the default system modal */
  renderModal?: (props: OriasInterpretationModalProps) => ReactNode;
  /** Accent tone for the viewport edge energy aura while inspecting (default `'prism'`) */
  auraTone?: OriasInterpretationTone;
  /** Duration of the energy bolt animation before opening the modal in ms (default `380`) */
  strikeDelayMs?: number;
  /** If true, clicking a target opens the modal even when inspect mode is off */
  allowDirectOpen?: boolean;
  /** Keep inspect mode active after closing the modal so user can inspect another item (default `true`) */
  keepInspectingAfterClose?: boolean;
  /** Controlled inspect mode state */
  inspecting?: boolean;
  onInspectingChange?: (next: boolean) => void;
  children: ReactNode;
}

export function OriasInterpretationProvider({
  items = [],
  system,
  renderModal,
  auraTone = 'prism',
  strikeDelayMs = 380,
  allowDirectOpen = false,
  keepInspectingAfterClose = true,
  inspecting: controlledInspecting,
  onInspectingChange,
  children,
}: OriasInterpretationProviderProps) {
  const [internalInspecting, setInternalInspecting] = useState(false);
  const [activeItem, setActiveItem] = useState<OriasInterpretationItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [strikes, setStrikes] = useState<ActiveCanvasStrike[]>([]);

  const lanternElRef = useRef<HTMLElement | null>(null);
  const strikeSeqRef = useRef(0);
  const openTimerRef = useRef<number | null>(null);
  const strikeTimersRef = useRef<Set<number>>(new Set());

  const isControlled = controlledInspecting !== undefined;
  const inspecting = isControlled ? controlledInspecting : internalInspecting;

  const setInspecting = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalInspecting(next);
      onInspectingChange?.(next);
    },
    [isControlled, onInspectingChange]
  );

  const toggleInspect = useCallback(() => {
    setInspecting(!inspecting);
  }, [inspecting, setInspecting]);

  const registerLanternEl = useCallback((el: HTMLElement | null) => {
    lanternElRef.current = el;
  }, []);

  const clearOpenTimer = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearOpenTimer();
      for (const timerId of strikeTimersRef.current) {
        window.clearTimeout(timerId);
      }
      strikeTimersRef.current.clear();
    };
  }, []);

  const launchEnergyBolt = useCallback(
    (toPt: OriasInterpretationPoint, tone: OriasInterpretationTone, isHit: boolean): boolean => {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced || typeof window === 'undefined') {
        return false;
      }

      const lanternRect = lanternElRef.current?.getBoundingClientRect();
      const fromPt: OriasInterpretationPoint = lanternRect
        ? {
            x: lanternRect.left + lanternRect.width / 2,
            y: lanternRect.top + lanternRect.height / 2,
          }
        : { x: window.innerWidth / 2, y: 36 };

      strikeSeqRef.current += 1;
      const strikeId = strikeSeqRef.current;

      setStrikes((prev) => [
        ...prev.slice(-5),
        { id: strikeId, from: fromPt, to: toPt, tone, isHit, startedAt: performance.now() },
      ]);

      const cleanupTimer = window.setTimeout(() => {
        setStrikes((prev) => prev.filter((s) => s.id !== strikeId));
        strikeTimersRef.current.delete(cleanupTimer);
      }, isHit ? Math.max(720, strikeDelayMs + 340) : 500);
      strikeTimersRef.current.add(cleanupTimer);

      return true;
    },
    [strikeDelayMs]
  );

  useEffect(() => {
    if (!inspecting || isModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspecting(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [inspecting, isModalOpen, setInspecting]);

  useEffect(() => {
    if (!inspecting || isModalOpen) return;
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (lanternElRef.current?.contains(target)) return;
      if (target.closest('[data-orias-inspectable="true"]')) return;
      if (target.closest('[data-testid^="orias-interpretation-modal"]')) return;
      if (target.closest('[data-metaphysics-system]')) return;

      launchEnergyBolt({ x: e.clientX, y: e.clientY }, auraTone, false);
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [inspecting, isModalOpen, auraTone, launchEnergyBolt]);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    if (!keepInspectingAfterClose) {
      setInspecting(false);
    }
  }, [keepInspectingAfterClose, setInspecting]);

  const inspect = useCallback(
    (
      item: OriasInterpretationItem,
      origin?: HTMLElement | OriasInterpretationPoint | null
    ) => {
      clearOpenTimer();
      setActiveItem(item);

      let toPt: OriasInterpretationPoint = {
        x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
        y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
      };
      if (origin) {
        if ('x' in origin && 'y' in origin) {
          toPt = origin;
        } else {
          const rect = origin.getBoundingClientRect();
          toPt = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          };
        }
      }

      const fired = launchEnergyBolt(toPt, item.tone ?? auraTone, true);
      if (!fired) {
        setIsModalOpen(true);
        return;
      }

      openTimerRef.current = window.setTimeout(() => {
        setIsModalOpen(true);
      }, strikeDelayMs);
    },
    [auraTone, strikeDelayMs, launchEnergyBolt]
  );

  const getTargetProps = useCallback(
    (item: OriasInterpretationItem) => ({
      'data-orias-inspectable': 'true' as const,
      'data-orias-inspect-id': item.id,
      tabIndex: inspecting || allowDirectOpen ? 0 : undefined,
      role: inspecting || allowDirectOpen ? 'button' : undefined,
      onClick: (event: ReactMouseEvent<HTMLElement>) => {
        if (!inspecting && !allowDirectOpen) return;
        event.stopPropagation();
        inspect(item, event.currentTarget);
      },
      onKeyDown: (event: ReactKeyboardEvent<HTMLElement>) => {
        if (!inspecting && !allowDirectOpen) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          event.stopPropagation();
          inspect(item, event.currentTarget);
        }
      },
    }),
    [inspecting, allowDirectOpen, inspect]
  );

  const currentIndex = useMemo(() => {
    if (!activeItem || items.length === 0) return -1;
    return items.findIndex((it) => it.id === activeItem.id);
  }, [activeItem, items]);

  const handleNavigate = useCallback(
    (delta: number) => {
      if (items.length <= 1) return;
      const nextIdx = resolveNextInterpretationIndex(currentIndex, items.length, delta);
      if (nextIdx >= 0) {
        setActiveItem(items[nextIdx]);
      }
    },
    [currentIndex, items]
  );

  const contextValue = useMemo<OriasInterpretationContextValue>(
    () => ({
      inspecting,
      setInspecting,
      toggleInspect,
      activeItem,
      isModalOpen,
      closeModal,
      inspect,
      getTargetProps,
      registerLanternEl,
    }),
    [
      inspecting,
      setInspecting,
      toggleInspect,
      activeItem,
      isModalOpen,
      closeModal,
      inspect,
      getTargetProps,
      registerLanternEl,
    ]
  );

  return (
    <OriasInterpretationContext.Provider value={contextValue}>
      <div
        data-orias-inspect-mode={inspecting ? 'true' : 'false'}
        className="contents"
      >
        {children}
      </div>

      <ScreenEdgeEnergyAura
        active={inspecting && !isModalOpen}
        tone={activeItem?.tone ?? auraTone}
        lanternElRef={lanternElRef}
      />

      <EnergyBoltStrikeOverlay strikes={strikes} />

      {(() => {
        const modalProps: OriasInterpretationModalProps = {
          open: isModalOpen,
          onClose: closeModal,
          item: activeItem,
          currentIndex: currentIndex >= 0 ? currentIndex : undefined,
          totalCount: items.length > 0 ? items.length : undefined,
          onPrev: items.length > 1 ? () => handleNavigate(-1) : undefined,
          onNext: items.length > 1 ? () => handleNavigate(1) : undefined,
        };
        if (renderModal) return renderModal(modalProps);
        switch (system) {
          case 'astrology':
            return <OriasInterpretationAstrologyModal {...modalProps} />;
          case 'human-design':
            return <OriasInterpretationHumanDesignModal {...modalProps} />;
          case 'tarot':
            return <OriasInterpretationTarotModal {...modalProps} />;
          case 'tzolkin':
            return <OriasInterpretationTzolkinModal {...modalProps} />;
          case 'bazi':
            return <OriasInterpretationBaziModal {...modalProps} />;
          case 'numerology':
            return <OriasInterpretationNumerologyModal {...modalProps} />;
          case 'ziwei':
            return <OriasInterpretationZiWeiModal {...modalProps} />;
          default:
            return <OriasInterpretationModal {...modalProps} />;
        }
      })()}
    </OriasInterpretationContext.Provider>
  );
}
