import { useId } from 'react';
import type { CursorSkinRenderProps, CursorSkinStyleModule } from './shared';

/**
 * AstralKey — Full Shape-Shifting Enchanted Skeleton Key
 * - Idle: Ornate Golden Skeleton Key with Amethyst Jewel Bow
 * - Hover clickable: Transforms completely into an Open Winged Crystal Magic Padlock!
 * - Click: Golden unlock burst shockwave
 * - Drag: Horizontal traction pull-key
 */
function AstralKeySvg({
  hovering,
  pressed,
  dragging,
  dragTilt,
  clickBurst,
  scale,
}: CursorSkinRenderProps) {
  const uid = useId().replace(/:/g, '');
  const keyGrad = `orias-cur-key-${uid}`;
  const gemGrad = `orias-cur-key-gem-${uid}`;
  const px = Math.round(40 * scale);
  const angle = dragging ? dragTilt * 0.65 - 20 : pressed ? 28 : 0;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      className="overflow-visible drop-shadow-[0_4px_9px_rgba(82,39,204,0.34)]"
      style={{
        transform: `scale(${pressed && !dragging ? 0.9 : 1}) rotate(${angle}deg)`,
        transformOrigin: '8px 8px',
        transition: dragging ? 'transform 60ms linear' : 'transform 180ms cubic-bezier(0.22, 1.4, 0.36, 1)',
      }}
    >
      <defs>
        <linearGradient id={keyGrad} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7B2" />
          <stop offset="50%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <radialGradient id={gemGrad} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#93D2FF" />
          <stop offset="65%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#24105E" />
        </radialGradient>
      </defs>

      {clickBurst > 0 && (
        <g key={`key-unlock-${clickBurst}`} className="orias-ctx-portal-burst" style={{ transformOrigin: '14px 14px' }}>
          <circle cx="14" cy="14" r="11" stroke="#FFD426" strokeWidth="2.4" />
          <circle cx="14" cy="14" r="6" stroke="#93D2FF" strokeWidth="1.6" strokeDasharray="3 2" />
        </g>
      )}

      {hovering && !dragging ? (
        /* HOVER MORPH: Transforms into an Unlocked Winged Crystal Padlock! */
        <g>
          {/* Left & Right Miniature Fairy Wings */}
          <path d="M 7 18 C 1 13, 1 22, 7 24 Z" fill="#93D2FF" stroke="#1A1429" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M 27 18 C 33 13, 33 22, 27 24 Z" fill="#93D2FF" stroke="#1A1429" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Open Popped Padlock Shackle */}
          <path
            d="M 11.5 14 L 11.5 9.2 C 11.5 5.6, 14 3.4, 17 3.4 C 20 3.4, 22.5 5.6, 22.5 9.2"
            stroke="#FFD426"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M 11.5 14 L 11.5 9.2 C 11.5 5.6, 14 3.4, 17 3.4 C 20 3.4, 22.5 5.6, 22.5 9.2"
            stroke="#1A1429"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Sculpted Amethyst-Gold Padlock Body */}
          <rect x="7" y="13.5" width="20" height="17" rx="6" fill={`url(#${gemGrad})`} stroke="#1A1429" strokeWidth="1.85" />
          {/* Glowing Golden Star Keyhole */}
          <circle cx="17" cy="20.2" r="2.5" fill="#FFD426" />
          <path d="M 17 21.8 L 15.2 26.8 L 18.8 26.8 Z" fill="#FFD426" />
        </g>
      ) : (
        /* IDLE & DRAG: Ornate Enchanted Skeleton Key */
        <g>
          {dragging && (
            <path d="M 18 8 L 22 4 M 8 18 L 4 22" stroke="#49A6F2" strokeWidth="2.2" strokeLinecap="round" />
          )}
          <path d="M 5 5 L 24 24" stroke="#1A1429" strokeWidth="6.2" strokeLinecap="round" />
          <path d="M 5 5 L 24 24" stroke={`url(#${keyGrad})`} strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M 9.5 9.5 L 5.5 13.5 L 7.8 15.8 L 11.8 11.8 M 13.5 13.5 L 10.6 16.4 L 12.6 18.4 L 15.5 15.5"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <circle cx="28.5" cy="28.5" r="8.4" fill={`url(#${keyGrad})`} stroke="#1A1429" strokeWidth="1.8" />
          <circle cx="28.5" cy="28.5" r="4.6" fill={`url(#${gemGrad})`} stroke="#1A1429" strokeWidth="1.3" />
          <path d="M 28.5 25.4 L 29.4 27.6 L 31.6 28.5 L 29.4 29.4 L 28.5 31.6 L 27.6 29.4 L 25.4 28.5 L 27.6 27.6 Z" fill="#FFFFFF" opacity="0.92" />
        </g>
      )}
    </svg>
  );
}

export const AstralKeySkin: CursorSkinStyleModule = {
  hotspotX: 6,
  hotspotY: 6,
  size: 40,
  render: (props) => <AstralKeySvg {...props} />,
};
