import { useState } from 'react';
import {
  getIconKineticProfile,
  type IconKineticProfile,
} from '../tokens/designTokens';

export type IconStyleVariant =
  | 'mono'
  | 'duotone-ice'
  | 'duotone-purple'
  | 'citrine-accent'
  | 'inverse';

export interface IconVariantColors {
  stroke: string;
  fill: string;
  fillOpacity: number;
  accent: string;
  spark: string;
}

const ICON_COLORS: Record<IconStyleVariant, IconVariantColors> = {
  'duotone-ice': {
    stroke: '#1A1429',
    fill: '#93D2FF',
    fillOpacity: 0.72,
    accent: '#0A549E',
    spark: '#FFD426',
  },
  'duotone-purple': {
    stroke: '#1A1429',
    fill: '#D8CCFF',
    fillOpacity: 0.88,
    accent: '#5227CC',
    spark: '#FFD426',
  },
  'citrine-accent': {
    stroke: '#1A1429',
    fill: '#FFE05C',
    fillOpacity: 0.92,
    accent: '#5227CC',
    spark: '#49A6F2',
  },
  inverse: {
    stroke: '#FFFFFF',
    fill: '#93D2FF',
    fillOpacity: 0.34,
    accent: '#FFD426',
    spark: '#FFD426',
  },
  mono: {
    stroke: '#1A1429',
    fill: '#D4DBE6',
    fillOpacity: 0.55,
    accent: '#1A1429',
    spark: '#5227CC',
  },
};

export function getIconVariantColors(variant: IconStyleVariant): IconVariantColors {
  return ICON_COLORS[variant] ?? ICON_COLORS['duotone-ice'];
}

export interface OriasSvgIconProps {
  id: string;
  size?: number;
  strokeWidth?: number;
  variant?: IconStyleVariant;
  className?: string;
}

/** Signature Orias 4-Point Astral Starlight Glint embedded naturally into icons */
function AstralSpark({
  cx,
  cy,
  r = 2.6,
  color,
}: {
  cx: number;
  cy: number;
  r?: number;
  color: string;
}) {
  const d = `M ${cx} ${cy - r} Q ${cx} ${cy} ${cx + r} ${cy} Q ${cx} ${cy} ${cx} ${cy + r} Q ${cx} ${cy} ${cx - r} ${cy} Q ${cx} ${cy} ${cx} ${cy - r} Z`;
  return <path d={d} fill={color} stroke="none" />;
}

/**
 * Orias Iconic "Astral Crystal Offset" Icon System
 * Signature traits:
 * 1. Friendly organic rounded strokes (round cap & join) — zero stiff engineering corners
 * 2. Floating Offset Pastel Crystal Fill shifted (+1.5, +1.5) behind ink linework
 * 3. Signature Citrine/Royal 4-Point Astral Starlight glint woven into every silhouette
 */
export function OriasSvgIcon({
  id,
  size = 18,
  strokeWidth = 1.8,
  variant = 'duotone-ice',
  className = '',
}: OriasSvgIconProps) {
  const { stroke, fill, fillOpacity, accent, spark } = getIconVariantColors(variant);

  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
    'data-orias-icon': id,
  };

  switch (id) {
    /* ==================== NAVIGASI ==================== */
    case 'grid':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="3" y="3" width="7.2" height="7.2" rx="2.4" />
            <rect x="13.5" y="13.5" width="7.2" height="7.2" rx="2.4" />
          </g>
          <rect x="3" y="3" width="7.2" height="7.2" rx="2.4" />
          <rect x="3" y="13.5" width="7.2" height="7.2" rx="3.6" stroke={accent} />
          <rect x="13.5" y="13.5" width="7.2" height="7.2" rx="2.4" />
          {/* Playful tilted floating magic gem tile top-right */}
          <path
            d="M17.2 2.9L20.8 6.5L17.2 10.1L13.6 6.5Z"
            fill={spark}
            fillOpacity={variant === 'mono' ? 0.25 : 0.9}
            stroke={accent}
          />
        </svg>
      );

    case 'layers':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <path d="M12 3.5C12.6 3.5 19.6 6.9 19.6 8.2C19.6 9.5 12.6 12.9 12 12.9C11.4 12.9 4.4 9.5 4.4 8.2C4.4 6.9 11.4 3.5 12 3.5Z" />
          </g>
          <path d="M12 3.4L20 7.7C20.6 8 20.6 8.8 20 9.1L12 13.4L4 9.1C3.4 8.8 3.4 8 4 7.7L12 3.4Z" />
          <path d="M4.2 13.2L12 17.3L19.8 13.2" stroke={accent} />
          <path d="M5.6 17.4L12 20.7L18.4 17.4" />
          <AstralSpark cx={19.4} cy={4.4} r={2.3} color={spark} />
        </svg>
      );

    case 'compass':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <circle cx="11.5" cy="11.5" r="8.2" />
          </g>
          <circle cx="11.5" cy="12" r="8.2" />
          {/* Playful 4-point astral compass needle */}
          <path
            d="M14.9 8.6L13.1 13.6L8.1 15.4L9.9 10.4L14.9 8.6Z"
            fill={spark}
            fillOpacity={variant === 'mono' ? 0.25 : 0.85}
            stroke={accent}
          />
          <AstralSpark cx={19.6} cy={4.6} r={2.5} color={spark} />
        </svg>
      );

    case 'modal-prism':
      return (
        <svg {...common}>
          <rect
            x="4.5"
            y="5.5"
            width="15"
            height="13"
            rx="3.5"
            transform="translate(1.4, 1.4)"
            stroke="none"
            fill={fill}
            fillOpacity={fillOpacity}
          />
          <rect x="4" y="5" width="16" height="14" rx="3.5" />
          <path d="M4.5 9.5h15" />
          <path d="M8 13.5h5" stroke={accent} />
          <AstralSpark cx={19.5} cy={4.5} r={2.4} color={spark} />
        </svg>
      );

    case 'sidebar':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="3" y="4" width="6.5" height="16" rx="2.5" />
          </g>
          <rect x="3" y="4" width="18" height="16" rx="4" />
          <line x1="9.5" y1="4.5" x2="9.5" y2="19.5" />
          <line x1="13" y1="9.5" x2="17.2" y2="9.5" stroke={accent} />
          <line x1="13" y1="13.5" x2="16" y2="13.5" />
          <AstralSpark cx={6.3} cy={8.5} r={2.1} color={spark} />
        </svg>
      );

    case 'arrow-chamfer':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="4" y="4" width="15.5" height="15.5" rx="4.8" />
          </g>
          <path d="M12 4.2H7.8C5.6 4.2 4.2 5.6 4.2 7.8V16.2C4.2 18.4 5.6 19.8 7.8 19.8H16.2C18.4 19.8 19.8 18.4 19.8 16.2V12" />
          <path d="M14.2 4.5H19.5V9.8" stroke={accent} />
          <path d="M10.5 13.5L19.2 4.8" stroke={accent} />
          <AstralSpark cx={8.2} cy={8.6} r={2.2} color={spark} />
        </svg>
      );

    case 'command':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="8.5" y="8.5" width="7" height="7" rx="2.2" />
          </g>
          <path d="M9 9H15V15H9V9Z" />
          <path d="M9 9V6.6C9 5.2 7.9 4.1 6.5 4.1C5.1 4.1 4 5.2 4 6.6C4 8 5.1 9 6.5 9H9Z" stroke={accent} />
          <path d="M15 9V6.6C15 5.2 16.1 4.1 17.5 4.1C18.9 4.1 20 5.2 20 6.6C20 8 18.9 9 17.5 9H15Z" />
          <path d="M9 15V17.4C9 18.8 7.9 19.9 6.5 19.9C5.1 19.9 4 18.8 4 17.4C4 16 5.1 15 6.5 15H9Z" />
          <path d="M15 15V17.4C15 18.8 16.1 19.9 17.5 19.9C18.9 19.9 20 18.8 20 17.4C20 16 18.9 15 17.5 15H15Z" stroke={accent} />
          <AstralSpark cx={12} cy={12} r={2.1} color={spark} />
        </svg>
      );

    /* ==================== AKSI ==================== */
    case 'plus-chamfer':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="4" y="4" width="15.5" height="15.5" rx="5.2" />
          </g>
          <rect x="4" y="4" width="15.5" height="15.5" rx="5.2" />
          <line x1="11.75" y1="8.2" x2="11.75" y2="15.3" stroke={accent} />
          <line x1="8.2" y1="11.75" x2="15.3" y2="11.75" stroke={accent} />
          <AstralSpark cx={19.4} cy={4.6} r={2.5} color={spark} />
        </svg>
      );

    case 'sliders':
      return (
        <svg {...common}>
          <g transform="translate(1.3, 1.3)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <circle cx="8.5" cy="7" r="2.7" />
            <circle cx="15.5" cy="12" r="2.7" />
            <circle cx="9.5" cy="17" r="2.7" />
          </g>
          <line x1="4" y1="7" x2="6" y2="7" />
          <line x1="11.2" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="12.8" y2="12" />
          <line x1="18.2" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="6.8" y2="17" />
          <line x1="12.2" y1="17" x2="20" y2="17" />
          <circle cx="8.5" cy="7" r="2.4" stroke={accent} />
          <circle cx="15.5" cy="12" r="2.4" fill={spark} fillOpacity={variant === 'mono' ? 0.2 : 0.85} stroke={accent} />
          <circle cx="9.5" cy="17" r="2.4" />
        </svg>
      );

    case 'copy':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="8.2" y="8.2" width="11.5" height="11.5" rx="3.4" />
          </g>
          <rect x="8.2" y="8.2" width="11.5" height="11.5" rx="3.4" />
          <path d="M5.8 15.2H5.2C4.1 15.2 3.4 14.4 3.4 13.3V5.4C3.4 4.3 4.2 3.5 5.3 3.5H13.2C14.3 3.5 15.1 4.2 15.1 5.3V5.8" stroke={accent} />
          <AstralSpark cx={14} cy={14} r={2.3} color={spark} />
        </svg>
      );

    case 'download':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.3)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="4" y="13.5" width="16" height="6.2" rx="3.1" />
          </g>
          <path d="M4.2 14.2V16.6C4.2 18.4 5.6 19.8 7.4 19.8H16.6C18.4 19.8 19.8 18.4 19.8 16.6V14.2" />
          <line x1="12" y1="4" x2="12" y2="14.2" stroke={accent} />
          <path d="M8.3 10.6L12 14.4L15.7 10.6" stroke={accent} />
          <AstralSpark cx={17.8} cy={6.2} r={2.3} color={spark} />
        </svg>
      );

    case 'search':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <circle cx="10.8" cy="10.8" r="6.4" />
          </g>
          <circle cx="10.8" cy="10.8" r="6.4" />
          <path d="M15.8 15.8L20 20" stroke={accent} strokeWidth={strokeWidth + 0.35} />
          <AstralSpark cx={10.8} cy={10.5} r={2.4} color={spark} />
        </svg>
      );

    case 'spark-prism':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <path d="M12 2.4Q12.8 11.2 21.4 12Q12.8 12.8 12 21.4Q11.2 12.8 2.6 12Q11.2 11.2 12 2.4Z" />
          </g>
          <path
            d="M12 2.8Q12.7 11.2 20.8 12Q12.7 12.8 12 21.2Q11.3 12.8 3.2 12Q11.3 11.2 12 2.8Z"
            stroke={accent}
          />
          <AstralSpark cx={12} cy={12} r={3.2} color={spark} />
          <AstralSpark cx={18.8} cy={5.2} r={2.1} color={spark} />
        </svg>
      );

    /* ==================== DATA & SAAS ==================== */
    case 'chart-bar':
      return (
        <svg {...common}>
          <g transform="translate(1.3, 1.3)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="10" y="7.5" width="4.2" height="12.2" rx="2.1" />
            <rect x="16.2" y="4.2" width="4.2" height="15.5" rx="2.1" />
          </g>
          <rect x="3.8" y="12.2" width="4.2" height="7.6" rx="2.1" />
          <rect x="10" y="7.8" width="4.2" height="12" rx="2.1" stroke={accent} />
          <rect x="16.2" y="4.4" width="4.2" height="15.4" rx="2.1" />
          <AstralSpark cx={6} cy={7.2} r={2.4} color={spark} />
        </svg>
      );

    case 'database':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.3)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <ellipse cx="12" cy="6.6" rx="7.6" ry="3" />
            <path d="M4.4 12.5C4.4 14.2 7.8 15.5 12 15.5C16.2 15.5 19.6 14.2 19.6 12.5V16.8C19.6 18.5 16.2 19.8 12 19.8C7.8 19.8 4.4 18.5 4.4 16.8Z" />
          </g>
          <ellipse cx="12" cy="6.5" rx="7.6" ry="2.9" stroke={accent} />
          <path d="M4.4 6.5V17.2C4.4 18.8 7.8 20.1 12 20.1C16.2 20.1 19.6 18.8 19.6 17.2V6.5" />
          <path d="M4.4 12C4.4 13.6 7.8 14.9 12 14.9C16.2 14.9 19.6 13.6 19.6 12" stroke={accent} />
          <AstralSpark cx={16.2} cy={6.5} r={1.8} color={spark} />
        </svg>
      );

    case 'users':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <circle cx="9.2" cy="7.6" r="3.4" />
            <path d="M3.2 19.2C3.2 15.8 5.8 13.8 9.2 13.8C12.6 13.8 15.2 15.8 15.2 19.2Z" />
          </g>
          <circle cx="9.2" cy="7.6" r="3.3" />
          <path d="M3.4 19.4C3.4 16.1 5.9 14 9.2 14C12.5 14 15 16.1 15 19.4" />
          <path d="M15.4 5.5C17 5.9 18.1 7.2 18.1 8.8C18.1 10.3 17.1 11.6 15.6 12" stroke={accent} />
          <path d="M17.2 14.4C19.3 15 20.8 16.8 20.8 19.4" stroke={accent} />
          <AstralSpark cx={18.8} cy={5.2} r={2.2} color={spark} />
        </svg>
      );

    case 'billing':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="3.2" y="5.2" width="17.6" height="13.2" rx="3.8" />
          </g>
          <rect x="3.2" y="5.2" width="17.6" height="13.2" rx="3.8" />
          <line x1="3.6" y1="10" x2="20.4" y2="10" stroke={accent} />
          <line x1="7" y1="14.5" x2="11.2" y2="14.5" stroke={accent} />
          <AstralSpark cx={16.5} cy={14.5} r={2.3} color={spark} />
        </svg>
      );

    case 'shield':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <path d="M12 3.2L19 6.2V11.8C19 16.1 15.9 19.4 12 20.8C8.1 19.4 5 16.1 5 11.8V6.2L12 3.2Z" />
          </g>
          <path d="M12 3.2L19 6.2V11.8C19 16.1 15.9 19.4 12 20.8C8.1 19.4 5 16.1 5 11.8V6.2L12 3.2Z" />
          <path d="M9 11.8L11.2 14L15.4 9.5" stroke={accent} />
          <AstralSpark cx={18.8} cy={4.6} r={2.2} color={spark} />
        </svg>
      );

    case 'terminal':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="3.2" y="4.2" width="17.6" height="15.2" rx="4.2" />
          </g>
          <rect x="3.2" y="4.2" width="17.6" height="15.2" rx="4.2" />
          <path d="M7.4 9.6L10.6 12L7.4 14.4" stroke={accent} />
          <line x1="12.4" y1="14.4" x2="16.4" y2="14.4" stroke={accent} />
          <AstralSpark cx={16.8} cy={8.4} r={2.2} color={spark} />
        </svg>
      );

    /* ==================== STATUS ==================== */
    case 'check-bezel':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="3.8" y="3.8" width="16" height="16" rx="5.5" />
          </g>
          <rect x="3.8" y="3.8" width="16" height="16" rx="5.5" />
          <path d="M8.4 12L10.9 14.5L15.8 9.4" stroke={accent} />
          <AstralSpark cx={19.4} cy={4.6} r={2.5} color={spark} />
        </svg>
      );

    case 'alert-chamfer':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <path d="M10.4 4.6C11.1 3.3 12.9 3.3 13.6 4.6L20.3 17C21 18.3 20.1 19.8 18.7 19.8H5.3C3.9 19.8 3 18.3 3.7 17L10.4 4.6Z" />
          </g>
          <path d="M10.4 4.6C11.1 3.3 12.9 3.3 13.6 4.6L20.3 17C21 18.3 20.1 19.8 18.7 19.8H5.3C3.9 19.8 3 18.3 3.7 17L10.4 4.6Z" />
          <line x1="12" y1="9.4" x2="12" y2="13.5" stroke={accent} />
          <AstralSpark cx={12} cy={16.6} r={1.9} color={spark === '#FFD426' ? accent : spark} />
        </svg>
      );

    case 'info-prism':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <circle cx="11.8" cy="11.8" r="8.2" />
          </g>
          <circle cx="11.8" cy="11.8" r="8.2" />
          <line x1="11.8" y1="11.5" x2="11.8" y2="16" stroke={accent} />
          <AstralSpark cx={11.8} cy={8.1} r={2} color={spark === '#FFD426' ? accent : spark} />
          <AstralSpark cx={19.4} cy={4.6} r={2.2} color={spark} />
        </svg>
      );

    case 'clock':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <circle cx="11.8" cy="11.8" r="8.2" />
          </g>
          <circle cx="11.8" cy="11.8" r="8.2" />
          <path d="M11.8 7.5V11.9L15 13.8" stroke={accent} />
          <AstralSpark cx={19.4} cy={4.6} r={2.2} color={spark} />
        </svg>
      );

    case 'calendar':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="4" y="5.6" width="16" height="14.4" rx="4" />
          </g>
          <rect x="4" y="5.6" width="16" height="14.4" rx="4" />
          <path d="M4.2 10.2H19.8" stroke={accent} />
          <path d="M8.4 3.4V6.6M15.6 3.4V6.6" stroke={accent} />
          <circle cx="8.8" cy="14" r="1.15" fill={accent} stroke="none" />
          <circle cx="12.2" cy="14" r="1.15" fill={accent} stroke="none" />
          <AstralSpark cx={16.1} cy={15.2} r={2.2} color={spark} />
        </svg>
      );

    case 'bell':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <path d="M6.2 10.6C6.2 7.2 8.7 4.6 12 4.6C15.3 4.6 17.8 7.2 17.8 10.6C17.8 13.8 19.2 15.6 19.8 16.5H4.2C4.8 15.6 6.2 13.8 6.2 10.6Z" />
          </g>
          <path d="M6.2 10.6C6.2 7.2 8.7 4.6 12 4.6C15.3 4.6 17.8 7.2 17.8 10.6C17.8 13.8 19.2 15.6 19.8 16.5H4.2C4.8 15.6 6.2 13.8 6.2 10.6Z" />
          <path d="M9.8 19.4C10.3 20.3 11.1 20.8 12 20.8C12.9 20.8 13.7 20.3 14.2 19.4" stroke={accent} />
          <AstralSpark cx={19.2} cy={5.4} r={2.5} color={spark} />
        </svg>
      );

    case 'lock':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="5" y="10.2" width="14" height="9.8" rx="3.8" />
          </g>
          <rect x="5" y="10.2" width="14" height="9.8" rx="3.8" />
          <path d="M8.2 10.2V7.6C8.2 5.4 9.9 3.8 12 3.8C14.1 3.8 15.8 5.4 15.8 7.6V10.2" stroke={accent} />
          <AstralSpark cx={12} cy={15} r={2.3} color={spark} />
        </svg>
      );

    /* ==================== SITE-WIDE MAGICAL UI UTILITY ICONS ==================== */
    case 'palette-prism':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <path d="M12 3.5C7 3.5 3.4 7.2 3.4 11.8C3.4 16.4 7 20.2 11.7 20.2C13.2 20.2 14.3 19.1 14.3 17.8C14.3 16.9 13.9 16.3 14.4 15.7C14.9 15.1 15.6 15.1 16.5 15.1H17.6C19.5 15.1 20.6 13.7 20.6 11.8C20.6 7.1 16.9 3.5 12 3.5Z" />
          </g>
          <path d="M12 3.5C7 3.5 3.4 7.2 3.4 11.8C3.4 16.4 7 20.2 11.7 20.2C13.2 20.2 14.3 19.1 14.3 17.8C14.3 16.9 13.9 16.3 14.4 15.7C14.9 15.1 15.6 15.1 16.5 15.1H17.6C19.5 15.1 20.6 13.7 20.6 11.8C20.6 7.1 16.9 3.5 12 3.5Z" />
          <circle cx="8" cy="10.2" r="1.3" fill={accent} stroke="none" />
          <circle cx="11.5" cy="7.6" r="1.3" fill={spark} stroke="none" />
          <circle cx="15.8" cy="9.2" r="1.3" fill={accent} stroke="none" />
          <AstralSpark cx={8.8} cy={14.8} r={2} color={spark} />
        </svg>
      );

    case 'type-glyph':
      return (
        <svg {...common}>
          <g transform="translate(1.5, 1.5)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="4" y="4.2" width="16" height="4.8" rx="2.4" />
            <rect x="9.6" y="7" width="4.8" height="12.8" rx="2.4" />
          </g>
          <path d="M5 7.4V6.2C5 5 5.9 4.2 7.1 4.2H16.9C18.1 4.2 19 5 19 6.2V7.4" />
          <line x1="12" y1="4.4" x2="12" y2="19.5" stroke={accent} />
          <line x1="8.6" y1="19.5" x2="15.4" y2="19.5" stroke={accent} />
          <AstralSpark cx={18.8} cy={12} r={2.3} color={spark} />
        </svg>
      );

    case 'cursor-click':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <path d="M5.4 4.8L17.4 10.6C18.4 11.1 18.2 12.6 17.1 12.9L12.6 14L10.6 18.3C10.1 19.3 8.6 19.1 8.4 18L5.4 4.8Z" />
          </g>
          <path d="M5.4 4.8L17.4 10.6C18.4 11.1 18.2 12.6 17.1 12.9L12.6 14L10.6 18.3C10.1 19.3 8.6 19.1 8.4 18L5.4 4.8Z" />
          <path d="M14.2 15.2L18.4 19.4" stroke={accent} />
          <AstralSpark cx={18.2} cy={5.6} r={2.7} color={spark} />
        </svg>
      );

    case 'form-input':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="3" y="6.2" width="18" height="11.6" rx="4.2" />
          </g>
          <rect x="3" y="6.2" width="18" height="11.6" rx="4.2" />
          <line x1="7.4" y1="9.6" x2="7.4" y2="14.4" stroke={accent} />
          <line x1="10.8" y1="12" x2="15.2" y2="12" stroke={accent} />
          <AstralSpark cx={17.6} cy={12} r={2} color={spark} />
        </svg>
      );

    case 'table-grid':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="3.2" y="4.2" width="17.6" height="5.2" rx="2.6" />
          </g>
          <rect x="3.2" y="4.2" width="17.6" height="15.4" rx="4" />
          <line x1="3.6" y1="9.6" x2="20.4" y2="9.6" />
          <line x1="3.6" y1="14.6" x2="20.4" y2="14.6" stroke={accent} />
          <line x1="10" y1="9.6" x2="10" y2="19.4" stroke={accent} />
          <AstralSpark cx={17.2} cy={6.8} r={1.8} color={spark} />
        </svg>
      );

    case 'play':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.3)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <path d="M7.5 5.4C7.5 4.2 8.8 3.5 9.8 4.1L18.4 9.7C19.3 10.3 19.3 11.7 18.4 12.3L9.8 17.9C8.8 18.5 7.5 17.8 7.5 16.6V5.4Z" />
          </g>
          <path
            d="M7.5 6.4C7.5 5.2 8.8 4.5 9.8 5.1L18.2 10.7C19.1 11.3 19.1 12.7 18.2 13.3L9.8 18.9C8.8 19.5 7.5 18.8 7.5 17.6V6.4Z"
            stroke={accent}
          />
          <AstralSpark cx={18.8} cy={5.2} r={2.2} color={spark} />
        </svg>
      );

    case 'reset':
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <circle cx="12" cy="12" r="6.8" />
          </g>
          <path d="M5.2 9.4C6.4 6.2 9.5 4.2 13 4.5C17.2 4.9 20.1 8.8 19.5 13C18.9 17.1 15 20 10.8 19.4C7.9 19 5.6 16.9 4.8 14.2" />
          <path d="M4.8 5.2V9.6H9.2" stroke={accent} />
          <AstralSpark cx={12} cy={12} r={2.4} color={spark} />
        </svg>
      );

    case 'swap':
      return (
        <svg {...common}>
          <g transform="translate(1.2, 1.2)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="4" y="6.2" width="15" height="3.6" rx="1.8" />
            <rect x="5" y="14.2" width="15" height="3.6" rx="1.8" />
          </g>
          <path d="M15.4 4.5L19.4 8.2L15.4 11.9" stroke={accent} />
          <line x1="4.8" y1="8.2" x2="19.2" y2="8.2" stroke={accent} />
          <path d="M8.6 12.1L4.6 15.8L8.6 19.5" />
          <line x1="4.8" y1="15.8" x2="19.2" y2="15.8" />
          <AstralSpark cx={12} cy={12} r={2} color={spark} />
        </svg>
      );

    case 'sort':
      return (
        <svg {...common}>
          <path d="M8.2 8.2L12 4.4L15.8 8.2" stroke={accent} />
          <line x1="12" y1="4.6" x2="12" y2="10.8" stroke={accent} />
          <path d="M8.2 15.8L12 19.6L15.8 15.8" />
          <line x1="12" y1="13.2" x2="12" y2="19.4" />
          <AstralSpark cx={18} cy={12} r={2} color={spark} />
        </svg>
      );

    case 'menu':
      return (
        <svg {...common}>
          <line x1="4.5" y1="6.8" x2="19.5" y2="6.8" stroke={accent} />
          <line x1="4.5" y1="12" x2="15.5" y2="12" />
          <line x1="4.5" y1="17.2" x2="19.5" y2="17.2" />
          <AstralSpark cx={18.8} cy={12} r={2.2} color={spark} />
        </svg>
      );

    case 'close':
      return (
        <svg {...common}>
          <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" stroke={accent} />
          <line x1="17.5" y1="6.5" x2="6.5" y2="17.5" />
        </svg>
      );

    case 'arrow-left':
      return (
        <svg {...common}>
          <line x1="19" y1="12" x2="6" y2="12" />
          <path d="M11.5 6.5L5.5 12L11.5 17.5" stroke={accent} />
        </svg>
      );

    case 'arrow-right':
      return (
        <svg {...common}>
          <line x1="5" y1="12" x2="18" y2="12" />
          <path d="M12.5 6.5L18.5 12L12.5 17.5" stroke={accent} />
        </svg>
      );

    case 'chevron-right':
      return (
        <svg {...common}>
          <path d="M9.5 5.5L16 12L9.5 18.5" stroke={accent} />
        </svg>
      );

    case 'chevron-left':
      return (
        <svg {...common}>
          <path d="M14.5 5.5L8 12L14.5 18.5" stroke={accent} />
        </svg>
      );

    case 'chevron-down':
      return (
        <svg {...common}>
          <path d="M5.5 9L12 15.5L18.5 9" stroke={accent} />
        </svg>
      );

    case 'spinner':
      return (
        <svg {...common} className={`orias-icon-spin ${className}`}>
          <circle cx="12" cy="12" r="8.2" strokeOpacity={0.28} />
          <path d="M12 3.8A8.2 8.2 0 0 1 20.2 12" stroke={accent} />
          <AstralSpark cx={12} cy={3.8} r={2.2} color={spark} />
        </svg>
      );

    case 'wand':
      return (
        <svg {...common}>
          {/* Offset pastel crystal aura */}
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <circle cx="16.5" cy="7.5" r="4.4" />
            <path d="M4.2 19.8L13.5 10.5L15 12L5.7 21.3Z" />
          </g>
          {/* Wand shaft + crystal collar */}
          <path d="M4.5 19.5L13.4 10.6" />
          <path d="M10.4 10.7L13.3 13.6" stroke={accent} />
          {/* Prominent 4-point Citrine star tip + orbital sparkles */}
          <AstralSpark cx={16.8} cy={7.2} r={4.2} color={spark} />
          <AstralSpark cx={10.2} cy={5.1} r={1.8} color={accent} />
          <AstralSpark cx={19.4} cy={13.4} r={1.7} color={spark} />
        </svg>
      );

    case 'tabs-prism':
      return (
        <svg {...common}>
          {/* Offset pastel crystal capsule behind active tab */}
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="3.5" y="5" width="9.2" height="5.4" rx="2.7" />
            <rect x="3.5" y="12.6" width="17" height="6.8" rx="3" />
          </g>
          {/* Tab strip capsule + active pill + content card */}
          <rect x="3.2" y="4.8" width="9.2" height="5.2" rx="2.6" stroke={accent} />
          <line x1="15.2" y1="7.4" x2="19.6" y2="7.4" />
          <rect x="3.2" y="12.4" width="17.6" height="7" rx="3.2" />
          <AstralSpark cx={12.6} cy={4.6} r={2.2} color={spark} />
        </svg>
      );

    case 'dropdown-prism':
      return (
        <svg {...common}>
          {/* Offset pastel crystal aura behind floating menu */}
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="3.6" y="11" width="16.8" height="9.2" rx="3.4" />
          </g>
          {/* Trigger pill with chevron */}
          <rect x="3.4" y="3.8" width="17.2" height="5.4" rx="2.7" />
          <path d="M15.4 5.9L17.1 7.5L18.8 5.9" stroke={accent} />
          {/* Floating dropdown card */}
          <rect x="3.4" y="11.2" width="17.2" height="9" rx="3.4" />
          <line x1="6.8" y1="14.6" x2="13.4" y2="14.6" stroke={accent} />
          <line x1="6.8" y1="17.6" x2="11.2" y2="17.6" />
          <AstralSpark cx={17.2} cy={14.6} r={2.2} color={spark} />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <g transform="translate(1.4, 1.4)" stroke="none" fill={fill} fillOpacity={fillOpacity}>
            <rect x="4" y="4" width="16" height="16" rx="5" />
          </g>
          <rect x="4" y="4" width="16" height="16" rx="5" />
          <AstralSpark cx={12} cy={12} r={3} color={spark} />
        </svg>
      );
  }
}

/* ============================================================================
   ANIMATED ICON WRAPPER & BURST HOOK
   ============================================================================ */

export interface OriasAnimatedIconProps {
  iconId: string;
  size?: number;
  strokeWidth?: number;
  variant?: IconStyleVariant;
  burstKey?: number;
  speedMultiplier?: 1 | 2;
  profile?: IconKineticProfile;
  compact?: boolean;
}

function BurstStar({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill={color}
      />
    </svg>
  );
}

export function OriasAnimatedIcon({
  iconId,
  size = 18,
  strokeWidth = 1.8,
  variant = 'duotone-ice',
  burstKey = 0,
  speedMultiplier = 1,
  profile,
  compact = false,
}: OriasAnimatedIconProps) {
  const activeProfile = profile ?? getIconKineticProfile(iconId);
  const isBursting = burstKey > 0;
  const ringDuration = `${460 * speedMultiplier}ms`;
  const reticleDuration = `${420 * speedMultiplier}ms`;
  const iconDuration = `${activeProfile.durationMs * speedMultiplier}ms`;
  const ringPad = compact ? 10 : 20;
  const orbitPad = compact ? 16 : 28;
  const starSize = compact ? 6 : 9;

  return (
    <span
      className="relative inline-flex items-center justify-center shrink-0"
      data-burst-count={burstKey}
    >
      {isBursting && (
        <>
          {/* Soft Glowing Astral Halo Ring */}
          <span
            key={`ring-${burstKey}`}
            aria-hidden="true"
            style={{
              width: size + ringPad,
              height: size + ringPad,
              animation: `orias-refract-ring ${ringDuration} cubic-bezier(0.16, 1, 0.3, 1) forwards`,
            }}
            className="pointer-events-none absolute rounded-full border-[1.5px] border-[#49A6F2] bg-[#E5F4FF]/45 shadow-[0_0_12px_rgba(147,210,255,0.65)]"
          />

          {/* Playful 4-Starlight Orbit Burst */}
          <span
            key={`reticle-${burstKey}`}
            aria-hidden="true"
            style={{
              width: size + orbitPad,
              height: size + orbitPad,
              animation: `orias-reticle-lock ${reticleDuration} cubic-bezier(0.34, 1.4, 0.64, 1) forwards`,
            }}
            className="pointer-events-none absolute"
          >
            <span className="absolute -top-0.5 -left-0.5 inline-flex">
              <BurstStar size={starSize} color="#5227CC" />
            </span>
            <span className="absolute -top-0.5 -right-0.5 inline-flex">
              <BurstStar size={starSize + 1} color="#FFD426" />
            </span>
            <span className="absolute -bottom-0.5 -left-0.5 inline-flex">
              <BurstStar size={starSize} color="#49A6F2" />
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 inline-flex">
              <BurstStar size={starSize - 1} color="#FFD426" />
            </span>
          </span>
        </>
      )}

      <span
        key={`svg-${burstKey}`}
        style={
          isBursting
            ? {
                animation: `${activeProfile.keyframe} ${iconDuration} ${activeProfile.easing}`,
              }
            : undefined
        }
        className="relative z-10 inline-flex items-center justify-center will-change-transform"
      >
        <OriasSvgIcon
          id={iconId}
          size={size}
          strokeWidth={strokeWidth}
          variant={variant}
        />
      </span>
    </span>
  );
}

/** Small helper hook for firing signature Orias icon click bursts keyed by action ID */
export function useIconBursts() {
  const [bursts, setBursts] = useState<Record<string, number>>({});
  const triggerBurst = (key: string) => {
    setBursts((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
  };
  return { bursts, triggerBurst };
}
