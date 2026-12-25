import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { OriasButton } from '../../Buttons/OriasButton';
import { OriasEmptyArtwork } from './OriasEmptyArtwork';
import { OriasEmptySnowglobeFx } from './OriasEmptySnowglobeFx';

export type OriasEmptyIllustration = 'empty' | 'search' | 'offline' | 'error' | 'inbox';
export type OriasEmptyStateSize = 'sm' | 'md' | 'lg';

export interface OriasEmptyStateProps {
  /** Handcrafted Orias 3D crystal diorama preset or custom ReactNode (default `'empty'`) */
  illustration?: OriasEmptyIllustration | ReactNode;
  /** Main headline */
  title: string;
  /** Helpful concise guidance */
  description?: string;
  /** Primary action button label */
  actionLabel?: string;
  /** Primary action handler */
  onAction?: () => void;
  /** Optional secondary action label */
  secondaryActionLabel?: string;
  /** Secondary action handler */
  onSecondaryAction?: () => void;
  /** Custom action slot (overrides default buttons when provided) */
  actions?: ReactNode;
  /** Visual scale (default `'md'`) */
  size?: OriasEmptyStateSize;
  /** Render without outer crystal frame so it blends directly into any container (default false) */
  frameless?: boolean;
  className?: string;
  testId?: string;
}

const SIZE_CONFIG: Record<
  OriasEmptyStateSize,
  { pad: string; dome: number; art: number; title: string; desc: string }
> = {
  sm: {
    pad: 'px-5 py-7',
    dome: 122,
    art: 86,
    title: 'text-base',
    desc: 'text-xs max-w-xs',
  },
  md: {
    pad: 'px-6 py-10',
    dome: 156,
    art: 112,
    title: 'text-lg sm:text-xl',
    desc: 'text-xs sm:text-sm max-w-md',
  },
  lg: {
    pad: 'px-8 py-14',
    dome: 184,
    art: 132,
    title: 'text-xl sm:text-2xl',
    desc: 'text-sm max-w-lg',
  },
};

const DOME_AURA_BY_KIND: Record<
  OriasEmptyIllustration,
  { halo: string; portalGlow: string; rimStart: string; rimMid: string; rimEnd: string }
> = {
  empty: {
    halo: 'radial-gradient(circle, rgba(167, 139, 250, 0.26) 0%, rgba(147, 210, 255, 0.16) 52%, rgba(255, 255, 255, 0) 74%)',
    portalGlow: 'rgba(110, 66, 238, 0.34)',
    rimStart: '#7C5AF0',
    rimMid: '#49A6F2',
    rimEnd: '#FFD426',
  },
  search: {
    halo: 'radial-gradient(circle, rgba(73, 166, 242, 0.28) 0%, rgba(124, 90, 240, 0.16) 52%, rgba(255, 255, 255, 0) 74%)',
    portalGlow: 'rgba(73, 166, 242, 0.36)',
    rimStart: '#49A6F2',
    rimMid: '#7C5AF0',
    rimEnd: '#93D2FF',
  },
  inbox: {
    halo: 'radial-gradient(circle, rgba(147, 210, 255, 0.26) 0%, rgba(167, 139, 250, 0.18) 52%, rgba(255, 255, 255, 0) 74%)',
    portalGlow: 'rgba(124, 90, 240, 0.32)',
    rimStart: '#6E42EE',
    rimMid: '#93D2FF',
    rimEnd: '#FFD426',
  },
  offline: {
    halo: 'radial-gradient(circle, rgba(147, 210, 255, 0.26) 0%, rgba(255, 212, 38, 0.15) 52%, rgba(255, 255, 255, 0) 74%)',
    portalGlow: 'rgba(124, 90, 240, 0.3)',
    rimStart: '#8C62F2',
    rimMid: '#93D2FF',
    rimEnd: '#FFD426',
  },
  error: {
    halo: 'radial-gradient(circle, rgba(251, 113, 133, 0.24) 0%, rgba(139, 70, 217, 0.18) 52%, rgba(255, 255, 255, 0) 74%)',
    portalGlow: 'rgba(244, 63, 94, 0.28)',
    rimStart: '#8B46D9',
    rimMid: '#FB7185',
    rimEnd: '#FFD426',
  },
};

/**
 * OriasEmptyState — Levitating 3D Crystal Snowglobe Diorama + Reactive Prism Portal
 * Combines 5 handcrafted Full-HD+++ 3D porcelain-crystal artworks inside a translucent
 * interactive snowglobe dome (click to swirl stardust & trigger playful object reactions),
 * multi-layer 3D cursor parallax, and an underside prism portal ring that brightens and
 * accelerates when the user hovers the primary action CTA.
 */
export function OriasEmptyState({
  illustration = 'empty',
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  actions,
  size = 'md',
  frameless = false,
  className = '',
  testId = 'orias-empty-state',
}: OriasEmptyStateProps) {
  const cfg = SIZE_CONFIG[size];
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');

  const stageRef = useRef<HTMLDivElement>(null);
  const domeShakeRef = useRef<HTMLSpanElement>(null);
  const pointerRef = useRef({ nx: 0, ny: 0, vx: 0, vy: 0, active: false });

  const [look, setLook] = useState({ x: 0, y: 0 });
  const [swirlTick, setSwirlTick] = useState(0);
  const [actionHovered, setActionHovered] = useState(false);

  const isPreset =
    typeof illustration === 'string' &&
    (['empty', 'search', 'offline', 'error', 'inbox'] as const).includes(
      illustration as OriasEmptyIllustration
    );
  const presetKind = (isPreset ? illustration : 'empty') as OriasEmptyIllustration;
  const aura = DOME_AURA_BY_KIND[presetKind];

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--orias-my', `${py.toFixed(1)}%`);

    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));

    const prev = pointerRef.current;
    pointerRef.current = {
      nx,
      ny,
      vx: Math.max(-2.5, Math.min(2.5, (nx - prev.nx) * 18)),
      vy: Math.max(-2.5, Math.min(2.5, (ny - prev.ny) * 18)),
      active: true,
    };
    setLook({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    pointerRef.current = { nx: 0, ny: 0, vx: 0, vy: 0, active: false };
    setLook({ x: 0, y: 0 });
  };

  const triggerActionReaction = () => {
    setSwirlTick((n) => n + 1);
    const el = domeShakeRef.current;
    if (el) {
      el.classList.remove('orias-empty-dome-shake');
      void el.offsetWidth;
      el.classList.add('orias-empty-dome-shake');
    }
  };

  const handlePrimaryActionClick = () => {
    triggerActionReaction();
    onAction?.();
  };

  const handleSecondaryActionClick = () => {
    setSwirlTick((n) => n + 1);
    onSecondaryAction?.();
  };

  const portalStyle = {
    '--orias-empty-portal-glow': aura.portalGlow,
  } as CSSProperties;

  return (
    <div
      ref={stageRef}
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`w-full flex flex-col items-center justify-center text-center ${cfg.pad} ${
        frameless ? '' : 'orias-empty-crystal-stage rounded-[26px]'
      } ${className}`}
    >
      {/* Visual Stage: Levitating 3D Crystal Snowglobe + Reactive Prism Portal */}
      <div className="relative mb-6 flex flex-col items-center justify-center select-none">
        {isPreset ? (
          <div
            className="relative flex flex-col items-center justify-center"
            style={{ width: `${cfg.dome}px`, height: `${cfg.dome + 22}px` }}
          >
            {/* Back Atmospheric Prism Halo (Depth Layer 0.35) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full transition-transform duration-300 ease-out"
              style={{
                width: `${cfg.dome * 1.48}px`,
                height: `${cfg.dome * 1.32}px`,
                top: `${-cfg.dome * 0.14}px`,
                background: aura.halo,
                transform: `translate3d(${(look.x * -7).toFixed(1)}px, ${(look.y * -5).toFixed(1)}px, 0) scale(${actionHovered ? 1.12 : 1})`,
              }}
            />

            {/* Orbiting Outer 4-Point Orias Constellation Sparkles */}
            <svg
              aria-hidden="true"
              width={cfg.dome + 52}
              height={cfg.dome + 32}
              viewBox="0 0 210 190"
              fill="none"
              className="pointer-events-none absolute -top-3 overflow-visible transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${(look.x * -5).toFixed(1)}px, ${(look.y * -4).toFixed(1)}px, 0)`,
              }}
            >
              <path
                d="M20 42L22.2 47.8L28 50L22.2 52.2L20 58L17.8 52.2L12 50L17.8 47.8L20 42Z"
                fill="#FFD426"
                className="orias-bc-twinkle"
              />
              <path
                d="M190 32L191.8 36.8L196.6 38.6L191.8 40.4L190 45.2L188.2 40.4L183.4 38.6L188.2 36.8L190 32Z"
                fill="#49A6F2"
                className="orias-bc-twinkle"
                style={{ animationDelay: '0.9s' }}
              />
              <circle cx="182" cy="126" r="3" fill="#A78BFA" fillOpacity="0.65" />
              <circle cx="28" cy="132" r="2.4" fill="#FFD426" fillOpacity="0.8" />
            </svg>

            {/* Levitating Reactive Prism Portal Ring Beneath the Snowglobe */}
            <div
              aria-hidden="true"
              style={portalStyle}
              className={`orias-empty-portal-wrap pointer-events-none absolute bottom-0 flex items-center justify-center ${
                actionHovered ? 'orias-empty-portal-active' : ''
              }`}
            >
              <div
                className="orias-empty-portal-ring"
                style={{ width: `${cfg.dome * 0.88}px`, height: `${cfg.dome * 0.88}px` }}
              />
              <div
                className="orias-empty-portal-inner"
                style={{ width: `${cfg.dome * 0.62}px`, height: `${cfg.dome * 0.62}px` }}
              />
              <div
                className="orias-empty-portal-core"
                style={{ width: `${cfg.dome * 0.56}px`, height: `${cfg.dome * 0.56}px` }}
              />
            </div>

            {/* Levitating 3D Crystal Snowglobe Dome (Non-clickable Visual Diorama — Reactive to Action Button) */}
            <div
              className="orias-empty-float relative z-10"
              style={{ width: `${cfg.dome}px`, height: `${cfg.dome}px` }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none relative block w-full h-full rounded-full"
                style={{
                  transform: `perspective(760px) rotateY(${(look.x * 9).toFixed(2)}deg) rotateX(${(-look.y * 7.5).toFixed(2)}deg)`,
                  transition: 'transform 180ms ease-out',
                }}
              >
                <span
                  ref={domeShakeRef}
                  className="relative block w-full h-full rounded-full"
                >
                {/* Back Translucent Crystal Sphere Base */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 24%, rgba(255, 255, 255, 0.94) 0%, rgba(246, 243, 255, 0.72) 48%, rgba(226, 241, 255, 0.58) 78%, rgba(214, 198, 255, 0.45) 100%)',
                    boxShadow: actionHovered
                      ? '0 22px 38px -14px rgba(82, 39, 204, 0.34), inset 0 4px 14px rgba(255, 255, 255, 0.95), inset 0 -14px 24px rgba(124, 90, 240, 0.18)'
                      : '0 18px 32px -16px rgba(82, 39, 204, 0.24), inset 0 4px 12px rgba(255, 255, 255, 0.92), inset 0 -12px 20px rgba(124, 90, 240, 0.14)',
                    transition: 'box-shadow 260ms ease',
                  }}
                />

                {/* Inner 3D Diorama Object (Depth Layer 1.0, Keyed Crystal Bloom Enter) */}
                <span
                  key={`art-wrap-${presetKind}`}
                  className="orias-empty-art-enter pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
                  style={{
                    transform: `translate3d(${(look.x * 5.5).toFixed(1)}px, ${(look.y * 4).toFixed(1)}px, 0)`,
                    transition: 'transform 160ms ease-out',
                  }}
                >
                  <OriasEmptyArtwork
                    kind={presetKind}
                    size={cfg.art}
                    boopTick={swirlTick}
                    actionHovered={actionHovered}
                    lookX={look.x}
                    lookY={look.y}
                  />
                </span>

                {/* 60fps Interactive Snowglobe Stardust Vortex + Rising Portal Motes */}
                <OriasEmptySnowglobeFx
                  kind={presetKind}
                  domeSize={cfg.dome}
                  swirlTick={swirlTick}
                  actionHovered={actionHovered}
                  pointerRef={pointerRef}
                />

                {/* Front Optical Crystal Dome Glass Specular & Tri-Color Prism Rim (Depth Layer 1.35) */}
                <svg
                  aria-hidden="true"
                  width={cfg.dome}
                  height={cfg.dome}
                  viewBox="0 0 160 160"
                  fill="none"
                  className="pointer-events-none absolute inset-0 z-30 overflow-visible"
                >
                  <defs>
                    <linearGradient id={`${uid}-dome-rim`} x1="16" y1="12" x2="144" y2="148" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor={aura.rimStart} stopOpacity="0.72" />
                      <stop offset="52%" stopColor={aura.rimMid} stopOpacity="0.68" />
                      <stop offset="100%" stopColor={aura.rimEnd} stopOpacity="0.76" />
                    </linearGradient>
                    <linearGradient id={`${uid}-glass-glare`} x1="28" y1="18" x2="90" y2="72" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id={`${uid}-caustic`} x1="56" y1="142" x2="132" y2="112" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.62" />
                      <stop offset="55%" stopColor="#C4B5FD" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#FFD426" stopOpacity="0.48" />
                    </linearGradient>
                  </defs>

                  {/* Outer Tri-Color Prism Glass Rim */}
                  <circle
                    cx="80"
                    cy="80"
                    r="78.2"
                    stroke={`url(#${uid}-dome-rim)`}
                    strokeWidth="2"
                  />
                  {/* Inner Crisp White Fresnel Ring */}
                  <circle
                    cx="80"
                    cy="80"
                    r="75.8"
                    stroke="#FFFFFF"
                    strokeOpacity="0.72"
                    strokeWidth="1.2"
                  />

                  {/* Refractive Top-Left Curved Specular Glass Highlight (Moves Counter to Cursor) */}
                  <g
                    style={{
                      transform: `translate(${(-look.x * 4.5).toFixed(1)}px, ${(-look.y * 3.5).toFixed(1)}px)`,
                      transition: 'transform 160ms ease-out',
                    }}
                  >
                    <path
                      d="M34 54C42 30 66 17 94 21"
                      stroke={`url(#${uid}-glass-glare)`}
                      strokeWidth="6.5"
                      strokeLinecap="round"
                    />
                    <circle cx="29" cy="66" r="3.4" fill="#FFFFFF" fillOpacity="0.88" />
                  </g>

                  {/* Bottom-Right Optical Caustic Bounce Arc */}
                  <path
                    d="M66 142C94 146 122 132 135 108"
                    stroke={`url(#${uid}-caustic)`}
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
                </span>
              </div>
            </div>
          </div>
        ) : (
          illustration
        )}
      </div>

      {/* Crisp Typography */}
      <h3 className={`font-display font-extrabold text-[#1A1429] tracking-[-0.02em] ${cfg.title}`}>
        {title}
      </h3>

      {description && (
        <p className={`mt-1.5 text-[#585F76] leading-relaxed ${cfg.desc}`}>
          {description}
        </p>
      )}

      {/* Reactive Action Row (Hovering & Clicking CTA Energizes the Prism Portal & Snowglobe) */}
      {(actions || actionLabel || secondaryActionLabel) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {actions ? (
            <div
              onMouseEnter={() => setActionHovered(true)}
              onMouseLeave={() => setActionHovered(false)}
              onClick={triggerActionReaction}
              className="flex flex-wrap items-center justify-center gap-2.5"
            >
              {actions}
            </div>
          ) : (
            <>
              {actionLabel && (
                <span
                  onMouseEnter={() => setActionHovered(true)}
                  onMouseLeave={() => setActionHovered(false)}
                  onFocus={() => setActionHovered(true)}
                  onBlur={() => setActionHovered(false)}
                  className="inline-flex"
                >
                  <OriasButton variant="primary" size="sm" onClick={handlePrimaryActionClick}>
                    <span>{actionLabel}</span>
                  </OriasButton>
                </span>
              )}
              {secondaryActionLabel && (
                <span
                  onMouseEnter={() => setActionHovered(true)}
                  onMouseLeave={() => setActionHovered(false)}
                  className="inline-flex"
                >
                  <OriasButton variant="outline" size="sm" onClick={handleSecondaryActionClick}>
                    <span>{secondaryActionLabel}</span>
                  </OriasButton>
                </span>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
