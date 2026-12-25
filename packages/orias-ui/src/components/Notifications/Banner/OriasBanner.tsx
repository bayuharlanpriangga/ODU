import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { TONE_META, type NotificationTone } from '../shared';
import {
  OriasBannerBurnFx,
  type OriasBannerBurnSnapshot,
} from './OriasBannerBurnFx';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../../lib/context/OriasProvider';

export type { NotificationTone } from '../shared';

export interface OriasBannerProps {
  tone: NotificationTone;
  title: string;
  message: string;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  className?: string;
  testId?: string;
}

interface TicketToneTheme {
  surface: string;
  rim: string;
  lip: string;
  glow: string;
  seamColor: string;
  notchStroke: string;
  beaconBg: string;
  beaconBorder: string;
  beaconRing: string;
  btnSurface: string;
  btnRim: string;
  btnLip: string;
  btnText: string;
  pulseBeacon: boolean;
}

/**
 * Per-tone Orias Tri-Color Crystal Harmony (zero flat 1-color alert borders)
 */
const TICKET_TONE_THEME: Record<NotificationTone, TicketToneTheme> = {
  info: {
    surface:
      'linear-gradient(106deg, rgba(244, 240, 255, 0.96) 0%, rgba(240, 249, 255, 0.98) 48%, rgba(255, 255, 255, 0.98) 100%)',
    rim: 'linear-gradient(112deg, #7C5AF0 0%, #49A6F2 48%, #93D2FF 82%, #D4ECFF 100%)',
    lip: 'rgba(147, 200, 250, 0.66)',
    glow: 'rgba(73, 166, 242, 0.18)',
    seamColor: 'rgba(73, 166, 242, 0.36)',
    notchStroke: '#6CB8F6',
    beaconBg: 'linear-gradient(145deg, #FFFFFF 0%, #ECF6FF 55%, #EDE8FF 100%)',
    beaconBorder: 'rgba(116, 178, 246, 0.55)',
    beaconRing: 'rgba(73, 166, 242, 0.42)',
    btnSurface: 'linear-gradient(180deg, #FFFFFF 0%, #EDF6FF 65%, #E3F1FF 100%)',
    btnRim: 'linear-gradient(120deg, #7C5AF0 0%, #49A6F2 62%, #93D2FF 100%)',
    btnLip: 'rgba(130, 192, 248, 0.68)',
    btnText: 'text-[#0A549E]',
    pulseBeacon: false,
  },
  success: {
    surface:
      'linear-gradient(106deg, rgba(245, 240, 255, 0.97) 0%, rgba(244, 250, 255, 0.98) 54%, rgba(255, 251, 228, 0.96) 100%)',
    rim: 'linear-gradient(112deg, #6E42EE 0%, #49A6F2 48%, #93D2FF 72%, #FFD426 100%)',
    lip: 'rgba(176, 178, 242, 0.68)',
    glow: 'rgba(82, 39, 204, 0.16)',
    seamColor: 'rgba(124, 90, 240, 0.32)',
    notchStroke: '#9A84F5',
    beaconBg: 'linear-gradient(145deg, #FFFFFF 0%, #F3EEFF 52%, #FFF9D6 100%)',
    beaconBorder: 'rgba(138, 102, 245, 0.46)',
    beaconRing: 'rgba(124, 90, 240, 0.36)',
    btnSurface: 'linear-gradient(180deg, #FFFFFF 0%, #F4EFFF 65%, #E9E2FF 100%)',
    btnRim: 'linear-gradient(120deg, #6E42EE 0%, #49A6F2 56%, #FFD426 100%)',
    btnLip: 'rgba(164, 152, 238, 0.64)',
    btnText: 'text-[#5227CC]',
    pulseBeacon: false,
  },
  warning: {
    surface:
      'linear-gradient(106deg, rgba(255, 250, 224, 0.96) 0%, rgba(255, 253, 244, 0.98) 52%, rgba(246, 243, 255, 0.96) 100%)',
    rim: 'linear-gradient(112deg, #A38DF5 0%, #FFD426 46%, #F5B400 78%, #FFE57A 100%)',
    lip: 'rgba(236, 198, 76, 0.62)',
    glow: 'rgba(229, 184, 0, 0.18)',
    seamColor: 'rgba(229, 176, 0, 0.4)',
    notchStroke: '#E8B71A',
    beaconBg: 'linear-gradient(145deg, #FFFFFF 0%, #FFF7CE 58%, #F4EEFF 100%)',
    beaconBorder: 'rgba(235, 192, 46, 0.56)',
    beaconRing: 'rgba(255, 212, 38, 0.52)',
    btnSurface: 'linear-gradient(180deg, #FFFFFF 0%, #FFF8D4 65%, #FFF1B0 100%)',
    btnRim: 'linear-gradient(120deg, #9C80F5 0%, #F5B400 54%, #FFD426 100%)',
    btnLip: 'rgba(235, 194, 60, 0.65)',
    btnText: 'text-[#876200]',
    pulseBeacon: true,
  },
  danger: {
    surface:
      'linear-gradient(106deg, rgba(255, 242, 246, 0.97) 0%, rgba(255, 251, 253, 0.98) 54%, rgba(255, 248, 232, 0.96) 100%)',
    rim: 'linear-gradient(112deg, #8B46D9 0%, #F43F5E 48%, #FB7185 76%, #FCD34D 100%)',
    lip: 'rgba(244, 128, 152, 0.58)',
    glow: 'rgba(225, 29, 72, 0.16)',
    seamColor: 'rgba(244, 63, 94, 0.34)',
    notchStroke: '#F26480',
    beaconBg: 'linear-gradient(145deg, #FFFFFF 0%, #FFE8EE 58%, #F6EEFF 100%)',
    beaconBorder: 'rgba(244, 102, 132, 0.5)',
    beaconRing: 'rgba(244, 63, 94, 0.38)',
    btnSurface: 'linear-gradient(180deg, #FFFFFF 0%, #FFF0F3 65%, #FFE2E8 100%)',
    btnRim: 'linear-gradient(120deg, #8B46D9 0%, #F43F5E 56%, #FBBF24 100%)',
    btnLip: 'rgba(244, 124, 148, 0.62)',
    btnText: 'text-[#BE123C]',
    pulseBeacon: true,
  },
};

const BANNER_SIZE_CFG: Record<
  OriasScaleSize,
  {
    radius: string;
    bodyPad: string;
    stubPad: string;
    iconBox: string;
    iconSize: number;
    title: string;
    message: string;
    actionBtn: string;
    closeBtn: string;
  }
> = {
  sm: {
    radius: 'rounded-[18px]',
    bodyPad: 'pl-3.5 pr-3 py-3 gap-3',
    stubPad: 'pl-3 pr-3 py-2.5 gap-2',
    iconBox: 'w-8.5 h-8.5 rounded-[11px]',
    iconSize: 16,
    title: 'text-[13px]',
    message: 'text-[11.5px]',
    actionBtn: 'px-3 py-1.5 rounded-[10px] text-[11px]',
    closeBtn: 'w-7.5 h-7.5',
  },
  md: {
    radius: 'rounded-[20px]',
    bodyPad: 'pl-4 pr-3.5 py-3.5 gap-3.5',
    stubPad: 'pl-3.5 pr-3.5 py-3 gap-2.5',
    iconBox: 'w-9.5 h-9.5 rounded-[12px]',
    iconSize: 18,
    title: 'text-sm',
    message: 'text-xs',
    actionBtn: 'px-3.5 py-1.5 rounded-[11px] text-xs',
    closeBtn: 'w-8 h-8',
  },
  lg: {
    radius: 'rounded-[22px]',
    bodyPad: 'pl-5 pr-4 py-4 gap-4',
    stubPad: 'pl-4 pr-4 py-3.5 gap-2.5',
    iconBox: 'w-10.5 h-10.5 rounded-[13px]',
    iconSize: 20,
    title: 'text-base',
    message: 'text-[13px]',
    actionBtn: 'px-4 py-2 rounded-[12px] text-xs',
    closeBtn: 'w-8.5 h-8.5',
  },
};

/**
 * OriasBanner — 3D Full-HD+++ Crystal Herald Ticket Banner
 * Features true transparent semicircular ticket notches (works cleanly over grid or animated
 * backgrounds), luminous perforation seam separating Message Body from the Action/Close Stub,
 * per-tone tri-color Orias prism harmony, 3D beacon medallion, cursor optical glass sheen,
 * action stamp sweep, and smooth fold-out dismiss animation.
 */
export function OriasBanner({
  tone,
  title,
  message,
  size: rawSize,
  actionLabel,
  onAction,
  onDismiss,
  className = '',
  testId,
}: OriasBannerProps) {
  const resolvedSize = useOriasSize(rawSize);
  const sz = BANNER_SIZE_CFG[resolvedSize];
  const meta = TONE_META[tone];
  const theme = TICKET_TONE_THEME[tone];

  const ticketRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const leftHalfRef = useRef<HTMLDivElement>(null);
  const leftClipRef = useRef<HTMLDivElement>(null);
  const rightHalfRef = useRef<HTMLDivElement>(null);
  const rightClipRef = useRef<HTMLDivElement>(null);
  const reducedTimerRef = useRef<number | null>(null);

  const [notchX, setNotchX] = useState<number | null>(null);
  const [stampTick, setStampTick] = useState(0);
  const [burnSnapshot, setBurnSnapshot] = useState<OriasBannerBurnSnapshot | null>(null);
  const [collapsing, setCollapsing] = useState(false);
  const [reducedDismissing, setReducedDismissing] = useState(false);

  const isDismissing = burnSnapshot !== null || reducedDismissing;
  const hasStub = Boolean((actionLabel && onAction) || onDismiss);

  useEffect(() => {
    return () => {
      if (reducedTimerRef.current !== null) {
        window.clearTimeout(reducedTimerRef.current);
      }
    };
  }, []);

  // Measure exact perforation seam X coordinate so true transparent semicircular notches align to the sub-pixel
  useLayoutEffect(() => {
    if (!hasStub || isDismissing) {
      if (!hasStub) setNotchX(null);
      return;
    }

    const measureNotch = () => {
      const ticket = ticketRef.current;
      const seam = seamRef.current;
      if (!ticket || !seam) {
        setNotchX(null);
        return;
      }
      const ticketRect = ticket.getBoundingClientRect();
      const seamRect = seam.getBoundingClientRect();
      // Only show vertical notches when the stub sits beside the body (sm:+ single-row layout)
      if (seamRect.width <= 0 || seamRect.height < 20) {
        setNotchX(null);
        return;
      }
      const x = Math.round(seamRect.left - ticketRect.left + seamRect.width / 2);
      if (x > 36 && x < ticketRect.width - 28) {
        setNotchX(x);
      } else {
        setNotchX(null);
      }
    };

    measureNotch();

    const ticketNode = ticketRef.current;
    if (!ticketNode || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measureNotch);
    ro.observe(ticketNode);
    return () => ro.disconnect();
  }, [hasStub, actionLabel, resolvedSize, isDismissing]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isDismissing) return;
    const el = ticketRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--orias-my', `${py.toFixed(1)}%`);
  };

  const handleActionClick = () => {
    if (isDismissing) return;
    setStampTick((n) => n + 1);
    onAction?.();
  };

  const handleDismissClick = () => {
    if (!onDismiss || isDismissing) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ticket = ticketRef.current;
    if (prefersReduced || !ticket) {
      setReducedDismissing(true);
      reducedTimerRef.current = window.setTimeout(() => {
        onDismiss();
      }, 200);
      return;
    }

    const rect = ticket.getBoundingClientRect();
    const width = Math.max(120, Math.round(rect.width));
    const height = Math.max(48, Math.round(rect.height));
    const splitX =
      notchX !== null && notchX > 32 && notchX < width - 24
        ? notchX
        : Math.round(width * 0.68);

    setBurnSnapshot({ width, height, splitX });
  };

  const wrapStyle = {
    '--orias-banner-lip': theme.lip,
    '--orias-banner-glow': theme.glow,
    ...(burnSnapshot
      ? {
          height: collapsing ? 0 : burnSnapshot.height,
          ...(collapsing ? { marginTop: 0, marginBottom: 0 } : {}),
        }
      : {}),
  } as CSSProperties;

  const ticketStyle = {
    '--orias-banner-surface': theme.surface,
    '--orias-banner-rim': theme.rim,
    ...(notchX !== null ? { '--orias-notch-x': `${notchX}px` } : {}),
  } as CSSProperties;

  const btnStyle = {
    '--orias-banner-btn-surface': theme.btnSurface,
    '--orias-banner-btn-rim': theme.btnRim,
    '--orias-banner-btn-lip': theme.btnLip,
  } as CSSProperties;

  const renderTicketVisual = (interactive: boolean) => (
    <div className={`relative w-full ${interactive ? '' : 'h-full'}`}>
      {/* Precision Curved Prism Notch-Rim Caps (wrap seamlessly around the true transparent cutouts) */}
      {notchX !== null && (
        <>
          <svg
            aria-hidden="true"
            width="18"
            height="10"
            viewBox="0 0 18 10"
            fill="none"
            className="pointer-events-none absolute top-0 z-20 -translate-x-1/2"
            style={{ left: `${notchX}px` }}
          >
            <path
              d="M 1.5 0.5 A 7.5 7.5 0 0 0 16.5 0.5"
              stroke={theme.notchStroke}
              strokeWidth="1.65"
              strokeLinecap="round"
            />
          </svg>
          <svg
            aria-hidden="true"
            width="18"
            height="10"
            viewBox="0 0 18 10"
            fill="none"
            className="pointer-events-none absolute bottom-0 z-20 -translate-x-1/2"
            style={{ left: `${notchX}px` }}
          >
            <path
              d="M 1.5 9.5 A 7.5 7.5 0 0 1 16.5 9.5"
              stroke={theme.notchStroke}
              strokeWidth="1.65"
              strokeLinecap="round"
            />
          </svg>
        </>
      )}

      <div
        ref={interactive ? ticketRef : undefined}
        style={ticketStyle}
        onPointerMove={interactive ? handlePointerMove : undefined}
        className={`orias-banner-ticket ${
          notchX !== null ? 'orias-banner-ticket-notched' : ''
        } ${interactive ? '' : 'h-full'} ${sz.radius} flex flex-col sm:flex-row items-stretch overflow-hidden`}
      >
        {/* Tactile Prism Light Sweep on Action Click */}
        {interactive && stampTick > 0 && (
          <span
            key={`stamp-${stampTick}`}
            aria-hidden="true"
            className="orias-banner-stamp-sheen"
          />
        )}

        {/* LEFT MAIN TICKET CHAMBER: 3D Beacon Medallion + Announcement Copy */}
        <div className={`relative z-10 flex-1 min-w-0 flex items-start sm:items-center ${sz.bodyPad}`}>
          <div className="relative shrink-0 mt-0.5 sm:mt-0">
            {theme.pulseBeacon && interactive && (
              <span
                aria-hidden="true"
                className={`orias-banner-beacon-ring pointer-events-none absolute -inset-1 ${sz.iconBox}`}
                style={{ backgroundColor: theme.beaconRing }}
              />
            )}
            <span
              className={`relative ${sz.iconBox} inline-flex items-center justify-center shadow-[0_2.5px_0_rgba(182,176,236,0.45),inset_0_1.5px_0_rgba(255,255,255,1)]`}
              style={{
                backgroundImage: theme.beaconBg,
                border: `1.25px solid ${theme.beaconBorder}`,
              }}
            >
              <OriasAnimatedIcon
                iconId={meta.iconId}
                size={sz.iconSize}
                variant={meta.iconVariant}
                burstKey={interactive ? stampTick : 0}
                compact
              />
            </span>
          </div>

          <div className="min-w-0">
            <p className={`font-display ${sz.title} font-extrabold text-[#1A1429] tracking-[-0.015em] leading-snug`}>
              {title}
            </p>
            <p className={`mt-0.5 ${sz.message} text-[#585F76] leading-relaxed`}>
              {message}
            </p>
          </div>
        </div>

        {/* CENTER LUMINOUS PERFORATION SEAM (Visible on sm:+ beside the stub) */}
        {hasStub && (
          <div
            ref={interactive ? seamRef : undefined}
            aria-hidden="true"
            className="hidden sm:flex relative z-10 w-[10px] shrink-0 items-center justify-center py-2.5"
          >
            <span
              className="w-[1.5px] h-full rounded-full"
              style={{
                backgroundImage: `repeating-linear-gradient(to bottom, ${theme.seamColor} 0px, ${theme.seamColor} 4px, transparent 4px, transparent 8px)`,
              }}
            />
          </div>
        )}

        {/* RIGHT TICKET STUB: 3D Action Keycap + 3D Crystal Dismiss */}
        {hasStub && (
          <div
            className={`relative z-10 flex items-center justify-end sm:justify-center shrink-0 ${sz.stubPad} pt-0 sm:pt-2.5`}
          >
            {actionLabel && onAction && (
              <button
                type="button"
                tabIndex={interactive ? 0 : -1}
                onClick={interactive ? handleActionClick : undefined}
                style={btnStyle}
                className={`orias-banner-action-keycap ${sz.actionBtn} font-display font-bold ${theme.btnText} cursor-pointer whitespace-nowrap`}
              >
                {actionLabel}
              </button>
            )}
            {onDismiss && (
              <button
                type="button"
                tabIndex={interactive ? 0 : -1}
                onClick={interactive ? handleDismissClick : undefined}
                aria-label={interactive ? `Tutup banner ${title}` : undefined}
                className={`orias-modal-ctrl-btn ${sz.closeBtn} inline-flex items-center justify-center text-[#585F76] hover:text-[#5227CC] cursor-pointer shrink-0`}
              >
                <OriasAnimatedIcon iconId="close" size={13} variant="duotone-purple" compact />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      data-testid={testId}
      data-size={resolvedSize}
      data-tone={tone}
      style={wrapStyle}
      className={`orias-banner-ticket-wrap ${
        burnSnapshot ? 'orias-banner-tearing' : ''
      } ${collapsing ? 'orias-banner-collapsing' : ''} ${
        reducedDismissing ? 'orias-banner-dismissing' : ''
      } ${className}`}
    >
      {burnSnapshot ? (
        <>
          {/* Torn Left Ticket Half (Main Chamber) */}
          <div
            ref={leftHalfRef}
            aria-hidden="true"
            className="orias-banner-half-shadow pointer-events-none absolute top-0 left-0"
            style={{
              width: `${burnSnapshot.width}px`,
              height: `${burnSnapshot.height}px`,
              transformOrigin: '0 0',
              willChange: 'transform, opacity',
            }}
          >
            <div
              ref={leftClipRef}
              className="w-full h-full"
              style={{
                clipPath: `inset(0 ${Math.max(0, burnSnapshot.width - burnSnapshot.splitX)}px 0 0)`,
              }}
            >
              {renderTicketVisual(false)}
            </div>
          </div>

          {/* Torn Right Ticket Half (Action/Close Stub) */}
          <div
            ref={rightHalfRef}
            aria-hidden="true"
            className="orias-banner-half-shadow pointer-events-none absolute top-0 left-0"
            style={{
              width: `${burnSnapshot.width}px`,
              height: `${burnSnapshot.height}px`,
              transformOrigin: '0 0',
              willChange: 'transform, opacity',
            }}
          >
            <div
              ref={rightClipRef}
              className="w-full h-full"
              style={{
                clipPath: `inset(0 0 0 ${burnSnapshot.splitX}px)`,
              }}
            >
              {renderTicketVisual(false)}
            </div>
          </div>

          {/* 60fps Synchronized Perforation Tear Spark & Dual Arcane Magic Paper Burn Canvas */}
          <OriasBannerBurnFx
            tone={tone}
            snapshot={burnSnapshot}
            leftHalfRef={leftHalfRef}
            leftClipRef={leftClipRef}
            rightHalfRef={rightHalfRef}
            rightClipRef={rightClipRef}
            onBurnComplete={() => setCollapsing(true)}
            onAnimationEnd={() => onDismiss?.()}
          />
        </>
      ) : (
        renderTicketVisual(true)
      )}
    </div>
  );
}
