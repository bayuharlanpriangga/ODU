import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasDropDown, type OriasDropDownOption } from '../Dropdown/OriasDropDown';
import { OriasPersonalityAnswerControl } from './OriasPersonalityControls';
import { OriasProgress } from '../Loading/OriasProgress';
import {
  ORIAS_DEFAULT_MBTI_DIMENSIONS,
  ORIAS_DEFAULT_MBTI_QUESTIONS,
  ORIAS_LIKERT_OPTIONS,
  computePersonalityScores,
  type OriasLikertValue,
  type OriasPersonalityAnswerStyle,
  type OriasPersonalityArchetype,
  type OriasPersonalityDimension,
  type OriasPersonalityQuestion,
  type OriasPersonalityResult,
} from '../../lib/utils/TemplatePages/personalityTest';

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

const STYLE_DROPDOWN_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'crystal-scale', label: 'Neraca Kristal' },
  { value: 'astral-compass', label: 'Kompas Astral' },
  { value: 'elixir-meter', label: 'Ramuan Sihir' },
];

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

/**
 * OriasPersonalityTest — Personality Test Input Arena + 60fps Soul Resonance Completion Transition
 * Uses official Orias UI primitives (`OriasDropDown`, `OriasProgress`, `OriasButton`), 3 unique
 * psychometric answer styles (`crystal-scale`, `astral-compass`, `elixir-meter`), keyboard 1–7 shortcuts,
 * and hands off directly to your own result page via `onComplete(result)` right after the transition finishes.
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
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<Record<string, OriasLikertValue>>({});
  const [pendingResult, setPendingResult] = useState<OriasPersonalityResult | null>(null);
  const [questionGridOpen, setQuestionGridOpen] = useState(false);

  const autoAdvanceTimerRef = useRef<number | null>(null);

  const jumpToQuestion = useCallback(
    (targetIdx: number) => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
        autoAdvanceTimerRef.current = null;
      }
      const clamped = Math.max(0, Math.min(questions.length - 1, targetIdx));
      if (clamped !== currentIndex) {
        setSlideDir(clamped > currentIndex ? 1 : -1);
        setCurrentIndex(clamped);
      }
      setQuestionGridOpen(false);
    },
    [currentIndex, questions.length]
  );

  const firstUnansweredIndex = useMemo(
    () => questions.findIndex((q) => answers[q.id] === undefined),
    [questions, answers]
  );

  useEffect(() => {
    setStyleVariant(initialStyle);
  }, [initialStyle]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, []);

  const currentQuestion = questions[currentIndex] ?? questions[0];
  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id] !== undefined).length,
    [questions, answers]
  );
  const progressRatio = questions.length > 0 ? answeredCount / questions.length : 0;
  const progressPct = Math.round(progressRatio * 100);
  const allAnswered = answeredCount >= questions.length && questions.length > 0;
  const isLastQuestion = currentIndex === questions.length - 1;

  const progressMilestones = useMemo(
    () =>
      dimensions.slice(0, 4).map((dim, idx, arr) => ({
        value: Math.round(((idx + 1) / Math.max(1, arr.length)) * 100),
        label: dim.name,
      })),
    [dimensions]
  );

  const beginReveal = useCallback(
    (snapshotAnswers: Record<string, OriasLikertValue>) => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
        autoAdvanceTimerRef.current = null;
      }
      const computed = computePersonalityScores(
        dimensions,
        questions,
        snapshotAnswers,
        archetypes
      );
      setPendingResult(computed);
      setPhase('revealing');
    },
    [dimensions, questions, archetypes]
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
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
        autoAdvanceTimerRef.current = null;
      }

      const nextAnswers = { ...answers, [currentQuestion.id]: val };
      setAnswers(nextAnswers);

      if (autoAdvance && !isLastQuestion) {
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          setSlideDir(1);
          setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
        }, 420);
      }
    },
    [currentQuestion, answers, autoAdvance, isLastQuestion, questions.length]
  );

  // Keyboard shortcuts 1..7 during active testing
  useEffect(() => {
    if (phase !== 'testing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const opt = ORIAS_LIKERT_OPTIONS.find((o) => o.keyHint === e.key);
      if (opt) {
        e.preventDefault();
        handleAnswer(opt.value);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handleAnswer]);

  const checkpointEncouragement =
    progressRatio >= 0.75
      ? 'Sedikit lagi menuju akhir tes!'
      : progressRatio >= 0.5
        ? 'Setengah perjalanan sudah terlewati.'
        : progressRatio >= 0.25
          ? 'Pola jawabanmu mulai terbentuk...'
          : 'Jawab jujur sesuai naluri pertamamu.';

  return (
    <div
      data-testid={testId}
      data-phase={phase}
      className={`relative ${
        frameless
          ? ''
          : 'rounded-[28px] border-[1.5px] border-[#DCE6F7] bg-gradient-to-br from-[#FFFFFF] via-[#FAF8FF] to-[#F1F7FF] p-5 sm:p-8 shadow-[0_8px_0_rgba(147,210,255,0.38),0_26px_54px_-24px_rgba(82,39,204,0.24)] overflow-hidden'
      } ${className}`}
    >
      {/* Subtle Decorative Ambient Corner Glows */}
      {!frameless && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full blur-3xl bg-[#93D2FF]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full blur-3xl bg-[#7C5AF0]/18"
          />
        </>
      )}

      <div className="relative z-10">
        {/* ============================================================
            PHASE 1: TEST INPUT ARENA
           ============================================================ */}
        {phase === 'testing' && currentQuestion && (
          <div className="max-w-[680px] mx-auto space-y-6">
            {/* Header Row: Clickable Question Counter (Opens Jump Grid) + OriasDropDown Style Switcher + OriasProgress */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setQuestionGridOpen((v) => !v)}
                    aria-expanded={questionGridOpen}
                    aria-label={`Peta lompat soal — saat ini Soal ${currentIndex + 1} dari ${questions.length}`}
                    data-testid={`${testId}-jump-trigger`}
                    className={`group inline-flex items-center gap-2 rounded-full border-[1.5px] px-3 py-1 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] ${
                      questionGridOpen
                        ? 'border-[#5227CC] bg-gradient-to-r from-[#5227CC] to-[#49A6F2] text-white shadow-[0_3px_0_#31128A]'
                        : 'border-[#D4C5FC] bg-white/95 text-[#1A1429] shadow-[0_3px_0_rgba(147,210,255,0.52)] hover:-translate-y-0.5 hover:border-[#7C5AF0]'
                    }`}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className={questionGridOpen ? 'text-[#FFD426]' : 'text-[#5227CC]'}
                    >
                      <rect x="1.5" y="1.5" width="3.5" height="3.5" rx="1" fill="currentColor" />
                      <rect x="6.25" y="1.5" width="3.5" height="3.5" rx="1" fill="currentColor" />
                      <rect x="11" y="1.5" width="3.5" height="3.5" rx="1" fill="currentColor" />
                      <rect x="1.5" y="6.25" width="3.5" height="3.5" rx="1" fill="currentColor" />
                      <rect x="6.25" y="6.25" width="3.5" height="3.5" rx="1" fill="currentColor" />
                      <rect x="11" y="6.25" width="3.5" height="3.5" rx="1" fill="currentColor" />
                      <rect x="1.5" y="11" width="3.5" height="3.5" rx="1" fill="currentColor" />
                      <rect x="6.25" y="11" width="3.5" height="3.5" rx="1" fill="currentColor" />
                      <rect x="11" y="11" width="3.5" height="3.5" rx="1" fill="currentColor" />
                    </svg>
                    <span className="font-display text-xs sm:text-sm font-extrabold tabular-nums">
                      Soal {currentIndex + 1} / {questions.length}
                    </span>
                    <span
                      className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        questionGridOpen
                          ? 'bg-white/20 text-[#FFF4B8]'
                          : 'bg-[#F3EEFF] text-[#5227CC]'
                      }`}
                    >
                      Peta
                    </span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        questionGridOpen ? 'rotate-180 text-[#FFD426]' : 'text-[#5227CC]'
                      }`}
                    >
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <p className="text-xs font-medium text-[#545A6E] pl-1">
                    {checkpointEncouragement}
                  </p>
                </div>

                {allowStyleSwitch && (
                  <div className="w-[176px] shrink-0">
                    <OriasDropDown
                      size="sm"
                      ariaLabel="Pilih gaya input tes"
                      value={styleVariant}
                      options={STYLE_DROPDOWN_OPTIONS}
                      onChange={(next) => setStyleVariant(next as OriasPersonalityAnswerStyle)}
                    />
                  </div>
                )}
              </div>

              {/* Expandable Interactive Question Jump Grid */}
              {questionGridOpen && (
                <div
                  role="region"
                  aria-label="Peta lompat soal tes kepribadian"
                  data-testid={`${testId}-jump-grid`}
                  className="orias-personality-slide-next rounded-[20px] border-[1.5px] border-[#C9BCFA] bg-gradient-to-br from-[#FFFFFF] via-[#F9F6FF] to-[#F0F8FF] p-3.5 sm:p-4 shadow-[0_5px_0_rgba(147,210,255,0.45),0_16px_30px_-18px_rgba(82,39,204,0.3)] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5227CC]">
                        ✦ Lompat ke Soal
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-[#545A6E]">
                        ({answeredCount}/{questions.length} terjawab)
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {firstUnansweredIndex !== -1 && firstUnansweredIndex !== currentIndex && (
                        <button
                          type="button"
                          onClick={() => jumpToQuestion(firstUnansweredIndex)}
                          className="rounded-full border border-[#93D2FF] bg-[#EAF6FF] px-2.5 py-1 font-mono text-[10px] font-bold text-[#0A549E] hover:bg-[#D8EEFF] transition-colors cursor-pointer"
                        >
                          Belum Dijawab (#{firstUnansweredIndex + 1})
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setQuestionGridOpen(false)}
                        aria-label="Tutup peta soal"
                        className="rounded-full border border-[#DCE4F2] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#545A6E] hover:border-[#7C5AF0] hover:text-[#5227CC] cursor-pointer"
                      >
                        Tutup ✕
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-1.5">
                    {questions.map((q, idx) => {
                      const isCurrent = idx === currentIndex;
                      const isAnswered = answers[q.id] !== undefined;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          data-testid={`${testId}-jump-item-${idx + 1}`}
                          aria-current={isCurrent ? 'step' : undefined}
                          aria-label={`Soal ${idx + 1}${isAnswered ? ' (sudah dijawab)' : ' (belum dijawab)'}: ${q.prompt}`}
                          title={`Soal ${idx + 1}: ${q.prompt}`}
                          onClick={() => jumpToQuestion(idx)}
                          className={`relative h-9 rounded-[11px] border-[1.5px] font-mono text-xs font-extrabold tabular-nums inline-flex items-center justify-center transition-all duration-150 cursor-pointer active:scale-95 ${
                            isCurrent
                              ? 'border-[#3B179E] bg-gradient-to-br from-[#5227CC] via-[#6D42EC] to-[#49A6F2] text-white shadow-[0_3px_0_#31128A] -translate-y-0.5'
                              : isAnswered
                                ? 'border-[#93D2FF] bg-gradient-to-b from-[#EAF6FF] to-[#DFEEFF] text-[#0A549E] shadow-[0_2px_0_rgba(147,210,255,0.65)] hover:-translate-y-0.5 hover:border-[#49A6F2]'
                                : 'border-[#DCE4F2] bg-white text-[#545A6E] shadow-[0_2px_0_rgba(212,219,230,0.65)] hover:-translate-y-0.5 hover:border-[#BFA8FC] hover:text-[#5227CC]'
                          }`}
                        >
                          <span>{idx + 1}</span>
                          {isCurrent && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-1 -right-1 text-[9px] text-[#FFD426] drop-shadow-[0_1px_1px_#1A1429]"
                            >
                              ✦
                            </span>
                          )}
                          {!isCurrent && isAnswered && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute top-0.5 right-1 w-1.5 h-1.5 rounded-full bg-[#10B981]"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Mini Legend */}
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] font-mono text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-[4px] bg-[#5227CC]" />
                      <span>Aktif</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-[4px] bg-[#EAF6FF] border border-[#49A6F2]" />
                      <span>Terjawab</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-[4px] bg-white border border-[#CBD6EA]" />
                      <span>Belum Dijawab</span>
                    </span>
                  </div>
                </div>
              )}

              <OriasProgress
                value={progressPct}
                label={`${answeredCount} dari ${questions.length} soal terjawab`}
                tone="prism"
                size="md"
                showValue
                milestones={progressMilestones}
                ariaLabel="Progres tes kepribadian"
                testId={`${testId}-progress`}
              />
            </div>

            {/* Animated Sculpted Question Card */}
            <div
              key={currentQuestion.id}
              className={`rounded-[24px] border border-[#DCE6F7] bg-white/95 p-5 sm:p-7 shadow-[0_14px_34px_-22px_rgba(82,39,204,0.28)] space-y-6 ${
                slideDir >= 0 ? 'orias-personality-slide-next' : 'orias-personality-slide-prev'
              }`}
            >
              <div className="text-center">
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#1A1429] leading-snug max-w-[560px] mx-auto">
                  “{currentQuestion.prompt}”
                </h3>
              </div>

              {/* Active Unique Psychometric Answer Control */}
              <OriasPersonalityAnswerControl
                styleVariant={styleVariant}
                value={answers[currentQuestion.id]}
                onChange={handleAnswer}
                testId={`${testId}-control`}
              />

              <p className="text-center font-mono text-[10px] text-[#8A94AC]">
                Tips: Tekan tombol angka <strong className="text-[#5227CC]">1–7</strong> di keyboard untuk menjawab lebih cepat.
              </p>
            </div>

            {/* Bottom Navigation Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <OriasButton
                variant="outline"
                size="md"
                iconId="chevron-left"
                disabled={currentIndex === 0}
                onClick={() => {
                  setSlideDir(-1);
                  setCurrentIndex((i) => Math.max(0, i - 1));
                }}
              >
                <span>Sebelumnya</span>
              </OriasButton>

              {isLastQuestion || allAnswered ? (
                <OriasButton
                  variant="citrine"
                  size="lg"
                  iconId="spark-prism"
                  disabled={!allAnswered}
                  onClick={() => beginReveal(answers)}
                  data-testid={`${testId}-finish-btn`}
                >
                  <span>
                    {allAnswered
                      ? 'Selesai & Lihat Hasil'
                      : `Jawab Semua Soal (${answeredCount}/${questions.length})`}
                  </span>
                </OriasButton>
              ) : (
                <OriasButton
                  variant="primary"
                  size="md"
                  iconId="chevron-right"
                  disabled={answers[currentQuestion.id] === undefined}
                  onClick={() => {
                    setSlideDir(1);
                    setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
                  }}
                >
                  <span>Lanjut</span>
                </OriasButton>
              )}
            </div>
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
