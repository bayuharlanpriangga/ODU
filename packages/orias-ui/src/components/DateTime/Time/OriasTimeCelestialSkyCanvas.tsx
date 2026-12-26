import { useEffect, useRef } from 'react';

interface OriasTimeCelestialSkyCanvasProps {
  hours: number;
  minutes: number;
}

interface CloudPuff {
  x: number;
  y: number;
  scale: number;
  speed: number;
  layer: 0 | 1;
  alpha: number;
}

interface StarDot {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  isFourPoint: boolean;
  tint: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(c1: RGB, c2: RGB, t: number): RGB {
  return {
    r: Math.round(lerp(c1.r, c2.r, t)),
    g: Math.round(lerp(c1.g, c2.g, t)),
    b: Math.round(lerp(c1.b, c2.b, t)),
  };
}

function rgbStr(c: RGB, a = 1): string {
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`;
}

interface SkyStopPalette {
  hour: number;
  top: RGB;
  mid: RGB;
  horizon: RGB;
  cloudTop: RGB;
  cloudShade: RGB;
  ridgeBack: RGB;
  ridgeFront: RGB;
  starVis: number;
  auroraVis: number;
}

// Continuous 24-hour Orias Celestial Sky Keyframes (harmonious violet, silver, ice, rose, gold — zero muddy black!)
const SKY_KEYFRAMES: readonly SkyStopPalette[] = [
  {
    hour: 0, // Midnight Luminous Amethyst Nebula
    top: { r: 44, g: 24, b: 122 },
    mid: { r: 78, g: 48, b: 186 },
    horizon: { r: 126, g: 102, b: 224 },
    cloudTop: { r: 214, g: 204, b: 255 },
    cloudShade: { r: 112, g: 88, b: 204 },
    ridgeBack: { r: 84, g: 58, b: 178 },
    ridgeFront: { r: 58, g: 36, b: 142 },
    starVis: 1,
    auroraVis: 1,
  },
  {
    hour: 5, // Pre-Dawn Violet-Rose Mist
    top: { r: 82, g: 58, b: 178 },
    mid: { r: 162, g: 122, b: 226 },
    horizon: { r: 255, g: 206, b: 184 },
    cloudTop: { r: 255, g: 236, b: 224 },
    cloudShade: { r: 176, g: 142, b: 216 },
    ridgeBack: { r: 148, g: 122, b: 204 },
    ridgeFront: { r: 104, g: 80, b: 176 },
    starVis: 0.45,
    auroraVis: 0.25,
  },
  {
    hour: 7, // Radiant Golden Dawn (Fajar)
    top: { r: 116, g: 168, b: 248 },
    mid: { r: 216, g: 212, b: 255 },
    horizon: { r: 255, g: 232, b: 176 },
    cloudTop: { r: 255, g: 252, b: 244 },
    cloudShade: { r: 234, g: 214, b: 238 },
    ridgeBack: { r: 186, g: 182, b: 236 },
    ridgeFront: { r: 144, g: 144, b: 214 },
    starVis: 0.05,
    auroraVis: 0,
  },
  {
    hour: 12, // Crisp Crystal Noon (Siang)
    top: { r: 92, g: 174, b: 248 },
    mid: { r: 178, g: 224, b: 255 },
    horizon: { r: 242, g: 248, b: 255 },
    cloudTop: { r: 255, g: 255, b: 255 },
    cloudShade: { r: 204, g: 226, b: 252 },
    ridgeBack: { r: 176, g: 208, b: 246 },
    ridgeFront: { r: 138, g: 174, b: 234 },
    starVis: 0,
    auroraVis: 0,
  },
  {
    hour: 17.5, // Astral Sunset (Senja)
    top: { r: 110, g: 76, b: 212 },
    mid: { r: 198, g: 142, b: 234 },
    horizon: { r: 255, g: 210, b: 152 },
    cloudTop: { r: 255, g: 242, b: 214 },
    cloudShade: { r: 192, g: 134, b: 212 },
    ridgeBack: { r: 154, g: 112, b: 206 },
    ridgeFront: { r: 110, g: 74, b: 178 },
    starVis: 0.25,
    auroraVis: 0.15,
  },
  {
    hour: 20, // Twilight Stars Emerging (Malam)
    top: { r: 54, g: 30, b: 142 },
    mid: { r: 92, g: 58, b: 204 },
    horizon: { r: 144, g: 118, b: 232 },
    cloudTop: { r: 220, g: 212, b: 255 },
    cloudShade: { r: 122, g: 96, b: 210 },
    ridgeBack: { r: 92, g: 66, b: 186 },
    ridgeFront: { r: 64, g: 40, b: 152 },
    starVis: 0.92,
    auroraVis: 0.85,
  },
  {
    hour: 24,
    top: { r: 44, g: 24, b: 122 },
    mid: { r: 78, g: 48, b: 186 },
    horizon: { r: 126, g: 102, b: 224 },
    cloudTop: { r: 214, g: 204, b: 255 },
    cloudShade: { r: 112, g: 88, b: 204 },
    ridgeBack: { r: 84, g: 58, b: 178 },
    ridgeFront: { r: 58, g: 36, b: 142 },
    starVis: 1,
    auroraVis: 1,
  },
];

function sampleSkyPalette(hourFloat: number): SkyStopPalette {
  const h = ((hourFloat % 24) + 24) % 24;
  for (let i = 0; i < SKY_KEYFRAMES.length - 1; i++) {
    const k0 = SKY_KEYFRAMES[i];
    const k1 = SKY_KEYFRAMES[i + 1];
    if (h >= k0.hour && h <= k1.hour) {
      const span = Math.max(0.001, k1.hour - k0.hour);
      const t = (h - k0.hour) / span;
      return {
        hour: h,
        top: lerpRgb(k0.top, k1.top, t),
        mid: lerpRgb(k0.mid, k1.mid, t),
        horizon: lerpRgb(k0.horizon, k1.horizon, t),
        cloudTop: lerpRgb(k0.cloudTop, k1.cloudTop, t),
        cloudShade: lerpRgb(k0.cloudShade, k1.cloudShade, t),
        ridgeBack: lerpRgb(k0.ridgeBack, k1.ridgeBack, t),
        ridgeFront: lerpRgb(k0.ridgeFront, k1.ridgeFront, t),
        starVis: lerp(k0.starVis, k1.starVis, t),
        auroraVis: lerp(k0.auroraVis, k1.auroraVis, t),
      };
    }
  }
  return SKY_KEYFRAMES[0];
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  const inner = r * 0.24;
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : inner;
    const a = (i * Math.PI) / 4;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawVolumetricCloud(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  topCol: RGB,
  shadeCol: RGB,
  alpha: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const puffs = [
    { x: -24, y: 5, r: 12 },
    { x: -11, y: -2, r: 16 },
    { x: 6, y: -4, r: 18 },
    { x: 22, y: 3, r: 13 },
    { x: 0, y: 6, r: 14 },
  ];

  // Soft shaded underbelly
  ctx.globalAlpha = alpha * 0.55;
  ctx.fillStyle = rgbStr(shadeCol, 1);
  ctx.beginPath();
  for (const p of puffs) {
    ctx.moveTo(p.x + p.r, p.y + 3);
    ctx.arc(p.x, p.y + 3, p.r * 0.96, 0, Math.PI * 2);
  }
  ctx.fill();

  // Sunlit / moonlit volumetric upper cloud puffs
  const grad = ctx.createLinearGradient(0, -22, 0, 18);
  grad.addColorStop(0, rgbStr(topCol, 0.96));
  grad.addColorStop(0.68, rgbStr(topCol, 0.72));
  grad.addColorStop(1, rgbStr(shadeCol, 0.4));
  ctx.globalAlpha = alpha;
  ctx.fillStyle = grad;
  ctx.beginPath();
  for (const p of puffs) {
    ctx.moveTo(p.x + p.r, p.y);
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.restore();
}

/**
 * OriasTimeCelestialSkyCanvas — 60fps High-DPI Living Panoramic Celestial Sky Diorama.
 * Renders continuous 24h atmospheric gradients, shimmering iridescent night aurora ribbons,
 * 42 twinkling multi-depth stars, occasional shooting stars, volumetric drifting clouds,
 * realistic glowing Sun with corona/rays or sculpted Moon with atmospheric halo, and
 * layered misty crystal mountain horizons.
 */
export function OriasTimeCelestialSkyCanvas({
  hours,
  minutes,
}: OriasTimeCelestialSkyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetHourRef = useRef(hours + minutes / 60);

  targetHourRef.current = hours + minutes / 60;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Seed stars & multi-layer drifting clouds deterministically for lush, compact backdrop sky
    const stars: StarDot[] = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 73.17 + 19) % 100) / 100,
      y: ((i * 41.31 + 7) % 68) / 100,
      r: i % 6 === 0 ? 3.4 + (i % 3) * 0.75 : 0.75 + (i % 4) * 0.36,
      phase: i * 1.37,
      speed: 0.0022 + (i % 5) * 0.0007,
      isFourPoint: i % 6 === 0,
      tint: i % 3 === 0 ? '#FFF4B8' : i % 3 === 1 ? '#BCE4FF' : '#FFFFFF',
    }));

    const clouds: CloudPuff[] = [
      { x: 0.12, y: 0.62, scale: 0.38, speed: 0.008, layer: 0, alpha: 0.52 },
      { x: 0.48, y: 0.54, scale: 0.44, speed: 0.0065, layer: 0, alpha: 0.46 },
      { x: 0.84, y: 0.6, scale: 0.36, speed: 0.009, layer: 0, alpha: 0.48 },
      { x: 0.24, y: 0.76, scale: 0.5, speed: 0.013, layer: 1, alpha: 0.68 },
      { x: 0.72, y: 0.74, scale: 0.52, speed: 0.0115, layer: 1, alpha: 0.64 },
    ];

    let shootingStar: ShootingStar | null = null;
    let nextMeteorAt = performance.now() + 1800;
    let smoothHour = targetHourRef.current;
    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number, dtSec: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(200, canvas.clientWidth || 264);
      const h = Math.max(46, canvas.clientHeight || 54);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      // Smoothly ease visual sky hour along shortest 24h circular path
      let diff = targetHourRef.current - smoothHour;
      if (diff > 12) diff -= 24;
      if (diff < -12) diff += 24;
      smoothHour = ((smoothHour + diff * Math.min(1, dtSec * 8)) % 24 + 24) % 24;

      const pal = sampleSkyPalette(smoothHour);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // 1) Multi-Stop Rich Atmospheric Sky Dome Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, rgbStr(pal.top));
      skyGrad.addColorStop(0.56, rgbStr(pal.mid));
      skyGrad.addColorStop(1, rgbStr(pal.horizon));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // 2) Flowing Iridescent Orias Aurora Curtain (Softly Feathered Top & Bottom — Zero Horizontal Seam!)
      if (pal.auroraVis > 0.04) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let ribbon = 0; ribbon < 2; ribbon++) {
          const waveY = h * (0.28 + ribbon * 0.16);
          const aurGrad = ctx.createLinearGradient(0, waveY - 10, 0, waveY + 18);
          aurGrad.addColorStop(0, 'rgba(124, 90, 240, 0)');
          aurGrad.addColorStop(
            0.35,
            ribbon === 0 ? 'rgba(73, 166, 242, 0.32)' : 'rgba(167, 139, 250, 0.28)'
          );
          aurGrad.addColorStop(
            0.65,
            ribbon === 0 ? 'rgba(147, 210, 255, 0.22)' : 'rgba(255, 212, 38, 0.16)'
          );
          aurGrad.addColorStop(1, 'rgba(124, 90, 240, 0)');

          ctx.fillStyle = aurGrad;
          ctx.globalAlpha = pal.auroraVis * 0.76;
          ctx.beginPath();
          ctx.moveTo(0, waveY + 18);
          for (let x = 0; x <= w; x += 12) {
            const nx = x / w;
            const y =
              waveY +
              Math.sin(nx * 5.2 + now * 0.00075 + ribbon * 2.1) * 5 +
              Math.cos(nx * 9.4 - now * 0.0005 + ribbon) * 2.2;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, waveY + 18);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 3) Lush Twinkling Multi-Depth Starfield & Orias 4-Point Stars
      if (pal.starVis > 0.02) {
        for (const s of stars) {
          const twinkle = 0.45 + 0.55 * Math.sin(now * s.speed + s.phase);
          const alpha = pal.starVis * twinkle;
          const sx = s.x * w;
          const sy = s.y * h;
          if (s.isFourPoint) {
            drawFourPointStar(ctx, sx, sy, s.r, s.tint, alpha * 0.95);
          } else {
            ctx.save();
            ctx.globalAlpha = alpha * 0.85;
            ctx.fillStyle = s.tint;
            ctx.beginPath();
            ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // 4) Occasional Shooting Star Across Night Sky
      if (!prefersReduced && pal.starVis > 0.55) {
        if (!shootingStar && now >= nextMeteorAt) {
          shootingStar = {
            x: w * (0.28 + Math.random() * 0.55),
            y: h * (0.06 + Math.random() * 0.22),
            vx: -(160 + Math.random() * 90),
            vy: 42 + Math.random() * 34,
            len: 32 + Math.random() * 24,
            life: 0,
            maxLife: 560,
          };
          nextMeteorAt = now + 2600 + Math.random() * 3200;
        }
        if (shootingStar) {
          shootingStar.life += dtSec * 1000;
          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar = null;
          } else {
            shootingStar.x += shootingStar.vx * dtSec;
            shootingStar.y += shootingStar.vy * dtSec;
            const p = shootingStar.life / shootingStar.maxLife;
            const alpha = Math.sin(p * Math.PI) * pal.starVis;
            const speed = Math.hypot(shootingStar.vx, shootingStar.vy);
            const tx = shootingStar.x - (shootingStar.vx / speed) * shootingStar.len;
            const ty = shootingStar.y - (shootingStar.vy / speed) * shootingStar.len;

            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const mg = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tx, ty);
            mg.addColorStop(0, '#FFFFFF');
            mg.addColorStop(0.35, '#FFF2A6');
            mg.addColorStop(1, 'rgba(147, 210, 255, 0)');
            ctx.strokeStyle = mg;
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(shootingStar.x, shootingStar.y);
            ctx.lineTo(tx, ty);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // 5) Realistic Travelling Sun (06:00-18:00) or Sculpted Luminous Moon (18:00-06:00)
      const isDay = smoothHour >= 6 && smoothHour < 18;
      const arcT = isDay
        ? (smoothHour - 6) / 12
        : ((smoothHour - 18 + 24) % 24) / 12;

      const celestialX = w * (0.14 + arcT * 0.72);
      const celestialY = h * (0.8 - Math.sin(arcT * Math.PI) * 0.48);

      // Subtle atmospheric horizon glow directly below celestial orb
      const glowRadius = isDay ? 46 : 38;
      const horizonGlow = ctx.createRadialGradient(
        celestialX,
        celestialY,
        4,
        celestialX,
        celestialY,
        glowRadius
      );
      if (isDay) {
        horizonGlow.addColorStop(0, 'rgba(255, 248, 200, 0.72)');
        horizonGlow.addColorStop(0.45, 'rgba(255, 214, 96, 0.28)');
        horizonGlow.addColorStop(1, 'rgba(255, 214, 96, 0)');
      } else {
        horizonGlow.addColorStop(0, 'rgba(224, 238, 255, 0.52)');
        horizonGlow.addColorStop(0.45, 'rgba(147, 210, 255, 0.22)');
        horizonGlow.addColorStop(1, 'rgba(124, 90, 240, 0)');
      }
      ctx.fillStyle = horizonGlow;
      ctx.beginPath();
      ctx.arc(celestialX, celestialY, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Back Layer Volumetric Drifting Clouds (Behind Orb / Horizon)
      for (const c of clouds) {
        if (!prefersReduced) {
          c.x += c.speed * dtSec;
          if (c.x > 1.22) c.x = -0.22;
        }
        if (c.layer === 0) {
          drawVolumetricCloud(ctx, c.x * w, c.y * h, c.scale, pal.cloudTop, pal.cloudShade, c.alpha);
        }
      }

      // Draw Sun or Sculpted Crescent Moon
      if (isDay) {
        ctx.save();
        // Rotating subtle golden solar corona rays
        ctx.translate(celestialX, celestialY);
        ctx.rotate(now * 0.00018);
        ctx.strokeStyle = 'rgba(255, 246, 194, 0.5)';
        ctx.lineWidth = 1.2;
        for (let r = 0; r < 10; r++) {
          const a = (r / 10) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 10.5, Math.sin(a) * 10.5);
          ctx.lineTo(Math.cos(a) * 15.5, Math.sin(a) * 15.5);
          ctx.stroke();
        }
        ctx.restore();

        const sunDisc = ctx.createRadialGradient(
          celestialX - 2.2,
          celestialY - 2.2,
          1,
          celestialX,
          celestialY,
          9
        );
        sunDisc.addColorStop(0, '#FFFFFF');
        sunDisc.addColorStop(0.55, '#FFF5B8');
        sunDisc.addColorStop(1, '#FFD426');
        ctx.fillStyle = sunDisc;
        ctx.beginPath();
        ctx.arc(celestialX, celestialY, 8.6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Sculpted 3D Luminous Moon with Soft Crater Shading + Atmospheric Halo Ring
        ctx.save();
        ctx.strokeStyle = 'rgba(220, 236, 255, 0.34)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(celestialX, celestialY, 13, 0, Math.PI * 2);
        ctx.stroke();

        const moonGrad = ctx.createRadialGradient(
          celestialX - 2.5,
          celestialY - 2.5,
          1.2,
          celestialX,
          celestialY,
          8.8
        );
        moonGrad.addColorStop(0, '#FFFFFF');
        moonGrad.addColorStop(0.62, '#FFF9DB');
        moonGrad.addColorStop(1, '#D4E4FF');
        ctx.fillStyle = moonGrad;
        ctx.beginPath();
        ctx.arc(celestialX, celestialY, 8.4, 0, Math.PI * 2);
        ctx.fill();

        // Delicate realistic lunar maria shading dots
        ctx.fillStyle = 'rgba(148, 168, 218, 0.26)';
        ctx.beginPath();
        ctx.arc(celestialX + 2.4, celestialY - 1.3, 2, 0, Math.PI * 2);
        ctx.arc(celestialX - 1.8, celestialY + 2.5, 1.5, 0, Math.PI * 2);
        ctx.arc(celestialX + 1.1, celestialY + 3.1, 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6) Layered Distant Crystal Mountain Ridges (Atmospheric Perspective)
      ctx.save();
      // Back misty mountain ridge
      ctx.fillStyle = rgbStr(pal.ridgeBack, 0.52);
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.82);
      ctx.quadraticCurveTo(w * 0.16, h * 0.66, w * 0.34, h * 0.8);
      ctx.quadraticCurveTo(w * 0.52, h * 0.65, w * 0.7, h * 0.78);
      ctx.quadraticCurveTo(w * 0.86, h * 0.67, w, h * 0.8);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Front Layer Volumetric Drifting Clouds (Weaving Between Mountain Ridges!)
      for (const c of clouds) {
        if (c.layer === 1) {
          drawVolumetricCloud(ctx, c.x * w, c.y * h, c.scale, pal.cloudTop, pal.cloudShade, c.alpha);
        }
      }

      // Foreground crystalline silhouette ridge
      const frontGrad = ctx.createLinearGradient(0, h * 0.74, 0, h);
      frontGrad.addColorStop(0, rgbStr(pal.ridgeFront, 0.72));
      frontGrad.addColorStop(1, rgbStr(pal.ridgeFront, 0.92));
      ctx.fillStyle = frontGrad;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.9);
      ctx.quadraticCurveTo(w * 0.22, h * 0.75, w * 0.44, h * 0.89);
      ctx.quadraticCurveTo(w * 0.68, h * 0.77, w * 0.88, h * 0.88);
      ctx.quadraticCurveTo(w * 0.95, h * 0.84, w, h * 0.9);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Delicate bottom mist blend into the white/porcelain chrono body
      const bottomMist = ctx.createLinearGradient(0, h - 8, 0, h);
      bottomMist.addColorStop(0, 'rgba(255, 255, 255, 0)');
      bottomMist.addColorStop(1, 'rgba(255, 255, 255, 0.46)');
      ctx.fillStyle = bottomMist;
      ctx.fillRect(0, h - 8, w, 8);
      ctx.restore();
    };

    if (prefersReduced) {
      drawFrame(performance.now(), 0.016);
      return;
    }

    const tick = (now: number) => {
      const dtSec = Math.min(0.05, Math.max(0.008, (now - lastTime) / 1000));
      lastTime = now;
      drawFrame(now, dtSec);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
