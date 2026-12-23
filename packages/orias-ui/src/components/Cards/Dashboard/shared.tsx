import type { CSSProperties } from 'react';

/**
 * Canonical Orias Prism Shell Tokens shared by all 8 Dashboard Cards.
 * Guarantees 100% visual cohesion (signature Amethyst -> Ice -> subtle Citrine rim
 * over a serene pearl-lavender-ice melt) when multiple dashboard cards are placed
 * side-by-side, leaving semantic color signaling cleanly to OriasBadge & data meters.
 */
export const ORIAS_DASHBOARD_SHELL = {
  rim: 'linear-gradient(135deg, rgba(124,90,240,0.44) 0%, rgba(73,166,242,0.52) 54%, rgba(255,212,38,0.52) 100%)',
  dormantRim:
    'linear-gradient(135deg, rgba(167,139,250,0.3) 0%, rgba(147,197,253,0.36) 100%)',
  shadow:
    '0 6px 0 rgba(82,39,204,0.09), 0 20px 42px -24px rgba(82,39,204,0.26)',
  compactShadow:
    '0 4px 0 rgba(82,39,204,0.09), 0 16px 30px -18px rgba(82,39,204,0.24)',
  dormantShadow: '0 4px 0 rgba(124,90,240,0.1)',
  surfaceMelt: 'linear-gradient(180deg, #F5F1FF 0%, #F7FAFF 28%, #FFFFFF 60%)',
  dormantSurfaceMelt:
    'linear-gradient(180deg, #F6F5FB 0%, #FAFBFD 30%, #FFFFFF 60%)',
  statSurface: 'linear-gradient(162deg, #F6F2FF 0%, #F9FBFF 42%, #FFFFFF 100%)',
  medallionBg: 'linear-gradient(135deg, #F4EFFF 0%, #EEF6FF 100%)',
  medallionBorder: '#D4C5FC',
  footerBg: '#FAF9FF',
  footerBorder: '#EAE6F8',
} as const;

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
