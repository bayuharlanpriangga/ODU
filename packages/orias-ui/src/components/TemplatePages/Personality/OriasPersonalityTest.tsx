import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  StarFourIcon,
} from '../../Cards/Dashboard/shared';
import { OriasPersonalityAnswerControl } from './OriasPersonalityControls';
import {
  OriasCrystalBallTrigger,
  OriasPersonalityCloudOrb,
} from './OriasPersonalityCloudOrb';
import {
  OriasCardConjureFx,
  OriasOrbSuctionFx,
} from './OriasPersonalityMagicFx';
import { OriasPersonalityRelicTurntable } from './OriasPersonalityRelicTurntable';
import { OriasProgress } from '../../Loading/OriasProgress';
import {
  ORIAS_DEFAULT_MBTI_DIMENSIONS,
  ORIAS_DEFAULT_MBTI_QUESTIONS,
  ORIAS_LIKERT_OPTIONS,
  computePersonalityScores,
  findNextUnansweredIndex,
  type OriasLikertValue,
  type OriasPersonalityAnswerStyle,
  type OriasPersonalityArchetype,
  type OriasPersonalityDimension,
  type OriasPersonalityQuestion,
  type OriasPersonalityResult,
} from '../../../lib/utils/TemplatePages/personalityTest';

export interface OriasSoulRevealTransitionProps {
  /** Optional computed personality result whose winning dimension codes spiral into the prism core */
  result?: OriasPersonalityResult;
  /** Transition duration in milliseconds (default 2250) */
  durationMs?: number;
  /** Optional final stage caption displayed right as the supernova peaks */
  finalLabel?: string;
  /** Called right as the supernova burst finishes so your app can open its own result page */
  onFinished: () => void;
  className?: string;
  testId?: string;
}

export interface OriasPersonalityTestProps {
  /** Initial unique answer style ('crystal-scale' | 'astral-compass' | 'elixir-meter') */
  answerStyle?: OriasPersonalityAnswerStyle;
  /** Let the user switch between all 3 unique answer styles via OriasDropDown (default true) */
  allowStyleSwitch?: boolean;
  /** Psychometric dimensions (defaults to 4 MBTI dimensions) */
  dimensions?: readonly OriasPersonalityDimension[];
  /** Question bank (defaults to 12 Indonesian MBTI statements) */
  questions?: readonly OriasPersonalityQuestion[];
  /** Optional custom archetype map overriding or extending the 16 built-in MBTI profiles */
  archetypes?: Record<string, OriasPersonalityArchetype>;
  /** Automatically glide to the next question shortly after answering (default true) */
  autoAdvance?: boolean;
  /** Duration of the dramatic Soul Resonance completion transition in ms (default 2250) */
  revealDurationMs?: number;
  /** Fired once the completion transition finishes so your app can navigate to its own result page */
  onComplete?: (result: OriasPersonalityResult) => void;
  /** Omit outer crystal card container when embedded inside another card/stage (default false) */
  frameless?: boolean;
  className?: string;
  testId?: string;
}

const FALLBACK_ORBS = [
  { code: '✦', color: '#5227CC' },
  { code: '✧', color: '#49A6F2' },
  { code: '✦', color: '#7C5AF0' },
  { code: '✧', color: '#FFD426' },
] as const;

/**
 * OriasSoulRevealTransition — Standalone 60fps Canvas "Crystal Soul Resonance" Completion Transition
 * Spirals the 4 winning dimension orbs into a central prism core, then erupts in a golden supernova
 * before handing off to your application's own result page via `onFinished`.
 */
export function OriasSoulRevealTransition({
  result,
  durationMs = 2250,
  finalLabel = '✦ Analisis Selesai · Membuka Hasil...',
  onFinished,
  className = '',
  testId = 'orias-personality-revealing',
}: OriasSoulRevealTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stageLabel, setStageLabel] = useState('Menyelaraskan 4 dimensi energimu...');
  const [progressPct, setProgressPct] = useState(0);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 420;
    const H = 310;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    const cx = W / 2;
    const cy = H / 2;
    const safeDur = Math.max(1200, Math.min(4500, durationMs));

    const sourceOrbs =
      result && result.dimensions.length > 0
        ? result.dimensions.slice(0, 4).map((d) => ({
            code: d.dominantCode,
            color: d.dominant === 'left' ? d.dimension.leftPole.color : d.dimension.rightPole.color,
          }))
        : [...FALLBACK_ORBS];

    const dimOrbs = sourceOrbs.map((orb, idx) => ({
      code: orb.code,
      color: orb.color,
      baseAngle: (idx / Math.max(1, sourceOrbs.length)) * Math.PI * 2,
      trail: [] as Array<{ x: number; y: number }>,
    }));

    const sparks = Array.from({ length: 42 }, (_, i) => ({
      angle: (i / 42) * Math.PI * 2 + (i % 5) * 0.25,
      radius: 36 + ((i * 29) % 120),
      speed: 1.1 + (i % 4) * 0.45,
      size: 1.8 + (i % 3) * 0.9,
      color: ['#5227CC', '#49A6F2', '#93D2FF', '#FFD426', '#7C5AF0'][i % 5],
    }));

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => onFinishedRef.current(), 350);
      return () => window.clearTimeout(quickTimer);
    }

    const startTs = performance.now();
    let rafId = 0;
    let done = false;

    const render = (now: number) => {
      const t = Math.min(1, (now - startTs) / safeDur);
      setProgressPct(Math.round(t * 100));

      if (t < 0.44) {
        setStageLabel('Menyelaraskan 4 dimensi energimu...');
      } else if (t < 0.8) {
        setStageLabel('Menempa inti kepribadian kristal...');
      } else {
        setStageLabel(finalLabel);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      const convergeT = Math.min(1, t / 0.78);
      const easeConverge = convergeT * convergeT * (3 - 2 * convergeT);
      const burstT = t > 0.78 ? (t - 0.78) / 0.22 : 0;

      // 1. Expanding Ambient Astral Halo
      const haloR = 128 + easeConverge * 26 + burstT * 60;
      const haloGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, haloR);
      haloGrad.addColorStop(0, `rgba(255, 212, 38, ${0.22 + easeConverge * 0.34})`);
      haloGrad.addColorStop(0.45, `rgba(124, 90, 240, ${0.18 + easeConverge * 0.16})`);
      haloGrad.addColorStop(0.8, 'rgba(73, 166, 242, 0.1)');
      haloGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
      ctx.fill();

      // 2. Twin Counter-Rotating Sacred Geometry Rings
      const ringScale = 1 - easeConverge * 0.28 + burstT * 0.55;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * Math.PI * 3.2);
      ctx.strokeStyle = 'rgba(82, 39, 204, 0.45)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 108 * ringScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-t * Math.PI * 4.5);
      ctx.strokeStyle = 'rgba(73, 166, 242, 0.55)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, 74 * ringScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 3. Swirling Stardust Sparks
      sparks.forEach((sp) => {
        const curA = sp.angle + t * (4.5 + sp.speed * 3.2);
        const curR =
          burstT > 0
            ? 14 + burstT * (145 + sp.radius * 0.5)
            : Math.max(12, sp.radius * (1 - easeConverge * 0.78));
        const sx = cx + Math.cos(curA) * curR;
        const sy = cy + Math.sin(curA) * curR * 0.84;

        ctx.beginPath();
        ctx.arc(sx, sy, sp.size * (1 + burstT * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = burstT > 0 ? Math.max(0, 1 - burstT) : 0.75;
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // 4. Four Orbiting Dimension Orbs Spiraling Into the Prism Core
      if (burstT < 0.35) {
        const orbAlpha = burstT > 0 ? 1 - burstT / 0.35 : 1;
        dimOrbs.forEach((orb) => {
          const orbR = Math.max(0, 114 * (1 - easeConverge));
          const orbAngle = orb.baseAngle + easeConverge * Math.PI * 4.2;
          const ox = cx + Math.cos(orbAngle) * orbR;
          const oy = cy + Math.sin(orbAngle) * orbR * 0.76;

          orb.trail.push({ x: ox, y: oy });
          if (orb.trail.length > 14) orb.trail.shift();

          if (orb.trail.length > 1) {
            for (let i = 1; i < orb.trail.length; i += 1) {
              const frac = i / orb.trail.length;
              ctx.beginPath();
              ctx.moveTo(orb.trail[i - 1].x, orb.trail[i - 1].y);
              ctx.lineTo(orb.trail[i].x, orb.trail[i].y);
              ctx.strokeStyle = orb.color;
              ctx.globalAlpha = frac * 0.65 * orbAlpha;
              ctx.lineWidth = frac * 6;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }

          ctx.save();
          ctx.globalAlpha = orbAlpha;
          ctx.shadowColor = orb.color;
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(ox, oy, 18, 0, Math.PI * 2);
          ctx.fillStyle = orb.color;
          ctx.fill();
          ctx.lineWidth = 2.4;
          ctx.strokeStyle = '#1A1429';
          ctx.stroke();

          ctx.shadowBlur = 0;
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '800 13px "Bricolage Grotesque", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(orb.code, ox, oy + 0.5);
          ctx.restore();
        });
      }

      // 5. Central Faceted Crystal Singularity Core
      const coreScale = 1 + easeConverge * 0.55 + Math.sin(burstT * Math.PI) * 0.65;
      const coreR = 26 * coreScale;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * Math.PI * 1.4);
      ctx.shadowColor = '#FFD426';
      ctx.shadowBlur = 22 + easeConverge * 18;
      ctx.beginPath();
      ctx.moveTo(0, -coreR);
      ctx.lineTo(coreR * 0.72, 0);
      ctx.lineTo(0, coreR);
      ctx.lineTo(-coreR * 0.72, 0);
      ctx.closePath();
      const cGrad = ctx.createLinearGradient(0, -coreR, 0, coreR);
      cGrad.addColorStop(0, '#FFFFFF');
      cGrad.addColorStop(0.5, '#FFD426');
      cGrad.addColorStop(1, '#7C5AF0');
      ctx.fillStyle = cGrad;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#1A1429';
      ctx.stroke();
      ctx.restore();

      // 6. Supernova Expanding Shockwaves & Radiant Flash
      if (burstT > 0) {
        const waveR = 20 + burstT * 195;
        const alpha = Math.max(0, 1 - burstT);
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.strokeStyle = '#FFD426';
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, waveR * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = '#49A6F2';
        ctx.globalAlpha = alpha * 0.85;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        const flash = Math.sin(burstT * Math.PI);
        const fGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 180);
        fGrad.addColorStop(0, `rgba(255, 255, 255, ${flash * 0.95})`);
        fGrad.addColorStop(0.5, `rgba(255, 212, 38, ${flash * 0.45})`);
        fGrad.addColorStop(1, 'rgba(255, 212, 38, 0)');
        ctx.fillStyle = fGrad;
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (t < 1) {
        rafId = window.requestAnimationFrame(render);
      } else if (!done) {
        done = true;
        onFinishedRef.current();
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [result, durationMs, finalLabel]);

  return (
    <div
      data-testid={testId}
      className={`relative flex flex-col items-center justify-center py-6 sm:py-10 text-center select-none ${className}`}
    >
      <div className="relative w-full max-w-[420px] h-[310px] flex items-center justify-center">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="w-full h-full block"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      <div className="w-full max-w-[260px] space-y-2.5 mt-2">
        <p className="font-display text-lg sm:text-xl font-extrabold text-[#1A1429]">
          {stageLabel}
        </p>
        <OriasProgress
          value={progressPct}
          tone="prism"
          size="sm"
          showValue={false}
          ariaLabel="Progres transisi hasil tes"
          testId={`${testId}-progress`}
        />
      </div>
    </div>
  );
}

interface OutgoingDeckCard {
  question: OriasPersonalityQuestion;
  answer?: OriasLikertValue;
  dir: 1 | -1;
  seq: number;
  orbDx: number;
  orbDy: number;
}

const DECK_NEXT_MS = 720;
const DECK_PREV_MS = 920;

/**
 * OriasPersonalityTest — Ultra-Clean Animated Tarot Deck + Crystal Ball 3D Cloud Orb + 60fps Soul Resonance Transition
 * Keeps psychometric dimensions completely hidden during testing (zero bias), hides question jumping inside
 * a playful top-left Crystal Ball that opens a rotatable Full-HD 3D Volumetric Cloud Sphere, and animates
 * full 2-card physical deck transitions (outgoing card peels off while incoming card rises from the deck).
 */
export function OriasPersonalityTest({
  answerStyle: initialStyle = 'crystal-scale',
  allowStyleSwitch = true,
  dimensions = ORIAS_DEFAULT_MBTI_DIMENSIONS,
  questions = ORIAS_DEFAULT_MBTI_QUESTIONS,
  archetypes,
  autoAdvance = true,
  revealDurationMs = 2250,
  onComplete,
  frameless = false,
  className = '',
  testId = 'orias-personality-test',
}: OriasPersonalityTestProps) {
  const [phase, setPhase] = useState<'testing' | 'revealing'>('testing');
  const [styleVariant, setStyleVariant] = useState<OriasPersonalityAnswerStyle>(initialStyle);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [furthestVisitedIndex, setFurthestVisitedIndex] = useState(0);
  const [deckTransition, setDeckTransition] = useState<{
    dir: 1 | -1;
    seq: number;
  }>({ dir: 1, seq: 0 });
  const [outgoingCard, setOutgoingCard] = useState<OutgoingDeckCard | null>(null);
  const [orbAbsorbSeq, setOrbAbsorbSeq] = useState(0);
  const [suctionSeq, setSuctionSeq] = useState(0);
  const [conjuringSeq, setConjuringSeq] = useState(0);
  const [cloudOrbOpen, setCloudOrbOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<string, OriasLikertValue>>({});
  const [pendingResult, setPendingResult] = useState<OriasPersonalityResult | null>(null);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLSpanElement | null>(null);
  const cardStageRef = useRef<HTMLDivElement | null>(null);
  const activeCardRef = useRef<HTMLDivElement | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const outgoingTimerRef = useRef<number | null>(null);
  const orbPulseTimerRef = useRef<number | null>(null);
  const conjureTimerRef = useRef<number | null>(null);
  const deckSeqRef = useRef(0);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const cancelAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  const transitionToQuestion = useCallback(
    (targetIdx: number, answerSnapshot?: Record<string, OriasLikertValue>) => {
      cancelAutoAdvance();
      const clamped = Math.max(0, Math.min(questions.length - 1, targetIdx));
      if (clamped === currentIndex) return;

      const dir: 1 | -1 = clamped > currentIndex ? 1 : -1;
      const prevQuestion = questions[currentIndex];
      const mapToUse = answerSnapshot ?? answersRef.current;

      // Measure exact center-to-center vector from the card into the Crystal Ball Orb!
      let orbDx = -240;
      let orbDy = -230;
      if (dir >= 0 && orbRef.current && cardStageRef.current) {
        const orbRect = orbRef.current.getBoundingClientRect();
        const cardRect = cardStageRef.current.getBoundingClientRect();
        orbDx = Math.round(
          orbRect.left + orbRect.width / 2 - (cardRect.left + cardRect.width / 2)
        );
        orbDy = Math.round(
          orbRect.top + orbRect.height / 2 - (cardRect.top + cardRect.height / 2)
        );
      }

      deckSeqRef.current += 1;
      const nextSeq = deckSeqRef.current;

      if (outgoingTimerRef.current !== null) {
        window.clearTimeout(outgoingTimerRef.current);
      }
      if (orbPulseTimerRef.current !== null) {
        window.clearTimeout(orbPulseTimerRef.current);
      }
      if (conjureTimerRef.current !== null) {
        window.clearTimeout(conjureTimerRef.current);
      }

      if (prevQuestion) {
        setOutgoingCard({
          question: prevQuestion,
          answer: mapToUse[prevQuestion.id],
          dir,
          seq: nextSeq,
          orbDx,
          orbDy,
        });
        outgoingTimerRef.current = window.setTimeout(() => {
          setOutgoingCard((cur) => (cur?.seq === nextSeq ? null : cur));
        }, (dir >= 0 ? DECK_NEXT_MS : DECK_PREV_MS) + 30);
      }

      if (dir >= 0) {
        setConjuringSeq(0);
        setSuctionSeq(nextSeq);
        // Trigger Crystal Ball absorption gulp & ripple right as the curved energy stream enters the orb!
        orbPulseTimerRef.current = window.setTimeout(() => {
          setOrbAbsorbSeq((s) => s + 1);
        }, 420);
      } else {
        setSuctionSeq(0);
        setConjuringSeq(nextSeq);
        conjureTimerRef.current = window.setTimeout(() => {
          setConjuringSeq((cur) => (cur === nextSeq ? 0 : cur));
        }, DECK_PREV_MS + 320);
      }

      setDeckTransition({ dir, seq: nextSeq });
      setCurrentIndex(clamped);
      setFurthestVisitedIndex((prev) => Math.max(prev, clamped));
    },
    [cancelAutoAdvance, currentIndex, questions]
  );

  useEffect(() => {
    setStyleVariant(initialStyle);
  }, [initialStyle]);

  useEffect(() => {
    return () => {
      cancelAutoAdvance();
      if (outgoingTimerRef.current !== null) {
        window.clearTimeout(outgoingTimerRef.current);
      }
      if (orbPulseTimerRef.current !== null) {
        window.clearTimeout(orbPulseTimerRef.current);
      }
      if (conjureTimerRef.current !== null) {
        window.clearTimeout(conjureTimerRef.current);
      }
    };
  }, [cancelAutoAdvance]);

  const currentQuestion = questions[currentIndex] ?? questions[0];
  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id] !== undefined).length,
    [questions, answers]
  );
  const allAnswered = answeredCount >= questions.length && questions.length > 0;
  const remainingBelowDeck = Math.max(0, questions.length - 1 - currentIndex);
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const beginReveal = useCallback(
    (snapshotAnswers: Record<string, OriasLikertValue>) => {
      cancelAutoAdvance();
      setCloudOrbOpen(false);
      const computed = computePersonalityScores(
        dimensions,
        questions,
        snapshotAnswers,
        archetypes
      );
      setPendingResult(computed);
      setPhase('revealing');
    },
    [cancelAutoAdvance, dimensions, questions, archetypes]
  );

  const handleRevealFinished = useCallback(() => {
    if (pendingResult) {
      onComplete?.(pendingResult);
    }
    setPhase('testing');
  }, [pendingResult, onComplete]);

  const handleAnswer = useCallback(
    (val: OriasLikertValue) => {
      if (!currentQuestion) return;
      cancelAutoAdvance();

      const nextAnswers = { ...answers, [currentQuestion.id]: val };
      setAnswers(nextAnswers);

      if (autoAdvance) {
        const nextSequential = currentIndex + 1;
        const targetIdx =
          nextSequential < questions.length && nextAnswers[questions[nextSequential].id] === undefined
            ? nextSequential
            : findNextUnansweredIndex(questions, nextAnswers, currentIndex);

        if (targetIdx !== -1 && targetIdx !== currentIndex) {
          autoAdvanceTimerRef.current = window.setTimeout(() => {
            transitionToQuestion(targetIdx, nextAnswers);
          }, 500);
        }
      }
    },
    [currentQuestion, cancelAutoAdvance, answers, autoAdvance, currentIndex, questions, transitionToQuestion]
  );

  // Keyboard shortcuts: 1..7 to answer, Left/Right arrows to draw prev/next deck card
  useEffect(() => {
    if (phase !== 'testing' || cloudOrbOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' && currentIndex < questions.length - 1) {
        e.preventDefault();
        transitionToQuestion(currentIndex + 1);
        return;
      }
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        e.preventDefault();
        transitionToQuestion(currentIndex - 1);
        return;
      }
      const opt = ORIAS_LIKERT_OPTIONS.find((o) => o.keyHint === e.key);
      if (opt) {
        e.preventDefault();
        handleAnswer(opt.value);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, cloudOrbOpen, currentIndex, questions.length, transitionToQuestion, handleAnswer]);

  const hasAnimated = deckTransition.seq > 0;
  const incomingAnimClass = !hasAnimated
    ? ''
    : deckTransition.dir >= 0
      ? 'orias-deck-enter-from-stack'
      : 'orias-deck-conjure-settle';
  const outgoingAnimClass =
    outgoingCard && outgoingCard.dir >= 0
      ? 'orias-deck-absorb-into-orb'
      : 'orias-deck-magic-dissolve';

  return (
    <div
      data-testid={testId}
      data-phase={phase}
      className={`relative ${
        frameless
          ? ''
          : 'rounded-[28px] border-[1.5px] border-[#DCE6F7] bg-gradient-to-br from-[#FFFFFF] via-[#FAF8FF] to-[#F1F7FF] p-5 sm:p-8 shadow-[0_8px_0_rgba(147,210,255,0.38),0_26px_54px_-24px_rgba(82,39,204,0.24)] overflow-visible'
      } ${className}`}
    >
      {/* Subtle Decorative Ambient Corner Glows */}
      {!frameless && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[28px] overflow-hidden"
        >
          <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full blur-3xl bg-[#93D2FF]/25" />
          <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full blur-3xl bg-[#7C5AF0]/18" />
        </div>
      )}

      <div className="relative z-10">
        {/* ============================================================
            PHASE 1: ULTRA-CLEAN DECK + CRYSTAL BALL 3D CLOUD ORB
           ============================================================ */}
        {phase === 'testing' && currentQuestion && (
          <div ref={arenaRef} className="relative max-w-[700px] mx-auto space-y-5">
            {/* 60fps Luminous Energy Ribbons & Spiral Stardust Stream Sucked Into Crystal Ball (Next) */}
            {suctionSeq > 0 && (
              <OriasOrbSuctionFx
                key={`suction-${suctionSeq}`}
                seq={suctionSeq}
                arenaRef={arenaRef}
                orbRef={orbRef}
                cardStageRef={cardStageRef}
                durationMs={760}
                onFinished={() => setSuctionSeq((cur) => (cur === suctionSeq ? 0 : cur))}
              />
            )}
            {/* Clean Top Bar: Playful Crystal Ball Trigger (Left) + 1-Click Relic Switcher (Right) */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <OriasCrystalBallTrigger
                currentIndex={currentIndex}
                totalQuestions={questions.length}
                answeredCount={answeredCount}
                allAnswered={allAnswered}
                isOpen={cloudOrbOpen}
                orbRef={orbRef}
                absorbSeq={orbAbsorbSeq}
                onClick={() => {
                  cancelAutoAdvance();
                  setCloudOrbOpen(true);
                }}
                testId={`${testId}-crystal-ball`}
              />

              {/* 3D RPG Character-Select Turntable Relic Carousel (Exact 3D Miniature Twins of All 3 Instruments!) */}
              {allowStyleSwitch && (
                <OriasPersonalityRelicTurntable
                  value={styleVariant}
                  onChange={setStyleVariant}
                  testId={`${testId}-style-switcher`}
                />
              )}
            </div>

            {/* ============================================================
                TRUE ANIMATED 2-CARD ORIAS PRISM DECK STAGE
               ============================================================ */}
            <div
              className="relative pb-4"
              style={{ perspective: '1200px' }}
            >
              {/* Neat Silver-Lavender Prism Deck Stack Edges Underneath */}
              {remainingBelowDeck >= 2 && (
                <div
                  aria-hidden="true"
                  style={{
                    background: ORIAS_DASHBOARD_SHELL.dormantRim,
                    boxShadow: ORIAS_DASHBOARD_SHELL.dormantShadow,
                  }}
                  className="pointer-events-none absolute inset-x-7 sm:inset-x-9 bottom-0 h-14 rounded-b-[26px] p-[1.5px] opacity-80 transition-all duration-300"
                >
                  <div className="w-full h-full rounded-b-[24.5px] bg-gradient-to-b from-[#F7F4FF] to-[#F3F6FF]" />
                </div>
              )}
              {remainingBelowDeck >= 1 && (
                <div
                  aria-hidden="true"
                  style={{
                    background: ORIAS_DASHBOARD_SHELL.dormantRim,
                    boxShadow: ORIAS_DASHBOARD_SHELL.dormantShadow,
                  }}
                  className="pointer-events-none absolute inset-x-3.5 sm:inset-x-4.5 bottom-2 h-14 rounded-b-[26px] p-[1.5px] opacity-95 transition-all duration-300"
                >
                  <div className="w-full h-full rounded-b-[24.5px] bg-gradient-to-b from-[#FBF9FF] to-[#F7FAFF]" />
                </div>
              )}

              {/* Active Card Container (Relative) + Simultaneous Outgoing Card Overlay (Absolute) */}
              <div ref={cardStageRef} className="relative">
                {/* Outgoing Card: Sucked Into Crystal Ball Orb (Next) or Softly Dissolves in Mist (Prev) */}
                {outgoingCard && (
                  <div
                    key={`outgoing-${outgoingCard.seq}`}
                    aria-hidden="true"
                    data-testid={`${testId}-outgoing-card`}
                    style={
                      {
                        background: ORIAS_DASHBOARD_SHELL.rim,
                        boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
                        '--orb-dx': `${outgoingCard.orbDx}px`,
                        '--orb-dy': `${outgoingCard.orbDy}px`,
                      } as CSSProperties
                    }
                    className={`pointer-events-none absolute inset-0 rounded-[26px] p-[2px] overflow-hidden ${
                      outgoingCard.dir >= 0 ? 'z-30' : 'z-10'
                    } ${outgoingAnimClass}`}
                  >
                    <div
                      style={{ background: ORIAS_DASHBOARD_SHELL.surfaceMelt }}
                      className="relative h-full rounded-[inherit] p-5 sm:p-8 overflow-hidden space-y-6"
                    >
                      <div className="relative z-10 text-center pt-1">
                        <h3 className="font-display text-lg sm:text-[21px] font-extrabold text-[#1A1429] leading-snug max-w-[560px] mx-auto">
                          “{outgoingCard.question.prompt}”
                        </h3>
                      </div>
                      <div className="relative z-10 opacity-90">
                        <OriasPersonalityAnswerControl
                          styleVariant={styleVariant}
                          value={outgoingCard.answer}
                          onChange={() => {}}
                          disabled
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Active Front Question Card: Rises from Deck (Next) or Weaves Out of Stars Corner-to-Corner (Prev) */}
                <div
                  ref={activeCardRef}
                  key={`active-${currentQuestion.id}-${deckTransition.seq}`}
                  data-testid={`${testId}-question-card`}
                  style={{
                    background: ORIAS_DASHBOARD_SHELL.rim,
                    boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
                  }}
                  className={`relative rounded-[26px] p-[2px] ${
                    outgoingCard && outgoingCard.dir < 0 ? 'z-30' : 'z-20'
                  } ${incomingAnimClass}`}
                >
                  <div
                    style={{ background: ORIAS_DASHBOARD_SHELL.surfaceMelt }}
                    className="relative rounded-[24px] p-6 sm:p-8 overflow-hidden space-y-7"
                  >
                    {/* Subtle Soft Purple-Silver Atmospheric Glow (Harmonious With Side Nav — Zero Flat Blue Flood!) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -left-16 w-52 h-52 rounded-full blur-3xl bg-[#6A3EE6]/8"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -right-16 w-52 h-52 rounded-full blur-3xl bg-[#FFD426]/10"
                    />

                    {/* Subtle Playful Orias Dashboard Cloud & Twin Sparkle Flourish in Top-Right */}
                    <svg
                      width="68"
                      height="30"
                      viewBox="0 0 68 30"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-4 opacity-85"
                    >
                      <DashboardCloudCharm x={6} y={4} scale={0.78} opacity={0.85} />
                      <g transform="translate(50 1)">
                        <path
                          d="M7 0.8 Q8.4 5.6 13.2 7 Q8.4 8.4 7 13.2 Q5.6 8.4 0.8 7 Q5.6 5.6 7 0.8 Z"
                          fill="#FFD426"
                          stroke="#D99B00"
                          strokeWidth="0.85"
                        />
                      </g>
                    </svg>

                    {/* Pure Blind Question Statement */}
                    <div className="relative z-10 text-center pt-1">
                      <h3 className="font-display text-lg sm:text-[21px] font-extrabold text-[#1A1429] leading-snug max-w-[560px] mx-auto">
                        “{currentQuestion.prompt}”
                      </h3>
                    </div>

                    {/* Active Unique Psychometric Answer Control (Smooth Prism Morph When Switching Relic!) */}
                    <div key={styleVariant} className="orias-instrument-morph relative z-10 pb-1">
                      <OriasPersonalityAnswerControl
                        styleVariant={styleVariant}
                        value={currentAnswer}
                        onChange={handleAnswer}
                        testId={`${testId}-control`}
                      />
                    </div>
                  </div>
                </div>

                {/* 60fps Starlight Wave Weaving the Card Corner-to-Corner (Sibling Above Card So Stars Never Clip!) */}
                {conjuringSeq > 0 && conjuringSeq === deckTransition.seq && (
                  <OriasCardConjureFx
                    key={`conjure-fx-${conjuringSeq}`}
                    seq={conjuringSeq}
                    targetCardRef={activeCardRef}
                    revealDurationMs={880}
                    onFinished={() => setConjuringSeq((cur) => (cur === conjuringSeq ? 0 : cur))}
                  />
                )}
              </div>
            </div>

            {/* Radiant Prism Finish Button — Appears Cleanly ONLY Once All Questions Are Answered */}
            {allAnswered && (
              <div className="flex justify-center pt-1 orias-scrying-manifest">
                <button
                  type="button"
                  data-testid={`${testId}-finish-btn`}
                  onClick={() => beginReveal(answers)}
                  style={{
                    background: ORIAS_DASHBOARD_SHELL.rim,
                    boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
                  }}
                  className="rounded-full p-[2px] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F6F0FF] via-white to-[#FFF4BE] px-6 py-2.5 font-display text-sm font-extrabold text-[#3B1899]">
                    <StarFourIcon size={13} fill="#FFD426" stroke="#D99B00" />
                    <span>Buka Hasil Tes</span>
                    <StarFourIcon size={13} fill="#FFD426" stroke="#D99B00" />
                  </span>
                </button>
              </div>
            )}

            {/* Full-HD 3D Rotatable Volumetric Cloud Orb Modal (Summoned by Crystal Ball) */}
            <OriasPersonalityCloudOrb
              open={cloudOrbOpen}
              questions={questions}
              currentIndex={currentIndex}
              answers={answers}
              furthestVisitedIndex={furthestVisitedIndex}
              allAnswered={allAnswered}
              answeredCount={answeredCount}
              onJump={(idx) => transitionToQuestion(idx)}
              onFinish={() => beginReveal(answers)}
              onClose={() => setCloudOrbOpen(false)}
              testId={`${testId}-cloud-orb`}
            />
          </div>
        )}

        {/* ============================================================
            PHASE 2: 60FPS SOUL RESONANCE COMPLETION TRANSITION
           ============================================================ */}
        {phase === 'revealing' && (
          <OriasSoulRevealTransition
            result={pendingResult ?? undefined}
            durationMs={revealDurationMs}
            onFinished={handleRevealFinished}
          />
        )}
      </div>
    </div>
  );
}
