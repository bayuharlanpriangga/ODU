import { useId } from 'react';
import type { CursorSkinRenderProps, CursorSkinStyleModule } from './shared';

/**
 * PrismArrow — Everyday Faceted Orias Crystal Pointer with True OS-Inspired Morphs
 * - Idle: Razor-sharp 4-color Orias faceted crystal arrow
 * - Hover clickable: Morphs into a sculpted Porcelain Witch-Glove Pointing Hand (like OS pointer finger!)
 * - Click: Crisp finger/tip tap + expanding diamond prism ripple
 * - Drag: Morphs into a clutching Witch-Glove Grabbing Hand with glowing grip lines
 */
function PrismArrowSvg({
  hovering,
  pressed,
  dragging,
  dragTilt,
  clickBurst,
  scale,
}: CursorSkinRenderProps) {
  const uid = useId().replace(/:/g, '');
  const bodyGrad = `orias-cur-arrow-b-${uid}`;
  const facetGrad = `orias-cur-arrow-f-${uid}`;
  const cuffGrad = `orias-cur-cuff-${uid}`;
  const px = Math.round(34 * scale);

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="overflow-visible drop-shadow-[0_4px_8px_rgba(82,39,204,0.34)]"
      style={{
        transform: `scale(${pressed && !dragging ? 0.88 : 1}) rotate(${dragging ? dragTilt * 0.45 : 0}deg)`,
        transformOrigin: '5px 4px',
        transition: dragging ? 'transform 60ms linear' : 'transform 150ms cubic-bezier(0.22, 1.35, 0.36, 1)',
      }}
    >
      <defs>
        <linearGradient id={bodyGrad} x1="4" y1="3" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93D2FF" />
          <stop offset="46%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#2A116B" />
        </linearGradient>
        <linearGradient id={facetGrad} x1="4" y1="3" x2="22" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#93D2FF" />
        </linearGradient>
        <linearGradient id={cuffGrad} x1="8" y1="24" x2="28" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D4AFF" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>
      </defs>

      {/* Click Signature: Diamond Prism Ripple */}
      {clickBurst > 0 && (
        <polygon
          key={`arrow-rip-${clickBurst}`}
          points="7,0 14,7 7,14 0,7"
          stroke="#49A6F2"
          strokeWidth="2.2"
          fill="#FFD426"
          fillOpacity="0.22"
          className="orias-ctx-portal-burst"
          style={{ transformOrigin: '7px 7px' }}
        />
      )}

      {dragging ? (
        /* DRAG MORPH: Clutching Porcelain Witch-Glove Grabbing Hand */
        <g>
          <path
            d="M 10 13 C 10 10.5, 13.5 10.5, 14 13 L 14 11.5 C 14 9.2, 17.5 9.2, 18 11.8 L 18 12.2 C 18.2 9.8, 21.8 9.8, 22 12.6 L 22 14 C 22.5 11.8, 25.8 12.2, 25.6 15.2 L 25 22.8 C 24.6 26.6, 21.6 29, 17.6 29 C 13.2 29, 9.8 26.2, 8.8 22.2 L 7.4 17.5 C 6.8 15.2, 8.6 13.6, 10 15 Z"
            fill="#FFFFFF"
            stroke="#1A1429"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Amethyst Enchanted Cuff with Golden Star Button */}
          <rect x="10.5" y="27.2" width="14" height="5.2" rx="2.6" fill={`url(#${cuffGrad})`} stroke="#1A1429" strokeWidth="1.6" />
          <circle cx="17.5" cy="29.8" r="1.5" fill="#FFD426" />
          {/* Glowing Traction Arcs */}
          <path d="M 4 11 L 6.5 13 M 28.5 11 L 26 13" stroke="#FFD426" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : hovering ? (
        /* HOVER CLICKABLE MORPH: Sculpted Porcelain Witch-Glove Pointing Index Finger! */
        <g>
          <path
            d="M 10.5 3.2 C 10.5 1.6, 13.8 1.6, 13.8 3.2 L 13.8 13.2 C 14.5 11.6, 17.4 11.8, 17.5 14 L 17.5 14.6 C 18.3 13, 21.1 13.3, 21.2 15.4 L 21.2 16.2 C 22 14.8, 24.6 15.3, 24.5 17.6 L 24 23.4 C 23.6 27, 20.8 29.2, 16.8 29.2 C 12.4 29.2, 9.4 26.4, 8.2 22.8 L 5.6 17.8 C 4.6 15.8, 6.6 13.8, 8.6 15.2 L 10.5 16.8 Z"
            fill="#FFFFFF"
            stroke="#1A1429"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Glowing Citrine Tip Highlight on Index Finger */}
          <circle cx="12.1" cy="4.2" r="2.1" fill="#FFD426" opacity="0.85" />
          {/* Royal Amethyst Witch Glove Cuff */}
          <rect x="9.8" y="27.2" width="13.8" height="5.2" rx="2.6" fill={`url(#${cuffGrad})`} stroke="#1A1429" strokeWidth="1.6" />
          <path
            d="M 16.7 27.6 L 17.3 29.2 L 18.9 29.8 L 17.3 30.4 L 16.7 32 L 16.1 30.4 L 14.5 29.8 L 16.1 29.2 Z"
            fill="#FFD426"
          />
        </g>
      ) : (
        /* IDLE: Sharp Faceted 4-Color Orias Crystal Pointer Arrow */
        <g>
          <path
            d="M 4.5 3.5 L 27.5 15.2 L 17.6 18.8 L 13.8 29 Z"
            fill={`url(#${bodyGrad})`}
            stroke="#1A1429"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M 5.2 4.3 L 26 14.9 L 16.5 17.2 Z" fill={`url(#${facetGrad})`} fillOpacity="0.65" />
          <line x1="5.4" y1="4.8" x2="17" y2="18" stroke="#FFFFFF" strokeWidth="1.25" strokeOpacity="0.85" />
          <path
            d="M 26 21.5 L 27.1 24.4 L 30 25.5 L 27.1 26.6 L 26 29.5 L 24.9 26.6 L 22 25.5 L 24.9 24.4 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}

export const PrismArrowSkin: CursorSkinStyleModule = {
  hotspotX: 7,
  hotspotY: 4,
  size: 34,
  render: (props) => <PrismArrowSvg {...props} />,
};
