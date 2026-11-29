import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';

export interface OriasMagicWandOverlayProps {
  /** Target foreground container whose text/cards/components erode where energy hits */
  targetRef: RefObject<HTMLElement | null>;
  /** Positioning classes for the corner wand dock (default `'top-4 right-4'`) */
  dockClassName?: string;
  /** Optional extra classes on the dock wrapper */
  className?: string;
  testId?: string;
}

interface ErosionSpot {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
  lastHitAt: number;
  healing: boolean;
}

interface EnergyParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'star' | 'orb' | 'flake';
}

const ORIAS_ENERGY_COLORS = ['#FFD426', '#49A6F2', '#7C5AF0', '#93D2FF', '#FFFFFF'] as const;
const MAX_EROSION_SPOTS = 18;
const SPOT_MERGE_DIST = 26;
const HEAL_HOLD_MS = 520;
const HEAL_RATE_PER_SEC = 0.42; // smoothly regenerates back in ~2.3s

function isVisualTargetHit(el: Element, clientX: number, clientY: number): boolean {
  const htmlEl = el as HTMLElement;
  if (htmlEl.dataset?.oriasWandIgnore) return false;
  const tag = el.tagName;
  if (
    tag === 'BUTTON' ||
    tag === 'A' ||
    tag === 'IMG' ||
    tag === 'SVG' ||
    tag === 'PATH' ||
    tag === 'CIRCLE' ||
    tag === 'RECT' ||
    tag === 'INPUT' ||
    tag === 'PROGRESS'
  ) {
    return true;
  }

  const style = window.getComputedStyle(el);
  const hasBg =
    (style.backgroundColor &&
      style.backgroundColor !== 'rgba(0, 0, 0, 0)' &&
      style.backgroundColor !== 'transparent') ||
    (style.backgroundImage && style.backgroundImage !== 'none');
  const hasBorder =
    parseFloat(style.borderTopWidth || '0') > 0 &&
    style.borderTopStyle !== 'none' &&
    style.borderTopColor !== 'rgba(0, 0, 0, 0)';
  if (hasBg || hasBorder) return true;

  // Check actual rendered text glyph boxes so empty space beside headings is never falsely hit
  for (let i = 0; i < el.childNodes.length; i++) {
    const node = el.childNodes[i];
    if (node.nodeType === Node.TEXT_NODE && node.textContent && node.textContent.trim()) {
      const range = document.createRange();
      range.selectNodeContents(node);
      const rects = range.getClientRects();
      for (let r = 0; r < rects.length; r++) {
        const rect = rects[r];
        if (
          clientX >= rect.left - 12 &&
          clientX <= rect.right + 12 &&
          clientY >= rect.top - 10 &&
          clientY <= rect.bottom + 10
        ) {
          return true;
        }
      }
    }
  }
  return false;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.fillStyle = color;
  ctx.beginPath();
  const inner = radius * 0.34;
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * OriasMagicWandOverlay — Corner Magic Wand with Interactive Prism Energy & Localized Erosion
 * - Perched in the corner: drag it anywhere OR click once to pick up & wave freely around the stage.
 * - Projects a luminous 4-color Orias energy beam from the Citrine Star tip.
 * - Any text, card, button, or component touched by the energy beam gradually erodes ONLY at the
 *   exact point of impact (via real-time CSS radial mask-composite intersection) while flaking off
 *   crystal stardust particles, then magically heals back to normal once the beam moves away.
 */
export function OriasMagicWandOverlay({
  targetRef,
  dockClassName = 'top-4 right-4',
  className = '',
  testId = 'orias-magic-wand-toy',
}: OriasMagicWandOverlayProps) {
  const [mode, setMode] = useState<'docked' | 'dragging' | 'following'>('docked');
  const [wandPos, setWandPos] = useState({ x: 0, y: 0 });
  const [wandAngle, setWandAngle] = useState(-24);
  const [isHittingTarget, setIsHittingTarget] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<'docked' | 'dragging' | 'following'>('docked');
  const wandPosRef = useRef({ x: 0, y: 0 });
  const prevWandPosRef = useRef({ x: 0, y: 0 });
  const wandAngleRef = useRef(-24);
  const dragOriginRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const spotsRef = useRef<ErosionSpot[]>([]);
  const particlesRef = useRef<EnergyParticle[]>([]);
  const rafRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const applyErosionMask = useCallback((spots: ErosionSpot[]) => {
    const target = targetRef.current;
    if (!target) return;

    const active = spots.filter((s) => s.strength > 0.015 && s.radius > 2);
    if (active.length === 0) {
      if (target.style.maskImage || target.style.getPropertyValue('-webkit-mask-image')) {
        target.style.maskImage = '';
        target.style.removeProperty('-webkit-mask-image');
        target.style.maskComposite = '';
        target.style.removeProperty('-webkit-mask-composite');
      }
      return;
    }

    const gradients = active.map((s) => {
      const innerAlpha = Math.max(0.02, 1 - s.strength).toFixed(3);
      const midAlpha = Math.max(0.16, 1 - s.strength * 0.78).toFixed(3);
      const outerMid = Math.max(0.62, 1 - s.strength * 0.34).toFixed(3);
      const x = Math.round(s.x);
      const y = Math.round(s.y);
      const r = Math.round(s.radius);
      return `radial-gradient(circle ${r}px at ${x}px ${y}px, rgba(0,0,0,${innerAlpha}) 0%, rgba(0,0,0,${midAlpha}) 48%, rgba(0,0,0,${outerMid}) 76%, rgba(0,0,0,1) 100%)`;
    });

    const maskVal = gradients.join(', ');
    target.style.maskImage = maskVal;
    target.style.setProperty('-webkit-mask-image', maskVal);
    target.style.maskComposite = 'intersect';
    target.style.setProperty('-webkit-mask-composite', 'source-in');
  }, [targetRef]);

  const ensureLoop = useCallback(() => {
    if (rafRef.current) return;

    const tick = (now: number) => {
      const dt = Math.min(0.05, lastFrameRef.current ? (now - lastFrameRef.current) / 1000 : 0.016);
      lastFrameRef.current = now;

      const target = targetRef.current;
      const canvas = canvasRef.current;
      const isCasting = modeRef.current !== 'docked';

      // Keep overlay canvas sized to target container
      let targetRect: DOMRect | null = null;
      if (target && canvas) {
        targetRect = target.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(targetRect.width));
        const h = Math.max(1, Math.round(targetRect.height));
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      // 1. Cast Energy Beam & Check Real Collision with Target Content
      let beamStartLocal: { x: number; y: number } | null = null;
      let beamHitLocal: { x: number; y: number } | null = null;
      let hittingNow = false;

      if (isCasting && target && targetRect) {
        const reducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Exact world position of the Citrine Star tip pivoting around handle grip (18, 40)
        const rad = ((wandAngleRef.current - 45) * Math.PI) / 180;
        const tipClientX = wandPosRef.current.x + Math.cos(rad) * 33.4;
        const tipClientY = wandPosRef.current.y + Math.sin(rad) * 33.4;

        // Default full beam reach when shooting into open air
        let impactClientX = tipClientX + Math.cos(rad) * 44;
        let impactClientY = tipClientY + Math.sin(rad) * 44;

        // Ray-sample along the beam to detect the exact first component/text/object it strikes
        const sampleDistances = [18, 34, 48];
        for (const dist of sampleDistances) {
          const sx = tipClientX + Math.cos(rad) * dist;
          const sy = tipClientY + Math.sin(rad) * dist;
          const inBounds =
            sx >= targetRect.left &&
            sx <= targetRect.right &&
            sy >= targetRect.top &&
            sy <= targetRect.bottom;
          if (!inBounds) continue;

          const hitEls = document.elementsFromPoint(sx, sy);
          const hitVisual = hitEls.some(
            (el) => el !== target && target.contains(el) && isVisualTargetHit(el, sx, sy)
          );
          if (hitVisual) {
            hittingNow = true;
            impactClientX = sx;
            impactClientY = sy;
            break;
          }
        }

        beamStartLocal = {
          x: tipClientX - targetRect.left,
          y: tipClientY - targetRect.top,
        };
        beamHitLocal = {
          x: impactClientX - targetRect.left,
          y: impactClientY - targetRect.top,
        };

        // Emit ambient energy sparks streaming from the wand tip
        if (!reducedMotion && Math.random() < 0.72) {
          const angleJitter = rad + (Math.random() - 0.5) * 0.85;
          const spd = 48 + Math.random() * 88;
          particlesRef.current.push({
            x: beamStartLocal.x,
            y: beamStartLocal.y,
            vx: Math.cos(angleJitter) * spd,
            vy: Math.sin(angleJitter) * spd,
            size: 3 + Math.random() * 4.5,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 6,
            alpha: 0.95,
            life: 0,
            maxLife: 0.35 + Math.random() * 0.25,
            color: ORIAS_ENERGY_COLORS[Math.floor(Math.random() * ORIAS_ENERGY_COLORS.length)],
            kind: Math.random() < 0.65 ? 'star' : 'orb',
          });
        }

        if (hittingNow) {
          const lx = beamHitLocal.x;
          const ly = beamHitLocal.y;

          // Reinforce nearest existing spot or create a new localized erosion spot
          let existing: ErosionSpot | null = null;
          let bestDist = SPOT_MERGE_DIST;
          for (const s of spotsRef.current) {
            const d = Math.hypot(s.x - lx, s.y - ly);
            if (d < bestDist) {
              bestDist = d;
              existing = s;
            }
          }

          if (existing) {
            // Gradually deepen & widen erosion while beam stays on this area ("terkikis perlahan")
            existing.x = existing.x * 0.8 + lx * 0.2;
            existing.y = existing.y * 0.8 + ly * 0.2;
            existing.strength = Math.min(0.96, existing.strength + dt * 1.48);
            existing.radius = Math.min(existing.maxRadius, existing.radius + dt * 52);
            existing.lastHitAt = now;
            existing.healing = false;
          } else {
            if (spotsRef.current.length >= MAX_EROSION_SPOTS) {
              spotsRef.current.shift();
            }
            spotsRef.current.push({
              x: lx,
              y: ly,
              radius: 20,
              maxRadius: 58 + Math.random() * 14,
              strength: 0.24,
              lastHitAt: now,
              healing: false,
            });
          }

          // Spawn disintegrating crystal stardust flakes peeling off the eroded surface!
          if (!reducedMotion) {
            const flakeCount = Math.random() < 0.85 ? 2 : 1;
            for (let i = 0; i < flakeCount; i++) {
              const theta = Math.random() * Math.PI * 2;
              const speed = 22 + Math.random() * 58;
              particlesRef.current.push({
                x: lx + (Math.random() - 0.5) * 26,
                y: ly + (Math.random() - 0.5) * 26,
                vx: Math.cos(theta) * speed,
                vy: Math.sin(theta) * speed - 26,
                size: 3.5 + Math.random() * 5,
                rot: Math.random() * Math.PI,
                vrot: (Math.random() - 0.5) * 7,
                alpha: 1,
                life: 0,
                maxLife: 0.55 + Math.random() * 0.45,
                color:
                  ORIAS_ENERGY_COLORS[Math.floor(Math.random() * ORIAS_ENERGY_COLORS.length)],
                kind: Math.random() < 0.7 ? 'star' : 'flake',
              });
            }
          }
        }
      }

      setIsHittingTarget((prev) => (prev === hittingNow ? prev : hittingNow));

      // 2. Progressively Heal Eroded Spots Once the Beam Moves Away
      for (let i = spotsRef.current.length - 1; i >= 0; i--) {
        const spot = spotsRef.current[i];
        if (now - spot.lastHitAt > HEAL_HOLD_MS) {
          spot.healing = true;
          spot.strength = Math.max(0, spot.strength - dt * HEAL_RATE_PER_SEC);
          spot.radius = Math.max(4, spot.radius - dt * 16);

          // Gentle healing sparkle while regenerating back to normal
          if (spot.strength > 0.08 && Math.random() < 0.16) {
            const ang = Math.random() * Math.PI * 2;
            particlesRef.current.push({
              x: spot.x + Math.cos(ang) * spot.radius * 0.75,
              y: spot.y + Math.sin(ang) * spot.radius * 0.75,
              vx: -Math.cos(ang) * 18,
              vy: -Math.sin(ang) * 18 - 6,
              size: 2.5 + Math.random() * 3,
              rot: Math.random() * Math.PI,
              vrot: 4,
              alpha: 0.85,
              life: 0,
              maxLife: 0.42,
              color: Math.random() < 0.5 ? '#93D2FF' : '#FFD426',
              kind: 'star',
            });
          }

          if (spot.strength <= 0.015) {
            spotsRef.current.splice(i, 1);
          }
        }
      }

      // Apply localized erosion mask to DOM target
      applyErosionMask(spotsRef.current);

      // 3. Render Energy Beam, Erosion Edge Shimmer & Stardust Particles on Canvas
      if (canvas && targetRect) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, targetRect.width, targetRect.height);

          // Draw subtle glowing prism shimmer ring around actively eroding / healing edges
          for (const spot of spotsRef.current) {
            if (spot.strength <= 0.04) continue;
            const ringGrad = ctx.createRadialGradient(
              spot.x,
              spot.y,
              spot.radius * 0.42,
              spot.x,
              spot.y,
              spot.radius * 1.08
            );
            ringGrad.addColorStop(0, 'rgba(255, 212, 38, 0)');
            ringGrad.addColorStop(
              0.65,
              spot.healing
                ? `rgba(147, 210, 255, ${(spot.strength * 0.34).toFixed(3)})`
                : `rgba(124, 90, 240, ${(spot.strength * 0.36).toFixed(3)})`
            );
            ringGrad.addColorStop(
              0.88,
              `rgba(255, 212, 38, ${(spot.strength * 0.42).toFixed(3)})`
            );
            ringGrad.addColorStop(1, 'rgba(255, 212, 38, 0)');
            ctx.fillStyle = ringGrad;
            ctx.beginPath();
            ctx.arc(spot.x, spot.y, spot.radius * 1.08, 0, Math.PI * 2);
            ctx.fill();
          }

          // Draw Luminous 4-Color Orias Energy Beam from Wand Tip
          if (beamStartLocal && beamHitLocal) {
            const beamGrad = ctx.createLinearGradient(
              beamStartLocal.x,
              beamStartLocal.y,
              beamHitLocal.x,
              beamHitLocal.y
            );
            beamGrad.addColorStop(0, 'rgba(255, 212, 38, 0.95)');
            beamGrad.addColorStop(0.42, 'rgba(73, 166, 242, 0.85)');
            beamGrad.addColorStop(0.78, 'rgba(124, 90, 240, 0.65)');
            beamGrad.addColorStop(1, 'rgba(255, 212, 38, 0)');

            // Outer soft prism aura beam
            ctx.save();
            ctx.strokeStyle = beamGrad;
            ctx.lineWidth = hittingNow ? 18 : 11;
            ctx.lineCap = 'round';
            ctx.globalAlpha = 0.4;
            ctx.beginPath();
            ctx.moveTo(beamStartLocal.x, beamStartLocal.y);
            ctx.lineTo(beamHitLocal.x, beamHitLocal.y);
            ctx.stroke();

            // Crisp bright inner core beam
            ctx.lineWidth = hittingNow ? 5.5 : 3.5;
            ctx.globalAlpha = 0.92;
            ctx.beginPath();
            ctx.moveTo(beamStartLocal.x, beamStartLocal.y);
            ctx.lineTo(beamHitLocal.x, beamHitLocal.y);
            ctx.stroke();
            ctx.restore();

            // Impact burst star glow
            if (hittingNow) {
              drawFourPointStar(
                ctx,
                beamHitLocal.x,
                beamHitLocal.y,
                11 + Math.sin(now * 0.025) * 3,
                now * 0.008,
                '#FFD426',
                0.92
              );
            }
          }

          // Update & Draw Particles
          for (let i = particlesRef.current.length - 1; i >= 0; i--) {
            const p = particlesRef.current[i];
            p.life += dt;
            if (p.life >= p.maxLife) {
              particlesRef.current.splice(i, 1);
              continue;
            }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= 0.95;
            p.vy *= 0.95;
            p.rot += p.vrot * dt;
            const progress = p.life / p.maxLife;
            const alpha = p.alpha * (1 - progress);

            if (p.kind === 'star') {
              drawFourPointStar(ctx, p.x, p.y, p.size * (1 - progress * 0.35), p.rot, p.color, alpha);
            } else {
              ctx.save();
              ctx.globalAlpha = alpha;
              ctx.fillStyle = p.color;
              ctx.beginPath();
              ctx.arc(p.x, p.y, Math.max(1, p.size * 0.45 * (1 - progress * 0.4)), 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
        }
      }

      if (isCasting || spotsRef.current.length > 0 || particlesRef.current.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
        lastFrameRef.current = 0;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyErosionMask, targetRef]);

  // Global pointer tracking when wand is dragged or following cursor
  useEffect(() => {
    if (mode === 'docked') return;

    const handleMove = (e: PointerEvent) => {
      const dx = e.clientX - prevWandPosRef.current.x;
      const dy = e.clientY - prevWandPosRef.current.y;
      if (Math.hypot(dx, dy) > 1.5) {
        const targetAngle = Math.max(-75, Math.min(35, -30 + dx * 0.9));
        wandAngleRef.current = wandAngleRef.current * 0.72 + targetAngle * 0.28;
        setWandAngle(wandAngleRef.current);
      }
      prevWandPosRef.current = { x: e.clientX, y: e.clientY };
      wandPosRef.current = { x: e.clientX, y: e.clientY };
      setWandPos({ x: e.clientX, y: e.clientY });

      if (dragOriginRef.current) {
        const distFromStart = Math.hypot(
          e.clientX - dragOriginRef.current.x,
          e.clientY - dragOriginRef.current.y
        );
        if (distFromStart > 12) {
          dragOriginRef.current.moved = true;
        }
      }
    };

    const handleUp = () => {
      if (modeRef.current === 'dragging') {
        if (dragOriginRef.current?.moved) {
          // Released after dragging -> dock wand smoothly back to corner while erosion heals
          setMode('docked');
        } else {
          // Short click on corner wand -> enter free-wave follow mode!
          setMode('following');
        }
        dragOriginRef.current = null;
      }
    };

    const handleDownInFollow = (e: PointerEvent) => {
      if (modeRef.current !== 'following') return;
      const target = e.target as HTMLElement | null;
      if (target?.closest(`[data-testid="${testId}-dock"]`)) return;
      setMode('docked');
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMode('docked');
    };

    const prevBodyCursor = document.body.style.cursor;
    document.body.style.cursor = 'none';

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointerdown', handleDownInFollow);
    window.addEventListener('keydown', handleKeyDown);

    ensureLoop();

    return () => {
      document.body.style.cursor = prevBodyCursor;
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointerdown', handleDownInFollow);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mode, ensureLoop, testId]);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      applyErosionMask([]);
    };
  }, [applyErosionMask]);

  const handleDockPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (mode === 'following') {
      setMode('docked');
      return;
    }
    dragOriginRef.current = { x: e.clientX, y: e.clientY, moved: false };
    prevWandPosRef.current = { x: e.clientX, y: e.clientY };
    wandPosRef.current = { x: e.clientX, y: e.clientY };
    setWandPos({ x: e.clientX, y: e.clientY });
    setMode('dragging');
    ensureLoop();
  };

  const floatingWandPortal =
    mode !== 'docked' && typeof document !== 'undefined'
      ? createPortal(
          <div
            aria-hidden="true"
            data-testid={`${testId}-active-wand`}
            className="pointer-events-none fixed top-0 left-0 z-[80]"
            style={{
              transformOrigin: '18px 40px',
              transform: `translate3d(${wandPos.x - 18}px, ${wandPos.y - 40}px, 0) rotate(${wandAngle}deg)`,
            }}
          >
            {/* Glowing Magical Orias Wand SVG */}
            <svg
              width="58"
              height="58"
              viewBox="0 0 64 64"
              fill="none"
              className={isHittingTarget ? 'scale-110 transition-transform duration-150' : 'transition-transform duration-150'}
            >
              {/* Wand Handle */}
              <path
                d="M14 52L40 26"
                stroke="#3B1899"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M14 52L40 26"
                stroke="url(#orias-wand-shaft)"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              {/* Silver-Ice Collar Ring */}
              <path d="M34 32L38 28" stroke="#93D2FF" strokeWidth="5.5" strokeLinecap="round" />
              {/* Glowing 4-Point Citrine Star Tip */}
              <circle cx="46" cy="18" r="14" fill="#FFD426" fillOpacity={isHittingTarget ? 0.35 : 0.2} />
              <path
                d="M46 5L49.2 14.8L59 18L49.2 21.2L46 31L42.8 21.2L33 18L42.8 14.8L46 5Z"
                fill="#FFD426"
                stroke="#5227CC"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle cx="46" cy="18" r="2.6" fill="#FFFFFF" />
              <defs>
                <linearGradient id="orias-wand-shaft" x1="14" y1="52" x2="40" y2="26" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#5227CC" />
                  <stop offset="0.55" stopColor="#7C5AF0" />
                  <stop offset="1" stopColor="#49A6F2" />
                </linearGradient>
              </defs>
            </svg>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {/* 60fps Energy Beam & Disintegrating Stardust Canvas Over Foreground Content */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-orias-wand-ignore="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-30"
      />

      {/* Corner Magic Wand Pedestal Button */}
      <div
        data-orias-wand-ignore="true"
        className={`absolute z-40 flex items-center gap-2.5 ${dockClassName} ${className}`}
      >
        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/88 backdrop-blur-sm border border-[#D4E2F6] shadow-[0_2px_10px_rgba(82,39,204,0.1)] font-mono text-[11px] font-semibold text-[#5227CC]">
          {mode === 'following'
            ? 'Gerakkan ke teks/kartu · Klik / Esc untuk simpan'
            : mode === 'dragging'
            ? 'Arahkan pancaran ke objek!'
            : 'Seret / klik tongkat sihir'}
        </span>

        <button
          type="button"
          data-testid={`${testId}-dock`}
          aria-label={
            mode === 'docked'
              ? 'Ambil dan gerakkan tongkat sihir Orias'
              : 'Kembalikan tongkat sihir ke pojok'
          }
          onPointerDown={handleDockPointerDown}
          className={`group touch-none relative w-12 h-12 rounded-[15px] inline-flex items-center justify-center cursor-grab active:cursor-grabbing transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] ${
            mode === 'docked'
              ? 'orias-dropdown-prism hover:-translate-y-1 hover:scale-105'
              : 'bg-[#EFEAFE]/80 border-2 border-dashed border-[#7C5AF0] scale-95'
          }`}
        >
          {mode === 'docked' ? (
            <svg
              width="28"
              height="28"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
              className="orias-wand-dock-idle orias-wand-tip-glow"
            >
              <path d="M10 38L29 19" stroke="#5227CC" strokeWidth="4.6" strokeLinecap="round" />
              <path d="M24 24L27.5 20.5" stroke="#93D2FF" strokeWidth="4.6" strokeLinecap="round" />
              <path
                d="M34 5L36.5 11.8L43.5 14.3L36.5 16.8L34 23.6L31.5 16.8L24.5 14.3L31.5 11.8L34 5Z"
                fill="#FFD426"
                stroke="#5227CC"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle cx="34" cy="14.3" r="1.8" fill="#FFFFFF" />
            </svg>
          ) : (
            <span className="font-mono text-[10px] font-bold text-[#5227CC]">Dock</span>
          )}
        </button>
      </div>

      {floatingWandPortal}
    </>
  );
}
