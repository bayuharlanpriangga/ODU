import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ORIAS_WHEEL_PALETTE,
  clampSpinDurationMs,
  getDefaultSpinDurationMs,
} from '../../tokens/spinnerUtils';
import { WinnerEnergyBurst, type OriasSpinnerStageProps } from './shared';


interface VortexParticle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  tiltPhase: number;
  color: string;
}

/**
 * 5. CRYSTAL VORTEX DRAW — Fluid 60fps Canvas Astral Gravity Vortex with Logarithmic Nebula Ribbons,
 *    Comet Stardust Trails, 3D Precessing Crystal Entry Orbs, Singularity Compression & Supernova Ejection!
 */
export function CrystalVortexDrawStage({
  entries,
  spinNonce,
  targetIndex,
  durationMs,
  spinning,
  winner,
  onSpinComplete,
  onRequestSpin,
}: Omit<OriasSpinnerStageProps, 'variant'>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [vortexPhase, setVortexPhase] = useState<'idle' | 'cyclone' | 'ascended'>('idle');
  const [burstKey, setBurstKey] = useState(0);

  const onCompleteRef = useRef(onSpinComplete);
  onCompleteRef.current = onSpinComplete;
  const durationRef = useRef(durationMs);
  durationRef.current = durationMs;

  // Live animation state inside ref so 60fps canvas never drops frames or restarts on re-render
  const spinAnimRef = useRef({
    active: false,
    startTs: 0,
    duration: 3800,
    completed: false,
    supernovaFlash: 0,
    shockwaveRadius: 0,
    winnerOrbIdx: 0,
  });

  // Prepare up to 8 visible orbiting crystal entry orbs (always including the active target!)
  const orbEntries = useMemo(() => {
    const base = entries.length > 0 ? entries : [{ id: 'o1', label: 'Orias ✦' }];
    const slice = base.slice(0, 8);
    const winEntry = base[targetIndex];
    if (winEntry && !slice.some((e) => e.id === winEntry.id)) {
      slice[slice.length - 1] = winEntry;
    }
    return slice.map((entry, idx) => {
      const pal = ORIAS_WHEEL_PALETTE[idx % ORIAS_WHEEL_PALETTE.length];
      return {
        id: entry.id,
        label: entry.label.length > 10 ? `${entry.label.slice(0, 9)}…` : entry.label,
        fill: entry.color ?? pal.fill,
        textColor: entry.color ? '#FFFFFF' : pal.textColor,
      };
    });
  }, [entries, targetIndex]);

  const orbEntriesRef = useRef(orbEntries);
  orbEntriesRef.current = orbEntries;

  // Trigger spin surge whenever spinNonce increments
  useEffect(() => {
    if (spinNonce === 0 || !spinning) return;
    const dur = clampSpinDurationMs(
      durationRef.current ?? getDefaultSpinDurationMs('crystal-vortex-draw')
    );
    const winnerId = entries[targetIndex]?.id;
    const foundIdx = orbEntriesRef.current.findIndex((o) => o.id === winnerId);

    spinAnimRef.current = {
      active: true,
      startTs: performance.now(),
      duration: dur,
      completed: false,
      supernovaFlash: 0,
      shockwaveRadius: 0,
      winnerOrbIdx: foundIdx >= 0 ? foundIdx : 0,
    };
    setVortexPhase('cyclone');
  }, [spinNonce]);

  // Continuous 60fps Fluid Astral Vortex Canvas Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 360;
    const H = 316;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    const cx = W / 2;
    const cy = H * 0.56;
    const colors = ['#5227CC', '#7C5AF0', '#49A6F2', '#93D2FF', '#FFD426'];

    const particles: VortexParticle[] = Array.from({ length: 74 }, (_, i) => ({
      angle: (i / 74) * Math.PI * 2 + (i % 5) * 0.4,
      radius: 24 + ((i * 37) % 136),
      speed: 0.55 + ((i * 19) % 100) / 110,
      size: 1.5 + (i % 4) * 0.85,
      tiltPhase: (i * 0.73) % (Math.PI * 2),
      color: colors[i % colors.length],
    }));

    // Trail history per orbiting entry orb
    const orbTrails: Array<Array<{ x: number; y: number }>> = Array.from(
      { length: 8 },
      () => []
    );

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let vortexAngle = 0;
    let lastTs = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.008, (now - lastTs) / 1000));
      lastTs = now;

      const anim = spinAnimRef.current;
      let progress = 0;
      let energy = 0; // 0 = gentle idle, 1 = peak singularity whirl
      let compression = 0; // 0..1 inward gravity pull
      let scatter = 0; // 0..1 post-supernova outward release

      if (anim.active) {
        progress = Math.min(1, (now - anim.startTs) / anim.duration);
        if (progress < 0.64) {
          // Phase 1: Organic spiral acceleration surge
          const p = progress / 0.64;
          energy = p * p * (3 - 2 * p);
          compression = p * 0.35;
        } else if (progress < 0.91) {
          // Phase 2: Singularity Gravity Pull & High-Energy Compression
          const p = (progress - 0.64) / 0.27;
          energy = 1 + p * 0.65;
          compression = 0.35 + p * 0.62;
        } else {
          // Phase 3: Prism Supernova Flash & Release!
          const p = (progress - 0.91) / 0.09;
          energy = Math.max(0.2, 1.65 * (1 - p));
          compression = Math.max(0, 0.97 * (1 - p));
          scatter = p;
          anim.supernovaFlash = Math.sin(p * Math.PI);
          anim.shockwaveRadius = p * 175;
        }

        if (progress >= 1 && !anim.completed) {
          anim.completed = true;
          anim.active = false;
          setVortexPhase('ascended');
          setBurstKey((b) => b + 1);
          onCompleteRef.current();
        }
      } else if (anim.shockwaveRadius > 0 && anim.shockwaveRadius < 190) {
        anim.shockwaveRadius += dt * 160;
        anim.supernovaFlash = Math.max(0, anim.supernovaFlash - dt * 2.5);
      }

      const angularVel = (0.72 + energy * 5.4) * dt;
      vortexAngle += angularVel;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      // 1. Deep Luminous Nebula Aura Glow
      const auraR = 148 + Math.sin(now * 0.0024) * 10 + energy * 18;
      const auraGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, auraR);
      auraGrad.addColorStop(
        0,
        energy > 0.7 ? 'rgba(255, 212, 38, 0.48)' : 'rgba(124, 90, 240, 0.34)'
      );
      auraGrad.addColorStop(0.45, 'rgba(73, 166, 242, 0.22)');
      auraGrad.addColorStop(0.8, 'rgba(82, 39, 204, 0.09)');
      auraGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
      ctx.fill();

      // Perspective squash oscillates organically so the vortex breathes & tilts fluidly!
      const tiltY = 0.44 + Math.sin(now * 0.0018) * 0.05 + energy * 0.08;

      // 2. Three Flowing Organic Logarithmic Spiral Energy Ribbons
      const armColors = [
        { stroke: 'rgba(82, 39, 204, 0.56)', width: 3.4 },
        { stroke: 'rgba(73, 166, 242, 0.64)', width: 2.8 },
        { stroke: 'rgba(255, 212, 38, 0.68)', width: 2.3 },
      ];
      armColors.forEach((arm, armIdx) => {
        const armOffset = (armIdx * Math.PI * 2) / 3;
        ctx.beginPath();
        const steps = 42;
        for (let s = 0; s <= steps; s += 1) {
          const frac = s / steps; // 0 = core, 1 = outer rim
          const maxR = (146 - compression * 48) * frac + 12;
          const ripple = Math.sin(frac * 9 - now * 0.005 + armIdx * 2) * (5 + energy * 6) * frac;
          const r = Math.max(8, maxR + ripple);
          const theta = vortexAngle * (1.1 + armIdx * 0.14) + armOffset + frac * (3.8 + energy * 1.4);
          const px = cx + Math.cos(theta) * r;
          const py = cy + Math.sin(theta) * r * tiltY - (1 - frac) * (10 + energy * 14);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = arm.stroke;
        ctx.lineWidth = arm.width + energy * 1.4;
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      // 3. Swirling Stardust Comet Particles Flowing Into the Singularity
      particles.forEach((p) => {
        p.angle += dt * (p.speed * (0.9 + energy * 3.8));
        const pullRate = (14 + energy * 76) * dt;
        p.radius -= pullRate;
        if (p.radius < 12) {
          p.radius = 126 + Math.random() * 28;
          p.angle = Math.random() * Math.PI * 2;
        }

        const effectiveR = Math.max(10, p.radius * (1 - compression * 0.42) + scatter * 48);
        const waveZ = Math.sin(p.angle * 2 + p.tiltPhase + now * 0.003) * (12 + energy * 8);
        const px = cx + Math.cos(p.angle) * effectiveR;
        const py = cy + Math.sin(p.angle) * effectiveR * tiltY + waveZ * 0.4;

        // Curved Comet Tail
        const tailAngle = p.angle - 0.22 - energy * 0.28;
        const tailR = effectiveR + 4 + energy * 10;
        const tx = cx + Math.cos(tailAngle) * tailR;
        const ty = cy + Math.sin(tailAngle) * tailR * tiltY + waveZ * 0.4;

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = Math.min(0.95, 0.28 + energy * 0.55);
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, p.size * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = 0.85;
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // 4. Crackling Arcane Prism Arcs Around the Core During Singularity Pull
      if (energy > 0.55) {
        const arcIntensity = Math.min(1, (energy - 0.55) / 0.8);
        for (let a = 0; a < 4; a += 1) {
          const baseA = vortexAngle * 2.4 + a * (Math.PI / 2);
          const outerR = 68 * (1 - compression * 0.35);
          ctx.beginPath();
          ctx.moveTo(cx, cy - 8);
          const midA = baseA + Math.sin(now * 0.02 + a * 3) * 0.45;
          ctx.quadraticCurveTo(
            cx + Math.cos(midA) * (outerR * 0.55),
            cy - 8 + Math.sin(midA) * (outerR * 0.55) * tiltY,
            cx + Math.cos(baseA) * outerR,
            cy - 8 + Math.sin(baseA) * outerR * tiltY
          );
          ctx.strokeStyle = a % 2 === 0 ? '#FFD426' : '#93D2FF';
          ctx.globalAlpha = arcIntensity * 0.78;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      // 5. Glowing Vortex Singularity Heart Core
      const coreR = 24 + Math.sin(now * 0.006) * 3 + energy * 11;
      const coreGrad = ctx.createRadialGradient(cx, cy - 8, 2, cx, cy - 8, coreR * 1.6);
      coreGrad.addColorStop(0, '#FFFFFF');
      coreGrad.addColorStop(0.32, '#FFD426');
      coreGrad.addColorStop(0.68, '#7C5AF0');
      coreGrad.addColorStop(1, 'rgba(82, 39, 204, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy - 8, coreR * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // 6. 3D Precessing Orbiting Crystal Entry Orbs (depth-sorted back to front!)
      const activeOrbs = orbEntriesRef.current;
      const projected = activeOrbs.map((orb, idx) => {
        const phaseOffset = (idx / Math.max(1, activeOrbs.length)) * Math.PI * 2;
        const orbAngle = vortexAngle * 1.15 + phaseOffset;
        const baseOrbitR = 114 + (idx % 2) * 18;
        const r = Math.max(
          16,
          baseOrbitR * (1 - compression * 0.78) +
            Math.sin(now * 0.003 + idx * 1.4) * 9 +
            (idx === anim.winnerOrbIdx ? 0 : scatter * 56)
        );
        // 3D inclined plane wobble so orbs dance flexibly up & down!
        const verticalWave = Math.sin(orbAngle * 2 + idx) * (20 - compression * 10);
        const x = cx + Math.cos(orbAngle) * r;
        const z = Math.sin(orbAngle); // -1 back, +1 front
        const y =
          cy -
          12 +
          z * r * (tiltY + 0.06) +
          verticalWave -
          (anim.active && idx === anim.winnerOrbIdx && scatter > 0 ? scatter * 74 : 0);
        const depthScale = 0.72 + (z + 1) * 0.24;

        // Record short glowing motion trail
        const trail = orbTrails[idx];
        if (trail) {
          trail.push({ x, y });
          const maxLen = anim.active ? 10 : 5;
          while (trail.length > maxLen) trail.shift();
        }

        return { orb, idx, x, y, z, depthScale };
      });

      projected.sort((a, b) => a.z - b.z);

      projected.forEach(({ orb, idx, x, y, depthScale }) => {
        const trail = orbTrails[idx];
        if (trail && trail.length > 2) {
          ctx.beginPath();
          trail.forEach((pt, ti) => {
            if (ti === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.strokeStyle = orb.fill;
          ctx.globalAlpha = anim.active ? 0.52 : 0.24;
          ctx.lineWidth = 4.5 * depthScale;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        const radius = 15 * depthScale;
        ctx.save();
        ctx.shadowColor = orb.fill;
        ctx.shadowBlur = 12 * depthScale;

        // Crystal Orb Body
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = orb.fill;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#1A1429';
        ctx.stroke();

        // Glassy Specular Crescent
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(x - radius * 0.3, y - radius * 0.3, radius * 0.32, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.fill();

        // Crisp 4-point sparkle glyph inside orb
        ctx.fillStyle = orb.textColor;
        ctx.font = `700 ${Math.round(11 * depthScale)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✦', x, y + 0.5);
        ctx.restore();

        // Show subtle floating micro-label for foreground orbs while idle/early surge
        if (depthScale > 0.96 && !anim.active && orbEntriesRef.current.length <= 8) {
          ctx.save();
          ctx.font = '700 9.5px system-ui, sans-serif';
          const textW = ctx.measureText(orb.label).width;
          const padX = 6;
          const boxW = textW + padX * 2;
          const boxH = 16;
          const bx = x - boxW / 2;
          const by = y + radius + 5;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.strokeStyle = 'rgba(212, 197, 252, 0.95)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, boxW, boxH, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#1A1429';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(orb.label, x, by + boxH / 2 + 0.5);
          ctx.restore();
        }
      });

      // 7. Expanding Prism Supernova Shockwave Ring
      if (anim.shockwaveRadius > 2 && anim.shockwaveRadius < 185) {
        const ringAlpha = Math.max(0, 1 - anim.shockwaveRadius / 185);
        ctx.beginPath();
        ctx.arc(cx, cy - 8, anim.shockwaveRadius, 0, Math.PI * 2);
        ctx.strokeStyle = '#FFD426';
        ctx.globalAlpha = ringAlpha * 0.9;
        ctx.lineWidth = 3.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy - 8, anim.shockwaveRadius * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = '#49A6F2';
        ctx.globalAlpha = ringAlpha * 0.75;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (anim.supernovaFlash > 0.02) {
        const flashGrad = ctx.createRadialGradient(cx, cy - 8, 4, cx, cy - 8, 130);
        flashGrad.addColorStop(0, `rgba(255, 255, 255, ${anim.supernovaFlash * 0.9})`);
        flashGrad.addColorStop(0.5, `rgba(255, 212, 38, ${anim.supernovaFlash * 0.45})`);
        flashGrad.addColorStop(1, 'rgba(255, 212, 38, 0)');
        ctx.fillStyle = flashGrad;
        ctx.beginPath();
        ctx.arc(cx, cy - 8, 130, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const shownWinner = winner ?? entries[targetIndex] ?? null;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[344px] py-2 select-none">
      <WinnerEnergyBurst burstKey={burstKey} />

      <div
        onClick={() => !spinning && onRequestSpin?.()}
        className={`relative w-[320px] sm:w-[360px] h-[316px] flex items-center justify-center rounded-[26px] ${
          spinning ? 'cursor-default' : 'cursor-pointer'
        }`}
      >
        {/* 60fps Fluid Astral Gravity Vortex Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="w-full h-full block"
          style={{ width: '100%', height: '100%' }}
        />

        {/* Ascending Radiant Winner Crystal Relic Orb Shooting Out of the Vortex! */}
        {vortexPhase === 'ascended' && shownWinner && (
          <div className="orias-vortex-ascend pointer-events-none absolute inset-0 flex items-center justify-center z-20">
            <div className="relative flex items-center justify-center">
              {/* Orbiting Citrine & Ice Mini Halo */}
              <div className="orias-portal-spin-slow absolute -inset-3 rounded-full border-2 border-dashed border-[#FFD426]/80">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FFD426] shadow-[0_0_8px_#FFD426]" />
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#49A6F2] shadow-[0_0_8px_#49A6F2]" />
              </div>

              <div className="w-40 h-40 rounded-full border-[3px] border-[#FFD426] bg-gradient-to-br from-[#FFFFFF] via-[#FFF9DB] to-[#E5F4FF] shadow-[0_0_44px_rgba(255,212,38,0.72),0_18px_34px_-10px_rgba(82,39,204,0.48)] flex flex-col items-center justify-center p-4 text-center">
                <span className="text-[#FFD426] text-xl leading-none drop-shadow-[0_1px_2px_#1A1429]">
                  ✦
                </span>
                <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-[#5227CC] mt-1">
                  INTI TAKDIR
                </p>
                <p className="font-display text-base font-extrabold text-[#1A1429] mt-0.5 leading-tight break-words">
                  {shownWinner.label}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const CUBE_FACE_ROTATIONS = [
  'rotateX(0deg) rotateY(0deg)',
  'rotateX(0deg) rotateY(-90deg)',
  'rotateX(0deg) rotateY(-180deg)',
  'rotateX(0deg) rotateY(90deg)',
  'rotateX(-90deg) rotateY(0deg)',
  'rotateX(90deg) rotateY(0deg)',
];
