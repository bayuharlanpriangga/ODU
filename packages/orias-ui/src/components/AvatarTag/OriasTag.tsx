import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasTagVariant = 'prism' | 'soft' | 'outline' | 'solid';
export type OriasTagStatus = 'default' | 'info' | 'success' | 'warning' | 'danger';
export type OriasTagSize = 'sm' | 'md' | 'lg';
export type OriasTagShape = 'candy';

export interface OriasTagBaseProps {
  children: ReactNode;
  /** Visual framing style within the Orias Prism system (default `'prism'`) */
  variant?: OriasTagVariant;
  /** Optional semantic status for state badges (default `'default'`) */
  status?: OriasTagStatus;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Optional official Orias icon ID */
  iconId?: string;
  /** Optional glowing crystal jewel indicator */
  dot?: boolean;
  /** Optional iconic perched 4-point Citrine crystal star */
  sparkle?: boolean;
  /** Interactive selected state (turns into a toggleable enchanted filter chip) */
  selected?: boolean;
  /** Click handler for interactive filter/selectable tags */
  onClick?: () => void;
  /** Show tactile remove (`×`) crystal button */
  removable?: boolean;
  /** Called when remove button is clicked */
  onRemove?: () => void;
  className?: string;
  testId?: string;
}

export interface OriasTagProps extends OriasTagBaseProps {
  /** Tag silhouette (`'candy'` — Full-HD 3D Twist-Wrap Candy) */
  shape?: OriasTagShape | (string & {});
}

interface CandyTagPalette {
  text: string;
  dot: string;
  isDark: boolean;
  bodyTop: string;
  bodyMid: string;
  bodyBot: string;
  accentTop: string;
  accentBot: string;
  trim: string;
  stroke: string;
  shadow: string;
}

interface CandyTagSizeSpec {
  box: string;
  text: string;
  icon: number;
  dot: string;
  starSize: number;
  removeBtn: string;
  defaultSize: { w: number; h: number };
}

const CANDY_SIZE_SPECS: Record<OriasTagSize, CandyTagSizeSpec> = {
  sm: {
    box: 'min-h-[36px] pl-[26px] pr-[26px] py-[7px] gap-1.5',
    text: 'text-[10.5px]',
    icon: 11,
    dot: 'w-1.5 h-1.5',
    starSize: 11,
    removeBtn: 'w-3.5 h-3.5 text-[10px]',
    defaultSize: { w: 126, h: 36 },
  },
  md: {
    box: 'min-h-[42px] pl-[30px] pr-[30px] py-[8px] gap-1.5',
    text: 'text-xs',
    icon: 13,
    dot: 'w-2 h-2',
    starSize: 13,
    removeBtn: 'w-[18px] h-[18px] text-[11px]',
    defaultSize: { w: 146, h: 42 },
  },
  lg: {
    box: 'min-h-[48px] pl-[35px] pr-[35px] py-[9px] gap-2',
    text: 'text-[13px]',
    icon: 15,
    dot: 'w-2 h-2',
    starSize: 15,
    removeBtn: 'w-5 h-5 text-xs',
    defaultSize: { w: 168, h: 48 },
  },
};

const STATUS_PALETTES: Record<Exclude<OriasTagStatus, 'default'>, CandyTagPalette> = {
  info: {
    text: '#0A4B8F',
    dot: '#2196F3',
    isDark: false,
    bodyTop: '#F8FCFF',
    bodyMid: '#E3F3FF',
    bodyBot: '#C2E3FF',
    accentTop: '#63BAFA',
    accentBot: '#2584DF',
    trim: '#7D63F0',
    stroke: '#49A6F2',
    shadow: 'rgba(37, 132, 223, 0.28)',
  },
  success: {
    text: '#065F46',
    dot: '#10B981',
    isDark: false,
    bodyTop: '#F5FFF9',
    bodyMid: '#DCFCEB',
    bodyBot: '#B4F3D4',
    accentTop: '#34D399',
    accentBot: '#059669',
    trim: '#49A6F2',
    stroke: '#10B981',
    shadow: 'rgba(5, 150, 105, 0.26)',
  },
  warning: {
    text: '#7A4900',
    dot: '#F59E0B',
    isDark: false,
    bodyTop: '#FFFDF2',
    bodyMid: '#FFF3BF',
    bodyBot: '#FDE078',
    accentTop: '#FFD426',
    accentBot: '#D98A00',
    trim: '#7A54E8',
    stroke: '#E0A100',
    shadow: 'rgba(202, 138, 4, 0.28)',
  },
  danger: {
    text: '#9F1239',
    dot: '#E11D48',
    isDark: false,
    bodyTop: '#FFF7F9',
    bodyMid: '#FFE2EB',
    bodyBot: '#FEC4D6',
    accentTop: '#FB7185',
    accentBot: '#E11D48',
    trim: '#FFD426',
    stroke: '#F04368',
    shadow: 'rgba(225, 29, 72, 0.26)',
  },
};

function resolveCandyPalette(
  variant: OriasTagVariant,
  status: OriasTagStatus,
  selected: boolean
): CandyTagPalette {
  if (selected) {
    return {
      text: '#FFFFFF',
      dot: '#FFD426',
      isDark: true,
      bodyTop: '#7B54F7',
      bodyMid: '#562BD4',
      bodyBot: '#3915A3',
      accentTop: '#54B4FA',
      accentBot: '#2972D6',
      trim: '#FFD426',
      stroke: '#8E6FF8',
      shadow: 'rgba(45, 16, 130, 0.42)',
    };
  }

  if (status !== 'default') {
    return STATUS_PALETTES[status];
  }

  if (variant === 'solid') {
    return {
      text: '#FFFFFF',
      dot: '#FFD426',
      isDark: true,
      bodyTop: '#744CF0',
      bodyMid: '#5227CC',
      bodyBot: '#38139C',
      accentTop: '#FFE066',
      accentBot: '#E6A700',
      trim: '#74C2FA',
      stroke: '#8B68F5',
      shadow: 'rgba(38, 13, 107, 0.44)',
    };
  }

  if (variant === 'soft') {
    return {
      text: '#4C1D95',
      dot: '#6D42EC',
      isDark: false,
      bodyTop: '#FBF9FF',
      bodyMid: '#EFE7FF',
      bodyBot: '#DDD0FC',
      accentTop: '#9D7DF7',
      accentBot: '#6B42E4',
      trim: '#7BC4FA',
      stroke: '#A587F6',
      shadow: 'rgba(107, 66, 228, 0.24)',
    };
  }

  if (variant === 'outline') {
    return {
      text: '#1A1429',
      dot: '#49A6F2',
      isDark: false,
      bodyTop: '#FFFFFF',
      bodyMid: '#FAFCFF',
      bodyBot: '#EDF3FF',
      accentTop: '#9ED2FC',
      accentBot: '#56A9F0',
      trim: '#B6A2F5',
      stroke: '#B5C4E4',
      shadow: 'rgba(98, 118, 168, 0.22)',
    };
  }

  // 'prism' default — signature 4-color Orias crystal palette
  return {
    text: '#1A1429',
    dot: '#5227CC',
    isDark: false,
    bodyTop: '#FFFFFF',
    bodyMid: '#F5F1FF',
    bodyBot: '#E4EEFF',
    accentTop: '#7B54F7',
    accentBot: '#4A89EE',
    trim: '#FFD426',
    stroke: '#8D72EE',
    shadow: 'rgba(82, 39, 204, 0.22)',
  };
}

function PerchedStar({
  size = 13,
  animateKey,
}: {
  size?: number;
  animateKey?: number;
}) {
  return (
    <span
      key={animateKey}
      aria-hidden="true"
      className="orias-tag-star-pop pointer-events-none absolute -top-1.5 -right-1 z-20 inline-flex drop-shadow-[0_2px_3px_rgba(82,39,204,0.3)]"
    >
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
        <path
          d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
          fill="#FFD426"
          stroke="#C99700"
          strokeWidth="0.85"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="8" r="1.6" fill="#FFFFFF" />
      </svg>
    </span>
  );
}

/**
 * Full-HD 3D Twist-Wrap Candy (`Permen Bungkus Putar Ujung Kiri-Kanan`) Vector Sculpture:
 * - Left & Right Ends: Flared serrated/crimped cellophane-foil wrapper tails with radiating 3D fold pleats
 * - Twist Necks: Sculpted 3D overlapping spiral twist knots pinching both ends of the candy
 * - Center Core: Plump liquid-gloss 3D pillow bonbon with translucent edge candy stripes,
 *   curved glossy cellophane specular highlight arc, and luminous bottom bounce rim
 */
function Candy3DSvg({
  width,
  height,
  palette,
  uid,
}: {
  width: number;
  height: number;
  palette: CandyTagPalette;
  uid: string;
}) {
  const w = Math.max(96, width);
  const h = Math.max(34, height);
  const midY = h / 2;

  const tailW = Math.min(20, Math.max(15, h * 0.42));
  const leftEdgeX = 2.2;
  const rightEdgeX = w - 2.2;
  const leftPinchX = leftEdgeX + tailW;
  const rightPinchX = rightEdgeX - tailW;

  const pinchHalfH = Math.max(4.4, h * 0.145);
  const tailTopY = 2.4;
  const tailBotY = h - 2.4;

  const bodyTop = 3.2;
  const bodyBot = h - 3.2;
  const bodyH = bodyBot - bodyTop;
  const bodyR = bodyH * 0.48;
  const bodyLeftX = leftPinchX - 1.5;
  const bodyRightX = rightPinchX + 1.5;
  const bodyW = Math.max(24, bodyRightX - bodyLeftX);

  const zStep = (tailBotY - tailTopY) / 4;
  const leftTailPath = [
    `M ${leftPinchX.toFixed(2)} ${(midY - pinchHalfH).toFixed(2)}`,
    `C ${(leftPinchX - tailW * 0.42).toFixed(2)} ${(tailTopY + 2).toFixed(2)}, ${(leftEdgeX + 4).toFixed(2)} ${tailTopY.toFixed(2)}, ${(leftEdgeX + 1.2).toFixed(2)} ${tailTopY.toFixed(2)}`,
    `L ${(leftEdgeX + 3.4).toFixed(2)} ${(tailTopY + zStep * 0.5).toFixed(2)}`,
    `L ${leftEdgeX.toFixed(2)} ${(tailTopY + zStep * 1.0).toFixed(2)}`,
    `L ${(leftEdgeX + 3.6).toFixed(2)} ${(tailTopY + zStep * 1.5).toFixed(2)}`,
    `L ${leftEdgeX.toFixed(2)} ${(tailTopY + zStep * 2.0).toFixed(2)}`,
    `L ${(leftEdgeX + 3.6).toFixed(2)} ${(tailTopY + zStep * 2.5).toFixed(2)}`,
    `L ${leftEdgeX.toFixed(2)} ${(tailTopY + zStep * 3.0).toFixed(2)}`,
    `L ${(leftEdgeX + 3.4).toFixed(2)} ${(tailTopY + zStep * 3.5).toFixed(2)}`,
    `L ${(leftEdgeX + 1.2).toFixed(2)} ${tailBotY.toFixed(2)}`,
    `C ${(leftEdgeX + 4).toFixed(2)} ${tailBotY.toFixed(2)}, ${(leftPinchX - tailW * 0.42).toFixed(2)} ${(tailBotY - 2).toFixed(2)}, ${leftPinchX.toFixed(2)} ${(midY + pinchHalfH).toFixed(2)}`,
    'Z',
  ].join(' ');

  const rightTailPath = [
    `M ${rightPinchX.toFixed(2)} ${(midY - pinchHalfH).toFixed(2)}`,
    `C ${(rightPinchX + tailW * 0.42).toFixed(2)} ${(tailTopY + 2).toFixed(2)}, ${(rightEdgeX - 4).toFixed(2)} ${tailTopY.toFixed(2)}, ${(rightEdgeX - 1.2).toFixed(2)} ${tailTopY.toFixed(2)}`,
    `L ${(rightEdgeX - 3.4).toFixed(2)} ${(tailTopY + zStep * 0.5).toFixed(2)}`,
    `L ${rightEdgeX.toFixed(2)} ${(tailTopY + zStep * 1.0).toFixed(2)}`,
    `L ${(rightEdgeX - 3.6).toFixed(2)} ${(tailTopY + zStep * 1.5).toFixed(2)}`,
    `L ${rightEdgeX.toFixed(2)} ${(tailTopY + zStep * 2.0).toFixed(2)}`,
    `L ${(rightEdgeX - 3.6).toFixed(2)} ${(tailTopY + zStep * 2.5).toFixed(2)}`,
    `L ${rightEdgeX.toFixed(2)} ${(tailTopY + zStep * 3.0).toFixed(2)}`,
    `L ${(rightEdgeX - 3.4).toFixed(2)} ${(tailTopY + zStep * 3.5).toFixed(2)}`,
    `L ${(rightEdgeX - 1.2).toFixed(2)} ${tailBotY.toFixed(2)}`,
    `C ${(rightEdgeX - 4).toFixed(2)} ${tailBotY.toFixed(2)}, ${(rightPinchX + tailW * 0.42).toFixed(2)} ${(tailBotY - 2).toFixed(2)}, ${rightPinchX.toFixed(2)} ${(midY + pinchHalfH).toFixed(2)}`,
    'Z',
  ].join(' ');

  const rx = Math.min(bodyR, bodyW * 0.34);
  const candyCorePath = [
    `M ${(bodyLeftX + rx).toFixed(2)} ${bodyTop.toFixed(2)}`,
    `L ${(bodyRightX - rx).toFixed(2)} ${bodyTop.toFixed(2)}`,
    `C ${(bodyRightX + 1.5).toFixed(2)} ${bodyTop.toFixed(2)}, ${(bodyRightX + 1.5).toFixed(2)} ${bodyBot.toFixed(2)}, ${(bodyRightX - rx).toFixed(2)} ${bodyBot.toFixed(2)}`,
    `L ${(bodyLeftX + rx).toFixed(2)} ${bodyBot.toFixed(2)}`,
    `C ${(bodyLeftX - 1.5).toFixed(2)} ${bodyBot.toFixed(2)}, ${(bodyLeftX - 1.5).toFixed(2)} ${bodyTop.toFixed(2)}, ${(bodyLeftX + rx).toFixed(2)} ${bodyTop.toFixed(2)}`,
    'Z',
  ].join(' ');

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      aria-hidden="true"
      className="orias-tag-3d-svg pointer-events-none absolute inset-0 w-full h-full overflow-visible"
    >
      <defs>
        <linearGradient id={`${uid}-foil-l`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.accentTop} />
          <stop offset="48%" stopColor={palette.bodyMid} />
          <stop offset="100%" stopColor={palette.accentBot} />
        </linearGradient>
        <linearGradient id={`${uid}-foil-r`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={palette.accentTop} />
          <stop offset="48%" stopColor={palette.bodyMid} />
          <stop offset="100%" stopColor={palette.accentBot} />
        </linearGradient>
        <linearGradient id={`${uid}-core`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={palette.bodyTop} />
          <stop offset="46%" stopColor={palette.bodyMid} />
          <stop offset="86%" stopColor={palette.bodyBot} />
          <stop offset="100%" stopColor={palette.accentTop} stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={`${uid}-knot`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor={palette.accentTop} />
          <stop offset="100%" stopColor={palette.accentBot} />
        </linearGradient>
        <clipPath id={`${uid}-core-clip`}>
          <path d={candyCorePath} />
        </clipPath>
      </defs>

      {/* Left Flared Crimped Wrapper Tail */}
      <g
        className="orias-candy-tail-left"
        style={{ transformOrigin: `${leftPinchX}px ${midY}px` }}
      >
        <path
          d={leftTailPath}
          fill={`url(#${uid}-foil-l)`}
          stroke={palette.stroke}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d={`M ${(leftEdgeX + 3.5).toFixed(2)} ${(tailTopY + zStep * 0.85).toFixed(2)} Q ${(leftPinchX - tailW * 0.42).toFixed(2)} ${(midY - 3.6).toFixed(2)}, ${(leftPinchX - 1).toFixed(2)} ${(midY - 1.6).toFixed(2)}`}
          fill="none"
          stroke="rgba(255, 255, 255, 0.86)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d={`M ${(leftEdgeX + 3.2).toFixed(2)} ${midY.toFixed(2)} L ${(leftPinchX - 1).toFixed(2)} ${midY.toFixed(2)}`}
          fill="none"
          stroke={palette.stroke}
          strokeOpacity="0.48"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d={`M ${(leftEdgeX + 3.5).toFixed(2)} ${(tailBotY - zStep * 0.85).toFixed(2)} Q ${(leftPinchX - tailW * 0.42).toFixed(2)} ${(midY + 3.6).toFixed(2)}, ${(leftPinchX - 1).toFixed(2)} ${(midY + 1.6).toFixed(2)}`}
          fill="none"
          stroke="rgba(255, 255, 255, 0.56)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Right Flared Crimped Wrapper Tail */}
      <g
        className="orias-candy-tail-right"
        style={{ transformOrigin: `${rightPinchX}px ${midY}px` }}
      >
        <path
          d={rightTailPath}
          fill={`url(#${uid}-foil-r)`}
          stroke={palette.stroke}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d={`M ${(rightEdgeX - 3.5).toFixed(2)} ${(tailTopY + zStep * 0.85).toFixed(2)} Q ${(rightPinchX + tailW * 0.42).toFixed(2)} ${(midY - 3.6).toFixed(2)}, ${(rightPinchX + 1).toFixed(2)} ${(midY - 1.6).toFixed(2)}`}
          fill="none"
          stroke="rgba(255, 255, 255, 0.86)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d={`M ${(rightEdgeX - 3.2).toFixed(2)} ${midY.toFixed(2)} L ${(rightPinchX + 1).toFixed(2)} ${midY.toFixed(2)}`}
          fill="none"
          stroke={palette.stroke}
          strokeOpacity="0.48"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d={`M ${(rightEdgeX - 3.5).toFixed(2)} ${(tailBotY - zStep * 0.85).toFixed(2)} Q ${(rightPinchX + tailW * 0.42).toFixed(2)} ${(midY + 3.6).toFixed(2)}, ${(rightPinchX + 1).toFixed(2)} ${(midY + 1.6).toFixed(2)}`}
          fill="none"
          stroke="rgba(255, 255, 255, 0.56)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Plump Glossy 3D Pillow Candy Core */}
      <path
        d={candyCorePath}
        fill={`url(#${uid}-core)`}
        stroke={palette.stroke}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      <g clipPath={`url(#${uid}-core-clip)`}>
        <path
          d={`M ${(bodyLeftX + 1).toFixed(2)} ${(bodyTop - 2).toFixed(2)} Q ${(bodyLeftX + 12).toFixed(2)} ${midY.toFixed(2)}, ${(bodyLeftX + 5).toFixed(2)} ${(bodyBot + 2).toFixed(2)}`}
          fill="none"
          stroke={palette.accentTop}
          strokeOpacity={palette.isDark ? '0.38' : '0.26'}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d={`M ${(bodyRightX - 5).toFixed(2)} ${(bodyTop - 2).toFixed(2)} Q ${(bodyRightX - 12).toFixed(2)} ${midY.toFixed(2)}, ${(bodyRightX - 1).toFixed(2)} ${(bodyBot + 2).toFixed(2)}`}
          fill="none"
          stroke={palette.trim}
          strokeOpacity={palette.isDark ? '0.42' : '0.32'}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d={`M ${(bodyLeftX + rx * 0.65).toFixed(2)} ${(bodyTop + 3.1).toFixed(2)} L ${(bodyRightX - rx * 0.65).toFixed(2)} ${(bodyTop + 3.1).toFixed(2)}`}
          fill="none"
          stroke="rgba(255, 255, 255, 0.88)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <ellipse
          cx={bodyLeftX + rx * 0.42}
          cy={bodyTop + 5.2}
          rx="2.3"
          ry="1.2"
          transform={`rotate(-24 ${(bodyLeftX + rx * 0.42).toFixed(1)} ${(bodyTop + 5.2).toFixed(1)})`}
          fill="rgba(255, 255, 255, 0.85)"
        />
        <path
          d={`M ${(bodyLeftX + rx * 0.72).toFixed(2)} ${(bodyBot - 2.1).toFixed(2)} L ${(bodyRightX - rx * 0.72).toFixed(2)} ${(bodyBot - 2.1).toFixed(2)}`}
          fill="none"
          stroke="rgba(255, 255, 255, 0.62)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Left & Right Sculpted 3D Spiral Twist Knots */}
      <g>
        <rect
          x={leftPinchX - 3.6}
          y={midY - pinchHalfH - 1.2}
          width="5.6"
          height={pinchHalfH * 2 + 2.4}
          rx="2.8"
          transform={`rotate(-12 ${(leftPinchX - 0.8).toFixed(1)} ${midY.toFixed(1)})`}
          fill={`url(#${uid}-knot)`}
          stroke={palette.stroke}
          strokeWidth="1"
        />
        <path
          d={`M ${(leftPinchX - 2.8).toFixed(2)} ${(midY - pinchHalfH + 0.5).toFixed(2)} L ${(leftPinchX + 1.2).toFixed(2)} ${(midY + pinchHalfH - 0.5).toFixed(2)}`}
          stroke="rgba(255, 255, 255, 0.88)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
      <g>
        <rect
          x={rightPinchX - 2}
          y={midY - pinchHalfH - 1.2}
          width="5.6"
          height={pinchHalfH * 2 + 2.4}
          rx="2.8"
          transform={`rotate(12 ${(rightPinchX + 0.8).toFixed(1)} ${midY.toFixed(1)})`}
          fill={`url(#${uid}-knot)`}
          stroke={palette.stroke}
          strokeWidth="1"
        />
        <path
          d={`M ${(rightPinchX + 2.8).toFixed(2)} ${(midY - pinchHalfH + 0.5).toFixed(2)} L ${(rightPinchX - 1.2).toFixed(2)} ${(midY + pinchHalfH - 0.5).toFixed(2)}`}
          stroke="rgba(255, 255, 255, 0.88)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/**
 * OriasTag — Full-HD 3D Twist-Wrap Candy Tag (`Candy`)
 * Single sculpted Orias tag silhouette featuring flared crimped foil wrapper tails,
 * sculpted 3D spiral twist knots on both ends, and a glossy pillow bonbon body.
 */
export function OriasTag({
  children,
  variant = 'prism',
  status = 'default',
  size,
  iconId,
  dot = false,
  sparkle = false,
  selected = false,
  onClick,
  removable = false,
  onRemove,
  className = '',
  testId = 'orias-tag-candy',
}: OriasTagProps) {
  const resolvedSize = useOriasSize(size);
  const sz = CANDY_SIZE_SPECS[resolvedSize];
  const palette = resolveCandyPalette(variant, status, selected);
  const autoId = useId();
  const uid = `orias-cnd-${autoId.replace(/:/g, '')}`;

  const boxRef = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState(sz.defaultSize);
  const [popTick, setPopTick] = useState(0);

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const nextW = Math.round(rect.width) || sz.defaultSize.w;
      const nextH = Math.round(rect.height) || sz.defaultSize.h;
      setBox((prev) =>
        prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }
      );
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    return undefined;
  }, [sz.defaultSize.w, sz.defaultSize.h]);

  const showPerchedStar = sparkle || selected;
  const isInteractive = Boolean(onClick);

  const handleClick = () => {
    if (!onClick) return;
    setPopTick((n) => n + 1);
    onClick();
  };

  const wrapperDropShadow: CSSProperties = {
    filter: `drop-shadow(0 6px 11px ${palette.shadow})`,
  };

  const rootClasses = `orias-tag-root orias-tag-3d-candy relative inline-flex items-center overflow-visible select-none ${
    isInteractive
      ? 'orias-tag-interactive cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] rounded-xl'
      : ''
  } ${className}`;

  const innerNode = (
    <span
      ref={boxRef}
      className={`relative inline-flex items-center justify-center ${sz.box} ${sz.text}`}
      style={{ color: palette.text }}
    >
      <Candy3DSvg width={box.w} height={box.h} palette={palette} uid={uid} />
      <span className="relative z-10 inline-flex items-center gap-[inherit] min-w-0">
        {dot && (
          <span
            aria-hidden="true"
            className={`relative shrink-0 rounded-full ${sz.dot}`}
            style={{
              backgroundColor: palette.dot,
              boxShadow: `0 0 0 2px ${palette.dot}30`,
            }}
          />
        )}
        {iconId && (
          <OriasAnimatedIcon
            iconId={iconId}
            size={sz.icon + 1}
            variant={palette.isDark ? 'citrine-accent' : 'duotone-purple'}
            compact
          />
        )}
        <span className="truncate font-display font-bold tracking-[-0.01em] leading-none">
          {children}
        </span>
        {removable && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
            aria-label="Hapus tag"
            data-testid={`${testId}-remove`}
            className={`ml-0.5 shrink-0 ${sz.removeBtn} rounded-full inline-flex items-center justify-center font-bold leading-none transition-all duration-200 hover:rotate-90 hover:scale-110 cursor-pointer ${
              palette.isDark
                ? 'bg-white/20 hover:bg-[#FFD426] text-white hover:text-[#1A1429]'
                : 'bg-[#1A1429]/[0.08] hover:bg-[#FFE4EC] text-[#4C3F72] hover:text-[#E11D48]'
            }`}
          >
            ×
          </button>
        )}
      </span>
    </span>
  );

  if (onClick && !removable) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={selected}
        data-testid={testId}
        data-shape="candy"
        data-selected={selected ? 'true' : 'false'}
        style={wrapperDropShadow}
        className={rootClasses}
      >
        {innerNode}
        {showPerchedStar && <PerchedStar size={sz.starSize} animateKey={popTick} />}
      </button>
    );
  }

  return (
    <span
      data-testid={testId}
      data-shape="candy"
      data-selected={selected ? 'true' : 'false'}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      style={wrapperDropShadow}
      className={rootClasses}
      onClick={onClick ? handleClick : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick();
              }
            }
          : undefined
      }
    >
      {innerNode}
      {showPerchedStar && <PerchedStar size={sz.starSize} animateKey={popTick} />}
    </span>
  );
}

/** Named alias for the Candy 3D Tag */
export const OriasCandyTag = OriasTag;
