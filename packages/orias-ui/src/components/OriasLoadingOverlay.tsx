import { useEffect, useId } from 'react';
import { createPortal } from 'react-dom';

export type OriasSpinnerSize = 'sm' | 'md' | 'lg';

interface OriasSpinnerProps {
  size?: OriasSpinnerSize;
  className?: string;
}

const SPINNER_PX: Record<OriasSpinnerSize, number> = {
  sm: 36,
  md: 56,
  lg: 78,
};

/**
 * OriasSpinner — Iconic Cardless "Astral Prism Orbit" Spinner
 * Pure floating SVG astrolabe (zero card box):
 * 1. Outer 4-color Orias prism arc rotating smoothly clockwise
 * 2. Inner counter-rotating starlight orbit carrying Royal Purple & Citrine energy orbs
 * 3. Breathing 4-point Citrine prism star pulsing gently at the center
 */
export function OriasSpinner({ size = 'lg', className = '' }: OriasSpinnerProps) {
  const uid = useId().replace(/:/g, '');
  const px = SPINNER_PX[size];

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 80 80"
      fill="none"
      role="status"
      aria-label="Sedang memuat"
      className={`overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={`orias-spin-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5227CC" />
          <stop offset="48%" stopColor="#49A6F2" />
          <stop offset="78%" stopColor="#93D2FF" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <radialGradient id={`orias-core-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD426" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#93D2FF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft Luminous Center Glow (Zero Box/Card) */}
      <circle cx="40" cy="40" r="30" fill={`url(#orias-core-halo-${uid})`} />

      {/* Outer Track Ring (Ultra-Subtle Silver-Ice Mist) */}
      <circle
        cx="40"
        cy="40"
        r="32"
        stroke="#D4DBE6"
        strokeOpacity="0.45"
        strokeWidth="2.5"
      />

      {/* Layer 1: Primary 4-Color Orias Prism Arc (Clockwise) */}
      <g className="orias-orbit-cw">
        <circle
          cx="40"
          cy="40"
          r="32"
          stroke="#93D2FF"
          strokeOpacity="0.32"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="124 84"
        />
        <circle
          cx="40"
          cy="40"
          r="32"
          stroke={`url(#orias-spin-grad-${uid})`}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="124 84"
        />
        {/* Leading Star Orb riding outer arc tip */}
        <circle cx="40" cy="8" r="3.4" fill="#FFD426" stroke="#FFFFFF" strokeWidth="1.2" />
      </g>

      {/* Layer 2: Counter-Rotating Starlight Orbit + Dual Energy Orbs */}
      <g className="orias-orbit-ccw">
        <circle
          cx="40"
          cy="40"
          r="22"
          stroke="#49A6F2"
          strokeOpacity="0.55"
          strokeWidth="1.75"
          strokeDasharray="6 7"
          strokeLinecap="round"
        />
        <circle cx="40" cy="18" r="3" fill="#5227CC" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="40" cy="62" r="2.6" fill="#49A6F2" stroke="#FFFFFF" strokeWidth="1" />
      </g>

      {/* Layer 3: Breathing 4-Point Citrine Prism Star Core */}
      <g className="orias-core-star-pulse">
        <path
          d="M40 28.5L43.2 36.8L51.5 40L43.2 43.2L40 51.5L36.8 43.2L28.5 40L36.8 36.8L40 28.5Z"
          fill="#FFD426"
          stroke="#5227CC"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="40" r="2.4" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

function CornerStar({ size = 14, color = '#FFD426', delay = '0s' }: { size?: number; color?: string; delay?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="orias-switch-twinkle"
      style={{ animationDelay: delay }}
    >
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="0.6"
      />
    </svg>
  );
}

interface OriasLoadingOverlayProps {
  open: boolean;
  label?: string;
  contained?: boolean;
  onDismiss?: () => void;
  testId?: string;
}

/**
 * OriasLoadingOverlay — One-Package Iconic Fullscreen Loading Experience
 * Combines:
 * 1. Pure cardless Astral Prism Orbit Spinner floating in the exact center (zero card/box!)
 * 2. 4-Edge Aurora Vignette Glow breathing softly around all four screen edges
 * 3. 4 Flowing Perimeter Prism Light Beams gliding along top/bottom/left/right screen rims
 * 4. 4 Twinkling Corner Starlight Anchors framing the viewport
 */
export function OriasLoadingOverlay({
  open,
  label,
  contained = false,
  onDismiss,
  testId = 'orias-loading-overlay',
}: OriasLoadingOverlayProps) {
  useEffect(() => {
    if (!open || contained || !onDismiss) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, contained, onDismiss]);

  if (!open) return null;

  const overlayNode = (
    <div
      role="status"
      aria-live="assertive"
      aria-label={label ?? 'Sedang memuat halaman'}
      data-testid={testId}
      onClick={!contained && onDismiss ? onDismiss : undefined}
      className={`${
        contained ? 'absolute inset-0 rounded-[16px]' : 'fixed inset-0 z-[70]'
      } overflow-hidden flex flex-col items-center justify-center bg-[#F4F5F8]/82 orias-mobile-backdrop-in ${
        !contained && onDismiss ? 'cursor-pointer' : ''
      }`}
    >
      {/* 1. Breathing 4-Edge Screen Aurora Vignette */}
      <div
        aria-hidden="true"
        className="orias-loading-edge-aurora pointer-events-none absolute inset-0"
      />

      {/* 2. Flowing Perimeter Prism Energy Beams along all 4 Edges */}
      <div aria-hidden="true" className="pointer-events-none absolute top-0 inset-x-0 h-[3px] overflow-hidden">
        <div className="orias-edge-beam-top h-full w-1/2 rounded-full" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] overflow-hidden">
        <div className="orias-edge-beam-bottom h-full w-1/2 rounded-full" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute left-0 inset-y-0 w-[3px] overflow-hidden">
        <div className="orias-edge-beam-left w-full h-1/2 rounded-full" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute right-0 inset-y-0 w-[3px] overflow-hidden">
        <div className="orias-edge-beam-right w-full h-1/2 rounded-full" />
      </div>

      {/* 3. Four Floating Corner Starlight Brackets */}
      <span aria-hidden="true" className="pointer-events-none absolute top-4 left-4">
        <CornerStar size={contained ? 12 : 16} color="#5227CC" delay="0s" />
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute top-4 right-4">
        <CornerStar size={contained ? 12 : 16} color="#FFD426" delay="0.45s" />
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4">
        <CornerStar size={contained ? 12 : 16} color="#49A6F2" delay="0.9s" />
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4">
        <CornerStar size={contained ? 12 : 16} color="#FFD426" delay="1.35s" />
      </span>

      {/* 4. Pure Cardless Centered Astral Prism Orbit Spinner (NO Card/Box Wrapper!) */}
      <div
        data-testid={`${testId}-spinner`}
        className="relative z-10 flex flex-col items-center justify-center gap-3"
      >
        <OriasSpinner size={contained ? 'md' : 'lg'} />
        {label && (
          <p className="font-display text-sm font-semibold tracking-[-0.01em] text-[#1A1429] drop-shadow-[0_1px_6px_rgba(255,255,255,0.95)]">
            {label}
          </p>
        )}
      </div>
    </div>
  );

  if (!contained && typeof document !== 'undefined') {
    return createPortal(overlayNode, document.body);
  }
  return overlayNode;
}
