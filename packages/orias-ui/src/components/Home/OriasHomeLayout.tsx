import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasMagicWandOverlay } from './OriasMagicWand';

export type OriasHomeAccent = 'orias' | 'ice' | 'citrine' | 'emerald';
export type OriasHomeStageSurface = 'page' | 'card';
export type OriasHomeHeroVariant = 'portal' | 'workspace';
export type OriasBentoSpan = 'wide' | 'narrow' | 'half' | 'third' | 'full';
export type OriasStickerTone = 'amethyst' | 'ice' | 'citrine' | 'emerald';
export type OriasChaosPinStyle = 'washi' | 'star-pin' | 'sticky' | 'crystal';

export interface OriasHomeTelemetryItem {
  label: string;
  value: string;
  tone?: 'amethyst' | 'ice' | 'citrine' | 'emerald';
}

export interface OriasHomeStageProps {
  /** Project accent aura preset while preserving Orias fantasy-crystal DNA */
  accent?: OriasHomeAccent;
  /** `'page'` (default) renders a full-bleed min-h-screen fantasy world; `'card'` wraps in a framed stage */
  surface?: OriasHomeStageSurface;
  /** Render the masked architectural drafting grid (default true) */
  showGrid?: boolean;
  /** Render ambient floating Orias 4-point crystal stars & fantasy scenery (default true) */
  showStars?: boolean;
  /** Show live scroll-reactive fantasy altitude indicator badge (default true) */
  showRealmBadge?: boolean;
  /** Show interactive corner magic wand that emits prism energy & erodes objects on contact (default true) */
  showMagicWand?: boolean;
  /** Extra classes for the inner foreground content wrapper */
  contentClassName?: string;
  className?: string;
  testId?: string;
  children: ReactNode;
}

export interface OriasHomeHeroProps {
  variant?: OriasHomeHeroVariant;
  accent?: OriasHomeAccent;
  indexStamp?: string;
  title: string;
  highlightText?: string;
  description: string;
  actions?: ReactNode;
  telemetry?: readonly OriasHomeTelemetryItem[];
  focalSlot?: ReactNode;
  showHorizon?: boolean;
  className?: string;
  testId?: string;
}

export interface OriasBentoGridProps {
  className?: string;
  testId?: string;
  children: ReactNode;
}

export interface OriasBentoTileProps {
  span?: OriasBentoSpan;
  featured?: boolean;
  /** Optional subtle playful tilt on desktop hover/rest */
  tilt?: 'none' | 'left' | 'right';
  eyebrow?: string;
  title?: string;
  description?: string;
  iconId?: string;
  action?: ReactNode;
  onClick?: () => void;
  className?: string;
  testId?: string;
  children?: ReactNode;
}

export interface OriasStickerWordProps {
  /** Label text (or cycle array of playful phrases when clicked!) */
  label: string | readonly string[];
  tone?: OriasStickerTone;
  rotateDeg?: number;
  icon?: 'star' | 'spark' | 'bolt' | 'moon';
  onClick?: () => void;
  className?: string;
}

export interface OriasChaosCardProps {
  /** Pin / tactile decoration style */
  pinStyle?: OriasChaosPinStyle;
  /** Resting playful rotation angle in degrees (e.g. -3, 2.5) */
  tiltDeg?: number;
  /** Optional horizontal/vertical chaos scatter offset (px) */
  chaosOffset?: { x: number; y: number };
  /** Whether chaos tilt & scatter are currently active (false = tidy aligned!) */
  chaotic?: boolean;
  /** Allow dragging the card around on desktop (default true) */
  draggable?: boolean;
  /** Incrementing token to reset user drag offsets (e.g. when clicking Tidy/Shuffle) */
  resetKey?: number;
  /** Optional z-index coordination callback on grab */
  zIndex?: number;
  onBringToFront?: () => void;
  className?: string;
  testId?: string;
  children: ReactNode;
}

const ACCENT_SKY_TOP: Record<OriasHomeAccent, string> = {
  orias:
    'radial-gradient(ellipse 68% 48% at 14% 4%, rgba(124, 90, 240, 0.22), transparent 72%), radial-gradient(ellipse 58% 44% at 88% 8%, rgba(73, 166, 242, 0.24), transparent 72%), radial-gradient(ellipse 46% 36% at 52% 24%, rgba(255, 212, 38, 0.16), transparent 72%)',
  ice:
    'radial-gradient(ellipse 66% 48% at 14% 4%, rgba(10, 84, 158, 0.18), transparent 72%), radial-gradient(ellipse 64% 46% at 86% 10%, rgba(73, 166, 242, 0.3), transparent 72%), radial-gradient(ellipse 44% 34% at 48% 26%, rgba(147, 210, 255, 0.26), transparent 72%)',
  citrine:
    'radial-gradient(ellipse 64% 48% at 16% 6%, rgba(255, 212, 38, 0.28), transparent 72%), radial-gradient(ellipse 54% 44% at 88% 10%, rgba(124, 90, 240, 0.18), transparent 72%), radial-gradient(ellipse 46% 36% at 54% 26%, rgba(73, 166, 242, 0.18), transparent 72%)',
  emerald:
    'radial-gradient(ellipse 64% 48% at 12% 6%, rgba(16, 185, 129, 0.22), transparent 72%), radial-gradient(ellipse 58% 44% at 88% 10%, rgba(73, 166, 242, 0.22), transparent 72%), radial-gradient(ellipse 44% 34% at 50% 24%, rgba(255, 212, 38, 0.18), transparent 72%)',
};

const ACCENT_SKY_DEEP: Record<OriasHomeAccent, string> = {
  orias:
    'radial-gradient(ellipse 74% 56% at 80% 78%, rgba(82, 39, 204, 0.22), transparent 72%), radial-gradient(ellipse 64% 52% at 18% 86%, rgba(73, 166, 242, 0.24), transparent 72%), radial-gradient(ellipse 46% 38% at 54% 96%, rgba(255, 212, 38, 0.22), transparent 74%)',
  ice:
    'radial-gradient(ellipse 74% 56% at 80% 78%, rgba(10, 84, 158, 0.22), transparent 72%), radial-gradient(ellipse 64% 52% at 18% 86%, rgba(73, 166, 242, 0.28), transparent 72%), radial-gradient(ellipse 46% 38% at 54% 96%, rgba(147, 210, 255, 0.26), transparent 74%)',
  citrine:
    'radial-gradient(ellipse 74% 56% at 80% 78%, rgba(255, 212, 38, 0.26), transparent 72%), radial-gradient(ellipse 64% 52% at 18% 86%, rgba(82, 39, 204, 0.2), transparent 72%), radial-gradient(ellipse 46% 38% at 54% 96%, rgba(73, 166, 242, 0.22), transparent 74%)',
  emerald:
    'radial-gradient(ellipse 74% 56% at 80% 78%, rgba(16, 185, 129, 0.24), transparent 72%), radial-gradient(ellipse 64% 52% at 18% 86%, rgba(82, 39, 204, 0.18), transparent 72%), radial-gradient(ellipse 46% 38% at 54% 96%, rgba(255, 212, 38, 0.22), transparent 74%)',
};

const ACCENT_STAMP_CLASS: Record<OriasHomeAccent, string> = {
  orias: 'bg-[#F3EEFF] border-[#D4C4FA] text-[#5227CC]',
  ice: 'bg-[#E5F4FF] border-[#93D2FF] text-[#0A549E]',
  citrine: 'bg-[#FFF8D4] border-[#F2C72B] text-[#7A5900]',
  emerald: 'bg-[#E6FBF3] border-[#8CE5C4] text-[#046C4E]',
};

const ACCENT_UNDERLINE: Record<OriasHomeAccent, string> = {
  orias: 'linear-gradient(95deg, #5227CC 0%, #49A6F2 56%, #FFD426 100%)',
  ice: 'linear-gradient(95deg, #0A549E 0%, #49A6F2 56%, #93D2FF 100%)',
  citrine: 'linear-gradient(95deg, #5227CC 0%, #E5B800 52%, #FFD426 100%)',
  emerald: 'linear-gradient(95deg, #047857 0%, #10B981 52%, #49A6F2 100%)',
};

const TELEMETRY_VALUE_CLASS: Record<NonNullable<OriasHomeTelemetryItem['tone']>, string> = {
  amethyst: 'text-[#5227CC]',
  ice: 'text-[#0A549E]',
  citrine: 'text-[#8F6E00]',
  emerald: 'text-[#047857]',
};

const BENTO_SPAN_CLASS: Record<OriasBentoSpan, string> = {
  wide: 'md:col-span-7',
  narrow: 'md:col-span-5',
  half: 'md:col-span-6',
  third: 'md:col-span-4',
  full: 'md:col-span-12',
};

const STICKER_TONE_CLASS: Record<OriasStickerTone, string> = {
  amethyst:
    'bg-gradient-to-br from-[#6B42E8] to-[#5227CC] text-white border-[1.5px] border-[#9D82F5] shadow-[0_3.5px_0_0_#31128A,0_10px_20px_-8px_rgba(82,39,204,0.5)]',
  ice: 'bg-gradient-to-br from-[#E5F4FF] to-[#CBE8FF] text-[#0A549E] border-[1.5px] border-[#49A6F2] shadow-[0_3.5px_0_0_#7AC0F7,0_10px_20px_-8px_rgba(73,166,242,0.42)]',
  citrine:
    'bg-gradient-to-br from-[#FFF1A3] to-[#FFD426] text-[#1A1429] border-[1.5px] border-[#E5B800] shadow-[0_3.5px_0_0_#C79C00,0_10px_20px_-8px_rgba(229,184,0,0.45)]',
  emerald:
    'bg-gradient-to-br from-[#D1FAE5] to-[#A7F3D0] text-[#065F46] border-[1.5px] border-[#34D399] shadow-[0_3.5px_0_0_#10B981,0_10px_20px_-8px_rgba(16,185,129,0.38)]',
};

const AMBIENT_STAGE_STARS = [
  { id: 1, pos: 'top-8 right-10', size: 15, color: '#FFD426', stroke: '#E5B800', hx: '4px', hy: '-10px', dur: '3.8s', delay: '0s' },
  { id: 2, pos: 'top-28 right-[38%]', size: 10, color: '#49A6F2', stroke: '#0A549E', hx: '-5px', hy: '-7px', dur: '4.6s', delay: '0.6s' },
  { id: 3, pos: 'top-[38%] left-3', size: 12, color: '#93D2FF', stroke: '#49A6F2', hx: '5px', hy: '-9px', dur: '4.2s', delay: '1.1s' },
  { id: 4, pos: 'top-[62%] right-5', size: 14, color: '#FFD426', stroke: '#E5B800', hx: '-4px', hy: '-10px', dur: '3.7s', delay: '0.4s' },
  { id: 5, pos: 'bottom-28 left-[34%]', size: 11, color: '#7C5AF0', stroke: '#5227CC', hx: '4px', hy: '-8px', dur: '4.9s', delay: '1.4s' },
  { id: 6, pos: 'bottom-10 right-[26%]', size: 13, color: '#49A6F2', stroke: '#0A549E', hx: '-4px', hy: '-8px', dur: '4.1s', delay: '0.8s' },
] as const;

function AtelierStar({
  size = 12,
  color = '#FFD426',
  stroke = '#E5B800',
}: {
  size?: number;
  color?: string;
  stroke?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.5L9.95 6.05L15.5 8L9.95 9.95L8 15.5L6.05 9.95L0.5 8L6.05 6.05L8 0.5Z"
        fill={color}
        stroke={stroke}
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function findScrollParent(element: HTMLElement | null): HTMLElement | Window {
  if (typeof window === 'undefined') return element as unknown as Window;
  let current = element?.parentElement ?? null;
  while (current) {
    const style = window.getComputedStyle(current);
    const overflowY = style.overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      current.scrollHeight > current.clientHeight + 20
    ) {
      return current;
    }
    current = current.parentElement;
  }
  return window;
}

type FantasyRealmZone = 'sky' | 'islands' | 'constellation';

const REALM_META: Record<FantasyRealmZone, { label: string; color: string }> = {
  sky: { label: 'Langit Awan Kristal', color: 'text-[#0A549E]' },
  islands: { label: 'Kepulauan Melayang', color: 'text-[#5227CC]' },
  constellation: { label: 'Taman Konstelasi', color: 'text-[#8F6E00]' },
};

/**
 * OriasHomeStage — Living Scroll-Reactive Fantasy World Canvas
 * As the user scrolls down, the fantasy world smoothly shifts altitude & parallax:
 * - Top: Bright Crystal Cloud Sky & rotating Celestial Astrolabe
 * - Mid: Floating Miniature Crystal Islands & drifting crescent moon
 * - Deep: Glowing Constellation Star-Lines & twilight astral aurora wash
 */
export function OriasHomeStage({
  accent = 'orias',
  surface = 'page',
  showGrid = true,
  showStars = true,
  showRealmBadge = true,
  showMagicWand = true,
  contentClassName = '',
  className = '',
  testId = 'orias-home-stage',
  children,
}: OriasHomeStageProps) {
  const stageRef = useRef<HTMLElement>(null);
  const erodibleRef = useRef<HTMLDivElement | null>(null);
  const [realm, setRealm] = useState<FantasyRealmZone>('sky');
  const isFullPage = surface === 'page';

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof window === 'undefined') return;

    const scroller = findScrollParent(el);
    let rafId = 0;

    const updateScrollVar = () => {
      rafId = 0;
      let progress = 0;
      if (scroller === window) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progress = Math.min(1, Math.max(0, window.scrollY / max));
      } else {
        const node = scroller as HTMLElement;
        const max = Math.max(1, node.scrollHeight - node.clientHeight);
        progress = Math.min(1, Math.max(0, node.scrollTop / max));
      }

      el.style.setProperty('--orias-fantasy-scroll', progress.toFixed(4));
      const nextRealm: FantasyRealmZone =
        progress < 0.34 ? 'sky' : progress < 0.7 ? 'islands' : 'constellation';
      setRealm((prev) => (prev === nextRealm ? prev : nextRealm));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollVar);
      }
    };

    updateScrollVar();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const realmMeta = REALM_META[realm];

  return (
    <section
      ref={stageRef}
      data-testid={testId}
      data-home-accent={accent}
      data-home-surface={surface}
      data-fantasy-realm={realm}
      style={{ '--orias-fantasy-scroll': '0' } as CSSProperties}
      className={`${
        isFullPage
          ? 'orias-home-stage-page overflow-x-clip'
          : 'orias-home-stage overflow-hidden p-5 sm:p-7 lg:p-9'
      } ${className}`}
    >
      {/* Layer 1: Scroll-Shifting Fantasy Sky & Deep Twilight Aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: ACCENT_SKY_TOP[accent],
          opacity: 'calc(1 - var(--orias-fantasy-scroll, 0) * 0.35)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: ACCENT_SKY_DEEP[accent],
          opacity: 'calc(0.25 + var(--orias-fantasy-scroll, 0) * 0.75)',
        }}
      />

      {/* Layer 2: Masked Architectural Fantasy Grid */}
      {showGrid && (
        <div
          aria-hidden="true"
          className="orias-home-grid-mask pointer-events-none absolute inset-0"
        />
      )}

      {/* Layer 3: Scroll-Reactive Fantasy Scenery (Clouds, Astrolabe, Floating Islands, Constellations) */}
      {showStars && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Giant Celestial Astrolabe Ring Slowly Rotating on Scroll */}
          <svg
            viewBox="0 0 360 360"
            fill="none"
            className="absolute -top-24 -right-20 w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] opacity-35"
            style={{
              transform:
                'translate3d(0, calc(var(--orias-fantasy-scroll, 0) * 90px), 0) rotate(calc(var(--orias-fantasy-scroll, 0) * 52deg))',
            }}
          >
            <circle cx="180" cy="180" r="158" stroke="#93D2FF" strokeWidth="1.2" strokeDasharray="6 8" />
            <circle cx="180" cy="180" r="122" stroke="#7C5AF0" strokeWidth="1" strokeOpacity="0.55" />
            <circle cx="180" cy="180" r="84" stroke="#FFD426" strokeWidth="1.2" strokeDasharray="3 6" />
            <circle cx="180" cy="22" r="5" fill="#FFD426" />
            <circle cx="302" cy="180" r="4" fill="#49A6F2" />
            <circle cx="180" cy="338" r="4" fill="#5227CC" />
          </svg>

          {/* Top Fluffy Crystal Clouds (Drift + Parallax Away on Scroll) */}
          <svg
            viewBox="0 0 220 90"
            fill="none"
            className="orias-fantasy-cloud absolute top-4 left-[4%] w-44 sm:w-56 opacity-75"
            style={
              {
                '--cdur': '12s',
                '--cdelay': '0s',
                transform:
                  'translate3d(calc(var(--orias-fantasy-scroll, 0) * -42px), calc(var(--orias-fantasy-scroll, 0) * 56px), 0)',
              } as CSSProperties
            }
          >
            <path
              d="M36 68H182C196 68 206 58 206 46C206 35 197 26 185 25C180 12 167 4 152 4C138 4 126 11 120 22C115 18 108 16 101 16C85 16 73 27 71 42C66 39 60 38 54 38C38 38 26 48 26 60C26 65 30 68 36 68Z"
              fill="url(#orias-cloud-g1)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <defs>
              <linearGradient id="orias-cloud-g1" x1="26" y1="4" x2="206" y2="68" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="1" stopColor="#E5F4FF" stopOpacity="0.72" />
              </linearGradient>
            </defs>
          </svg>

          {/* Smiling Crescent Moon + Floating Crystal Island (Mid-Scroll Parallax) */}
          <svg
            viewBox="0 0 180 160"
            fill="none"
            className="orias-fantasy-island absolute top-[34%] right-2 sm:right-6 w-36 sm:w-44 opacity-70"
            style={
              {
                '--bdur': '5.8s',
                '--bdelay': '0.5s',
                transform:
                  'translate3d(calc(var(--orias-fantasy-scroll, 0) * -28px), calc(var(--orias-fantasy-scroll, 0) * -58px), 0)',
              } as CSSProperties
            }
          >
            {/* Glowing Crescent Moon */}
            <path
              d="M126 20C115 24 108 35 108 48C108 65 122 78 139 78C145 78 151 76 156 73C149 85 136 93 121 93C99 93 82 76 82 54C82 34 97 18 117 16C120 16 123 18 126 20Z"
              fill="#FFE678"
              stroke="#E5B800"
              strokeWidth="1.2"
              opacity="0.88"
            />
            {/* Miniature Floating Crystal Island */}
            <ellipse cx="70" cy="108" rx="46" ry="12" fill="#E5F4FF" stroke="#93D2FF" strokeWidth="1.4" />
            <path
              d="M28 110L56 146L70 132L86 150L112 110"
              fill="url(#orias-isle-g)"
              stroke="#7C5AF0"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Little Crystal Spires on Island */}
            <path d="M58 104L66 78L74 104Z" fill="#7C5AF0" fillOpacity="0.52" stroke="#5227CC" strokeWidth="1" />
            <path d="M74 106L81 88L88 106Z" fill="#49A6F2" fillOpacity="0.65" stroke="#0A549E" strokeWidth="1" />
            <defs>
              <linearGradient id="orias-isle-g" x1="28" y1="110" x2="112" y2="150" gradientUnits="userSpaceOnUse">
                <stop stopColor="#EFEAFE" />
                <stop offset="0.55" stopColor="#CBE8FF" />
                <stop offset="1" stopColor="#7C5AF0" stopOpacity="0.45" />
              </linearGradient>
            </defs>
          </svg>

          {/* Left Miniature Floating Prism Crystal Shard */}
          <svg
            viewBox="0 0 110 120"
            fill="none"
            className="orias-fantasy-island absolute top-[58%] left-1 sm:left-4 w-24 sm:w-28 opacity-65"
            style={
              {
                '--bdur': '6.4s',
                '--bdelay': '1.2s',
                transform:
                  'translate3d(calc(var(--orias-fantasy-scroll, 0) * 22px), calc(var(--orias-fantasy-scroll, 0) * -46px), 0)',
              } as CSSProperties
            }
          >
            <path
              d="M46 14L72 48L52 98L24 54L46 14Z"
              fill="url(#orias-shard-g)"
              stroke="#49A6F2"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path d="M46 14L52 98" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.8" />
            <path d="M24 54L72 48" stroke="#93D2FF" strokeWidth="1" strokeOpacity="0.8" />
            <defs>
              <linearGradient id="orias-shard-g" x1="24" y1="14" x2="72" y2="98" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="0.5" stopColor="#E5F4FF" stopOpacity="0.8" />
                <stop offset="1" stopColor="#EFEAFE" stopOpacity="0.85" />
              </linearGradient>
            </defs>
          </svg>

          {/* Bottom Constellation Network (Illuminates Brighter as You Scroll Deeper!) */}
          <svg
            viewBox="0 0 640 220"
            fill="none"
            className="absolute bottom-0 inset-x-0 w-full h-52"
            style={{
              opacity: 'calc(0.24 + var(--orias-fantasy-scroll, 0) * 0.72)',
              transform: 'translate3d(0, calc((1 - var(--orias-fantasy-scroll, 0)) * 22px), 0)',
            }}
          >
            <path
              d="M42 172 L138 122 L236 154 L344 88 L452 136 L556 72 L608 112"
              stroke="#7C5AF0"
              strokeWidth="1.3"
              strokeDasharray="4 6"
              strokeOpacity="0.55"
            />
            <path
              d="M138 122 L192 64 L344 88"
              stroke="#49A6F2"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              strokeOpacity="0.5"
            />
            {[
              { cx: 42, cy: 172, c: '#49A6F2' },
              { cx: 138, cy: 122, c: '#5227CC' },
              { cx: 192, cy: 64, c: '#FFD426' },
              { cx: 236, cy: 154, c: '#93D2FF' },
              { cx: 344, cy: 88, c: '#FFD426' },
              { cx: 452, cy: 136, c: '#49A6F2' },
              { cx: 556, cy: 72, c: '#5227CC' },
              { cx: 608, cy: 112, c: '#FFD426' },
            ].map((node, i) => (
              <g key={i}>
                <circle cx={node.cx} cy={node.cy} r="7" fill={node.c} fillOpacity="0.2" />
                <circle cx={node.cx} cy={node.cy} r="3" fill={node.c} stroke="#FFFFFF" strokeWidth="1" />
              </g>
            ))}
          </svg>

          {/* Ambient Floating Orias Crystal Stars */}
          {AMBIENT_STAGE_STARS.map((st) => (
            <span
              key={st.id}
              className={`orias-home-star absolute inline-flex ${st.pos}`}
              style={
                {
                  '--hx': st.hx,
                  '--hy': st.hy,
                  '--hdur': st.dur,
                  '--hdelay': st.delay,
                } as CSSProperties
              }
            >
              <AtelierStar size={st.size} color={st.color} stroke={st.stroke} />
            </span>
          ))}
        </div>
      )}

      {/* Stage Foreground Content */}
      <div
        className={`relative z-10 ${
          isFullPage ? 'max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-9' : ''
        }`}
      >
        {(showRealmBadge || showMagicWand) && (
          <div className="flex items-center justify-between gap-3 h-12 mb-4">
            {showRealmBadge ? (
              <span
                data-testid={`${testId}-realm-badge`}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-sm border border-[#D4E2F6] shadow-[0_2px_8px_rgba(82,39,204,0.1)] font-mono text-[11px] font-bold transition-colors ${realmMeta.color}`}
              >
                <AtelierStar size={11} />
                <span>{realmMeta.label}</span>
              </span>
            ) : (
              <span />
            )}
            {showMagicWand && <span className="w-12 h-12 shrink-0" aria-hidden="true" />}
          </div>
        )}

        <div className="relative">
          <div ref={erodibleRef} className={`space-y-8 ${contentClassName}`}>
            {children}
          </div>
          {showMagicWand && (
            <OriasMagicWandOverlay
              targetRef={erodibleRef}
              dockClassName="-top-16 right-0"
              testId={`${testId}-wand`}
            />
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * OriasStickerWord — Playful Tilted 3D Sticker Chip Embedded Inline in Headlines
 * Clicking makes it wiggle like jelly and cycles through playful labels if an array is passed!
 */
export function OriasStickerWord({
  label,
  tone = 'amethyst',
  rotateDeg = -2.5,
  icon = 'star',
  onClick,
  className = '',
}: OriasStickerWordProps) {
  const labels = Array.isArray(label) ? label : [label];
  const [idx, setIdx] = useState(0);
  const [popTick, setPopTick] = useState(0);

  const currentText = labels[idx % labels.length] ?? '';

  const handleClick = () => {
    setPopTick((n) => n + 1);
    if (labels.length > 1) {
      setIdx((i) => (i + 1) % labels.length);
    }
    onClick?.();
  };

  return (
    <button
      key={`sticker-${popTick}`}
      type="button"
      onClick={handleClick}
      style={{ '--st-rot': `${rotateDeg}deg` } as CSSProperties}
      className={`orias-sticker-word ${
        popTick > 0 ? 'orias-sticker-word-pop' : ''
      } ${STICKER_TONE_CLASS[tone]} text-[0.72em] leading-none font-display font-bold mx-1 ${className}`}
    >
      {icon === 'star' && (
        <AtelierStar
          size={13}
          color={tone === 'citrine' ? '#5227CC' : '#FFD426'}
          stroke={tone === 'citrine' ? '#FFFFFF' : '#E5B800'}
        />
      )}
      {icon === 'spark' && <span aria-hidden="true">✦</span>}
      {icon === 'bolt' && <span aria-hidden="true">⚡</span>}
      {icon === 'moon' && <span aria-hidden="true">☾</span>}
      <span>{currentText}</span>
    </button>
  );
}

/**
 * OriasChaosCard — Playful Tilted, Pinned & Draggable Collage Card ("Kekacauan Lucu")
 * Supports washi-tape, Citrine star-pin, sticky-note, and prism crystal styles.
 * On desktop users can grab & drag it freely across the magical workbench!
 */
export function OriasChaosCard({
  pinStyle = 'crystal',
  tiltDeg = -2.5,
  chaosOffset = { x: 0, y: 0 },
  chaotic = true,
  draggable = true,
  resetKey = 0,
  zIndex = 1,
  onBringToFront,
  className = '',
  testId,
  children,
}: OriasChaosCardProps) {
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const startRef = useRef<{ ptrX: number; ptrY: number; origX: number; origY: number } | null>(
    null
  );

  useEffect(() => {
    setDragPos({ x: 0, y: 0 });
  }, [resetKey]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggable) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, textarea, select')) return;
    onBringToFront?.();
    startRef.current = {
      ptrX: e.clientX,
      ptrY: e.clientY,
      origX: dragPos.x,
      origY: dragPos.y,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!startRef.current) return;
    setDragPos({
      x: startRef.current.origX + (e.clientX - startRef.current.ptrX),
      y: startRef.current.origY + (e.clientY - startRef.current.ptrY),
    });
  };

  const handlePointerUp = () => {
    if (!startRef.current) return;
    startRef.current = null;
    setIsDragging(false);
  };

  const effX = (chaotic ? chaosOffset.x : 0) + dragPos.x;
  const effY = (chaotic ? chaosOffset.y : 0) + dragPos.y;
  const effRot = isDragging ? tiltDeg * 0.35 : chaotic ? tiltDeg : 0;

  const surfaceClass =
    pinStyle === 'sticky'
      ? 'orias-chaos-sticky'
      : pinStyle === 'crystal'
      ? 'orias-home-artifact-frame'
      : 'orias-bento-tile';

  return (
    <div
      data-testid={testId}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        zIndex: isDragging ? 40 : zIndex,
        transform: `translate3d(${effX}px, ${effY}px, 0) rotate(${effRot}deg) ${
          isDragging ? 'scale(1.03)' : ''
        }`,
      }}
      className={`orias-chaos-card-shell relative ${surfaceClass} ${
        isDragging ? 'orias-chaos-card-dragging cursor-grabbing' : draggable ? 'cursor-grab' : ''
      } p-5 select-none ${className}`}
    >
      {/* Washi Tape Strip Across Top Edge */}
      {pinStyle === 'washi' && (
        <span
          aria-hidden="true"
          className="orias-chaos-washi-tape pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-[4px] -rotate-2 z-20"
        />
      )}

      {/* Glossy Citrine 4-Point Star Pin on Top Corner */}
      {(pinStyle === 'star-pin' || pinStyle === 'sticky') && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 right-4 z-20 w-6 h-6 rounded-full bg-gradient-to-br from-[#FFF3A8] to-[#FFD426] border border-[#E5B800] shadow-[0_3px_8px_rgba(229,184,0,0.45)] inline-flex items-center justify-center"
        >
          <AtelierStar size={12} color="#FFFFFF" stroke="#5227CC" />
        </span>
      )}

      {/* Crystal Prism Star Accent */}
      {pinStyle === 'crystal' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -right-2 z-20 inline-flex drop-shadow-[0_2px_4px_rgba(229,184,0,0.5)]"
        >
          <AtelierStar size={16} />
        </span>
      )}

      {children}
    </div>
  );
}

/**
 * OriasHomeHero — Composable Asymmetric Editorial Hero (retained for structured pages)
 */
export function OriasHomeHero({
  variant = 'portal',
  accent = 'orias',
  indexStamp,
  title,
  highlightText,
  description,
  actions,
  telemetry,
  focalSlot,
  showHorizon = true,
  className = '',
  testId = 'orias-home-hero',
}: OriasHomeHeroProps) {
  const isWorkspace = variant === 'workspace';

  return (
    <div data-testid={testId} data-hero-variant={variant} className={`space-y-7 ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
        <div className={`${focalSlot ? 'lg:col-span-7' : 'lg:col-span-10'} space-y-5 min-w-0`}>
          {indexStamp && (
            <div className="inline-flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[9px] border font-mono text-[11px] font-bold tracking-wider uppercase ${ACCENT_STAMP_CLASS[accent]}`}
              >
                <AtelierStar size={10} />
                <span>{indexStamp}</span>
              </span>
            </div>
          )}

          <div className="space-y-3">
            <h1
              className={`font-display font-bold text-[#1A1429] tracking-[-0.03em] leading-[1.12] ${
                isWorkspace ? 'text-2xl sm:text-3xl lg:text-[2.15rem]' : 'text-3xl sm:text-4xl lg:text-[2.65rem]'
              }`}
            >
              {title}
              {highlightText && (
                <>
                  {' '}
                  <span className="relative inline-block">
                    <span className="relative z-10">{highlightText}</span>
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0.5 h-[7px] rounded-full opacity-40"
                      style={{ background: ACCENT_UNDERLINE[accent] }}
                    />
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-[15px] text-[#545A6E] leading-relaxed max-w-xl">
              {description}
            </p>
          </div>

          {actions && <div className="flex flex-wrap items-center gap-3 pt-1">{actions}</div>}

          {telemetry && telemetry.length > 0 && (
            <div className="pt-4 border-t border-[#DDE4F0]/90 grid grid-cols-3 gap-4 max-w-lg">
              {telemetry.map((item) => (
                <div key={item.label} className="min-w-0">
                  <p
                    className={`font-display text-lg sm:text-xl font-bold tabular-nums leading-tight ${
                      TELEMETRY_VALUE_CLASS[item.tone ?? 'amethyst']
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="text-[11px] font-medium text-[#545A6E] mt-0.5 truncate">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {focalSlot && (
          <div className="lg:col-span-5 min-w-0">
            <div className="orias-home-artifact-frame p-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-2 z-10 inline-flex drop-shadow-[0_2px_4px_rgba(229,184,0,0.48)]"
              >
                <AtelierStar size={16} />
              </span>
              {focalSlot}
            </div>
          </div>
        )}
      </div>

      {showHorizon && (
        <div aria-hidden="true" className="orias-home-horizon-beam">
          <span className="orias-home-horizon-pulse" />
        </div>
      )}
    </div>
  );
}

/**
 * OriasBentoGrid — Signature Asymmetric 12-Column Orias Bento Container
 */
export function OriasBentoGrid({
  className = '',
  testId = 'orias-bento-grid',
  children,
}: OriasBentoGridProps) {
  return (
    <div
      data-testid={testId}
      className={`grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * OriasBentoTile — Asymmetric Crystal Tile for OriasBentoGrid
 */
export function OriasBentoTile({
  span = 'half',
  featured = false,
  tilt = 'none',
  eyebrow,
  title,
  description,
  iconId,
  action,
  onClick,
  className = '',
  testId,
  children,
}: OriasBentoTileProps) {
  const Tag = onClick ? 'button' : 'div';
  const clickableClass = onClick ? 'text-left cursor-pointer' : '';
  const tiltClass =
    tilt === 'left'
      ? 'lg:-rotate-[0.8deg] hover:rotate-0'
      : tilt === 'right'
      ? 'lg:rotate-[0.8deg] hover:rotate-0'
      : '';

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      data-testid={testId}
      className={`orias-bento-tile ${
        featured ? 'orias-bento-tile-featured' : ''
      } ${BENTO_SPAN_CLASS[span]} ${tiltClass} ${clickableClass} p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0 ${className}`}
    >
      {featured && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-3.5 inline-flex"
        >
          <AtelierStar size={12} />
        </span>
      )}

      {(eyebrow || title || description || iconId || action) && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3 min-w-0">
            {iconId && (
              <span className="w-9 h-9 rounded-[11px] bg-[#F3F6FF] border border-[#CFE2FA] inline-flex items-center justify-center shrink-0 mt-0.5">
                <OriasAnimatedIcon
                  iconId={iconId}
                  size={17}
                  variant={featured ? 'duotone-purple' : 'duotone-ice'}
                  compact
                />
              </span>
            )}
            <div className="min-w-0">
              {eyebrow && (
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                  {eyebrow}
                </p>
              )}
              {title && (
                <h2 className="font-display text-base sm:text-lg font-bold text-[#1A1429] leading-snug">
                  {title}
                </h2>
              )}
              {description && (
                <p className="mt-1 text-xs text-[#545A6E] leading-relaxed">{description}</p>
              )}
            </div>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      {children && <div className="flex-1 min-w-0">{children}</div>}
    </Tag>
  );
}
