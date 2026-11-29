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
    fillOpacity: 0.36,
    accent: '#0A549E',
    spark: '#FFD426',
  },
  'duotone-purple': {
    stroke: '#1A1429',
    fill: '#C7B4FA',
    fillOpacity: 0.42,
    accent: '#5227CC',
    spark: '#FFD426',
  },
  'citrine-accent': {
    stroke: '#1A1429',
    fill: '#FFE066',
    fillOpacity: 0.46,
    accent: '#5227CC',
    spark: '#49A6F2',
  },
  inverse: {
    stroke: '#FFFFFF',
    fill: '#93D2FF',
    fillOpacity: 0.28,
    accent: '#FFD426',
    spark: '#FFD426',
  },
  mono: {
    stroke: '#1A1429',
    fill: '#D4DBE6',
    fillOpacity: 0.45,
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
  /** Fill enclosed icon surfaces cleanly only when active (default false = pure clean linework) */
  active?: boolean;
  className?: string;
}

/** Crisp 4-point Orias line-sparkle accent (never blotchy) */
function LineSpark({
  cx,
  cy,
  r = 2.1,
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
 * Orias Clean Line Icon System
 * - Default (`active={false}`): Pure, clean rounded Orias linework with playful sculptural geometry
 *   and zero messy background blotches.
 * - Active (`active={true}`): Cleanly fills enclosed shapes inside their exact borders.
 */
export function OriasSvgIcon({
  id,
  size = 18,
  strokeWidth = 1.75,
  variant = 'duotone-ice',
  active = false,
  className = '',
}: OriasSvgIconProps) {
  const { stroke, fill, fillOpacity, accent, spark } = getIconVariantColors(variant);

  const activeFill = active ? fill : 'none';
  const activeFillOpacity = active ? fillOpacity : undefined;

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
    'data-orias-active': active ? 'true' : 'false',
  };

  switch (id) {
    /* ==================== NAVIGASI ==================== */
    case 'grid':
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="2.4" fill={activeFill} fillOpacity={activeFillOpacity} />
          <rect x="3.5" y="13.5" width="7" height="7" rx="3.5" stroke={accent} fill={activeFill} fillOpacity={activeFillOpacity} />
          <rect x="13.5" y="13.5" width="7" height="7" rx="2.4" fill={activeFill} fillOpacity={activeFillOpacity} />
          {/* Playful tilted diamond tile top-right (line geometry uniqueness) */}
          <path
            d="M17 3.2L20.5 6.7L17 10.2L13.5 6.7Z"
            stroke={accent}
            fill={active ? spark : 'none'}
            fillOpacity={active ? 0.55 : undefined}
          />
        </svg>
      );

    case 'layers':
      return (
        <svg {...common}>
          <path
            d="M12 3.5L20 7.8C20.5 8.1 20.5 8.8 20 9.1L12 13.4L4 9.1C3.5 8.8 3.5 8.1 4 7.8L12 3.5Z"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <path d="M4.3 13.2L12 17.3L19.7 13.2" stroke={accent} />
          <path d="M6 17.5L12 20.7L18 17.5" />
          <LineSpark cx={19.4} cy={4.4} r={1.8} color={spark} />
        </svg>
      );

    case 'compass':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.4" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path
            d="M15.4 8.6L13.5 13.5L8.6 15.4L10.5 10.5L15.4 8.6Z"
            stroke={accent}
            fill={active ? spark : 'none'}
            fillOpacity={active ? 0.58 : undefined}
          />
        </svg>
      );

    case 'modal-prism':
      return (
        <svg {...common}>
          <rect x="3.8" y="4.8" width="16.4" height="14.4" rx="3.8" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M4.2 9.4H19.8" />
          <path d="M7.8 13.8H13.4" stroke={accent} />
          <LineSpark cx={16.5} cy={13.8} r={1.7} color={spark} />
        </svg>
      );

    case 'sidebar':
      return (
        <svg {...common}>
          <rect x="3.2" y="4.2" width="17.6" height="15.6" rx="4" />
          <path
            d="M9.6 4.2H7.2C5 4.2 3.2 6 3.2 8.2V15.8C3.2 18 5 19.8 7.2 19.8H9.6V4.2Z"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <line x1="13" y1="9.6" x2="17.2" y2="9.6" stroke={accent} />
          <line x1="13" y1="13.8" x2="16" y2="13.8" />
        </svg>
      );

    case 'arrow-chamfer':
      return (
        <svg {...common}>
          <path
            d="M12.2 4.2H7.8C5.6 4.2 4.2 5.6 4.2 7.8V16.2C4.2 18.4 5.6 19.8 7.8 19.8H16.2C18.4 19.8 19.8 18.4 19.8 16.2V11.8"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <path d="M14.2 4.4H19.6V9.8" stroke={accent} />
          <path d="M10.4 13.6L19.4 4.6" stroke={accent} />
        </svg>
      );

    case 'command':
      return (
        <svg {...common}>
          <rect x="9" y="9" width="6" height="6" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M9 9V6.5C9 5.1 7.9 4 6.5 4C5.1 4 4 5.1 4 6.5C4 7.9 5.1 9 6.5 9H9Z" stroke={accent} />
          <path d="M15 9V6.5C15 5.1 16.1 4 17.5 4C18.9 4 20 5.1 20 6.5C20 7.9 18.9 9 17.5 9H15Z" />
          <path d="M9 15V17.5C9 18.9 7.9 20 6.5 20C5.1 20 4 18.9 4 17.5C4 16.1 5.1 15 6.5 15H9Z" />
          <path d="M15 15V17.5C15 18.9 16.1 20 17.5 20C18.9 20 20 18.9 20 17.5C20 16.1 18.9 15 17.5 15H15Z" stroke={accent} />
        </svg>
      );

    /* ==================== AKSI ==================== */
    case 'plus-chamfer':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="5.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          <line x1="12" y1="8.4" x2="12" y2="15.6" stroke={accent} />
          <line x1="8.4" y1="12" x2="15.6" y2="12" stroke={accent} />
        </svg>
      );

    case 'sliders':
      return (
        <svg {...common}>
          <line x1="4" y1="7" x2="6.2" y2="7" />
          <line x1="11.2" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="12.8" y2="12" />
          <line x1="17.8" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="7.2" y2="17" />
          <line x1="12.2" y1="17" x2="20" y2="17" />
          <circle cx="8.7" cy="7" r="2.3" stroke={accent} fill={activeFill} fillOpacity={activeFillOpacity} />
          <circle cx="15.3" cy="12" r="2.3" stroke={accent} fill={active ? spark : 'none'} fillOpacity={active ? 0.55 : undefined} />
          <circle cx="9.7" cy="17" r="2.3" fill={activeFill} fillOpacity={activeFillOpacity} />
        </svg>
      );

    case 'copy':
      return (
        <svg {...common}>
          <rect x="8.2" y="8.2" width="11.6" height="11.6" rx="3.4" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M5.8 15.2H5.2C4.1 15.2 3.4 14.4 3.4 13.3V5.4C3.4 4.3 4.2 3.5 5.3 3.5H13.2C14.3 3.5 15.1 4.2 15.1 5.3V5.8" stroke={accent} />
        </svg>
      );

    case 'download':
      return (
        <svg {...common}>
          <path
            d="M4.2 14.2V16.6C4.2 18.4 5.6 19.8 7.4 19.8H16.6C18.4 19.8 19.8 18.4 19.8 16.6V14.2"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <line x1="12" y1="4.2" x2="12" y2="14.2" stroke={accent} />
          <path d="M8.4 10.7L12 14.4L15.6 10.7" stroke={accent} />
        </svg>
      );

    case 'search':
      return (
        <svg {...common}>
          <circle cx="10.8" cy="10.8" r="6.4" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M15.6 15.6L20 20" stroke={accent} strokeWidth={strokeWidth + 0.3} />
          <path d="M8.4 8.6C9.1 7.8 10 7.4 11 7.4" strokeOpacity={0.5} />
        </svg>
      );

    case 'spark-prism':
    case 'spark-magic':
      return (
        <svg {...common}>
          <path
            d="M12 2.8Q12.8 11.2 20.8 12Q12.8 12.8 12 21.2Q11.2 12.8 3.2 12Q11.2 11.2 12 2.8Z"
            stroke={accent}
            fill={active ? spark : 'none'}
            fillOpacity={active ? 0.5 : undefined}
          />
          <LineSpark cx={18.8} cy={5.2} r={2} color={spark} />
          <LineSpark cx={5.4} cy={18.6} r={1.5} color={accent} />
        </svg>
      );

    /* ==================== DATA & SAAS ==================== */
    case 'chart-bar':
      return (
        <svg {...common}>
          <rect x="4" y="12.2" width="4" height="7.6" rx="2" fill={activeFill} fillOpacity={activeFillOpacity} />
          <rect x="10" y="7.8" width="4" height="12" rx="2" stroke={accent} fill={activeFill} fillOpacity={activeFillOpacity} />
          <rect x="16" y="4.4" width="4" height="15.4" rx="2" fill={activeFill} fillOpacity={activeFillOpacity} />
        </svg>
      );

    case 'database':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6.6" rx="7.4" ry="2.8" stroke={accent} fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M4.6 6.6V17.2C4.6 18.8 7.9 20 12 20C16.1 20 19.4 18.8 19.4 17.2V6.6" />
          <path d="M4.6 12C4.6 13.6 7.9 14.8 12 14.8C16.1 14.8 19.4 13.6 19.4 12" stroke={accent} />
        </svg>
      );

    case 'users':
      return (
        <svg {...common}>
          <circle cx="9.2" cy="7.6" r="3.3" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path
            d="M3.4 19.4C3.4 16.1 5.9 14 9.2 14C12.5 14 15 16.1 15 19.4"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <path d="M15.4 5.5C17 5.9 18.1 7.2 18.1 8.8C18.1 10.3 17.1 11.6 15.6 12" stroke={accent} />
          <path d="M17.2 14.4C19.3 15 20.8 16.8 20.8 19.4" stroke={accent} />
        </svg>
      );

    case 'billing':
      return (
        <svg {...common}>
          <rect x="3.2" y="5.4" width="17.6" height="13.2" rx="3.8" fill={activeFill} fillOpacity={activeFillOpacity} />
          <line x1="3.6" y1="10" x2="20.4" y2="10" stroke={accent} />
          <line x1="7" y1="14.6" x2="11.4" y2="14.6" stroke={accent} />
          <LineSpark cx={16.8} cy={14.6} r={1.8} color={spark} />
        </svg>
      );

    case 'shield':
      return (
        <svg {...common}>
          <path
            d="M12 3.2L19 6.2V11.8C19 16.1 15.9 19.4 12 20.8C8.1 19.4 5 16.1 5 11.8V6.2L12 3.2Z"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <path d="M9 11.8L11.2 14L15.4 9.5" stroke={accent} />
        </svg>
      );

    case 'terminal':
      return (
        <svg {...common}>
          <rect x="3.2" y="4.4" width="17.6" height="15.2" rx="4.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M7.6 9.6L10.8 12L7.6 14.4" stroke={accent} />
          <line x1="12.6" y1="14.4" x2="16.4" y2="14.4" stroke={accent} />
        </svg>
      );

    /* ==================== STATUS ==================== */
    case 'check-bezel':
      return (
        <svg {...common}>
          <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="5.4" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M8.4 12L10.9 14.5L15.8 9.4" stroke={accent} />
        </svg>
      );

    case 'alert-chamfer':
      return (
        <svg {...common}>
          <path
            d="M10.4 4.6C11.1 3.3 12.9 3.3 13.6 4.6L20.3 17C21 18.3 20.1 19.8 18.7 19.8H5.3C3.9 19.8 3 18.3 3.7 17L10.4 4.6Z"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <line x1="12" y1="9.4" x2="12" y2="13.5" stroke={accent} />
          <circle cx="12" cy="16.6" r="1" fill={accent} stroke="none" />
        </svg>
      );

    case 'info-prism':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          <line x1="12" y1="11.5" x2="12" y2="16" stroke={accent} />
          <circle cx="12" cy="8.2" r="1" fill={accent} stroke="none" />
        </svg>
      );

    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M12 7.6V12L15.2 13.9" stroke={accent} />
        </svg>
      );

    case 'calendar':
      return (
        <svg {...common}>
          <rect x="4" y="5.6" width="16" height="14.4" rx="4" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M4.2 10.2H19.8" stroke={accent} />
          <path d="M8.4 3.4V6.6M15.6 3.4V6.6" stroke={accent} />
          <circle cx="8.8" cy="14.2" r="1.05" fill={accent} stroke="none" />
          <circle cx="12" cy="14.2" r="1.05" fill={accent} stroke="none" />
          <circle cx="15.2" cy="14.2" r="1.05" fill={accent} stroke="none" />
        </svg>
      );

    case 'bell':
      return (
        <svg {...common}>
          <path
            d="M6.2 10.6C6.2 7.2 8.7 4.6 12 4.6C15.3 4.6 17.8 7.2 17.8 10.6C17.8 13.8 19.2 15.6 19.8 16.5H4.2C4.8 15.6 6.2 13.8 6.2 10.6Z"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <path d="M9.8 19.4C10.3 20.3 11.1 20.8 12 20.8C12.9 20.8 13.7 20.3 14.2 19.4" stroke={accent} />
        </svg>
      );

    case 'lock':
      return (
        <svg {...common}>
          <rect x="5" y="10.2" width="14" height="9.8" rx="3.8" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M8.2 10.2V7.6C8.2 5.4 9.9 3.8 12 3.8C14.1 3.8 15.8 5.4 15.8 7.6V10.2" stroke={accent} />
          <line x1="12" y1="13.8" x2="12" y2="16.4" stroke={accent} />
        </svg>
      );

    /* ==================== SITE-WIDE UTILITY ICONS ==================== */
    case 'palette-prism':
      return (
        <svg {...common}>
          <path
            d="M12 3.5C7 3.5 3.4 7.2 3.4 11.8C3.4 16.4 7 20.2 11.7 20.2C13.2 20.2 14.3 19.1 14.3 17.8C14.3 16.9 13.9 16.3 14.4 15.7C14.9 15.1 15.6 15.1 16.5 15.1H17.6C19.5 15.1 20.6 13.7 20.6 11.8C20.6 7.1 16.9 3.5 12 3.5Z"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <circle cx="8" cy="10.2" r="1.15" fill={accent} stroke="none" />
          <circle cx="11.6" cy="7.6" r="1.15" fill={spark} stroke="none" />
          <circle cx="15.8" cy="9.2" r="1.15" fill={accent} stroke="none" />
        </svg>
      );

    case 'type-glyph':
      return (
        <svg {...common}>
          <path d="M5 7.4V6.2C5 5 5.9 4.2 7.1 4.2H16.9C18.1 4.2 19 5 19 6.2V7.4" />
          <line x1="12" y1="4.4" x2="12" y2="19.5" stroke={accent} />
          <line x1="8.6" y1="19.5" x2="15.4" y2="19.5" stroke={accent} />
          {active && <LineSpark cx={18.4} cy={12} r={2} color={spark} />}
        </svg>
      );

    case 'cursor-click':
      return (
        <svg {...common}>
          <path
            d="M5.4 4.8L17.4 10.6C18.4 11.1 18.2 12.6 17.1 12.9L12.6 14L10.6 18.3C10.1 19.3 8.6 19.1 8.4 18L5.4 4.8Z"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          <path d="M14.2 15.2L18.4 19.4" stroke={accent} />
        </svg>
      );

    case 'form-input':
      return (
        <svg {...common}>
          <rect x="3" y="6.2" width="18" height="11.6" rx="4.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          <line x1="7.4" y1="9.6" x2="7.4" y2="14.4" stroke={accent} />
          <line x1="10.8" y1="12" x2="16.4" y2="12" stroke={accent} />
        </svg>
      );

    case 'table-grid':
      return (
        <svg {...common}>
          <rect x="3.2" y="4.2" width="17.6" height="15.4" rx="4" fill={activeFill} fillOpacity={activeFillOpacity} />
          <line x1="3.6" y1="9.6" x2="20.4" y2="9.6" />
          <line x1="3.6" y1="14.6" x2="20.4" y2="14.6" stroke={accent} />
          <line x1="10" y1="9.6" x2="10" y2="19.4" stroke={accent} />
        </svg>
      );

    case 'play':
      return (
        <svg {...common}>
          <path
            d="M7.5 6.4C7.5 5.2 8.8 4.5 9.8 5.1L18.2 10.7C19.1 11.3 19.1 12.7 18.2 13.3L9.8 18.9C8.8 19.5 7.5 18.8 7.5 17.6V6.4Z"
            stroke={accent}
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
        </svg>
      );

    case 'reset':
      return (
        <svg {...common}>
          <path d="M5.2 9.4C6.4 6.2 9.5 4.2 13 4.5C17.2 4.9 20.1 8.8 19.5 13C18.9 17.1 15 20 10.8 19.4C7.9 19 5.6 16.9 4.8 14.2" />
          <path d="M4.8 5.2V9.6H9.2" stroke={accent} />
          {active && <circle cx="12" cy="12" r="2.2" fill={fill} fillOpacity={fillOpacity} stroke="none" />}
        </svg>
      );

    case 'swap':
      return (
        <svg {...common}>
          <path d="M15.4 4.5L19.4 8.2L15.4 11.9" stroke={accent} />
          <line x1="4.8" y1="8.2" x2="19.2" y2="8.2" stroke={accent} />
          <path d="M8.6 12.1L4.6 15.8L8.6 19.5" />
          <line x1="4.8" y1="15.8" x2="19.2" y2="15.8" />
        </svg>
      );

    case 'sort':
      return (
        <svg {...common}>
          <path d="M8.2 8.2L12 4.4L15.8 8.2" stroke={accent} />
          <line x1="12" y1="4.6" x2="12" y2="10.8" stroke={accent} />
          <path d="M8.2 15.8L12 19.6L15.8 15.8" />
          <line x1="12" y1="13.2" x2="12" y2="19.4" />
        </svg>
      );

    case 'menu':
      return (
        <svg {...common}>
          <line x1="4.5" y1="6.8" x2="19.5" y2="6.8" stroke={accent} />
          <line x1="4.5" y1="12" x2="15.5" y2="12" />
          <line x1="4.5" y1="17.2" x2="19.5" y2="17.2" />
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
    case 'loader':
      return (
        <svg {...common} className={id === 'spinner' ? `orias-icon-spin ${className}` : className}>
          <circle cx="12" cy="12" r="8.2" strokeOpacity={0.28} />
          <path d="M12 3.8A8.2 8.2 0 0 1 20.2 12" stroke={accent} />
          <LineSpark cx={12} cy={3.8} r={2} color={spark} />
        </svg>
      );

    case 'wand':
      return (
        <svg {...common}>
          <path d="M4.6 19.4L13.4 10.6" />
          <path d="M10.6 10.6L13.4 13.4" stroke={accent} />
          <path
            d="M16.8 3.6Q17.1 7 20.4 7.2Q17.1 7.4 16.8 10.8Q16.5 7.4 13.2 7.2Q16.5 7 16.8 3.6Z"
            stroke={accent}
            fill={active ? spark : 'none'}
            fillOpacity={active ? 0.65 : undefined}
          />
          <LineSpark cx={10.2} cy={5} r={1.6} color={accent} />
          <LineSpark cx={19.4} cy={13.4} r={1.6} color={spark} />
        </svg>
      );

    case 'tabs-prism':
      return (
        <svg {...common}>
          <rect x="3.2" y="4.8" width="9.2" height="5.2" rx="2.6" stroke={accent} fill={activeFill} fillOpacity={activeFillOpacity} />
          <line x1="15.2" y1="7.4" x2="19.6" y2="7.4" />
          <rect x="3.2" y="12.4" width="17.6" height="7" rx="3.2" fill={activeFill} fillOpacity={activeFillOpacity} />
        </svg>
      );

    case 'dropdown-prism':
      return (
        <svg {...common}>
          <rect x="3.4" y="3.8" width="17.2" height="5.4" rx="2.7" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M15.4 5.9L17.1 7.5L18.8 5.9" stroke={accent} />
          <rect x="3.4" y="11.2" width="17.2" height="9" rx="3.4" fill={activeFill} fillOpacity={activeFillOpacity} />
          <line x1="6.8" y1="14.6" x2="13.4" y2="14.6" stroke={accent} />
          <line x1="6.8" y1="17.6" x2="11.2" y2="17.6" />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="5" fill={activeFill} fillOpacity={activeFillOpacity} />
          <LineSpark cx={12} cy={12} r={2.6} color={spark} />
        </svg>
      );
  }
}

/* ============================================================================
   SHARED KINETIC ICON BURST STAGE & ANIMATED ICON WRAPPER
   ============================================================================ */

export interface OriasIconBurstStageProps {
  size?: number;
  burstKey?: number;
  speedMultiplier?: 1 | 2;
  profile: IconKineticProfile;
  compact?: boolean;
  children: React.ReactNode;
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

/**
 * Shared Orias Kinetic Icon Burst Stage — Astral Halo Ring + 4-Starlight Orbit Burst + Kinetic Keyframe
 * Used identically across both OriasAnimatedIcon and OriasAnimatedAstrologyIcon.
 */
export function OriasIconBurstStage({
  size = 18,
  burstKey = 0,
  speedMultiplier = 1,
  profile,
  compact = false,
  children,
}: OriasIconBurstStageProps) {
  const isBursting = burstKey > 0;
  const ringDuration = `${460 * speedMultiplier}ms`;
  const reticleDuration = `${420 * speedMultiplier}ms`;
  const iconDuration = `${profile.durationMs * speedMultiplier}ms`;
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
                animation: `${profile.keyframe} ${iconDuration} ${profile.easing}`,
              }
            : undefined
        }
        className="relative z-10 inline-flex items-center justify-center will-change-transform"
      >
        {children}
      </span>
    </span>
  );
}

export interface OriasAnimatedIconProps {
  iconId: string;
  size?: number;
  strokeWidth?: number;
  variant?: IconStyleVariant;
  /** Fill enclosed shapes cleanly only when active (default false = pure clean linework) */
  active?: boolean;
  burstKey?: number;
  speedMultiplier?: 1 | 2;
  profile?: IconKineticProfile;
  compact?: boolean;
}

export function OriasAnimatedIcon({
  iconId,
  size = 18,
  strokeWidth = 1.75,
  variant = 'duotone-ice',
  active = false,
  burstKey = 0,
  speedMultiplier = 1,
  profile,
  compact = false,
}: OriasAnimatedIconProps) {
  const activeProfile = profile ?? getIconKineticProfile(iconId);

  return (
    <OriasIconBurstStage
      size={size}
      burstKey={burstKey}
      speedMultiplier={speedMultiplier}
      profile={activeProfile}
      compact={compact}
    >
      <OriasSvgIcon
        id={iconId}
        size={size}
        strokeWidth={strokeWidth}
        variant={variant}
        active={active}
      />
    </OriasIconBurstStage>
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
