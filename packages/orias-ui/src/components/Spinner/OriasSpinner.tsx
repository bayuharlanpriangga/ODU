import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasCheckbox } from '../Buttons/OriasCheckbox';
import { OriasSlider } from '../Bars/OriasSlider';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { OriasSpinnerStage } from './OriasSpinnerStages';
import {
  ORIAS_DURATION_PRESETS,
  ORIAS_MAX_SPIN_DURATION_MS,
  ORIAS_MIN_SPIN_DURATION_MS,
  ORIAS_WHEEL_PALETTE,
  ROMAN_CARD_NUMERALS,
  clampCardDrawCount,
  clampSpinDurationMs,
  getCardSpreadSlotLabel,
  getDefaultSpinDurationMs,
  pickWeightedUniqueWinners,
  pickWeightedWinnerIndex,
  shuffleEntries,
  type OriasSpinnerEntry,
  type OriasSpinnerStyle,
} from '../../lib/utils/Spinner/spinner';

export interface UseOriasUndianOptions {
  initialEntries: readonly OriasSpinnerEntry[];
  variant?: OriasSpinnerStyle;
  eliminateWinner?: boolean;
  /** Initial spin / shuffle duration in milliseconds (1000..15000) */
  durationMs?: number;
  /** Initial number of cards to draw for Mystic Card Draw (1..5) */
  drawCount?: number;
  onSelectWinner?: (entry: OriasSpinnerEntry) => void;
  /** Callback fired with all drawn entries (especially useful for 1-5 card Tarot spreads) */
  onSelectWinners?: (entries: OriasSpinnerEntry[]) => void;
}

/**
 * useOriasUndian — Reusable Weighted Random Picker & Tarot Draw State Hook
 * Powers all 6 Orias Undian / Spinner styles with custom spin duration,
 * 1-5 multi-card draws, elimination mode, shuffle, and winner history.
 */
export function useOriasUndian({
  initialEntries,
  variant = 'crystal-wheel',
  eliminateWinner: initialEliminate = false,
  durationMs: initialDurationMs,
  drawCount: initialDrawCount = 1,
  onSelectWinner,
  onSelectWinners,
}: UseOriasUndianOptions) {
  const [entries, setEntries] = useState<OriasSpinnerEntry[]>([...initialEntries]);
  const [eliminateWinner, setEliminateWinner] = useState(initialEliminate);
  const [durationMs, setDurationMsState] = useState<number>(() =>
    clampSpinDurationMs(initialDurationMs ?? getDefaultSpinDurationMs(variant))
  );
  const [drawCount, setDrawCountState] = useState<number>(() =>
    clampCardDrawCount(initialDrawCount, Math.max(1, initialEntries.length))
  );
  const [spinning, setSpinning] = useState(false);
  const [spinNonce, setSpinNonce] = useState(0);
  const [targetIndex, setTargetIndex] = useState(0);
  const [pendingWinners, setPendingWinners] = useState<OriasSpinnerEntry[]>([]);
  const [winners, setWinners] = useState<OriasSpinnerEntry[]>([]);
  const [history, setHistory] = useState<OriasSpinnerEntry[]>([]);

  useEffect(() => {
    if (initialDurationMs !== undefined) {
      setDurationMsState(clampSpinDurationMs(initialDurationMs));
    }
  }, [initialDurationMs]);

  useEffect(() => {
    setDrawCountState((prev) => clampCardDrawCount(prev, Math.max(1, entries.length)));
  }, [entries.length]);

  const setDurationMs = useCallback((ms: number) => {
    setDurationMsState(clampSpinDurationMs(ms));
  }, []);

  const setDrawCount = useCallback(
    (count: number) => {
      setDrawCountState(clampCardDrawCount(count, Math.max(1, entries.length)));
    },
    [entries.length]
  );

  const spin = useCallback(() => {
    if (spinning || entries.length === 0) return;

    if (variant === 'mystic-card-draw') {
      const safeCount = clampCardDrawCount(drawCount, entries.length);
      const picked = pickWeightedUniqueWinners(entries, safeCount);
      if (picked.length === 0) return;
      const firstIdx = entries.findIndex((e) => e.id === picked[0].id);
      setTargetIndex(firstIdx >= 0 ? firstIdx : 0);
      setPendingWinners(picked);
      setWinners([]);
      setSpinning(true);
      setSpinNonce((n) => n + 1);
      return;
    }

    const idx = pickWeightedWinnerIndex(entries);
    if (idx < 0) return;
    setTargetIndex(idx);
    setPendingWinners([entries[idx]]);
    setWinners([]);
    setSpinning(true);
    setSpinNonce((n) => n + 1);
  }, [spinning, entries, variant, drawCount]);

  const cancelRitual = useCallback(() => {
    setSpinning(false);
    setPendingWinners([]);
  }, []);

  const handleSpinComplete = useCallback(
    (revealedOverride?: readonly OriasSpinnerEntry[]) => {
      setSpinning(false);
      const committed =
        revealedOverride && revealedOverride.length > 0
          ? [...revealedOverride]
          : pendingWinners;
      if (committed.length === 0) return;

      setWinners(committed);
      setHistory((prev) => [...committed, ...prev].slice(0, 12));
      onSelectWinner?.(committed[0]);
      onSelectWinners?.(committed);

      if (eliminateWinner && entries.length > 1) {
        const winnerIds = new Set(committed.map((w) => w.id));
        setEntries((prev) => {
          const remaining = prev.filter((e) => !winnerIds.has(e.id));
          return remaining.length > 0 ? remaining : prev.slice(0, 1);
        });
      }
    },
    [pendingWinners, eliminateWinner, entries.length, onSelectWinner, onSelectWinners]
  );

  const addEntry = useCallback((label: string) => {
    const clean = label.trim();
    if (!clean) return;
    setEntries((prev) => [
      ...prev,
      { id: `entry-${Date.now()}-${prev.length}`, label: clean },
    ]);
  }, []);

  const removeEntry = useCallback((id: string) => {
    setEntries((prev) => (prev.length <= 2 ? prev : prev.filter((e) => e.id !== id)));
  }, []);

  const shuffle = useCallback(() => {
    if (spinning) return;
    setEntries((prev) => shuffleEntries(prev));
  }, [spinning]);

  const resetEntries = useCallback(() => {
    if (spinning) return;
    setEntries([...initialEntries]);
    setWinners([]);
    setPendingWinners([]);
    setHistory([]);
  }, [spinning, initialEntries]);

  return {
    entries,
    setEntries,
    eliminateWinner,
    setEliminateWinner,
    durationMs,
    setDurationMs,
    drawCount,
    setDrawCount,
    spinning,
    spinNonce,
    targetIndex,
    pendingWinners,
    winner: winners[0] ?? null,
    winners,
    history,
    spin,
    cancelRitual,
    handleSpinComplete,
    addEntry,
    removeEntry,
    shuffle,
    resetEntries,
  };
}

export interface OriasUndianProps {
  /** Which of the 6 iconic Orias Undian styles to display */
  variant?: OriasSpinnerStyle;
  /** Initial list of choices/participants (or Tarot deck cards) */
  initialEntries?: readonly OriasSpinnerEntry[];
  /** Automatically remove winner(s) from entries after each draw (default false) */
  eliminateWinner?: boolean;
  /** Custom spin/shuffle duration in ms (1000..15000). Defaults per style. */
  durationMs?: number;
  /** Show interactive duration preset + custom slider controls for end-users (default true) */
  showDurationControl?: boolean;
  /** Initial number of cards to draw (1..5) for Mystic Card Draw (default 1) */
  drawCount?: number;
  /** Show interactive entry manager panel beside the stage (default true) */
  showEntryManager?: boolean;
  /** Primary action button text */
  actionLabel?: string;
  /** Callback fired once the animation settles on the primary winning entry */
  onSelectWinner?: (entry: OriasSpinnerEntry) => void;
  /** Callback fired with all drawn entries in order (1..5 for Mystic Card Draw) */
  onSelectWinners?: (entries: OriasSpinnerEntry[]) => void;
  /** Omit outer crystal card container when embedded inside another card/stage (default false) */
  frameless?: boolean;
  className?: string;
  testId?: string;
}

const DEFAULT_ENTRIES: readonly OriasSpinnerEntry[] = [
  { id: 'e1', label: 'Ramen Pedas' },
  { id: 'e2', label: 'Sushi Salmon' },
  { id: 'e3', label: 'Nasi Padang' },
  { id: 'e4', label: 'Ayam Geprek' },
  { id: 'e5', label: 'Pizza Keju' },
  { id: 'e6', label: 'Sate Taichan' },
];

/**
 * OriasUndian — Complete Playful Magical Random Picker, Gacha & Tarot Draw Component
 * Supports 6 hyper-animated visual styles, custom spin duration (dev prop + user slider),
 * multi-step 1-5 card Tarot/Gacha draw, weighted odds, elimination mode, and celebratory reveals!
 */
export function OriasUndian({
  variant = 'crystal-wheel',
  initialEntries = DEFAULT_ENTRIES,
  eliminateWinner = false,
  durationMs,
  showDurationControl = true,
  drawCount = 1,
  showEntryManager = true,
  actionLabel,
  onSelectWinner,
  onSelectWinners,
  frameless = false,
  className = '',
  testId = `orias-undian-${variant}`,
}: OriasUndianProps) {
  const [newLabel, setNewLabel] = useState('');
  const sp = useOriasUndian({
    initialEntries,
    variant,
    eliminateWinner,
    durationMs,
    drawCount,
    onSelectWinner,
    onSelectWinners,
  });

  const resolvedActionLabel =
    actionLabel ??
    (variant === 'arcane-gachapon'
      ? 'Putar Tuas Gacha ✦'
      : variant === 'mystic-card-draw'
        ? `Mulai Kocok (${sp.drawCount} Kartu) ✦`
        : variant === 'lucky-reel'
          ? 'Tarik Gulungan Slot ✦'
          : variant === 'crystal-vortex-draw'
            ? 'Aktifkan Pusaran ✦'
            : variant === 'oracle-coin-cube'
              ? 'Lempar Takdir 3D ✦'
              : 'Putar Roda Kristal ✦');

  const durationSeconds = (sp.durationMs / 1000).toFixed(1).replace(/\.0$/, '');

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    sp.addEntry(newLabel);
    setNewLabel('');
  };

  return (
    <div
      data-testid={testId}
      className={`${
        frameless
          ? ''
          : 'rounded-[26px] border-[1.5px] border-[#DCE6F7] bg-gradient-to-br from-[#FFFFFF] via-[#FBFBFF] to-[#F3F8FF] p-5 sm:p-6 shadow-[0_7px_0_rgba(147,210,255,0.36),0_22px_48px_-26px_rgba(82,39,204,0.22)]'
      } ${className}`}
    >
      <div
        className={`grid grid-cols-1 ${
          showEntryManager ? 'lg:grid-cols-12 gap-6 items-start' : ''
        }`}
      >
        {/* LEFT / MAIN: Animated Magical Spinner Stage */}
        <div
          className={`${
            showEntryManager ? 'lg:col-span-7' : ''
          } flex flex-col items-center gap-4`}
        >
          <OriasSpinnerStage
            variant={variant}
            entries={sp.entries}
            spinNonce={sp.spinNonce}
            targetIndex={sp.targetIndex}
            targetWinners={sp.pendingWinners}
            durationMs={sp.durationMs}
            drawCount={sp.drawCount}
            onDrawCountChange={sp.setDrawCount}
            spinning={sp.spinning}
            winner={sp.winner}
            winners={sp.winners}
            onSpinComplete={sp.handleSpinComplete}
            onRequestSpin={sp.spin}
            onCancelRitual={sp.cancelRitual}
            testId={`${testId}-stage`}
          />

          {/* Primary Spin CTA + Quick Shuffle */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <OriasButton
              variant="primary"
              size="lg"
              iconId="spark-prism"
              loading={sp.spinning && variant !== 'mystic-card-draw'}
              disabled={sp.spinning || sp.entries.length === 0}
              onClick={sp.spin}
            >
              <span>
                {sp.spinning
                  ? variant === 'mystic-card-draw'
                    ? 'Ritual Kartu Berlangsung...'
                    : 'Mengundi Takdir...'
                  : resolvedActionLabel}
              </span>
            </OriasButton>

            <OriasButton
              variant="ice"
              size="md"
              iconId="swap"
              disabled={sp.spinning || sp.entries.length < 2}
              onClick={sp.shuffle}
            >
              <span>Acak Urutan</span>
            </OriasButton>
          </div>

          {/* Interactive Custom Spin Duration Control (Presets + Smooth Slider) */}
          {showDurationControl && (
            <div
              data-testid={`${testId}-duration-control`}
              className="w-full max-w-[440px] rounded-[18px] border border-[#DCE6F7] bg-white/90 px-4 py-3 shadow-[0_3px_0_rgba(147,210,255,0.28)] space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#545A6E]">
                  {variant === 'mystic-card-draw'
                    ? 'Durasi Kocok Kartu'
                    : 'Durasi Putaran Gacha'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EFEAFE] border border-[#D4C5FC] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#5227CC]">
                  ✦ {durationSeconds} detik
                </span>
              </div>

              {/* 4 Playful Speed Presets */}
              <div className="grid grid-cols-4 gap-1.5">
                {ORIAS_DURATION_PRESETS.map((preset) => {
                  const isActive = sp.durationMs === preset.durationMs;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      disabled={sp.spinning}
                      onClick={() => sp.setDurationMs(preset.durationMs)}
                      className={`rounded-[11px] border px-2 py-1.5 text-[11px] font-bold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                        isActive
                          ? 'border-[#5227CC] bg-gradient-to-b from-[#6D44EA] to-[#5227CC] text-white shadow-[0_3px_0_#3B1899]'
                          : 'border-[#DCE6F7] bg-[#F8FAFF] text-[#454D66] hover:border-[#93D2FF] hover:text-[#5227CC]'
                      }`}
                    >
                      <span className="block leading-tight">{preset.label}</span>
                      <span
                        className={`block font-mono text-[9px] mt-0.5 ${
                          isActive ? 'text-[#FFE885]' : 'text-[#7C86A2]'
                        }`}
                      >
                        {preset.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Fine-Tune Duration Slider (1.0s - 15.0s) powered by OriasSlider */}
              <div className="pt-1">
                <OriasSlider
                  min={ORIAS_MIN_SPIN_DURATION_MS}
                  max={ORIAS_MAX_SPIN_DURATION_MS}
                  step={500}
                  value={sp.durationMs}
                  disabled={sp.spinning}
                  size="sm"
                  tone="prism"
                  showMinMax
                  showValueBadge={false}
                  showTooltip="auto"
                  ariaLabel="Atur durasi gacha dalam detik"
                  formatValue={(ms) => `${(ms / 1000).toFixed(1).replace(/\.0$/, '')}d`}
                  onChange={sp.setDurationMs}
                  testId={`${testId}-duration-slider`}
                />
              </div>
            </div>
          )}

          {/* Winner Celebration Announcement Strip (Single or Multi-Card Tarot Spread) */}
          {sp.winners.length > 0 && !sp.spinning && (
            <div
              role="status"
              aria-live="polite"
              data-testid={`${testId}-winner`}
              className="orias-stat-star-pop w-full max-w-[440px] rounded-[18px] border-2 border-[#FFD426] bg-gradient-to-r from-[#FFFDF2] via-[#FFFFFF] to-[#F5F1FF] px-4 py-3 shadow-[0_5px_0_rgba(255,212,38,0.45)]"
            >
              {sp.winners.length === 1 ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                      ✦ HASIL UNDIAN TERPILIH
                    </p>
                    <p className="font-display text-lg font-extrabold text-[#1A1429] truncate">
                      {sp.winners[0].label}
                    </p>
                  </div>
                  <span className="shrink-0 text-2xl text-[#FFD426] drop-shadow-[0_1px_2px_#1A1429]">
                    ✦
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                      ✦ {sp.winners.length} KARTU TAKDIR TERUNGKAP
                    </p>
                    <span className="text-lg text-[#FFD426] drop-shadow-[0_1px_1px_#1A1429]">
                      ✦
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {sp.winners.map((card, idx) => (
                      <div
                        key={`${card.id}-${idx}`}
                        className="inline-flex items-center gap-1.5 rounded-[11px] border border-[#D4C5FC] bg-white px-2.5 py-1 shadow-2xs"
                      >
                        <span className="font-mono text-[10px] font-extrabold text-[#5227CC]">
                          {ROMAN_CARD_NUMERALS[idx] ?? idx + 1} ·{' '}
                          {getCardSpreadSlotLabel(idx, sp.winners.length)}:
                        </span>
                        <span className="font-display text-xs font-extrabold text-[#1A1429]">
                          {card.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT: Interactive Entry Manager & Winner History */}
        {showEntryManager && (
          <div className="lg:col-span-5 rounded-[20px] border border-[#DCE6F7] bg-white/95 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-sm font-bold text-[#1A1429]">
                  Daftar Pilihan ({sp.entries.length})
                </h3>
                <p className="text-[11px] text-[#545A6E]">
                  Tambah, hapus, atau aktifkan mode eliminasi otomatis.
                </p>
              </div>
              <button
                type="button"
                disabled={sp.spinning}
                onClick={sp.resetEntries}
                className="text-[11px] font-bold text-[#5227CC] hover:underline cursor-pointer disabled:opacity-50"
              >
                Reset
              </button>
            </div>

            {/* Add New Entry Input */}
            <form onSubmit={handleAddSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="Tambah nama / kartu baru..."
                aria-label="Tambah pilihan undian baru"
                className="orias-input-prism flex-1 h-10 px-3 text-xs text-[#1A1429] placeholder:text-[#8A94AC]"
              />
              <OriasButton
                type="submit"
                variant="citrine"
                size="sm"
                iconId="plus-chamfer"
                disabled={!newLabel.trim()}
              >
                <span>Tambah</span>
              </OriasButton>
            </form>

            {/* Elimination Toggle */}
            <OriasCheckbox
              checked={sp.eliminateWinner}
              onChange={sp.setEliminateWinner}
              label="Eliminasi pemenang setelah terpilih"
              size="sm"
              testId={`${testId}-eliminate`}
            />

            {/* Entry Chips List */}
            <OriasScrollArea
              surface="inset"
              edgeInset={4}
              depKey={sp.entries.length}
              viewportClassName="max-h-[212px] space-y-1.5"
            >
              {sp.entries.map((entry, idx) => {
                const pal = ORIAS_WHEEL_PALETTE[idx % ORIAS_WHEEL_PALETTE.length];
                return (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-2 rounded-[11px] border border-[#E6ECF7] bg-[#F9FBFF] px-3 py-1.5 text-xs"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: pal.fill }}
                      />
                      <span className="font-semibold text-[#1A1429] truncate">
                        {entry.label}
                      </span>
                    </span>
                    <button
                      type="button"
                      disabled={sp.spinning || sp.entries.length <= 2}
                      onClick={() => sp.removeEntry(entry.id)}
                      aria-label={`Hapus ${entry.label}`}
                      className="text-[#8A94AC] hover:text-[#BE123C] font-bold px-1 cursor-pointer disabled:opacity-30"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </OriasScrollArea>

            {/* Winner History Ribbon */}
            {sp.history.length > 0 && (
              <div className="pt-3 border-t border-[#E9ECF2] space-y-1.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#545A6E]">
                  Riwayat Terpilih
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {sp.history.map((h, i) => (
                    <span
                      key={`${h.id}-${i}`}
                      className="px-2 py-0.5 rounded-full bg-[#EFEAFE] border border-[#D4C5FC] text-[11px] font-semibold text-[#5227CC]"
                    >
                      #{sp.history.length - i} {h.label}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
