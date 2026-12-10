import { useId } from 'react';
import type { CursorSkinRenderProps, CursorSkinStyleModule } from './shared';

/**
 * StarlightQuill — Full Shape-Shifting Calligrapher's Quill
 * - Idle: Luminous Curved Feather Quill with Golden Nib
 * - Hover clickable: Transforms completely into an Upright Royal Wax-Seal Stamp poised to stamp!
 * - Click: Splashing golden ink droplets
 * - Drag: Sweeping calligraphy ribbon stroke
 */
function StarlightQuillSvg({
  hovering,
  pressed,
  dragging,
  dragTilt,
  clickBurst,
  scale,
}: CursorSkinRenderProps) {
  const uid = useId().replace(/:/g, '');
  const plumeGrad = `orias-cur-quill-${uid}`;
  const stampGrad = `orias-cur-stamp-${uid}`;
  const px = Math.round(40 * scale);
  const angle = dragging ? dragTilt * 0.7 - 16 : pressed ? -14 : 0;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      className="overflow-visible drop-shadow-[0_4px_9px_rgba(82,39,204,0.3)]"
      style={{
        transform: `scale(${pressed && !dragging ? 0.88 : 1}) rotate(${angle}deg)`,
        transformOrigin: '6px 6px',
        transition: dragging ? 'transform 60ms linear' : 'transform 165ms cubic-bezier(0.22, 1.35, 0.36, 1)',
      }}
    >
      <defs>
        <linearGradient id={plumeGrad} x1="8" y1="8" x2="38" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#93D2FF" />
          <stop offset="78%" stopColor="#7C5AF0" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
        <linearGradient id={stampGrad} x1="12" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B189F" />
        </linearGradient>
      </defs>

      {clickBurst > 0 && (
        <g key={`quill-ink-${clickBurst}`} className="orias-ctx-portal-burst" style={{ transformOrigin: '6px 6px' }}>
          <circle cx="6" cy="6" r="6" fill="#FFD426" fillOpacity="0.45" />
          <circle cx="-2" cy="2" r="2.2" fill="#5227CC" />
          <circle cx="2" cy="-3" r="2" fill="#FFD426" />
          <circle cx="12" cy="-1" r="1.8" fill="#49A6F2" />
        </g>
      )}

      {hovering && !dragging ? (
        /* HOVER MORPH: Transforms into an Upright Royal Wax-Seal Stamp Ready to Stamp! */
        <g>
          {/* Glowing Golden Stamp Base Ring */}
          <ellipse cx="14" cy="28.5" rx="10.5" ry="4.5" fill="#FFD426" stroke="#1A1429" strokeWidth="1.8" />
          {/* Sculpted Amethyst Stamp Handle Knob */}
          <path
            d="M 10.5 26.5 C 10.5 20, 9 16, 9 11.5 C 9 7.8, 11.2 5.5, 14 5.5 C 16.8 5.5, 19 7.8, 19 11.5 C 19 16, 17.5 20, 17.5 26.5 Z"
            fill={`url(#${stampGrad})`}
            stroke="#1A1429"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Golden Crown Star atop Stamp */}
          <path d="M 14 0.8 L 15.2 4 L 18.4 5.2 L 15.2 6.4 L 14 9.6 L 12.8 6.4 L 9.6 5.2 L 12.8 4 Z" fill="#FFD426" stroke="#1A1429" strokeWidth="0.9" />
          <path d="M 11.5 11.5 C 11.5 9.8, 12.5 8.8, 13.8 8.8" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        </g>
      ) : (
        /* IDLE & DRAG: Luminous Feather Quill */
        <g>
          {dragging && (
            <path d="M 4 4 C -4 14, 10 22, 0 32" stroke="#5227CC" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
          )}
          <path
            d="M 11 11 C 16.8 7.5, 27.5 9.8, 35.5 19.2 C 37.8 22, 38.2 26.5, 36.5 30 C 30.8 32, 22.5 29.4, 16 22.5 L 19.4 21 L 14.5 19.2 C 12 16, 10.6 13.4, 11 11 Z"
            fill={`url(#${plumeGrad})`}
            stroke="#1A1429"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M 9.6 9.6 C 17.8 15.6, 26.2 22.2, 35.2 28.6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
          <path d="M 3.5 3.5 L 13 8.8 L 8.8 13 Z" fill="#FFD426" stroke="#1A1429" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 28 6.5 L 29 9.2 L 31.7 10.2 L 29 11.2 L 28 13.9 L 27 11.2 L 24.3 10.2 L 27 9.2 Z" fill="#FFD426" stroke="#1A1429" strokeWidth="0.75" />
        </g>
      )}
    </svg>
  );
}

export const StarlightQuillSkin: CursorSkinStyleModule = {
  hotspotX: 5,
  hotspotY: 5,
  size: 40,
  render: (props) => <StarlightQuillSvg {...props} />,
};
