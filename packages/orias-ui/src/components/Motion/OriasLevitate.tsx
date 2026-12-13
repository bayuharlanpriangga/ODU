import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { computeMagneticPrismTilt } from '../../lib/utils/Motion/motionPrimitives';

export interface OriasLevitateProps {
  children: ReactNode;
  /** Vertical floating amplitude in px (default 7). Set 0 to disable idle float. */
  amplitude?: number;
  /** Full idle float cycle duration in seconds (default 4.6). */
  durationSec?: number;
  /** Optional phase offset in seconds so neighboring floating elements feel organic. */
  phaseDelaySec?: number;
  /** Enable spring-damped 3D magnetic tilt & holographic sheen on pointer hover (default true). */
  magnetic?: boolean;
  /** Maximum 3D tilt angle in degrees (default 9). */
  maxTiltDeg?: number;
  /** Maximum magnetic pull translation in px (default 6). */
  magneticPullPx?: number;
  /** Show subtle holographic crystal sheen tracking the pointer (default true). */
  showGlare?: boolean;
  /** Pause idle floating animation (default false). */
  paused?: boolean;
  className?: string;
  testId?: string;
}

/**
 * OriasLevitate — Organic Arcane Gravity Float + Spring-Damped Magnetic Prism Tilt.
 * Floats gently along a dual-axis orbital curve, and when hovered smoothly tilts in 3D
 * toward the pointer with a prismatic crystal reflection that settles via spring physics.
 */
export function OriasLevitate({
  children,
  amplitude = 7,
  durationSec = 4.6,
  phaseDelaySec = 0,
  magnetic = true,
  maxTiltDeg = 9,
  magneticPullPx = 6,
  showGlare = true,
  paused = false,
  className = '',
  testId = 'orias-levitate',
}: OriasLevitateProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const tiltLayerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Spring physics state kept in refs for silky 60fps updates with zero React re-renders
  const targetRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, gx: 50, gy: 50, go: 0 });
  const currRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, gx: 50, gy: 50, go: 0 });
  const velRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const rafRef = useRef<number | null>(null);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const startLoop = () => {
    if (rafRef.current !== null || typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const stiffness = 0.16;
    const damping = 0.74;

    const tick = () => {
      const t = targetRef.current;
      const c = currRef.current;
      const v = velRef.current;

      v.rx = (v.rx + (t.rx - c.rx) * stiffness) * damping;
      v.ry = (v.ry + (t.ry - c.ry) * stiffness) * damping;
      v.tx = (v.tx + (t.tx - c.tx) * stiffness) * damping;
      v.ty = (v.ty + (t.ty - c.ty) * stiffness) * damping;

      c.rx += v.rx;
      c.ry += v.ry;
      c.tx += v.tx;
      c.ty += v.ty;
      c.gx += (t.gx - c.gx) * 0.2;
      c.gy += (t.gy - c.gy) * 0.2;
      c.go += (t.go - c.go) * 0.18;

      if (tiltLayerRef.current) {
        tiltLayerRef.current.style.transform = `perspective(820px) translate3d(${c.tx.toFixed(
          2
        )}px, ${c.ty.toFixed(2)}px, 0) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(
          2
        )}deg)`;
      }

      if (glareRef.current) {
        glareRef.current.style.opacity = c.go.toFixed(3);
        glareRef.current.style.background = `radial-gradient(circle at ${c.gx.toFixed(
          1
        )}% ${c.gy.toFixed(1)}%, rgba(255, 255, 255, 0.72) 0%, rgba(147, 210, 255, 0.28) 28%, rgba(255, 212, 38, 0.16) 52%, transparent 74%)`;
      }

      const settled =
        Math.abs(t.rx - c.rx) < 0.02 &&
        Math.abs(t.ry - c.ry) < 0.02 &&
        Math.abs(t.tx - c.tx) < 0.04 &&
        Math.abs(t.ty - c.ty) < 0.04 &&
        Math.abs(v.rx) < 0.02 &&
        Math.abs(v.ry) < 0.02 &&
        Math.abs(t.go - c.go) < 0.01;

      if (settled) {
        rafRef.current = null;
        return;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => () => stopLoop(), []);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!magnetic || !outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const next = computeMagneticPrismTilt(normX, normY, maxTiltDeg, magneticPullPx);

    targetRef.current = {
      rx: next.rotateX,
      ry: next.rotateY,
      tx: next.translateX,
      ty: next.translateY,
      gx: next.glareX,
      gy: next.glareY,
      go: showGlare ? next.glareOpacity : 0,
    };
    startLoop();
  };

  const handlePointerEnter = () => {
    if (magnetic) setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    targetRef.current = { rx: 0, ry: 0, tx: 0, ty: 0, gx: 50, gy: 50, go: 0 };
    startLoop();
  };

  const floatStyle = {
    '--orias-lev-amp': `${Math.max(0, amplitude)}px`,
    '--orias-lev-dur': `${Math.max(1.4, durationSec)}s`,
    '--orias-lev-delay': `${phaseDelaySec}s`,
    '--orias-lev-tilt': `${Math.min(1.6, Math.max(0, amplitude * 0.12))}deg`,
    animationPlayState: paused || hovered ? 'paused' : 'running',
  } as CSSProperties;

  return (
    <div
      ref={outerRef}
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`}
    >
      <div
        className={amplitude > 0 ? 'orias-levitate-float' : undefined}
        style={amplitude > 0 ? floatStyle : undefined}
      >
        <div
          ref={tiltLayerRef}
          className="relative will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {children}

          {magnetic && showGlare && (
            <div
              ref={glareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light z-10"
            />
          )}
        </div>
      </div>
    </div>
  );
}
