import type { ReactNode } from 'react';

/**
 * Canonical Orias Prism Shell Tokens shared by all 8 Dashboard Cards.
 * Unified pearl-lavender-ice aesthetic with chunky playful 3D tactile cushion lips
 * — 100% static, crisp, and harmonious side-by-side.
 */
export const ORIAS_DASHBOARD_SHELL = {
  rim: 'linear-gradient(135deg, #C7B6F8 0%, #8ED0FA 52%, #F5DE85 100%)',
  dormantRim: 'linear-gradient(135deg, #D8D1F2 0%, #C8DFF6 100%)',
  shadow:
    '0 7px 0 rgba(202, 190, 240, 0.62), 0 22px 44px -22px rgba(64, 34, 152, 0.28)',
  compactShadow:
    '0 5px 0 rgba(202, 190, 240, 0.58), 0 18px 32px -18px rgba(64, 34, 152, 0.24)',
  dormantShadow: '0 5px 0 rgba(196, 188, 224, 0.48)',
  surfaceMelt: 'linear-gradient(172deg, #FBF9FF 0%, #F7FAFF 34%, #FFFFFF 72%)',
  dormantSurfaceMelt:
    'linear-gradient(172deg, #F7F6FB 0%, #FAFBFD 36%, #FFFFFF 72%)',
  statSurface: 'linear-gradient(166deg, #FAF8FF 0%, #F6FAFF 45%, #FFFFFF 100%)',
  medallionBg: 'linear-gradient(155deg, #FFFFFF 0%, #F2ECFF 100%)',
  medallionBorder: '#CFC0F8',
  footerBg: '#FAF8FF',
  footerBorder: '#E7E0FA',
} as const;

/** Plump rounded 4-point Orias sparkle star */
export function StarFourIcon({
  size = 12,
  fill = '#FFD426',
  stroke = '#D99B00',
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
        d="M8 0.8 Q9.6 6.4 15.2 8 Q9.6 9.6 8 15.2 Q6.4 9.6 0.8 8 Q6.4 6.4 8 0.8 Z"
        fill={fill}
        stroke={stroke === 'none' ? undefined : stroke}
        strokeWidth={stroke === 'none' ? undefined : '0.9'}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Chunky 3D glossy storybook mini cloud primitive for Dashboard cards */
export function DashboardCloudCharm({
  x = 0,
  y = 0,
  scale = 1,
  fill = '#FFFFFF',
  shade = '#EAE3FD',
  stroke = '#CFC0F8',
  opacity = 0.96,
}: {
  x?: number;
  y?: number;
  scale?: number;
  fill?: string;
  shade?: string;
  stroke?: string;
  opacity?: number;
}) {
  const d =
    'M 10 22 H 44 C 49 22 52 18.8 52 14.8 C 52 10.9 49 8 45.2 7.6 C 43.8 3.2 39.6 0.5 34.8 0.5 C 30.5 0.5 26.8 2.8 25 6.2 C 23.4 5.2 21.5 4.7 19.6 4.7 C 15 4.7 11.2 8.2 10.8 12.6 C 7 13.1 4.4 16 4.4 19.3 C 4.4 21.1 6.7 22 10 22 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path d={d} transform="translate(0 2.2)" fill={shade} />
      <path d={d} fill={fill} stroke={stroke} strokeWidth="1.45" strokeLinejoin="round" />
      <path
        d="M 30 4.8 C 32.5 3.3 36.2 3.3 38.6 4.8"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.95"
      />
    </g>
  );
}

/** Tactile 3D glossy clay icon medallion with specular white pills and plump cushion lip */
export function TactileClayMedallion({
  sizeClass = 'w-10 h-10 rounded-[14px]',
  bg = ORIAS_DASHBOARD_SHELL.medallionBg,
  border = ORIAS_DASHBOARD_SHELL.medallionBorder,
  lipShadow = '0 4px 0 rgba(196, 182, 244, 0.72), inset 0 2px 0 rgba(255,255,255,0.96)',
  sparkle = false,
  className = '',
  children,
}: {
  sizeClass?: string;
  bg?: string;
  border?: string;
  lipShadow?: string;
  sparkle?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`relative shrink-0 inline-flex items-center justify-center border-[1.75px] ${sizeClass} ${className}`}
      style={{
        background: bg,
        borderColor: border,
        boxShadow: lipShadow,
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-2 h-1.5 w-3.5 rounded-full bg-white/90"
      />
      {children}
      {sparkle && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -right-1.5"
        >
          <StarFourIcon size={12} fill="#FFD426" stroke="#D99B00" />
        </span>
      )}
    </span>
  );
}
