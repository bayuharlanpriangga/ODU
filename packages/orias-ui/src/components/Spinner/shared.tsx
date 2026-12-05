import type { CSSProperties } from 'react';
import type { OriasSpinnerEntry, OriasSpinnerStyle } from '../../lib/utils/Spinner/spinner';

export interface OriasSpinnerStageProps {
  variant: OriasSpinnerStyle;
  entries: readonly OriasSpinnerEntry[];
  /** Incremented every time a new spin/draw is triggered */
  spinNonce: number;
  /** Pre-selected fair weighted winner index for single-winner styles */
  targetIndex: number;
  /** Pre-selected unique weighted winners (1..5) for multi-draw styles like Mystic Card Draw */
  targetWinners?: readonly OriasSpinnerEntry[];
  /** Requested spin / shuffle duration in milliseconds (1000..15000) */
  durationMs?: number;
  /** Number of cards to draw (1..5) for Mystic Card Draw */
  drawCount?: number;
  /** Called when user changes card draw count (1..5) inside Mystic Card Draw */
  onDrawCountChange?: (count: number) => void;
  /** Whether the stage is currently animating or in an active interactive ritual */
  spinning: boolean;
  /** Latest revealed primary winning entry */
  winner: OriasSpinnerEntry | null;
  /** All revealed winners from the latest draw */
  winners?: readonly OriasSpinnerEntry[];
  /** Called by the stage when its animation/ritual completes so winner banner & history commit */
  onSpinComplete: (revealedWinners?: readonly OriasSpinnerEntry[]) => void;
  /** Optional click-to-spin trigger (e.g. clicking wheel center hub, gacha crank, or vortex core) */
  onRequestSpin?: () => void;
  /** Optional callback to cancel/reset an active interactive ritual */
  onCancelRitual?: () => void;
  className?: string;
  testId?: string;
}

const BURST_PARTICLES = [
  { tx: '-92px', ty: '-74px', color: '#FFD426', size: 15, delay: '0ms' },
  { tx: '96px', ty: '-70px', color: '#49A6F2', size: 14, delay: '30ms' },
  { tx: '-108px', ty: '18px', color: '#7C5AF0', size: 12, delay: '60ms' },
  { tx: '110px', ty: '22px', color: '#FFD426', size: 13, delay: '20ms' },
  { tx: '-64px', ty: '86px', color: '#93D2FF', size: 12, delay: '70ms' },
  { tx: '72px', ty: '84px', color: '#5227CC', size: 14, delay: '45ms' },
  { tx: '0px', ty: '-106px', color: '#FFD426', size: 16, delay: '10ms' },
  { tx: '-42px', ty: '-94px', color: '#93D2FF', size: 10, delay: '85ms' },
  { tx: '48px', ty: '-92px', color: '#7C5AF0', size: 11, delay: '55ms' },
  { tx: '-86px', ty: '64px', color: '#FFD426', size: 10, delay: '95ms' },
  { tx: '88px', ty: '-30px', color: '#93D2FF', size: 10, delay: '40ms' },
  { tx: '0px', ty: '98px', color: '#49A6F2', size: 12, delay: '65ms' },
] as const;

const MINI_CARD_SPARKS = [
  { tx: '-46px', ty: '-44px', color: '#FFD426', size: 11, delay: '0ms' },
  { tx: '48px', ty: '-42px', color: '#49A6F2', size: 11, delay: '25ms' },
  { tx: '-54px', ty: '16px', color: '#7C5AF0', size: 10, delay: '40ms' },
  { tx: '54px', ty: '18px', color: '#FFD426', size: 10, delay: '20ms' },
  { tx: '0px', ty: '-58px', color: '#93D2FF', size: 12, delay: '10ms' },
  { tx: '0px', ty: '52px', color: '#FFD426', size: 10, delay: '55ms' },
] as const;

export function WinnerEnergyBurst({ burstKey }: { burstKey: number }) {
  if (burstKey <= 0) return null;
  return (
    <div
      key={`burst-${burstKey}`}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-30"
    >
      <span className="orias-winner-shockwave absolute w-24 h-24 rounded-full border-2 border-[#FFD426]" />
      <span
        className="orias-winner-shockwave absolute w-20 h-20 rounded-full border-2 border-[#49A6F2]"
        style={{ animationDelay: '90ms' }}
      />

      {BURST_PARTICLES.map((p, idx) => (
        <svg
          key={idx}
          width={p.size}
          height={p.size}
          viewBox="0 0 16 16"
          fill="none"
          className="orias-winner-star-burst absolute"
          style={
            {
              animationDelay: p.delay,
              '--bx': p.tx,
              '--by': p.ty,
            } as CSSProperties
          }
        >
          <path
            d="M8 0.5 L9.9 6.1 L15.5 8 L9.9 9.9 L8 15.5 L6.1 9.9 L0.5 8 L6.1 6.1 Z"
            fill={p.color}
          />
        </svg>
      ))}
    </div>
  );
}

export function MiniCardBurst({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-40"
    >
      <span className="orias-winner-shockwave absolute w-14 h-14 rounded-full border-2 border-[#FFD426]" />
      {MINI_CARD_SPARKS.map((p, idx) => (
        <svg
          key={idx}
          width={p.size}
          height={p.size}
          viewBox="0 0 16 16"
          fill="none"
          className="orias-winner-star-burst absolute"
          style={
            {
              animationDelay: p.delay,
              '--bx': p.tx,
              '--by': p.ty,
            } as CSSProperties
          }
        >
          <path
            d="M8 0.5 L9.9 6.1 L15.5 8 L9.9 9.9 L8 15.5 L6.1 9.9 L0.5 8 L6.1 6.1 Z"
            fill={p.color}
          />
        </svg>
      ))}
    </div>
  );
}
