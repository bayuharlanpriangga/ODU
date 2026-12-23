import type { CSSProperties } from 'react';

export function StarFourIcon({
  size = 12,
  fill = '#FFD426',
  stroke,
  className = '',
}: {
  size?: number;
  fill?: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 0.8L9.85 6.15L15.2 8L9.85 9.85L8 15.2L6.15 9.85L0.8 8L6.15 6.15L8 0.8Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? '1' : undefined}
        strokeLinejoin="round"
      />
    </svg>
  );
}

const BURST_VECTORS: readonly { sx: string; sy: string; color: string; size: number }[] = [
  { sx: '-22px', sy: '-18px', color: '#FFD426', size: 11 },
  { sx: '24px', sy: '-16px', color: '#49A6F2', size: 10 },
  { sx: '-18px', sy: '18px', color: '#8B5CF6', size: 9 },
  { sx: '20px', sy: '16px', color: '#10B981', size: 10 },
];

export function SparkleBurstLayer({
  burstKey,
  className = 'top-3 right-3',
}: {
  burstKey: number;
  className?: string;
}) {
  if (burstKey <= 0) return null;
  return (
    <span
      key={burstKey}
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 ${className}`}
    >
      {BURST_VECTORS.map((v, i) => (
        <span
          key={i}
          className="orias-dash-spark-burst absolute left-0 top-0"
          style={
            {
              '--orias-sx': v.sx,
              '--orias-sy': v.sy,
            } as CSSProperties
          }
        >
          <StarFourIcon size={v.size} fill={v.color} />
        </span>
      ))}
    </span>
  );
}
