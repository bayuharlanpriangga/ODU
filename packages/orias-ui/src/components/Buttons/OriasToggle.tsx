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
  sm: 'scale-[0.84]',
  md: '',
  lg: 'scale-[1.15]',
};

/**
 * OriasToggle — "3D Celestial Flip-Coin Switch"
 * Recessed 3D crystal sky capsule with mini cloud/crescent diorama (OFF) transitioning into
 * starry royal-astral sky (ON), paired with a real 3D 180° flipping crystal medallion coin
 * that glides across the track (Silver Porcelain Moon ↔ Radiant Citrine Star).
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

  const thumbSlideClass = hasInteractedRef.current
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
      className={`orias-toggle-trough group relative inline-flex w-[60px] h-[32px] items-center rounded-full p-[3px] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#93D2FF]/50 disabled:opacity-45 disabled:cursor-not-allowed origin-center ${
        TOGGLE_SCALE_CLASS[resolvedSize]
      } ${checked ? 'orias-toggle-trough-on' : 'orias-toggle-trough-off'} ${className}`}
    >
      {/* Mini Astral Starfield Diorama Inside Track (Visible when ON) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[8px] top-1/2 -translate-y-1/2 inline-flex items-center gap-0.5 transition-all duration-300 ${
          checked ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-50 -translate-x-2'
        }`}
      >
        <svg
          width="11"
          height="11"
          viewBox="0 0 16 16"
          fill="none"
          className={checked ? 'orias-switch-twinkle' : undefined}
        >
          <path
            d="M8 0.8L9.9 6.1L15.2 8L9.9 9.9L8 15.2L6.1 9.9L0.8 8L6.1 6.1L8 0.8Z"
            fill="#FFD426"
          />
        </svg>
        <span className="w-1 h-1 rounded-full bg-white/95 -mt-2.5" />
        <span className="w-1 h-1 rounded-full bg-[#93D2FF] mt-2 -ml-0.5" />
      </span>

      {/* Mini Porcelain Cloud & Crescent Silhouette Inside Track (Visible when OFF) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-[8px] top-1/2 -translate-y-1/2 inline-flex items-center transition-all duration-300 ${
          checked ? 'opacity-0 scale-50 translate-x-2' : 'opacity-90 scale-100 translate-x-0'
        }`}
      >
        <svg width="16" height="12" viewBox="0 0 20 14" fill="none">
          <path
            d="M4.5 11.5C2.6 11.5 1.5 10.1 2.2 8.5C2.7 7.4 3.8 7 4.9 7.1C5.6 4.7 8 3.4 10.5 4C12.2 4.4 13.4 5.7 13.8 7.2C15.6 7.2 17 8.4 17 9.9C17 11.1 15.9 11.5 14.4 11.5H4.5Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
            stroke="#B9C6DF"
            strokeWidth="1"
          />
          <circle cx="15.8" cy="3.4" r="1.4" fill="#9B82F2" fillOpacity="0.6" />
        </svg>
      </span>

      {/* Expanding Prism Shockwave Ring on Toggle */}
      {toggleTick > 0 && (
        <span
          key={`halo-${toggleTick}`}
          aria-hidden="true"
          className={`orias-radio-halo pointer-events-none absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 ${
            checked
              ? 'right-[3px] border-[#FFD426] bg-[#FFD426]/25'
              : 'left-[3px] border-[#93D2FF] bg-[#E5F4FF]/45'
          }`}
        />
      )}

      {/* 3D Perspective Sliding & 180°-Flipping Celestial Crystal Coin */}
      <span
        key={`thumb-${toggleTick}`}
        style={
          !hasInteractedRef.current
            ? { transform: checked ? 'translateX(28px)' : 'translateX(0px)' }
            : undefined
        }
        className={`orias-toggle-coin-carrier relative z-10 inline-block w-[24px] h-[24px] will-change-transform ${thumbSlideClass}`}
      >
        <span
          className={`orias-toggle-coin-inner relative block w-full h-full ${
            checked ? 'orias-toggle-coin-flipped' : ''
          }`}
        >
          {/* Front Face (OFF): Sculpted Silver-Porcelain Moon Crystal Coin */}
          <span className="orias-toggle-coin-face orias-toggle-coin-off absolute inset-0 rounded-full flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10.4 2.4A5.5 5.5 0 1 0 13.6 10.6A4.4 4.4 0 1 1 10.4 2.4Z"
                fill="#7C5AF0"
                fillOpacity="0.82"
              />
              <circle cx="11.6" cy="4.8" r="1" fill="#49A6F2" />
            </svg>
          </span>

          {/* Back Face (ON): Radiant Citrine-Prism Star Medallion Coin */}
          <span className="orias-toggle-coin-face orias-toggle-coin-on absolute inset-0 rounded-full flex items-center justify-center">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 1L9.9 6.1L15 8L9.9 9.9L8 15L6.1 9.9L1 8L6.1 6.1L8 1Z"
                fill="#FFFFFF"
              />
            </svg>
          </span>
        </span>
      </span>
    </button>
  );
}
