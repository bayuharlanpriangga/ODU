import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasBloopIcon } from '../Icons/UIIcons/OriasBloopIcon';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasProgress } from '../Loading/OriasProgress';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { OriasTabs } from '../Tabs/OriasTabs';
import {
  computeUnifiedProfileLevel,
  formatQuestCountdown,
} from '../../lib/utils/TemplatePages/profileEcosystem';
import {
  ORIAS_QUEST_CADENCE_LABELS,
  abandonQuest,
  acceptQuest,
  claimQuestReward,
  computeActiveQuestAverageProgress,
  createSampleProjectQuests,
  filterQuestsByCadence,
  getQuestCounts,
  getQuestProgressPercent,
  isQuestReadyToClaim,
  recordQuestActivity,
  resolveQuestScrollTriggerState,
  type OriasQuestActivityResult,
  type OriasQuestCadence,
  type OriasQuestCounts,
  type OriasQuestItem,
  type OriasQuestScrollTriggerState,
} from '../../lib/utils/Modals/questScroll';

export interface OriasQuestClaimPayload {
  quest: OriasQuestItem;
  rewardExp: number;
  rewardBloop: number;
}

export interface OriasQuestContextValue {
  quests: readonly OriasQuestItem[];
  counts: OriasQuestCounts;
  triggerState: OriasQuestScrollTriggerState;
  averageProgress: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Real-time activity tracker: call whenever the user performs a real action in the host app */
  trackActivity: (eventKey: string, amount?: number) => OriasQuestActivityResult;
  setQuests: (next: OriasQuestItem[]) => void;
}

const OriasQuestContext = createContext<OriasQuestContextValue | null>(null);

/**
 * useOriasQuest — Access real-time project quest state and emit real app activities
 * via `trackActivity(eventKey, amount)` anywhere inside `OriasQuestProvider`.
 */
export function useOriasQuest(): OriasQuestContextValue | null {
  return useContext(OriasQuestContext);
}

export interface OriasQuestProviderProps {
  /** Controlled quest list (e.g. from Firestore/API snapshot), or omit to manage internally */
  quests?: readonly OriasQuestItem[];
  /** Initial quests when uncontrolled */
  initialQuests?: readonly OriasQuestItem[];
  onQuestsChange?: (next: OriasQuestItem[]) => void;
  /** Fires automatically the moment a real-time activity completes an active quest (100%) */
  onQuestCompleted?: (completed: readonly OriasQuestItem[]) => void;
  children: ReactNode;
}

/**
 * OriasQuestProvider — Real-time Activity Listener & Quest State Bridge for a single project.
 * Wrap your app (e.g. Habit Tracker) so real user actions call `trackActivity('habit.complete')`
 * and automatically update accepted active quests in real time without manual progress buttons.
 */
export function OriasQuestProvider({
  quests: controlledQuests,
  initialQuests,
  onQuestsChange,
  onQuestCompleted,
  children,
}: OriasQuestProviderProps) {
  const [internalQuests, setInternalQuests] = useState<OriasQuestItem[]>(() =>
    initialQuests ? [...initialQuests] : createSampleProjectQuests()
  );
  const [open, setOpen] = useState(false);

  const quests = controlledQuests ?? internalQuests;
  const questsRef = useRef(quests);
  questsRef.current = quests;

  const setQuests = useCallback(
    (next: OriasQuestItem[]) => {
      if (controlledQuests === undefined) {
        setInternalQuests(next);
      }
      onQuestsChange?.(next);
    },
    [controlledQuests, onQuestsChange]
  );

  const trackActivity = useCallback(
    (eventKey: string, amount = 1): OriasQuestActivityResult => {
      const result = recordQuestActivity(questsRef.current, eventKey, amount);
      if (result.updatedIds.length > 0) {
        setQuests(result.quests);
        if (result.newlyCompleted.length > 0) {
          onQuestCompleted?.(result.newlyCompleted);
        }
      }
      return result;
    },
    [setQuests, onQuestCompleted]
  );

  const counts = useMemo(() => getQuestCounts(quests), [quests]);
  const triggerState = useMemo(() => resolveQuestScrollTriggerState(quests), [quests]);
  const averageProgress = useMemo(() => computeActiveQuestAverageProgress(quests), [quests]);

  const value = useMemo<OriasQuestContextValue>(
    () => ({
      quests,
      counts,
      triggerState,
      averageProgress,
      open,
      setOpen,
      trackActivity,
      setQuests,
    }),
    [quests, counts, triggerState, averageProgress, open, trackActivity, setQuests]
  );

  return (
    <OriasQuestContext.Provider value={value}>
      {children}
    </OriasQuestContext.Provider>
  );
}

export interface OriasQuestModalProps {
  /** Controls whether the Enchanted Quest Scroll is unfurled */
  open: boolean;
  onClose: () => void;
  /** Isolated project name hosting this quest scroll (e.g. `'Habit Tracker'`, `'Programming'`) */
  projectName?: string;
  /** Global user account display name shown on the unified EXP bar (e.g. `'Bayu Harlan'`) */
  userName?: string;
  /** Optional subtitle displayed beneath the scroll title */
  subtitle?: string;
  /** Optional controlled quest list belonging to this project (auto-reads OriasQuestProvider when omitted) */
  quests?: readonly OriasQuestItem[];
  onQuestsChange?: (next: OriasQuestItem[]) => void;
  /** Maximum active quests allowed simultaneously (default `4`) */
  maxActive?: number;
  /** Current unified Global Profile EXP (`user_profiles.total_exp`) */
  globalExp?: number;
  /** Current unified Bloop currency balance (`user_profiles.bloop_balance`) */
  bloopBalance?: number;
  /** Fires whenever a completed quest is claimed, sending +EXP & +Bloop to the user's Global Profile */
  onClaimQuest?: (payload: OriasQuestClaimPayload) => void;
  testId?: string;
}

type CadenceFilter = OriasQuestCadence | 'all';

const CADENCE_TABS: readonly { id: CadenceFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'daily', label: 'Harian' },
  { id: 'weekly', label: 'Mingguan' },
  { id: 'epic', label: 'Utama' },
];

function DifficultyStars({ count }: { count: 1 | 2 | 3 }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Tingkat bintang ${count}`}>
      {[1, 2, 3].map((n) => (
        <svg key={n} width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 1L9.9 6.1L15 8L9.9 9.9L8 15L6.1 9.9L1 8L6.1 6.1L8 1Z"
            fill={n <= count ? '#FFD426' : '#DDE5F3'}
            stroke={n <= count ? '#C99600' : '#BAC6DC'}
            strokeWidth="0.9"
          />
        </svg>
      ))}
    </span>
  );
}

/**
 * Sculpted Royal Amethyst & Citrine Gold Vertical Scroll Spindle Rod.
 * Paired on the left and right edges of the unfurling scroll modal.
 */
function ScrollSpindleRod({ side }: { side: 'left' | 'right' }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      aria-hidden="true"
      className="relative flex flex-col items-center justify-between h-full w-[24px] sm:w-[32px] select-none pointer-events-none"
    >
      {/* Top Turned Citrine Gold Finial + Ice Crystal Crown Gem */}
      <svg
        viewBox="0 0 36 44"
        className="w-[28px] sm:w-[36px] h-[34px] sm:h-[44px] -mt-[18px] sm:-mt-[22px] shrink-0 drop-shadow-[0_4px_10px_rgba(26,20,41,0.4)]"
        fill="none"
      >
        <defs>
          <linearGradient id={`${uid}-gold-t`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B88000" />
            <stop offset="35%" stopColor="#FFE98A" />
            <stop offset="55%" stopColor="#FFD426" />
            <stop offset="100%" stopColor="#996800" />
          </linearGradient>
          <linearGradient id={`${uid}-gem-t`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E6F5FF" />
            <stop offset="48%" stopColor="#49A6F2" />
            <stop offset="100%" stopColor="#5227CC" />
          </linearGradient>
        </defs>
        {/* Top Prism Gem */}
        <polygon
          points="18,2 25,13 18,22 11,13"
          fill={`url(#${uid}-gem-t)`}
          stroke="#1A1429"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <polygon points="18,5 21,13 18,18 15,13" fill="#FFFFFF" fillOpacity="0.55" />
        {/* Turned Gold Collar */}
        <rect x="6" y="22" width="24" height="7" rx="3.5" fill={`url(#${uid}-gold-t)`} stroke="#1A1429" strokeWidth="1.8" />
        <rect x="3" y="30" width="30" height="10" rx="4" fill={`url(#${uid}-gold-t)`} stroke="#1A1429" strokeWidth="1.9" />
      </svg>

      {/* Cylindrical Royal Amethyst Wood Spindle Shaft */}
      <div
        className="relative flex-1 w-[18px] sm:w-[24px] -my-1 border-x-2 border-[#1A1429] shadow-[inset_0_0_12px_rgba(26,20,41,0.35)]"
        style={{
          background:
            'linear-gradient(90deg, #1E0D4D 0%, #5227CC 32%, #8A6BF6 50%, #341585 82%, #140836 100%)',
        }}
      >
        {/* Ornamental Golden Filigree Rings Along the Rod */}
        <span className="absolute inset-x-0 top-8 h-[4px] bg-gradient-to-r from-[#B88000] via-[#FFF099] to-[#996800] border-y border-[#1A1429]/70" />
        <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[6px] bg-gradient-to-r from-[#B88000] via-[#FFF099] to-[#996800] border-y border-[#1A1429]/70" />
        <span className="absolute inset-x-0 bottom-8 h-[4px] bg-gradient-to-r from-[#B88000] via-[#FFF099] to-[#996800] border-y border-[#1A1429]/70" />
      </div>

      {/* Bottom Turned Citrine Gold Finial + Hanging Silk Ribbon Tassel */}
      <svg
        viewBox="0 0 36 58"
        className="w-[28px] sm:w-[36px] h-[44px] sm:h-[58px] -mb-[26px] sm:-mb-[34px] shrink-0 drop-shadow-[0_6px_10px_rgba(26,20,41,0.38)]"
        fill="none"
      >
        <defs>
          <linearGradient id={`${uid}-gold-b`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B88000" />
            <stop offset="35%" stopColor="#FFE98A" />
            <stop offset="55%" stopColor="#FFD426" />
            <stop offset="100%" stopColor="#996800" />
          </linearGradient>
        </defs>
        <rect x="3" y="4" width="30" height="10" rx="4" fill={`url(#${uid}-gold-b)`} stroke="#1A1429" strokeWidth="1.9" />
        <rect x="6" y="15" width="24" height="7" rx="3.5" fill={`url(#${uid}-gold-b)`} stroke="#1A1429" strokeWidth="1.8" />
        <circle cx="18" cy="27" r="4.5" fill={`url(#${uid}-gold-b)`} stroke="#1A1429" strokeWidth="1.8" />
        {/* Silk Ribbon Tassel */}
        <path
          d={
            side === 'left'
              ? 'M15 31 L10 54 L17 48 L22 55 L21 31 Z'
              : 'M15 31 L14 55 L19 48 L26 54 L21 31 Z'
          }
          fill={side === 'left' ? '#5227CC' : '#49A6F2'}
          stroke="#1A1429"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function ScrollTopCrest() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-30 drop-shadow-[0_4px_10px_rgba(82,39,204,0.4)]"
    >
      <svg width="96" height="28" viewBox="0 0 96 28" fill="none">
        <path
          d="M8 18 Q22 9 38 14 Q26 20 14 21 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M88 18 Q74 9 58 14 Q70 20 82 21 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M35 15 L48 3 L61 15 L48 25 Z"
          fill="#5227CC"
          stroke="#1A1429"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M48 7 L50.2 12.6 L55.8 14.8 L50.2 17 L48 22.6 L45.8 17 L40.2 14.8 L45.8 12.6 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="14.8" r="1.8" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

/**
 * OriasQuestModal — Enchanted Royal Archmage Scroll Modal.
 * - Unfurls smoothly from the dead center outward (left & right sculpted rods roll apart simultaneously)
 *   and rolls smoothly back to the center when closed.
 * - Isolated per project: displays only the host app's quests while routing claimed +EXP directly to
 *   the user's Global Profile via `onClaimQuest`.
 * - Enforces explicit acceptance: progress only advances on quests that have been accepted.
 */
export function OriasQuestModal({
  open,
  onClose,
  projectName = 'Habit Tracker',
  userName = 'Bayu Harlan',
  subtitle = 'Ambil misi untuk mulai mencatat progres otomatis — hadiah +EXP langsung masuk ke akunmu.',
  quests: controlledQuests,
  onQuestsChange,
  maxActive = 4,
  globalExp: controlledGlobalExp,
  bloopBalance: controlledBloop,
  onClaimQuest,
  testId = 'orias-quest-modal',
}: OriasQuestModalProps) {
  const questCtx = useOriasQuest();
  const [internalQuests, setInternalQuests] = useState<OriasQuestItem[]>(() =>
    createSampleProjectQuests()
  );
  const [internalBonusExp, setInternalBonusExp] = useState(0);
  const [internalBonusBloop, setInternalBonusBloop] = useState(0);

  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const [cadenceFilter, setCadenceFilter] = useState<CadenceFilter>('all');
  const [slotNotice, setSlotNotice] = useState<string | null>(null);
  const [claimPopup, setClaimPopup] = useState<{
    id: number;
    exp: number;
    bloop: number;
    title: string;
  } | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const quests = controlledQuests ?? questCtx?.quests ?? internalQuests;
  const effectiveExp =
    controlledGlobalExp !== undefined
      ? controlledGlobalExp
      : 15_490 + internalBonusExp;
  const effectiveBloop =
    controlledBloop !== undefined
      ? controlledBloop
      : 1_250 + internalBonusBloop;

  const levelSummary = useMemo(
    () => computeUnifiedProfileLevel([effectiveExp]),
    [effectiveExp]
  );

  const counts = useMemo(() => getQuestCounts(quests), [quests]);

  // Sort quests: ready-to-claim first, then active, then available, then claimed
  const visibleQuests = useMemo(() => {
    const filtered = filterQuestsByCadence(quests, cadenceFilter);
    const rank = (q: OriasQuestItem) => {
      if (isQuestReadyToClaim(q)) return 0;
      if (q.status === 'active') return 1;
      if (q.status === 'available') return 2;
      return 3;
    };
    return [...filtered].sort((a, b) => rank(a) - rank(b));
  }, [quests, cadenceFilter]);

  useEffect(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (open) {
      setMounted(true);
      setClosing(false);
    } else if (mounted) {
      setClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        setMounted(false);
        setClosing(false);
      }, 340);
    }

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, [open]);

  useEffect(() => {
    if (!mounted || closing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mounted, closing, onClose]);

  useEffect(() => {
    if (!mounted) return;
    const timer = window.setInterval(() => setNowMs(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, [mounted]);

  useEffect(() => {
    if (!claimPopup) return;
    const timer = window.setTimeout(() => setClaimPopup(null), 1600);
    return () => window.clearTimeout(timer);
  }, [claimPopup]);

  const updateQuests = (next: OriasQuestItem[]) => {
    if (controlledQuests === undefined) {
      if (questCtx) questCtx.setQuests(next);
      else setInternalQuests(next);
    }
    onQuestsChange?.(next);
  };

  const handleAccept = (questId: string) => {
    const res = acceptQuest(quests, questId, maxActive);
    if (!res.accepted) {
      if (res.reason === 'limit-reached') {
        setSlotNotice(
          `Slot quest aktif penuh (${maxActive}/${maxActive}). Selesaikan atau lepas salah satu misi dulu.`
        );
      }
      return;
    }
    setSlotNotice(null);
    updateQuests(res.quests);
  };

  const handleAbandon = (questId: string) => {
    setSlotNotice(null);
    updateQuests(abandonQuest(quests, questId));
  };

  const handleClaim = (questId: string) => {
    const { quests: nextQuests, claimed } = claimQuestReward(quests, questId);
    if (!claimed) return;
    setSlotNotice(null);
    updateQuests(nextQuests);

    const bloop = claimed.rewardBloop ?? 0;
    if (controlledGlobalExp === undefined) {
      setInternalBonusExp((prev) => prev + claimed.rewardExp);
    }
    if (controlledBloop === undefined) {
      setInternalBonusBloop((prev) => prev + bloop);
    }

    setClaimPopup({
      id: Date.now(),
      exp: claimed.rewardExp,
      bloop,
      title: claimed.title,
    });

    onClaimQuest?.({
      quest: claimed,
      rewardExp: claimed.rewardExp,
      rewardBloop: bloop,
    });
  };

  const handleResetDemo = () => {
    setSlotNotice(null);
    updateQuests(createSampleProjectQuests());
  };

  if (!mounted || typeof document === 'undefined') return null;

  const slotsFull = counts.active >= maxActive;

  return createPortal(
    <div
      data-testid={testId}
      role="dialog"
      aria-modal="true"
      aria-label={`Gulungan Quest ${projectName}`}
      className="fixed inset-0 z-[72] flex items-center justify-center p-3 sm:p-6"
    >
      {/* Enchanted Starlit Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 bg-[#140B2D]/60 backdrop-blur-[5px] transition-opacity duration-300 ${
          closing ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Center-Outward Unfurling Scroll Stage */}
      <div
        className={`orias-scroll-stage relative z-10 w-full max-w-[760px] max-h-[86vh] flex items-stretch ${
          closing ? 'orias-scroll-stage-close' : 'orias-scroll-stage-open'
        }`}
      >
        {/* Left Sculpted Roller Rod (rolls outward from center -> left) */}
        <div
          className={`relative z-30 shrink-0 ${
            closing ? 'orias-scroll-rod-left-close' : 'orias-scroll-rod-left-open'
          }`}
        >
          <ScrollSpindleRod side="left" />
        </div>

        {/* Illuminated Parchment Scroll Sheet (unmasks from center outward) */}
        <div
          className={`relative z-20 flex-1 min-w-0 -mx-[10px] sm:-mx-[14px] flex flex-col max-h-[86vh] ${
            closing ? 'orias-scroll-sheet-close' : 'orias-scroll-sheet-open'
          }`}
        >
          {/* Archmage Winged Seal Crest at Top Center */}
          <ScrollTopCrest />

          {/* Main Parchment Sheet Frame */}
          <div
            className="relative flex flex-col flex-1 min-h-0 rounded-[8px] border-y-[2.5px] border-[#1A1429] shadow-[0_26px_64px_-18px_rgba(20,11,45,0.62)] overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, #FFFDF6 0%, #FAF7FF 52%, #F3F9FF 100%)',
            }}
          >
            {/* Top & Bottom Inner Golden-Prism Filigree Trim */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] z-20"
              style={{
                background:
                  'linear-gradient(90deg, #5227CC 0%, #49A6F2 35%, #FFD426 50%, #49A6F2 65%, #5227CC 100%)',
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] z-20"
              style={{
                background:
                  'linear-gradient(90deg, #5227CC 0%, #49A6F2 35%, #FFD426 50%, #49A6F2 65%, #5227CC 100%)',
              }}
            />

            {/* Realistic Curved Rolled-Edge Shading Next to Left & Right Spindles */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-7 sm:w-10 z-10"
              style={{
                background:
                  'linear-gradient(90deg, rgba(44,22,104,0.22) 0%, rgba(82,39,204,0.08) 42%, rgba(255,255,255,0) 100%)',
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-7 sm:w-10 z-10"
              style={{
                background:
                  'linear-gradient(270deg, rgba(44,22,104,0.22) 0%, rgba(82,39,204,0.08) 42%, rgba(255,255,255,0) 100%)',
              }}
            />

            {/* Floating Claim Celebration Banner */}
            {claimPopup && (
              <div
                key={claimPopup.id}
                aria-live="polite"
                className="orias-quest-claim-float pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-40 rounded-[13px] border border-[#FFD426] bg-[#1A1429]/95 px-4 py-2 text-center shadow-[0_14px_30px_-8px_rgba(82,39,204,0.55)]"
              >
                <p className="inline-flex items-center justify-center gap-1.5 font-display text-xs font-extrabold text-[#FFD426]">
                  <span>+{claimPopup.exp} EXP</span>
                  {claimPopup.bloop > 0 ? (
                    <>
                      <span>·</span>
                      <OriasBloopIcon size={14} />
                      <span>+{claimPopup.bloop} Bloop</span>
                    </>
                  ) : null}
                </p>
                <p className="text-[10px] font-medium text-[#DCEBFF]">
                  {claimPopup.title} tuntas!
                </p>
              </div>
            )}

            {/* Inner Scroll Content Wrapper */}
            <div className="orias-scroll-ink-reveal relative z-10 flex flex-col flex-1 min-h-0 px-5 sm:px-9 pt-5 pb-5">
              {/* Scroll Header: Title + Close Button */}
              <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#E5DCFA]">
                <div className="min-w-0">
                  <h2 className="font-display text-base sm:text-lg font-extrabold text-[#1A1429] leading-tight">
                    Papan Misi Petualangan
                  </h2>
                  <p className="text-[11px] sm:text-xs text-[#545A6E] mt-1 leading-snug">
                    {subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup gulungan quest"
                  className="w-8 h-8 rounded-[10px] border border-[#D8CEFA] bg-white/90 hover:border-[#49A6F2] hover:bg-[#EDF7FF] text-[#1A1429] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <OriasAnimatedIcon iconId="close" size={14} variant="mono" compact />
                </button>
              </div>

              {/* Global Account EXP & Active Slot Strip */}
              <div className="mt-3 rounded-[14px] border border-[#DDD3FA] bg-white/85 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-[0_8px_20px_-16px_rgba(82,39,204,0.3)]">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-[11px] bg-gradient-to-br from-[#5227CC] via-[#49A6F2] to-[#FFD426] p-[1.5px] shrink-0">
                    <div className="w-full h-full rounded-[9.5px] bg-[#1A1429] flex flex-col items-center justify-center leading-none">
                      <span className="font-mono text-[7px] font-bold text-[#93D2FF]">LV</span>
                      <span className="font-display text-xs font-black text-[#FFD426]">
                        {levelSummary.level}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-extrabold">
                      <span className="text-[#1A1429] truncate">
                        {userName} · {levelSummary.totalExp.toLocaleString('id-ID')} EXP
                      </span>
                      <span className="text-[#5227CC] shrink-0">
                        {levelSummary.expIntoLevel}/{levelSummary.expForNextLevel}
                      </span>
                    </div>
                    <OriasProgress
                      value={levelSummary.progressPercent}
                      size="sm"
                      tone="prism"
                      showValue={false}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-1.5 sm:pt-0 border-t sm:border-t-0 border-[#ECE6FA] font-mono text-[10.5px]">
                  <span className="font-bold text-[#545A6E]">
                    Aktif:{' '}
                    <strong className="text-[#5227CC] font-extrabold">
                      {counts.active}/{maxActive}
                    </strong>
                  </span>
                  <span className="h-3 w-px bg-[#DDE6F5]" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1 font-extrabold text-[#5227CC]">
                    <OriasBloopIcon size={15} />
                    <span>{effectiveBloop.toLocaleString('id-ID')} Bloop</span>
                  </span>
                </div>
              </div>

              {/* Filter Cadence Row */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <OriasTabs<CadenceFilter>
                  ariaLabel="Filter jenis quest"
                  value={cadenceFilter}
                  onChange={(next) => setCadenceFilter(next)}
                  size="xs"
                  track="none"
                  tabs={CADENCE_TABS}
                />
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold text-[#64748B]">
                    {counts.readyToClaim > 0
                      ? `${counts.readyToClaim} siap diklaim ✦`
                      : `${counts.claimed} tuntas · ${counts.available} tersedia`}
                  </span>
                  {counts.claimed > 0 && (
                    <button
                      type="button"
                      onClick={handleResetDemo}
                      className="px-2 py-0.5 rounded-[7px] font-mono text-[10px] font-bold text-[#5227CC] hover:bg-[#F3EEFF] transition-colors cursor-pointer"
                    >
                      Segarkan
                    </button>
                  )}
                </div>
              </div>

              {slotNotice && (
                <p className="mt-2 rounded-[10px] border border-[#FFE066] bg-[#FFFBEB] px-3 py-1.5 text-[11px] font-semibold text-[#926200]">
                  {slotNotice}
                </p>
              )}

              {/* Scrollable Quest Parchment List */}
              <OriasScrollArea
                surface="inset"
                edgeInset={6}
                depKey={visibleQuests.length}
                className="mt-3 flex-1 min-h-0 flex flex-col"
                viewportClassName="flex-1 min-h-0 space-y-2.5"
              >
                {visibleQuests.map((quest) => {
                  const pct = getQuestProgressPercent(quest);
                  const ready = isQuestReadyToClaim(quest);
                  const countdown = formatQuestCountdown(quest.expiresAt, nowMs);

                  return (
                    <article
                      key={quest.id}
                      data-testid={`scroll-quest-${quest.id}`}
                      className={`relative rounded-[14px] border p-3.5 transition-all ${
                        ready
                          ? 'bg-gradient-to-r from-[#FFFDF0] via-[#FFFFFF] to-[#EFF7FF] border-[#FFD426] shadow-[0_10px_24px_-14px_rgba(229,184,0,0.48)]'
                          : quest.status === 'active'
                            ? 'bg-white border-[#B9A4F7] shadow-[0_10px_22px_-16px_rgba(82,39,204,0.28)]'
                            : quest.status === 'claimed'
                              ? 'bg-[#F8FAFC]/80 border-[#E2E8F0] opacity-72'
                              : 'bg-white/92 border-[#E2E8F5] hover:border-[#93D2FF]'
                      }`}
                    >
                      {/* Left Ribbon Bar */}
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-3 bottom-3 w-[3.5px] rounded-r-full"
                        style={{
                          background: ready
                            ? 'linear-gradient(180deg, #FFD426 0%, #E5A800 100%)'
                            : quest.status === 'active'
                              ? 'linear-gradient(180deg, #5227CC 0%, #49A6F2 100%)'
                              : quest.status === 'claimed'
                                ? '#CBD5E1'
                                : '#D8CEFA',
                        }}
                      />

                      <div className="pl-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        {/* Left Details */}
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] font-extrabold uppercase text-[#5227CC]">
                              {ORIAS_QUEST_CADENCE_LABELS[quest.cadence]}
                            </span>
                            <DifficultyStars count={quest.difficulty} />
                            {countdown && quest.status !== 'claimed' && (
                              <span className="font-mono text-[10px] font-semibold text-[#64748B]">
                                · {countdown}
                              </span>
                            )}
                          </div>

                          <h3 className="font-display text-xs sm:text-[13.5px] font-extrabold text-[#1A1429] leading-snug">
                            {quest.title}
                          </h3>
                          <p className="text-[11px] text-[#545A6E] leading-relaxed">
                            {quest.description}
                          </p>

                          {/* Active Progress Bar OR Locked Hint */}
                          {quest.status === 'active' ? (
                            <div className="pt-1 max-w-md space-y-1">
                              <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                                <span className="text-[#1A1429]">
                                  {quest.currentSteps} / {quest.targetSteps} {quest.stepUnit}
                                </span>
                                <span className={ready ? 'text-[#B57B00]' : 'text-[#5227CC]'}>
                                  {ready ? 'Siap Diklaim ✦' : `${pct}%`}
                                </span>
                              </div>
                              <OriasProgress
                                value={pct}
                                size="sm"
                                tone={ready ? 'citrine' : 'prism'}
                                showValue={false}
                              />
                            </div>
                          ) : quest.status === 'available' ? (
                            <p className="font-mono text-[10px] font-semibold text-[#64748B]">
                              Target {quest.targetSteps} {quest.stepUnit} · Ambil misi agar progres mulai berjalan
                            </p>
                          ) : null}
                        </div>

                        {/* Right Rewards & Action Controls */}
                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#EDF2FA]">
                          <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold">
                            <span className="text-[#5227CC]">+{quest.rewardExp} EXP</span>
                            {quest.rewardBloop ? (
                              <span className="inline-flex items-center gap-1 text-[#0A66C2]">
                                <OriasBloopIcon size={14} />
                                <span>+{quest.rewardBloop} Bloop</span>
                              </span>
                            ) : null}
                          </div>

                          {quest.status === 'available' && (
                            <OriasButton
                              variant="primary"
                              size="sm"
                              disabled={slotsFull}
                              data-testid={`scroll-accept-${quest.id}`}
                              onClick={() => handleAccept(quest.id)}
                            >
                              Ambil Misi
                            </OriasButton>
                          )}

                          {quest.status === 'active' &&
                            (ready ? (
                              <OriasButton
                                variant="citrine"
                                size="sm"
                                data-testid={`scroll-claim-${quest.id}`}
                                onClick={() => handleClaim(quest.id)}
                              >
                                Klaim +EXP ✦
                              </OriasButton>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#0A66C2]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#49A6F2] animate-pulse" />
                                  <span>Aktif</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleAbandon(quest.id)}
                                  className="px-2 py-1 rounded-[8px] text-[10.5px] font-semibold text-[#64748B] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                                >
                                  Lepas
                                </button>
                              </div>
                            ))}

                          {quest.status === 'claimed' && (
                            <span className="inline-flex items-center gap-1 rounded-[9px] border border-[#FFE066] bg-[#FFFBE6] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#926200]">
                              <OriasAnimatedIcon iconId="check" size={11} variant="mono" compact />
                              <span>Tuntas</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </OriasScrollArea>
            </div>
          </div>
        </div>

        {/* Right Sculpted Roller Rod (rolls outward from center -> right) */}
        <div
          className={`relative z-30 shrink-0 ${
            closing ? 'orias-scroll-rod-right-close' : 'orias-scroll-rod-right-open'
          }`}
        >
          <ScrollSpindleRod side="right" />
        </div>
      </div>
    </div>,
    document.body
  );
}
