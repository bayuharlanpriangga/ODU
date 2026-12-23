import type { ReactNode } from 'react';
import { useOptionalOriasInterpretation } from '../../../../lib/context/OriasInterpretationContext';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';

export const ASTROLOGY_CARD_SHELL = {
  rim: 'linear-gradient(135deg, #6A3EE6 0%, #49A6F2 48%, #FFD426 100%)',
  surface:
    'linear-gradient(172deg, #FFFFFF 0%, #FAF8FF 52%, #F3F8FF 88%, #FFFDF5 100%)',
  shadow:
    '0 6px 0 rgba(196, 184, 240, 0.72), 0 18px 34px -22px rgba(64, 34, 152, 0.28)',
  subCardShadow: '0 3.5px 0 rgba(218, 208, 246, 0.68)',
  medallionBg: 'linear-gradient(155deg, #FFFFFF 0%, #F2ECFF 100%)',
  medallionBorder: '#CFC0F8',
  medallionShadow:
    '0 4px 0 rgba(196, 182, 244, 0.75), inset 0 2px 0 rgba(255,255,255,0.96)',
} as const;

export function AstrologySparkle({
  cx = 8,
  cy = 8,
  r = 6,
  fill = '#FFD426',
  stroke = '#D99B00',
}: {
  cx?: number;
  cy?: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const k = r * 0.34;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + k * 0.6} ${cy - k * 0.6} ${cx + r} ${cy}`,
    `Q ${cx + k * 0.6} ${cy + k * 0.6} ${cx} ${cy + r}`,
    `Q ${cx - k * 0.6} ${cy + k * 0.6} ${cx - r} ${cy}`,
    `Q ${cx - k * 0.6} ${cy - k * 0.6} ${cx} ${cy - r} Z`,
  ].join(' ');
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth="0.85"
      strokeLinejoin="round"
    />
  );
}

export function AstrologyCloud({
  x = 0,
  y = 0,
  scale = 1,
  shade = '#EAE3FD',
  stroke = '#CFC0F8',
}: {
  x?: number;
  y?: number;
  scale?: number;
  shade?: string;
  stroke?: string;
}) {
  const d =
    'M 10 22 H 44 C 49 22 52 18.8 52 14.8 C 52 10.9 49 8 45.2 7.6 C 43.8 3.2 39.6 0.5 34.8 0.5 C 30.5 0.5 26.8 2.8 25 6.2 C 23.4 5.2 21.5 4.7 19.6 4.7 C 15 4.7 11.2 8.2 10.8 12.6 C 7 13.1 4.4 16 4.4 19.3 C 4.4 21.1 6.7 22 10 22 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={d} transform="translate(0 2.2)" fill={shade} />
      <path d={d} fill="#FFFFFF" stroke={stroke} strokeWidth="1.45" strokeLinejoin="round" />
      <path
        d="M 30 4.8 C 32.5 3.3 36.2 3.3 38.6 4.8"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

export function AstrologyMoonCharm({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M 15 2.5 A 12 12 0 1 0 25 20 A 9.2 9.2 0 1 1 15 2.5 Z"
        transform="translate(0 2)"
        fill="#E8C65B"
        opacity="0.55"
      />
      <path
        d="M 15 2.5 A 12 12 0 1 0 25 20 A 9.2 9.2 0 1 1 15 2.5 Z"
        fill="#FFF3BF"
        stroke="#D99B00"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="M 8.8 10 C 7.8 13 8.2 16 10 18.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
      <AstrologySparkle cx={24} cy={6} r={3.6} />
    </g>
  );
}

export function AstrologySaturnCharm({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse
        cx="16"
        cy="14"
        rx="19"
        ry="5.8"
        transform="rotate(-17 16 14)"
        stroke="#7DC5FA"
        strokeWidth="2.8"
        fill="none"
        opacity="0.72"
      />
      <circle cx="16" cy="15.8" r="9" fill="#D5C8FA" opacity="0.65" />
      <circle cx="16" cy="14" r="9" fill="#F2ECFF" stroke="#7C5AF0" strokeWidth="1.4" />
      <path d="M 11.5 10.5 A 5 5 0 0 1 17.5 9.2" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M 1.5 19.2 C 8 22 22 17.5 30.5 9.6" stroke="#49A6F2" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

export function AstrologySunCharm({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="16" cy="17.8" r="8.8" fill="#E8C65B" opacity="0.55" />
      <circle cx="16" cy="16" r="8.8" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.45" />
      <circle cx="16" cy="16" r="3.4" fill="#FFD426" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={(16 + Math.cos(rad) * 11.2).toFixed(1)}
            y1={(16 + Math.sin(rad) * 11.2).toFixed(1)}
            x2={(16 + Math.cos(rad) * 13.8).toFixed(1)}
            y2={(16 + Math.sin(rad) * 13.8).toFixed(1)}
            stroke="#D99B00"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

export function AstrologyClayIconBox({
  sizeClass = 'w-10 h-10 rounded-[14px]',
  children,
}: {
  sizeClass?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`relative shrink-0 inline-flex items-center justify-center border-[1.75px] ${sizeClass}`}
      style={{
        background: ASTROLOGY_CARD_SHELL.medallionBg,
        borderColor: ASTROLOGY_CARD_SHELL.medallionBorder,
        boxShadow: ASTROLOGY_CARD_SHELL.medallionShadow,
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-2 h-1.5 w-3.5 rounded-full bg-white/90"
      />
      {children}
    </span>
  );
}

export function useAstrologyInspectProps(item?: OriasInterpretationItem) {
  const ctx = useOptionalOriasInterpretation();
  if (!ctx || !item) {
    return {
      inspecting: false,
      props: {} as Record<string, unknown>,
    };
  }
  return {
    inspecting: ctx.inspecting,
    props: ctx.getTargetProps(item),
  };
}
