import type { OriasTimerStatus } from '../../lib/utils/Timer/timer';

/**
 * 7. ZEN DIGITAL MINIMALIS (Breathing Prism Sanctuary)
 * Giant crisp tabular typography over a gentle breathing 4-color halo + horizon progress thread.
 */
export function ZenFace({
  progress,
  display,
  phaseLabel,
  status,
  scale,
}: {
  progress: number;
  display: string;
  phaseLabel: string;
  status: OriasTimerStatus;
  scale: number;
}) {
  const running = status === 'running';
  const remainingPct = Math.round(Math.max(0, Math.min(1, 1 - progress)) * 100);

  return (
    <div className="relative flex flex-col items-center justify-center py-8 px-6 w-full max-w-[440px]">
      {/* Breathing 4-Color Orias Aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 inset-y-2 rounded-full blur-2xl opacity-55 ${
          running ? 'orias-zen-breathe' : ''
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 35% 50%, rgba(124,90,240,0.26), transparent 62%), radial-gradient(ellipse at 65% 50%, rgba(73,166,242,0.28), transparent 62%), radial-gradient(ellipse at 50% 60%, rgba(255,212,38,0.22), transparent 60%)',
        }}
      />

      <span className="relative z-10 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#5227CC]">
        ✦ {phaseLabel}
      </span>

      <p
        className="relative z-10 font-display font-extrabold text-[#1A1429] tabular-nums tracking-[-0.04em] leading-none my-3"
        style={{ fontSize: `${Math.round(72 * scale)}px` }}
      >
        {display}
      </p>

      {/* Razor-Thin Prism Horizon Progress Thread */}
      <div className="relative z-10 w-full max-w-[280px] h-1.5 rounded-full bg-[#E5EAF5] overflow-hidden mt-2">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${remainingPct}%`,
            background:
              'linear-gradient(90deg, #5227CC 0%, #49A6F2 55%, #FFD426 100%)',
          }}
        />
      </div>
    </div>
  );
}
