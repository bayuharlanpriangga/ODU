/**
 * Shared studio-grade vector primitives for Orias Crystal Storybook MBTI Characters.
 * Canvas standard: viewBox="0 0 320 380"
 * Outline standard: crisp Orias Ink (#1A1429) with varied weights (2.3 outer / 1.5 inner / 1.1 detail).
 */

import type { CSSProperties } from 'react';

export const ORIAS_INK = '#1A1429';
export const ORIAS_INK_SOFT = '#2E1B66';

export interface MbtiArtProps {
  uid: string;
  emoteActive?: boolean;
}

/** Exact anatomical joint pivot in SVG viewBox (320x380) coordinates */
export function pivotStyle(x: number, y: number): CSSProperties {
  return {
    transformBox: 'view-box',
    transformOrigin: `${x}px ${y}px`,
  };
}

export function OriasSparkle({
  cx,
  cy,
  r = 8,
  fill = '#FFD426',
  stroke = '#C99200',
  strokeWidth = 1.1,
  className = '',
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
}) {
  const ir = r * 0.28;
  return (
    <path
      d={`M ${cx} ${cy - r} L ${cx + ir} ${cy - ir} L ${cx + r} ${cy} L ${cx + ir} ${cy + ir} L ${cx} ${cy + r} L ${cx - ir} ${cy + ir} L ${cx - r} ${cy} L ${cx - ir} ${cy - ir} Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className={className}
    />
  );
}

export function GroundShadow({
  cx = 160,
  cy = 348,
  rx = 72,
  ry = 13,
  tint = '#1A1429',
}: {
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  tint?: string;
}) {
  return (
    <g aria-hidden="true">
      <ellipse cx={cx} cy={cy} rx={rx * 1.12} ry={ry * 1.18} fill={tint} opacity="0.07" />
      <ellipse cx={cx} cy={cy} rx={rx * 0.78} ry={ry * 0.78} fill={tint} opacity="0.13" />
    </g>
  );
}
