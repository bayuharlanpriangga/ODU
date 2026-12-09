import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasBackground } from '../Backgrounds/OriasBackground';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasClickEffect } from '../Effect/Click/OriasClickEffect';
import { OriasCursorTrail } from '../Effect/Cursor/OriasCursorTrail';
import { OriasDropDown, type OriasDropDownOption } from '../Dropdown/OriasDropDown';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasSlider } from '../Bars/OriasSlider';
import { OriasTypingEffect } from '../Effect/Typing/OriasTypingEffect';
import {
  OriasAtelierCauldron,
  type OriasAtelierCauldronProps,
} from './OriasAtelierCauldron';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';
import {
  ORIAS_BACKGROUND_CATALOG,
  type OriasBackgroundIntensity,
  type OriasBackgroundMeta,
  type OriasBackgroundStyle,
} from '../../lib/utils/Backgrounds/background';
import {
  DEFAULT_ORIAS_BACKGROUND_SETTING,
  DEFAULT_ORIAS_EXPERIENCE_STATE,
  ORIAS_CLICK_EFFECT_CATALOG,
  ORIAS_CURSOR_TRAIL_CATALOG,
  ORIAS_TYPING_EFFECT_CATALOG,
  applyBackgroundChoice,
  clearPageBackgroundOverride,
  resolveEffectiveBackground,
  type OriasBackgroundSetting,
  type OriasClickEffectIntensity,
  type OriasClickEffectSelection,
  type OriasCursorTrailSelection,
  type OriasExperienceState,
  type OriasTypingEffectSelection,
} from '../../lib/utils/Effect/clickEffect';
import {
  ORIAS_CLICK_SOUND_CATALOG,
  ORIAS_TYPING_SOUND_CATALOG,
  clampSoundVolume,
  playOriasClickSound,
  playOriasTypingSound,
  type OriasClickSoundStyle,
  type OriasTypingSoundStyle,
} from '../../lib/utils/Effect/sound';

export type OriasAtelierCategory =
  | 'background'
  | 'click'
  | 'sound'
  | 'cursor'
  | 'typing';

export interface OriasExperienceContextValue {
  state: OriasExperienceState;
  pageKey: string;
  pageLabel: string;
  effectiveBackground: OriasBackgroundSetting;
  backgroundSource: 'page' | 'global';
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  applyBackground: (setting: OriasBackgroundSetting, scope: 'page' | 'global') => void;
  clearCurrentPageOverride: () => void;
  setClickEffect: (style: OriasClickEffectSelection) => void;
  setClickIntensity: (intensity: OriasClickEffectIntensity) => void;
  setClickSound: (sound: OriasClickSoundStyle) => void;
  setSoundVolume: (volume: number) => void;
  setCursorTrail: (style: OriasCursorTrailSelection) => void;
  setCursorIntensity: (intensity: OriasClickEffectIntensity) => void;
  setTypingEffect: (style: OriasTypingEffectSelection) => void;
  setTypingSound: (sound: OriasTypingSoundStyle) => void;
  resetAll: () => void;
}

const OriasExperienceContext = createContext<OriasExperienceContextValue | null>(null);

/**
 * useOriasExperience — Access & control Orias Background, Click FX, Click Sound,
 * Cursor Trail, and Typing FX anywhere inside OriasExperienceProvider.
 */
export function useOriasExperience(): OriasExperienceContextValue | null {
  return useContext(OriasExperienceContext);
}

const ATELIER_CATEGORY_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'background', label: 'Background (12 Style)' },
  { value: 'click', label: 'Efek Klik (6 Style)' },
  { value: 'sound', label: 'Suara Klik (4 Style)' },
  { value: 'cursor', label: 'Trail Kursor (6 Style)' },
  { value: 'typing', label: 'Efek Ketik (4 Style + Suara)' },
];

const PORTAL_STARS = [
  { bx: '-190px', by: '-145px', color: '#FFD426', size: 15, delay: '0ms' },
  { bx: '195px', by: '-138px', color: '#49A6F2', size: 14, delay: '30ms' },
  { bx: '-225px', by: '12px', color: '#7C5AF0', size: 13, delay: '45ms' },
  { bx: '228px', by: '20px', color: '#FFD426', size: 14, delay: '20ms' },
  { bx: '-168px', by: '158px', color: '#93D2FF', size: 13, delay: '60ms' },
  { bx: '175px', by: '152px', color: '#5227CC', size: 14, delay: '35ms' },
  { bx: '0px', by: '-196px', color: '#FFD426', size: 16, delay: '10ms' },
  { bx: '0px', by: '192px', color: '#49A6F2', size: 13, delay: '50ms' },
] as const;

function ModalCornerStar({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.9 6.1L15.4 8L9.9 9.9L8 15.4L6.1 9.9L0.6 8L6.1 6.1L8 0.6Z"
        fill="#FFD426"
      />
    </svg>
  );
}

function AtelierPortalBurst({
  burstKey,
  origin,
  closing,
}: {
  burstKey: number;
  origin: { x: number; y: number } | null;
  closing: boolean;
}) {
  if (burstKey <= 0) return null;
  const cx = origin ? `${origin.x}px` : 'calc(100vw - 56px)';
  const cy = origin ? `${origin.y}px` : 'calc(100vh - 64px)';

  return (
    <div
      key={`portal-burst-${burstKey}`}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[61] overflow-hidden"
    >
      <span
        className={`${
          closing ? 'orias-atelier-portal-ring-absorb' : 'orias-atelier-portal-ring'
        } absolute w-[220px] h-[220px] rounded-full border-2 border-dashed border-[#FFD426]/90 shadow-[0_0_28px_rgba(255,212,38,0.55)]`}
        style={{ left: cx, top: cy }}
      />
      <span
        className={`${
          closing ? 'orias-atelier-portal-ring-absorb' : 'orias-atelier-portal-ring'
        } absolute w-[155px] h-[155px] rounded-full border-2 border-[#49A6F2]/85`}
        style={{ left: cx, top: cy, animationDelay: '65ms' }}
      />
      {PORTAL_STARS.map((st, idx) => (
        <svg
          key={idx}
          width={st.size}
          height={st.size}
          viewBox="0 0 16 16"
          fill="none"
          className="orias-winner-star-burst absolute -translate-x-1/2 -translate-y-1/2"
          style={
            {
              left: cx,
              top: cy,
              animationDelay: st.delay,
              '--bx': st.bx,
              '--by': st.by,
            } as CSSProperties
          }
        >
          <path
            d="M8 0.5 L9.9 6.1 L15.5 8 L9.9 9.9 L8 15.5 L6.1 9.9 L0.5 8 L6.1 6.1 Z"
            fill={st.color}
          />
        </svg>
      ))}
    </div>
  );
}

function ArchmageCrownCrest() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center drop-shadow-[0_4px_10px_rgba(82,39,204,0.45)]"
    >
      <svg width="96" height="28" viewBox="0 0 96 28" fill="none">
        {/* Left & Right Golden Filigree Wings */}
        <path
          d="M 8 18 Q 22 10 38 14 Q 26 20 14 21 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M 88 18 Q 74 10 58 14 Q 70 20 82 21 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Royal Amethyst Center Crest Shield */}
        <path
          d="M 35 16 L 48 4 L 61 16 L 48 24 Z"
          fill="#5227CC"
          stroke="#1A1429"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Radiant Citrine 4-Point Archmage Gem */}
        <path
          d="M 48 7.5 L 50.2 12.8 L 55.5 15 L 50.2 17.2 L 48 22.5 L 45.8 17.2 L 40.5 15 L 45.8 12.8 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="15" r="1.8" fill="#FFFFFF" />
        <circle cx="26" cy="16" r="1.8" fill="#93D2FF" stroke="#1A1429" strokeWidth="0.8" />
        <circle cx="70" cy="16" r="1.8" fill="#93D2FF" stroke="#1A1429" strokeWidth="0.8" />
      </svg>
    </div>
  );
}

export interface OriasAtelierPanelProps {
  /** Controlled open state when `mode="modal"` */
  open?: boolean;
  onClose?: () => void;
  /** `'modal'` (floating crystal studio with dramatic portal bloom/vanish) or `'inline'` */
  mode?: 'modal' | 'inline';
  /** Current active page identifier for per-page background overrides */
  pageKey?: string;
  /** Human-friendly label of current page */
  pageLabel?: string;
  /** Initial selected category inside the dropdown */
  defaultCategory?: OriasAtelierCategory;
  /** Optional external state override */
  externalState?: OriasExperienceState;
  /** Optional viewport coordinates of the Cauldron trigger so the modal emerges from / retracts into it */
  originPoint?: { x: number; y: number } | null;
  className?: string;
  testId?: string;
}

/**
 * OriasAtelierPanel — Legendary Archmage Playful Alchemy Studio
 * Emerges directly out of the transparent magic cauldron on open and swirls back into it on close!
 */
export function OriasAtelierPanel({
  open = true,
  onClose,
  mode = 'inline',
  pageKey: propPageKey,
  pageLabel: propPageLabel,
  defaultCategory = 'background',
  externalState,
  originPoint = null,
  className = '',
  testId = 'orias-atelier-panel',
}: OriasAtelierPanelProps) {
  const ctx = useOriasExperience();
  const [localState, setLocalState] = useState<OriasExperienceState>(
    DEFAULT_ORIAS_EXPERIENCE_STATE
  );

  const state = externalState ?? ctx?.state ?? localState;
  const pageKey = propPageKey ?? ctx?.pageKey ?? 'current-page';
  const pageLabel = propPageLabel ?? ctx?.pageLabel ?? 'Halaman Ini';

  const { setting: effectiveBg } = useMemo(
    () => resolveEffectiveBackground(state, pageKey),
    [state, pageKey]
  );

  // Smooth dramatic open/close mount lifecycle for modal mode
  const [mounted, setMounted] = useState(mode === 'inline' || open);
  const [closing, setClosing] = useState(false);
  const [portalBurstKey, setPortalBurstKey] = useState(0);
  const closeTimerRef = useRef<number | null>(null);

  const [category, setCategory] = useState<OriasAtelierCategory>(defaultCategory);
  const [inspectingBg, setInspectingBg] = useState<OriasBackgroundMeta | null>(null);
  const [bgModalClosing, setBgModalClosing] = useState(false);
  const bgCloseTimerRef = useRef<number | null>(null);

  const [draftIntensity, setDraftIntensity] = useState<OriasBackgroundIntensity>('medium');
  const [draftAnimated, setDraftAnimated] = useState<boolean>(true);
  const [mascotMood, setMascotMood] = useState(
    'Halo! Pilih kategori di dropdown untuk meracik suasana webmu ✦'
  );
  const [mascotExcited, setMascotExcited] = useState(false);
  const [testTapCount, setTestTapCount] = useState(0);
  const [testTypingText, setTestTypingText] = useState('');

  useEffect(() => {
    if (mode !== 'modal') return;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (open) {
      setMounted(true);
      setClosing(false);
      setPortalBurstKey((k) => k + 1);
    } else if (mounted) {
      setClosing(true);
      setPortalBurstKey((k) => k + 1);
      closeTimerRef.current = window.setTimeout(() => {
        setMounted(false);
        setClosing(false);
        setInspectingBg(null);
      }, 400);
    }

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, [mode, open]);

  useEffect(() => {
    return () => {
      if (bgCloseTimerRef.current !== null) {
        window.clearTimeout(bgCloseTimerRef.current);
      }
    };
  }, []);

  const closeBgScopeModal = useCallback(() => {
    if (!inspectingBg) return;
    setBgModalClosing(true);
    if (bgCloseTimerRef.current !== null) {
      window.clearTimeout(bgCloseTimerRef.current);
    }
    bgCloseTimerRef.current = window.setTimeout(() => {
      setInspectingBg(null);
      setBgModalClosing(false);
    }, 240);
  }, [inspectingBg]);

  const pulseMascot = useCallback((line: string) => {
    setMascotMood(line);
    setMascotExcited(true);
    window.setTimeout(() => setMascotExcited(false), 750);
  }, []);

  useEffect(() => {
    if (mode !== 'modal' || !mounted || closing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (inspectingBg) closeBgScopeModal();
        else onClose?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, mounted, closing, inspectingBg, closeBgScopeModal, onClose]);

  const commitBackground = (setting: OriasBackgroundSetting, scope: 'page' | 'global') => {
    if (ctx) {
      ctx.applyBackground(setting, scope);
    } else {
      setLocalState((prev) => applyBackgroundChoice(prev, setting, scope, pageKey));
    }
    setInspectingBg(null);
    setBgModalClosing(false);
    pulseMascot(
      setting.variant === 'none'
        ? `Background halaman "${pageLabel}" dibuat polos bersih ✦`
        : scope === 'page'
          ? `Yeay! Dipasang khusus di halaman "${pageLabel}" saja ✦`
          : 'Keren! Sekarang seluruh halaman ikut bersinar ✦'
    );
  };

  const handleSelectClickEffect = (style: OriasClickEffectSelection) => {
    if (ctx) ctx.setClickEffect(style);
    else setLocalState((prev) => ({ ...prev, clickEffect: style }));
    const meta = ORIAS_CLICK_EFFECT_CATALOG.find((c) => c.id === style);
    pulseMascot(
      meta
        ? `Efek klik "${meta.name}" aktif! Klik papan tes di bawah ✨`
        : 'Efek klik visual dimatikan ✦'
    );
  };

  const handleSelectClickIntensity = (intensity: OriasClickEffectIntensity) => {
    if (ctx) ctx.setClickIntensity(intensity);
    else setLocalState((prev) => ({ ...prev, clickIntensity: intensity }));
  };

  const handleSelectClickSound = (sound: OriasClickSoundStyle) => {
    if (ctx) ctx.setClickSound(sound);
    else setLocalState((prev) => ({ ...prev, clickSound: sound }));
    if (sound !== 'none') {
      playOriasClickSound(sound, state.soundVolume);
    }
    const meta = ORIAS_CLICK_SOUND_CATALOG.find((s) => s.id === sound);
    pulseMascot(
      meta ? `Suara klik "${meta.name}" aktif! Dengar dentingnya ✦` : 'Suara klik dibisukan ✦'
    );
  };

  const handleVolumeChange = (volPct: number) => {
    const v = clampSoundVolume(volPct / 100);
    if (ctx) ctx.setSoundVolume(v);
    else setLocalState((prev) => ({ ...prev, soundVolume: v }));
  };

  const handleSelectCursorTrail = (style: OriasCursorTrailSelection) => {
    if (ctx) ctx.setCursorTrail(style);
    else setLocalState((prev) => ({ ...prev, cursorTrail: style }));
    const meta = ORIAS_CURSOR_TRAIL_CATALOG.find((c) => c.id === style);
    pulseMascot(
      meta
        ? `Trail kursor "${meta.name}" aktif! Gerakkan kursor di papan tes ✨`
        : 'Trail kursor dimatikan ✦'
    );
  };

  const handleSelectCursorIntensity = (intensity: OriasClickEffectIntensity) => {
    if (ctx) ctx.setCursorIntensity(intensity);
    else setLocalState((prev) => ({ ...prev, cursorIntensity: intensity }));
  };

  const handleSelectTypingEffect = (style: OriasTypingEffectSelection) => {
    if (ctx) ctx.setTypingEffect(style);
    else setLocalState((prev) => ({ ...prev, typingEffect: style }));
    const meta = ORIAS_TYPING_EFFECT_CATALOG.find((t) => t.id === style);
    pulseMascot(
      meta
        ? `Efek ketik "${meta.name}" aktif! Coba ketik di kotak bawah ✨`
        : 'Efek visual pengetikan dimatikan ✦'
    );
  };

  const handleSelectTypingSound = (sound: OriasTypingSoundStyle) => {
    if (ctx) ctx.setTypingSound(sound);
    else setLocalState((prev) => ({ ...prev, typingSound: sound }));
    if (sound !== 'none') {
      playOriasTypingSound(sound, state.soundVolume);
    }
  };

  const handleResetAll = () => {
    if (ctx) ctx.resetAll();
    else setLocalState(DEFAULT_ORIAS_EXPERIENCE_STATE);
    setInspectingBg(null);
    setBgModalClosing(false);
    pulseMascot('Semua pengaturan kembali ke awal yang segar ✦');
  };

  const openBgInfoModal = (meta: OriasBackgroundMeta) => {
    if (bgCloseTimerRef.current !== null) {
      window.clearTimeout(bgCloseTimerRef.current);
      bgCloseTimerRef.current = null;
    }
    setBgModalClosing(false);
    const isCurrent = effectiveBg.variant === meta.id;
    setDraftIntensity(isCurrent ? effectiveBg.intensity : 'medium');
    setDraftAnimated(isCurrent ? effectiveBg.animated : true);
    setInspectingBg(meta);
  };

  const cauldronVectorStyle = useMemo<CSSProperties | undefined>(() => {
    if (mode !== 'modal' || typeof window === 'undefined') return undefined;
    const ox = originPoint?.x ?? window.innerWidth - 56;
    const oy = originPoint?.y ?? window.innerHeight - 64;
    const dx = Math.round(ox - window.innerWidth / 2);
    const dy = Math.round(oy - window.innerHeight / 2);
    return {
      '--atelier-dx': `${dx}px`,
      '--atelier-dy': `${dy}px`,
    } as CSSProperties;
  }, [mode, originPoint]);

  if (mode === 'modal' && !mounted) return null;

  const activeClickMeta = ORIAS_CLICK_EFFECT_CATALOG.find((c) => c.id === state.clickEffect);
  const activeCursorMeta = ORIAS_CURSOR_TRAIL_CATALOG.find((c) => c.id === state.cursorTrail);

  const modalMotionClass =
    mode === 'modal'
      ? closing
        ? 'orias-atelier-portal-out'
        : 'orias-atelier-portal-in'
      : '';

  const panelBody = (
    <div
      data-testid={testId}
      style={cauldronVectorStyle}
      className={`orias-atelier-archmage-shell ${modalMotionClass} relative w-full ${
        mode === 'modal' ? 'max-w-[540px] max-h-[88vh] flex flex-col' : ''
      } overflow-visible ${className}`}
    >
      {/* Legendary Archmage Winged Crown Crest perched on Top-Center Rim */}
      <ArchmageCrownCrest />

      {/* Twin Twinkling Corner Starlight Accents */}
      <span
        aria-hidden="true"
        className="orias-nav-star-land pointer-events-none absolute -top-2 -left-2 z-30 inline-flex drop-shadow-[0_2px_4px_rgba(73,166,242,0.52)]"
      >
        <ModalCornerStar size={14} />
      </span>
      <span
        aria-hidden="true"
        className="orias-nav-star-land pointer-events-none absolute -top-2 -right-2 z-30 inline-flex drop-shadow-[0_2px_4px_rgba(229,184,0,0.52)]"
      >
        <ModalCornerStar size={16} />
      </span>

      <div
        className={`relative flex flex-col rounded-[22px] overflow-hidden ${
          mode === 'modal' ? 'max-h-[88vh]' : ''
        }`}
      >
        {mode === 'modal' && !closing && (
          <span
            key={`sweep-${portalBurstKey}`}
            aria-hidden="true"
            className="orias-portal-sweep pointer-events-none absolute top-0 left-0 right-0 h-[3px] z-30"
          />
        )}

        {/* Legendary Archmage Starlit Alchemy Header */}
        <div
          className="relative px-4 sm:px-5 pt-5 pb-3.5 border-b border-[#5227CC]/30 shrink-0 overflow-hidden"
          style={{
            background:
              'linear-gradient(132deg, #21104F 0%, #371A82 48%, #15346E 100%)',
          }}
        >
          {/* Ambient Constellation Stardust Inside Header */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70">
            <span className="absolute top-3 left-14 w-1 h-1 rounded-full bg-[#FFD426]" />
            <span className="absolute top-8 right-24 w-1.5 h-1.5 rounded-full bg-[#93D2FF]" />
            <span className="absolute bottom-12 right-12 w-1 h-1 rounded-full bg-[#FFD426]" />
            <span className="absolute top-5 right-44 w-1 h-1 rounded-full bg-white/80" />
            <div
              className="absolute -top-10 -right-10 w-44 h-44 rounded-full blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,212,38,0.22) 0%, rgba(73,166,242,0.16) 55%, transparent 100%)',
              }}
            />
          </div>

          <div className="relative z-10 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {/* Live Bubbling Mini Cauldron Showing Current Active Brew! */}
              <div className="shrink-0 -my-1">
                <OriasAtelierCauldron
                  backgroundStyle={effectiveBg.variant}
                  cursorTrail={state.cursorTrail}
                  clickEffect={state.clickEffect}
                  typingEffect={state.typingEffect}
                  size={52}
                  open={mascotExcited || open}
                />
              </div>

              <div className="min-w-0">
                <h3 className="font-display text-base sm:text-lg font-extrabold text-white tracking-tight leading-snug">
                  Orias Atelier Studio
                </h3>
                <p className="text-[11px] font-medium text-[#D6E6FF] mt-0.5 leading-snug">
                  {mascotMood}
                </p>
              </div>
            </div>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Orias Atelier Studio"
                className="w-8 h-8 rounded-[10px] border border-white/25 bg-white/10 hover:bg-[#FFD426] hover:border-[#FFD426] text-white hover:text-[#1A1429] inline-flex items-center justify-center shrink-0 transition-all cursor-pointer active:scale-95"
              >
                <OriasAnimatedIcon iconId="close" size={15} variant="inverse" compact />
              </button>
            )}
          </div>

          {/* Official OriasDropDown Category Selector (Scales across 5+ Effect Categories!) */}
          <div className="relative z-10 mt-3" data-testid={`${testId}-category-dropdown`}>
            <OriasDropDown
              size="sm"
              ariaLabel="Pilih kategori kustomisasi Orias Atelier"
              value={category}
              options={ATELIER_CATEGORY_OPTIONS}
              onChange={(rawNext) => {
                const next = rawNext as OriasAtelierCategory;
                setCategory(next);
                setMascotMood(
                  next === 'background'
                    ? 'Klik background mana saja untuk meracik suasana ke dalam tungku ✦'
                    : next === 'click'
                      ? 'Pilih percikan mantra klik lalu uji di papan tes! ✨'
                      : next === 'sound'
                        ? 'Pilih denting kristal favoritmu & atur volumenya ✦'
                        : next === 'cursor'
                          ? 'Pilih jejak sihir kursor lalu gerakkan mouse di papan tes! ✨'
                          : 'Pilih efek pengetikan & suara tuts lalu ketik di kotak bawah! ✦'
                );
              }}
            />
          </div>
        </div>

        {/* Scrollable Enchanted Workbench Body */}
        <div
          className={`p-4 sm:p-5 bg-gradient-to-b from-[#FAF7FF]/85 via-[#FFFFFF] to-[#F3F8FF]/90 ${
            mode === 'modal' ? 'overflow-y-auto flex-1 min-h-0' : ''
          }`}
        >
          {/* CATEGORY 1: BACKGROUND (12 Styles + Polos) */}
          {category === 'background' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  commitBackground(
                    { ...DEFAULT_ORIAS_BACKGROUND_SETTING, variant: 'none' },
                    'page'
                  )
                }
                className={`group relative rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                  effectiveBg.variant === 'none'
                    ? 'border-[#5227CC] bg-[#FAF8FF] shadow-[0_4px_0_rgba(82,39,204,0.22)]'
                    : 'border-[#E2E8F5] bg-white hover:border-[#93D2FF]'
                }`}
              >
                {effectiveBg.variant === 'none' && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FFD426] border-[1.8px] border-[#1A1429] text-[10px] flex items-center justify-center font-bold text-[#1A1429] shadow-xs">
                    ✦
                  </span>
                )}
                <div className="h-10 rounded-[10px] border border-dashed border-[#CBD6EA] bg-[#F8FAFD] flex items-center justify-center text-xs font-mono font-bold text-[#8A94AC]">
                  Polos
                </div>
                <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2 truncate">
                  Tanpa Background
                </p>
                <p className="text-[10px] text-[#6F7894] truncate">Kanvas bersih</p>
              </button>

              {ORIAS_BACKGROUND_CATALOG.map((bg) => {
                const isActive = effectiveBg.variant === bg.id;
                return (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => openBgInfoModal(bg)}
                    data-testid={`${testId}-bg-${bg.id}`}
                    className={`group relative rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                      isActive
                        ? 'border-[#FFD426] bg-gradient-to-b from-[#FFFDF2] to-[#F7F3FF] shadow-[0_4px_0_rgba(255,212,38,0.5)]'
                        : 'border-[#E2E8F5] bg-white hover:border-[#7C5AF0]'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FFD426] border-[1.8px] border-[#1A1429] text-[10px] flex items-center justify-center font-bold text-[#1A1429] shadow-xs">
                        ✦
                      </span>
                    )}
                    <div
                      className="h-10 rounded-[10px] flex items-center justify-between px-2.5 text-white shadow-inner"
                      style={{
                        background: `linear-gradient(135deg, ${bg.swatches[0]} 0%, ${bg.swatches[1]} 58%, ${bg.swatches[2]} 100%)`,
                      }}
                    >
                      <span className="text-base drop-shadow-[0_1px_2px_rgba(26,20,41,0.45)]">
                        {bg.glyph}
                      </span>
                      <span className="rounded-full bg-white/25 backdrop-blur-xs px-1.5 py-0.5 font-mono text-[8px] font-bold">
                        Atur
                      </span>
                    </div>
                    <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2 truncate">
                      {bg.name}
                    </p>
                    <p className="text-[10px] text-[#6F7894] truncate">{bg.tagline}</p>
                  </button>
                );
              })}
            </div>
          )}

          {/* CATEGORY 2: CLICK EFFECT (6 Styles + Off) */}
          {category === 'click' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-[#DCE6F7] bg-[#F8FAFF] px-3.5 py-2">
                <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E]">
                  Intensitas Partikel:
                </span>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: 'subtle', label: 'Halus' },
                      { id: 'medium', label: 'Sedang' },
                      { id: 'vivid', label: 'Meriah ✦' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectClickIntensity(item.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        state.clickIntensity === item.id
                          ? 'bg-[#5227CC] text-white shadow-xs'
                          : 'bg-white border border-[#DCE6F7] text-[#545A6E] hover:text-[#1A1429]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSelectClickEffect('none')}
                  className={`relative rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                    state.clickEffect === 'none'
                      ? 'border-[#5227CC] bg-[#FAF8FF] shadow-[0_4px_0_rgba(82,39,204,0.22)]'
                      : 'border-[#E2E8F5] bg-white hover:border-[#93D2FF]'
                  }`}
                >
                  <span className="inline-flex w-8 h-8 rounded-[10px] bg-[#F1F5FD] items-center justify-center text-sm text-[#8A94AC]">
                    ○
                  </span>
                  <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2">
                    Matikan Efek
                  </p>
                  <p className="text-[10px] text-[#6F7894]">Klik standar</p>
                </button>

                {ORIAS_CLICK_EFFECT_CATALOG.map((fx) => {
                  const isActive = state.clickEffect === fx.id;
                  return (
                    <button
                      key={fx.id}
                      type="button"
                      onClick={() => handleSelectClickEffect(fx.id)}
                      data-testid={`${testId}-click-${fx.id}`}
                      className={`relative rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                        isActive
                          ? 'border-[#FFD426] bg-gradient-to-b from-[#FFFDF2] to-[#F3F8FF] shadow-[0_4px_0_rgba(255,212,38,0.5)]'
                          : 'border-[#E2E8F5] bg-white hover:border-[#49A6F2]'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FFD426] border-[1.8px] border-[#1A1429] text-[10px] flex items-center justify-center font-bold text-[#1A1429]">
                          ✦
                        </span>
                      )}
                      <div className="flex items-center justify-between">
                        <span
                          className="inline-flex w-8 h-8 rounded-[10px] items-center justify-center text-base text-white shadow-xs"
                          style={{
                            background: `linear-gradient(135deg, ${fx.swatches[0]}, ${fx.swatches[1]})`,
                          }}
                        >
                          {fx.glyph}
                        </span>
                        <span className="flex items-center gap-0.5">
                          {fx.swatches.map((c, idx) => (
                            <span
                              key={idx}
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </span>
                      </div>
                      <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2 truncate">
                        {fx.name}
                      </p>
                      <p className="text-[10px] text-[#6F7894] truncate">{fx.tagline}</p>
                    </button>
                  );
                })}
              </div>

              <OriasClickEffect
                scope="container"
                variant={state.clickEffect === 'none' ? 'starlight-burst' : state.clickEffect}
                intensity={state.clickIntensity}
                sound={state.clickSound}
                soundVolume={state.soundVolume}
                onBurst={() => setTestTapCount((n) => n + 1)}
                className="rounded-[18px] border-2 border-dashed border-[#B7CCF2] bg-gradient-to-r from-[#F7F4FF] via-[#FFFFFF] to-[#EEF7FF] py-5 px-4 text-center select-none cursor-pointer"
                testId={`${testId}-click-pad`}
              >
                <p className="font-display text-xs font-extrabold text-[#5227CC]">
                  ✦ Ketuk Papan Ini untuk Tes Efek (
                  {activeClickMeta ? activeClickMeta.name : 'Preview Starlight'})!
                </p>
                <p className="font-mono text-[10px] text-[#6F7894] mt-1">
                  {testTapCount > 0
                    ? `${testTapCount}x percikan sihir tercipta!`
                    : 'Setiap klik memunculkan partikel magis di posisi kursor.'}
                </p>
              </OriasClickEffect>
            </div>
          )}

          {/* CATEGORY 3: CLICK SOUND (4 Synthesized Styles + Volume) */}
          {category === 'sound' && (
            <div className="space-y-4">
              <div className="rounded-[16px] border border-[#DCE6F7] bg-[#F8FAFF] p-3.5">
                <OriasSlider
                  label="Volume Efek Suara"
                  value={Math.round(state.soundVolume * 100)}
                  min={0}
                  max={100}
                  step={5}
                  size="sm"
                  tone="prism"
                  formatValue={(v) => `${v}%`}
                  onChange={handleVolumeChange}
                  testId={`${testId}-sound-volume`}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSelectClickSound('none')}
                  className={`rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                    state.clickSound === 'none'
                      ? 'border-[#5227CC] bg-[#FAF8FF] shadow-[0_4px_0_rgba(82,39,204,0.22)]'
                      : 'border-[#E2E8F5] bg-white hover:border-[#93D2FF]'
                  }`}
                >
                  <span className="inline-flex w-8 h-8 rounded-[10px] bg-[#F1F5FD] items-center justify-center text-sm text-[#8A94AC]">
                    🔇
                  </span>
                  <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2">
                    Bisu
                  </p>
                  <p className="text-[10px] text-[#6F7894]">Tanpa suara klik</p>
                </button>

                {ORIAS_CLICK_SOUND_CATALOG.map((snd) => {
                  const isActive = state.clickSound === snd.id;
                  return (
                    <button
                      key={snd.id}
                      type="button"
                      onClick={() => handleSelectClickSound(snd.id)}
                      className={`relative rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                        isActive
                          ? 'border-[#FFD426] bg-gradient-to-b from-[#FFFDF2] to-[#F7F3FF] shadow-[0_4px_0_rgba(255,212,38,0.5)]'
                          : 'border-[#E2E8F5] bg-white hover:border-[#7C5AF0]'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FFD426] border-[1.8px] border-[#1A1429] text-[10px] flex items-center justify-center font-bold text-[#1A1429]">
                          ✦
                        </span>
                      )}
                      <span
                        className="inline-flex w-8 h-8 rounded-[10px] items-center justify-center text-base text-[#1A1429] shadow-xs"
                        style={{ backgroundColor: `${snd.swatch}30`, color: '#5227CC' }}
                      >
                        {snd.glyph}
                      </span>
                      <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2 truncate">
                        {snd.name}
                      </p>
                      <p className="text-[10px] text-[#6F7894] truncate">{snd.tagline}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* CATEGORY 4: CURSOR TRAIL (6 Styles + Off + Live Test Pad) */}
          {category === 'cursor' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-[#DCE6F7] bg-[#F8FAFF] px-3.5 py-2">
                <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E]">
                  Kepadatan Trail:
                </span>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: 'subtle', label: 'Halus' },
                      { id: 'medium', label: 'Sedang' },
                      { id: 'vivid', label: 'Meriah ✦' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectCursorIntensity(item.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        state.cursorIntensity === item.id
                          ? 'bg-[#5227CC] text-white shadow-xs'
                          : 'bg-white border border-[#DCE6F7] text-[#545A6E] hover:text-[#1A1429]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSelectCursorTrail('none')}
                  className={`rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                    state.cursorTrail === 'none'
                      ? 'border-[#5227CC] bg-[#FAF8FF] shadow-[0_4px_0_rgba(82,39,204,0.22)]'
                      : 'border-[#E2E8F5] bg-white hover:border-[#93D2FF]'
                  }`}
                >
                  <span className="inline-flex w-8 h-8 rounded-[10px] bg-[#F1F5FD] items-center justify-center text-sm text-[#8A94AC]">
                    ○
                  </span>
                  <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2">
                    Matikan Trail
                  </p>
                  <p className="text-[10px] text-[#6F7894]">Kursor standar</p>
                </button>

                {ORIAS_CURSOR_TRAIL_CATALOG.map((tr) => {
                  const isActive = state.cursorTrail === tr.id;
                  return (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => handleSelectCursorTrail(tr.id)}
                      className={`relative rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                        isActive
                          ? 'border-[#FFD426] bg-gradient-to-b from-[#FFFDF2] to-[#F3F8FF] shadow-[0_4px_0_rgba(255,212,38,0.5)]'
                          : 'border-[#E2E8F5] bg-white hover:border-[#49A6F2]'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FFD426] border-[1.8px] border-[#1A1429] text-[10px] flex items-center justify-center font-bold text-[#1A1429]">
                          ✦
                        </span>
                      )}
                      <span
                        className="inline-flex w-8 h-8 rounded-[10px] items-center justify-center text-base text-white shadow-xs"
                        style={{
                          background: `linear-gradient(135deg, ${tr.swatches[0]}, ${tr.swatches[1]})`,
                        }}
                      >
                        {tr.glyph}
                      </span>
                      <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2 truncate">
                        {tr.name}
                      </p>
                      <p className="text-[10px] text-[#6F7894] truncate">{tr.tagline}</p>
                    </button>
                  );
                })}
              </div>

              <OriasCursorTrail
                scope="container"
                variant={state.cursorTrail === 'none' ? 'comet-ribbon' : state.cursorTrail}
                intensity={state.cursorIntensity}
                className="rounded-[18px] border-2 border-dashed border-[#B7CCF2] bg-gradient-to-r from-[#EFF7FF] via-[#FFFFFF] to-[#F7F3FF] py-5 px-4 text-center select-none"
                testId={`${testId}-cursor-pad`}
              >
                <p className="font-display text-xs font-extrabold text-[#5227CC]">
                  ✦ Gerakkan Kursor di Area Ini ({activeCursorMeta ? activeCursorMeta.name : 'Preview Comet Ribbon'})
                </p>
                <p className="font-mono text-[10px] text-[#6F7894] mt-1">
                  Jejak magis mengikuti gerakan pointer secara halus di 60fps.
                </p>
              </OriasCursorTrail>
            </div>
          )}

          {/* CATEGORY 5: TYPING EFFECT (4 Visual Styles + 3 Typing Sounds + Test Input) */}
          {category === 'typing' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSelectTypingEffect('none')}
                  className={`rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                    state.typingEffect === 'none'
                      ? 'border-[#5227CC] bg-[#FAF8FF] shadow-[0_4px_0_rgba(82,39,204,0.22)]'
                      : 'border-[#E2E8F5] bg-white hover:border-[#93D2FF]'
                  }`}
                >
                  <span className="inline-flex w-8 h-8 rounded-[10px] bg-[#F1F5FD] items-center justify-center text-sm text-[#8A94AC]">
                    ○
                  </span>
                  <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2">
                    Matikan Visual
                  </p>
                  <p className="text-[10px] text-[#6F7894]">Ketik standar</p>
                </button>

                {ORIAS_TYPING_EFFECT_CATALOG.map((tp) => {
                  const isActive = state.typingEffect === tp.id;
                  return (
                    <button
                      key={tp.id}
                      type="button"
                      onClick={() => handleSelectTypingEffect(tp.id)}
                      className={`relative rounded-[16px] border-2 p-2.5 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                        isActive
                          ? 'border-[#FFD426] bg-gradient-to-b from-[#FFFDF2] to-[#F3F8FF] shadow-[0_4px_0_rgba(255,212,38,0.5)]'
                          : 'border-[#E2E8F5] bg-white hover:border-[#49A6F2]'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FFD426] border-[1.8px] border-[#1A1429] text-[10px] flex items-center justify-center font-bold text-[#1A1429]">
                          ✦
                        </span>
                      )}
                      <span
                        className="inline-flex w-8 h-8 rounded-[10px] items-center justify-center text-xs font-extrabold text-white shadow-xs"
                        style={{
                          background: `linear-gradient(135deg, ${tp.swatches[0]}, ${tp.swatches[1]})`,
                        }}
                      >
                        {tp.glyph}
                      </span>
                      <p className="font-display text-xs font-extrabold text-[#1A1429] mt-2 truncate">
                        {tp.name}
                      </p>
                      <p className="text-[10px] text-[#6F7894] truncate">{tp.tagline}</p>
                    </button>
                  );
                })}
              </div>

              {/* Typing Sound Selector Pills */}
              <div className="rounded-[14px] border border-[#DCE6F7] bg-[#F8FAFF] px-3.5 py-2.5 space-y-2">
                <span className="block font-mono text-[10px] font-bold uppercase text-[#545A6E]">
                  Suara Pengetikan:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectTypingSound('none')}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                      state.typingSound === 'none'
                        ? 'bg-[#5227CC] text-white'
                        : 'bg-white border border-[#DCE6F7] text-[#545A6E]'
                    }`}
                  >
                    Bisu
                  </button>
                  {ORIAS_TYPING_SOUND_CATALOG.map((ts) => (
                    <button
                      key={ts.id}
                      type="button"
                      onClick={() => handleSelectTypingSound(ts.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        state.typingSound === ts.id
                          ? 'bg-[#5227CC] text-white'
                          : 'bg-white border border-[#DCE6F7] text-[#545A6E]'
                      }`}
                    >
                      {ts.glyph} {ts.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Typing Test Input */}
              <OriasTypingEffect
                scope="container"
                variant={state.typingEffect === 'none' ? 'sparkle-caret' : state.typingEffect}
                sound={state.typingSound}
                soundVolume={state.soundVolume}
                className="rounded-[16px]"
              >
                <input
                  type="text"
                  value={testTypingText}
                  onChange={(e) => setTestTypingText(e.target.value)}
                  placeholder="Coba ketik sesuatu di sini untuk tes efek ketik ✦..."
                  aria-label="Kotak tes efek pengetikan"
                  className="orias-input-prism w-full h-11 px-3.5 text-xs text-[#1A1429] placeholder:text-[#8A94AC]"
                />
              </OriasTypingEffect>
            </div>
          )}
        </div>

        {/* Archmage Alchemy Footer */}
        <div
          className="px-4 sm:px-5 py-2.5 border-t border-[#5227CC]/18 flex flex-wrap items-center justify-between gap-2 text-[11px] shrink-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(245,241,255,0.96) 0%, rgba(238,248,255,0.96) 52%, rgba(255,250,230,0.96) 100%)',
          }}
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#5227CC]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FFD426] ring-2 ring-[#5227CC]/25" />
            Ramuan tersimpan otomatis di browser
          </span>
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1 rounded-full border border-[#5227CC]/25 bg-white/90 hover:bg-[#5227CC] px-2.5 py-1 font-display text-[11px] font-extrabold text-[#5227CC] hover:text-white transition-all shadow-2xs cursor-pointer active:scale-95"
          >
            <span>↺</span>
            <span>Reset Semua</span>
          </button>
        </div>

        {/* DEDICATED BACKGROUND INFO & APPLY SCOPE MODAL OVERLAY */}
        {inspectingBg && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Terapkan background ${inspectingBg.name}`}
            data-testid={`${testId}-bg-scope-modal`}
            className={`absolute inset-0 z-40 bg-[#1A1429]/55 backdrop-blur-xs flex items-center justify-center p-4 ${
              bgModalClosing ? 'orias-atelier-backdrop-out' : 'orias-atelier-backdrop-in'
            }`}
          >
            <div
              className={`orias-modal-prism w-full max-w-[420px] p-4 sm:p-5 space-y-4 ${
                bgModalClosing ? 'orias-atelier-portal-out' : 'orias-atelier-portal-in'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#5227CC]">
                    ✦ INFORMASI & PENERAPAN BACKGROUND
                  </p>
                  <h4 className="font-display text-lg font-extrabold text-[#1A1429] mt-0.5">
                    {inspectingBg.glyph} {inspectingBg.name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={closeBgScopeModal}
                  aria-label="Kembali ke daftar background"
                  className="orias-dropdown-trigger w-9 h-9 rounded-[11px] inline-flex items-center justify-center text-[#545A6E] hover:text-[#5227CC] shrink-0 cursor-pointer"
                >
                  <OriasAnimatedIcon iconId="close" size={16} variant="duotone-purple" compact />
                </button>
              </div>

              <OriasBackground
                variant={inspectingBg.id}
                intensity={draftIntensity}
                animated={draftAnimated}
                className="h-[124px] rounded-[16px] border border-[#DCE6F7] flex items-center justify-center"
                contentClassName="flex flex-col items-center text-center px-4"
              >
                <span className="rounded-full px-3 py-1 font-mono text-[10px] font-extrabold backdrop-blur-sm border bg-white/80 border-[#D4C5FC] text-[#5227CC]">
                  Pratinjau Live · {draftAnimated ? 'Beranimasi' : 'Statis'}
                </span>
              </OriasBackground>

              <p className="text-xs text-[#4A5168] leading-relaxed">
                {inspectingBg.description}
              </p>

              <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                <div className="rounded-[12px] border border-[#E2E8F5] bg-[#F8FAFF] p-2.5 space-y-1">
                  <span className="block font-mono text-[9px] font-bold uppercase text-[#6F7894]">
                    Intensitas
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftIntensity((i) =>
                        i === 'subtle' ? 'medium' : i === 'medium' ? 'vivid' : 'subtle'
                      )
                    }
                    className="w-full rounded-lg bg-white border border-[#DCE6F7] py-1.5 font-bold text-[#5227CC] hover:border-[#5227CC] cursor-pointer"
                  >
                    {draftIntensity === 'subtle'
                      ? 'Halus'
                      : draftIntensity === 'medium'
                        ? 'Sedang'
                        : 'Kuat'}
                  </button>
                </div>

                <div className="rounded-[12px] border border-[#E2E8F5] bg-[#F8FAFF] p-2.5 space-y-1">
                  <span className="block font-mono text-[9px] font-bold uppercase text-[#6F7894]">
                    Animasi
                  </span>
                  <button
                    type="button"
                    onClick={() => setDraftAnimated((a) => !a)}
                    className="w-full rounded-lg bg-white border border-[#DCE6F7] py-1.5 font-bold text-[#1A1429] hover:border-[#5227CC] cursor-pointer"
                  >
                    {draftAnimated ? '✦ Beranimasi' : 'Statis'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <OriasButton
                  variant="ice"
                  size="md"
                  iconId="spark-prism"
                  onClick={() =>
                    commitBackground(
                      {
                        variant: inspectingBg.id,
                        intensity: draftIntensity,
                        animated: draftAnimated,
                      },
                      'page'
                    )
                  }
                  data-testid={`${testId}-apply-page`}
                >
                  <span>Halaman Ini Saja</span>
                </OriasButton>

                <OriasButton
                  variant="primary"
                  size="md"
                  iconId="wand"
                  onClick={() =>
                    commitBackground(
                      {
                        variant: inspectingBg.id,
                        intensity: draftIntensity,
                        animated: draftAnimated,
                      },
                      'global'
                    )
                  }
                  data-testid={`${testId}-apply-global`}
                >
                  <span>Semua Halaman</span>
                </OriasButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (mode === 'inline') {
    return panelBody;
  }

  const dialogNode = (
    <>
      <AtelierPortalBurst
        burstKey={portalBurstKey}
        origin={originPoint}
        closing={closing}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Orias Atelier Panel Kustomisasi"
        className={`fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#140B30]/58 backdrop-blur-[6px] ${
          closing ? 'orias-atelier-backdrop-out' : 'orias-atelier-backdrop-in'
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose?.();
          }
        }}
      >
        {panelBody}
      </div>
    </>
  );

  return typeof document !== 'undefined' ? createPortal(dialogNode, document.body) : dialogNode;
}

export interface OriasExperienceProviderProps {
  children: ReactNode;
  pageKey?: string;
  pageLabel?: string;
  persistKey?: string;
  initialState?: Partial<OriasExperienceState>;
  showFloatingTrigger?: boolean;
  floatingPosition?: 'bottom-right' | 'bottom-left';
}

function loadPersistedState(
  persistKey: string | undefined,
  initialState?: Partial<OriasExperienceState>
): OriasExperienceState {
  const base: OriasExperienceState = {
    ...DEFAULT_ORIAS_EXPERIENCE_STATE,
    ...initialState,
    globalBackground: {
      ...DEFAULT_ORIAS_BACKGROUND_SETTING,
      ...initialState?.globalBackground,
    },
    pageBackgrounds: { ...initialState?.pageBackgrounds },
  };
  if (!persistKey || typeof window === 'undefined') return base;
  try {
    const raw = window.localStorage.getItem(persistKey);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<OriasExperienceState>;
    return {
      ...base,
      ...parsed,
      globalBackground: {
        ...base.globalBackground,
        ...parsed.globalBackground,
      },
      pageBackgrounds:
        parsed.pageBackgrounds && typeof parsed.pageBackgrounds === 'object'
          ? parsed.pageBackgrounds
          : base.pageBackgrounds,
      soundVolume: clampSoundVolume(parsed.soundVolume ?? base.soundVolume),
    };
  } catch {
    return base;
  }
}

/**
 * OriasExperienceProvider — 1-Line Root Wrapper for User-Customizable Backgrounds,
 * Click Effects, Click Sounds, Cursor Trails & Typing Effects!
 */
export function OriasExperienceProvider({
  children,
  pageKey = 'home',
  pageLabel = 'Halaman Ini',
  persistKey,
  initialState,
  showFloatingTrigger = true,
  floatingPosition = 'bottom-right',
}: OriasExperienceProviderProps) {
  const [state, setState] = useState<OriasExperienceState>(() =>
    loadPersistedState(persistKey, initialState)
  );
  const [panelOpen, setPanelOpen] = useState(false);
  const [cauldronOrigin, setCauldronOrigin] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!persistKey || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(persistKey, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [persistKey, state]);

  const { setting: effectiveBackground, source: backgroundSource } = useMemo(
    () => resolveEffectiveBackground(state, pageKey),
    [state, pageKey]
  );

  const applyBackground = useCallback(
    (setting: OriasBackgroundSetting, scope: 'page' | 'global') => {
      setState((prev) => applyBackgroundChoice(prev, setting, scope, pageKey));
    },
    [pageKey]
  );

  const clearCurrentPageOverride = useCallback(() => {
    setState((prev) => clearPageBackgroundOverride(prev, pageKey));
  }, [pageKey]);

  const setClickEffect = useCallback((clickEffect: OriasClickEffectSelection) => {
    setState((prev) => ({ ...prev, clickEffect }));
  }, []);

  const setClickIntensity = useCallback((clickIntensity: OriasClickEffectIntensity) => {
    setState((prev) => ({ ...prev, clickIntensity }));
  }, []);

  const setClickSound = useCallback((clickSound: OriasClickSoundStyle) => {
    setState((prev) => ({ ...prev, clickSound }));
  }, []);

  const setSoundVolume = useCallback((volume: number) => {
    setState((prev) => ({ ...prev, soundVolume: clampSoundVolume(volume) }));
  }, []);

  const setCursorTrail = useCallback((cursorTrail: OriasCursorTrailSelection) => {
    setState((prev) => ({ ...prev, cursorTrail }));
  }, []);

  const setCursorIntensity = useCallback((cursorIntensity: OriasClickEffectIntensity) => {
    setState((prev) => ({ ...prev, cursorIntensity }));
  }, []);

  const setTypingEffect = useCallback((typingEffect: OriasTypingEffectSelection) => {
    setState((prev) => ({ ...prev, typingEffect }));
  }, []);

  const setTypingSound = useCallback((typingSound: OriasTypingSoundStyle) => {
    setState((prev) => ({ ...prev, typingSound }));
  }, []);

  const resetAll = useCallback(() => {
    setState(DEFAULT_ORIAS_EXPERIENCE_STATE);
  }, []);

  const contextValue = useMemo<OriasExperienceContextValue>(
    () => ({
      state,
      pageKey,
      pageLabel,
      effectiveBackground,
      backgroundSource,
      panelOpen,
      setPanelOpen,
      applyBackground,
      clearCurrentPageOverride,
      setClickEffect,
      setClickIntensity,
      setClickSound,
      setSoundVolume,
      setCursorTrail,
      setCursorIntensity,
      setTypingEffect,
      setTypingSound,
      resetAll,
    }),
    [
      state,
      pageKey,
      pageLabel,
      effectiveBackground,
      backgroundSource,
      panelOpen,
      applyBackground,
      clearCurrentPageOverride,
      setClickEffect,
      setClickIntensity,
      setClickSound,
      setSoundVolume,
      setCursorTrail,
      setCursorIntensity,
      setTypingEffect,
      setTypingSound,
      resetAll,
    ]
  );

  const hasCustomActive =
    effectiveBackground.variant !== 'none' ||
    state.clickEffect !== 'none' ||
    state.clickSound !== 'none' ||
    state.cursorTrail !== 'none' ||
    state.typingEffect !== 'none' ||
    state.typingSound !== 'none';

  return (
    <OriasExperienceContext.Provider value={contextValue}>
      {effectiveBackground.variant !== 'none' && (
        <OriasBackground
          fixed
          variant={effectiveBackground.variant}
          intensity={effectiveBackground.intensity}
          animated={effectiveBackground.animated}
          className="z-0"
          testId="orias-experience-active-background"
        />
      )}

      <OriasClickEffect
        scope="window"
        variant={state.clickEffect}
        intensity={state.clickIntensity}
        sound={state.clickSound}
        soundVolume={state.soundVolume}
        enabled={state.clickEffect !== 'none' || state.clickSound !== 'none'}
        testId="orias-experience-active-click-effect"
      />

      <OriasCursorTrail
        scope="window"
        variant={state.cursorTrail}
        intensity={state.cursorIntensity}
        enabled={state.cursorTrail !== 'none'}
        testId="orias-experience-active-cursor-trail"
      />

      <OriasTypingEffect
        scope="window"
        variant={state.typingEffect}
        sound={state.typingSound}
        soundVolume={state.soundVolume}
        enabled={state.typingEffect !== 'none' || state.typingSound !== 'none'}
        testId="orias-experience-active-typing-effect"
      />

      <div className="relative z-10">{children}</div>

      {showFloatingTrigger && (
        <OriasAtelierTrigger
          active={hasCustomActive}
          open={panelOpen}
          onClick={() => {
            if (typeof document !== 'undefined') {
              const btn = document.querySelector<HTMLElement>(
                '[data-testid="orias-atelier-floating-trigger"]'
              );
              if (btn) {
                const r = btn.getBoundingClientRect();
                setCauldronOrigin({ x: r.left + r.width / 2, y: r.top + r.height * 0.42 });
              }
            }
            setPanelOpen((v) => !v);
          }}
          testId="orias-atelier-floating-trigger"
          className={`fixed bottom-[76px] lg:bottom-5 ${
            floatingPosition === 'bottom-left' ? 'left-3.5 lg:left-5' : 'right-3.5 lg:right-5'
          } z-[45]`}
        />
      )}

      <OriasAtelierPanel
        mode="modal"
        open={panelOpen}
        onClose={() => {
          if (typeof document !== 'undefined') {
            const btn = document.querySelector<HTMLElement>(
              '[data-testid="orias-atelier-floating-trigger"]'
            );
            if (btn) {
              const r = btn.getBoundingClientRect();
              setCauldronOrigin({ x: r.left + r.width / 2, y: r.top + r.height * 0.42 });
            }
          }
          setPanelOpen(false);
        }}
        originPoint={cauldronOrigin}
        pageKey={pageKey}
        pageLabel={pageLabel}
        testId="orias-atelier-floating-modal"
      />
    </OriasExperienceContext.Provider>
  );
}

export { OriasAtelierCauldron, type OriasAtelierCauldronProps };

export interface OriasAtelierTriggerProps {
  /** Whether any custom background/effect is active (auto-detected inside OriasExperienceProvider) */
  active?: boolean;
  /** Whether the associated Atelier panel is currently open */
  open?: boolean;
  /** Optional override for the background swirling inside the transparent cauldron */
  backgroundStyle?: OriasBackgroundStyle | 'none';
  /** Optional override for the cursor trail swirling inside the cauldron */
  cursorTrail?: OriasCursorTrailSelection;
  /** Optional override for the click effect swirling inside the cauldron */
  clickEffect?: OriasClickEffectSelection;
  /** Optional override for the typing effect swirling inside the cauldron */
  typingEffect?: OriasTypingEffectSelection;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Show compact label pill beneath the cauldron (default false for clean floating vessel) */
  showLabel?: boolean;
  onClick?: () => void;
  className?: string;
  testId?: string;
}

const CAULDRON_TRIGGER_SIZE: Record<OriasScaleSize, { svgPx: number; labelText: string }> = {
  sm: { svgPx: 64, labelText: 'text-[9.5px] px-2 py-0.5' },
  md: { svgPx: 74, labelText: 'text-[10px] px-2.5 py-0.5' },
  lg: { svgPx: 86, labelText: 'text-[11px] px-3 py-1' },
};

/**
 * OriasAtelierTrigger — Sacred & Playful Transparent Magic Cauldron Trigger
 * Visually brews and swirls whichever Orias Background, Cursor Trail, Click FX,
 * and Typing FX are currently active right inside its crystal glass vessel!
 */
export function OriasAtelierTrigger({
  active: activeProp,
  open = false,
  backgroundStyle: bgProp,
  cursorTrail: trailProp,
  clickEffect: clickProp,
  typingEffect: typingProp,
  size: rawSize,
  showLabel = false,
  onClick,
  className = '',
  testId = 'orias-atelier-trigger',
}: OriasAtelierTriggerProps) {
  const exp = useOriasExperience();
  const resolvedSize = useOriasSize(rawSize);
  const sz = CAULDRON_TRIGGER_SIZE[resolvedSize];

  const resolvedBg: OriasBackgroundStyle | 'none' =
    bgProp ?? exp?.effectiveBackground.variant ?? 'none';
  const resolvedTrail: OriasCursorTrailSelection =
    trailProp ?? exp?.state.cursorTrail ?? 'none';
  const resolvedClick: OriasClickEffectSelection =
    clickProp ?? exp?.state.clickEffect ?? 'none';
  const resolvedTyping: OriasTypingEffectSelection =
    typingProp ?? exp?.state.typingEffect ?? 'none';

  const activeIngredients: { key: string; label: string; color: string }[] = [];
  if (resolvedBg !== 'none') {
    const meta = ORIAS_BACKGROUND_CATALOG.find((b) => b.id === resolvedBg);
    activeIngredients.push({
      key: 'bg',
      label: `BG: ${meta?.name ?? resolvedBg}`,
      color: meta?.swatches[0] ?? '#5227CC',
    });
  }
  if (resolvedTrail !== 'none') {
    const meta = ORIAS_CURSOR_TRAIL_CATALOG.find((c) => c.id === resolvedTrail);
    activeIngredients.push({
      key: 'trail',
      label: `Trail: ${meta?.name ?? resolvedTrail}`,
      color: meta?.swatches[1] ?? '#49A6F2',
    });
  }
  if (resolvedClick !== 'none') {
    const meta = ORIAS_CLICK_EFFECT_CATALOG.find((c) => c.id === resolvedClick);
    activeIngredients.push({
      key: 'click',
      label: `Klik: ${meta?.name ?? resolvedClick}`,
      color: meta?.swatches[0] ?? '#FFD426',
    });
  }
  if (resolvedTyping !== 'none') {
    const meta = ORIAS_TYPING_EFFECT_CATALOG.find((t) => t.id === resolvedTyping);
    activeIngredients.push({
      key: 'typing',
      label: `Ketik: ${meta?.name ?? resolvedTyping}`,
      color: meta?.swatches[2] ?? '#7C5AF0',
    });
  }

  void activeProp;
  void showLabel;
  const brewSummary =
    activeIngredients.length > 0
      ? `Tungku Atelier Aktif — ${activeIngredients.map((i) => i.label).join(' · ')}`
      : 'Buka Tungku Sihir Orias Atelier untuk meracik Background & Efek';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-label={
        open
          ? 'Tutup Orias Atelier Panel Kustomisasi Suasana & Efek'
          : brewSummary
      }
      title={brewSummary}
      data-testid={testId}
      data-size={resolvedSize}
      data-brew-bg={resolvedBg}
      data-brew-trail={resolvedTrail}
      data-brew-click={resolvedClick}
      data-brew-typing={resolvedTyping}
      className={`orias-cauldron-trigger group inline-flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] rounded-3xl ${className}`}
    >
      <OriasAtelierCauldron
        backgroundStyle={resolvedBg}
        cursorTrail={resolvedTrail}
        clickEffect={resolvedClick}
        typingEffect={resolvedTyping}
        size={sz.svgPx}
        open={open}
      />
    </button>
  );
}
