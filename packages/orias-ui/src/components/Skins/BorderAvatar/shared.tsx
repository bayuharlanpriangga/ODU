import type { CSSProperties, ReactNode } from 'react';

export interface FrameArtProps {
  uid: string;
  animated: boolean;
}

/** Exact viewBox-centered pivot (74, 74) so spinning rings never drift off-center */
export const SPIN_CENTER: CSSProperties = {
  transformBox: 'view-box',
  transformOrigin: '74px 74px',
};

export function Star4({
  cx,
  cy,
  r,
  fill = '#FFD426',
  stroke = '#1A1429',
  strokeWidth = 1.25,
  className = '',
  style,
}: {
  cx: number;
  cy: number;
  r: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const inner = r * 0.34;
  const d = [
    `M ${cx} ${cy - r}`,
    `L ${cx + inner} ${cy - inner}`,
    `L ${cx + r} ${cy}`,
    `L ${cx + inner} ${cy + inner}`,
    `L ${cx} ${cy + r}`,
    `L ${cx - inner} ${cy + inner}`,
    `L ${cx - r} ${cy}`,
    `L ${cx - inner} ${cy - inner}`,
    'Z',
  ].join(' ');

  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className={className}
      style={style}
    />
  );
}

/** Shared thick 3-pass sculptural bezel ring (center 74,74; avatar edge r=50) */
export function ThickBezel({
  strokeUrl,
  outline = '#1E1148',
  width = 7.4,
  r = 53.2,
  innerGleam = '#FFFFFF',
}: {
  strokeUrl: string;
  outline?: string;
  width?: number;
  r?: number;
  innerGleam?: string;
}) {
  return (
    <>
      <circle cx="74" cy="74" r={r} fill="none" stroke={outline} strokeWidth={width + 2.8} />
      <circle cx="74" cy="74" r={r} fill="none" stroke={strokeUrl} strokeWidth={width} />
      <circle
        cx="74"
        cy="74"
        r={r - width * 0.36}
        fill="none"
        stroke={innerGleam}
        strokeWidth="1.4"
        strokeOpacity="0.88"
      />
      <circle
        cx="74"
        cy="74"
        r={r + width * 0.35}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.9"
        strokeOpacity="0.4"
      />
    </>
  );
}
