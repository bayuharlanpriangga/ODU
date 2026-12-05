import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import {
  MBTI_GROUP_META,
  ORIAS_MBTI_BY_CODE,
  type OriasMbtiCode,
} from '../../../lib/catalogs/Typology/typology';
import {
  sanitizeSvgUid,
  type OriasMbtiStageSurface,
} from '../../../lib/utils/Typology/mbtiArt';
import {
  MBTI_EMOTE_DURATION_MS,
  advanceRigState,
  createRigState,
  evaluateFluidRigVars,
  triggerRigAction,
} from '../../../lib/physics/Typology/mbtiRig';
import { IntjArt } from './Analyst/IntjArt';
import { IntpArt } from './Analyst/IntpArt';
import { EntjArt } from './Analyst/EntjArt';
import { EntpArt } from './Analyst/EntpArt';
import { InfjArt } from './Diplomat/InfjArt';
import { InfpArt } from './Diplomat/InfpArt';
import { EnfjArt } from './Diplomat/EnfjArt';
import { EnfpArt } from './Diplomat/EnfpArt';
import { IstjArt } from './Sentinel/IstjArt';
import { IsfjArt } from './Sentinel/IsfjArt';
import { EstjArt } from './Sentinel/EstjArt';
import { EsfjArt } from './Sentinel/EsfjArt';
import { IstpArt } from './Explorer/IstpArt';
import { IsfpArt } from './Explorer/IsfpArt';
import { EstpArt } from './Explorer/EstpArt';
import { EsfpArt } from './Explorer/EsfpArt';

export interface OriasMbtiArtworkProps {
  /** MBTI character code (all 16 handcrafted fluid-rigged Orias characters) */
  type: OriasMbtiCode;
  /** Accessible title for screen readers */
  title?: string;
  /** Optional additional className on the root SVG */
  className?: string;
}

/**
 * Handcrafted articulated Orias Crystal Storybook Vector SVG illustration (viewBox 320x380).
 * Driven by unified GPU-composited `--bone-*` CSS variables for silky, zero-snap 60fps
 * character animation (idle breathing, smooth hover choreography, and signature flourish).
 */
export function OriasMbtiArtwork({
  type,
  title,
  className = '',
}: OriasMbtiArtworkProps) {
  const rawId = useId();
  const uid = `orias-mbti-${type.toLowerCase()}-${sanitizeSvgUid(rawId)}`;
  const profile = ORIAS_MBTI_BY_CODE[type];
  const accessibleLabel = title ?? `${profile.code} — ${profile.titleId}`;

  return (
    <svg
      viewBox="0 0 320 380"
      role="img"
      aria-label={accessibleLabel}
      className={`block select-none overflow-visible ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {type === 'INTJ' && <IntjArt uid={uid} />}
      {type === 'INTP' && <IntpArt uid={uid} />}
      {type === 'ENTJ' && <EntjArt uid={uid} />}
      {type === 'ENTP' && <EntpArt uid={uid} />}
      {type === 'INFJ' && <InfjArt uid={uid} />}
      {type === 'INFP' && <InfpArt uid={uid} />}
      {type === 'ENFJ' && <EnfjArt uid={uid} />}
      {type === 'ENFP' && <EnfpArt uid={uid} />}
      {type === 'ISTJ' && <IstjArt uid={uid} />}
      {type === 'ISFJ' && <IsfjArt uid={uid} />}
      {type === 'ESTJ' && <EstjArt uid={uid} />}
      {type === 'ESFJ' && <EsfjArt uid={uid} />}
      {type === 'ISTP' && <IstpArt uid={uid} />}
      {type === 'ISFP' && <IsfpArt uid={uid} />}
      {type === 'ESTP' && <EstpArt uid={uid} />}
      {type === 'ESFP' && <EsfpArt uid={uid} />}
    </svg>
  );
}

export interface OriasMbtiStageProps {
  /** MBTI code (all 16 types supported) */
  type: OriasMbtiCode;
  /** Stage height in px */
  height?: number;
  /** Surface aesthetic: soft porcelain light or luminous Orias crystal prism */
  surface?: OriasMbtiStageSurface;
  /** Enable full interactive mode (continuous idle breathing, smooth hover choreography & click flourish) */
  interactive?: boolean;
  /** When interactive=false (e.g. gallery card), still awaken smooth choreography on pointer hover */
  animateOnHover?: boolean;
  /** Show corner group badge (e.g. "ESTP · Kuning") */
  showBadge?: boolean;
  /** Optional external counter that triggers the signature flourish when incremented */
  emoteTrigger?: number;
  /** Optional click callback when interactive flourish triggers */
  onEmote?: () => void;
  /** Optional className */
  className?: string;
  /** Optional test ID */
  testId?: string;
}

const SOFT_SHIMMER_VECTORS = [
  { dx: -54, dy: -66, rot: -28, size: 12, delay: 60 },
  { dx: 58, dy: -60, rot: 34, size: 11, delay: 120 },
  { dx: -68, dy: -16, rot: -40, size: 9, delay: 180 },
  { dx: 70, dy: -20, rot: 38, size: 9, delay: 220 },
] as const;

/**
 * Interactive Orias Vector Studio Stage for all 16 Fluidly-Rigged MBTI Characters.
 * Runs a unified 60fps continuous skeletal rig engine (zero React re-renders per frame,
 * zero abrupt CSS keyframe snaps, zero 3D card wobble):
 * - Calm organic breathing & blinking at rest
 * - Smoothly eases into full character choreography on hover (16Personalities-grade flow)
 * - Gracefully swells into a signature action flourish on click, then blends smoothly back
 */
export function OriasMbtiStage({
  type,
  height = 380,
  surface = 'light',
  interactive = true,
  animateOnHover = true,
  showBadge = false,
  emoteTrigger = 0,
  onEmote,
  className = '',
  testId,
}: OriasMbtiStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rigHostRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const rigStateRef = useRef(createRigState());
  const inputRef = useRef({
    hovered: false,
    targetX: 0,
    targetY: 0,
  });
  const rafRef = useRef<number>(0);
  const lastTsRef = useRef<number>(0);
  const actionTimeoutRef = useRef<number | null>(null);
  const lastExternalTriggerRef = useRef(emoteTrigger);

  const [emoteActive, setEmoteActive] = useState(false);
  const [hoveredAttr, setHoveredAttr] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const profile = ORIAS_MBTI_BY_CODE[type];
  const groupMeta = MBTI_GROUP_META[profile.group];

  const applyVarsToDom = useCallback(() => {
    const host = rigHostRef.current;
    if (!host) return;
    const vars = evaluateFluidRigVars(type, rigStateRef.current);
    for (const [k, v] of Object.entries(vars)) {
      host.style.setProperty(k, v);
    }
  }, [type]);

  const startRigLoop = useCallback(() => {
    if (rafRef.current) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      if (typeof document !== 'undefined' && document.hidden) {
        lastTsRef.current = now;
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }

      const dt = (now - lastTsRef.current) / 1000;
      lastTsRef.current = now;

      const inp = inputRef.current;
      advanceRigState(rigStateRef.current, {
        hovered: inp.hovered,
        targetX: inp.targetX,
        targetY: inp.targetY,
        dt,
      });

      applyVarsToDom();

      // In card mode (interactive=false), stop rAF automatically once settled after pointerleave
      const s = rigStateRef.current;
      if (
        !interactive &&
        !inp.hovered &&
        s.hoverEnergy < 0.004 &&
        s.actionEnergy < 0.004 &&
        Math.abs(s.ptrX) < 0.004 &&
        Math.abs(s.ptrY) < 0.004
      ) {
        s.hoverEnergy = 0;
        s.actionEnergy = 0;
        s.ptrX = 0;
        s.ptrY = 0;
        applyVarsToDom();
        rafRef.current = 0;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyVarsToDom, interactive]);

  // Keep continuous calm idle loop running in spotlight interactive mode; clean up on unmount/type change
  useEffect(() => {
    rigStateRef.current = createRigState();
    applyVarsToDom();

    if (interactive) {
      startRigLoop();
    }

    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      if (actionTimeoutRef.current !== null) {
        window.clearTimeout(actionTimeoutRef.current);
        actionTimeoutRef.current = null;
      }
    };
  }, [type, interactive, startRigLoop, applyVarsToDom]);

  const playFlourish = useCallback(
    (notify = true) => {
      if (!interactive) return;
      triggerRigAction(rigStateRef.current);
      startRigLoop();

      setEmoteActive(true);
      setBurstKey((k) => k + 1);

      if (actionTimeoutRef.current !== null) {
        window.clearTimeout(actionTimeoutRef.current);
      }
      actionTimeoutRef.current = window.setTimeout(() => {
        setEmoteActive(false);
        actionTimeoutRef.current = null;
      }, MBTI_EMOTE_DURATION_MS);

      if (notify) {
        onEmote?.();
      }
    },
    [interactive, onEmote, startRigLoop]
  );

  // Trigger flourish when parent increments emoteTrigger (e.g. "Aksi: Swagger" button)
  useEffect(() => {
    if (emoteTrigger !== lastExternalTriggerRef.current) {
      lastExternalTriggerRef.current = emoteTrigger;
      playFlourish(false);
    }
  }, [emoteTrigger, playFlourish]);

  const canTrackPointer = interactive || animateOnHover;

  const handlePointerEnter = () => {
    if (!canTrackPointer) return;
    inputRef.current.hovered = true;
    setHoveredAttr(true);
    startRigLoop();
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canTrackPointer || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    inputRef.current.hovered = true;
    inputRef.current.targetX = Math.max(-1, Math.min(1, px * 2 - 1));
    inputRef.current.targetY = Math.max(-1, Math.min(1, py * 2 - 1));
    startRigLoop();

    if (interactive && glareRef.current) {
      glareRef.current.style.opacity = '0.38';
      glareRef.current.style.background = `radial-gradient(circle 240px at ${Math.round(px * 100)}% ${Math.round(py * 100)}%, rgba(255,255,255,0.78) 0%, rgba(255,212,38,0.08) 45%, transparent 74%)`;
    }
  };

  const handlePointerLeave = () => {
    if (!canTrackPointer) return;
    inputRef.current.hovered = false;
    inputRef.current.targetX = 0;
    inputRef.current.targetY = 0;
    setHoveredAttr(false);
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  const stageBgStyle: CSSProperties =
    surface === 'prism'
      ? {
          height,
          borderColor: groupMeta.borderHex,
          backgroundImage: `radial-gradient(circle at 20% 18%, rgba(255,255,255,0.92) 0%, transparent 45%), radial-gradient(circle at 82% 84%, ${groupMeta.borderHex}66 0%, transparent 52%), linear-gradient(150deg, #FFFFFF 0%, ${groupMeta.softBgHex} 52%, #EEF6FF 100%)`,
        }
      : {
          height,
          borderColor: groupMeta.borderHex,
          backgroundImage: `radial-gradient(circle at 50% 34%, #FFFFFF 0%, ${groupMeta.softBgHex} 78%, ${groupMeta.softBgHex} 100%)`,
        };

  const innerStage = (
    <>
      {surface === 'prism' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: `linear-gradient(to right, ${groupMeta.primaryHex}18 1px, transparent 1px), linear-gradient(to bottom, ${groupMeta.primaryHex}18 1px, transparent 1px)`,
            backgroundSize: '26px 26px',
            maskImage:
              'radial-gradient(ellipse 80% 78% at 50% 48%, #000 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 78% at 50% 48%, #000 35%, transparent 100%)',
          }}
        />
      )}

      {interactive && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{ opacity: 0 }}
        />
      )}

      {showBadge && (
        <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] font-mono text-[11px] font-bold border shadow-[0_3px_10px_-4px_rgba(26,20,41,0.16)] bg-white/92 backdrop-blur-xs"
            style={{
              borderColor: groupMeta.borderHex,
              color: groupMeta.inkHex,
            }}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: groupMeta.primaryHex }}
            />
            {profile.code}
          </span>
        </div>
      )}

      {interactive && burstKey > 0 && (
        <div
          key={`burst-${burstKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
        >
          {SOFT_SHIMMER_VECTORS.map((spark, idx) => (
            <svg
              key={idx}
              width={spark.size}
              height={spark.size}
              viewBox="0 0 24 24"
              className="orias-mbti-spark-burst absolute"
              style={
                {
                  '--mdx': `${spark.dx}px`,
                  '--mdy': `${spark.dy}px`,
                  '--mrot': `${spark.rot}deg`,
                  animationDelay: `${spark.delay}ms`,
                } as CSSProperties
              }
            >
              <path
                d="M12 2 L14.8 9.2 L22 12 L14.8 14.8 L12 22 L9.2 14.8 L2 12 L9.2 9.2 Z"
                fill={idx % 2 === 0 ? '#FFD426' : groupMeta.primaryHex}
                stroke="#1A1429"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          ))}
        </div>
      )}

      {/* Grounded 2D Vector Fluid Skeletal Rig Host (Zero Wobbly Card Tilt) */}
      <div
        ref={rigHostRef}
        className="relative z-10 flex items-center justify-center w-full h-full px-3 pt-4 pb-2"
      >
        <OriasMbtiArtwork
          type={type}
          title={`${profile.code} — ${profile.titleId}`}
          className="h-full w-auto max-w-full drop-shadow-[0_10px_18px_rgba(26,20,41,0.1)]"
        />
      </div>
    </>
  );

  if (interactive) {
    return (
      <div
        ref={containerRef}
        data-testid={testId}
        data-emote-active={emoteActive ? 'true' : 'false'}
        data-hover-active={hoveredAttr ? 'true' : 'false'}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={stageBgStyle}
        className={`relative overflow-hidden rounded-[20px] border select-none ${className}`}
      >
        <button
          type="button"
          onClick={() => playFlourish(true)}
          aria-label={`Interaksi karakter ${profile.code} ${profile.titleId}`}
          className="relative block w-full h-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5227CC]"
        >
          {innerStage}
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      data-hover-active={hoveredAttr ? 'true' : 'false'}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={stageBgStyle}
      className={`relative overflow-hidden rounded-[16px] border select-none ${className}`}
    >
      {innerStage}
    </div>
  );
}
