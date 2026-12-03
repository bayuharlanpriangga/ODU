import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import {
  resolveClickEffectScale,
  type OriasClickEffectIntensity,
  type OriasClickEffectSelection,
  type OriasClickEffectStyle,
} from '../../../tokens/clickEffectUtils';
import {
  playOriasClickSound,
  type OriasClickSoundStyle,
} from '../../../tokens/soundUtils';

export interface OriasClickEffectProps {
  /** Which of the 6 magical click effect styles to render (or `'none'` to disable) */
  variant?: OriasClickEffectSelection;
  /** Particle density & size strength: `'subtle'`, `'medium'` (default), or `'vivid'` */
  intensity?: OriasClickEffectIntensity;
  /** Optional synthesized Web Audio click sound (`'none'`, `'crystal-chime'`, `'bubble-pop'`, `'magic-spark'`, `'soft-tick'`) */
  sound?: OriasClickSoundStyle;
  /** Synthesized click sound volume in [0, 1] (default 0.45) */
  soundVolume?: number;
  /** `'window'` for global page-wide click FX (default), or `'container'` for a scoped playground box */
  scope?: 'window' | 'container';
  /** Enable or pause click particle spawning (default true) */
  enabled?: boolean;
  /** Optional callback fired whenever a click effect spawns */
  onBurst?: (coords: { x: number; y: number; variant: OriasClickEffectStyle }) => void;
  /** Children rendered inside the container when `scope="container"` */
  children?: ReactNode;
  className?: string;
  testId?: string;
}

const ORIAS_PARTICLE_COLORS = ['#5227CC', '#49A6F2', '#93D2FF', '#FFD426', '#7C5AF0'] as const;
const RUNE_GLYPHS = ['✦', '☾', '✧', '◈', '☉', '❖'] as const;

type ParticleKind =
  | 'star'
  | 'dot'
  | 'ring'
  | 'rune'
  | 'seal'
  | 'shard'
  | 'comet'
  | 'bloom'
  | 'firefly';

interface ActiveParticle {
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  size: number;
  maxSize: number;
  rot: number;
  vrot: number;
  curve: number;
  swayPhase: number;
  color: string;
  glyph?: string;
  age: number;
  delay: number;
  life: number;
  trail?: Array<{ x: number; y: number }>;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  rot: number,
  fill: string,
  stroke?: string
) {
  const innerR = outerR * 0.36;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(0.8, outerR * 0.14);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1, outerR * 0.16), 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();
}

function spawnParticlesForStyle(
  x: number,
  y: number,
  style: OriasClickEffectStyle,
  intensity: OriasClickEffectIntensity
): ActiveParticle[] {
  const { countMultiplier, sizeMultiplier } = resolveClickEffectScale(intensity);
  const scaleCount = (base: number) => Math.max(3, Math.round(base * countMultiplier));
  const out: ActiveParticle[] = [];

  if (style === 'starlight-burst') {
    // Expanding golden prism shockwave ring
    out.push({
      kind: 'ring',
      x,
      y,
      vx: 0,
      vy: 0,
      gravity: 0,
      drag: 1,
      size: 6 * sizeMultiplier,
      maxSize: 58 * sizeMultiplier,
      rot: 0,
      vrot: 0,
      curve: 0,
      swayPhase: 0,
      color: '#FFD426',
      age: 0,
      delay: 0,
      life: 0.48,
    });

    const starCount = scaleCount(12);
    for (let i = 0; i < starCount; i += 1) {
      const angle = (i / starCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const speed = (95 + Math.random() * 145) * sizeMultiplier;
      out.push({
        kind: 'star',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 30,
        drag: 0.93,
        size: (6.5 + Math.random() * 5.5) * sizeMultiplier,
        maxSize: 0,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 9,
        curve: 0,
        swayPhase: 0,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        age: 0,
        delay: Math.random() * 0.04,
        life: 0.56 + Math.random() * 0.24,
      });
    }

    const dotCount = scaleCount(8);
    for (let i = 0; i < dotCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (65 + Math.random() * 130) * sizeMultiplier;
      out.push({
        kind: 'dot',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 18,
        drag: 0.92,
        size: (2.2 + Math.random() * 2.4) * sizeMultiplier,
        maxSize: 0,
        rot: 0,
        vrot: 0,
        curve: 0,
        swayPhase: 0,
        color: i % 2 === 0 ? '#FFD426' : '#93D2FF',
        age: 0,
        delay: 0.02,
        life: 0.46 + Math.random() * 0.24,
      });
    }
    return out;
  }

  if (style === 'prism-ripple') {
    const ringColors = ['#5227CC', '#49A6F2', '#93D2FF', '#FFD426'];
    ringColors.forEach((col, idx) => {
      out.push({
        kind: 'ring',
        x,
        y,
        vx: 0,
        vy: 0,
        gravity: 0,
        drag: 1,
        size: (6 + idx * 3) * sizeMultiplier,
        maxSize: (72 - idx * 7) * sizeMultiplier,
        rot: idx * 0.7,
        vrot: idx % 2 === 0 ? 1.8 : -1.8,
        curve: 0,
        swayPhase: 0,
        color: col,
        age: 0,
        delay: idx * 0.065,
        life: 0.62,
      });
    });

    const drops = scaleCount(10);
    for (let i = 0; i < drops; i += 1) {
      const angle = (i / drops) * Math.PI * 2 + Math.random() * 0.3;
      const speed = (78 + Math.random() * 68) * sizeMultiplier;
      out.push({
        kind: 'dot',
        x: x + Math.cos(angle) * 10,
        y: y + Math.sin(angle) * 10,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 24,
        drag: 0.94,
        size: (3 + Math.random() * 2.6) * sizeMultiplier,
        maxSize: 0,
        rot: 0,
        vrot: 0,
        curve: 0,
        swayPhase: 0,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        age: 0,
        delay: 0.04,
        life: 0.56 + Math.random() * 0.2,
      });
    }
    return out;
  }

  if (style === 'arcane-rune') {
    // Rotating Mini Arcane Magic Circle Seal
    out.push({
      kind: 'seal',
      x,
      y,
      vx: 0,
      vy: 0,
      gravity: 0,
      drag: 1,
      size: 10 * sizeMultiplier,
      maxSize: 48 * sizeMultiplier,
      rot: Math.random() * Math.PI,
      vrot: 2.6,
      curve: 0,
      swayPhase: 0,
      color: '#5227CC',
      age: 0,
      delay: 0,
      life: 0.72,
    });

    const runeCount = scaleCount(7);
    for (let i = 0; i < runeCount; i += 1) {
      const spreadX = (Math.random() - 0.5) * 84 * sizeMultiplier;
      out.push({
        kind: 'rune',
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 14,
        vx: spreadX * 0.45,
        vy: -(52 + Math.random() * 75) * sizeMultiplier,
        gravity: -16,
        drag: 0.96,
        size: (13 + Math.random() * 6) * sizeMultiplier,
        maxSize: 0,
        rot: (Math.random() - 0.5) * 0.5,
        vrot: (Math.random() - 0.5) * 2.2,
        curve: 0,
        swayPhase: Math.random() * Math.PI * 2,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        glyph: RUNE_GLYPHS[i % RUNE_GLYPHS.length],
        age: 0,
        delay: i * 0.025,
        life: 0.78 + Math.random() * 0.28,
      });
    }
    return out;
  }

  if (style === 'crystal-shards') {
    const shardCount = scaleCount(12);
    for (let i = 0; i < shardCount; i += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
      const speed = (130 + Math.random() * 155) * sizeMultiplier;
      out.push({
        kind: 'shard',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 35,
        gravity: 480,
        drag: 0.985,
        size: (7 + Math.random() * 6.5) * sizeMultiplier,
        maxSize: 0,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        curve: 0,
        swayPhase: 0,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        age: 0,
        delay: 0,
        life: 0.68 + Math.random() * 0.24,
      });
    }
    out.push({
      kind: 'ring',
      x,
      y,
      vx: 0,
      vy: 0,
      gravity: 0,
      drag: 1,
      size: 6 * sizeMultiplier,
      maxSize: 44 * sizeMultiplier,
      rot: 0,
      vrot: 0,
      curve: 0,
      swayPhase: 0,
      color: '#49A6F2',
      age: 0,
      delay: 0,
      life: 0.36,
    });
    return out;
  }

  if (style === 'comet-sparks') {
    const cometCount = scaleCount(9);
    for (let i = 0; i < cometCount; i += 1) {
      const angle = (i / cometCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const speed = (155 + Math.random() * 120) * sizeMultiplier;
      out.push({
        kind: 'comet',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0,
        drag: 0.955,
        size: (3.8 + Math.random() * 2.2) * sizeMultiplier,
        maxSize: 0,
        rot: 0,
        vrot: 0,
        curve: (i % 2 === 0 ? 1 : -1) * (2.6 + Math.random() * 2.2),
        swayPhase: 0,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        age: 0,
        delay: i * 0.012,
        life: 0.54 + Math.random() * 0.22,
        trail: [{ x, y }],
      });
    }
    return out;
  }

  // aurora-bloom
  out.push({
    kind: 'bloom',
    x,
    y,
    vx: 0,
    vy: 0,
    gravity: 0,
    drag: 1,
    size: 14 * sizeMultiplier,
    maxSize: 78 * sizeMultiplier,
    rot: 0,
    vrot: 0,
    curve: 0,
    swayPhase: 0,
    color: '#7C5AF0',
    age: 0,
    delay: 0,
    life: 0.72,
  });

  const fireflies = scaleCount(13);
  for (let i = 0; i < fireflies; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (36 + Math.random() * 76) * sizeMultiplier;
    out.push({
      kind: 'firefly',
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 18,
      gravity: -18,
      drag: 0.95,
      size: (3.2 + Math.random() * 3.4) * sizeMultiplier,
      maxSize: 0,
      rot: 0,
      vrot: 0,
      curve: 0,
      swayPhase: Math.random() * Math.PI * 2,
      color: i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#93D2FF' : '#7C5AF0',
      age: 0,
      delay: Math.random() * 0.08,
      life: 0.82 + Math.random() * 0.34,
    });
  }
  return out;
}

/**
 * OriasClickEffect — 60fps Zero-Idle-Cost Magical Click Particle Engine
 * Renders 6 distinct playful Orias click animations (`starlight-burst`, `prism-ripple`,
 * `arcane-rune`, `crystal-shards`, `comet-sparks`, `aurora-bloom`) either globally across
 * the window or scoped inside a dedicated interactive playground container.
 */
export function OriasClickEffect({
  variant = 'starlight-burst',
  intensity = 'medium',
  sound = 'none',
  soundVolume = 0.45,
  scope = 'window',
  enabled = true,
  onBurst,
  children,
  className = '',
  testId = `orias-click-effect-${variant}`,
}: OriasClickEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<ActiveParticle[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number>(0);

  const variantRef = useRef(variant);
  variantRef.current = variant;
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const soundVolumeRef = useRef(soundVolume);
  soundVolumeRef.current = soundVolume;
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  const onBurstRef = useRef(onBurst);
  onBurstRef.current = onBurst;

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width =
      scope === 'window'
        ? window.innerWidth
        : containerRef.current?.clientWidth || 480;
    const height =
      scope === 'window'
        ? window.innerHeight
        : containerRef.current?.clientHeight || 280;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, [scope]);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) {
        rafRef.current = null;
        return;
      }

      const dt = Math.min(0.045, Math.max(0.008, (now - lastTsRef.current) / 1000));
      lastTsRef.current = now;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cssW = canvas.width / dpr;
      const cssH = canvas.height / dpr;
      ctx.clearRect(0, 0, cssW, cssH);

      const list = particlesRef.current;
      const survivors: ActiveParticle[] = [];

      for (let i = 0; i < list.length; i += 1) {
        const p = list[i];
        p.age += dt;
        if (p.age < p.delay) {
          survivors.push(p);
          continue;
        }
        const elapsed = p.age - p.delay;
        const t = elapsed / p.life;
        if (t >= 1) continue;

        const alpha = t < 0.16 ? t / 0.16 : Math.pow(1 - (t - 0.16) / 0.84, 1.35);

        // Physics update
        if (p.curve !== 0) {
          const rotDelta = p.curve * dt;
          const cos = Math.cos(rotDelta);
          const sin = Math.sin(rotDelta);
          const nvx = p.vx * cos - p.vy * sin;
          const nvy = p.vx * sin + p.vy * cos;
          p.vx = nvx;
          p.vy = nvy;
        }

        const dragFactor = Math.pow(p.drag, dt * 60);
        p.vx *= dragFactor;
        p.vy = p.vy * dragFactor + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        if (p.kind === 'rune' || p.kind === 'firefly') {
          p.x += Math.sin(elapsed * 6.5 + p.swayPhase) * 28 * dt;
        }

        if (p.trail) {
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 10) p.trail.shift();
        }

        // Render by particle kind
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

        if (p.kind === 'ring') {
          const ease = 1 - Math.pow(1 - t, 3);
          const r = p.size + (p.maxSize - p.size) * ease;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1, 3.2 * (1 - t));
          ctx.stroke();

          // Shimmer highlight arc riding along the ripple
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, p.rot, p.rot + Math.PI * 0.45);
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = Math.max(1, 2 * (1 - t));
          ctx.lineCap = 'round';
          ctx.stroke();
        } else if (p.kind === 'star') {
          const scale = 1 - t * 0.42;
          drawFourPointStar(
            ctx,
            p.x,
            p.y,
            Math.max(2, p.size * scale),
            p.rot,
            p.color,
            '#1A1429'
          );
        } else if (p.kind === 'dot') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1, p.size * (1 - t * 0.45)), 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.fill();
        } else if (p.kind === 'seal') {
          const ease = 1 - Math.pow(1 - t, 3);
          const r = p.size + (p.maxSize - p.size) * ease;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.strokeStyle = '#5227CC';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          // Inner golden 4-point diamond seal
          ctx.strokeStyle = '#FFD426';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let k = 0; k < 4; k += 1) {
            const a = (k * Math.PI) / 2;
            const px = Math.cos(a) * r * 0.72;
            const py = Math.sin(a) * r * 0.72;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        } else if (p.kind === 'rune' && p.glyph) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.font = `800 ${Math.round(p.size)}px system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.fillStyle = p.color;
          ctx.fillText(p.glyph, 0, 0);
        } else if (p.kind === 'shard') {
          const s = p.size * (1 - t * 0.35);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.62, 0);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.62, 0);
          ctx.closePath();
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.strokeStyle = '#1A1429';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Bright crystal specular facet
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.85);
          ctx.lineTo(s * 0.42, 0);
          ctx.lineTo(0, -s * 0.08);
          ctx.closePath();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
          ctx.fill();
        } else if (p.kind === 'comet' && p.trail && p.trail.length > 1) {
          for (let ti = 1; ti < p.trail.length; ti += 1) {
            const frac = ti / p.trail.length;
            ctx.beginPath();
            ctx.moveTo(p.trail[ti - 1].x, p.trail[ti - 1].y);
            ctx.lineTo(p.trail[ti].x, p.trail[ti].y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = Math.max(0, alpha * frac * 0.9);
            ctx.lineWidth = Math.max(1, p.size * frac * 1.15);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.globalAlpha = alpha;
          drawFourPointStar(ctx, p.x, p.y, p.size * 1.45, p.rot, '#FFD426');
        } else if (p.kind === 'bloom') {
          const ease = 1 - Math.pow(1 - t, 2.5);
          const r = p.size + (p.maxSize - p.size) * ease;
          const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, r);
          grad.addColorStop(0, 'rgba(255, 212, 38, 0.48)');
          grad.addColorStop(0.45, 'rgba(147, 210, 255, 0.36)');
          grad.addColorStop(0.78, 'rgba(124, 90, 240, 0.22)');
          grad.addColorStop(1, 'rgba(124, 90, 240, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'firefly') {
          const pulse = 0.75 + 0.35 * Math.sin(elapsed * 14 + p.swayPhase);
          const r = p.size * pulse;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        }

        ctx.restore();
        survivors.push(p);
      }

      particlesRef.current = survivors;

      if (survivors.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cssW, cssH);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const triggerBurst = useCallback(
    (x: number, y: number) => {
      if (!enabledRef.current) return;
      if (soundRef.current !== 'none') {
        playOriasClickSound(soundRef.current, soundVolumeRef.current);
      }
      if (variantRef.current === 'none') return;
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      syncCanvasSize();
      const activeStyle = variantRef.current;
      const batch = spawnParticlesForStyle(x, y, activeStyle, intensityRef.current);
      if (particlesRef.current.length > 220) {
        particlesRef.current.splice(0, particlesRef.current.length - 160);
      }
      particlesRef.current.push(...batch);
      onBurstRef.current?.({ x, y, variant: activeStyle });
      startLoop();
    },
    [syncCanvasSize, startLoop]
  );

  // Window-scoped global click listener
  useEffect(() => {
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);

    if (scope !== 'window') {
      return () => {
        window.removeEventListener('resize', syncCanvasSize);
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      };
    }

    const handleWindowPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      triggerBurst(e.clientX, e.clientY);
    };

    window.addEventListener('pointerdown', handleWindowPointerDown, { passive: true });
    return () => {
      window.removeEventListener('resize', syncCanvasSize);
      window.removeEventListener('pointerdown', handleWindowPointerDown);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [scope, syncCanvasSize, triggerBurst]);

  if (scope === 'window') {
    if (!enabled || (variant === 'none' && sound === 'none')) return null;
    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-testid={testId}
        data-click-effect={variant}
        className={`pointer-events-none fixed inset-0 z-[9999] w-full h-full ${className}`}
      />
    );
  }

  // Container-scoped interactive playground wrapper
  const handleContainerPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    triggerBurst(e.clientX - rect.left, e.clientY - rect.top);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handleContainerPointerDown}
      data-testid={testId}
      data-click-effect={variant}
      className={`relative overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 w-full h-full"
      />
      {children}
    </div>
  );
}
