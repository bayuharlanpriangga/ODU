import { useId } from 'react';
import type { CursorSkinRenderProps, CursorSkinStyleModule } from './shared';

/**
 * WitchPaw — Full Shape-Shifting Familiar Cat-Paw Pointer
 * - Idle: Cozy Midnight-Amethyst Familiar Cat Paw with Starry Toe Beans
 * - Hover clickable: Transforms completely into a Playful Pointing Cat-Hand Finger (extended single index paw-finger!)
 * - Click: Playful "boop!" sparkle burst
 * - Drag: Clutching Cat Paw grabbing a glowing golden mana yarn-orb
 */
function WitchPawSvg({
  hovering,
  pressed,
  dragging,
  dragTilt,
  clickBurst,
  scale,
}: CursorSkinRenderProps) {
  const uid = useId().replace(/:/g, '');
  const furGrad = `orias-cur-paw-${uid}`;
  const px = Math.round(38 * scale);

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 38 38"
      fill="none"
      aria-hidden="true"
      className="overflow-visible drop-shadow-[0_4px_9px_rgba(82,39,204,0.34)]"
      style={{
        transform: `scale(${pressed && !dragging ? '1.1, 0.85' : 1}) rotate(${dragging ? dragTilt * 0.55 : hovering ? 0 : -12}deg)`,
        transformOrigin: '13px 6px',
        transition: dragging ? 'transform 60ms linear' : 'transform 160ms cubic-bezier(0.22, 1.45, 0.36, 1)',
      }}
    >
      <defs>
        <linearGradient id={furGrad} x1="6" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D4AFF" />
          <stop offset="55%" stopColor="#3B189F" />
          <stop offset="100%" stopColor="#1A1429" />
        </linearGradient>
      </defs>

      {clickBurst > 0 && (
        <g key={`paw-boop-${clickBurst}`} className="orias-ctx-portal-burst" style={{ transformOrigin: '13px 6px' }}>
          <path d="M13 -2 L14.5 2 L18.5 3.5 L14.5 5 L13 9 L11.5 5 L7.5 3.5 L11.5 2 Z" fill="#FFD426" />
          <circle cx="4" cy="10" r="2.2" fill="#93D2FF" />
          <circle cx="24" cy="9" r="2" fill="#FFD426" />
        </g>
      )}

      {dragging ? (
        /* DRAG MORPH: Clutching Cat Paw Grabbing a Glowing Mana Orb */
        <g>
          <circle cx="15" cy="11" r="5.5" fill="#FFD426" stroke="#1A1429" strokeWidth="1.5" />
          <circle cx="13.5" cy="9.5" r="1.5" fill="#FFFFFF" opacity="0.9" />
          <path
            d="M 8 19 C 8 13.5, 12 11.5, 16.5 11.5 C 22 11.5, 26.5 14.5, 27 20.5 C 27.5 26, 23 30.5, 17 30.5 C 11.5 30.5, 8 25.5, 8 19 Z"
            fill={`url(#${furGrad})`}
            stroke="#1A1429"
            strokeWidth="1.85"
          />
          <path d="M 11.5 14.5 L 13 11.2 M 16.5 13.5 L 17 10.2 M 21.5 14.8 L 21 11.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="17.5" cy="22.5" r="3.4" fill="#93D2FF" />
        </g>
      ) : hovering ? (
        /* HOVER MORPH: Playful Pointing Cat-Familiar Finger Hand! */
        <g>
          <path
            d="M 11 4.2 C 11 2, 15.2 2, 15.2 4.2 L 15.2 14 C 16.4 12.6, 19.6 13, 19.8 15.4 L 19.8 16 C 21 14.8, 24.2 15.5, 24.2 18.2 L 24 23.6 C 23.8 27.8, 20.6 30.8, 16.4 30.8 C 11.6 30.8, 8.6 27.6, 8 23.2 L 6.4 18.4 C 5.8 16, 8 14.2, 10 15.8 L 11 16.6 Z"
            fill={`url(#${furGrad})`}
            stroke="#1A1429"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Glowing Citrine Toe-Bean Fingertip */}
          <ellipse cx="13.1" cy="5.6" rx="1.6" ry="2.2" fill="#FFD426" />
          {/* Cute Pink-Gold Heart Bean on Palm */}
          <circle cx="16.2" cy="23.5" r="3.2" fill="#FFD426" />
          {/* Cat-Ear Golden Collar Cuff */}
          <path d="M 9.5 30 L 11.2 27.4 L 13.5 29.8 L 19.5 29.8 L 21.8 27.4 L 23.5 30 L 23.5 33.4 L 9.5 33.4 Z" fill="#93D2FF" stroke="#1A1429" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="16.5" cy="31.5" r="1.4" fill="#FFD426" />
        </g>
      ) : (
        /* IDLE: Cozy Midnight-Amethyst Cat Paw */
        <g>
          <path
            d="M 10.5 17.5 C 10.5 13, 14.5 11, 18.8 11 C 23.5 11, 27.8 14.2, 27.8 19.8 C 27.8 25.6, 23.8 29.8, 18.4 29.8 C 12.8 29.8, 10.5 24.5, 10.5 17.5 Z"
            fill={`url(#${furGrad})`}
            stroke="#1A1429"
            strokeWidth="1.85"
          />
          <ellipse cx="11.5" cy="11.8" rx="3.4" ry="4.2" transform="rotate(-22 11.5 11.8)" fill={`url(#${furGrad})`} stroke="#1A1429" strokeWidth="1.6" />
          <ellipse cx="17.8" cy="9.2" rx="3.7" ry="4.5" fill={`url(#${furGrad})`} stroke="#1A1429" strokeWidth="1.65" />
          <ellipse cx="24.5" cy="11.8" rx="3.4" ry="4.2" transform="rotate(22 24.5 11.8)" fill={`url(#${furGrad})`} stroke="#1A1429" strokeWidth="1.6" />
          <circle cx="11.4" cy="11.6" r="1.6" fill="#93D2FF" />
          <circle cx="17.8" cy="9" r="2" fill="#FFD426" />
          <circle cx="24.5" cy="11.6" r="1.6" fill="#93D2FF" />
          <path d="M 18.4 17.4 C 21 17.4, 22.8 19.6, 22.4 22.2 C 22 24.4, 20.4 25.4, 18.4 25.4 C 16.4 25.4, 14.8 24.4, 14.4 22.2 C 14 19.6, 15.8 17.4, 18.4 17.4 Z" fill="#FFD426" />
          <circle cx="17" cy="20.4" r="1.1" fill="#FFFFFF" opacity="0.85" />
        </g>
      )}
    </svg>
  );
}

export const WitchPawSkin: CursorSkinStyleModule = {
  hotspotX: 13,
  hotspotY: 6,
  size: 38,
  render: (props) => <WitchPawSvg {...props} />,
};
