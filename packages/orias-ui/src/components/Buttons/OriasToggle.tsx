import { useRef, useState } from 'react';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasToggleSize = 'sm' | 'md' | 'lg';

export interface OriasToggleProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  /** Size preset: 'sm' (default), 'md', 'lg', or 'auto' */
  size?: OriasGlobalSize;
  disabled?: boolean;
  className?: string;
}

const TOGGLE_SCALE_CLASS: Record<OriasToggleSize, string> = {
  sm: 'scale-[0.82]',
  md: '',
  lg: 'scale-[1.15]',
};

/**
 * OriasToggle — "Sakelar Bintang Prisma"
 * Magical & playful crystal capsule toggle with jelly squish-stretch glide,
 * glowing Citrine Star orb when active, ambient twinkling starlight inside the track,
 * and a soft circular burst halo on toggle.
 */
export function OriasToggle({
  checked,
  onChange,
  ariaLabel,
  size,
  disabled = false,
  className = '',
}: OriasToggleProps) {
  const resolvedSize = useOriasSize(size);
  const [toggleTick, setToggleTick] = useState(0);
  const hasInteractedRef = useRef(false);

  const handleToggle = () => {
    if (disabled) return;
    hasInteractedRef.current = true;
    setToggleTick((n) => n + 1);
    onChange(!checked);
  };

  const thumbAnimClass = hasInteractedRef.current
    ? checked
      ? 'orias-switch-thumb-on'
      : 'orias-switch-thumb-off'
    : '';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={handleToggle}
      data-checked={checked ? 'true' : 'false'}
      data-size={resolvedSize}
      className={`group relative inline-flex w-[54px] h-[30px] items-center rounded-full p-[3px] cursor-pointer select-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#93D2FF]/50 disabled:opacity-45 disabled:cursor-not-allowed origin-center ${TOGGLE_SCALE_CLASS[resolvedSize]} ${
        checked
          ? 'border border-[#7C5AF0]/70 shadow-[0_3px_0_0_#31128A,0_8px_18px_-6px_rgba(82,39,204,0.52),inset_0_1.5px_0_rgba(255,255,255,0.32)] hover:-translate-y-[1px]'
          : 'border border-[#CBD5E6] bg-gradient-to-b from-[#E5EAF3] to-[#F1F5FB] shadow-[inset_0_2px_4px_rgba(26,20,41,0.09),0_2px_0_0_rgba(212,219,230,0.75)] hover:border-[#93D2FF]'
      } ${className}`}
      style={
        checked
          ? {
              background:
                'linear-gradient(112deg, #5227CC 0%, #4E6BE8 56%, #49A6F2 100%)',
            }
          : undefined
      }
    >
      {/* Ambient twinkling starlight inside track when ON */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[7px] top-1/2 -translate-y-1/2 inline-flex items-center gap-0.5 transition-all duration-300 ${
          checked ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
      >
        <svg
          width="10"
          height="10"
          viewBox="0 0 16 16"
          fill="none"
          className={checked ? 'orias-switch-twinkle' : undefined}
        >
          <path
            d="M8 0.8L9.9 6.1L15.2 8L9.9 9.9L8 15.2L6.1 9.9L0.8 8L6.1 6.1L8 0.8Z"
            fill="#FFD426"
          />
        </svg>
        <span className="w-1 h-1 rounded-full bg-white/90 -mt-2" />
      </span>

      {/* Subtle dormant ice crystal diamond inside track when OFF */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-[9px] top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 rounded-[2px] border border-[#B8C4D8] bg-white/60 transition-all duration-250 ${
          checked ? 'opacity-0 scale-50' : 'opacity-85 scale-100'
        }`}
      />

      {/* Expanding Starlight Burst Ring on Toggle */}
      {toggleTick > 0 && (
        <span
          key={`halo-${toggleTick}`}
          aria-hidden="true"
          className={`orias-radio-halo pointer-events-none absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 ${
            checked
              ? 'right-[3px] border-[#FFD426] bg-[#FFD426]/25'
              : 'left-[3px] border-[#93D2FF] bg-[#E5F4FF]/40'
          }`}
        />
      )}

      {/* Jelly-Glide Crystal Orb Thumb */}
      <span
        key={`thumb-${toggleTick}`}
        style={
          !hasInteractedRef.current
            ? { transform: checked ? 'translateX(24px)' : 'translateX(0px)' }
            : undefined
        }
        className={`relative z-10 inline-flex w-[22px] h-[22px] items-center justify-center rounded-full will-change-transform ${thumbAnimClass} ${
          checked
            ? 'bg-gradient-to-br from-[#FFF3A8] via-[#FFD426] to-[#EAB800] border border-[#FFF7C2] shadow-[0_2px_6px_rgba(26,20,41,0.28),0_0_10px_rgba(255,212,38,0.75)]'
            : 'bg-gradient-to-b from-[#FFFFFF] to-[#EDF2FA] border border-[#CFD8E6] shadow-[0_2px_5px_rgba(26,20,41,0.14),inset_0_1px_0_rgba(255,255,255,1)]'
        }`}
      >
        {checked ? (
          <svg
            width="11"
            height="11"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={toggleTick > 0 ? 'orias-nav-star-land' : undefined}
          >
            <path
              d="M8 1L9.85 6.15L15 8L9.85 9.85L8 15L6.15 9.85L1 8L6.15 6.15L8 1Z"
              fill="#FFFFFF"
            />
          </svg>
        ) : (
          <span className="w-2 h-2 rounded-full bg-[#B9C5D9]/80" />
        )}
      </span>
    </button>
  );
}
