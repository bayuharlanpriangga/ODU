import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ROMAN_CARD_NUMERALS,
  clampCardDrawCount,
  clampSpinDurationMs,
  getCardSpreadSlotLabel,
  getDefaultSpinDurationMs,
  type OriasSpinnerEntry,
} from '../../lib/utils/Spinner/spinner';
import { WinnerEnergyBurst, MiniCardBurst, type OriasSpinnerStageProps } from './shared';

const FAN_OFFSETS = [-3, -2, -1, 0, 1, 2, 3] as const;

const SHUFFLE_RUNES = [
  { glyph: '✦', left: '12%', top: '18%', color: '#FFD426', delay: '0ms', size: 15 },
  { glyph: '☾', left: '84%', top: '20%', color: '#93D2FF', delay: '220ms', size: 16 },
  { glyph: '✧', left: '20%', top: '76%', color: '#7C5AF0', delay: '440ms', size: 14 },
  { glyph: '◈', left: '78%', top: '74%', color: '#FFD426', delay: '140ms', size: 13 },
  { glyph: '✦', left: '50%', top: '8%', color: '#49A6F2', delay: '320ms', size: 14 },
  { glyph: '✧', left: '8%', top: '48%', color: '#7C5AF0', delay: '500ms', size: 13 },
  { glyph: '✦', left: '92%', top: '48%', color: '#FFD426', delay: '180ms', size: 14 },
  { glyph: '☾', left: '34%', top: '84%', color: '#49A6F2', delay: '380ms', size: 13 },
  { glyph: '◈', left: '66%', top: '84%', color: '#7C5AF0', delay: '260ms', size: 12 },
] as const;

interface ShuffleCardPose {
  x: number;
  y: number;
  rot: number;
  scale: number;
  z: number;
  glow: number;
}

/**
 * 3. MYSTIC CARD DRAW — Mystical Tarot & Gacha Ritual with 3D Orbital Energy Shuffle,
 *    1-5 Card Selection Step, and Dedicated Interactive Card-Flip Reveal Step!
 */
export function MysticCardDrawStage({
  entries,
  spinNonce,
  targetIndex,
  targetWinners,
  durationMs,
  drawCount = 1,
  onDrawCountChange,
  spinning,
  winners,
  onSpinComplete,
  onRequestSpin,
  onCancelRitual,
}: Omit<OriasSpinnerStageProps, 'variant'>) {
  const effectiveDrawCount = clampCardDrawCount(drawCount, Math.max(1, entries.length));
  const [phase, setPhase] = useState<'idle' | 'shuffling' | 'picking' | 'revealing' | 'revealed'>('idle');
  const [shufflePoses, setShufflePoses] = useState<ShuffleCardPose[]>(() =>
    FAN_OFFSETS.map((off) => ({
      x: off * 10,
      y: Math.abs(off) * 2,
      rot: off * 3.2,
      scale: 0.96,
      z: 10 - Math.abs(off),
      glow: 0,
    }))
  );
  const [shuffleProgress, setShuffleProgress] = useState(0);
  const [selectedFanIndices, setSelectedFanIndices] = useState<number[]>([]);
  const [hoveredFanIdx, setHoveredFanIdx] = useState<number | null>(null);
  const [assignedCards, setAssignedCards] = useState<OriasSpinnerEntry[]>([]);
  const [flippedSlots, setFlippedSlots] = useState<number[]>([]);
  const [burstKey, setBurstKey] = useState(0);

  const onCompleteRef = useRef(onSpinComplete);
  onCompleteRef.current = onSpinComplete;
  const durationRef = useRef(durationMs);
  durationRef.current = durationMs;
  const assignedRef = useRef<OriasSpinnerEntry[]>([]);
  assignedRef.current = assignedCards;
  const selectedFanRef = useRef<number[]>([]);
  selectedFanRef.current = selectedFanIndices;
  const flippedSlotsRef = useRef<number[]>([]);
  flippedSlotsRef.current = flippedSlots;
  const completedDrawRef = useRef(false);
  const cascadeTimersRef = useRef<number[]>([]);
  const transitionTimerRef = useRef<number | null>(null);

  const clearPendingTimers = useCallback(() => {
    cascadeTimersRef.current.forEach((id) => window.clearTimeout(id));
    cascadeTimersRef.current = [];
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingTimers, [clearPendingTimers]);

  // Trigger dramatic 60fps mystical orbital shuffle whenever spinNonce increments
  useEffect(() => {
    if (spinNonce === 0 || !spinning) return;
    clearPendingTimers();

    const resolvedTargets =
      targetWinners && targetWinners.length > 0
        ? [...targetWinners]
        : entries[targetIndex]
          ? [entries[targetIndex]]
          : entries.slice(0, 1);

    setAssignedCards(resolvedTargets);
    assignedRef.current = resolvedTargets;
    setSelectedFanIndices([]);
    selectedFanRef.current = [];
    setFlippedSlots([]);
    flippedSlotsRef.current = [];
    completedDrawRef.current = false;
    setHoveredFanIdx(null);
    setPhase('shuffling');

    const dur = clampSpinDurationMs(
      durationRef.current ?? getDefaultSpinDurationMs('mystic-card-draw')
    );
    const weaveCycles = Math.max(2, Math.round(dur / 740));
    const startTs = performance.now();
    let rafId = 0;

    const animateShuffle = (now: number) => {
      const t = Math.min(1, (now - startTs) / dur);
      setShuffleProgress(t);

      const poses: ShuffleCardPose[] = FAN_OFFSETS.map((off, idx) => {
        const fanTargetX = off * 42;
        const fanTargetY = Math.abs(off) * Math.abs(off) * 3.4 + 4;
        const fanTargetRot = off * 8.2;

        if (t < 0.24) {
          // Sub-phase A: Mystical levitation & twin butterfly split
          const p = t / 0.24;
          const ease = 1 - Math.pow(1 - p, 3);
          const side = idx % 2 === 0 ? -1 : 1;
          return {
            x: side * ease * (76 + (idx % 3) * 14),
            y: -ease * 22 + Math.sin(p * Math.PI + idx) * 14,
            rot: side * ease * (18 + idx * 2.5),
            scale: 0.94 + ease * 0.08,
            z: 12 + idx,
            glow: ease,
          };
        }

        if (t < 0.82) {
          // Sub-phase B: Playful cosmic Figure-8 orbital weave & riffle crossings
          const p = (t - 0.24) / 0.58;
          const theta = p * Math.PI * 2 * weaveCycles + idx * ((Math.PI * 2) / FAN_OFFSETS.length);
          const orbitRadiusX = 112 + Math.sin(p * Math.PI * 3 + idx) * 18;
          const orbitRadiusY = 34 + Math.cos(p * Math.PI * 4 + idx) * 12;
          const x = Math.sin(theta) * orbitRadiusX;
          const y = Math.sin(theta * 2) * orbitRadiusY - 12;
          const depth = Math.cos(theta);
          return {
            x,
            y,
            rot: Math.sin(theta) * 26 + Math.cos(theta * 2) * 8,
            scale: 0.86 + (depth + 1) * 0.12,
            z: Math.round(20 + depth * 12),
            glow: 0.75 + 0.25 * Math.sin(theta * 2),
          };
        }

        // Sub-phase C: Graceful luminous unfurl right into the curved 7-card Tarot fan!
        const p = (t - 0.82) / 0.18;
        const ease = 1 - Math.pow(1 - p, 3);
        const startTheta = Math.PI * 2 * weaveCycles + idx * ((Math.PI * 2) / FAN_OFFSETS.length);
        const fromX = Math.sin(startTheta) * 112;
        const fromY = Math.sin(startTheta * 2) * 34 - 12;
        const fromRot = Math.sin(startTheta) * 26;
        return {
          x: fromX + (fanTargetX - fromX) * ease,
          y: fromY + (fanTargetY - fromY) * ease,
          rot: fromRot + (fanTargetRot - fromRot) * ease,
          scale: 0.94 + 0.06 * ease,
          z: 10 + idx,
          glow: 1 - ease * 0.65,
        };
      });

      setShufflePoses(poses);

      if (t < 1) {
        rafId = window.requestAnimationFrame(animateShuffle);
      } else {
        setPhase('picking');
      }
    };

    rafId = window.requestAnimationFrame(animateShuffle);
    return () => window.cancelAnimationFrame(rafId);
  }, [spinNonce]);

  const targetPickCount = Math.max(1, assignedCards.length || effectiveDrawCount);

  const enterRevealStep = useCallback(() => {
    clearPendingTimers();
    flippedSlotsRef.current = [];
    completedDrawRef.current = false;
    setFlippedSlots([]);
    setPhase('revealing');
  }, [clearPendingTimers]);

  const handleToggleFanCard = (fanIdx: number) => {
    if (phase !== 'picking') return;
    const prev = selectedFanRef.current;
    if (prev.includes(fanIdx)) {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      const next = prev.filter((i) => i !== fanIdx);
      selectedFanRef.current = next;
      setSelectedFanIndices(next);
      return;
    }
    if (prev.length >= targetPickCount) return;
    const next = [...prev, fanIdx];
    selectedFanRef.current = next;
    setSelectedFanIndices(next);
    if (next.length === targetPickCount) {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = window.setTimeout(() => {
        flippedSlotsRef.current = [];
        completedDrawRef.current = false;
        setFlippedSlots([]);
        setPhase('revealing');
      }, 440);
    }
  };

  const handleAutoPickRemaining = () => {
    if (phase !== 'picking') return;
    const prev = selectedFanRef.current;
    const available = FAN_OFFSETS.map((_, i) => i).filter((i) => !prev.includes(i));
    const needed = targetPickCount - prev.length;
    const shuffledAvail = [...available].sort(() => Math.random() - 0.5);
    const next = [...prev, ...shuffledAvail.slice(0, needed)];
    selectedFanRef.current = next;
    setSelectedFanIndices(next);
    if (next.length >= targetPickCount) {
      clearPendingTimers();
      transitionTimerRef.current = window.setTimeout(() => {
        flippedSlotsRef.current = [];
        completedDrawRef.current = false;
        setFlippedSlots([]);
        setPhase('revealing');
      }, 360);
    }
  };

  const handleFlipSlot = useCallback((slotIdx: number) => {
    const prev = flippedSlotsRef.current;
    if (prev.includes(slotIdx)) return;
    const next = [...prev, slotIdx];
    flippedSlotsRef.current = next;
    setFlippedSlots(next);

    if (
      !completedDrawRef.current &&
      next.length >= assignedRef.current.length &&
      assignedRef.current.length > 0
    ) {
      completedDrawRef.current = true;
      const finishTimer = window.setTimeout(() => {
        setPhase('revealed');
        setBurstKey((b) => b + 1);
        onCompleteRef.current(assignedRef.current);
      }, 460);
      cascadeTimersRef.current.push(finishTimer);
    }
  }, []);

  const handleFlipAllRemaining = () => {
    if (phase !== 'revealing') return;
    const unflipped = assignedCards
      .map((_, idx) => idx)
      .filter((idx) => !flippedSlots.includes(idx));
    unflipped.forEach((slotIdx, order) => {
      const id = window.setTimeout(() => {
        handleFlipSlot(slotIdx);
      }, order * 230);
      cascadeTimersRef.current.push(id);
    });
  };

  const handleBackToPicking = () => {
    if (phase !== 'revealing' || flippedSlots.length > 0) return;
    clearPendingTimers();
    selectedFanRef.current = [];
    setSelectedFanIndices([]);
    setPhase('picking');
  };

  const handleResetRitual = () => {
    clearPendingTimers();
    selectedFanRef.current = [];
    flippedSlotsRef.current = [];
    completedDrawRef.current = false;
    setPhase('idle');
    setSelectedFanIndices([]);
    setFlippedSlots([]);
    onCancelRitual?.();
  };

  const displayCards =
    phase === 'revealed' && winners && winners.length > 0 ? winners : assignedCards;
  const activeStepNumber =
    phase === 'idle'
      ? 0
      : phase === 'shuffling'
        ? 1
        : phase === 'picking'
          ? 2
          : phase === 'revealing'
            ? 3
            : 4;

  const isCompactCards = displayCards.length >= 4;

  return (
    <div
      className="relative w-full flex flex-col items-center justify-center py-2 gap-3 select-none"
      style={{ perspective: '1100px' }}
    >
      <WinnerEnergyBurst burstKey={burstKey} />

      {/* TOP BAR: Card Draw Count (1..5) + Tarot Spread Hint */}
      <div className="w-full max-w-[460px] flex flex-col items-center gap-2 z-20">
        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#DCE6F7] bg-white/90 px-2.5 py-1.5 shadow-[0_3px_0_rgba(147,210,255,0.28)]">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#545A6E] px-1.5">
            Tarik Kartu:
          </span>
          {[1, 2, 3, 4, 5].map((count) => {
            const disabled =
              (phase !== 'idle' && phase !== 'revealed') || entries.length < count;
            const active = effectiveDrawCount === count;
            return (
              <button
                key={count}
                type="button"
                disabled={disabled}
                onClick={() => onDrawCountChange?.(count)}
                className={`w-7 h-7 rounded-full font-mono text-xs font-extrabold transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                  active
                    ? 'bg-gradient-to-b from-[#6D44EA] to-[#5227CC] text-white shadow-[0_2px_0_#3B1899] scale-105'
                    : 'bg-[#F4F7FE] text-[#454D66] hover:bg-[#EFEAFE] hover:text-[#5227CC]'
                }`}
                aria-label={`Tarik ${count} kartu`}
              >
                {count}
              </button>
            );
          })}
        </div>

        {/* 3-Step Mystical Ritual Progress Indicator */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[10px] font-mono font-bold">
          {[
            { step: 1, label: '1. Kocok Energi' },
            {
              step: 2,
              label:
                phase === 'picking'
                  ? `2. Pilih (${selectedFanIndices.length}/${targetPickCount})`
                  : `2. Pilih ${effectiveDrawCount} Kartu`,
            },
            {
              step: 3,
              label:
                phase === 'revealing'
                  ? `3. Buka (${flippedSlots.length}/${displayCards.length})`
                  : '3. Buka Kartu',
            },
          ].map((item, idx) => {
            const isCurrent = activeStepNumber === item.step;
            const isDone = activeStepNumber > item.step;
            return (
              <div key={item.step} className="flex items-center gap-1.5">
                <span
                  className={`rounded-full px-2.5 py-0.5 border transition-all ${
                    isCurrent
                      ? 'border-[#FFD426] bg-[#5227CC] text-white shadow-[0_0_14px_rgba(255,212,38,0.45)]'
                      : isDone
                        ? 'border-[#93D2FF] bg-[#E8F5FF] text-[#0A549E]'
                        : 'border-[#E2E8F5] bg-white/75 text-[#7C86A2]'
                  }`}
                >
                  {isDone ? '✦ ' : ''}
                  {item.label}
                </span>
                {idx < 2 && <span className="text-[#B8C4DC]">›</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* MAIN ENCHANTED TAROT ALTAR STAGE */}
      <div className="relative w-full max-w-[490px] min-h-[296px] rounded-[24px] border border-[#DCE6F7]/90 bg-[radial-gradient(circle_at_50%_46%,rgba(239,234,254,0.88)_0%,rgba(232,245,255,0.65)_48%,rgba(255,255,255,0.95)_100%)] overflow-hidden flex flex-col items-center justify-center px-3 py-4">
        {/* Sacred Arcane Constellation Circle Backdrop */}
        <svg
          viewBox="0 0 360 280"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
        >
          <defs>
            <radialGradient id="orias-tarot-aura" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={phase === 'shuffling' ? '#FFD426' : '#7C5AF0'}
                stopOpacity={phase === 'shuffling' ? '0.32' : '0.16'}
              />
              <stop
                offset="55%"
                stopColor="#49A6F2"
                stopOpacity={phase === 'shuffling' ? '0.2' : '0.09'}
              />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="180" cy="140" r="128" fill="url(#orias-tarot-aura)" />

          {/* Outer Rotating Sacred Star Ring */}
          <g
            className={
              phase === 'shuffling' ? 'orias-portal-spin-fast' : 'orias-portal-spin-slow'
            }
            style={{ transformOrigin: '180px 140px' }}
          >
            <circle
              cx="180"
              cy="140"
              r="116"
              stroke={phase === 'shuffling' ? '#5227CC' : '#93D2FF'}
              strokeWidth="1.6"
              strokeDasharray="6 8"
              opacity="0.7"
            />
            <polygon
              points="180,30 274,194 86,194"
              stroke="#7C5AF0"
              strokeWidth="1"
              opacity={phase === 'shuffling' ? '0.45' : '0.2'}
            />
            <polygon
              points="180,250 274,86 86,86"
              stroke="#49A6F2"
              strokeWidth="1"
              opacity={phase === 'shuffling' ? '0.45' : '0.2'}
            />
          </g>

          {/* Inner Counter-Rotating Citrine Halo */}
          <g
            className={
              phase === 'shuffling'
                ? 'orias-portal-spin-reverse-fast'
                : 'orias-portal-spin-reverse'
            }
            style={{ transformOrigin: '180px 140px' }}
          >
            <circle
              cx="180"
              cy="140"
              r="82"
              stroke="#FFD426"
              strokeWidth={phase === 'shuffling' ? '2.4' : '1.4'}
              strokeDasharray="12 10"
              opacity={phase === 'shuffling' ? '0.92' : '0.45'}
            />
            <circle cx="180" cy="58" r="3.5" fill="#FFD426" />
            <circle cx="180" cy="222" r="3.5" fill="#49A6F2" />
            <circle cx="98" cy="140" r="3" fill="#7C5AF0" />
            <circle cx="262" cy="140" r="3" fill="#FFD426" />
          </g>
        </svg>

        {/* Floating Mystical Runes & Rising Energy Sparks */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {SHUFFLE_RUNES.map((rune, i) => (
            <span
              key={i}
              className={
                phase === 'shuffling'
                  ? 'orias-tarot-energy-wisp absolute font-bold'
                  : 'orias-mascot-bob absolute font-bold opacity-55'
              }
              style={{
                left: rune.left,
                top: rune.top,
                color: rune.color,
                fontSize: rune.size,
                animationDelay: rune.delay,
                textShadow: `0 0 10px ${rune.color}`,
              }}
            >
              {rune.glyph}
            </span>
          ))}
        </div>

        {/* PHASE 1 (IDLE) & PHASE 2 (SHUFFLING) & PHASE 3 (PICKING): 7-Card Arcane Deck / Fan */}
        {(phase === 'idle' || phase === 'shuffling' || phase === 'picking') && (
          <div className="relative w-full h-[228px] flex items-center justify-center z-10">
            {FAN_OFFSETS.map((off, idx) => {
              const isSelected = selectedFanIndices.includes(idx);
              const selectionOrder = selectedFanIndices.indexOf(idx);
              const isHovered = hoveredFanIdx === idx && phase === 'picking';

              let cardTransform: string;
              let cardZ: number;

              if (phase === 'shuffling') {
                const pose = shufflePoses[idx] ?? {
                  x: 0,
                  y: 0,
                  rot: 0,
                  scale: 1,
                  z: 10,
                  glow: 0.8,
                };
                cardTransform = `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) rotate(${pose.rot.toFixed(1)}deg) scale(${pose.scale.toFixed(3)})`;
                cardZ = pose.z;
              } else if (phase === 'picking') {
                const fanX = off * 42;
                const fanY = Math.abs(off) * Math.abs(off) * 3.4 + 4;
                const fanRot = off * 8.2;
                const liftY = isSelected ? -28 : isHovered ? -18 : 0;
                const scale = isSelected ? 1.09 : isHovered ? 1.07 : 1;
                cardTransform = `translate3d(${fanX}px, ${fanY + liftY}px, 0) rotate(${isSelected ? fanRot * 0.45 : fanRot}deg) scale(${scale})`;
                cardZ = isSelected ? 35 + selectionOrder : isHovered ? 32 : 12 + idx;
              } else {
                // Idle gently fanned mystic deck
                cardTransform = `translate3d(${off * 13}px, ${Math.abs(off) * 2.5}px, 0) rotate(${off * 3.8}deg) scale(0.96)`;
                cardZ = 10 + idx;
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={phase === 'shuffling'}
                  onMouseEnter={() => phase === 'picking' && setHoveredFanIdx(idx)}
                  onMouseLeave={() => setHoveredFanIdx((h) => (h === idx ? null : h))}
                  onClick={() => {
                    if (phase === 'idle') {
                      onRequestSpin?.();
                    } else if (phase === 'picking') {
                      handleToggleFanCard(idx);
                    }
                  }}
                  aria-label={
                    phase === 'picking'
                      ? isSelected
                        ? `Batalkan pilihan kartu ${idx + 1}`
                        : `Pilih kartu misteri ${idx + 1}`
                      : 'Mulai kocok kartu mistis'
                  }
                  className={`absolute w-[98px] sm:w-[110px] h-[146px] sm:h-[162px] rounded-[16px] text-left focus:outline-none ${
                    phase === 'shuffling'
                      ? 'cursor-default'
                      : 'cursor-pointer transition-all duration-300 ease-out'
                  }`}
                  style={{
                    zIndex: cardZ,
                    transform: cardTransform,
                  }}
                >
                  {/* Golden Roman Order Badge When Selected */}
                  {isSelected && (
                    <span className="orias-stat-star-pop absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-full border-2 border-[#1A1429] bg-[#FFD426] font-mono text-xs font-extrabold text-[#1A1429] shadow-[0_3px_10px_rgba(255,212,38,0.7)]">
                      {ROMAN_CARD_NUMERALS[selectionOrder] ?? selectionOrder + 1}
                    </span>
                  )}

                  {/* Ornate Tarot Card Back */}
                  <div
                    className={`relative w-full h-full rounded-[16px] border-2 p-2 flex items-center justify-center transition-shadow ${
                      isSelected
                        ? 'border-[#FFD426] bg-gradient-to-br from-[#7C5AF0] via-[#5227CC] to-[#231059] shadow-[0_0_24px_rgba(255,212,38,0.68),0_14px_26px_-10px_rgba(82,39,204,0.6)]'
                        : isHovered
                          ? 'border-[#93D2FF] bg-gradient-to-br from-[#6D44EA] via-[#5227CC] to-[#26125E] shadow-[0_0_20px_rgba(73,166,242,0.58),0_14px_24px_-10px_rgba(82,39,204,0.5)]'
                          : phase === 'shuffling'
                            ? 'border-[#FFD426]/85 bg-gradient-to-br from-[#6D44EA] via-[#5227CC] to-[#26125E] shadow-[0_0_18px_rgba(124,90,240,0.55)]'
                            : 'border-[#1A1429] bg-gradient-to-br from-[#6D44EA] via-[#5227CC] to-[#26125E] shadow-[0_10px_22px_-10px_rgba(82,39,204,0.46)]'
                    }`}
                  >
                    {/* Inner Mystic Geometric Crest */}
                    <div className="w-full h-full rounded-[10px] border border-[#FFD426]/70 bg-[radial-gradient(circle_at_50%_45%,rgba(147,210,255,0.28),transparent_72%)] flex flex-col items-center justify-between py-2.5 px-1.5">
                      <span className="text-[9px] text-[#93D2FF] tracking-widest">☾ ✦ ☽</span>
                      <div className="relative flex items-center justify-center">
                        <span className="absolute w-10 h-10 rounded-full border border-[#FFD426]/45" />
                        <span className="text-[#FFD426] text-2xl leading-none drop-shadow-[0_0_10px_rgba(255,212,38,0.9)]">
                          ✦
                        </span>
                      </div>
                      <span className="font-mono text-[8px] font-bold tracking-[0.22em] text-[#E5F4FF]/90">
                        ORIAS
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* PHASE 4 (REVEALING) & PHASE 5 (REVEALED): Dedicated Chosen-Cards Altar! */}
        {(phase === 'revealing' || phase === 'revealed') && (
          <div className="relative w-full py-2 flex flex-wrap items-center justify-center gap-3 z-10">
            {displayCards.map((card, slotIdx) => {
              const isFlipped = phase === 'revealed' || flippedSlots.includes(slotIdx);
              const roman = ROMAN_CARD_NUMERALS[slotIdx] ?? `${slotIdx + 1}`;
              const spreadLabel = getCardSpreadSlotLabel(slotIdx, displayCards.length);

              return (
                <div
                  key={`${card.id}-${slotIdx}`}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span className="font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#5227CC] bg-white/90 border border-[#D4C5FC] rounded-full px-2 py-0.5">
                    {roman} · {spreadLabel}
                  </span>

                  <button
                    type="button"
                    disabled={isFlipped}
                    onClick={() => handleFlipSlot(slotIdx)}
                    aria-label={
                      isFlipped
                        ? `Kartu ${roman}: ${card.label}`
                        : `Buka kartu ${roman} (${spreadLabel})`
                    }
                    className={`relative ${
                      isCompactCards
                        ? 'w-[104px] sm:w-[114px] h-[152px] sm:h-[164px]'
                        : 'w-[126px] sm:w-[138px] h-[182px] sm:h-[196px]'
                    } focus:outline-none ${
                      isFlipped
                        ? 'cursor-default'
                        : 'cursor-pointer hover:-translate-y-2 transition-transform duration-300'
                    }`}
                    style={{ perspective: '900px' }}
                  >
                    <MiniCardBurst active={isFlipped} />

                    {/* 3D Flipper Container */}
                    <div
                      className="relative w-full h-full transition-transform duration-700"
                      style={{
                        transformStyle: 'preserve-3d',
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      }}
                    >
                      {/* CLOSED FACE (Waiting for user tap to open!) */}
                      <div
                        className="absolute inset-0 rounded-[18px] border-2 border-[#FFD426] bg-gradient-to-br from-[#7C5AF0] via-[#5227CC] to-[#231059] p-2 shadow-[0_0_22px_rgba(255,212,38,0.45),0_12px_24px_-10px_rgba(82,39,204,0.52)] flex items-center justify-center"
                        style={{ backfaceVisibility: 'hidden' }}
                      >
                        <div className="w-full h-full rounded-[11px] border border-[#FFD426]/80 bg-[radial-gradient(circle_at_50%_45%,rgba(147,210,255,0.28),transparent_72%)] flex flex-col items-center justify-between py-3 px-2">
                          <span className="font-mono text-[10px] font-extrabold text-[#FFD426]">
                            {roman}
                          </span>
                          <span className="orias-mascot-bob text-3xl text-[#FFD426] drop-shadow-[0_0_12px_rgba(255,212,38,0.9)]">
                            ✦
                          </span>
                          <span className="rounded-full bg-white/15 border border-white/25 px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-white">
                            Ketuk Buka
                          </span>
                        </div>
                      </div>

                      {/* REVEALED RADIANT FRONT FACE */}
                      <div
                        className="absolute inset-0 rounded-[18px] border-2 border-[#FFD426] bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF2] to-[#EFEAFE] p-2.5 shadow-[0_6px_0_rgba(255,212,38,0.52),0_18px_32px_-12px_rgba(82,39,204,0.45)] flex flex-col items-center justify-between text-center"
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                      >
                        <span className="font-mono text-[8px] font-bold uppercase tracking-widest text-[#5227CC]">
                          ✦ {roman}
                        </span>
                        <div className="space-y-1.5 px-0.5">
                          <span className="inline-flex w-8 h-8 rounded-full bg-gradient-to-br from-[#5227CC] via-[#49A6F2] to-[#FFD426] items-center justify-center text-white text-sm shadow-xs">
                            ✦
                          </span>
                          <p
                            className={`font-display ${
                              isCompactCards ? 'text-xs' : 'text-sm'
                            } font-extrabold text-[#1A1429] leading-snug break-words`}
                          >
                            {card.label}
                          </p>
                        </div>
                        <span className="font-mono text-[8px] font-bold text-[#8F6E00]">
                          ★ ★ ★
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* INTERACTIVE CONTEXTUAL PROMPT & STEP CONTROLS AT BOTTOM OF ALTAR */}
        <div className="relative z-20 mt-2 flex flex-wrap items-center justify-center gap-2 text-center">
          {phase === 'idle' && (
            <p className="font-mono text-[11px] font-semibold text-[#545A6E]">
              Klik dek atau tombol di bawah untuk memulai ritual kocok ({effectiveDrawCount} kartu ·{' '}
              {getCardSpreadSlotLabel(0, effectiveDrawCount)}
              {effectiveDrawCount > 1 ? ' …' : ''})
            </p>
          )}

          {phase === 'shuffling' && (
            <div className="inline-flex items-center gap-2 rounded-full bg-[#5227CC]/95 px-3.5 py-1 text-[11px] font-mono font-bold text-white shadow-sm">
              <span className="text-[#FFD426]">✦</span>
              <span>
                Menyelaraskan energi kartu... {Math.round(shuffleProgress * 100)}%
              </span>
            </div>
          )}

          {phase === 'picking' && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-white/95 border border-[#D4C5FC] px-3 py-1 text-[11px] font-bold text-[#1A1429]">
                Pilih <strong className="text-[#5227CC]">{targetPickCount}</strong> kartu (
                {selectedFanIndices.length}/{targetPickCount})
              </span>
              {selectedFanIndices.length < targetPickCount ? (
                <button
                  type="button"
                  onClick={handleAutoPickRemaining}
                  className="rounded-full bg-[#FFF7D1] border border-[#FFD426] px-3 py-1 text-[11px] font-extrabold text-[#6E5300] hover:bg-[#FFEFA3] transition-colors cursor-pointer"
                >
                  Pilihkan Acak ✦
                </button>
              ) : (
                <button
                  type="button"
                  onClick={enterRevealStep}
                  className="rounded-full bg-[#FFD426] border border-[#1A1429] px-3.5 py-1 text-[11px] font-extrabold text-[#1A1429] shadow-[0_2px_0_#1A1429] cursor-pointer"
                >
                  Lanjut Buka Kartu ✦
                </button>
              )}
              <button
                type="button"
                onClick={handleResetRitual}
                className="text-[11px] font-bold text-[#7C86A2] hover:text-[#5227CC] px-1.5 cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}

          {phase === 'revealing' && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-white/95 border border-[#FFD426] px-3 py-1 text-[11px] font-bold text-[#1A1429]">
                Ketuk kartu untuk membuka ({flippedSlots.length}/{displayCards.length})
              </span>
              <button
                type="button"
                onClick={handleFlipAllRemaining}
                className="rounded-full bg-gradient-to-b from-[#6D44EA] to-[#5227CC] px-3.5 py-1 text-[11px] font-extrabold text-white shadow-[0_2px_0_#3B1899] hover:brightness-110 transition-all cursor-pointer"
              >
                ✦ Buka Semua Sekaligus
              </button>
              {flippedSlots.length === 0 && (
                <button
                  type="button"
                  onClick={handleBackToPicking}
                  className="text-[11px] font-bold text-[#5227CC] hover:underline px-1.5 cursor-pointer"
                >
                  ← Pilih Ulang
                </button>
              )}
            </div>
          )}

          {phase === 'revealed' && (
            <p className="font-mono text-[11px] font-bold text-[#5227CC]">
              ✦ Semua {displayCards.length} kartu takdir telah terbuka!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
