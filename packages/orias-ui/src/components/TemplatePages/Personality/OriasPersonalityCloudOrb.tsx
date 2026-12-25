import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  StarFourIcon,
} from '../../Cards/Dashboard/shared';
import {
  buildCloudSphereNodes,
  clampScryingLensX,
  computeTargetRotationForPoint,
  findNextUnansweredIndex,
  projectSpherePoint,
  type OriasLikertValue,
  type OriasPersonalityQuestion,
} from '../../../lib/utils/TemplatePages/personalityTest';

export interface OriasCrystalBallTriggerProps {
  currentIndex: number;
  totalQuestions: number;
  answeredCount: number;
  allAnswered: boolean;
  isOpen: boolean;
  onClick: () => void;
  /** Optional ref attached to the levitating glass sphere center (used as target for card suction) */
  orbRef?: RefObject<HTMLSpanElement | null>;
  /** Incremented when a question card gets absorbed into the orb to trigger a magical gulp/ripple pulse */
  absorbSeq?: number;
  testId?: string;
}

const ORB_ABSORB_SPARKS = [
  { sx: '-26px', sy: '-20px', color: '#FFD426' },
  { sx: '28px', sy: '-18px', color: '#49A6F2' },
  { sx: '-22px', sy: '22px', color: '#7C5AF0' },
  { sx: '24px', sy: '20px', color: '#FFD426' },
] as const;

/**
 * OriasCrystalBallTrigger — Standalone Levitating Crystal Ball Above Detached Golden Pedestal
 * No card or pill wrapper: a glossy royal-amethyst/silver-pearl crystal orb floats gently above its
 * separate golden stand, holding the live question count inside the glowing mist.
 */
export function OriasCrystalBallTrigger({
  currentIndex,
  totalQuestions,
  answeredCount,
  allAnswered,
  isOpen,
  onClick,
  orbRef,
  absorbSeq = 0,
  testId = 'orias-crystal-ball-trigger',
}: OriasCrystalBallTriggerProps) {
  const formattedIdx = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalQuestions).padStart(2, '0');

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-haspopup="dialog"
      aria-label={`Buka Awan Kristal 3D — Soal ${currentIndex + 1} dari ${totalQuestions}, ${answeredCount} terjawab`}
      data-testid={testId}
      className="group relative inline-flex flex-col items-center justify-center bg-transparent border-0 p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5AF0]/60 rounded-2xl cursor-pointer select-none"
    >
      {/* Harmonious Purple-Silver-Gold Ambient Halo Behind the Floating Orb */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[76px] h-[76px] rounded-full blur-xl transition-all duration-300 ${
          allAnswered
            ? 'bg-gradient-to-tr from-[#6A3EE6]/40 via-[#FFD426]/45 to-[#93D2FF]/35 opacity-100 scale-105'
            : 'bg-gradient-to-tr from-[#6A3EE6]/32 via-[#C4B5FC]/35 to-[#FFD426]/22 opacity-75 group-hover:opacity-100 group-hover:scale-110'
        }`}
      />

      {/* Part 1: Detached Levitating Glossy Crystal Ball */}
      <span
        ref={orbRef}
        className="orias-cball-levitate relative z-10 flex items-center justify-center w-[64px] h-[64px] sm:w-[68px] sm:h-[68px] transition-transform duration-300 group-hover:scale-108"
      >
        {/* Magical Absorption Pulse Ring + Sparkles when an Outgoing Card is Sucked Into the Orb */}
        {absorbSeq > 0 && (
          <span
            key={`orb-absorb-${absorbSeq}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
          >
            <span className="orias-cball-absorb-ring absolute inset-[-4px] rounded-full border-2 border-[#FFD426]/90" />
            <span
              className="orias-cball-absorb-ring absolute inset-[-2px] rounded-full border-2 border-[#7C5AF0]/75"
              style={{ animationDelay: '70ms' }}
            />
            {ORB_ABSORB_SPARKS.map((sp, i) => (
              <svg
                key={i}
                width="10"
                height="10"
                viewBox="0 0 16 16"
                fill="none"
                className="orias-spark-particle absolute"
                style={{ '--sx': sp.sx, '--sy': sp.sy } as CSSProperties}
              >
                <path
                  d="M8 0.5L10 6L15.5 8L10 10L8 15.5L6 10L0.5 8L6 6L8 0.5Z"
                  fill={sp.color}
                />
              </svg>
            ))}
          </span>
        )}

        <span
          key={`orb-gulp-${absorbSeq}`}
          className={`relative w-full h-full flex items-center justify-center ${
            absorbSeq > 0 ? 'orias-cball-absorb' : ''
          }`}
        >
        <svg
          viewBox="0 0 76 76"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_10px_18px_rgba(82,39,204,0.26)]"
        >
          <defs>
            <radialGradient id="orias-cball-body" cx="34%" cy="26%" r="74%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="28%" stopColor="#EFEAFF" />
              <stop offset="64%" stopColor="#8363EE" />
              <stop offset="100%" stopColor="#4F24C6" />
            </radialGradient>
            <radialGradient id="orias-cball-nebula" cx="56%" cy="62%" r="54%">
              <stop
                offset="0%"
                stopColor={allAnswered ? '#FFE87A' : '#D9CCFF'}
                stopOpacity="0.92"
              />
              <stop offset="56%" stopColor="#93D2FF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="orias-cball-rim" x1="10" y1="8" x2="66" y2="68" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6A3EE6" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#49A6F2" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#FFD426" stopOpacity="0.95" />
            </linearGradient>
            <clipPath id="orias-cball-inner-clip">
              <circle cx="38" cy="38" r="32.5" />
            </clipPath>
          </defs>

          {/* Translucent Glass Sphere with Signature Tri-Color Orias Prism Rim */}
          <circle
            cx="38"
            cy="38"
            r="33.5"
            fill="url(#orias-cball-body)"
            stroke="url(#orias-cball-rim)"
            strokeWidth="2.3"
          />

          {/* Swirling Soft Silver-Lavender Mist Inside the Glass Sphere */}
          <g clipPath="url(#orias-cball-inner-clip)">
            <g className="orias-cball-swirl" style={{ transformOrigin: '38px 38px' }}>
              <ellipse cx="36" cy="44" rx="25" ry="16" fill="url(#orias-cball-nebula)" />
              <circle cx="24" cy="40" r="13" fill="#FFFFFF" opacity="0.38" />
              <circle cx="48" cy="44" r="14" fill="#E5DEFF" opacity="0.36" />
              <circle cx="39" cy="27" r="11" fill="#F8F5FF" opacity="0.42" />
            </g>

            {/* Inner Prism Bounce Glow */}
            <path
              d="M17 55 C26 66, 50 66, 59 55"
              stroke={allAnswered ? '#FFE87A' : '#D4C5FC'}
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.62"
            />
          </g>

          {/* Glossy Glass Specular Crescent & Dot */}
          <path
            d="M19.5 27.5 C21.8 18.2, 29.4 12.2, 39 11.4"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
            opacity="0.92"
          />
          <circle cx="17.8" cy="34.5" r="2.1" fill="#FFFFFF" opacity="0.88" />

          {/* Tiny Floating Twinkling Star Inside Top-Right */}
          <path
            d="M52 19.5 L53.3 23.2 L57 24.5 L53.3 25.8 L52 29.5 L50.7 25.8 L47 24.5 L50.7 23.2 Z"
            fill="#FFD426"
            className="orias-scrying-sparkle"
            style={{ transformOrigin: '52px 24.5px' }}
          />
        </svg>

        {/* Live Question Count Glowing Cleanly INSIDE the Crystal Ball */}
        <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-0.5 leading-none">
          <span className="font-display text-[15px] sm:text-[16px] font-extrabold text-white tabular-nums drop-shadow-[0_1.5px_6px_rgba(49,18,138,0.85)] tracking-tight">
            {formattedIdx}
            <span className="text-[11px] font-bold text-[#F0EBFF]/92">/{formattedTotal}</span>
          </span>
        </span>
        </span>
      </span>

      {/* Visible Floating Gap + Soft Levitation Glow Shadow */}
      <span
        aria-hidden="true"
        className="orias-cball-shadow pointer-events-none -mt-0.5 mb-0.5 w-9 h-1.5 rounded-full bg-[#7C5AF0]/32 blur-[3px]"
      />

      {/* Part 2: Detached Sculpted Golden Pedestal Below the Floating Orb */}
      <svg
        viewBox="0 0 64 20"
        fill="none"
        aria-hidden="true"
        className="relative z-10 w-[52px] h-[16px] overflow-visible drop-shadow-[0_4px_10px_rgba(229,184,0,0.3)]"
      >
        <defs>
          <linearGradient id="orias-pedestal-gold" x1="10" y1="2" x2="54" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF099" />
            <stop offset="48%" stopColor="#FFD426" />
            <stop offset="100%" stopColor="#E0A100" />
          </linearGradient>
        </defs>
        <ellipse
          cx="32"
          cy="5.5"
          rx="16"
          ry="3.2"
          fill="#FFF7C7"
          stroke="#D69A00"
          strokeWidth="1.2"
        />
        <path
          d="M16 5.5 C21 8.8, 43 8.8, 48 5.5 L53.5 14.2 C54.5 15.8, 53.3 17.8, 51.4 17.8 H12.6 C10.7 17.8, 9.5 15.8, 10.5 14.2 Z"
          fill="url(#orias-pedestal-gold)"
          stroke="#C88D00"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M19 12.2 H45"
          stroke="#FFFBE0"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.82"
        />
        <circle cx="32" cy="12.2" r="2.3" fill="#6A3EE6" stroke="#FFF7C7" strokeWidth="0.9" />
      </svg>
    </button>
  );
}

/* ============================================================================
 * 3D Volumetric Cloud Sprite Factory (Crisp Sculpted Pearl-White & Lavender-Silver Clouds)
 * Designed to float cleanly directly over the live page with NO dimmed backdrop needed!
 * ============================================================================ */

interface CloudPuff3D {
  x: number;
  y: number;
  z: number;
  radialFactor: number;
  size: number;
  spriteIdx: number;
  spin: number;
  driftPhase: number;
  baseAlpha: number;
}

interface CloudStar3D {
  x: number;
  y: number;
  z: number;
  radialFactor: number;
  size: number;
  color: string;
  twinklePhase: number;
}

function createVolumetricCloudSprites(): HTMLCanvasElement[] {
  if (typeof document === 'undefined') return [];

  // Dominant Orias Purple-White-Silver cloud tones with delicate tri-color prism sheen
  const palettes = [
    {
      shadow: 'rgba(106, 74, 212, 0.36)',
      mid: 'rgba(232, 226, 255, 0.92)',
      crown: 'rgba(255, 255, 255, 1)',
      rim: 'rgba(255, 224, 112, 0.24)',
    },
    {
      shadow: 'rgba(118, 96, 216, 0.32)',
      mid: 'rgba(238, 242, 255, 0.92)',
      crown: 'rgba(255, 255, 255, 1)',
      rim: 'rgba(147, 210, 255, 0.3)',
    },
    {
      shadow: 'rgba(98, 66, 206, 0.34)',
      mid: 'rgba(235, 230, 255, 0.9)',
      crown: 'rgba(255, 254, 255, 1)',
      rim: 'rgba(196, 181, 252, 0.34)',
    },
  ];

  const lobePresets: Array<Array<{ dx: number; dy: number; r: number }>> = [
    [
      { dx: -30, dy: 9, r: 39 },
      { dx: 28, dy: 11, r: 37 },
      { dx: -12, dy: -18, r: 41 },
      { dx: 16, dy: -12, r: 36 },
      { dx: 0, dy: 4, r: 45 },
    ],
    [
      { dx: -32, dy: 5, r: 36 },
      { dx: -7, dy: -16, r: 41 },
      { dx: 22, dy: -10, r: 38 },
      { dx: 30, dy: 11, r: 33 },
      { dx: 2, dy: 11, r: 42 },
    ],
    [
      { dx: -24, dy: -12, r: 38 },
      { dx: 20, dy: -13, r: 36 },
      { dx: -26, dy: 13, r: 35 },
      { dx: 25, dy: 13, r: 35 },
      { dx: 0, dy: 0, r: 44 },
    ],
  ];

  return palettes.map((pal, idx) => {
    const size = 240;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (!ctx) return c;

    const cx = size / 2;
    const cy = size / 2;
    const lobes = lobePresets[idx];

    // 1. Richer Amethyst-Silver Underside Shadow so clouds pop clearly directly over the live page!
    for (const lobe of lobes) {
      const lx = cx + lobe.dx;
      const ly = cy + lobe.dy + 14;
      const g = ctx.createRadialGradient(lx, ly, 4, lx, ly, lobe.r * 1.32);
      g.addColorStop(0, pal.shadow);
      g.addColorStop(0.58, pal.shadow.replace(/0\.\d+\)/, '0.13)'));
      g.addColorStop(1, 'rgba(106, 74, 212, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lx, ly, lobe.r * 1.32, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Sculpted Silver-Lavender Volume Body
    for (const lobe of lobes) {
      const lx = cx + lobe.dx;
      const ly = cy + lobe.dy;
      const g = ctx.createRadialGradient(lx - 5, ly - 6, 4, lx, ly, lobe.r * 1.14);
      g.addColorStop(0, pal.mid);
      g.addColorStop(0.68, pal.mid.replace(/0\.\d+\)/, '0.38)'));
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lx, ly, lobe.r * 1.14, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Crisp Sunlit Pure-White Billowy Top Crown
    for (const lobe of lobes) {
      const lx = cx + lobe.dx - 6;
      const ly = cy + lobe.dy - 11;
      const g = ctx.createRadialGradient(lx, ly, 2, lx, ly, lobe.r * 0.9);
      g.addColorStop(0, pal.crown);
      g.addColorStop(0.6, 'rgba(255, 255, 255, 0.55)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lx, ly, lobe.r * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Subtle Prism Rim Gleam
    const rimG = ctx.createRadialGradient(cx - 8, cy - 18, 6, cx, cy, 88);
    rimG.addColorStop(0, pal.rim);
    rimG.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = rimG;
    ctx.beginPath();
    ctx.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx.fill();

    return c;
  });
}

function buildVolumetricCloudPuffs(count: number): CloudPuff3D[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const puffs: CloudPuff3D[] = [];
  for (let i = 0; i < count; i += 1) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i + 0.85;
    const seed = Math.sin(i * 78.233 + 1.91) * 43758.5453;
    const f1 = seed - Math.floor(seed);
    const seed2 = Math.sin(i * 31.713 + 7.42) * 19341.123;
    const f2 = seed2 - Math.floor(seed2);

    const radialFactor = i % 3 === 0 ? 0.3 + f1 * 0.34 : 0.66 + f1 * 0.34;

    puffs.push({
      x: Math.cos(theta) * rAtY,
      y,
      z: Math.sin(theta) * rAtY,
      radialFactor,
      size: 138 + f2 * 88,
      spriteIdx: i % 3,
      spin: (f1 - 0.5) * 0.7,
      driftPhase: f2 * Math.PI * 2,
      baseAlpha: radialFactor < 0.66 ? 0.96 : 0.82,
    });
  }
  return puffs;
}

function buildVolumetricStars(count: number): CloudStar3D[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const colors = ['#6A3EE6', '#FFD426', '#49A6F2', '#C4B5FC'];
  const stars: CloudStar3D[] = [];
  for (let i = 0; i < count; i += 1) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i + 2.4;
    const seed = Math.sin(i * 45.164 + 3.7) * 28471.33;
    const f = seed - Math.floor(seed);
    stars.push({
      x: Math.cos(theta) * rAtY,
      y,
      z: Math.sin(theta) * rAtY,
      radialFactor: 0.72 + f * 0.5,
      size: 2 + (i % 3) * 1.1,
      color: colors[i % colors.length],
      twinklePhase: f * Math.PI * 2,
    });
  }
  return stars;
}

/* ============================================================================
 * OriasPersonalityCloudOrb — Transparent Open-Air 3D Cloud + Anchored Magic Mirror
 * ============================================================================ */

export interface OriasPersonalityCloudOrbProps {
  open: boolean;
  questions: readonly OriasPersonalityQuestion[];
  currentIndex: number;
  answers: Readonly<Record<string, OriasLikertValue>>;
  furthestVisitedIndex: number;
  allAnswered: boolean;
  answeredCount: number;
  onJump: (index: number) => void;
  onFinish: () => void;
  onClose: () => void;
  testId?: string;
}

interface CloudScryingPreview {
  index: number;
  mode: 'desktop' | 'mobile';
  anchorX: number;
  anchorY: number;
  lensX: number;
  placement: 'above' | 'below';
}

const DESKTOP_HOVER_CHARGE_MS = 260;
const MOBILE_HOLD_CHARGE_MS = 360;
const DRAG_THRESHOLD_PX = 8;
const POPOVER_WIDTH_PX = 296;

export function OriasPersonalityCloudOrb({
  open,
  questions,
  currentIndex,
  answers,
  furthestVisitedIndex,
  allAnswered,
  onJump,
  onFinish,
  onClose,
  testId = 'orias-cloud-orb',
}: OriasPersonalityCloudOrbProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tilePosRef = useRef<Array<{ x: number; y: number; scale: number }>>([]);
  const stageSizeRef = useRef<{ width: number; height: number }>({ width: 640, height: 540 });
  const spritesRef = useRef<HTMLCanvasElement[] | null>(null);

  // 3D rotation physics state (locked 60fps with zero React re-renders during drag!)
  const rotRef = useRef({ x: 0.12, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const targetRotRef = useRef<{ x: number; y: number } | null>(null);
  const isDraggingRef = useRef(false);
  const pausedDriftRef = useRef(false);
  const dragPointerRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    moved: boolean;
  } | null>(null);
  const suppressClickUntilRef = useRef(0);

  const [chargingTile, setChargingTile] = useState<{
    index: number;
    durationMs: number;
    seq: number;
  } | null>(null);
  const [scrying, setScrying] = useState<CloudScryingPreview | null>(null);
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);

  const scryingRef = useRef<CloudScryingPreview | null>(null);
  scryingRef.current = scrying;
  const chargeTimerRef = useRef<number | null>(null);
  const chargeSeqRef = useRef(0);
  const tileHoldRef = useRef<{
    pointerId: number;
    index: number;
    startX: number;
    startY: number;
    fired: boolean;
  } | null>(null);

  const sphereNodes = useMemo(
    () => buildCloudSphereNodes(questions.length),
    [questions.length]
  );
  const cloudPuffs = useMemo(() => buildVolumetricCloudPuffs(66), []);
  const cloudStars = useMemo(() => buildVolumetricStars(52), []);

  const nextUnansweredIndex = useMemo(
    () => findNextUnansweredIndex(questions, answers, currentIndex),
    [questions, answers, currentIndex]
  );

  const clearChargeTimer = useCallback(() => {
    if (chargeTimerRef.current !== null) {
      window.clearTimeout(chargeTimerRef.current);
      chargeTimerRef.current = null;
    }
  }, []);

  const clearPreview = useCallback(() => {
    clearChargeTimer();
    setChargingTile(null);
    setScrying(null);
    pausedDriftRef.current = false;
  }, [clearChargeTimer]);

  const openAnchoredPreview = useCallback(
    (idx: number, mode: 'desktop' | 'mobile') => {
      const pos = tilePosRef.current[idx];
      const { width, height } = stageSizeRef.current;
      const anchorX = pos ? pos.x : width / 2;
      const anchorY = pos ? pos.y : height / 2;
      const lensWidth = Math.min(POPOVER_WIDTH_PX, Math.max(230, width - 24));
      const lensX = clampScryingLensX(anchorX, width, lensWidth, 14);
      const placement: 'above' | 'below' = anchorY < height * 0.44 ? 'below' : 'above';

      setChargingTile(null);
      setScrying({
        index: idx,
        mode,
        anchorX,
        anchorY,
        lensX,
        placement,
      });
    },
    []
  );

  const spinToQuestion = useCallback(
    (idx: number, highlight = false) => {
      const node = sphereNodes[idx];
      if (!node) return;
      const target = computeTargetRotationForPoint(node);
      const curY = rotRef.current.y;
      let deltaY = (target.rotY - curY) % (Math.PI * 2);
      if (deltaY > Math.PI) deltaY -= Math.PI * 2;
      if (deltaY < -Math.PI) deltaY += Math.PI * 2;

      targetRotRef.current = {
        x: Math.max(-1.15, Math.min(1.15, target.rotX)),
        y: curY + deltaY,
      };
      velRef.current = { x: 0, y: 0 };

      if (highlight) {
        setHighlightedIdx(idx);
        window.setTimeout(() => {
          setHighlightedIdx((prev) => (prev === idx ? null : prev));
        }, 1600);
      }
    },
    [sphereNodes]
  );

  useEffect(() => {
    if (!open) {
      clearPreview();
      return;
    }
    const node = sphereNodes[currentIndex];
    if (node) {
      const target = computeTargetRotationForPoint(node);
      rotRef.current = { x: target.rotX + 0.18, y: target.rotY - 0.48 };
      targetRotRef.current = {
        x: Math.max(-1.15, Math.min(1.15, target.rotX)),
        y: target.rotY,
      };
    }
  }, [open, currentIndex, sphereNodes, clearPreview]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (scryingRef.current) {
          clearPreview();
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, clearPreview]);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // =========================================================================
  // 60FPS FULL-HD VOLUMETRIC 3D CLOUD + FIBONACCI CRYSTAL RENDERER
  // =========================================================================
  useEffect(() => {
    if (!open) return;
    const stage = stageRef.current;
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!stage || !backCanvas || !frontCanvas) return;

    const backCtx = backCanvas.getContext('2d');
    const frontCtx = frontCanvas.getContext('2d');
    if (!backCtx || !frontCtx) return;

    if (!spritesRef.current) {
      spritesRef.current = createVolumetricCloudSprites();
    }
    const sprites = spritesRef.current;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 640;
    let height = 540;
    let dpr = Math.min(2.5, window.devicePixelRatio || 1);

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(300, Math.round(rect.width));
      height = Math.max(300, Math.round(rect.height));
      stageSizeRef.current = { width, height };
      dpr = Math.min(2.5, window.devicePixelRatio || 1);
      backCanvas.width = Math.round(width * dpr);
      backCanvas.height = Math.round(height * dpr);
      frontCanvas.width = Math.round(width * dpr);
      frontCanvas.height = Math.round(height * dpr);
    };
    resize();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(stage);

    let rafId = 0;

    const renderFrame = (nowMs: number) => {
      const t = nowMs * 0.001;

      if (!isDraggingRef.current) {
        if (targetRotRef.current) {
          const dx = targetRotRef.current.x - rotRef.current.x;
          const dy = targetRotRef.current.y - rotRef.current.y;
          rotRef.current.x += dx * 0.11;
          rotRef.current.y += dy * 0.11;
          if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) {
            rotRef.current.x = targetRotRef.current.x;
            rotRef.current.y = targetRotRef.current.y;
            targetRotRef.current = null;
          }
        } else {
          rotRef.current.y += velRef.current.y;
          rotRef.current.x = Math.max(
            -1.25,
            Math.min(1.25, rotRef.current.x + velRef.current.x)
          );
          velRef.current.x *= 0.93;
          velRef.current.y *= 0.93;

          if (
            !reducedMotion &&
            !pausedDriftRef.current &&
            Math.abs(velRef.current.y) < 0.0008
          ) {
            rotRef.current.y += 0.0014;
          }
        }
      }

      const cx = width / 2;
      const cy = height / 2;
      const minDim = Math.min(width, height);
      const sphereRadius = Math.min(220, minDim * 0.35);
      const fov = Math.max(580, minDim * 1.48);
      const rotX = rotRef.current.x;
      const rotY = rotRef.current.y;

      backCtx.save();
      backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      backCtx.clearRect(0, 0, width, height);

      frontCtx.save();
      frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frontCtx.clearRect(0, 0, width, height);

      // Soft Localized Purple-Silver-White Core Glow Inside Cloud Only (Zero Page Cover!)
      const pulse = 1 + Math.sin(t * 1.35) * 0.03;
      const coreR = sphereRadius * 1.38 * pulse;
      const coreGrad = backCtx.createRadialGradient(cx, cy, sphereRadius * 0.1, cx, cy, coreR);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      coreGrad.addColorStop(0.42, 'rgba(235, 230, 255, 0.85)');
      coreGrad.addColorStop(0.76, 'rgba(196, 184, 244, 0.36)');
      coreGrad.addColorStop(1, 'rgba(196, 184, 244, 0)');
      backCtx.fillStyle = coreGrad;
      backCtx.beginPath();
      backCtx.arc(cx, cy, coreR, 0, Math.PI * 2);
      backCtx.fill();

      // Project & Depth-Sort 3D Volumetric Cloud Puffs
      const projectedPuffs = cloudPuffs
        .map((puff) => {
          const proj = projectSpherePoint(puff, rotX, rotY, sphereRadius * 1.02, fov);
          return { puff, proj };
        })
        .sort((a, b) => a.proj.sz - b.proj.sz);

      for (const { puff, proj } of projectedPuffs) {
        const sprite = sprites[puff.spriteIdx];
        if (!sprite) continue;
        const bobY = reducedMotion ? 0 : Math.sin(t * 1.1 + puff.driftPhase) * 3.8;
        const drawSize = puff.size * proj.scale * (minDim / 500);
        const px = cx + proj.sx;
        const py = cy + proj.sy + bobY;

        const isForegroundWisp = proj.sz > 0.28;
        const targetCtx = isForegroundWisp ? frontCtx : backCtx;
        const depthAlpha = isForegroundWisp
          ? puff.baseAlpha * (0.24 + (1 - Math.min(1, (proj.sz - 0.28) / 0.85)) * 0.24)
          : puff.baseAlpha * (0.52 + proj.depthNorm * 0.46);

        targetCtx.save();
        targetCtx.globalAlpha = Math.min(0.96, Math.max(0.1, depthAlpha));
        targetCtx.translate(px, py);
        targetCtx.rotate(puff.spin + Math.sin(t * 0.35 + puff.driftPhase) * 0.06);
        targetCtx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        targetCtx.restore();
      }

      // Delicate Twinkling Tri-Color Orias Sparkles Around the Cloud
      for (const star of cloudStars) {
        const proj = projectSpherePoint(star, rotX, rotY, sphereRadius * 1.12, fov);
        const twinkle = 0.4 + 0.6 * Math.sin(t * 2.5 + star.twinklePhase);
        const targetCtx = proj.sz > 0.15 ? frontCtx : backCtx;
        const r = Math.max(1, star.size * proj.scale);
        targetCtx.save();
        targetCtx.globalAlpha = twinkle * (0.35 + proj.depthNorm * 0.6);
        targetCtx.fillStyle = star.color;
        targetCtx.beginPath();
        targetCtx.arc(cx + proj.sx, cy + proj.sy, r, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.restore();
      }

      backCtx.restore();
      frontCtx.restore();

      // Project All N Question Crystals Directly at 60fps & Record Live Positions for Popover Anchor!
      for (let i = 0; i < sphereNodes.length; i += 1) {
        const el = tileRefs.current[i];
        const proj = projectSpherePoint(sphereNodes[i], rotX, rotY, sphereRadius, fov);
        const tx = cx + proj.sx;
        const ty = cy + proj.sy;
        const tileScale = Math.max(
          0.56,
          Math.min(1.22, proj.scale * (0.72 + proj.depthNorm * 0.42))
        );
        tilePosRef.current[i] = { x: tx, y: ty, scale: tileScale };

        if (!el) continue;
        const opacity =
          proj.depthNorm < 0.44
            ? 0.24 + (proj.depthNorm / 0.44) * 0.38
            : 0.62 + ((proj.depthNorm - 0.44) / 0.56) * 0.38;
        const zIndex = Math.round(12 + proj.depthNorm * 28);
        const blurPx = proj.depthNorm < 0.35 ? (0.35 - proj.depthNorm) * 4 : 0;

        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%) scale(${tileScale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        el.style.pointerEvents = proj.depthNorm > 0.35 ? 'auto' : 'none';
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [open, sphereNodes, cloudPuffs, cloudStars]);

  // =========================================================================
  // 360° DRAG-TO-ROTATE HANDLERS (EMPTY OPEN SPACE CLICKS DISMISS CLOUD!)
  // =========================================================================
  const handleStagePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest('[data-cloud-ui="true"]')) return;
      isDraggingRef.current = true;
      targetRotRef.current = null;
      velRef.current = { x: 0, y: 0 };
      dragPointerRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        moved: false,
      };
    },
    []
  );

  const handleStagePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragPointerRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;

      const totalDist = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY);
      if (!drag.moved && totalDist > DRAG_THRESHOLD_PX) {
        drag.moved = true;
        clearPreview();
        tileHoldRef.current = null;
      }

      if (drag.moved) {
        const dx = e.clientX - drag.lastX;
        const dy = e.clientY - drag.lastY;
        const sensitivity = 0.0072;
        rotRef.current.y += dx * sensitivity;
        rotRef.current.x = Math.max(
          -1.25,
          Math.min(1.25, rotRef.current.x - dy * sensitivity)
        );
        velRef.current = {
          x: -dy * sensitivity * 0.85,
          y: dx * sensitivity * 0.85,
        };
      }

      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
    },
    [clearPreview]
  );

  const handleStagePointerUp = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragPointerRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      isDraggingRef.current = false;

      if (drag.moved) {
        suppressClickUntilRef.current = performance.now() + 260;
      } else if (
        !(e.target as HTMLElement).closest('[data-cloud-tile="true"]') &&
        !(e.target as HTMLElement).closest('[data-cloud-ui="true"]')
      ) {
        if (scryingRef.current?.mode === 'mobile') {
          clearPreview();
        } else {
          const stage = stageRef.current;
          if (stage) {
            const r = stage.getBoundingClientRect();
            const distFromCenter = Math.hypot(
              e.clientX - (r.left + r.width / 2),
              e.clientY - (r.top + r.height / 2)
            );
            const cloudHitRadius = Math.min(255, Math.min(r.width, r.height) * 0.42);
            if (distFromCenter > cloudHitRadius) {
              onClose();
            }
          }
        }
      }

      dragPointerRef.current = null;
    },
    [clearPreview, onClose]
  );

  // =========================================================================
  // CRYSTAL TILE INTERACTIONS (CLICK = JUMP, HOVER/HOLD = ANCHORED KACA MAGIS)
  // =========================================================================
  const handleTileMouseEnter = useCallback(
    (idx: number) => {
      if (isDraggingRef.current || scryingRef.current?.mode === 'mobile') return;
      pausedDriftRef.current = true;
      clearChargeTimer();
      chargeSeqRef.current += 1;
      setChargingTile({
        index: idx,
        durationMs: DESKTOP_HOVER_CHARGE_MS,
        seq: chargeSeqRef.current,
      });
      chargeTimerRef.current = window.setTimeout(() => {
        openAnchoredPreview(idx, 'desktop');
      }, DESKTOP_HOVER_CHARGE_MS);
    },
    [clearChargeTimer, openAnchoredPreview]
  );

  const handleTileMouseLeave = useCallback(() => {
    if (scryingRef.current?.mode === 'mobile') return;
    clearChargeTimer();
    setChargingTile(null);
    setScrying(null);
    pausedDriftRef.current = false;
  }, [clearChargeTimer]);

  const handleTilePointerDown = useCallback(
    (idx: number, e: ReactPointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === 'mouse') return;
      clearChargeTimer();
      pausedDriftRef.current = true;
      tileHoldRef.current = {
        pointerId: e.pointerId,
        index: idx,
        startX: e.clientX,
        startY: e.clientY,
        fired: false,
      };
      chargeSeqRef.current += 1;
      setChargingTile({
        index: idx,
        durationMs: MOBILE_HOLD_CHARGE_MS,
        seq: chargeSeqRef.current,
      });
      chargeTimerRef.current = window.setTimeout(() => {
        const hold = tileHoldRef.current;
        if (!hold || hold.index !== idx) return;
        hold.fired = true;
        suppressClickUntilRef.current = performance.now() + 550;
        openAnchoredPreview(idx, 'mobile');
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try {
            navigator.vibrate(14);
          } catch {
            // Ignore vibration restrictions
          }
        }
      }, MOBILE_HOLD_CHARGE_MS);
    },
    [clearChargeTimer, openAnchoredPreview]
  );

  const handleTilePointerUp = useCallback(
    (e: ReactPointerEvent<HTMLButtonElement>) => {
      const hold = tileHoldRef.current;
      if (!hold || hold.pointerId !== e.pointerId) return;
      clearChargeTimer();
      setChargingTile(null);
      if (hold.fired) {
        suppressClickUntilRef.current = performance.now() + 550;
      } else {
        pausedDriftRef.current = false;
      }
      tileHoldRef.current = null;
    },
    [clearChargeTimer]
  );

  const handleTileClick = useCallback(
    (idx: number) => {
      if (performance.now() < suppressClickUntilRef.current) return;
      clearPreview();
      onJump(idx);
      onClose();
    },
    [clearPreview, onJump, onClose]
  );

  if (!open || typeof document === 'undefined') return null;

  const scryingQuestion = scrying ? questions[scrying.index] : null;
  const isScryingAnswered =
    scryingQuestion !== null && answers[scryingQuestion.id] !== undefined;
  const isScryingCurrent = scrying !== null && scrying.index === currentIndex;

  const tileSizeClass =
    questions.length > 72
      ? 'w-8 h-8 text-[10px] rounded-[11px]'
      : questions.length > 32
        ? 'w-9 h-9 text-[11px] rounded-[12px]'
        : 'w-11 h-11 text-xs rounded-[15px]';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Awan Kristal 3D — Peta Pertanyaan"
      data-testid={testId}
      className="fixed inset-0 z-[120] flex items-center justify-center select-none overflow-hidden"
    >
      {/* 100% Transparent Click-Outside Layer — Live Page Stays Fully Visible Behind the Cloud! */}
      <div
        aria-hidden="true"
        data-testid={`${testId}-backdrop`}
        onClick={() => {
          if (scrying?.mode === 'mobile') {
            clearPreview();
          } else {
            onClose();
          }
        }}
        className="fixed inset-0 bg-transparent"
      />

      {/* Minimal Floating Prism Controls (No Boxed Header, No Guide Bars!) */}
      <div
        data-cloud-ui="true"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[70] flex items-center gap-2"
      >
        {!allAnswered && nextUnansweredIndex !== -1 && (
          <button
            type="button"
            data-testid={`${testId}-spin-unanswered`}
            onClick={() => spinToQuestion(nextUnansweredIndex, true)}
            style={{
              background: ORIAS_DASHBOARD_SHELL.rim,
              boxShadow: '0 6px 18px -8px rgba(82,39,204,0.34)',
            }}
            className="rounded-full p-[1.5px] transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span className="flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-extrabold text-[#5227CC]">
              <StarFourIcon size={10} fill="#FFD426" stroke="#D99B00" />
              <span>#{nextUnansweredIndex + 1}</span>
            </span>
          </button>
        )}
        <button
          type="button"
          data-testid={`${testId}-close`}
          aria-label="Tutup Awan Kristal 3D"
          onClick={onClose}
          style={{
            background: ORIAS_DASHBOARD_SHELL.rim,
            boxShadow: '0 6px 18px -8px rgba(82,39,204,0.34)',
          }}
          className="w-9 h-9 rounded-full p-[1.5px] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span className="w-full h-full rounded-full bg-white/95 text-[#5227CC] font-bold text-sm flex items-center justify-center">
            ✕
          </span>
        </button>
      </div>

      {/* ============================================================
          FLOATING 3D VOLUMETRIC CLOUD DIRECTLY IN OPEN AIR
         ============================================================ */}
      <div
        ref={stageRef}
        data-testid={`${testId}-stage`}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        style={{ touchAction: 'none' }}
        className="orias-cloud-bloom-in relative z-10 w-full h-full max-w-[880px] max-h-[660px] cursor-grab active:cursor-grabbing overflow-visible"
      >
        {/* Layer 1 (z-10): Back & Core Sculpted Pearl-Lavender Volumetric Clouds */}
        <canvas
          ref={backCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-10"
        />

        {/* Layer 2 (z-12..40): Harmonious Tri-Color Prism Question Crystals Tucked in the Cloud */}
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = answers[q.id] !== undefined;
          const isSkipped = !isAnswered && !isCurrent && idx < furthestVisitedIndex;
          const isChargingThis = chargingTile?.index === idx;
          const isScryingThis = scrying?.index === idx;
          const isHighlighted = highlightedIdx === idx;

          // Harmonious Orias Tri-Color Prism Rim & Surface (Never Single Clashing Yellow or Flat Blue!)
          const outerRimBg =
            isCurrent || isScryingThis || isHighlighted
              ? ORIAS_DASHBOARD_SHELL.rim
              : isAnswered
                ? 'linear-gradient(135deg, #6A3EE6 0%, #49A6F2 65%, #FFD426 100%)'
                : isSkipped
                  ? 'linear-gradient(135deg, #A993F8 0%, #93D2FF 100%)'
                  : ORIAS_DASHBOARD_SHELL.dormantRim;

          const innerSurfaceBg = isCurrent
            ? 'linear-gradient(145deg, #F5EEFF 0%, #FFFFFF 50%, #FFF4C2 100%)'
            : isAnswered
              ? 'linear-gradient(145deg, #6A3EE6 0%, #7C5AF0 58%, #49A6F2 100%)'
              : 'linear-gradient(165deg, #FFFFFF 0%, #F7F4FF 100%)';

          return (
            <button
              key={q.id}
              ref={(el) => {
                tileRefs.current[idx] = el;
              }}
              type="button"
              data-cloud-tile="true"
              data-testid={`${testId}-tile-${idx + 1}`}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Soal ${idx + 1}${isAnswered ? ' (sudah dijawab)' : ' (belum dijawab)'}`}
              onContextMenu={(e) => e.preventDefault()}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') handleTileMouseEnter(idx);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') handleTileMouseLeave();
              }}
              onPointerDown={(e) => handleTilePointerDown(idx, e)}
              onPointerUp={handleTilePointerUp}
              onPointerCancel={handleTilePointerUp}
              onClick={() => handleTileClick(idx)}
              style={{
                WebkitTouchCallout: 'none',
                left: 0,
                top: 0,
                willChange: 'transform, opacity',
                background: outerRimBg,
                boxShadow: isCurrent
                  ? '0 5px 0 rgba(196,184,240,0.78), 0 10px 24px -6px rgba(106,62,230,0.45)'
                  : isAnswered
                    ? '0 4px 0 rgba(124,90,240,0.42), 0 10px 20px -8px rgba(82,39,204,0.38)'
                    : '0 4px 0 rgba(196,188,230,0.62), 0 8px 18px -8px rgba(82,39,204,0.22)',
              }}
              className={`absolute p-[1.8px] transition-shadow duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3EE6] ${tileSizeClass}`}
            >
              <span
                style={{ background: innerSurfaceBg }}
                className={`w-full h-full rounded-[inherit] flex items-center justify-center font-mono font-extrabold tabular-nums ${
                  isAnswered && !isCurrent ? 'text-white' : 'text-[#3B1899]'
                }`}
              >
                {idx + 1}
              </span>

              {/* Arcane Energy Charging Ring on Hover / Mobile Hold */}
              {isChargingThis && chargingTile && (
                <svg
                  key={`cloud-charge-${chargingTile.seq}`}
                  viewBox="0 0 46 46"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[6px] w-[calc(100%+12px)] h-[calc(100%+12px)] overflow-visible"
                >
                  <defs>
                    <linearGradient id="orias-charge-prism" x1="0" y1="0" x2="46" y2="46" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#6A3EE6" />
                      <stop offset="50%" stopColor="#49A6F2" />
                      <stop offset="100%" stopColor="#FFD426" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="23"
                    cy="23"
                    r="20"
                    stroke="rgba(124,90,240,0.18)"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="23"
                    cy="23"
                    r="20"
                    stroke="url(#orias-charge-prism)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray="125.66"
                    strokeDashoffset="125.66"
                    transform="rotate(-90 23 23)"
                    className="orias-scrying-charge-ring"
                    style={{ '--charge-dur': `${chargingTile.durationMs}ms` } as CSSProperties}
                  />
                </svg>
              )}

              {/* Plump Orias Star Charm on Current or Answered Crystals */}
              {(isCurrent || isAnswered) && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1.5 -right-1.5"
                >
                  <StarFourIcon
                    size={isCurrent ? 13 : 10}
                    fill="#FFD426"
                    stroke="#D99B00"
                  />
                </span>
              )}
            </button>
          );
        })}

        {/* Layer 3 (z-25): Translucent Foreground Billowy Cloud Wisps & Sparkles */}
        <canvas
          ref={frontCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-[25]"
        />

        {/* Layer 4 (z-60): Playful Orias Prism Enchanted Cloud-Mirror Anchored RIGHT NEXT TO the Hovered/Held Crystal! */}
        {scrying && scryingQuestion && (
          <div
            data-cloud-ui="true"
            data-testid={`${testId}-scrying-mirror`}
            data-scrying-mode={scrying.mode}
            className={`absolute z-[60] ${
              scrying.mode === 'mobile' ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            style={{
              left: `${scrying.lensX}px`,
              top:
                scrying.placement === 'below'
                  ? `${scrying.anchorY + 34}px`
                  : `${scrying.anchorY - 34}px`,
              width: `min(${POPOVER_WIDTH_PX}px, calc(100% - 28px))`,
              transform:
                scrying.placement === 'below'
                  ? 'translate(-50%, 0)'
                  : 'translate(-50%, -100%)',
            }}
          >
            {/* Enchanted Prism-Bordered Mirror Shell (Exact Orias Dashboard Prism DNA — ZERO Pill Badges!) */}
            <div
              className="orias-scrying-manifest relative rounded-[22px] p-[2px]"
              style={{
                background: ORIAS_DASHBOARD_SHELL.rim,
                boxShadow:
                  '0 6px 0 rgba(196, 184, 240, 0.72), 0 22px 44px -16px rgba(64, 34, 152, 0.36)',
              }}
            >
              {/* Floating Sculpted Number Crystal Seal Perched on Top-Left Rim (Not a Generic Pill!) */}
              <span
                aria-hidden="true"
                style={{
                  background: isScryingCurrent
                    ? ORIAS_DASHBOARD_SHELL.rim
                    : isScryingAnswered
                      ? 'linear-gradient(135deg, #6A3EE6 0%, #49A6F2 100%)'
                      : 'linear-gradient(135deg, #7C5AF0 0%, #B8A8FA 100%)',
                  boxShadow: '0 4px 10px -2px rgba(82,39,204,0.42)',
                }}
                className="pointer-events-none absolute -top-3.5 left-4 z-20 inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-[10px] font-mono text-[11px] font-extrabold text-white border border-white/80"
              >
                {scrying.index + 1}
              </span>

              {/* Playful Orias Storybook Cloud & Twinkling Twin Sparkles on Top-Right Edge */}
              <svg
                width="56"
                height="26"
                viewBox="0 0 56 26"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 right-3 z-20 overflow-visible"
              >
                <DashboardCloudCharm x={4} y={3} scale={0.78} />
                <g transform="translate(40 -2)">
                  <path
                    d="M7 0.8 Q8.4 5.6 13.2 7 Q8.4 8.4 7 13.2 Q5.6 8.4 0.8 7 Q5.6 5.6 7 0.8 Z"
                    fill="#FFD426"
                    stroke="#D99B00"
                    strokeWidth="0.85"
                    className="orias-scrying-sparkle"
                    style={{ transformOrigin: '7px 7px' }}
                  />
                </g>
              </svg>

              {/* Inner Pearl-Lavender-Silver Mirror Surface */}
              <div
                style={{ background: ORIAS_DASHBOARD_SHELL.surfaceMelt }}
                className="relative rounded-[20px] px-4 pt-5 pb-4 overflow-hidden"
              >
                {/* Soft Iridescent Shimmer Passing Gently Over the Mirror */}
                <div
                  aria-hidden="true"
                  className="orias-scrying-sheen pointer-events-none absolute inset-0 opacity-45"
                />

                {/* Subtle Tri-Color Ambient Corner Glows */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -left-8 w-24 h-24 rounded-full blur-2xl bg-[#6A3EE6]/14"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-8 -right-8 w-24 h-24 rounded-full blur-2xl bg-[#FFD426]/18"
                />

                <div className="relative z-10 space-y-3">
                  {/* Pure Question Statement Only (Zero AI Filler, Zero Vibe-Coding Pills!) */}
                  <p className="font-display text-[13.5px] sm:text-sm font-extrabold text-[#1A1429] leading-snug line-clamp-3">
                    “{scryingQuestion.prompt}”
                  </p>

                  {/* Mobile Sticky Direct Jump Action (Only on Touch) */}
                  {scrying.mode === 'mobile' && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        data-testid={`${testId}-mobile-jump-btn`}
                        onClick={() => {
                          clearPreview();
                          onJump(scrying.index);
                          onClose();
                        }}
                        style={{
                          background: ORIAS_DASHBOARD_SHELL.rim,
                          boxShadow: '0 4px 12px -3px rgba(82,39,204,0.38)',
                        }}
                        className="rounded-full p-[1.5px] cursor-pointer active:scale-95 transition-transform"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F5EEFF] via-white to-[#FFF5C8] px-3 py-1 font-display text-[11px] font-extrabold text-[#3B1899]">
                          <span>Lompat</span>
                          <StarFourIcon size={10} fill="#FFD426" stroke="#D99B00" />
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Anchored Glowing Pointer Aiming Straight at the Exact Crystal Node */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute flex flex-col items-center ${
                scrying.placement === 'below' ? 'bottom-full mb-[-5px]' : 'top-full mt-[-5px]'
              }`}
              style={{
                left: `calc(50% + ${Math.max(
                  -108,
                  Math.min(108, scrying.anchorX - scrying.lensX)
                )}px)`,
                transform: 'translateX(-50%)',
              }}
            >
              <div
                style={{
                  background: ORIAS_DASHBOARD_SHELL.rim,
                }}
                className="w-3 h-3 rotate-45 p-[1.8px] rounded-[2px]"
              >
                <div className="w-full h-full bg-[#FAF8FF]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Awakened Finish Button Only When All Questions Are Complete (No Guide Footer!) */}
      {allAnswered && (
        <div
          data-cloud-ui="true"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70]"
        >
          <button
            type="button"
            data-testid={`${testId}-finish-btn`}
            onClick={() => {
              onClose();
              onFinish();
            }}
            style={{
              background: ORIAS_DASHBOARD_SHELL.rim,
              boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
            }}
            className="rounded-full p-[2px] cursor-pointer hover:-translate-y-0.5 transition-transform"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F6F0FF] via-white to-[#FFF4BE] px-5 py-2 font-display text-xs sm:text-sm font-extrabold text-[#3B1899]">
              <StarFourIcon size={13} fill="#FFD426" stroke="#D99B00" />
              <span>Buka Hasil</span>
              <StarFourIcon size={13} fill="#FFD426" stroke="#D99B00" />
            </span>
          </button>
        </div>
      )}
    </div>,
    document.body
  );
}
