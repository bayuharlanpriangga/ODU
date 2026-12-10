import { useId } from 'react';
import type { CursorSkinRenderProps, CursorSkinStyleModule } from './shared';

/**
 * ArchmageWand — Full Shape-Shifting Star Wand
 * - Idle: Angled Royal-Amethyst Witch Wand tipped with a Citrine Wishing Star
 * - Hover clickable: Transforms into a Radiant Blooming 8-Point Archmage Casting Seal!
 * - Click: Crisp spell-seal flash burst
 * - Drag: Sweeping Magic Lasso Comet Staff
 */
function ArchmageWandSvg({
  hovering,
  pressed,
  dragging,
  dragTilt,
  clickBurst,
  scale,
}: CursorSkinRenderProps) {
  const uid = useId().replace(/:/g, '');
  const handleGrad = `orias-cur-wand-h-${uid}`;
  const starGrad = `orias-cur-wand-s-${uid}`;
  const px = Math.round(40 * scale);
  const angle = dragging ? dragTilt * 0.85 - 12 : pressed ? -18 : 0;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      className="overflow-visible drop-shadow-[0_4px_9px_rgba(82,39,204,0.34)]"
      style={{
        transform: `scale(${pressed && !dragging ? 0.88 : 1}) rotate(${angle}deg)`,
        transformOrigin: '9px 9px',
        transition: dragging ? 'transform 60ms linear' : 'transform 170ms cubic-bezier(0.22, 1.4, 0.36, 1)',
      }}
    >
      <defs>
        <linearGradient id={handleGrad} x1="12" y1="12" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9B82FF" />
          <stop offset="52%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#24105E" />
        </linearGradient>
        <linearGradient id={starGrad} x1="2" y1="2" x2="18" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFCE0" />
          <stop offset="50%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {clickBurst > 0 && (
        <g key={`wand-zap-${clickBurst}`} className="orias-ctx-portal-burst" style={{ transformOrigin: '9px 9px' }}>
          <circle cx="9" cy="9" r="11" stroke="#FFD426" strokeWidth="2.4" strokeDasharray="3 3" />
          <path d="M9 -3 L9 1 M9 17 L9 21 M-3 9 L1 9 M17 9 L21 9" stroke="#49A6F2" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {hovering && !dragging ? (
        /* HOVER MORPH: Transforms into an Open Archmage Casting Star-Mandala Emblem! */
        <g>
          <g className="orias-icon-spin" style={{ transformOrigin: '13px 13px', animationDuration: '5s' }}>
            <circle cx="13" cy="13" r="11.2" fill="#5227CC" fillOpacity="0.16" stroke="#5227CC" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx="13" cy="1.8" r="2" fill="#FFD426" stroke="#1A1429" strokeWidth="0.9" />
            <circle cx="24.2" cy="13" r="1.8" fill="#93D2FF" stroke="#1A1429" strokeWidth="0.9" />
            <circle cx="13" cy="24.2" r="2" fill="#FFD426" stroke="#1A1429" strokeWidth="0.9" />
            <circle cx="1.8" cy="13" r="1.8" fill="#93D2FF" stroke="#1A1429" strokeWidth="0.9" />
          </g>
          <path
            d="M 13 3.2 L 15.6 10.4 L 22.8 13 L 15.6 15.6 L 13 22.8 L 10.4 15.6 L 3.2 13 L 10.4 10.4 Z"
            fill={`url(#${starGrad})`}
            stroke="#1A1429"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="13" r="2.2" fill="#FFFFFF" />
        </g>
      ) : (
        /* IDLE & DRAG: Classic Witch Star Wand + Lasso Stream on Drag */
        <g>
          {dragging && (
            <path d="M 9 9 C 2 18, 14 28, 4 36" stroke="#49A6F2" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
          )}
          <path
            d="M 12.6 12.6 L 35.8 33 C 37.2 34.2, 37.2 36.2, 35.9 37.5 C 34.6 38.8, 32.6 38.8, 31.4 37.4 L 11 14.2 Z"
            fill={`url(#${handleGrad})`}
            stroke="#1A1429"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M 18 22 L 22 18 M 23.4 27.6 L 27.4 23.6 M 28.8 33.2 L 32.4 29.6" stroke="#FFD426" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M 9.5 1.8 L 11.8 6.4 L 17 7.1 L 13.2 10.7 L 14.1 15.8 L 9.5 13.4 L 4.9 15.8 L 5.8 10.7 L 2 7.1 L 7.2 6.4 Z"
            fill={`url(#${starGrad})`}
            stroke="#1A1429"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="8.3" cy="7.9" r="1.3" fill="#FFFFFF" opacity="0.94" />
        </g>
      )}
    </svg>
  );
}

export const ArchmageWandSkin: CursorSkinStyleModule = {
  hotspotX: 9,
  hotspotY: 9,
  size: 40,
  render: (props) => <ArchmageWandSvg {...props} />,
};
