import { useId } from 'react';
import type { CursorSkinRenderProps, CursorSkinStyleModule } from './shared';

/**
 * CrescentBroom — Full Shape-Shifting Witch Broomstick
 * - Idle: Playful Miniature Witch Broomstick & Crescent Moon
 * - Hover clickable: Transforms completely into a Jaunty Perky Mini Witch Hat + Star Charm!
 * - Click: Stardust cloud puff burst
 * - Drag: High-speed sweeping broomstick with twin wind-streak magic arcs
 */
function CrescentBroomSvg({
  hovering,
  pressed,
  dragging,
  dragTilt,
  clickBurst,
  scale,
}: CursorSkinRenderProps) {
  const uid = useId().replace(/:/g, '');
  const bristleGrad = `orias-cur-br-${uid}`;
  const hatGrad = `orias-cur-bhat-${uid}`;
  const px = Math.round(42 * scale);
  const angle = dragging ? dragTilt * 0.9 - 10 : pressed ? -16 : 0;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className="overflow-visible drop-shadow-[0_4px_9px_rgba(26,20,41,0.32)]"
      style={{
        transform: `scale(${pressed && !dragging ? 0.88 : 1}) rotate(${angle}deg)`,
        transformOrigin: '8px 8px',
        transition: dragging ? 'transform 60ms linear' : 'transform 165ms cubic-bezier(0.22, 1.4, 0.36, 1)',
      }}
    >
      <defs>
        <linearGradient id={bristleGrad} x1="20" y1="20" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE875" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={hatGrad} x1="6" y1="4" x2="32" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#24105E" />
        </linearGradient>
      </defs>

      {clickBurst > 0 && (
        <g key={`broom-puff-${clickBurst}`} className="orias-ctx-portal-burst" style={{ transformOrigin: '16px 16px' }}>
          <circle cx="16" cy="16" r="8" fill="#93D2FF" fillOpacity="0.45" />
          <circle cx="24" cy="10" r="4" fill="#FFD426" fillOpacity="0.85" />
          <circle cx="8" cy="22" r="3.5" fill="#C4B5FD" fillOpacity="0.85" />
        </g>
      )}

      {hovering && !dragging ? (
        /* HOVER MORPH: Transforms into a Jaunty Playful Witch Hat Pointing Right at the Target! */
        <g>
          {/* Wide Curving Hat Brim */}
          <path
            d="M 2 24.5 C 10 20, 28 20, 36 24.5 C 28 29.2, 10 29.2, 2 24.5 Z"
            fill={`url(#${hatGrad})`}
            stroke="#1A1429"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Pointed Crooked Witch Hat Cone Tipped Toward Top-Left */}
          <path
            d="M 10 22.8 C 11 14, 10 7, 5 3.5 C 9.5 3, 18.5 6.5, 24.5 14 L 27.5 22.8 Z"
            fill={`url(#${hatGrad})`}
            stroke="#1A1429"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Golden Ribbon Hatband + Sparkling Star Buckle */}
          <path d="M 10.6 21.5 C 16 19.6, 22 19.6, 27 21.5" stroke="#FFD426" strokeWidth="3.4" strokeLinecap="round" />
          <path
            d="M 19 15.5 L 20.5 19.3 L 24.3 20.8 L 20.5 22.3 L 19 26.1 L 17.5 22.3 L 13.7 20.8 L 17.5 19.3 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          {/* Tiny Star Hanging from Hat Tip */}
          <circle cx="5.2" cy="4.2" r="2.2" fill="#FFD426" stroke="#1A1429" strokeWidth="1" />
        </g>
      ) : (
        /* IDLE & DRAG: Miniature Witch Broomstick */
        <g>
          {dragging && (
            <g opacity="0.9">
              <path d="M 28 38 C 33 41, 39 40, 43 36" stroke="#93D2FF" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 36 26 C 41 29, 43 33, 42 38" stroke="#FFD426" strokeWidth="1.9" strokeLinecap="round" />
            </g>
          )}
          <path d="M 8.5 8.5 L 27.5 26.5" stroke="#1A1429" strokeWidth="5.6" strokeLinecap="round" />
          <path d="M 8.5 8.5 L 27.5 26.5" stroke="#7C5AF0" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M 25.5 22.5 L 39.8 30.8 L 36 33.5 L 38.2 37.6 L 33 35.8 L 30.6 40.2 L 22.4 25.8 Z"
            fill={`url(#${bristleGrad})`}
            stroke="#1A1429"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M 22 25.8 L 26.6 21.2" stroke="#5227CC" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M 22 25.8 L 26.6 21.2" stroke="#FFD426" strokeWidth="1.3" strokeLinecap="round" />
          <path
            d="M 11.4 3.4 C 6.4 3.4, 3.2 6.8, 3.8 11.2 C 4.4 15.2, 8.6 17.2, 12.6 15.4 C 9.2 15, 7.2 12.2, 7.6 9 C 7.9 6.5, 9.5 4.6, 11.4 3.4 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path d="M 14.8 5.6 L 15.8 8 L 18.2 9 L 15.8 10 L 14.8 12.4 L 13.8 10 L 11.4 9 L 13.8 8 Z" fill="#93D2FF" stroke="#1A1429" strokeWidth="0.75" />
        </g>
      )}
    </svg>
  );
}

export const CrescentBroomSkin: CursorSkinStyleModule = {
  hotspotX: 6,
  hotspotY: 6,
  size: 42,
  render: (props) => <CrescentBroomSvg {...props} />,
};
