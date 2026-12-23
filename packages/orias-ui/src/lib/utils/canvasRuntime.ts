/**
 * Orias High-Performance Canvas Runtime
 *
 * Designed so complex procedural Orias animations run with ultra-low CPU/GPU footprint:
 * 1. Single shared master requestAnimationFrame scheduler across the entire app
 *    (even with 30+ visible badges & cards, only 1 rAF loop ticks).
 * 2. Automatic pause on hidden browser tabs (`visibilitychange`) and off-screen
 *    elements (`IntersectionObserver`).
 * 3. Adaptive frame pacing: caps 120/144/240Hz monitors at <= 60 FPS and smoothly
 *    steps down to 30 FPS when many canvases are visible simultaneously.
 * 4. Pre-baked offscreen glow orb & 4-point star sprites cached per color so every
 *    glowing particle is a single hardware-blitted `drawImage` (ZERO `ctx.shadowBlur`).
 * 5. Zero-allocation Float32Array circular ring buffers for comet & energy trails.
 * 6. Smart HiDPI cap (`<= 1.5` for soft atmospheric effects) cutting pixel fill 44–75%.
 */

export interface OriasCanvasFrame {
  now: number;
  dt: number;
  elapsed: number;
}

export interface OriasTrailBuffer {
  readonly xs: Float32Array;
  readonly ys: Float32Array;
  readonly capacity: number;
  head: number;
  count: number;
}

/** Create a zero-allocation circular ring buffer for smooth motion trails. */
export function createTrailBuffer(capacity: number): OriasTrailBuffer {
  const cap = Math.max(2, Math.floor(capacity));
  return {
    xs: new Float32Array(cap),
    ys: new Float32Array(cap),
    capacity: cap,
    head: 0,
    count: 0,
  };
}

/** Push a point into the ring buffer without allocating any JS object. */
export function pushTrailPoint(buf: OriasTrailBuffer, x: number, y: number): void {
  buf.xs[buf.head] = x;
  buf.ys[buf.head] = y;
  buf.head = (buf.head + 1) % buf.capacity;
  if (buf.count < buf.capacity) {
    buf.count += 1;
  }
}

/** Clear all points from the ring buffer without reallocating memory. */
export function resetTrailBuffer(buf: OriasTrailBuffer): void {
  buf.head = 0;
  buf.count = 0;
}

/**
 * Draw a tapering luminous ribbon from a Float32Array ring buffer with zero
 * `ctx.save/restore`, zero `shadowBlur`, and zero heap allocations.
 */
export function drawTrailBuffer(
  ctx: CanvasRenderingContext2D,
  buf: OriasTrailBuffer,
  color: string,
  maxWidth: number,
  baseAlpha: number,
): void {
  const n = buf.count;
  if (n < 2) return;
  const cap = buf.capacity;
  const startIdx = (buf.head - n + cap) % cap;

  ctx.strokeStyle = color;
  ctx.lineCap = 'round';

  let prevX = buf.xs[startIdx];
  let prevY = buf.ys[startIdx];

  for (let i = 1; i < n; i++) {
    const idx = (startIdx + i) % cap;
    const x = buf.xs[idx];
    const y = buf.ys[idx];
    const frac = i / n;
    ctx.globalAlpha = frac * frac * baseAlpha;
    ctx.lineWidth = Math.max(0.5, frac * maxWidth);
    ctx.beginPath();
    ctx.moveTo(prevX, prevY);
    ctx.lineTo(x, y);
    ctx.stroke();
    prevX = x;
    prevY = y;
  }
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------------------
// Pre-Baked Offscreen Glow Sprite Cache (Eliminates expensive ctx.shadowBlur)
// ---------------------------------------------------------------------------

const ORB_SPRITE_SIZE = 32;
const STAR_SPRITE_SIZE = 40;
const MAX_SPRITE_CACHE = 96;

const orbSpriteCache = new Map<string, HTMLCanvasElement>();
const starSpriteCache = new Map<string, HTMLCanvasElement>();
const glyphSpriteCache = new Map<string, HTMLCanvasElement>();

// Cached reactive prefers-reduced-motion singleton (avoids calling matchMedia on every event)
let reducedMotionBound = false;
let cachedReducedMotion = false;

export function isReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  if (!reducedMotionBound) {
    reducedMotionBound = true;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    cachedReducedMotion = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      cachedReducedMotion = e.matches;
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
    }
  }
  return cachedReducedMotion;
}

function evictIfNeeded(cache: Map<string, HTMLCanvasElement>) {
  if (cache.size >= MAX_SPRITE_CACHE) {
    const firstKey = cache.keys().next().value;
    if (firstKey !== undefined) cache.delete(firstKey);
  }
}

/** Returns a cached offscreen radial-glow orb sprite (1x baked, GPU-blitted via drawImage). */
export function getGlowOrbSprite(
  color: string,
  withWhiteCore = false,
): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const key = withWhiteCore ? `${color}|w` : color;
  const cached = orbSpriteCache.get(key);
  if (cached) return cached;

  const off = document.createElement('canvas');
  off.width = ORB_SPRITE_SIZE;
  off.height = ORB_SPRITE_SIZE;
  const g = off.getContext('2d');
  if (!g) return null;

  const half = ORB_SPRITE_SIZE / 2;
  const grad = g.createRadialGradient(half, half, 0.5, half, half, half);
  grad.addColorStop(0, withWhiteCore ? '#FFFFFF' : color);
  grad.addColorStop(0.28, color);
  grad.addColorStop(0.58, color);
  grad.addColorStop(1, 'rgba(255,255,255,0)');

  g.globalAlpha = 0.36;
  g.fillStyle = grad;
  g.beginPath();
  g.arc(half, half, half, 0, Math.PI * 2);
  g.fill();

  // Crisp bright center core
  g.globalAlpha = 1;
  g.fillStyle = color;
  g.beginPath();
  g.arc(half, half, half * 0.34, 0, Math.PI * 2);
  g.fill();

  if (withWhiteCore) {
    g.fillStyle = '#FFFFFF';
    g.globalAlpha = 0.88;
    g.beginPath();
    g.arc(half, half, half * 0.18, 0, Math.PI * 2);
    g.fill();
  }

  evictIfNeeded(orbSpriteCache);
  orbSpriteCache.set(key, off);
  return off;
}

/** Returns a cached offscreen 4-point Orias star sprite with soft built-in radial halo. */
export function getGlowStarSprite(color: string): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const cached = starSpriteCache.get(color);
  if (cached) return cached;

  const off = document.createElement('canvas');
  off.width = STAR_SPRITE_SIZE;
  off.height = STAR_SPRITE_SIZE;
  const g = off.getContext('2d');
  if (!g) return null;

  const half = STAR_SPRITE_SIZE / 2;

  // Soft built-in radial halo (replaces shadowBlur!)
  const halo = g.createRadialGradient(half, half, 1, half, half, half * 0.88);
  halo.addColorStop(0, color);
  halo.addColorStop(1, 'rgba(255,255,255,0)');
  g.globalAlpha = 0.32;
  g.fillStyle = halo;
  g.beginPath();
  g.arc(half, half, half * 0.88, 0, Math.PI * 2);
  g.fill();

  // Crisp 4-point Orias diamond star
  const r = half * 0.62;
  const ir = r * 0.26;
  g.globalAlpha = 1;
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(half, half - r);
  g.lineTo(half + ir, half - ir);
  g.lineTo(half + r, half);
  g.lineTo(half + ir, half + ir);
  g.lineTo(half, half + r);
  g.lineTo(half - ir, half + ir);
  g.lineTo(half - r, half);
  g.lineTo(half - ir, half - ir);
  g.closePath();
  g.fill();

  evictIfNeeded(starSpriteCache);
  starSpriteCache.set(color, off);
  return off;
}

/**
 * Returns a cached offscreen glowing glyph/rune sprite (baked ONCE with soft aura,
 * then GPU-blitted via drawImage — completely eliminates per-frame shadowBlur on text).
 */
export function getGlowGlyphSprite(
  glyph: string,
  color: string,
  fontPx = 28,
  fontFamily = 'system-ui, sans-serif',
): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const bucketPx = Math.max(16, Math.min(44, Math.round(fontPx / 4) * 4));
  const key = `${glyph}|${color}|${bucketPx}|${fontFamily}`;
  const cached = glyphSpriteCache.get(key);
  if (cached) return cached;

  const pad = 12;
  const size = bucketPx + pad * 2;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const g = off.getContext('2d');
  if (!g) return null;

  const half = size / 2;
  // Soft radial halo behind glyph
  const halo = g.createRadialGradient(half, half, 1, half, half, half * 0.85);
  halo.addColorStop(0, color);
  halo.addColorStop(1, 'rgba(255,255,255,0)');
  g.globalAlpha = 0.34;
  g.fillStyle = halo;
  g.beginPath();
  g.arc(half, half, half * 0.85, 0, Math.PI * 2);
  g.fill();

  // Crisp bold glyph core
  g.globalAlpha = 1;
  g.font = `800 ${bucketPx}px ${fontFamily}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText(glyph, half, half);

  evictIfNeeded(glyphSpriteCache);
  glyphSpriteCache.set(key, off);
  return off;
}

/** Ultra-fast rotated glowing glyph blit (zero shadowBlur!). */
export function blitGlowGlyph(
  ctx: CanvasRenderingContext2D,
  glyph: string,
  x: number,
  y: number,
  sizePx: number,
  rot: number,
  color: string,
  alpha: number,
  fontFamily = 'system-ui, sans-serif',
): void {
  if (alpha <= 0.01) return;
  const sprite = getGlowGlyphSprite(glyph, color, sizePx * 1.35, fontFamily);
  if (!sprite) return;
  const drawHalf = sizePx * 0.92;
  ctx.save();
  ctx.translate(x, y);
  if (rot !== 0) ctx.rotate(rot);
  ctx.globalAlpha = alpha > 1 ? 1 : alpha;
  ctx.drawImage(sprite, -drawHalf, -drawHalf, drawHalf * 2, drawHalf * 2);
  ctx.restore();
}

/** Ultra-fast glowing orb blit (zero shadowBlur, zero save/restore). */
export function blitGlowOrb(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  coreRadius: number,
  color: string,
  alpha: number,
  withWhiteCore = false,
): void {
  if (alpha <= 0.01) return;
  const sprite = getGlowOrbSprite(color, withWhiteCore);
  if (!sprite) return;
  const drawR = coreRadius * 2.95;
  ctx.globalAlpha = alpha > 1 ? 1 : alpha;
  ctx.drawImage(sprite, x - drawR, y - drawR, drawR * 2, drawR * 2);
}

/**
 * Ultra-fast rotated 4-point star draw:
 * Uses inline trig rotation (zero `ctx.save/restore`, zero `shadowBlur`) + optional soft halo blit.
 */
export function drawFastStar4(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  color: string,
  alpha: number,
): void {
  if (alpha <= 0.01) return;
  const clamped = alpha > 1 ? 1 : alpha;

  // When rotation is near 0 or small radius, direct sprite blit is fastest & includes soft halo
  if (r <= 4.5) {
    const sprite = getGlowStarSprite(color);
    if (sprite) {
      const drawR = r * 1.65;
      ctx.globalAlpha = clamped;
      ctx.drawImage(sprite, x - drawR, y - drawR, drawR * 2, drawR * 2);
      return;
    }
  }

  // Inline rotated 4-point star path (no save/restore!)
  const ir = r * 0.26;
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  // Diagonal unit vectors rotated by 45deg: (c - s)*0.7071, (s + c)*0.7071
  const d1x = (c - s) * 0.70710678 * ir;
  const d1y = (s + c) * 0.70710678 * ir;
  const d2x = (-c - s) * 0.70710678 * ir;
  const d2y = (c - s) * 0.70710678 * ir;

  ctx.globalAlpha = clamped;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - s * r, y + c * r);
  ctx.lineTo(x + d1x, y + d1y);
  ctx.lineTo(x + c * r, y + s * r);
  ctx.lineTo(x + d2x, y + d2y);
  ctx.lineTo(x + s * r, y - c * r);
  ctx.lineTo(x - d1x, y - d1y);
  ctx.lineTo(x - c * r, y - s * r);
  ctx.lineTo(x - d2x, y - d2y);
  ctx.closePath();
  ctx.fill();
}

// ---------------------------------------------------------------------------
// Single Global Master rAF Scheduler with Adaptive FPS & Visibility Gating
// ---------------------------------------------------------------------------

interface ScheduledTask {
  id: number;
  targetFps: number;
  lastRun: number;
  elapsed: number;
  callback: (frame: OriasCanvasFrame) => void;
}

const activeTasks = new Map<number, ScheduledTask>();
let nextTaskId = 1;
let masterRafId = 0;
let visibilityBound = false;
let tabHidden = false;
let smoothedFrameMs = 4;

/**
 * Computes effective target FPS cap for a task based on active canvas load:
 * - Always caps 120/144/240Hz monitors at `targetFps` (<= 60).
 * - When > 10 canvases are simultaneously visible, scales ambient target smoothly
 *   down to <= 30 FPS to protect page scrolling & battery.
 */
export function resolveAdaptiveFps(
  requestedFps: number,
  activeCount: number,
  avgFrameMs = 4,
): number {
  const capped = Math.max(15, Math.min(60, requestedFps));
  if (avgFrameMs > 12 || activeCount > 14) {
    return Math.min(capped, 24);
  }
  if (avgFrameMs > 8 || activeCount > 8) {
    return Math.min(capped, 30);
  }
  return capped;
}

function stopMasterLoop() {
  if (masterRafId && typeof window !== 'undefined') {
    window.cancelAnimationFrame(masterRafId);
    masterRafId = 0;
  }
}

function tickMasterLoop(now: number) {
  masterRafId = 0;
  if (tabHidden || activeTasks.size === 0) return;

  const t0 = typeof performance !== 'undefined' ? performance.now() : now;
  const count = activeTasks.size;

  for (const task of activeTasks.values()) {
    const effFps = resolveAdaptiveFps(task.targetFps, count, smoothedFrameMs);
    const minInterval = 1000 / effFps - 1.5; // slight tolerance for 60Hz vsync alignment
    const deltaMs = now - task.lastRun;
    if (deltaMs < minInterval) continue;

    const dt = Math.min(0.05, Math.max(0.001, deltaMs / 1000));
    task.lastRun = now;
    task.elapsed += dt;
    task.callback({ now, dt, elapsed: task.elapsed });
  }

  const workMs = (typeof performance !== 'undefined' ? performance.now() : now) - t0;
  smoothedFrameMs = smoothedFrameMs * 0.85 + workMs * 0.15;

  if (!tabHidden && activeTasks.size > 0 && typeof window !== 'undefined') {
    masterRafId = window.requestAnimationFrame(tickMasterLoop);
  }
}

function ensureMasterLoop() {
  if (typeof window === 'undefined') return;
  if (!visibilityBound && typeof document !== 'undefined') {
    visibilityBound = true;
    tabHidden = document.hidden;
    document.addEventListener('visibilitychange', () => {
      tabHidden = document.hidden;
      if (tabHidden) {
        stopMasterLoop();
      } else if (activeTasks.size > 0) {
        const resumeTs = performance.now();
        for (const task of activeTasks.values()) {
          task.lastRun = resumeTs;
        }
        ensureMasterLoop();
      }
    });
  }
  if (!tabHidden && !masterRafId && activeTasks.size > 0) {
    masterRafId = window.requestAnimationFrame(tickMasterLoop);
  }
}

/**
 * Subscribe an HTMLCanvasElement to the single global Orias master rAF scheduler.
 * Automatically pauses when offscreen (IntersectionObserver), when browser tab is
 * hidden, or when the user prefers reduced motion.
 */
export function observeOriasCanvas(
  canvas: HTMLCanvasElement,
  callback: (frame: OriasCanvasFrame) => void,
  options?: {
    targetFps?: number;
    rootMargin?: string;
    initialElapsed?: number;
  },
): () => void {
  if (typeof window === 'undefined') return () => {};
  if (isReducedMotion()) {
    return () => {};
  }

  const id = nextTaskId++;
  const task: ScheduledTask = {
    id,
    targetFps: options?.targetFps ?? 45,
    lastRun: performance.now(),
    elapsed: options?.initialElapsed ?? 0,
    callback,
  };

  const activate = () => {
    if (!activeTasks.has(id)) {
      task.lastRun = performance.now();
      activeTasks.set(id, task);
      ensureMasterLoop();
    }
  };

  const deactivate = () => {
    activeTasks.delete(id);
    if (activeTasks.size === 0) {
      stopMasterLoop();
    }
  };

  let io: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) activate();
        else deactivate();
      },
      { rootMargin: options?.rootMargin ?? '48px' },
    );
    io.observe(canvas);
  } else {
    activate();
  }

  return () => {
    io?.disconnect();
    deactivate();
  };
}

/** Smart HiDPI cap for atmospheric ambient canvases (cuts Retina/4K pixel fill 44–75%). */
export function getAmbientDpr(maxDpr = 1.5): number {
  if (typeof window === 'undefined') return 1;
  return Math.min(window.devicePixelRatio || 1, maxDpr);
}
