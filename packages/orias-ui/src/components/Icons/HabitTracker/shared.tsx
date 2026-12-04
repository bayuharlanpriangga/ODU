import type { ReactNode } from 'react';

export interface HabitArtProps {
  uid: string;
  animated: boolean;
}

/** Crisp 4-point Orias magical sparkle charm accent */
export function CharmStar({
  cx,
  cy,
  r = 4.5,
  fill = '#FFD426',
  stroke = '#1E1148',
  strokeWidth = 1.2,
  className,
}: {
  cx: number | string;
  cy: number | string;
  r?: number | string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number | string;
  className?: string;
}): ReactNode {
  const ncx = Number(cx);
  const ncy = Number(cy);
  const nr = Number(r);
  const inner = nr * 0.34;
  const d = [
    `M ${ncx} ${ncy - nr}`,
    `Q ${ncx + inner * 0.45} ${ncy - inner * 0.45} ${ncx + nr} ${ncy}`,
    `Q ${ncx + inner * 0.45} ${ncy + inner * 0.45} ${ncx} ${ncy + nr}`,
    `Q ${ncx - inner * 0.45} ${ncy + inner * 0.45} ${ncx - nr} ${ncy}`,
    `Q ${ncx - inner * 0.45} ${ncy - inner * 0.45} ${ncx} ${ncy - nr} Z`,
  ].join(' ');
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className={className}
    />
  );
}
