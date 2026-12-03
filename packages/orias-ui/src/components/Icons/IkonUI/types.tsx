import type { CSSProperties, ReactNode } from 'react';
import type { IconStyleVariant } from './OriasIcon';

export type OriasIconAppearance = 'morph' | 'broken-line' | 'solid-cutout';

export interface OriasIconPalette {
  stroke: string;
  accent: string;
  solidStart: string;
  solidEnd: string;
  solidAccent: string;
}

export const ORIAS_ICON_PALETTES: Record<IconStyleVariant, OriasIconPalette> = {
  'duotone-purple': {
    stroke: '#1E1538',
    accent: '#5227CC',
    solidStart: '#3B1899',
    solidEnd: '#6D42F5',
    solidAccent: '#FFD426',
  },
  'duotone-ice': {
    stroke: '#142038',
    accent: '#0A66C2',
    solidStart: '#0A549E',
    solidEnd: '#38A3F5',
    solidAccent: '#FFD426',
  },
  'citrine-accent': {
    stroke: '#261808',
    accent: '#D97706',
    solidStart: '#B45309',
    solidEnd: '#F59E0B',
    solidAccent: '#5227CC',
  },
  mono: {
    stroke: '#1A1429',
    accent: '#475569',
    solidStart: '#1A1429',
    solidEnd: '#3E355A',
    solidAccent: '#94A3B8',
  },
  inverse: {
    stroke: '#FFFFFF',
    accent: '#93D2FF',
    solidStart: '#FFFFFF',
    solidEnd: '#DCEBFF',
    solidAccent: '#FFD426',
  },
};

export interface IconRenderCtx {
  p: OriasIconPalette;
  sw: number;
  gradSolidId: string;
  maskId: string;
  showSolid: boolean;
  animKey: string;
}

export interface IconRenderResult {
  maskCutouts?: ReactNode;
  content: ReactNode;
}

export type IconGlyphFn = (ctx: IconRenderCtx) => IconRenderResult;

/** Crisp 4-point signature Orias star accent */
export function StarSpark({
  cx,
  cy,
  r = 2.1,
  color,
  className = '',
  style,
}: {
  cx: number;
  cy: number;
  r?: number;
  color: string;
  className?: string;
  style?: CSSProperties;
}) {
  const d = `M ${cx} ${cy - r} Q ${cx} ${cy} ${cx + r} ${cy} Q ${cx} ${cy} ${cx} ${cy + r} Q ${cx} ${cy} ${cx - r} ${cy} Q ${cx} ${cy} ${cx} ${cy - r} Z`;
  return <path d={d} fill={color} stroke="none" className={className} style={style} />;
}
