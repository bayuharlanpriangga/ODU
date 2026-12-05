import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasCheckbox } from '../Buttons/OriasCheckbox';
import { type OriasHomeAccent, type OriasHomeStageSurface } from '../Home/OriasHomeLayout';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import {
  OriasAstralOwlMascot,
  OriasCrystalSpiritMascot,
  OriasLoginMascots,
  OriasMascotSpeechBubble,
  OriasWitchCatMascot,
  type OriasMascotBoopState,
} from './OriasLoginMascots';
import { OriasTabs, type OriasTabOption } from '../Tabs/OriasTabs';
import {
  MASCOT_ENERGY_PROFILES,
  MASCOT_META,
  computeMascotGaze,
  computePortalSealProgress,
  deriveGreetingName,
  evaluateFlightArcPoint,
  evaluateMantraStrength,
  getMascotBoopLine,
  isValidEmailLike,
  stepMascotFlightProgress,
  type OriasFlightPoint,
  type OriasLoginAuthMode,
  type OriasLoginMascotId,
  type OriasLoginMascotMood,
  type OriasLoginMascotVariant,
  type OriasPortalSealState,
} from '../../lib/utils/TemplatePages/loginPortal';

export interface OriasLoginSubmitPayload {
  mode: OriasLoginAuthMode;
  email: string;
  password: string;
  fullName?: string;
  rememberMe: boolean;
}

export interface OriasLoginEnterPayload {
  mode: OriasLoginAuthMode;
  email: string;
  greetingName: string;
}

export type OriasGatePhase = 'idle' | 'loading' | 'error' | 'sucking' | 'entered';

export interface OriasLoginStageProps {
  /** Accent aura preset while keeping Orias 4-color crystal DNA */
  accent?: OriasHomeAccent;
  /** `'page'` (full-bleed sanctuary) or `'card'` (framed stage) */
  surface?: OriasHomeStageSurface;
  contentClassName?: string;
  className?: string;
  testId?: string;
  children: ReactNode;
}

export interface OriasPortalGateArchProps {
  seal: OriasPortalSealState;
  phase?: OriasGatePhase;
  /** Whether a mascot is currently arriving or summoning the key at the gate */
  keyActive?: boolean;
  /** Callback ref registering the exact center point in front of the 3D gate where mascots fly to */
  gateHoverRef?: (el: HTMLDivElement | null) => void;
  className?: string;
  testId?: string;
}

export interface OriasLoginPortalProps {
  /** Accent aura preset while keeping Orias 4-color crystal DNA */
  accent?: OriasHomeAccent;
  /** `'page'` (full-bleed) or `'card'` (framed preview) */
  surface?: OriasHomeStageSurface;
  /** Display all 3 mascots together (`'trio'`, default) or a single mascot */
  mascotVariant?: OriasLoginMascotVariant;
  /** Show the free-floating 3D Crystal Portal Gate monument beside the form (default true) */
  showGateArch?: boolean;
  /** Enable Google & GitHub quick login buttons (default true) */
  enableSocialLogin?: boolean;
  /** Enable Sign-Up mode tab (default true) */
  enableRegister?: boolean;
  /** Show subtle one-click demo fill link for template previews (default true) */
  showDemoFill?: boolean;
  /** Optional form action fallback URL */
  formAction?: string;
  /** Demo email used by the subtle quick-fill helper */
  demoEmail?: string;
  /** Demo password used by the subtle quick-fill helper */
  demoPassword?: string;
  /** Custom async/sync submit handler; throw Error to trigger error state */
  onSubmit?: (payload: OriasLoginSubmitPayload) => void | Promise<void>;
  /** Custom handler when user clicks Google or GitHub */
  onSocialLogin?: (provider: 'google' | 'github') => void | Promise<void>;
  /** Fired right after the portal vortex sucks everything in, to transition into the main app */
  onEnterApp?: (payload: OriasLoginEnterPayload) => void;
  /** Optional slot rendered cleanly below the stage */
  footerSlot?: ReactNode;
  className?: string;
  testId?: string;
}

interface TrailSample {
  x: number;
  y: number;
  bornAt: number;
}

interface EnergySpark {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  bornAt: number;
}

interface MascotFlightTrack {
  progress: number;
  velocity: number;
  x: number;
  y: number;
  trail: TrailSample[];
  sparks: EnergySpark[];
  lastSparkAt: number;
}

interface MascotFlightSnapshot {
  id: OriasLoginMascotId;
  progress: number;
  velocity: number;
  x: number;
  y: number;
  trail: TrailSample[];
  sparks: EnergySpark[];
}

const ALL_MASCOTS: readonly OriasLoginMascotId[] = ['spirit', 'owl', 'cat'];
const TRAIL_LIFETIME_MS = 640;
const SPARK_LIFETIME_MS = 720;

const STAGE_AURA: Record<OriasHomeAccent, string> = {
  orias:
    'radial-gradient(ellipse 62% 54% at 72% 48%, rgba(124, 90, 240, 0.2), transparent 70%), radial-gradient(ellipse 52% 46% at 16% 84%, rgba(73, 166, 242, 0.22), transparent 72%), radial-gradient(ellipse 46% 42% at 86% 18%, rgba(255, 212, 38, 0.18), transparent 70%)',
  ice:
    'radial-gradient(ellipse 64% 56% at 72% 48%, rgba(73, 166, 242, 0.26), transparent 70%), radial-gradient(ellipse 52% 46% at 16% 84%, rgba(147, 210, 255, 0.28), transparent 72%), radial-gradient(ellipse 44% 40% at 84% 18%, rgba(124, 90, 240, 0.16), transparent 70%)',
  citrine:
    'radial-gradient(ellipse 64% 56% at 72% 48%, rgba(255, 212, 38, 0.25), transparent 70%), radial-gradient(ellipse 50% 44% at 16% 84%, rgba(124, 90, 240, 0.18), transparent 72%), radial-gradient(ellipse 46% 42% at 84% 18%, rgba(73, 166, 242, 0.2), transparent 70%)',
  emerald:
    'radial-gradient(ellipse 62% 54% at 72% 48%, rgba(16, 185, 129, 0.2), transparent 70%), radial-gradient(ellipse 52% 46% at 16% 84%, rgba(73, 166, 242, 0.22), transparent 72%), radial-gradient(ellipse 46% 42% at 84% 18%, rgba(255, 212, 38, 0.18), transparent 70%)',
};

const FLOATING_MOTES = [
  { left: '7%', top: '18%', size: 11, color: '#FFD426', delay: '0s', dur: '7s' },
  { left: '15%', top: '78%', size: 9, color: '#49A6F2', delay: '1.2s', dur: '8.4s' },
  { left: '44%', top: '11%', size: 8, color: '#7C5AF0', delay: '2.1s', dur: '6.8s' },
  { left: '72%', top: '12%', size: 11, color: '#FFD426', delay: '0.6s', dur: '7.6s' },
  { left: '91%', top: '30%', size: 10, color: '#93D2FF', delay: '1.8s', dur: '9s' },
  { left: '86%', top: '80%', size: 12, color: '#7C5AF0', delay: '0.9s', dur: '8s' },
] as const;

function buildSmoothRibbonPath(points: readonly TrailSample[]): string {
  if (points.length < 2) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    d += ` Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

function EnergyParticleGlyph({
  kind,
  x,
  y,
  size,
  rot,
  alpha,
  primaryColor,
  secondaryColor,
}: {
  kind: 'crystal' | 'crescent' | 'witch-star';
  x: number;
  y: number;
  size: number;
  rot: number;
  alpha: number;
  primaryColor: string;
  secondaryColor: string;
}) {
  if (kind === 'crystal') {
    // Faceted Ice Crystal Diamond Shard (Lumi)
    return (
      <g
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(0)})`}
        opacity={alpha}
      >
        <path
          d={`M 0 ${-size} L ${(size * 0.65).toFixed(1)} 0 L 0 ${size} L ${(-size * 0.65).toFixed(1)} 0 Z`}
          fill={secondaryColor}
          stroke={primaryColor}
          strokeWidth="1.2"
        />
        <circle cx="0" cy={(-size * 0.25).toFixed(1)} r={(size * 0.2).toFixed(1)} fill="#FFFFFF" />
      </g>
    );
  }
  if (kind === 'crescent') {
    // Golden Astral Crescent Moon + Dust (Noctis)
    return (
      <g
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(0)})`}
        opacity={alpha}
      >
        <path
          d={`M ${(size * 0.35).toFixed(1)} ${(-size * 0.78).toFixed(1)} A ${(size * 0.85).toFixed(1)} ${(size * 0.85).toFixed(1)} 0 1 0 ${(size * 0.35).toFixed(1)} ${(size * 0.78).toFixed(1)} A ${(size * 0.62).toFixed(1)} ${(size * 0.62).toFixed(1)} 0 1 1 ${(size * 0.35).toFixed(1)} ${(-size * 0.78).toFixed(1)} Z`}
          fill={secondaryColor}
          stroke={primaryColor}
          strokeWidth="1"
        />
      </g>
    );
  }
  // 4-Point Witch Magic Star + Pink Spark (Mochi)
  const r = size;
  const ir = r * 0.36;
  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(0)})`}
      opacity={alpha}
    >
      <path
        d={`M 0 ${-r} L ${ir} ${-ir} L ${r} 0 L ${ir} ${ir} L 0 ${r} L ${-ir} ${ir} L ${-r} 0 L ${-ir} ${-ir} Z`}
        fill="#FFD426"
        stroke={secondaryColor}
        strokeWidth="1.1"
      />
    </g>
  );
}

/**
 * OriasLoginStage — Open Luminous Sanctuary Stage for Login Pages
 */
export function OriasLoginStage({
  accent = 'orias',
  surface = 'page',
  contentClassName = '',
  className = '',
  testId = 'orias-login-stage',
  children,
}: OriasLoginStageProps) {
  return (
    <div
      data-testid={testId}
      className={`relative w-full overflow-hidden bg-[#F4F5F8] ${
        surface === 'page'
          ? 'min-h-[calc(100vh-4rem)]'
          : 'rounded-[28px] border border-[#D4DBE6]'
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: STAGE_AURA[accent] }}
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_MOTES.map((mote, i) => (
          <svg
            key={i}
            width={mote.size}
            height={mote.size}
            viewBox="0 0 16 16"
            fill="none"
            className="orias-gate-mote absolute"
            style={{
              left: mote.left,
              top: mote.top,
              animationDelay: mote.delay,
              animationDuration: mote.dur,
            }}
          >
            <path
              d="M8 0.5 L9.9 6.1 L15.5 8 L9.9 9.9 L8 15.5 L6.1 9.9 L0.5 8 L6.1 6.1 Z"
              fill={mote.color}
              opacity="0.78"
            />
          </svg>
        ))}
      </div>

      <div
        className={`relative z-10 w-full max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 ${contentClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * OriasPortalGateArch — Free-Floating 3D Sculpted Crystal Portal Monument
 * Floats cleanly in open space (no dark wrapper box) with extruded 3D stone-crystal depth,
 * levitating pedestal, swirling multidimensional vortex, and 3D tilted orbiting energy rings.
 */
export function OriasPortalGateArch({
  seal,
  phase = 'idle',
  keyActive = false,
  gateHoverRef,
  className = '',
  testId = 'orias-portal-gate-arch',
}: OriasPortalGateArchProps) {
  const uid = useId();
  const isSucking = phase === 'sucking' || phase === 'entered';
  const isLoading = phase === 'loading';
  const isError = phase === 'error';
  const isAligned = seal.stage === 'aligned' || isSucking;

  return (
    <div
      data-testid={testId}
      data-gate-phase={phase}
      data-key-active={keyActive ? 'true' : 'false'}
      className={`relative flex flex-col items-center justify-center select-none ${
        isSucking ? 'orias-portal-vortex-expand' : ''
      } ${className}`}
      style={{ perspective: '960px' }}
    >
      <div className="relative w-[310px] sm:w-[356px] h-[390px] sm:h-[430px] flex items-center justify-center">
        {/* Soft Ambient 3D Radiant Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full blur-3xl transition-all duration-500"
          style={{
            background: isSucking
              ? 'radial-gradient(circle, rgba(255,212,38,0.62) 0%, rgba(73,166,242,0.46) 42%, rgba(82,39,204,0.34) 72%, transparent 100%)'
              : keyActive
                ? 'radial-gradient(circle, rgba(147,210,255,0.48) 0%, rgba(124,90,240,0.28) 52%, transparent 78%)'
                : 'radial-gradient(circle, rgba(124,90,240,0.24) 0%, rgba(147,210,255,0.2) 52%, transparent 78%)',
          }}
        />

        {/* BACK-HALF 3D TILTED ORBITING ENERGY RING */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center z-0"
          style={{
            transform: 'rotateX(68deg) rotateY(-12deg) rotateZ(-14deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className={`w-[320px] sm:w-[366px] h-[320px] sm:h-[366px] rounded-full border-[2.5px] border-dashed ${
              isSucking
                ? 'border-[#FFD426] orias-portal-spin-fast shadow-[0_0_28px_rgba(255,212,38,0.7)]'
                : keyActive
                  ? 'border-[#49A6F2]/80 orias-portal-spin-mid shadow-[0_0_20px_rgba(73,166,242,0.45)]'
                  : 'border-[#7C5AF0]/45 orias-portal-spin-slow'
            }`}
          />
        </div>

        {/* SCULPTED 3D CRYSTAL ARCHWAY GATE SVG */}
        <svg
          viewBox="0 0 340 410"
          fill="none"
          aria-hidden="true"
          className="relative z-10 w-full h-full overflow-visible drop-shadow-[0_24px_34px_rgba(82,39,204,0.26)]"
        >
          <defs>
            <linearGradient id={`${uid}-stone-front`} x1="50" y1="30" x2="290" y2="350" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor="#EBF5FF" />
              <stop offset="72%" stopColor="#D6E8FF" />
              <stop offset="100%" stopColor="#CFC3FA" />
            </linearGradient>
            <linearGradient id={`${uid}-stone-depth`} x1="65" y1="60" x2="275" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D44EA" />
              <stop offset="52%" stopColor="#4620B3" />
              <stop offset="100%" stopColor="#26125E" />
            </linearGradient>
            <linearGradient id={`${uid}-stone-side`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#93D2FF" />
              <stop offset="55%" stopColor="#6843E0" />
              <stop offset="100%" stopColor="#3B1899" />
            </linearGradient>
            <radialGradient id={`${uid}-vortex-bg`} cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor={isSucking ? '#FFF9D6' : isAligned ? '#FFE678' : '#7C5AF0'} stopOpacity={isSucking ? '1' : isAligned ? '0.88' : '0.72'} />
              <stop offset="36%" stopColor={isSucking ? '#93D2FF' : '#49A6F2'} stopOpacity="0.82" />
              <stop offset="72%" stopColor="#321882" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#140B33" />
            </radialGradient>
            <linearGradient id={`${uid}-prism-ring`} x1="90" y1="90" x2="250" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#93D2FF" />
              <stop offset="50%" stopColor="#7C5AF0" />
              <stop offset="100%" stopColor="#FFD426" />
            </linearGradient>
            <linearGradient id={`${uid}-pedestal-top`} x1="34" y1="336" x2="306" y2="366" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E2F2FF" />
              <stop offset="100%" stopColor="#DFD4FF" />
            </linearGradient>
            <linearGradient id={`${uid}-pedestal-front`} x1="34" y1="354" x2="306" y2="386" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C5AF0" />
              <stop offset="50%" stopColor="#5227CC" />
              <stop offset="100%" stopColor="#2E137A" />
            </linearGradient>
            <clipPath id={`${uid}-door-clip`}>
              <path d="M98 338 L98 182 C98 122, 130 92, 170 92 C210 92, 242 122, 242 182 L242 338 Z" />
            </clipPath>
          </defs>

          <ellipse
            cx="170"
            cy="398"
            rx={isSucking ? '132' : '114'}
            ry="11"
            fill="#5227CC"
            opacity={isSucking ? '0.32' : '0.16'}
            className="transition-all duration-500"
          />

          <g className="orias-gate-levitate">
            <polygon points="54,366 170,388 286,366 170,374" fill="#281266" opacity="0.88" />
            <polygon
              points="36,352 170,374 304,352 286,368 170,386 54,368"
              fill={`url(#${uid}-pedestal-front)`}
              stroke="#1A1429"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="36,352 72,334 268,334 304,352 170,374"
              fill={`url(#${uid}-pedestal-top)`}
              stroke="#1A1429"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="64,348 86,338 254,338 276,348 170,364"
              fill="none"
              stroke={keyActive ? '#49A6F2' : '#B9CCF0'}
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Extruded 3D Side Thickness */}
            <path
              d="M170 42 C240 42, 286 92, 286 178 L286 344 L268 352 L268 180 C268 104, 228 60, 170 60 Z"
              fill={`url(#${uid}-stone-side)`}
              stroke="#1A1429"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M54 344 L54 178 C54 92, 100 42, 170 42 L170 60 C112 60, 72 104, 72 180 L72 352 Z"
              fill="#B7DCFF"
              stroke="#1A1429"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Inner Swirling Portal Vortex */}
            <g clipPath={`url(#${uid}-door-clip)`}>
              <rect x="92" y="88" width="156" height="256" fill={`url(#${uid}-vortex-bg)`} />

              <g
                className={
                  isSucking || isLoading
                    ? 'orias-portal-spin-fast'
                    : keyActive
                      ? 'orias-portal-spin-mid'
                      : 'orias-portal-spin-slow'
                }
                style={{ transformOrigin: '170px 212px' }}
              >
                <circle
                  cx="170"
                  cy="212"
                  r="98"
                  stroke="#93D2FF"
                  strokeWidth="2.5"
                  strokeDasharray="24 14 8 12"
                  opacity="0.6"
                />
                <circle
                  cx="170"
                  cy="212"
                  r="74"
                  stroke="#FFD426"
                  strokeWidth="2.2"
                  strokeDasharray="16 18"
                  opacity={keyActive ? '0.88' : '0.45'}
                />
                <path
                  d="M170 116 C220 132, 240 184, 224 236 C206 286, 148 302, 114 268"
                  stroke="#93D2FF"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.42"
                />
                <path
                  d="M170 308 C120 292, 100 240, 116 188 C134 138, 192 122, 226 156"
                  stroke="#FFD426"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  opacity={keyActive ? '0.68' : '0.32'}
                />
              </g>

              <g
                className={
                  isSucking || isLoading
                    ? 'orias-portal-spin-reverse-fast'
                    : 'orias-portal-spin-reverse'
                }
                style={{ transformOrigin: '170px 212px' }}
              >
                <circle
                  cx="170"
                  cy="212"
                  r="52"
                  stroke={`url(#${uid}-prism-ring)`}
                  strokeWidth="4"
                  strokeDasharray="14 10"
                />
                <circle cx="170" cy="160" r="3" fill="#FFD426" />
                <circle cx="222" cy="212" r="2.6" fill="#93D2FF" />
                <circle cx="170" cy="264" r="3" fill="#FFFFFF" />
                <circle cx="118" cy="212" r="2.6" fill="#FFD426" />
              </g>

              {/* Central Keyhole Core */}
              <g>
                <circle
                  cx="170"
                  cy="206"
                  r={isSucking ? '34' : '24'}
                  fill={isSucking ? '#FFF8D4' : '#1E1347'}
                  fillOpacity={isSucking ? '0.96' : '0.84'}
                  stroke={isError ? '#FB7185' : isAligned ? '#FFD426' : '#93D2FF'}
                  strokeWidth="2.4"
                  className="transition-all duration-300"
                />
                {isSucking ? (
                  <path
                    d="M170 180 L176.5 199.5 L196 206 L176.5 212.5 L170 232 L163.5 212.5 L144 206 L163.5 199.5 Z"
                    fill="#FFD426"
                    stroke="#5227CC"
                    strokeWidth="2"
                  />
                ) : (
                  <>
                    <circle
                      cx="170"
                      cy="201"
                      r="6.8"
                      fill={isAligned ? '#FFD426' : '#0E0824'}
                      stroke="#93D2FF"
                      strokeWidth="1.9"
                    />
                    <path
                      d="M166.5 206 L164 220 L176 220 L173.5 206 Z"
                      fill={isAligned ? '#93D2FF' : '#0E0824'}
                      stroke="#93D2FF"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                  </>
                )}
              </g>
            </g>

            {/* Inner 3D Bevel Depth Wall */}
            <path
              d="M98 338 L98 182 C98 122, 130 92, 170 92 C210 92, 242 122, 242 182 L242 338 L228 338 L228 185 C228 134, 202 106, 170 106 C138 106, 112 134, 112 185 L112 338 Z"
              fill={`url(#${uid}-stone-depth)`}
              opacity="0.72"
            />

            {/* Front Sculpted Crystal Arch Facade */}
            <path
              d="M68 352 L68 180 C68 100, 110 54, 170 54 C230 54, 272 100, 272 180 L272 352 L242 344 L242 182 C242 122, 210 92, 170 92 C130 92, 98 122, 98 182 L98 344 Z"
              fill={`url(#${uid}-stone-front)`}
              stroke="#1A1429"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />

            {/* Glowing Engraved Runes & Pillar Crystals */}
            <path
              d="M82 334 L82 182 C82 114, 118 72, 170 72 C222 72, 258 114, 258 182 L258 334"
              stroke={isAligned ? '#FFD426' : '#49A6F2'}
              strokeWidth="2.2"
              strokeDasharray="10 8"
              strokeLinecap="round"
              opacity={keyActive ? '0.95' : '0.55'}
            />
            <path d="M83 224 L89 232 L83 240 L77 232 Z" fill="#49A6F2" stroke="#1A1429" strokeWidth="1.5" />
            <path d="M83 280 L89 288 L83 296 L77 288 Z" fill="#7C5AF0" stroke="#1A1429" strokeWidth="1.5" />
            <path d="M257 224 L263 232 L257 240 L251 232 Z" fill="#49A6F2" stroke="#1A1429" strokeWidth="1.5" />
            <path d="M257 280 L263 288 L257 296 L251 288 Z" fill="#7C5AF0" stroke="#1A1429" strokeWidth="1.5" />

            {/* Floating Crown Keystone Gem */}
            <g className="orias-mascot-bob">
              <path d="M148 56 L124 38 L142 64 Z" fill="#93D2FF" stroke="#1A1429" strokeWidth="2" strokeLinejoin="round" />
              <path d="M192 56 L216 38 L198 64 Z" fill="#93D2FF" stroke="#1A1429" strokeWidth="2" strokeLinejoin="round" />
              <path
                d="M170 16 L186 44 L170 72 L154 44 Z"
                fill={isAligned ? '#FFD426' : '#7C5AF0'}
                stroke="#1A1429"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path d="M170 18 L178 44 L170 70 L162 44 Z" fill="#FFFFFF" opacity="0.42" />
            </g>
          </g>
        </svg>

        {/* FRONT-HALF 3D ORBITING ENERGY STREAM */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center z-20"
          style={{
            transform: 'rotateX(74deg) rotateY(14deg) rotateZ(12deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className={`relative w-[306px] sm:w-[348px] h-[306px] sm:h-[348px] rounded-full border-[2.5px] ${
              isSucking
                ? 'border-[#FFD426] orias-portal-spin-reverse-fast shadow-[0_0_24px_rgba(255,212,38,0.8)]'
                : keyActive
                  ? 'border-[#93D2FF]/90 orias-portal-spin-reverse shadow-[0_0_18px_rgba(147,210,255,0.55)]'
                  : 'border-[#93D2FF]/55 orias-portal-spin-reverse'
            }`}
          >
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#FFD426] shadow-[0_0_14px_#FFD426]" />
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#49A6F2] shadow-[0_0_12px_#49A6F2]" />
          </div>
        </div>

        {/* Invisible 2D Flight Target Anchor Point Right in Front of the 3D Portal Keyhole */}
        <div
          ref={gateHoverRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[56%] w-4 h-4 -translate-x-1/2 -translate-y-1/2"
        />
      </div>

      {/* Minimal Status Line Below Gate */}
      <p className="mt-1 text-center font-display text-sm font-bold text-[#1A1429]/85 tracking-[-0.01em]">
        {isSucking
          ? 'Memasuki gerbang...'
          : keyActive
            ? seal.label
            : 'Mulai mengetik untuk memanggil kunci sihir'}
      </p>
    </div>
  );
}

const AUTH_MODE_TABS: readonly OriasTabOption<'signin' | 'signup'>[] = [
  { id: 'signin', label: 'Masuk' },
  { id: 'signup', label: 'Daftar Akun' },
];

const STRENGTH_BAR_COLOR: Record<string, string> = {
  empty: '#E9ECF2',
  weak: '#FB7185',
  fair: '#FFD426',
  strong: '#49A6F2',
  radiant: '#5227CC',
};

function EyeIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.6 5.6A9.8 9.8 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.5 17.5 0 0 1-3.1 4.1" />
      <path d="M6.6 6.7C4.2 8.3 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.7 0 3.2-.4 4.5-1.1" />
      <path d="M3 3l18 18" />
    </svg>
  );
}

function GoogleGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.45 1.15-4.08 1.15-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.25 14.27A7.2 7.2 0 0 1 4.88 12c0-.79.14-1.56.37-2.27v-3.1H1.25A12 12 0 0 0 0 12c0 1.94.46 3.77 1.25 5.37l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.25 6.63l4 3.1C6.2 6.88 8.86 4.76 12 4.76Z" />
    </svg>
  );
}

function GitHubGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/**
 * OriasLoginPortal — Playful 3D Crystal Portal Login Template
 * - Per-mascot speech bubbles anchored dead-center above whichever mascot is clicked
 *   (whether seated on the card, flying mid-air, or hovering at the 3D gate holding the key!).
 * - Last-clicked mascot (defaults to Lumi) becomes the key summoner.
 * - Unhurried (~1.75s) interruptible curved flight with distinct mascot-specific energy streams:
 *   clearing or typing mid-flight reverses the mascot smoothly right in mid-air!
 * - On successful login, everything is sucked into the 3D portal vortex & exits to `onEnterApp`.
 */
export function OriasLoginPortal({
  accent = 'orias',
  surface = 'page',
  mascotVariant = 'trio',
  showGateArch = true,
  enableSocialLogin = true,
  enableRegister = true,
  showDemoFill = true,
  formAction = '#login',
  demoEmail = 'bayu.harlan@orias.id',
  demoPassword = 'MantraKristal2026!',
  onSubmit,
  onSocialLogin,
  onEnterApp,
  footerSlot,
  className = '',
  testId = 'orias-login-portal',
}: OriasLoginPortalProps) {
  const uid = useId();
  const [authMode, setAuthMode] = useState<OriasLoginAuthMode>('signin');

  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // Focus & Validation
  const [focusedField, setFocusedField] = useState<'none' | 'name' | 'email' | 'password'>('none');
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  // Gate phase
  const [phase, setPhase] = useState<OriasGatePhase>('idle');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [wobbleTick, setWobbleTick] = useState(0);

  // Last clicked mascot becomes the active key summoner (defaults to Lumi `'spirit'`)
  const [selectedSummoner, setSelectedSummoner] = useState<OriasLoginMascotId>(
    mascotVariant === 'trio' ? 'spirit' : mascotVariant
  );
  const [boopCounts, setBoopCounts] = useState<Record<OriasLoginMascotId, number>>({
    spirit: 0,
    owl: 0,
    cat: 0,
  });
  const [activeBoop, setActiveBoop] = useState<OriasMascotBoopState | null>(null);
  const boopTimerRef = useRef<number | null>(null);
  const suckTimerRef = useRef<number | null>(null);

  // Live 2D Flight Simulation Refs
  const arenaRef = useRef<HTMLDivElement>(null);
  const seatRefs = useRef<Record<OriasLoginMascotId, HTMLDivElement | null>>({
    spirit: null,
    owl: null,
    cat: null,
  });
  const gateHoverElRef = useRef<HTMLDivElement | null>(null);
  const sparkCounterRef = useRef(0);

  const flightRef = useRef<Record<OriasLoginMascotId, MascotFlightTrack>>({
    spirit: { progress: 0, velocity: 0, x: 0, y: 0, trail: [], sparks: [], lastSparkAt: 0 },
    owl: { progress: 0, velocity: 0, x: 0, y: 0, trail: [], sparks: [], lastSparkAt: 0 },
    cat: { progress: 0, velocity: 0, x: 0, y: 0, trail: [], sparks: [], lastSparkAt: 0 },
  });

  const [airborneMascots, setAirborneMascots] = useState<MascotFlightSnapshot[]>([]);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  // Sync default summoner if mascotVariant prop changes to a single mascot
  useEffect(() => {
    if (mascotVariant !== 'trio') {
      setSelectedSummoner(mascotVariant);
    }
  }, [mascotVariant]);

  useEffect(() => {
    return () => {
      if (boopTimerRef.current !== null) window.clearTimeout(boopTimerRef.current);
      if (suckTimerRef.current !== null) window.clearTimeout(suckTimerRef.current);
    };
  }, []);

  const hasFormInput = useMemo(() => {
    return (
      email.length > 0 ||
      password.length > 0 ||
      (authMode === 'signup' && fullName.length > 0)
    );
  }, [email, password, fullName, authMode]);

  const activeSummoner: OriasLoginMascotId =
    mascotVariant === 'trio' ? selectedSummoner : mascotVariant;

  const shouldSummonKey =
    showGateArch && (hasFormInput || phase === 'loading' || phase === 'sucking');

  const seal = useMemo(
    () =>
      computePortalSealProgress({
        email,
        password,
        fullName,
        mode: authMode,
      }),
    [email, password, fullName, authMode]
  );

  // Keep latest reactive values in refs for the 60fps requestAnimationFrame loop
  const flightConfigRef = useRef({
    shouldSummonKey,
    activeSummoner,
    sealProgress: seal.progress,
    phase,
  });
  flightConfigRef.current = {
    shouldSummonKey,
    activeSummoner,
    sealProgress: seal.progress,
    phase,
  };

  const handleRegisterSeatRef = useCallback(
    (id: OriasLoginMascotId, el: HTMLDivElement | null) => {
      seatRefs.current[id] = el;
    },
    []
  );

  const handleRegisterGateRef = useCallback((el: HTMLDivElement | null) => {
    gateHoverElRef.current = el;
  }, []);

  // Measure seat & gate positions relative to `arenaRef`
  const measureAnchors = useCallback((): {
    seats: Partial<Record<OriasLoginMascotId, OriasFlightPoint>>;
    gate: OriasFlightPoint | null;
  } => {
    const arena = arenaRef.current;
    if (!arena) return { seats: {}, gate: null };
    const arenaRect = arena.getBoundingClientRect();

    const seats: Partial<Record<OriasLoginMascotId, OriasFlightPoint>> = {};
    for (const id of ALL_MASCOTS) {
      const el = seatRefs.current[id];
      if (el) {
        const r = el.getBoundingClientRect();
        seats[id] = {
          x: r.left - arenaRect.left + r.width / 2,
          y: r.top - arenaRect.top + r.height / 2,
        };
      }
    }

    let gate: OriasFlightPoint | null = null;
    if (gateHoverElRef.current) {
      const gr = gateHoverElRef.current.getBoundingClientRect();
      gate = {
        x: gr.left - arenaRect.left + gr.width / 2,
        y: gr.top - arenaRect.top + gr.height / 2,
      };
    }

    return { seats, gate };
  }, []);

  // Continuous Interruptible 60fps Flight & Energy Stream Simulation!
  useEffect(() => {
    if (!showGateArch) {
      setAirborneMascots([]);
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      const { seats, gate } = measureAnchors();
      const {
        shouldSummonKey: wantKey,
        activeSummoner: chosenId,
        sealProgress,
        phase: curPhase,
      } = flightConfigRef.current;

      const nextAirborne: MascotFlightSnapshot[] = [];
      let needsAnotherFrame = false;

      if (gate) {
        // Vertical lift near the 3D keyhole as credentials progress from 0% -> 100%
        const keyLiftY =
          curPhase === 'sucking'
            ? -28
            : curPhase === 'loading'
              ? -18
              : Math.round(18 - (sealProgress / 100) * 32);

        const dynamicGate: OriasFlightPoint = {
          x: gate.x - 16,
          y: gate.y + keyLiftY,
        };

        for (const id of ALL_MASCOTS) {
          const track = flightRef.current[id];
          const seat = seats[id];
          if (!seat) continue;

          const target: 0 | 1 = wantKey && id === chosenId ? 1 : 0;
          const prevProgress = track.progress;
          const step = stepMascotFlightProgress(
            track.progress,
            track.velocity,
            target,
            dt,
            1.75 // Unhurried magical flight (~1.75s) so mid-flight reversals are super visible!
          );

          track.progress = step.progress;
          track.velocity = step.velocity;

          const profile = MASCOT_ENERGY_PROFILES[id];
          const pos = evaluateFlightArcPoint(
            seat,
            dynamicGate,
            track.progress,
            profile.arcLiftPx
          );
          track.x = pos.x;
          track.y = pos.y;

          const isMoving = step.moving || Math.abs(track.progress - prevProgress) > 0.0005;

          // Record live energy stream ribbon points while flying!
          if (isMoving && track.progress > 0.01 && track.progress < 0.995) {
            const lastPt = track.trail[track.trail.length - 1];
            const distSq = lastPt
              ? (pos.x - lastPt.x) ** 2 + (pos.y - lastPt.y) ** 2
              : 999;
            if (distSq > 22) {
              track.trail.push({ x: pos.x, y: pos.y, bornAt: now });
              if (track.trail.length > 34) {
                track.trail.shift();
              }
            }

            // Spawn mascot-specific drifting energy particles along the wake
            if (now - track.lastSparkAt > 68) {
              track.lastSparkAt = now;
              sparkCounterRef.current += 1;
              const angle = (sparkCounterRef.current * 1.9) % (Math.PI * 2);
              track.sparks.push({
                id: sparkCounterRef.current,
                x: pos.x + Math.cos(angle) * 10,
                y: pos.y + Math.sin(angle) * 10,
                vx: -track.velocity * 22 + Math.cos(angle) * 18,
                vy: -14 + Math.sin(angle) * 16,
                size: 5.5 + (sparkCounterRef.current % 4),
                rot: (sparkCounterRef.current * 37) % 360,
                bornAt: now,
              });
              if (track.sparks.length > 18) {
                track.sparks.shift();
              }
            }
          }

          // Prune expired trail points & update particle drift
          track.trail = track.trail.filter((pt) => now - pt.bornAt < TRAIL_LIFETIME_MS);
          track.sparks = track.sparks
            .filter((sp) => now - sp.bornAt < SPARK_LIFETIME_MS)
            .map((sp) => ({
              ...sp,
              x: sp.x + sp.vx * dt,
              y: sp.y + sp.vy * dt,
              rot: sp.rot + 70 * dt,
            }));

          const isAirborne = track.progress > 0.008 || track.trail.length > 0 || track.sparks.length > 0;
          if (isAirborne) {
            nextAirborne.push({
              id,
              progress: track.progress,
              velocity: track.velocity,
              x: track.x,
              y: track.y,
              trail: [...track.trail],
              sparks: [...track.sparks],
            });
          }

          if (
            isMoving ||
            track.trail.length > 0 ||
            track.sparks.length > 0 ||
            (target === 1 && track.progress < 1) ||
            (target === 0 && track.progress > 0)
          ) {
            needsAnotherFrame = true;
          }
        }
      }

      setAirborneMascots(nextAirborne);

      if (needsAnotherFrame || wantKey) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [showGateArch, shouldSummonKey, activeSummoner, phase, seal.progress, measureAnchors]);

  const greetingName = useMemo(
    () => deriveGreetingName(email, authMode === 'signup' ? fullName : undefined),
    [email, fullName, authMode]
  );

  const strength = useMemo(() => evaluateMantraStrength(password), [password]);

  const mascotMood: OriasLoginMascotMood = useMemo(() => {
    if (phase === 'sucking' || phase === 'entered') return 'success';
    if (phase === 'loading') return 'loading';
    if (phase === 'error') return 'error';
    if (focusedField === 'password') {
      return showPassword ? 'peeking' : 'password';
    }
    if (focusedField === 'email' || focusedField === 'name') {
      return 'typing';
    }
    return 'idle';
  }, [phase, focusedField, showPassword]);

  const gaze = useMemo(() => {
    const activeText = focusedField === 'name' ? fullName : email;
    return computeMascotGaze(activeText.length, 28);
  }, [focusedField, fullName, email]);

  // Unified mascot click/boop handler — works whether mascot is seated, flying, OR holding the key!
  const handleMascotBoop = useCallback(
    (id: OriasLoginMascotId) => {
      if (mascotVariant === 'trio') {
        setSelectedSummoner(id);
      }
      setBoopCounts((prev) => {
        const nextCount = prev[id] + 1;
        const line = getMascotBoopLine(id, nextCount - 1);
        setActiveBoop({ id, line, nonce: Date.now() });
        return { ...prev, [id]: nextCount };
      });
      if (boopTimerRef.current !== null) {
        window.clearTimeout(boopTimerRef.current);
      }
      boopTimerRef.current = window.setTimeout(() => {
        setActiveBoop(null);
      }, 2600);
    },
    [mascotVariant]
  );

  // Mascots currently hidden in their card seats because they are airborne / at the gate
  const departedMascots = useMemo(
    () => airborneMascots.filter((m) => m.progress > 0.008).map((m) => m.id),
    [airborneMascots]
  );

  const anySummonerAtGate = useMemo(
    () =>
      shouldSummonKey &&
      airborneMascots.some((m) => m.id === activeSummoner && m.progress >= 0.85),
    [shouldSummonKey, airborneMascots, activeSummoner]
  );

  const validateSingleField = (
    field: 'name' | 'email' | 'password',
    value: string
  ): string | undefined => {
    if (field === 'name' && authMode === 'signup') {
      if (value.trim().length < 2) {
        return 'Masukkan nama lengkap minimal 2 karakter.';
      }
    }
    if (field === 'email') {
      if (!value.trim()) {
        return 'Alamat email wajib diisi untuk masuk.';
      }
      if (!isValidEmailLike(value)) {
        return 'Format email belum valid (contoh: nama@domain.id).';
      }
    }
    if (field === 'password' && authMode !== 'forgot') {
      const minLen = authMode === 'signup' ? 8 : 4;
      if (!value) {
        return 'Kata sandi wajib diisi.';
      }
      if (value.length < minLen) {
        return `Kata sandi minimal ${minLen} karakter.`;
      }
    }
    return undefined;
  };

  const handleFieldBlur = (field: 'name' | 'email' | 'password') => {
    setFocusedField('none');
    const value =
      field === 'name' ? fullName : field === 'email' ? email : password;
    if (value.trim().length > 0) {
      const err = validateSingleField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const triggerErrorWobble = (message?: string) => {
    setPhase('error');
    setWobbleTick((t) => t + 1);
    if (message) setStatusMessage(message);
  };

  const triggerPortalVortexEnter = (resolvedEmail: string) => {
    setPhase('sucking');
    setStatusMessage(null);
    if (suckTimerRef.current !== null) {
      window.clearTimeout(suckTimerRef.current);
    }
    suckTimerRef.current = window.setTimeout(() => {
      setPhase('entered');
      onEnterApp?.({
        mode: authMode,
        email: resolvedEmail,
        greetingName: deriveGreetingName(
          resolvedEmail,
          authMode === 'signup' ? fullName : undefined
        ),
      });
    }, 860);
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (phase === 'loading' || phase === 'sucking') return;

    const nextErrors: { name?: string; email?: string; password?: string } = {};
    if (authMode === 'signup') {
      nextErrors.name = validateSingleField('name', fullName);
    }
    nextErrors.email = validateSingleField('email', email);
    if (authMode !== 'forgot') {
      nextErrors.password = validateSingleField('password', password);
    }

    if (nextErrors.name || nextErrors.email || nextErrors.password) {
      setErrors(nextErrors);
      triggerErrorWobble('Periksa dulu kolom yang bertanda merah ya.');
      if (nextErrors.name) nameInputRef.current?.focus();
      else if (nextErrors.email) emailInputRef.current?.focus();
      else if (nextErrors.password) passwordInputRef.current?.focus();
      return;
    }

    setErrors({});
    setPhase('loading');
    setStatusMessage(
      authMode === 'forgot'
        ? 'Mengirim tautan reset sandi ke emailmu...'
        : 'Memutar kunci kristal ke dalam gerbang...'
    );

    try {
      if (onSubmit) {
        await onSubmit({
          mode: authMode,
          email: email.trim(),
          password,
          fullName: authMode === 'signup' ? fullName.trim() : undefined,
          rememberMe,
        });
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 680));
      }

      if (authMode === 'forgot') {
        setPhase('idle');
        setStatusMessage(
          `Tautan pemulihan sudah dikirim ke ${email.trim()}. Cek kotak masukmu!`
        );
      } else {
        triggerPortalVortexEnter(email.trim());
      }
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Email atau kata sandi belum cocok.';
      triggerErrorWobble(msg);
    }
  };

  const handleSocialClick = async (provider: 'google' | 'github') => {
    if (phase === 'loading' || phase === 'sucking') return;
    const label = provider === 'google' ? 'Google' : 'GitHub';
    setPhase('loading');
    setStatusMessage(`Menghubungkan akun ${label}...`);
    try {
      let resolvedEmail = email.trim();
      if (onSocialLogin) {
        await onSocialLogin(provider);
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 620));
        if (!resolvedEmail) {
          resolvedEmail =
            provider === 'google'
              ? 'lumi.astral@gmail.com'
              : 'mochi.dev@github.com';
          setEmail(resolvedEmail);
        }
      }
      triggerPortalVortexEnter(resolvedEmail || demoEmail);
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : `Gagal masuk dengan ${label}.`;
      triggerErrorWobble(msg);
    }
  };

  const handleDemoFill = () => {
    setAuthMode('signin');
    setEmail(demoEmail);
    setPassword(demoPassword);
    setErrors({});
    setPhase('idle');
    setStatusMessage(null);
  };

  const handleSwitchMode = (next: OriasLoginAuthMode) => {
    setAuthMode(next);
    setErrors({});
    setPhase('idle');
    setStatusMessage(null);
    setShowPassword(false);
  };

  const handleReset = () => {
    setPhase('idle');
    setStatusMessage(null);
    setErrors({});
    setEmail('');
    setPassword('');
    setFullName('');
    setShowPassword(false);
    setFocusedField('none');
  };

  const submitLabel =
    authMode === 'signup'
      ? 'Buat Akun Baru'
      : authMode === 'forgot'
        ? 'Kirim Tautan Reset'
        : 'Masuk Sekarang';

  const isSucking = phase === 'sucking';
  const nowMs = performance.now();

  return (
    <OriasLoginStage
      accent={accent}
      surface={surface}
      testId={testId}
      className={className}
      contentClassName="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center"
    >
      {/* Full-Stage Luminous Prism Light Flash During Portal Vortex Exit */}
      {isSucking && (
        <div
          aria-hidden="true"
          data-testid={`${testId}-vortex-flash`}
          className="orias-portal-flash pointer-events-none fixed inset-0 z-50"
        />
      )}

      {phase === 'entered' && !onEnterApp ? (
        <div
          role="status"
          aria-live="polite"
          data-testid={`${testId}-entered`}
          className="text-center space-y-4 py-12"
        >
          <h1 className="font-display text-3xl font-bold text-[#1A1429]">
            Selamat datang, {greetingName}
          </h1>
          <p className="text-sm text-[#545A6E]">
            Kamu sudah berhasil melewati gerbang portal Orias.
          </p>
          <OriasButton
            variant="primary"
            size="md"
            iconId="reset"
            onClick={handleReset}
          >
            <span>Kembali ke Halaman Login</span>
          </OriasButton>
        </div>
      ) : (
        /* SHARED FLIGHT ARENA: Login Card (Left) + Free-Floating 3D Gate (Right) + Live Flight Layer */
        <div
          ref={arenaRef}
          className={`relative w-full ${
            showGateArch
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center'
              : 'max-w-[460px] mx-auto'
          }`}
        >
          {/* LIVE SVG ENERGY STREAM TRAILS OVERLAY (Distinct Magical Flow Per Mascot!) */}
          {showGateArch && airborneMascots.length > 0 && !isSucking && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full overflow-visible z-30"
            >
              <defs>
                {ALL_MASCOTS.map((id) => {
                  const prof = MASCOT_ENERGY_PROFILES[id];
                  return (
                    <linearGradient
                      key={id}
                      id={`${uid}-trail-${id}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor={prof.secondaryColor} stopOpacity="0.1" />
                      <stop offset="55%" stopColor={prof.primaryColor} stopOpacity="0.85" />
                      <stop offset="100%" stopColor={prof.secondaryColor} stopOpacity="1" />
                    </linearGradient>
                  );
                })}
              </defs>

              {airborneMascots.map((m) => {
                const prof = MASCOT_ENERGY_PROFILES[m.id];
                const pathD = buildSmoothRibbonPath(m.trail);

                return (
                  <g key={`energy-${m.id}`}>
                    {pathD && (
                      <>
                        {/* Soft Outer Energy Glow Stream */}
                        <path
                          d={pathD}
                          fill="none"
                          stroke={prof.glowColor}
                          strokeWidth="16"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Vibrant Core Magic Stream */}
                        <path
                          d={pathD}
                          fill="none"
                          stroke={`url(#${uid}-trail-${m.id})`}
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Shimmering Inner White Filament */}
                        <path
                          d={pathD}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          strokeDasharray="6 8"
                          strokeLinecap="round"
                          opacity="0.85"
                        />
                      </>
                    )}

                    {/* Mascot-Specific Drifting Energy Particles */}
                    {m.sparks.map((sp) => {
                      const life = Math.max(
                        0,
                        1 - (nowMs - sp.bornAt) / SPARK_LIFETIME_MS
                      );
                      return (
                        <EnergyParticleGlyph
                          key={sp.id}
                          kind={prof.particleKind}
                          x={sp.x}
                          y={sp.y}
                          size={sp.size * (0.65 + life * 0.45)}
                          rot={sp.rot}
                          alpha={life}
                          primaryColor={prof.primaryColor}
                          secondaryColor={prof.secondaryColor}
                        />
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          )}

          {/* LIVE AIRBORNE & KEY-SUMMONING MASCOT LAYER (Clickable Anywhere + Exact Live Speech Bubble!) */}
          {showGateArch && airborneMascots.length > 0 && (
            <div className="pointer-events-none absolute inset-0 z-40 overflow-visible">
              {airborneMascots
                .filter((m) => m.progress > 0.008)
                .map((m) => {
                  const meta = MASCOT_META[m.id];
                  const prof = MASCOT_ENERGY_PROFILES[m.id];
                  const isAtGateSummoning =
                    shouldSummonKey &&
                    m.id === activeSummoner &&
                    m.progress >= 0.88;
                  const isBooped = activeBoop?.id === m.id;
                  const tiltDeg = Math.max(-16, Math.min(16, m.velocity * 24));
                  const flyingMood: OriasLoginMascotMood = isSucking
                    ? 'success'
                    : phase === 'loading'
                      ? 'loading'
                      : phase === 'error'
                        ? 'error'
                        : isAtGateSummoning && seal.stage === 'aligned'
                          ? 'success'
                          : 'idle';

                  return (
                    <div
                      key={`airborne-${m.id}`}
                      data-testid={`${testId}-flying-${m.id}`}
                      style={{
                        left: `${m.x}px`,
                        top: `${m.y}px`,
                        transform: isSucking
                          ? 'translate(-50%, -50%) scale(0.1)'
                          : `translate(-50%, -50%) rotate(${tiltDeg.toFixed(1)}deg)`,
                        opacity: isSucking ? 0 : 1,
                        transition: isSucking
                          ? 'transform 680ms ease-in, opacity 620ms ease-in'
                          : undefined,
                      }}
                      className="absolute pointer-events-auto"
                    >
                      {/* Speech Bubble Always Locked Dead-Center Right Above This Mascot's Live Coordinates! */}
                      {isBooped && activeBoop && (
                        <OriasMascotSpeechBubble
                          key={`air-bubble-${m.id}-${activeBoop.nonce}`}
                          speaker={meta.name}
                          text={activeBoop.line}
                          testId={`${testId}-bubble-${m.id}`}
                        />
                      )}

                      <div className="relative flex items-center justify-center">
                        {/* Glowing 3D Magic Summoning Circle Appears Once Mascot Arrives at Gate! */}
                        {isAtGateSummoning && (
                          <>
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-3 w-36 h-36 flex items-center justify-center"
                              style={{ transform: 'rotateX(70deg)' }}
                            >
                              <div
                                className="orias-summon-circle w-32 h-32 rounded-full border-2 border-dashed"
                                style={{
                                  borderColor: prof.secondaryColor,
                                  boxShadow: `0 0 24px ${prof.glowColor}, inset 0 0 18px ${prof.glowColor}`,
                                }}
                              />
                            </div>
                            <span aria-hidden="true" className="orias-summon-spark pointer-events-none absolute -top-2 -left-4 text-[#FFD426] text-sm">✦</span>
                            <span aria-hidden="true" className="orias-summon-spark pointer-events-none absolute top-2 -right-5 text-[#93D2FF] text-base" style={{ animationDelay: '180ms' }}>✦</span>
                          </>
                        )}

                        {/* Clickable Flying/Hovering Mascot Button */}
                        <button
                          type="button"
                          onClick={() => handleMascotBoop(m.id)}
                          aria-label={`Sapa maskot ${meta.name}, ${meta.role}`}
                          title={`Sapa ${meta.name}`}
                          className={`relative z-10 rounded-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5227CC] active:scale-92 transition-transform ${
                            isBooped ? 'orias-mascot-squish' : ''
                          }`}
                        >
                          {m.id === 'spirit' && (
                            <OriasCrystalSpiritMascot
                              mood={flyingMood}
                              gaze={{ x: 0, y: 0 }}
                              booped={isBooped}
                              size={90}
                            />
                          )}
                          {m.id === 'owl' && (
                            <OriasAstralOwlMascot
                              mood={flyingMood}
                              gaze={{ x: 0, y: 0 }}
                              booped={isBooped}
                              size={96}
                            />
                          )}
                          {m.id === 'cat' && (
                            <OriasWitchCatMascot
                              mood={flyingMood}
                              gaze={{ x: 0, y: 0 }}
                              booped={isBooped}
                              size={90}
                            />
                          )}
                        </button>

                        {/* Summoned Glowing Magic Crystal Key Materializing in Mascot's Hands at the Gate! */}
                        {isAtGateSummoning && (
                          <svg
                            width="60"
                            height="80"
                            viewBox="0 0 64 84"
                            fill="none"
                            aria-hidden="true"
                            data-testid={`${testId}-key`}
                            className={`pointer-events-none relative z-20 -ml-5 drop-shadow-[0_0_16px_rgba(255,212,38,0.75)] ${
                              phase === 'loading' ? 'orias-key-turn' : 'orias-key-materialize'
                            }`}
                          >
                            <defs>
                              <linearGradient id={`${uid}-magic-key-${m.id}`} x1="10" y1="8" x2="54" y2="76" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFF7BE" />
                                <stop offset="48%" stopColor="#FFD426" />
                                <stop offset="100%" stopColor={prof.primaryColor} />
                              </linearGradient>
                            </defs>
                            <circle cx="32" cy="38" r="24" fill="#FFD426" opacity="0.24" />
                            <rect
                              x="28"
                              y="10"
                              width="8"
                              height="36"
                              rx="4"
                              fill={`url(#${uid}-magic-key-${m.id})`}
                              stroke="#1A1429"
                              strokeWidth="2.1"
                            />
                            <path
                              d="M36 16 L48 16 L48 22 L36 22 Z M36 27 L44 27 L44 32 L36 32 Z"
                              fill="#93D2FF"
                              stroke="#1A1429"
                              strokeWidth="1.9"
                              strokeLinejoin="round"
                            />
                            <circle
                              cx="32"
                              cy="58"
                              r="16"
                              fill={`url(#${uid}-magic-key-${m.id})`}
                              stroke="#1A1429"
                              strokeWidth="2.2"
                            />
                            <circle cx="32" cy="58" r="7.5" fill="#5227CC" stroke="#1A1429" strokeWidth="1.8" />
                            <path
                              d="M32 52.5 L33.6 56.4 L37.5 58 L33.6 59.6 L32 63.5 L30.4 59.6 L26.5 58 L30.4 56.4 Z"
                              fill="#FFD426"
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          )}

          {/* LEFT: Perched Trio Mascots + Clean Crystal Login Card */}
          <div
            className={`${
              showGateArch ? 'lg:col-span-6' : 'w-full'
            } flex flex-col items-center transition-all ${
              isSucking ? 'orias-suck-into-portal' : ''
            }`}
          >
            <OriasLoginMascots
              variant={mascotVariant}
              mood={mascotMood}
              gaze={gaze}
              departedMascots={departedMascots}
              controlledBoop={activeBoop}
              onRegisterSeatRef={handleRegisterSeatRef}
              onMascotBoop={(id) => handleMascotBoop(id)}
              testId={`${testId}-mascots`}
            />

            <div
              key={`login-wobble-${wobbleTick}`}
              data-testid={`${testId}-card`}
              className={`relative z-10 w-full max-w-[460px] rounded-[28px] border-2 bg-white/95 backdrop-blur-xl p-5 sm:p-7 transition-all duration-300 ${
                phase === 'error'
                  ? 'border-[#FB7185] shadow-[0_7px_0_rgba(251,113,133,0.28),0_26px_54px_-24px_rgba(225,29,72,0.28)] orias-login-wobble'
                  : 'border-[#93D2FF] shadow-[0_7px_0_rgba(147,210,255,0.45),0_26px_56px_-26px_rgba(82,39,204,0.24)]'
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-9 top-0 h-[3px] rounded-b-full"
                style={{
                  background:
                    'linear-gradient(90deg, #5227CC 0%, #49A6F2 48%, #93D2FF 74%, #FFD426 100%)',
                }}
              />

              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h1
                        id={`${uid}-title`}
                        className="font-display text-xl sm:text-2xl font-bold text-[#1A1429] tracking-[-0.02em]"
                      >
                        {authMode === 'signup'
                          ? 'Buat Akun Baru'
                          : authMode === 'forgot'
                            ? 'Reset Kata Sandi'
                            : 'Selamat Datang Kembali'}
                      </h1>
                      <p className="text-xs text-[#545A6E] mt-0.5">
                        {authMode === 'signup'
                          ? 'Mulai mengetik untuk memanggil kunci gerbangmu.'
                          : authMode === 'forgot'
                            ? 'Masukkan email akunmu untuk menerima tautan pemulihan.'
                            : 'Klik maskot favoritmu untuk memanggil kunci saat mengetik.'}
                      </p>
                    </div>

                    {showDemoFill && authMode !== 'forgot' && (
                      <button
                        type="button"
                        onClick={handleDemoFill}
                        className="shrink-0 text-[11px] font-semibold text-[#5227CC] hover:text-[#3B1899] hover:underline cursor-pointer pt-1"
                      >
                        Isi contoh
                      </button>
                    )}
                  </div>

                  {enableRegister && authMode !== 'forgot' && (
                    <OriasTabs
                      tabs={AUTH_MODE_TABS}
                      value={authMode}
                      fullWidth
                      size="sm"
                      ariaLabel="Pilih mode autentikasi"
                      onChange={(next) => handleSwitchMode(next)}
                    />
                  )}
                </div>

                {statusMessage && (
                  <div
                    role={phase === 'error' ? 'alert' : 'status'}
                    aria-live="polite"
                    className={`rounded-[13px] border px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2 ${
                      phase === 'error'
                        ? 'bg-[#FFF1F4] border-[#FB7185] text-[#BE123C]'
                        : 'bg-[#F0F8FF] border-[#93D2FF] text-[#0A549E]'
                    }`}
                  >
                    <OriasAnimatedIcon
                      iconId={phase === 'error' ? 'alert-chamfer' : 'spark-prism'}
                      size={15}
                      variant={phase === 'error' ? 'mono' : 'duotone-ice'}
                      compact
                    />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {enableSocialLogin && authMode !== 'forgot' && (
                  <>
                    <div className="grid grid-cols-2 gap-2.5">
                      <OriasButton
                        variant="outline"
                        size="md"
                        className="w-full min-h-[44px]"
                        loading={phase === 'loading'}
                        onClick={() => handleSocialClick('google')}
                      >
                        <GoogleGlyph />
                        <span>Google</span>
                      </OriasButton>
                      <OriasButton
                        variant="outline"
                        size="md"
                        className="w-full min-h-[44px]"
                        loading={phase === 'loading'}
                        onClick={() => handleSocialClick('github')}
                      >
                        <GitHubGlyph />
                        <span>GitHub</span>
                      </OriasButton>
                    </div>

                    <div className="relative flex items-center gap-3">
                      <span className="flex-1 h-px bg-[#E4E9F2]" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7A849E]">
                        atau dengan email
                      </span>
                      <span className="flex-1 h-px bg-[#E4E9F2]" />
                    </div>
                  </>
                )}

                <form
                  action={formAction}
                  method="post"
                  noValidate
                  onSubmit={handleFormSubmit}
                  aria-labelledby={`${uid}-title`}
                  className="space-y-3.5"
                >
                  {authMode === 'signup' && (
                    <div className="space-y-1">
                      <label
                        htmlFor={`${uid}-fullname`}
                        className="block text-xs font-semibold text-[#1A1429]"
                      >
                        Nama Lengkap <span aria-hidden="true" className="text-[#5227CC]">*</span>
                      </label>
                      <div className="orias-input-wrap relative">
                        <input
                          ref={nameInputRef}
                          id={`${uid}-fullname`}
                          name="fullname"
                          type="text"
                          autoComplete="name"
                          enterKeyHint="next"
                          required
                          placeholder="Contoh: Bayu Harlan"
                          value={fullName}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => handleFieldBlur('name')}
                          onChange={(e) => {
                            const val = e.target.value;
                            setFullName(val);
                            if (errors.name && val.trim().length >= 2) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          aria-invalid={errors.name ? 'true' : undefined}
                          aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                          className={`orias-input-prism w-full min-h-[48px] px-3.5 text-base sm:text-sm text-[#1A1429] placeholder:text-[#8A94AC] ${
                            errors.name ? 'border-[#FB7185] focus:border-[#E11D48]' : ''
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p id={`${uid}-name-err`} role="alert" className="text-[11px] font-medium text-[#BE123C]">
                          {errors.name}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="space-y-1">
                    <label
                      htmlFor={`${uid}-email`}
                      className="block text-xs font-semibold text-[#1A1429]"
                    >
                      Alamat Email <span aria-hidden="true" className="text-[#5227CC]">*</span>
                    </label>
                    <div className="orias-input-wrap relative">
                      <input
                        ref={emailInputRef}
                        id={`${uid}-email`}
                        name="email"
                        type="email"
                        autoComplete="username"
                        spellCheck={false}
                        autoCapitalize="none"
                        enterKeyHint={authMode === 'forgot' ? 'done' : 'next'}
                        required
                        placeholder="nama@domain.id"
                        value={email}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => handleFieldBlur('email')}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEmail(val);
                          if (errors.email && isValidEmailLike(val)) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                          if (phase === 'error') {
                            setPhase('idle');
                            setStatusMessage(null);
                          }
                        }}
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email ? `${uid}-email-err` : undefined}
                        className={`orias-input-prism w-full min-h-[48px] px-3.5 text-base sm:text-sm text-[#1A1429] placeholder:text-[#8A94AC] ${
                          errors.email ? 'border-[#FB7185] focus:border-[#E11D48]' : ''
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p id={`${uid}-email-err`} role="alert" className="text-[11px] font-medium text-[#BE123C]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {authMode !== 'forgot' && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`${uid}-password`}
                          className="block text-xs font-semibold text-[#1A1429]"
                        >
                          Kata Sandi <span aria-hidden="true" className="text-[#5227CC]">*</span>
                        </label>
                        {authMode === 'signin' && (
                          <button
                            type="button"
                            onClick={() => handleSwitchMode('forgot')}
                            className="text-[11px] font-semibold text-[#5227CC] hover:text-[#3B1899] hover:underline cursor-pointer"
                          >
                            Lupa sandi?
                          </button>
                        )}
                      </div>

                      <div className="orias-input-wrap relative">
                        <input
                          ref={passwordInputRef}
                          id={`${uid}-password`}
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete={
                            authMode === 'signup' ? 'new-password' : 'current-password'
                          }
                          enterKeyHint="done"
                          minLength={authMode === 'signup' ? 8 : 4}
                          required
                          placeholder={
                            authMode === 'signup'
                              ? 'Minimal 8 karakter'
                              : 'Masukkan kata sandimu'
                          }
                          value={password}
                          onFocus={() => setFocusedField('password')}
                          onBlur={() => handleFieldBlur('password')}
                          onChange={(e) => {
                            const val = e.target.value;
                            setPassword(val);
                            const minLen = authMode === 'signup' ? 8 : 4;
                            if (errors.password && val.length >= minLen) {
                              setErrors((prev) => ({ ...prev, password: undefined }));
                            }
                            if (phase === 'error') {
                              setPhase('idle');
                              setStatusMessage(null);
                            }
                          }}
                          aria-invalid={errors.password ? 'true' : undefined}
                          aria-describedby={
                            errors.password
                              ? `${uid}-pwd-err`
                              : authMode === 'signup'
                                ? `${uid}-pwd-hint`
                                : undefined
                          }
                          className={`orias-input-prism w-full min-h-[48px] pl-3.5 pr-12 text-base sm:text-sm text-[#1A1429] placeholder:text-[#8A94AC] ${
                            errors.password ? 'border-[#FB7185] focus:border-[#E11D48]' : ''
                          }`}
                        />
                        <button
                          type="button"
                          aria-pressed={showPassword}
                          aria-label={
                            showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
                          }
                          aria-describedby={`${uid}-pwd-toggle-warn`}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setShowPassword((prev) => !prev);
                            setFocusedField('password');
                            passwordInputRef.current?.focus();
                          }}
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[11px] inline-flex items-center justify-center text-[#545A6E] hover:text-[#5227CC] hover:bg-[#EFEAFE] transition-colors cursor-pointer"
                        >
                          <EyeIcon open={showPassword} />
                        </button>
                        <span id={`${uid}-pwd-toggle-warn`} className="sr-only">
                          Menampilkan kata sandi di layar.
                        </span>
                      </div>

                      {errors.password ? (
                        <p id={`${uid}-pwd-err`} role="alert" className="text-[11px] font-medium text-[#BE123C]">
                          {errors.password}
                        </p>
                      ) : authMode === 'signup' ? (
                        <div id={`${uid}-pwd-hint`} className="space-y-1 pt-0.5">
                          <div className="grid grid-cols-4 gap-1.5">
                            {[1, 2, 3, 4].map((seg) => (
                              <span
                                key={seg}
                                className="h-1.5 rounded-full transition-colors duration-200"
                                style={{
                                  backgroundColor:
                                    strength.score >= seg
                                      ? STRENGTH_BAR_COLOR[strength.tone]
                                      : '#E9ECF2',
                                }}
                              />
                            ))}
                          </div>
                          <p className="text-[11px] font-medium text-[#545A6E]">
                            Kekuatan sandi: <strong className="text-[#1A1429]">{strength.label}</strong>
                          </p>
                        </div>
                      ) : null}
                    </div>
                  )}

                  {authMode === 'signin' && (
                    <div className="pt-0.5">
                      <OriasCheckbox
                        checked={rememberMe}
                        onChange={setRememberMe}
                        label="Ingat saya di perangkat ini"
                        size="sm"
                        testId={`${testId}-remember`}
                      />
                    </div>
                  )}

                  <OriasButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    iconId={authMode === 'forgot' ? 'spark-magic' : 'spark-prism'}
                    loading={phase === 'loading'}
                    className="w-full min-h-[48px]"
                  >
                    <span>{submitLabel}</span>
                  </OriasButton>

                  {authMode === 'forgot' && (
                    <div className="text-center pt-1">
                      <button
                        type="button"
                        onClick={() => handleSwitchMode('signin')}
                        className="text-xs font-bold text-[#5227CC] hover:text-[#3B1899] hover:underline cursor-pointer"
                      >
                        ← Kembali ke halaman Masuk
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* RIGHT: Free-Floating 3D Crystal Portal Monument */}
          {showGateArch && (
            <div className="lg:col-span-6 flex items-center justify-center">
              <OriasPortalGateArch
                seal={seal}
                phase={phase}
                keyActive={anySummonerAtGate || shouldSummonKey}
                gateHoverRef={handleRegisterGateRef}
                testId={`${testId}-arch`}
              />
            </div>
          )}
        </div>
      )}

      {footerSlot}
    </OriasLoginStage>
  );
}
