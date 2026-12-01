import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  generateBokehOrbs,
  generateFireflies,
  generateLevitationShards,
  generateMeteorTrails,
  generateRuneFlakes,
  generateStarlightField,
  resolveBackgroundOpacityScale,
  type OriasBackgroundIntensity,
  type OriasBackgroundStyle,
  type OriasBackgroundSurface,
} from '../tokens/backgroundUtils';

export interface OriasBackgroundProps {
  /** Which of the 12 iconic Orias background styles to render */
  variant?: OriasBackgroundStyle;
  /** Visual strength: `'subtle'` (ideal for dashboards/tables), `'medium'` (default), or `'vivid'` (heroes) */
  intensity?: OriasBackgroundIntensity;
  /** `'light'` (Putih Perak `#F4F5F8`, default) or `'twilight'` (deep astral amethyst) */
  surface?: OriasBackgroundSurface;
  /** Enable gentle ambient animation (default true; automatically respects prefers-reduced-motion) */
  animated?: boolean;
  /** Enable interactive cursor effects (spotlight / gravity star pull / click ripples, default true) */
  interactive?: boolean;
  /** Render as a fixed full-viewport background layer behind the page (default false) */
  fixed?: boolean;
  /** Optional foreground content rendered cleanly above the background (`relative z-10`) */
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  testId?: string;
}

/**
 * Interactive 60fps Canvas 2D Physics Engine for `gravity-star-web`:
 * Floating Orias 4-color star nodes connected by glowing threads that bend toward
 * the cursor and burst with prism ripple waves on click!
 */
function GravityStarWebCanvas({
  isTwilight,
  animated,
  interactive,
  pointerRef,
  rippleQueueRef,
}: {
  isTwilight: boolean;
  animated: boolean;
  interactive: boolean;
  pointerRef: React.RefObject<{ x: number; y: number; active: boolean }>;
  rippleQueueRef: React.RefObject<{ x: number; y: number; r: number; alpha: number }[]>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = isTwilight
      ? ['#93D2FF', '#A78BFA', '#FFD426', '#49A6F2']
      : ['#5227CC', '#49A6F2', '#E5B800', '#7C5AF0'];

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const shouldAnimate = animated && !reducedMotion;

    let width = 0;
    let height = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = parent.clientWidth || 640;
      height = parent.clientHeight || 360;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const NODE_COUNT = 34;
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
      const s1 = ((i * 73 + 19) % 100) / 100;
      const s2 = ((i * 41 + 37) % 100) / 100;
      const angle = (i * 2.39996) % (Math.PI * 2);
      return {
        x: s1 * width,
        y: s2 * height,
        vx: Math.cos(angle) * (0.28 + (i % 4) * 0.1),
        vy: Math.sin(angle) * (0.28 + (i % 3) * 0.12),
        r: 2.2 + (i % 3) * 0.9,
        color: colors[i % colors.length],
        isStar: i % 3 === 0,
      };
    });

    const drawStar = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      const ir = r * 0.36;
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + ir, y - ir);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x + ir, y + ir);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - ir, y + ir);
      ctx.lineTo(x - r, y);
      ctx.lineTo(x - ir, y - ir);
      ctx.closePath();
      ctx.fill();
    };

    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const ripples = rippleQueueRef.current;

      // Update nodes
      if (shouldAnimate) {
        for (const n of nodes) {
          if (interactive && ptr.active) {
            const dx = ptrX - n.x;
            const dy = ptrY - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 28 && dist < 175) {
              const pull = (1 - dist / 175) * 0.045;
              n.vx += (dx / dist) * pull;
              n.vy += (dy / dist) * pull;
            }
          }

          // Click shockwave impulse!
          for (const rip of ripples) {
            const dx = n.x - rip.x;
            const dy = n.y - rip.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && Math.abs(dist - rip.r) < 28) {
              const push = rip.alpha * 0.55;
              n.vx += (dx / dist) * push;
              n.vy += (dy / dist) * push;
            }
          }

          // Gentle velocity damping so stars stay graceful
          const speed = Math.hypot(n.vx, n.vy);
          if (speed > 1.45) {
            n.vx *= 0.94;
            n.vy *= 0.94;
          }

          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -12) n.x = width + 12;
          if (n.x > width + 12) n.x = -12;
          if (n.y < -12) n.y = height + 12;
          if (n.y > height + 12) n.y = -12;
        }
      }

      // Connecting constellation threads
      const maxDist = 132;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * (isTwilight ? 0.36 : 0.28);
            ctx.strokeStyle = isTwilight
              ? `rgba(147, 210, 255, ${alpha.toFixed(3)})`
              : `rgba(82, 39, 204, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Bright golden-ice threads reaching directly to active cursor!
        if (interactive && ptr.active) {
          const dp = Math.hypot(a.x - ptrX, a.y - ptrY);
          if (dp < 155) {
            const alpha = (1 - dp / 155) * 0.62;
            ctx.strokeStyle = `rgba(73, 166, 242, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(ptrX, ptrY);
            ctx.stroke();
          }
        }
      }

      // Draw expanding click prism ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rip = ripples[i];
        ctx.strokeStyle = `rgba(255, 212, 38, ${(rip.alpha * 0.78).toFixed(3)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(73, 166, 242, ${(rip.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, Math.max(1, rip.r * 0.72), 0, Math.PI * 2);
        ctx.stroke();

        rip.r += 3.8;
        rip.alpha *= 0.94;
        if (rip.alpha < 0.03) ripples.splice(i, 1);
      }

      // Draw star nodes
      for (const n of nodes) {
        if (n.isStar) {
          drawStar(n.x, n.y, n.r * 2.1, n.color);
        } else {
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (shouldAnimate) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isTwilight, animated, interactive, pointerRef, rippleQueueRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}

function CrystalShardSvg({ tone }: { tone: 'amethyst' | 'ice' | 'citrine' }) {
  const uid = useId().replace(/:/g, '');
  const palette =
    tone === 'citrine'
      ? { left: '#FFF6B8', right: '#FFD426', deep: '#C99200', glow: 'rgba(255,212,38,0.34)' }
      : tone === 'ice'
        ? { left: '#E5F4FF', right: '#49A6F2', deep: '#0A549E', glow: 'rgba(73,166,242,0.34)' }
        : { left: '#E8DEFF', right: '#7C5AF0', deep: '#3B1899', glow: 'rgba(124,90,240,0.34)' };

  return (
    <svg width="74" height="114" viewBox="0 0 74 114" fill="none" className="overflow-visible">
      <defs>
        <radialGradient id={`${uid}-g`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.glow} />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <ellipse cx="37" cy="58" rx="34" ry="44" fill={`url(#${uid}-g)`} />
      {/* Left Lit 3D Crystal Facet */}
      <polygon
        points="37,6 14,44 22,86 37,108"
        fill={palette.left}
        stroke="#1A1429"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Right Shaded 3D Crystal Facet */}
      <polygon
        points="37,6 60,44 52,86 37,108"
        fill={palette.right}
        stroke="#1A1429"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Bottom Deep Bevel */}
      <polygon
        points="22,86 37,72 52,86 37,108"
        fill={palette.deep}
        opacity="0.72"
      />
      {/* Inner Specular Highlight Line */}
      <line x1="37" y1="10" x2="37" y2="102" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.7" />
      <path d="M23 42 L34 22" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
    </svg>
  );
}

/**
 * OriasBackground — Signature 12-Style Magical Crystal Background System
 * Drop behind any hero, dashboard, login, timer, or full web app to replace plain white
 * with Orias 4-color crystal atmospheres while preserving crisp foreground readability.
 */
export function OriasBackground({
  variant = 'aurora-prism',
  intensity = 'medium',
  surface = 'light',
  animated = true,
  interactive = true,
  fixed = false,
  children,
  className = '',
  contentClassName = '',
  testId = `orias-bg-${variant}`,
}: OriasBackgroundProps) {
  const uid = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 50, y: 45, active: false });
  const rippleQueueRef = useRef<{ x: number; y: number; r: number; alpha: number }[]>([]);
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 42,
    active: false,
  });

  const opacityScale = resolveBackgroundOpacityScale(intensity);
  const isTwilight = surface === 'twilight';

  const starField = useMemo(() => generateStarlightField(30, 2026), []);
  const meteors = useMemo(() => generateMeteorTrails(11, 7741), []);
  const bokehOrbs = useMemo(() => generateBokehOrbs(11, 5519), []);
  const runeFlakes = useMemo(() => generateRuneFlakes(24, 9183), []);
  const shards = useMemo(() => generateLevitationShards(4421), []);
  const fireflies = useMemo(() => generateFireflies(20, 6302), []);

  // Track window pointer/clicks when rendered as a fixed viewport background so interactive styles still react!
  useEffect(() => {
    if (!fixed || !interactive || typeof window === 'undefined') return;
    const onMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const x = (e.clientX / w) * 100;
      const y = (e.clientY / h) * 100;
      pointerRef.current = { x, y, active: true };
      if (variant === 'levitation-shards' || variant !== 'gravity-star-web') {
        setPointer({ x, y, active: true });
      }
    };
    const onDown = (e: PointerEvent) => {
      if (variant !== 'gravity-star-web') return;
      rippleQueueRef.current.push({
        x: e.clientX,
        y: e.clientY,
        r: 8,
        alpha: 1,
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [fixed, interactive, variant]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    pointerRef.current = { x, y, active: true };
    setPointer({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    pointerRef.current = { ...pointerRef.current, active: false };
    setPointer((p) => ({ ...p, active: false }));
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactive || variant !== 'gravity-star-web' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    rippleQueueRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      r: 8,
      alpha: 1,
    });
  };

  const baseSurfaceClass = isTwilight
    ? 'bg-gradient-to-br from-[#16102E] via-[#1C1542] to-[#112447] text-white'
    : 'bg-[#F4F5F8] text-[#1A1429]';

  const wrapperPositionClass = fixed
    ? 'fixed inset-0 z-0 overflow-hidden pointer-events-none'
    : 'relative overflow-hidden';

  const parallaxX = interactive && pointer.active ? (pointer.x - 50) * 0.22 : 0;
  const parallaxY = interactive && pointer.active ? (pointer.y - 50) * 0.22 : 0;

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      data-bg-variant={variant}
      data-bg-intensity={intensity}
      data-bg-surface={surface}
      onMouseMove={interactive && !fixed ? handleMouseMove : undefined}
      onMouseLeave={interactive && !fixed ? handleMouseLeave : undefined}
      onClick={interactive && !fixed && variant === 'gravity-star-web' ? handleClick : undefined}
      className={`${wrapperPositionClass} ${baseSurfaceClass} ${className}`}
    >
      {/* Decorative Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ opacity: Math.min(1, opacityScale) }}
      >
        {/* 1. AURORA PRISM */}
        {variant === 'aurora-prism' && (
          <>
            <div
              className={`absolute -top-24 -left-16 w-[68%] h-[68%] rounded-full blur-3xl ${
                animated ? 'orias-bg-aurora-a' : ''
              }`}
              style={{
                background:
                  'radial-gradient(ellipse at 45% 45%, rgba(124,90,240,0.42), rgba(73,166,242,0.22) 52%, transparent 74%)',
              }}
            />
            <div
              className={`absolute -top-12 -right-20 w-[64%] h-[66%] rounded-full blur-3xl ${
                animated ? 'orias-bg-aurora-b' : ''
              }`}
              style={{
                background:
                  'radial-gradient(ellipse at 55% 45%, rgba(73,166,242,0.44), rgba(147,210,255,0.26) 50%, transparent 74%)',
              }}
            />
            <div
              className={`absolute -bottom-24 left-[22%] w-[60%] h-[58%] rounded-full blur-3xl ${
                animated ? 'orias-bg-aurora-a' : ''
              }`}
              style={{
                animationDelay: '-3.4s',
                background:
                  'radial-gradient(ellipse at 50% 50%, rgba(255,212,38,0.34), rgba(124,90,240,0.18) 56%, transparent 76%)',
              }}
            />
            <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-55">
              <defs>
                <linearGradient id={`${uid}-aur-line`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#5227CC" stopOpacity="0" />
                  <stop offset="28%" stopColor="#7C5AF0" stopOpacity="0.65" />
                  <stop offset="56%" stopColor="#49A6F2" stopOpacity="0.7" />
                  <stop offset="82%" stopColor="#FFD426" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#FFD426" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M-40 240 C 240 120, 480 340, 780 190 C 960 100, 1100 220, 1240 150" fill="none" stroke={`url(#${uid}-aur-line)`} strokeWidth="3" />
              <path d="M-40 370 C 280 260, 560 440, 880 280 C 1030 205, 1140 300, 1240 250" fill="none" stroke={`url(#${uid}-aur-line)`} strokeWidth="2" opacity="0.7" />
            </svg>
          </>
        )}

        {/* 2. CONSTELLATION GRID */}
        {variant === 'constellation-grid' && (
          <>
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: isTwilight
                  ? 'linear-gradient(to right, rgba(147,210,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(147,210,255,0.14) 1px, transparent 1px)'
                  : 'linear-gradient(to right, rgba(82,39,204,0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(73,166,242,0.13) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
                maskImage: 'radial-gradient(ellipse 88% 85% at 50% 48%, black 42%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 88% 85% at 50% 48%, black 42%, transparent 100%)',
              }}
            />
            <svg viewBox="0 0 1000 560" className="absolute inset-0 w-full h-full">
              <g stroke={isTwilight ? '#93D2FF' : '#7C5AF0'} strokeWidth="1.2" strokeDasharray="4 6" opacity="0.45">
                <line x1="144" y1="96" x2="288" y2="144" />
                <line x1="288" y1="144" x2="432" y2="96" />
                <line x1="672" y1="144" x2="816" y2="96" />
                <line x1="816" y1="96" x2="864" y2="240" />
                <line x1="192" y1="384" x2="336" y2="432" />
                <line x1="672" y1="384" x2="816" y2="432" />
              </g>
              {[
                { x: 144, y: 96, c: '#5227CC' },
                { x: 288, y: 144, c: '#49A6F2' },
                { x: 432, y: 96, c: '#FFD426' },
                { x: 672, y: 144, c: '#7C5AF0' },
                { x: 816, y: 96, c: '#FFD426' },
                { x: 864, y: 240, c: '#49A6F2' },
                { x: 192, y: 384, c: '#FFD426' },
                { x: 336, y: 432, c: '#49A6F2' },
                { x: 672, y: 384, c: '#7C5AF0' },
                { x: 816, y: 432, c: '#FFD426' },
              ].map((node, i) => (
                <g key={i} className={animated ? 'orias-colon-pulse' : ''} style={{ animationDelay: `${i * 240}ms` }}>
                  <circle cx={node.x} cy={node.y} r="7" fill={node.c} opacity="0.22" />
                  <path
                    d={`M ${node.x} ${node.y - 6} L ${node.x + 1.8} ${node.y - 1.8} L ${node.x + 6} ${node.y} L ${node.x + 1.8} ${node.y + 1.8} L ${node.x} ${node.y + 6} L ${node.x - 1.8} ${node.y + 1.8} L ${node.x - 6} ${node.y} L ${node.x - 1.8} ${node.y - 1.8} Z`}
                    fill={node.c}
                  />
                </g>
              ))}
            </svg>
          </>
        )}

        {/* 3. STARLIGHT DRIFT */}
        {variant === 'starlight-drift' && (
          <>
            <div
              className="absolute inset-0"
              style={{
                background: isTwilight
                  ? 'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(124,90,240,0.28), transparent 72%)'
                  : 'radial-gradient(ellipse 70% 60% at 22% 18%, rgba(147,210,255,0.26), transparent 65%), radial-gradient(ellipse 64% 58% at 80% 78%, rgba(124,90,240,0.18), transparent 68%)',
              }}
            />
            {starField.map((star) => (
              <div
                key={star.id}
                className={`absolute ${animated ? 'orias-bg-star-drift' : ''}`}
                style={{
                  left: `${star.xPct}%`,
                  top: `${star.yPct}%`,
                  animationDelay: `${star.delaySec}s`,
                  animationDuration: `${star.durationSec}s`,
                }}
              >
                {star.kind === 'star' ? (
                  <svg width={star.size} height={star.size} viewBox="0 0 16 16" fill="none">
                    <path d="M8 0.5 L9.9 6.1 L15.5 8 L9.9 9.9 L8 15.5 L6.1 9.9 L0.5 8 L6.1 6.1 Z" fill={star.color} />
                  </svg>
                ) : (
                  <span
                    className="block rounded-full"
                    style={{
                      width: star.size * 0.55,
                      height: star.size * 0.55,
                      backgroundColor: star.color,
                      boxShadow: `0 0 10px ${star.color}`,
                    }}
                  />
                )}
              </div>
            ))}
          </>
        )}

        {/* 4. METEOR SHOWER */}
        {variant === 'meteor-shower' && (
          <>
            <div
              className="absolute inset-0"
              style={{
                background: isTwilight
                  ? 'radial-gradient(ellipse 72% 55% at 75% 15%, rgba(73,166,242,0.24), transparent 68%)'
                  : 'radial-gradient(ellipse 72% 55% at 75% 15%, rgba(147,210,255,0.34), transparent 68%), radial-gradient(ellipse 58% 48% at 15% 85%, rgba(124,90,240,0.18), transparent 70%)',
              }}
            />
            {meteors.map((m) => (
              <div
                key={m.id}
                className={`absolute ${animated ? 'orias-bg-meteor' : ''}`}
                style={{
                  left: `${m.leftPct}%`,
                  top: `${m.topPct}%`,
                  width: `${m.lengthPx}px`,
                  height: '2.5px',
                  borderRadius: '999px',
                  transform: 'rotate(-34deg)',
                  background: `linear-gradient(90deg, ${m.color} 0%, rgba(255,255,255,0.85) 14%, transparent 100%)`,
                  boxShadow: `0 0 12px ${m.color}`,
                  animationDelay: `${m.delaySec}s`,
                  animationDuration: `${m.durationSec}s`,
                }}
              >
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white"
                  style={{ boxShadow: `0 0 10px ${m.color}` }}
                />
              </div>
            ))}
          </>
        )}

        {/* 5. ASTROLABE RINGS */}
        {variant === 'astrolabe-rings' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 800 800" fill="none" className="w-[125%] max-w-[780px] h-auto opacity-85">
              <g className={animated ? 'orias-portal-spin-slow' : ''} style={{ transformOrigin: '400px 400px' }}>
                <circle cx="400" cy="400" r="345" stroke={isTwilight ? '#93D2FF' : '#7C5AF0'} strokeWidth="1.6" strokeDasharray="8 10" opacity="0.55" />
                <circle cx="400" cy="55" r="7" fill="#FFD426" />
                <circle cx="745" cy="400" r="6" fill="#49A6F2" />
                <circle cx="400" cy="745" r="7" fill="#7C5AF0" />
                <circle cx="55" cy="400" r="6" fill="#FFD426" />
              </g>
              <g className={animated ? 'orias-portal-spin-reverse' : ''} style={{ transformOrigin: '400px 400px' }}>
                <circle cx="400" cy="400" r="258" stroke="#49A6F2" strokeWidth="1.8" opacity="0.55" />
                <circle cx="400" cy="400" r="238" stroke="#FFD426" strokeWidth="1.2" strokeDasharray="3 12" opacity="0.65" />
                <path d="M400 132 L408 144 L400 156 L392 144 Z" fill="#FFD426" />
                <path d="M400 644 L408 656 L400 668 L392 656 Z" fill="#5227CC" />
              </g>
              <g className={animated ? 'orias-portal-spin-mid' : ''} style={{ transformOrigin: '400px 400px' }}>
                <circle cx="400" cy="400" r="152" stroke="#5227CC" strokeWidth="1.6" strokeDasharray="16 10" opacity="0.5" />
              </g>
            </svg>
          </div>
        )}

        {/* 6. PRISM BOKEH */}
        {variant === 'prism-bokeh' && (
          <>
            {bokehOrbs.map((orb) => (
              <div
                key={orb.id}
                className={`absolute rounded-full backdrop-blur-[2px] ${animated ? 'orias-bg-bokeh-float' : ''}`}
                style={{
                  left: `${orb.leftPct}%`,
                  top: `${orb.topPct}%`,
                  width: `${orb.sizePx}px`,
                  height: `${orb.sizePx}px`,
                  background: `radial-gradient(circle at 32% 30%, rgba(255,255,255,0.68), ${orb.color} 68%, transparent 100%)`,
                  border: `1.5px solid ${orb.borderColor}`,
                  animationDelay: `${orb.delaySec}s`,
                  animationDuration: `${orb.durationSec}s`,
                }}
              />
            ))}
          </>
        )}

        {/* 7. CRYSTAL CAUSTICS — Organic Refracting Crystal Pool Light Web */}
        {variant === 'crystal-caustics' && (
          <>
            <div
              className="absolute inset-0"
              style={{
                background: isTwilight
                  ? 'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(73,166,242,0.28), rgba(82,39,204,0.24) 55%, transparent 82%)'
                  : 'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(147,210,255,0.34), rgba(239,234,254,0.35) 55%, transparent 82%)',
              }}
            />
            {/* Interference Layer A */}
            <svg
              viewBox="0 0 1000 560"
              preserveAspectRatio="xMidYMid slice"
              className={`absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] ${
                animated ? 'orias-bg-caustics-a' : ''
              }`}
            >
              <defs>
                <linearGradient id={`${uid}-caus-a`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#49A6F2" stopOpacity="0.65" />
                  <stop offset="52%" stopColor="#93D2FF" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0.55" />
                </linearGradient>
              </defs>
              <g fill="none" stroke={`url(#${uid}-caus-a)`} strokeWidth="2.4" strokeLinecap="round">
                <path d="M-20 120 Q 140 30, 260 150 T 520 110 T 790 170 T 1040 90" />
                <path d="M-30 270 Q 120 170, 290 280 T 590 230 T 860 310 T 1040 240" />
                <path d="M-20 430 Q 170 340, 340 440 T 660 390 T 910 470 T 1040 410" />
                <path d="M120 -20 Q 220 130, 140 280 T 210 580" />
                <path d="M440 -20 Q 340 160, 470 300 T 390 580" />
                <path d="M760 -20 Q 870 150, 740 320 T 840 580" />
              </g>
            </svg>
            {/* Interference Layer B (Counter-Drifting Golden-Ice Refraction Filaments) */}
            <svg
              viewBox="0 0 1000 560"
              preserveAspectRatio="xMidYMid slice"
              className={`absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] ${
                animated ? 'orias-bg-caustics-b' : ''
              }`}
            >
              <defs>
                <linearGradient id={`${uid}-caus-b`} x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFD426" stopOpacity="0.55" />
                  <stop offset="50%" stopColor="#7C5AF0" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#49A6F2" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <g fill="none" stroke={`url(#${uid}-caus-b)`} strokeWidth="1.9" strokeLinecap="round">
                <path d="M-20 190 Q 180 280, 360 170 T 680 230 T 1040 160" />
                <path d="M-20 350 Q 160 440, 390 330 T 720 400 T 1040 340" />
                <path d="M260 -20 Q 180 170, 310 310 T 240 580" />
                <path d="M610 -20 Q 700 180, 560 340 T 650 580" />
              </g>
              {/* Refracted Bright Caustic Nodes */}
              {[
                { cx: 210, cy: 148, c: '#FFFFFF' },
                { cx: 468, cy: 262, c: '#FFD426' },
                { cx: 742, cy: 184, c: '#93D2FF' },
                { cx: 318, cy: 382, c: '#FFD426' },
                { cx: 634, cy: 368, c: '#FFFFFF' },
              ].map((n, i) => (
                <circle key={i} cx={n.cx} cy={n.cy} r="5.5" fill={n.c} opacity="0.72" />
              ))}
            </svg>
          </>
        )}

        {/* 8. ARCANE RUNE SNOW — Delicate Falling Astronomical & Crystal Glyphs */}
        {variant === 'arcane-rune-snow' && (
          <>
            <div
              className="absolute inset-0"
              style={{
                background: isTwilight
                  ? 'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(124,90,240,0.3), transparent 70%)'
                  : 'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(147,210,255,0.28), transparent 70%)',
              }}
            />
            {runeFlakes.map((flake) => (
              <span
                key={flake.id}
                className={`absolute font-mono font-bold select-none ${
                  animated ? 'orias-bg-rune-fall' : ''
                }`}
                style={
                  {
                    left: `${flake.leftPct}%`,
                    top: animated ? '-10%' : `${(flake.id * 17) % 88}%`,
                    fontSize: `${flake.sizePx}px`,
                    color: flake.color,
                    textShadow: `0 0 12px ${flake.color}`,
                    animationDelay: `-${flake.delaySec}s`,
                    animationDuration: `${flake.durationSec}s`,
                    '--rune-sway': `${flake.swayPx}px`,
                  } as CSSProperties
                }
              >
                {flake.glyph}
              </span>
            ))}
          </>
        )}

        {/* 9. GRAVITY STAR WEB — Real 60fps Canvas Physics + Cursor Pull + Click Ripples */}
        {variant === 'gravity-star-web' && (
          <GravityStarWebCanvas
            isTwilight={isTwilight}
            animated={animated}
            interactive={interactive}
            pointerRef={pointerRef}
            rippleQueueRef={rippleQueueRef}
          />
        )}

        {/* 10. LEVITATION SHARDS — 3D Floating Crystal Pillars Framing the Left & Right Flanks */}
        {variant === 'levitation-shards' && (
          <>
            <div
              className="absolute inset-0"
              style={{
                background: isTwilight
                  ? 'radial-gradient(ellipse 35% 65% at 8% 50%, rgba(124,90,240,0.28), transparent 72%), radial-gradient(ellipse 35% 65% at 92% 50%, rgba(73,166,242,0.26), transparent 72%)'
                  : 'radial-gradient(ellipse 35% 65% at 8% 50%, rgba(124,90,240,0.16), transparent 72%), radial-gradient(ellipse 35% 65% at 92% 50%, rgba(73,166,242,0.18), transparent 72%)',
              }}
            />
            {shards.map((sh) => {
              const depthMul = sh.scale;
              return (
                <div
                  key={sh.id}
                  className="absolute transition-transform duration-300 ease-out"
                  style={{
                    left: `${sh.xPct}%`,
                    top: `${sh.yPct}%`,
                    transform: `translate(${(parallaxX * depthMul).toFixed(1)}px, ${(parallaxY * depthMul).toFixed(1)}px) rotate(${sh.rotateDeg}deg) scale(${sh.scale})`,
                  }}
                >
                  <div
                    className={animated ? 'orias-bg-shard-float' : ''}
                    style={{
                      animationDelay: `${sh.delaySec}s`,
                      animationDuration: `${sh.durationSec}s`,
                    }}
                  >
                    <CrystalShardSvg tone={sh.tone} />
                  </div>
                </div>
              );
            })}
          </>
        )}

        {/* 11. FIREFLY CLOUDSCAPE — Dreamy Layered Horizon Clouds + Dancing Fireflies */}
        {variant === 'firefly-cloudscape' && (
          <>
            <div
              className="absolute inset-0"
              style={{
                background: isTwilight
                  ? 'linear-gradient(180deg, rgba(22,16,46,0) 0%, rgba(82,39,204,0.22) 68%, rgba(73,166,242,0.26) 100%)'
                  : 'linear-gradient(180deg, rgba(244,245,248,0) 0%, rgba(229,244,255,0.55) 70%, rgba(239,234,254,0.7) 100%)',
              }}
            />
            {/* Dancing Citrine & Amethyst Fireflies */}
            {fireflies.map((fly) => (
              <span
                key={fly.id}
                className={`absolute rounded-full ${animated ? 'orias-bg-firefly' : ''}`}
                style={{
                  left: `${fly.leftPct}%`,
                  bottom: `${fly.bottomPct}%`,
                  width: `${fly.sizePx}px`,
                  height: `${fly.sizePx}px`,
                  backgroundColor: fly.color,
                  boxShadow: `0 0 14px 3px ${fly.color}`,
                  animationDelay: `${fly.delaySec}s`,
                  animationDuration: `${fly.durationSec}s`,
                }}
              />
            ))}
            {/* Dreamy Layered Horizon Clouds */}
            <svg
              viewBox="0 0 1200 260"
              preserveAspectRatio="none"
              className="absolute inset-x-0 bottom-0 w-full h-[42%]"
            >
              <path
                d="M-40 260 L-40 165 C 40 95, 160 110, 230 148 C 310 68, 460 72, 540 138 C 630 62, 790 78, 860 142 C 950 82, 1110 92, 1240 160 L1240 260 Z"
                fill={isTwilight ? 'rgba(124,90,240,0.28)' : 'rgba(147,210,255,0.44)'}
              />
              <path
                d="M-40 260 L-40 198 C 80 135, 220 148, 310 185 C 420 125, 580 132, 670 182 C 780 120, 940 138, 1040 180 C 1115 148, 1190 160, 1240 190 L1240 260 Z"
                fill={isTwilight ? 'rgba(239,234,254,0.16)' : 'rgba(255,255,255,0.88)'}
              />
            </svg>
          </>
        )}

        {/* 12. PRISM MANDALA — Intricate 12-Fold Symmetric Crystal Kaleidoscope */}
        {variant === 'prism-mandala' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 700 700"
              fill="none"
              className={`w-[115%] max-w-[680px] h-auto ${
                animated ? 'orias-bg-mandala-breathe' : ''
              }`}
            >
              {/* Outer 12-Petal Amethyst & Ice Lotus Ring */}
              <g
                className={animated ? 'orias-portal-spin-slow' : ''}
                style={{ transformOrigin: '350px 350px' }}
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <g key={`o-${i}`} transform={`rotate(${i * 30} 350 350)`}>
                    <path
                      d="M350 76 C 384 150, 384 220, 350 282 C 316 220, 316 150, 350 76 Z"
                      fill={i % 2 === 0 ? 'rgba(124,90,240,0.14)' : 'rgba(73,166,242,0.14)'}
                      stroke={i % 2 === 0 ? '#7C5AF0' : '#49A6F2'}
                      strokeWidth="1.4"
                    />
                    <circle cx="350" cy="60" r="4" fill="#FFD426" />
                  </g>
                ))}
              </g>

              {/* Middle Counter-Rotating 12-Point Citrine Filigree */}
              <g
                className={animated ? 'orias-portal-spin-reverse' : ''}
                style={{ transformOrigin: '350px 350px' }}
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <g key={`m-${i}`} transform={`rotate(${i * 30 + 15} 350 350)`}>
                    <path
                      d="M350 156 L368 242 L350 294 L332 242 Z"
                      fill="rgba(255,212,38,0.14)"
                      stroke="#E5B800"
                      strokeWidth="1.2"
                    />
                  </g>
                ))}
                <circle
                  cx="350"
                  cy="350"
                  r="196"
                  stroke="#93D2FF"
                  strokeWidth="1.3"
                  strokeDasharray="6 8"
                />
              </g>

              {/* Inner Radiant Star Core */}
              <circle cx="350" cy="350" r="76" fill="rgba(255,212,38,0.12)" stroke="#5227CC" strokeWidth="1.5" />
            </svg>
          </div>
        )}

        {/* Interactive Cursor Prism Spotlight (Skip on gravity-star-web which has its own canvas pull) */}
        {interactive && variant !== 'gravity-star-web' && (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: pointer.active ? 1 : 0,
              background: `radial-gradient(280px circle at ${pointer.x}% ${pointer.y}%, rgba(147,210,255,0.28), rgba(124,90,240,0.14) 48%, transparent 74%)`,
            }}
          />
        )}
      </div>

      {/* Foreground Content Slot */}
      {children && (
        <div className={`relative z-10 ${contentClassName}`}>{children}</div>
      )}
    </div>
  );
}
