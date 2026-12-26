import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';

export type OriasPopoverPlacement = 'top' | 'bottom' | 'left' | 'right';
export type OriasPopoverAlign = 'start' | 'center' | 'end';
export type OriasPopoverTone = 'prism' | 'astral' | 'citrine' | 'ice';

export interface OriasPopoverProps {
  /** Trigger element that opens/closes the 3D cottage popover on click */
  trigger: ReactNode;
  /** Optional header title inside the 3D cottage house */
  title?: string;
  /** Optional small pill badge shown above/beside the title */
  badge?: string;
  /** Optional leading icon/emblem inside the popover header */
  icon?: ReactNode;
  /** Rich interactive content inside the cottage body */
  content: ReactNode;
  /** Optional interactive footer row styled as the cottage porch */
  footer?: ReactNode;
  /** Which side of the trigger the popover opens on (default 'bottom') */
  placement?: OriasPopoverPlacement;
  /** Cross-axis alignment for top/bottom placements (default 'center') */
  align?: OriasPopoverAlign;
  /** Orias cottage theme style (default 'prism') */
  tone?: OriasPopoverTone;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Controlled open state */
  open?: boolean;
  /** Initial uncontrolled open state */
  defaultOpen?: boolean;
  /** Callback whenever open state changes */
  onOpenChange?: (nextOpen: boolean) => void;
  /** Show top-right tactile close button (default true) */
  showCloseButton?: boolean;
  /** Show decorative animated Orias 4-point corner sparkles (default true) */
  showSparkles?: boolean;
  /** Optional width utility class override */
  widthClass?: string;
  /** Render wrapper as 'span' for inline text usage (e.g. inside <p>) or 'div' for block usage */
  inline?: boolean;
  disabled?: boolean;
  className?: string;
  testId?: string;
}

const POPOVER_SIZE_CFG: Record<
  OriasScaleSize,
  {
    width: string;
    roofH: string;
    header: string;
    title: string;
    body: string;
    footer: string;
    closeBtn: string;
  }
> = {
  sm: {
    width: 'w-[min(276px,88vw)]',
    roofH: 'h-[50px]',
    header: 'px-3.5 pt-2.5 pb-2 gap-2',
    title: 'text-[13.5px]',
    body: 'px-3.5 py-2.5 text-xs',
    footer: 'px-3.5 py-2.5',
    closeBtn: 'w-6 h-6 text-[11px]',
  },
  md: {
    width: 'w-[min(328px,86vw)]',
    roofH: 'h-[58px]',
    header: 'px-4.5 pt-3 pb-2.5 gap-2.5',
    title: 'text-[15px]',
    body: 'px-4.5 py-3 text-[13px]',
    footer: 'px-4.5 py-2.5',
    closeBtn: 'w-7 h-7 text-xs',
  },
  lg: {
    width: 'w-[min(388px,90vw)]',
    roofH: 'h-[66px]',
    header: 'px-5 pt-3.5 pb-3 gap-3',
    title: 'text-base',
    body: 'px-5 py-3.5 text-sm',
    footer: 'px-5 py-3',
    closeBtn: 'w-7.5 h-7.5 text-xs',
  },
};

const POP_ANIMATION: Record<OriasPopoverPlacement, string> = {
  top: 'orias-tooltip-pop-top',
  bottom: 'orias-tooltip-pop-bottom',
  left: 'orias-tooltip-pop-left',
  right: 'orias-tooltip-pop-right',
};

function resolveOuterPosition(
  placement: OriasPopoverPlacement,
  align: OriasPopoverAlign
): string {
  if (placement === 'left') return 'right-full top-1/2 -translate-y-1/2 mr-4';
  if (placement === 'right') return 'left-full top-1/2 -translate-y-1/2 ml-4';

  const vertical = placement === 'top' ? 'bottom-full mb-4' : 'top-full mt-4';
  const horizontal =
    align === 'start'
      ? 'left-0'
      : align === 'end'
      ? 'right-0'
      : 'left-1/2 -translate-x-1/2';

  return `${vertical} ${horizontal}`;
}

interface CottageToneSpec {
  roofTop: string;
  roofMid: string;
  roofShade: string;
  fasciaTop: string;
  fasciaShade: string;
  chimney: string;
  chimneyCap: string;
  atticGlow: string;
  gableWall: string;
  wallSurface: string;
  headerBorder: string;
  footerBg: string;
  badge: string;
  title: string;
  body: string;
  closeBtn: string;
  starPrimary: string;
  starSecondary: string;
  porchPlinth: string;
}

const POPOVER_TONE_STYLES: Record<OriasPopoverTone, CottageToneSpec> = {
  prism: {
    roofTop: '#A485FA',
    roofMid: '#734AEF',
    roofShade: '#4B28BE',
    fasciaTop: '#FFFFFF',
    fasciaShade: '#D7CCFA',
    chimney: '#EDE7FF',
    chimneyCap: '#FFE066',
    atticGlow: '#FFF4B8',
    gableWall: '#FAF8FF',
    wallSurface: 'orias-cottage-wall-prism text-[#1A1429]',
    headerBorder: 'border-[#E6E0FA]',
    footerBg: 'bg-gradient-to-b from-[#F5F1FF] to-[#EBF2FF] border-[#E0D9FA]',
    badge: 'bg-[#EFEAFE] border-[#D4C5FC] text-[#5227CC]',
    title: 'text-[#1A1429]',
    body: 'text-[#313852]',
    closeBtn:
      'bg-white/95 border-[#D7D2F5] text-[#5227CC] hover:bg-[#EFEAFE] shadow-[0_2px_0_rgba(124,90,240,0.22)]',
    starPrimary: '#FFD426',
    starSecondary: '#49A6F2',
    porchPlinth: 'rgba(130, 114, 214, 0.52)',
  },
  astral: {
    roofTop: '#7B5AF0',
    roofMid: '#4C2CC4',
    roofShade: '#281572',
    fasciaTop: '#D6C8FF',
    fasciaShade: '#7B5EE0',
    chimney: '#3B287A',
    chimneyCap: '#FFD426',
    atticGlow: '#FFE680',
    gableWall: '#23174E',
    wallSurface: 'orias-cottage-wall-astral text-[#F4F5FF]',
    headerBorder: 'border-[#3A2B72]',
    footerBg: 'bg-[#150E32]/90 border-[#3A2B72]',
    badge: 'bg-[#2E2060] border-[#7C5AF0]/60 text-[#FFD426]',
    title: 'text-[#FFFFFF]',
    body: 'text-[#E3E7F7]',
    closeBtn:
      'bg-[#281C54] border-[#523B9E] text-[#FFD426] hover:bg-[#34246C] shadow-[0_2px_0_rgba(0,0,0,0.45)]',
    starPrimary: '#FFD426',
    starSecondary: '#93D2FF',
    porchPlinth: 'rgba(12, 6, 36, 0.85)',
  },
  citrine: {
    roofTop: '#FFE37A',
    roofMid: '#F5BE22',
    roofShade: '#C88D08',
    fasciaTop: '#FFFFFF',
    fasciaShade: '#FFE9A3',
    chimney: '#FFF8DF',
    chimneyCap: '#9B7BFF',
    atticGlow: '#FFFFFF',
    gableWall: '#FFFDF2',
    wallSurface: 'orias-cottage-wall-citrine text-[#1A1429]',
    headerBorder: 'border-[#EED88A]',
    footerBg: 'bg-gradient-to-b from-[#FFF9DE] to-[#FFF0B8] border-[#EED88A]',
    badge: 'bg-white/90 border-[#E5B800] text-[#7A5900]',
    title: 'text-[#2D2100]',
    body: 'text-[#43350B]',
    closeBtn:
      'bg-white/95 border-[#E5B800] text-[#7A5900] hover:bg-white shadow-[0_2px_0_rgba(212,163,0,0.3)]',
    starPrimary: '#6E42EE',
    starSecondary: '#49A6F2',
    porchPlinth: 'rgba(196, 148, 12, 0.45)',
  },
  ice: {
    roofTop: '#9CD8FF',
    roofMid: '#55AEF5',
    roofShade: '#2877C8',
    fasciaTop: '#FFFFFF',
    fasciaShade: '#C8E6FF',
    chimney: '#EDF7FF',
    chimneyCap: '#FFE066',
    atticGlow: '#FFF6C8',
    gableWall: '#F7FBFF',
    wallSurface: 'orias-cottage-wall-ice text-[#1A1429]',
    headerBorder: 'border-[#C8E6FF]',
    footerBg: 'bg-gradient-to-b from-[#EEF7FF] to-[#DFF0FF] border-[#C8E6FF]',
    badge: 'bg-white border-[#93D2FF] text-[#0A549E]',
    title: 'text-[#122640]',
    body: 'text-[#244365]',
    closeBtn:
      'bg-white/95 border-[#93D2FF] text-[#0A549E] hover:bg-[#E5F4FF] shadow-[0_2px_0_rgba(73,166,242,0.28)]',
    starPrimary: '#FFD426',
    starSecondary: '#6E42EE',
    porchPlinth: 'rgba(62, 142, 224, 0.42)',
  },
};

/**
 * Full-HD 3D Single-Roof Gable Cottage Crown SVG
 * Features overhanging 3D beveled eaves, sculpted shingle highlight streaks,
 * a miniature chimney with fluffy cotton smoke puff, and a glowing round attic window!
 */
function CottageRoof3D({
  toneCfg,
  uid,
  heightClass,
}: {
  toneCfg: CottageToneSpec;
  uid: string;
  heightClass: string;
}) {
  return (
    <div className={`relative w-[calc(100%+20px)] -ml-[10px] ${heightClass} pointer-events-none select-none z-20 -mb-[2px]`}>
      <svg
        viewBox="0 0 340 68"
        preserveAspectRatio="none"
        className="w-full h-full block overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`roof-slope-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor={toneCfg.roofTop} />
            <stop offset="52%" stopColor={toneCfg.roofMid} />
            <stop offset="100%" stopColor={toneCfg.roofShade} />
          </linearGradient>
          <linearGradient id={`fascia-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={toneCfg.fasciaTop} />
            <stop offset="100%" stopColor={toneCfg.fasciaShade} />
          </linearGradient>
          <radialGradient id={`attic-${uid}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor={toneCfg.atticGlow} />
            <stop offset="100%" stopColor="#F2B824" />
          </radialGradient>
        </defs>

        {/* Cute 3D Miniature Chimney on Upper-Right Slope + Cotton Cloud Smoke Wisp */}
        <g>
          <circle cx="268" cy="3" r="6.5" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="277" cy="-3" r="5" fill="#EFEAFF" fillOpacity="0.82" />
          <circle cx="260" cy="-2" r="4.2" fill="#E6F4FF" fillOpacity="0.82" />
          <rect
            x="252"
            y="10"
            width="24"
            height="32"
            rx="4"
            fill={toneCfg.chimney}
            stroke="rgba(98, 76, 168, 0.25)"
            strokeWidth="1.2"
          />
          <rect
            x="248"
            y="8"
            width="32"
            height="7"
            rx="3.5"
            fill={toneCfg.chimneyCap}
            stroke="rgba(98, 76, 168, 0.22)"
            strokeWidth="1"
          />
        </g>

        {/* Underside 3D Shadowed Roof Soffit Overhanging the House Walls */}
        <path
          d="M 4 64 L 170 9 L 336 64 L 328 68 L 170 20 L 12 68 Z"
          fill={toneCfg.roofShade}
          opacity="0.72"
        />

        {/* Main Sculpted Single-Roof Pitched Slope (3D Beveled Exterior) */}
        <path
          d="M 2 60 Q 86 30 170 4 Q 254 30 338 60 L 328 65 L 170 15 L 12 65 Z"
          fill={`url(#roof-slope-${uid})`}
        />

        {/* Crisp Shingle Ridge Glint Along Roof Crest */}
        <path
          d="M 18 56 Q 94 29 170 7"
          stroke="#FFFFFF"
          strokeOpacity="0.46"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Sculpted Triangular Gable Wall Tucked Beneath the Single Pitched Roof */}
        <path
          d="M 14 67 L 170 17 L 326 67 Z"
          fill={toneCfg.gableWall}
        />

        {/* Thick 3D Porcelain Fascia Eave Trim Framing Both Slopes of the 1 Roof */}
        <path
          d="M 4 61 L 170 8 L 336 61 L 327 66 L 170 17 L 13 66 Z"
          fill={`url(#fascia-${uid})`}
          stroke="rgba(110, 74, 214, 0.28)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Roof Ridge Star Finial Perched at the Apex */}
        <path
          d="M 170 -3 L 172.8 4 L 179.8 6.8 L 172.8 9.6 L 170 16.6 L 167.2 9.6 L 160.2 6.8 L 167.2 4 Z"
          fill="#FFE066"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {/* Glowing Round Cottage Attic Window Centered in Gable */}
        <circle cx="170" cy="45" r="14.5" fill="#C9BEF8" fillOpacity="0.45" />
        <circle
          cx="170"
          cy="45"
          r="11.5"
          fill={`url(#attic-${uid})`}
          stroke={toneCfg.roofMid}
          strokeWidth="1.6"
        />
        <line x1="170" y1="33.5" x2="170" y2="56.5" stroke={toneCfg.roofMid} strokeWidth="1.35" opacity="0.72" />
        <line x1="158.5" y1="45" x2="181.5" y2="45" stroke={toneCfg.roofMid} strokeWidth="1.35" opacity="0.72" />
      </svg>
    </div>
  );
}

/**
 * OriasPopover — Full-HD 3D Single-Roof Fairytale Cottage House Popover
 * Click-triggered interactive dialog shaped as a sculpted 3D one-roof cottage with
 * overhanging beveled eaves, miniature chimney + cloud puff, glowing round attic window,
 * porcelain house walls, and a cozy porch footer!
 */
export function OriasPopover({
  trigger,
  title,
  badge,
  icon,
  content,
  footer,
  placement = 'bottom',
  align = 'center',
  tone = 'prism',
  size,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  showCloseButton = true,
  showSparkles = true,
  widthClass,
  inline = false,
  disabled = false,
  className = '',
  testId = 'orias-popover',
}: OriasPopoverProps) {
  const uid = useId().replace(/:/g, '');
  const resolvedSize = useOriasSize(size);
  const popSz = POPOVER_SIZE_CFG[resolvedSize];
  const effectiveWidthClass = widthClass ?? popSz.width;
  const popoverId = useId();
  const titleId = useId();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const rootRef = useRef<HTMLSpanElement | null>(null);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen, setOpen]);

  const styleCfg = POPOVER_TONE_STYLES[tone];
  const outerPos = resolveOuterPosition(placement, align);

  return (
    <span
      ref={rootRef}
      data-testid={testId}
      data-open={isOpen ? 'true' : 'false'}
      data-tone={tone}
      className={`relative ${inline ? 'inline-block align-baseline' : 'inline-flex items-center w-fit h-fit self-start'} ${className}`}
    >
      <span
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-expanded={isOpen}
        aria-controls={isOpen ? popoverId : undefined}
        aria-haspopup="dialog"
        aria-disabled={disabled || undefined}
        data-testid={`${testId}-trigger`}
        onClick={(e) => {
          if (disabled) return;
          e.stopPropagation();
          setOpen(!isOpen);
        }}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(!isOpen);
          }
        }}
        className={inline ? 'inline cursor-pointer' : 'inline-flex items-center cursor-pointer'}
      >
        {trigger}
      </span>

      {isOpen && !disabled && (
        <span
          id={popoverId}
          role="dialog"
          aria-labelledby={title ? titleId : undefined}
          data-testid={`${testId}-panel`}
          data-placement={placement}
          data-tone={tone}
          data-size={resolvedSize}
          onClick={(e) => e.stopPropagation()}
          className={`pointer-events-auto absolute z-50 block ${effectiveWidthClass} ${outerPos}`}
        >
          <span
            className={`orias-cottage-popover relative block text-left ${POP_ANIMATION[placement]}`}
          >
            {/* Floating Animated Orias Stardust Sparkles Around Cottage Roof */}
            {showSparkles && (
              <>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="orias-tooltip-glint pointer-events-none absolute -top-2 -left-1 z-30"
                >
                  <path
                    d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
                    fill={styleCfg.starPrimary}
                  />
                </svg>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="orias-tooltip-glint pointer-events-none absolute -bottom-2 -right-2 z-30"
                  style={{ animationDelay: '260ms' }}
                >
                  <path
                    d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
                    fill={styleCfg.starSecondary}
                  />
                </svg>
              </>
            )}

            {/* 1. SCULPTED 3D SINGLE-ROOF GABLE COTTAGE CROWN */}
            <CottageRoof3D
              toneCfg={styleCfg}
              uid={uid}
              heightClass={popSz.roofH}
            />

            {/* 2. 3D PORCELAIN COTTAGE WALLS & COZY PORCH FOUNDATION */}
            <span
              className={`relative z-10 block rounded-b-[18px] rounded-t-[4px] overflow-hidden ${styleCfg.wallSurface}`}
            >
              {/* Soft Cast Shadow Falling From Overhanging Roof Eaves Onto Cottage Wall */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-b from-[#5227CC]/12 to-transparent"
              />

              {/* Cottage Header Band */}
              {(title || badge || icon || showCloseButton) && (
                <span
                  className={`relative z-10 flex items-start justify-between ${popSz.header} border-b ${styleCfg.headerBorder}`}
                >
                  <span className="flex items-start gap-2.5 min-w-0">
                    {icon && (
                      <span className="shrink-0 mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-[10px] bg-white/85 border border-[#D8CEFF] shadow-[0_2px_0_rgba(82,39,204,0.16)]">
                        {icon}
                      </span>
                    )}
                    <span className="block min-w-0">
                      {badge && (
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 mb-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wider leading-none ${styleCfg.badge}`}
                        >
                          <span aria-hidden="true">✦</span>
                          <span>{badge}</span>
                        </span>
                      )}
                      {title && (
                        <span
                          id={titleId}
                          className={`block font-display ${popSz.title} font-extrabold tracking-tight leading-snug ${styleCfg.title}`}
                        >
                          {title}
                        </span>
                      )}
                    </span>
                  </span>

                  {showCloseButton && (
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Tutup popover"
                      data-testid={`${testId}-close`}
                      className={`shrink-0 ${popSz.closeBtn} rounded-[9px] border inline-flex items-center justify-center font-extrabold transition-transform duration-150 active:translate-y-[1px] cursor-pointer ${styleCfg.closeBtn}`}
                    >
                      ✕
                    </button>
                  )}
                </span>
              )}

              {/* Interactive Cottage Room Body */}
              <span className={`relative z-10 block ${popSz.body} leading-relaxed ${styleCfg.body}`}>
                {content}
              </span>

              {/* Optional Cottage Porch Step Footer */}
              {footer && (
                <span
                  className={`relative z-10 flex flex-wrap items-center justify-between gap-2 ${popSz.footer} border-t ${styleCfg.footerBg}`}
                >
                  {footer}
                </span>
              )}
            </span>

            {/* Sculpted 3D Cottage Stone-Step Foundation Lip */}
            <span
              aria-hidden="true"
              className="pointer-events-none block mx-2 h-[5px] rounded-b-[10px]"
              style={{
                background: `linear-gradient(180deg, ${styleCfg.porchPlinth} 0%, transparent 100%)`,
              }}
            />
          </span>
        </span>
      )}
    </span>
  );
}
