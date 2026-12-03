import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  OriasAvatar,
  OriasAvatarGroup,
  type OriasAvatarGroupItem,
  type OriasAvatarStatus,
} from '../AvatarTag/OriasAvatar';
import { OriasBadge, type OriasBadgeTone } from '../AvatarTag/OriasBadge';
import { OriasButton } from '../Buttons/OriasButton';
import {
  OriasChatBubbleSkin,
  type OriasChatBubbleSkinId,
} from '../Skins/BubbleChat/OriasChatBubbleSkin';
import { OriasDrawer } from '../Modals/OriasDrawer';
import { OriasEmptyState } from '../Notifications/OriasEmptyState';
import { OriasAnimatedIcon, type IconStyleVariant } from '../Icons/IkonUI/OriasIcon';
import { OriasInput, OriasTextarea } from '../Forms/OriasInput';
import { OriasNameSkin, type OriasNameSkinId } from '../Skins/SkinNama/OriasNameSkin';
import { OriasProfileBanner, type OriasProfileSkinId } from '../Skins/BannerProfil/OriasProfileBanner';
import { OriasProfileEffect } from '../Skins/TransisiProfil/OriasProfileEffect';
import { OriasProgress } from '../Loading/OriasProgress';
import { OriasTabs } from '../Tabs/OriasTabs';
import { OriasTag } from '../AvatarTag/OriasTag';
import { OriasTooltip } from '../Modals/OriasTooltip';
import {
  ORIAS_AVATAR_FRAMES,
  ORIAS_AVATAR_FRAME_CATEGORIES,
  filterOriasAvatarFrames,
  getOriasAvatarFrame,
  type OriasAvatarFrameCategory,
  type OriasAvatarFrameId,
  type OriasAvatarFrameMeta,
} from '../../tokens/avatarFrames';
import {
  computeUnifiedProfileLevel,
  filterActiveQuests,
  formatQuestCountdown,
  type OriasProfileCadenceStat,
  type OriasProfileQuest,
} from '../../tokens/profileEcosystemUtils';

export type OriasProfileEcosystemAccent = 'amethyst' | 'ice' | 'citrine' | 'emerald';

export interface OriasProfileEcosystemMetric {
  label: string;
  value: string;
}

export interface OriasProfileEcosystemApp {
  id: string;
  /** Short app name shown in tooltip on hover and on the Arcane Tablet header */
  name: string;
  /** Orias icon ID (used when no custom `logo` or `logoSrc` is provided) */
  iconId?: string;
  /** Optional custom React logo node (e.g. inline SVG web logo) */
  logo?: ReactNode;
  /** Optional image URL for the web app logo */
  logoSrc?: string;
  /** Optional signature aura color for this ecosystem */
  accent?: OriasProfileEcosystemAccent;
  /** Total EXP contributed by this web app toward the user's unified account Level */
  exp?: number;
  /** Optional short header badge (e.g. '148 Quest Selesai') */
  badge?: string;
  /** Optional URL to visit the web app */
  href?: string;
  /**
   * Optional Daily / Weekly / Monthly cadence streak cards (ideal for Habit Tracker).
   * Each card shows total habits created, current streak, and all-time best record.
   */
  cadenceStats?: readonly OriasProfileCadenceStat[];
  /** Key numeric metrics (e.g. Topik Selesai, Modul Selesai, Total Quest, Streak Saat Ini, Streak Terpanjang) */
  metrics?: readonly OriasProfileEcosystemMetric[];
  /** Optional active quests currently taken (expired quests vanish automatically; section hides if empty) */
  quests?: readonly OriasProfileQuest[];
  /** Optional label above the active quests block (default `'Quest Aktif'`) */
  questsHeading?: string;
  /** Optional app-specific milestone tags */
  tags?: readonly string[];
}

export type OriasProfileSkinSlot = 'banner' | 'border' | 'nama' | 'transisi';
export type OriasProfileSkinCollectionTab = 'border' | 'bubble' | 'banner' | 'nama' | 'transisi';

export interface OriasProfileEditableData {
  name: string;
  handle: string;
  bio: string;
  location: string;
  website: string;
}

export interface OriasProfileSkinSelection {
  bannerSkin: OriasProfileSkinId;
  avatarFrame: OriasAvatarFrameId | 'none';
  nameSkin: OriasNameSkinId | 'none';
  entranceEffect: OriasProfileSkinId | 'none';
}

export interface OriasProfileLayoutProps {
  /**
   * Optional shorthand bundle skin ID (sets Banner, Border, Name Skin, Bubble Skin, and Entrance Effect together).
   * Omit `skin` and pass individual skin props when users unlock/redeem each cosmetic separately.
   */
  skin?: OriasProfileSkinId;
  /** Independent Banner skin ID (default `'prism-orbit'`) */
  bannerSkin?: OriasProfileSkinId;
  /** Independent Avatar Border ID (`'none'` renders avatar without border) */
  avatarFrame?: OriasAvatarFrameId | 'none';
  /** Independent Name Skin ID (`'none'` renders default display ink) */
  nameSkin?: OriasNameSkinId | 'none';
  /** Independent Chat Bubble Skin ID currently used by this user */
  chatBubbleSkin?: OriasChatBubbleSkinId | 'none';
  /** Independent Entrance Transition ID (`'none'` disables entrance animation) */
  entranceEffect?: OriasProfileSkinId | 'none';
  /**
   * Optional per-category ownership inventory (ideal for cross-ecosystem redeem/shop apps).
   * When provided, the profile SKIN counter & Koleksi Skin drawer display only owned skins,
   * while unowned skins inside Style Profil display as locked and trigger `onLockedSkinClick`.
   */
  ownedBanners?: readonly OriasProfileSkinId[];
  ownedFrames?: readonly OriasAvatarFrameId[];
  ownedNameSkins?: readonly OriasNameSkinId[];
  ownedChatBubbles?: readonly OriasChatBubbleSkinId[];
  ownedEffects?: readonly OriasProfileSkinId[];
  /** Called when a user clicks a locked skin inside Style Profil */
  onLockedSkinClick?: (slot: OriasProfileSkinSlot, skinId: OriasProfileSkinId) => void;
  /** Animate banner, avatar border & entrance effect (default true) */
  animated?: boolean;
  /** Show the built-in "Style Profil" & Edit Profile button packaged inside the layout (default true) */
  showStyleEditor?: boolean;
  name?: string;
  handle?: string;
  avatarSrc?: string;
  status?: OriasAvatarStatus;
  verified?: boolean;
  bio?: string;
  location?: string;
  website?: string;
  joinedAt?: string;
  badges?: readonly string[];
  followerCount?: number;
  followingCount?: number;
  /** Optional extra account-wide EXP outside listed ecosystems */
  bonusExp?: number;
  /** Optional manual level text override (when omitted, auto-computed from combined ecosystem EXP) */
  levelLabel?: string;
  /** Connected web apps in the user's cross-ecosystem profile */
  ecosystems?: readonly OriasProfileEcosystemApp[];
  /** Optional ecosystem ID to open initially (default `null` — all ecosystem panels start closed) */
  defaultExpandedEcosystemId?: string | null;
  mutualFollowers?: readonly OriasAvatarGroupItem[];
  initialFollowing?: boolean;
  onFollowChange?: (following: boolean) => void;
  onSkinChange?: (selection: OriasProfileSkinSelection) => void;
  onProfileUpdate?: (data: OriasProfileEditableData) => void;
  onMessage?: () => void;
  onShare?: () => void;
  className?: string;
  testId?: string;
}

type EditorTab = 'skin' | 'profil';
type SkinCategoryFilter = 'Semua' | OriasAvatarFrameCategory;

function buildDefaultEcosystems(baseMs: number): readonly OriasProfileEcosystemApp[] {
  const hour = 3_600_000;
  return [
    {
      id: 'habit-tracker',
      name: 'Habit Tracker',
      iconId: 'clock',
      accent: 'amethyst',
      exp: 6420,
      badge: '148 Quest Selesai',
      cadenceStats: [
        {
          period: 'Daily',
          totalList: 9,
          currentStreak: '21 Hari',
          bestStreak: '68 Hari',
        },
        {
          period: 'Weekly',
          totalList: 5,
          currentStreak: '9 Minggu',
          bestStreak: '24 Minggu',
        },
        {
          period: 'Monthly',
          totalList: 3,
          currentStreak: '6 Bulan',
          bestStreak: '11 Bulan',
        },
      ],
      metrics: [
        { label: 'Quest Selesai', value: '148' },
        { label: 'Habit Daily', value: '9' },
        { label: 'Habit Weekly', value: '5' },
        { label: 'Habit Monthly', value: '3' },
      ],
      questsHeading: 'Quest Aktif',
      quests: [
        {
          id: 'hq1',
          title: 'Selesaikan 5 Habit Daily Sebelum Jam 18.00',
          meta: '4 / 5',
          progress: 80,
          rewardExp: 120,
          expiresAt: baseMs + 5 * hour + 20 * 60_000,
        },
        {
          id: 'hq2',
          title: 'Deep Work 2 Jam Tanpa Distraksi',
          meta: '100%',
          progress: 100,
          rewardExp: 90,
          expiresAt: baseMs + 3 * hour + 45 * 60_000,
        },
        {
          id: 'hq3',
          title: 'Tutup 2 Target Weekly Minggu Ini',
          meta: '1 / 2',
          progress: 50,
          rewardExp: 150,
          expiresAt: baseMs + 38 * hour,
        },
      ],
      tags: ['Konsisten 30 Hari', 'Early Bird', 'Fokus Penuh'],
    },
    {
      id: 'belajar',
      name: 'Belajar',
      iconId: 'compass',
      accent: 'ice',
      exp: 5180,
      badge: '8 Modul Tuntas',
      metrics: [
        { label: 'Topik Selesai', value: '46' },
        { label: 'Modul Selesai', value: '8' },
        { label: 'Quest Selesai', value: '64' },
        { label: 'Streak Saat Ini', value: '14 Hari' },
        { label: 'Streak Terpanjang', value: '39 Hari' },
      ],
      questsHeading: 'Quest Aktif',
      quests: [
        {
          id: 'bq1',
          title: 'Tuntaskan 2 Topik Animasi SVG 60fps',
          meta: '1 / 2 Topik',
          progress: 50,
          rewardExp: 110,
          expiresAt: baseMs + 6 * hour + 15 * 60_000,
        },
        {
          id: 'bq2',
          title: 'Kerjakan Kuis Akhir Modul TypeScript',
          meta: '90%',
          progress: 90,
          rewardExp: 140,
          expiresAt: baseMs + 9 * hour,
        },
      ],
      tags: ['UI Architecture', 'TypeScript', 'Pembelajar Cepat'],
    },
    {
      id: 'akuntansi',
      name: 'Akuntansi',
      iconId: 'chart-bar',
      accent: 'citrine',
      exp: 3890,
      badge: '52 Quest Selesai',
      metrics: [
        { label: 'Bulan Tercatat', value: '14 Bln' },
        { label: 'Disiplin Catat', value: '96%' },
        { label: 'Quest Selesai', value: '52' },
        { label: 'Streak Saat Ini', value: '42 Hari' },
        { label: 'Streak Terpanjang', value: '85 Hari' },
      ],
      questsHeading: 'Quest Aktif',
      quests: [
        {
          id: 'aq1',
          title: 'Catat Pengeluaran Harian 7 Hari Beruntun',
          meta: '5 / 7 Hari',
          progress: 71,
          rewardExp: 130,
          expiresAt: baseMs + 44 * hour,
        },
        {
          id: 'aq2',
          title: 'Rekonsiliasi Kas Mingguan',
          meta: '1 / 1',
          progress: 100,
          rewardExp: 100,
          expiresAt: baseMs + 14 * hour,
        },
      ],
      tags: ['Arus Kas Sehat', 'Bebas Telat', 'Perencana'],
    },
  ];
}

const DEFAULT_MUTUALS: readonly OriasAvatarGroupItem[] = [
  { id: 'm1', name: 'Bima Mahendra', status: 'online' },
  { id: 'm2', name: 'Citra Dewi' },
  { id: 'm3', name: 'Dimas Saputra' },
  { id: 'm4', name: 'Eka Lestari' },
  { id: 'm5', name: 'Fajar Nugroho' },
];

function formatCompactCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return String(count);
}

function resolveOwnedSkinItems(
  owned?: readonly OriasAvatarFrameId[]
): OriasAvatarFrameMeta[] {
  if (owned === undefined) {
    return [...ORIAS_AVATAR_FRAMES];
  }
  const seen = new Set<OriasAvatarFrameId>();
  const resolved: OriasAvatarFrameMeta[] = [];
  for (const id of owned) {
    if (seen.has(id)) continue;
    const meta = getOriasAvatarFrame(id);
    if (meta) {
      seen.add(id);
      resolved.push(meta);
    }
  }
  return resolved;
}

/**
 * OriasProfileLayout — Unified Cross-Ecosystem Public Profile Layout
 * Features unified Account Level from combined ecosystem EXP, Daily/Weekly/Monthly habit streaks,
 * auto-expiring active quests with countdowns, collapsible ecosystem detail panels (closed by default),
 * independent Banner/Border/Name/Bubble/Transition skin slots, owned SKIN collection drawer,
 * and built-in Style Profil & Edit Profile drawer.
 */
export function OriasProfileLayout({
  skin,
  bannerSkin,
  avatarFrame,
  nameSkin,
  chatBubbleSkin,
  entranceEffect,
  ownedBanners,
  ownedFrames,
  ownedNameSkins,
  ownedChatBubbles,
  ownedEffects,
  onLockedSkinClick,
  animated = true,
  showStyleEditor = true,
  name = 'Bayu Harlan',
  handle = '@bayuharlan',
  avatarSrc,
  status = 'online',
  verified = true,
  bio = 'Merancang antarmuka interaktif, sistem desain, dan ilustrasi vektor bernuansa magis-playful.',
  location = 'Jakarta',
  website = 'orias.design',
  joinedAt = '2025',
  badges = ['Product Designer', 'Creator', 'Pro'],
  followerCount = 1284,
  followingCount = 196,
  bonusExp = 0,
  levelLabel,
  ecosystems: ecosystemsProp,
  defaultExpandedEcosystemId = null,
  mutualFollowers = DEFAULT_MUTUALS,
  initialFollowing = false,
  onFollowChange,
  onSkinChange,
  onProfileUpdate,
  onMessage,
  onShare,
  className = '',
  testId = 'orias-profile-layout',
}: OriasProfileLayoutProps) {
  const [mountTimeMs] = useState(() => Date.now());
  const [nowMs, setNowMs] = useState(() => Date.now());

  const defaultEcosystems = useMemo(
    () => buildDefaultEcosystems(mountTimeMs),
    [mountTimeMs]
  );
  const ecosystems = ecosystemsProp ?? defaultEcosystems;

  const [following, setFollowing] = useState(initialFollowing);
  const [sharedFeedback, setSharedFeedback] = useState(false);

  // Independent per-slot skin state
  const resolvedInitBanner: OriasProfileSkinId = bannerSkin ?? skin ?? 'prism-orbit';
  const resolvedInitFrame: OriasAvatarFrameId | 'none' =
    avatarFrame !== undefined ? avatarFrame : skin ?? 'none';
  const resolvedInitNameSkin: OriasNameSkinId | 'none' =
    nameSkin !== undefined ? nameSkin : skin ?? 'none';
  const resolvedInitEffect: OriasProfileSkinId | 'none' =
    entranceEffect !== undefined ? entranceEffect : skin ?? 'none';

  const [localBanner, setLocalBanner] = useState<OriasProfileSkinId>(resolvedInitBanner);
  const [localFrame, setLocalFrame] = useState<OriasAvatarFrameId | 'none'>(resolvedInitFrame);
  const [localNameSkin, setLocalNameSkin] = useState<OriasNameSkinId | 'none'>(resolvedInitNameSkin);
  const [localEffect, setLocalEffect] = useState<OriasProfileSkinId | 'none'>(resolvedInitEffect);
  const [localAnimated, setLocalAnimated] = useState(animated);
  const [effectPlayKey, setEffectPlayKey] = useState(1);

  const [profileData, setProfileData] = useState<OriasProfileEditableData>({
    name,
    handle,
    bio,
    location,
    website,
  });

  // Built-in Style Profil Drawer state
  const [styleOpen, setStyleOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('skin');
  const [activeSlot, setActiveSlot] = useState<OriasProfileSkinSlot>('banner');
  const [skinCategory, setSkinCategory] = useState<SkinCategoryFilter>('Semua');

  // Owned Skins Collection Drawer state (opened by clicking the SKIN stat)
  const [skinCollectionOpen, setSkinCollectionOpen] = useState(false);
  const [collectionTab, setCollectionTab] = useState<OriasProfileSkinCollectionTab>('border');

  const equippedChatBubble: OriasChatBubbleSkinId | 'none' =
    chatBubbleSkin !== undefined ? chatBubbleSkin : skin ?? 'none';

  const ownedBorderItems = useMemo(() => resolveOwnedSkinItems(ownedFrames), [ownedFrames]);
  const ownedBubbleItems = useMemo(
    () => resolveOwnedSkinItems(ownedChatBubbles),
    [ownedChatBubbles]
  );
  const ownedBannerItems = useMemo(() => resolveOwnedSkinItems(ownedBanners), [ownedBanners]);
  const ownedNameItems = useMemo(() => resolveOwnedSkinItems(ownedNameSkins), [ownedNameSkins]);
  const ownedEffectItems = useMemo(() => resolveOwnedSkinItems(ownedEffects), [ownedEffects]);

  const totalOwnedSkins =
    ownedBorderItems.length +
    ownedBubbleItems.length +
    ownedBannerItems.length +
    ownedNameItems.length +
    ownedEffectItems.length;

  const activeCollectionItems =
    collectionTab === 'border'
      ? ownedBorderItems
      : collectionTab === 'bubble'
        ? ownedBubbleItems
        : collectionTab === 'banner'
          ? ownedBannerItems
          : collectionTab === 'nama'
            ? ownedNameItems
            : ownedEffectItems;

  useEffect(() => {
    setLocalBanner(bannerSkin ?? skin ?? 'prism-orbit');
  }, [bannerSkin, skin]);

  useEffect(() => {
    setLocalFrame(avatarFrame !== undefined ? avatarFrame : skin ?? 'none');
  }, [avatarFrame, skin]);

  useEffect(() => {
    setLocalNameSkin(nameSkin !== undefined ? nameSkin : skin ?? 'none');
  }, [nameSkin, skin]);

  useEffect(() => {
    setLocalEffect(entranceEffect !== undefined ? entranceEffect : skin ?? 'none');
  }, [entranceEffect, skin]);

  useEffect(() => {
    setLocalAnimated(animated);
  }, [animated]);

  useEffect(() => {
    setProfileData({ name, handle, bio, location, website });
  }, [name, handle, bio, location, website]);

  // Live 30s ticker so quest countdowns update and expired quests vanish automatically
  const hasExpiringQuest = ecosystems.some((app) =>
    app.quests?.some((q) => q.expiresAt !== undefined && q.expiresAt !== null)
  );
  useEffect(() => {
    if (!hasExpiringQuest) return;
    const timer = window.setInterval(() => setNowMs(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, [hasExpiringQuest]);

  // Unified Account Level across ALL connected ecosystems
  const unifiedLevel = useMemo(
    () =>
      computeUnifiedProfileLevel(
        ecosystems.map((app) => app.exp),
        bonusExp
      ),
    [ecosystems, bonusExp]
  );

  const liveFollowers =
    followerCount +
    (following && !initialFollowing ? 1 : !following && initialFollowing ? -1 : 0);

  const handleToggleFollow = () => {
    const next = !following;
    setFollowing(next);
    onFollowChange?.(next);
  };

  const handleShare = () => {
    onShare?.();
    setSharedFeedback(true);
    window.setTimeout(() => setSharedFeedback(false), 1600);
  };

  const replayEntrance = () => {
    setEffectPlayKey((k) => k + 1);
  };

  const isSkinOwned = (slot: OriasProfileSkinSlot, id: OriasProfileSkinId): boolean => {
    if (slot === 'banner') return !ownedBanners || ownedBanners.includes(id);
    if (slot === 'border') return !ownedFrames || ownedFrames.includes(id);
    if (slot === 'nama') return !ownedNameSkins || ownedNameSkins.includes(id);
    return !ownedEffects || ownedEffects.includes(id);
  };

  const emitSkinChange = (
    nextBanner: OriasProfileSkinId,
    nextFrame: OriasAvatarFrameId | 'none',
    nextNameSkin: OriasNameSkinId | 'none',
    nextEffect: OriasProfileSkinId | 'none'
  ) => {
    onSkinChange?.({
      bannerSkin: nextBanner,
      avatarFrame: nextFrame,
      nameSkin: nextNameSkin,
      entranceEffect: nextEffect,
    });
  };

  const handleSelectSlotSkin = (id: OriasProfileSkinId) => {
    if (!isSkinOwned(activeSlot, id)) {
      onLockedSkinClick?.(activeSlot, id);
      return;
    }

    if (activeSlot === 'banner') {
      setLocalBanner(id);
      emitSkinChange(id, localFrame, localNameSkin, localEffect);
    } else if (activeSlot === 'border') {
      setLocalFrame(id);
      emitSkinChange(localBanner, id, localNameSkin, localEffect);
    } else if (activeSlot === 'nama') {
      setLocalNameSkin(id);
      emitSkinChange(localBanner, localFrame, id, localEffect);
    } else {
      setLocalEffect(id);
      setEffectPlayKey((k) => k + 1);
      emitSkinChange(localBanner, localFrame, localNameSkin, id);
    }
  };

  const handleUnequipCurrentSlot = () => {
    if (activeSlot === 'border') {
      setLocalFrame('none');
      emitSkinChange(localBanner, 'none', localNameSkin, localEffect);
    } else if (activeSlot === 'nama') {
      setLocalNameSkin('none');
      emitSkinChange(localBanner, localFrame, 'none', localEffect);
    } else if (activeSlot === 'transisi') {
      setLocalEffect('none');
      emitSkinChange(localBanner, localFrame, localNameSkin, 'none');
    }
  };

  const updateProfileField = <K extends keyof OriasProfileEditableData>(
    key: K,
    value: OriasProfileEditableData[K]
  ) => {
    setProfileData((prev) => {
      const next = { ...prev, [key]: value };
      onProfileUpdate?.(next);
      return next;
    });
  };

  const visibleSkins = filterOriasAvatarFrames(skinCategory);
  const displayLevel = levelLabel ?? `Lv. ${unifiedLevel.level}`;

  return (
    <article
      data-testid={testId}
      data-skin={localBanner}
      className={`relative w-full rounded-[28px] bg-white border border-[#DCE5F5] shadow-[0_24px_60px_-34px_rgba(82,39,204,0.28)] overflow-hidden ${className}`}
    >
      {/* Independent Profile Visit / Entrance Transition Effect */}
      {localAnimated && localEffect !== 'none' && (
        <OriasProfileEffect
          effect={localEffect}
          playKey={effectPlayKey}
          testId={`${testId}-entrance-effect`}
        />
      )}

      {/* 1. Independent Banner + Built-in Style Profil Trigger */}
      <OriasProfileBanner
        skin={localBanner}
        animated={localAnimated}
        heightClassName="h-44 sm:h-56"
        testId={`${testId}-banner`}
      >
        {showStyleEditor && (
          <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
            {localEffect !== 'none' && (
              <button
                type="button"
                onClick={replayEntrance}
                title="Putar Transisi"
                data-testid={`${testId}-replay-effect-btn`}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1A1429]/55 hover:bg-[#1A1429]/75 text-[#FFD426] border border-white/25 backdrop-blur-md transition-all duration-200 hover:scale-105 cursor-pointer"
              >
                <span aria-hidden="true" className="text-xs leading-none">
                  ✦
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setStyleOpen(true)}
              data-testid={`${testId}-style-btn`}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#1A1429]/58 hover:bg-[#1A1429]/78 text-white border border-white/25 backdrop-blur-md font-display text-xs font-bold shadow-xs transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span aria-hidden="true" className="text-[#FFD426]">
                ✦
              </span>
              <span>Style Profil</span>
            </button>
          </div>
        )}
      </OriasProfileBanner>

      {/* 2. Profile Body */}
      <div className="px-5 sm:px-8 pb-7">
        {/* Avatar Overlap + Visitor Action Bar */}
        <div className="relative flex flex-wrap items-end justify-between gap-4 -mt-12 sm:-mt-14">
          <div className="pl-2 pt-2">
            <OriasAvatar
              name={profileData.name}
              src={avatarSrc}
              size="2xl"
              frame={localFrame}
              frameAnimated={localAnimated}
              ring={localFrame === 'none'}
              status={status}
              testId={`${testId}-avatar`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <OriasButton
              variant={following ? 'ice' : 'primary'}
              size="sm"
              onClick={handleToggleFollow}
              data-testid={`${testId}-follow-btn`}
            >
              <span>{following ? 'Mengikuti ✓' : 'Ikuti'}</span>
            </OriasButton>
            <OriasButton
              variant="outline"
              size="sm"
              onClick={onMessage}
              data-testid={`${testId}-message-btn`}
            >
              <span>Pesan</span>
            </OriasButton>
            <OriasButton
              variant="outline"
              size="sm"
              onClick={handleShare}
              data-testid={`${testId}-share-btn`}
            >
              <span>{sharedFeedback ? 'Tersalin ✓' : 'Bagikan'}</span>
            </OriasButton>
          </div>
        </div>

        {/* Identity, Bio & Role Tags */}
        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
            <OriasNameSkin
              as="h2"
              skin={localNameSkin}
              size="lg"
              animated={localAnimated}
              testId={`${testId}-display-name`}
            >
              {profileData.name}
            </OriasNameSkin>
            {verified && (
              <span
                title="Terverifikasi"
                className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-tr from-[#5227CC] via-[#49A6F2] to-[#FFD426] text-white text-[11px] font-bold shadow-xs"
              >
                ✦
              </span>
            )}
            <span className="font-mono text-xs font-semibold text-[#64748B]">
              {profileData.handle}
            </span>
          </div>

          {profileData.bio && (
            <p className="text-sm text-[#475569] max-w-2xl leading-relaxed">
              {profileData.bio}
            </p>
          )}

          {/* Badges + Metadata */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {badges.map((badge, idx) => (
              <OriasTag
                key={badge}
                size="sm"
                variant={idx === 0 ? 'prism' : 'soft'}
                sparkle={idx === 0}
              >
                {badge}
              </OriasTag>
            ))}

            <span className="hidden sm:inline-block w-px h-4 bg-[#DCE5F5] mx-1" />

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] font-medium">
              {profileData.location && <span>{profileData.location}</span>}
              {profileData.website && (
                <span className="font-mono text-[#5227CC] font-semibold">
                  {profileData.website}
                </span>
              )}
              {joinedAt && <span>Sejak {joinedAt}</span>}
            </div>
          </div>
        </div>

        {/* 3. Stats Strip (Pengikut · Mengikuti · Unified Cross-Ecosystem Level) */}
        <div className="mt-5 pt-5 border-t border-[#E8EEF8] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 sm:gap-9">
            <div>
              <p className="font-display text-lg font-extrabold text-[#1A1429] tabular-nums leading-tight">
                {formatCompactCount(liveFollowers)}
              </p>
              <p className="font-mono text-[10px] font-bold uppercase text-[#64748B] mt-0.5">
                Pengikut
              </p>
            </div>

            <div>
              <p className="font-display text-lg font-extrabold text-[#1A1429] tabular-nums leading-tight">
                {formatCompactCount(followingCount)}
              </p>
              <p className="font-mono text-[10px] font-bold uppercase text-[#64748B] mt-0.5">
                Mengikuti
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSkinCollectionOpen(true)}
              data-testid={`${testId}-skin-count-trigger`}
              aria-label={`Lihat ${totalOwnedSkins} skin yang dimiliki`}
              className="group text-left bg-transparent border-0 p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/40 rounded-[6px]"
            >
              <p className="font-display text-lg font-extrabold text-[#1A1429] group-hover:text-[#5227CC] transition-colors tabular-nums leading-tight">
                {formatCompactCount(totalOwnedSkins)}
              </p>
              <p className="font-mono text-[10px] font-bold uppercase text-[#64748B] group-hover:text-[#5227CC] transition-colors mt-0.5">
                Skin
              </p>
            </button>

            <div className="min-w-[156px]">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-lg font-extrabold text-[#5227CC] tabular-nums leading-tight">
                  {displayLevel}
                </p>
                <span className="font-mono text-[10px] font-bold text-[#64748B] tabular-nums">
                  {unifiedLevel.totalExp.toLocaleString('id-ID')} EXP
                </span>
              </div>
              <div className="mt-1.5">
                <OriasTooltip
                  placement="top"
                  fullWidth
                  content={`${unifiedLevel.progressPercent}% · ${unifiedLevel.expIntoLevel.toLocaleString('id-ID')} / ${unifiedLevel.expForNextLevel.toLocaleString('id-ID')} EXP ke Lv. ${unifiedLevel.level + 1}`}
                >
                  <OriasProgress
                    value={unifiedLevel.progressPercent}
                    size="sm"
                    tone="prism"
                    showValue={false}
                  />
                </OriasTooltip>
              </div>
            </div>
          </div>

          {mutualFollowers.length > 0 && (
            <div className="flex items-center gap-2.5">
              <OriasAvatarGroup items={mutualFollowers} max={3} size="xs" />
              <span className="text-[11px] font-medium text-[#64748B]">
                Diikuti bersama
              </span>
            </div>
          )}
        </div>

        {/* 4. Borderless Ecosystem Web Logo Dock + Arcane Framed Magic Board */}
        <OriasProfileEcosystemBoard
          ecosystems={ecosystems}
          defaultExpandedEcosystemId={defaultExpandedEcosystemId}
          nowMs={nowMs}
          testId={testId}
        />
      </div>

      {/* Built-in Style Profil & Edit Profile Drawer (Official OriasInput & OriasTextarea) */}
      {showStyleEditor && (
        <OriasDrawer
          open={styleOpen}
          onClose={() => setStyleOpen(false)}
          placement="right"
          size="md"
          eyebrow="Kustomisasi"
          title="Style Profil"
          testId={`${testId}-style-drawer`}
          footer={
            <div className="flex items-center justify-between gap-2">
              {localEffect !== 'none' ? (
                <OriasButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setStyleOpen(false);
                    replayEntrance();
                  }}
                >
                  <span>✦ Putar Transisi</span>
                </OriasButton>
              ) : (
                <div />
              )}
              <OriasButton variant="primary" size="sm" onClick={() => setStyleOpen(false)}>
                <span>Selesai</span>
              </OriasButton>
            </div>
          }
        >
          <div className="space-y-5">
            <OriasTabs<EditorTab>
              ariaLabel="Tab editor profil"
              value={editorTab}
              onChange={setEditorTab}
              size="sm"
              tabs={[
                { id: 'skin', label: 'Skin' },
                { id: 'profil', label: 'Edit Profil' },
              ]}
            />

            {editorTab === 'skin' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <OriasTabs<OriasProfileSkinSlot>
                    ariaLabel="Pilih slot skin"
                    value={activeSlot}
                    onChange={setActiveSlot}
                    size="xs"
                    tabs={[
                      { id: 'banner', label: 'Banner' },
                      { id: 'border', label: 'Border' },
                      { id: 'nama', label: 'Nama' },
                      { id: 'transisi', label: 'Transisi' },
                    ]}
                  />
                  <OriasButton
                    variant={localAnimated ? 'ice' : 'outline'}
                    size="sm"
                    onClick={() => setLocalAnimated((a) => !a)}
                    className="!h-7 !px-2.5 text-[11px]"
                  >
                    <span>Animasi: {localAnimated ? 'Aktif' : 'Diam'}</span>
                  </OriasButton>
                </div>

                <OriasTabs<SkinCategoryFilter>
                  ariaLabel="Filter kategori skin"
                  value={skinCategory}
                  onChange={setSkinCategory}
                  size="xs"
                  tabs={[
                    { id: 'Semua', label: `Semua (${ORIAS_AVATAR_FRAMES.length})` },
                    ...ORIAS_AVATAR_FRAME_CATEGORIES.map((cat) => ({ id: cat, label: cat })),
                  ]}
                />

                {/* Unequip option for Border, Nama & Transisi */}
                {(activeSlot === 'border' || activeSlot === 'nama' || activeSlot === 'transisi') && (
                  <button
                    type="button"
                    onClick={handleUnequipCurrentSlot}
                    className={`w-full py-2 px-3 rounded-[12px] font-display text-xs font-bold transition-colors cursor-pointer ${
                      (activeSlot === 'border'
                        ? localFrame
                        : activeSlot === 'nama'
                          ? localNameSkin
                          : localEffect) === 'none'
                        ? 'bg-[#F3EEFF] text-[#5227CC] border-2 border-[#5227CC]'
                        : 'bg-[#FAFBFD] text-[#545A6E] border border-[#E1E8F4] hover:border-[#93D2FF]'
                    }`}
                  >
                    {activeSlot === 'border'
                      ? 'Tanpa Border'
                      : activeSlot === 'nama'
                        ? 'Tanpa Skin Nama'
                        : 'Tanpa Transisi'}
                  </button>
                )}

                <div className="grid grid-cols-2 gap-3">
                  {visibleSkins.map((item) => {
                    const owned = isSkinOwned(activeSlot, item.id);
                    const isActive =
                      activeSlot === 'banner'
                        ? item.id === localBanner
                        : activeSlot === 'border'
                          ? item.id === localFrame
                          : activeSlot === 'nama'
                            ? item.id === localNameSkin
                            : item.id === localEffect;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectSlotSkin(item.id)}
                        className={`relative flex flex-col items-center justify-center rounded-[14px] overflow-hidden bg-white transition-all duration-150 cursor-pointer ${
                          isActive
                            ? 'border-2 border-[#5227CC] shadow-[0_8px_20px_-10px_rgba(82,39,204,0.45)]'
                            : owned
                              ? 'border border-[#E1E8F4] hover:border-[#93D2FF]'
                              : 'border border-dashed border-[#CBD5E1] opacity-75 hover:opacity-100'
                        }`}
                      >
                        {activeSlot === 'banner' ? (
                          <OriasProfileBanner
                            skin={item.id}
                            animated={false}
                            heightClassName="h-16"
                          />
                        ) : activeSlot === 'border' ? (
                          <div className="pt-4 pb-1">
                            <OriasAvatar
                              name={item.name}
                              src={avatarSrc}
                              size="md"
                              frame={item.id}
                              frameAnimated={false}
                            />
                          </div>
                        ) : activeSlot === 'nama' ? (
                          <div className="w-full min-h-[72px] px-3 py-3 flex items-center justify-center bg-[#FAFBFD]">
                            <OriasNameSkin
                              skin={item.id}
                              size="sm"
                              animated={false}
                            >
                              {profileData.name}
                            </OriasNameSkin>
                          </div>
                        ) : (
                          <div className="relative w-full h-16 overflow-hidden">
                            <OriasProfileBanner
                              skin={item.id}
                              animated={false}
                              heightClassName="h-16"
                            />
                            <OriasProfileEffect effect={item.id} loop />
                          </div>
                        )}

                        <div className="w-full px-2.5 py-2 flex items-center justify-between gap-1">
                          <span className="font-display text-xs font-extrabold text-[#1A1429]">
                            {item.name}
                          </span>
                          {!owned && (
                            <span className="font-mono text-[9.5px] font-bold text-[#64748B]">
                              🔒
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <OriasInput
                  label="Nama"
                  value={profileData.name}
                  onChange={(e) => updateProfileField('name', e.target.value)}
                />
                <OriasInput
                  label="Handle"
                  value={profileData.handle}
                  onChange={(e) => updateProfileField('handle', e.target.value)}
                />
                <OriasInput
                  label="Lokasi"
                  value={profileData.location}
                  onChange={(e) => updateProfileField('location', e.target.value)}
                />
                <OriasInput
                  label="Website"
                  value={profileData.website}
                  onChange={(e) => updateProfileField('website', e.target.value)}
                />
                <OriasTextarea
                  label="Bio"
                  rows={3}
                  value={profileData.bio}
                  onChange={(e) => updateProfileField('bio', e.target.value)}
                />
              </div>
            )}
          </div>
        </OriasDrawer>
      )}

      {/* Owned Skins Collection Drawer (opened by clicking SKIN stat) */}
      <OriasDrawer
        open={skinCollectionOpen}
        onClose={() => setSkinCollectionOpen(false)}
        placement="right"
        size="md"
        eyebrow="Inventaris Profil"
        title="Koleksi Skin"
        subtitle={`${totalOwnedSkins} skin dimiliki oleh ${profileData.name}`}
        testId={`${testId}-skin-collection-drawer`}
      >
        <div className="space-y-4">
          <OriasTabs<OriasProfileSkinCollectionTab>
            ariaLabel="Kategori koleksi skin yang dimiliki"
            value={collectionTab}
            onChange={setCollectionTab}
            size="xs"
            tabs={[
              { id: 'border', label: `Border (${ownedBorderItems.length})` },
              { id: 'bubble', label: `Bubble (${ownedBubbleItems.length})` },
              { id: 'banner', label: `Banner (${ownedBannerItems.length})` },
              { id: 'nama', label: `Nama (${ownedNameItems.length})` },
              { id: 'transisi', label: `Transisi (${ownedEffectItems.length})` },
            ]}
          />

          {activeCollectionItems.length === 0 ? (
            <OriasEmptyState
              frameless
              size="sm"
              title="Belum ada skin dimiliki"
              description={`Belum ada koleksi skin di kategori ${collectionTab}.`}
            />
          ) : (
            <div
              className={
                collectionTab === 'bubble'
                  ? 'grid grid-cols-1 gap-4 pt-1'
                  : 'grid grid-cols-2 gap-3.5 pt-1'
              }
            >
              {activeCollectionItems.map((item) => {
                const isEquipped =
                  (collectionTab === 'border' && localFrame === item.id) ||
                  (collectionTab === 'bubble' && equippedChatBubble === item.id) ||
                  (collectionTab === 'banner' && localBanner === item.id) ||
                  (collectionTab === 'nama' && localNameSkin === item.id) ||
                  (collectionTab === 'transisi' && localEffect === item.id);

                return (
                  <div
                    key={item.id}
                    data-testid={`${testId}-owned-skin-${collectionTab}-${item.id}`}
                    className={`relative flex flex-col justify-between rounded-[18px] bg-white overflow-hidden transition-all ${
                      isEquipped
                        ? 'border-2 border-[#5227CC] shadow-[0_10px_24px_-14px_rgba(82,39,204,0.48)]'
                        : 'border border-[#DCE5F5]'
                    }`}
                  >
                    {collectionTab === 'border' ? (
                      <div className="flex items-center justify-center pt-5 pb-2 bg-[#FAFBFD]">
                        <OriasAvatar
                          name={profileData.name}
                          src={avatarSrc}
                          size="md"
                          frame={item.id}
                          frameAnimated={localAnimated}
                        />
                      </div>
                    ) : collectionTab === 'bubble' ? (
                      <div className="flex items-center justify-center px-5 pt-7 pb-4 bg-[#FAFBFD]">
                        <OriasChatBubbleSkin
                          skin={item.id}
                          align="left"
                          animated={localAnimated}
                        >
                          Halo! Ini skin {item.name}.
                        </OriasChatBubbleSkin>
                      </div>
                    ) : collectionTab === 'banner' ? (
                      <OriasProfileBanner
                        skin={item.id}
                        animated={localAnimated}
                        heightClassName="h-20"
                      />
                    ) : collectionTab === 'nama' ? (
                      <div className="min-h-[76px] px-3 py-4 flex items-center justify-center bg-[#FAFBFD]">
                        <OriasNameSkin
                          skin={item.id}
                          size="sm"
                          animated={localAnimated}
                        >
                          {profileData.name}
                        </OriasNameSkin>
                      </div>
                    ) : (
                      <div className="relative w-full h-20 overflow-hidden">
                        <OriasProfileBanner
                          skin={item.id}
                          animated={false}
                          heightClassName="h-20"
                        />
                        <OriasProfileEffect effect={item.id} loop />
                      </div>
                    )}

                    <div className="px-3 py-2.5 flex items-center justify-between gap-2 bg-white border-t border-[#EFF4FC]">
                      <div className="min-w-0">
                        <p className="font-display text-xs font-extrabold text-[#1A1429] truncate">
                          {item.name}
                        </p>
                        <p className="font-mono text-[9.5px] font-semibold text-[#64748B]">
                          {item.category}
                        </p>
                      </div>
                      {isEquipped && (
                        <OriasBadge size="sm" tone="amethyst" shape="pill">
                          Dipakai
                        </OriasBadge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </OriasDrawer>
    </article>
  );
}

/* ============================================================================
 * Internal Ecosystem Borderless Logo Dock + Arcane Framed Magic Board
 * ============================================================================ */

interface AuraPalette {
  primary: string;
  secondary: string;
  softGlow: string;
  frameOuter: string;
  frameInner: string;
  cornerStroke: string;
  barGradient: string;
  badgeTone: OriasBadgeTone;
  iconVariant: IconStyleVariant;
  leadText: string;
}

const ACCENT_CYCLE: readonly OriasProfileEcosystemAccent[] = [
  'amethyst',
  'ice',
  'citrine',
  'emerald',
];

const AURA_MAP: Record<OriasProfileEcosystemAccent, AuraPalette> = {
  amethyst: {
    primary: '#6F44EB',
    secondary: '#93D2FF',
    softGlow: 'rgba(111, 68, 235, 0.34)',
    frameOuter: 'rgba(111, 68, 235, 0.34)',
    frameInner: 'rgba(111, 68, 235, 0.22)',
    cornerStroke: '#6F44EB',
    barGradient: 'linear-gradient(90deg, #5227CC 0%, #49A6F2 65%, #FFD426 100%)',
    badgeTone: 'amethyst',
    iconVariant: 'duotone-purple',
    leadText: '#5227CC',
  },
  ice: {
    primary: '#1E88E5',
    secondary: '#93D2FF',
    softGlow: 'rgba(73, 166, 242, 0.38)',
    frameOuter: 'rgba(47, 149, 232, 0.36)',
    frameInner: 'rgba(47, 149, 232, 0.22)',
    cornerStroke: '#1E88E5',
    barGradient: 'linear-gradient(90deg, #1E88E5 0%, #7C5CFF 65%, #FFD426 100%)',
    badgeTone: 'ice',
    iconVariant: 'duotone-ice',
    leadText: '#0B63B8',
  },
  citrine: {
    primary: '#D97706',
    secondary: '#FFD426',
    softGlow: 'rgba(255, 212, 38, 0.44)',
    frameOuter: 'rgba(217, 119, 6, 0.34)',
    frameInner: 'rgba(234, 179, 8, 0.26)',
    cornerStroke: '#D97706',
    barGradient: 'linear-gradient(90deg, #D97706 0%, #FFD426 52%, #6F44EB 100%)',
    badgeTone: 'citrine',
    iconVariant: 'citrine-accent',
    leadText: '#B45309',
  },
  emerald: {
    primary: '#059669',
    secondary: '#6EE7B7',
    softGlow: 'rgba(16, 185, 129, 0.36)',
    frameOuter: 'rgba(5, 150, 105, 0.34)',
    frameInner: 'rgba(16, 185, 129, 0.24)',
    cornerStroke: '#059669',
    barGradient: 'linear-gradient(90deg, #059669 0%, #49A6F2 65%, #FFD426 100%)',
    badgeTone: 'emerald',
    iconVariant: 'duotone-ice',
    leadText: '#047857',
  },
};

const CADENCE_ACCENTS = [
  {
    beam: 'linear-gradient(90deg, #5227CC, #8B5CF6)',
    label: '#5227CC',
    chipBg: '#F4F0FF',
    chipBorder: '#DFD6FA',
    chipText: '#5227CC',
  },
  {
    beam: 'linear-gradient(90deg, #0B63B8, #49A6F2)',
    label: '#0B63B8',
    chipBg: '#EDF7FF',
    chipBorder: '#C7E6FF',
    chipText: '#0B63B8',
  },
  {
    beam: 'linear-gradient(90deg, #D97706, #FFD426)',
    label: '#B45309',
    chipBg: '#FFFBEB',
    chipBorder: '#FDE68A',
    chipText: '#B45309',
  },
] as const;

const BURN_SPARKS = [
  { sx: '-170px', sy: '28px', sr: '-110deg', sd: '0.72s', delay: '20ms', size: 13, color: '#FFD426', kind: 'star' },
  { sx: '-125px', sy: '92px', sr: '95deg', sd: '0.78s', delay: '60ms', size: 10, color: '#7C5CFF', kind: 'star' },
  { sx: '-82px', sy: '46px', sr: '-65deg', sd: '0.64s', delay: '10ms', size: 7, color: '#49A6F2', kind: 'dot' },
  { sx: '-48px', sy: '148px', sr: '130deg', sd: '0.84s', delay: '90ms', size: 12, color: '#FFD426', kind: 'star' },
  { sx: '-18px', sy: '86px', sr: '-80deg', sd: '0.68s', delay: '30ms', size: 9, color: '#93D2FF', kind: 'star' },
  { sx: '14px', sy: '185px', sr: '145deg', sd: '0.88s', delay: '110ms', size: 14, color: '#FFD426', kind: 'star' },
  { sx: '56px', sy: '64px', sr: '85deg', sd: '0.66s', delay: '15ms', size: 11, color: '#7C5CFF', kind: 'star' },
  { sx: '95px', sy: '135px', sr: '-125deg', sd: '0.82s', delay: '75ms', size: 13, color: '#49A6F2', kind: 'star' },
  { sx: '140px', sy: '42px', sr: '105deg', sd: '0.74s', delay: '35ms', size: 10, color: '#FFD426', kind: 'star' },
  { sx: '198px', sy: '96px', sr: '-95deg', sd: '0.86s', delay: '95ms', size: 14, color: '#7C5CFF', kind: 'star' },
  { sx: '248px', sy: '52px', sr: '120deg', sd: '0.82s', delay: '65ms', size: 11, color: '#FFD426', kind: 'star' },
  { sx: '295px', sy: '148px', sr: '-140deg', sd: '0.92s', delay: '140ms', size: 12, color: '#49A6F2', kind: 'star' },
  { sx: '355px', sy: '76px', sr: '90deg', sd: '0.88s', delay: '125ms', size: 10, color: '#FFD426', kind: 'star' },
  { sx: '415px', sy: '165px', sr: '-115deg', sd: '0.95s', delay: '165ms', size: 13, color: '#7C5CFF', kind: 'star' },
  { sx: '-210px', sy: '138px', sr: '115deg', sd: '0.86s', delay: '115ms', size: 11, color: '#49A6F2', kind: 'star' },
  { sx: '125px', sy: '220px', sr: '160deg', sd: '0.94s', delay: '150ms', size: 9, color: '#FFD426', kind: 'dot' },
  { sx: '220px', sy: '215px', sr: '-135deg', sd: '0.96s', delay: '175ms', size: 11, color: '#93D2FF', kind: 'star' },
  { sx: '335px', sy: '210px', sr: '140deg', sd: '0.98s', delay: '190ms', size: 8, color: '#FFD426', kind: 'dot' },
] as const;

const ICON_BURST_SPARKS = [
  { sx: '-34px', sy: '-22px', sr: '-90deg', size: 10, color: '#FFD426' },
  { sx: '34px', sy: '-24px', sr: '95deg', size: 11, color: '#7C5CFF' },
  { sx: '-38px', sy: '14px', sr: '110deg', size: 9, color: '#49A6F2' },
  { sx: '38px', sy: '16px', sr: '-115deg', size: 10, color: '#FFD426' },
  { sx: '0px', sy: '-36px', sr: '70deg', size: 12, color: '#FFD426' },
  { sx: '0px', sy: '34px', sr: '-80deg', size: 9, color: '#49A6F2' },
] as const;

function Star4Svg({ size = 12, color = '#FFD426', className = '' }: { size?: number; color?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8 0.6L9.75 6.25L15.4 8L9.75 9.75L8 15.4L6.25 9.75L0.6 8L6.25 6.25L8 0.6Z"
        fill={color}
      />
    </svg>
  );
}

function ArcaneCornerBracket({
  position,
  stroke,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  stroke: string;
}) {
  const posClass =
    position === 'tl'
      ? 'top-2 left-2'
      : position === 'tr'
        ? 'top-2 right-2 -scale-x-100'
        : position === 'bl'
          ? 'bottom-2 left-2 -scale-y-100'
          : 'bottom-2 right-2 -scale-x-100 -scale-y-100';

  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClass} z-10`}
    >
      <path d="M2 24V12C2 6.477 6.477 2 12 2H24" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.5 19V11.5C6.5 8.739 8.739 6.5 11.5 6.5H19" stroke={stroke} strokeOpacity="0.32" strokeWidth="1" strokeLinecap="round" />
      <path d="M8.5 4.2L9.4 7.1L12.3 8L9.4 8.9L8.5 11.8L7.6 8.9L4.7 8L7.6 7.1L8.5 4.2Z" fill="#FFD426" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.5" />
      <circle cx="27.5" cy="2" r="1.4" fill={stroke} fillOpacity="0.55" />
      <circle cx="2" cy="27.5" r="1.4" fill={stroke} fillOpacity="0.55" />
    </svg>
  );
}

function renderBorderlessAppLogo(
  app: OriasProfileEcosystemApp,
  aura: AuraPalette,
  size: 'dock' | 'header'
): ReactNode {
  if (app.logo) {
    return (
      <span className={size === 'dock' ? 'inline-flex items-center justify-center w-9 h-9' : 'inline-flex items-center justify-center w-6 h-6'}>
        {app.logo}
      </span>
    );
  }
  if (app.logoSrc) {
    return (
      <img
        src={app.logoSrc}
        alt={app.name}
        className={
          size === 'dock'
            ? 'w-9 h-9 rounded-[10px] object-contain drop-shadow-xs'
            : 'w-6 h-6 rounded-[6px] object-contain'
        }
      />
    );
  }
  return (
    <OriasAnimatedIcon
      iconId={app.iconId ?? 'spark-prism'}
      size={size === 'dock' ? 29 : 21}
      variant={aura.iconVariant}
      compact
    />
  );
}

interface OriasProfileEcosystemBoardProps {
  ecosystems: readonly OriasProfileEcosystemApp[];
  defaultExpandedEcosystemId?: string | null;
  nowMs: number;
  testId: string;
}

function OriasProfileEcosystemBoard({
  ecosystems,
  defaultExpandedEcosystemId = null,
  nowMs,
  testId,
}: OriasProfileEcosystemBoardProps) {
  const rawUid = useId().replace(/:/g, '');
  const burnFilterId = `orias-burn-edge-${rawUid}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const [activeAppId, setActiveAppId] = useState<string | null>(defaultExpandedEcosystemId);
  const [renderedAppId, setRenderedAppId] = useState<string | null>(defaultExpandedEcosystemId);
  const [phase, setPhase] = useState<'open' | 'closing'>('open');
  const [burnXPercent, setBurnXPercent] = useState<number>(10);
  const [revealKey, setRevealKey] = useState<number>(0);
  const [burstIconId, setBurstIconId] = useState<string | null>(null);

  useEffect(() => {
    if (activeAppId !== null && !ecosystems.some((app) => app.id === activeAppId)) {
      setActiveAppId(null);
      setRenderedAppId(null);
    }
  }, [ecosystems, activeAppId]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleIconClick = (appId: string, buttonEl: HTMLButtonElement) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    const containerRect = containerRef.current?.getBoundingClientRect();
    const btnRect = buttonEl.getBoundingClientRect();
    if (containerRect && containerRect.width > 0) {
      const centerX = btnRect.left - containerRect.left + btnRect.width / 2;
      const pct = Math.max(5, Math.min(95, (centerX / containerRect.width) * 100));
      setBurnXPercent(pct);
    }

    setBurstIconId(appId);
    setRevealKey((k) => k + 1);

    if (activeAppId === appId) {
      setActiveAppId(null);
      setPhase('closing');
      closeTimerRef.current = window.setTimeout(() => {
        setRenderedAppId(null);
        setPhase('open');
        closeTimerRef.current = null;
      }, 390);
      return;
    }

    setActiveAppId(appId);
    setRenderedAppId(appId);
    setPhase('open');
  };

  const renderedIndex = renderedAppId
    ? ecosystems.findIndex((app) => app.id === renderedAppId)
    : -1;
  const renderedApp = renderedIndex >= 0 ? ecosystems[renderedIndex] : null;
  const renderedAccent: OriasProfileEcosystemAccent =
    renderedApp?.accent ?? ACCENT_CYCLE[Math.max(0, renderedIndex) % ACCENT_CYCLE.length];
  const renderedAura = AURA_MAP[renderedAccent];

  const activeQuests = useMemo(
    () => filterActiveQuests(renderedApp?.quests, nowMs),
    [renderedApp?.quests, nowMs]
  );

  const { coreMetrics, streakMetrics } = useMemo(() => {
    const all = renderedApp?.metrics ?? [];
    const streaks = all.filter((m) => /streak/i.test(m.label));
    const core = all.filter((m) => !/streak/i.test(m.label));
    return { coreMetrics: core, streakMetrics: streaks };
  }, [renderedApp?.metrics]);

  if (ecosystems.length === 0) return null;

  return (
    <div ref={containerRef} className="mt-6 space-y-4" data-testid={`${testId}-ecosystems`}>
      <div
        role="group"
        aria-label="Ekosistem web terhubung"
        className="flex flex-wrap items-center gap-5 sm:gap-6 px-1 py-1"
      >
        {ecosystems.map((app, index) => {
          const isOpen = activeAppId === app.id;
          const accent = app.accent ?? ACCENT_CYCLE[index % ACCENT_CYCLE.length];
          const aura = AURA_MAP[accent];

          return (
            <OriasTooltip key={app.id} placement="top" content={app.name}>
              <button
                type="button"
                aria-label={app.name}
                aria-expanded={isOpen}
                aria-controls={`${testId}-eco-panel-${app.id}`}
                onClick={(e) => handleIconClick(app.id, e.currentTarget)}
                data-testid={`${testId}-eco-tab-${app.id}`}
                className="group relative inline-flex items-center justify-center w-11 h-11 bg-transparent border-0 p-0 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/50 focus-visible:rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-full blur-[11px] transition-opacity duration-300 ${
                    isOpen ? 'opacity-85 scale-110' : 'opacity-0 group-hover:opacity-60'
                  }`}
                  style={{ background: aura.softGlow }}
                />

                {burstIconId === app.id && revealKey > 0 && (
                  <span key={`burst-${revealKey}`} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
                    <span
                      className="orias-eco-icon-ring absolute left-1/2 top-1/2 w-10 h-10 rounded-full border-2"
                      style={{ borderColor: aura.primary, boxShadow: `0 0 12px ${aura.softGlow}` }}
                    />
                    {ICON_BURST_SPARKS.map((sp, i) => (
                      <span
                        key={i}
                        className="orias-eco-spark-spread absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5"
                        style={
                          {
                            '--sx': sp.sx,
                            '--sy': sp.sy,
                            '--sr': sp.sr,
                            '--sd': '0.58s',
                            '--sdelay': `${i * 22}ms`,
                          } as CSSProperties
                        }
                      >
                        <Star4Svg size={sp.size} color={sp.color} />
                      </span>
                    ))}
                  </span>
                )}

                <span
                  className={`relative z-10 inline-flex items-center justify-center transition-transform duration-200 ${
                    isOpen ? '-translate-y-1 scale-115' : 'group-hover:-translate-y-1 group-hover:scale-110'
                  }`}
                >
                  {renderBorderlessAppLogo(app, aura, 'dock')}
                </span>

                {isOpen && (
                  <>
                    <Star4Svg
                      size={10}
                      color="#FFD426"
                      className="orias-eco-star-twinkle pointer-events-none absolute -top-0.5 -right-0.5 z-20 drop-shadow-[0_0_5px_rgba(255,212,38,0.85)]"
                    />
                    <Star4Svg
                      size={7}
                      color={aura.primary}
                      className="orias-eco-star-twinkle pointer-events-none absolute bottom-0 -left-0.5 z-20"
                    />
                    <span aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
                      <span
                        className="w-[2px] h-3 rounded-full"
                        style={{ background: `linear-gradient(180deg, ${aura.primary}, #FFD426, transparent)` }}
                      />
                    </span>
                  </>
                )}
              </button>
            </OriasTooltip>
          );
        })}
      </div>

      {renderedApp && (
        <div
          key={`stage-${renderedApp.id}-${revealKey}`}
          className="relative"
          style={{ '--orias-burn-x': `${burnXPercent}%` } as CSSProperties}
        >
          <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
            <defs>
              <filter id={burnFilterId} x="-25%" y="-25%" width="150%" height="150%">
                <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="7" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="22" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          </svg>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[24px]">
            <div
              className={
                phase === 'closing'
                  ? 'orias-eco-ember-wave-close absolute top-0 w-[340px] h-[340px] rounded-full'
                  : 'orias-eco-ember-wave absolute top-0 w-[340px] h-[340px] rounded-full'
              }
              style={{
                left: `${burnXPercent}%`,
                border: '5px solid #FFD426',
                boxShadow: `0 0 24px 6px rgba(255, 212, 38, 0.85), inset 0 0 22px 4px ${renderedAura.primary}, 0 0 42px 10px ${renderedAura.softGlow}`,
                filter: `url(#${burnFilterId})`,
              }}
            />
            {BURN_SPARKS.map((sp, i) => (
              <span
                key={i}
                className="orias-eco-spark-spread absolute top-1"
                style={
                  {
                    left: `${burnXPercent}%`,
                    '--sx': sp.sx,
                    '--sy': sp.sy,
                    '--sr': sp.sr,
                    '--sd': phase === 'closing' ? '0.36s' : sp.sd,
                    '--sdelay': phase === 'closing' ? `${Math.min(i * 8, 90)}ms` : sp.delay,
                  } as CSSProperties
                }
              >
                {sp.kind === 'star' ? (
                  <Star4Svg size={sp.size} color={sp.color} className="drop-shadow-[0_0_6px_rgba(255,212,38,0.75)]" />
                ) : (
                  <span
                    className="block rounded-full"
                    style={{ width: sp.size, height: sp.size, backgroundColor: sp.color, boxShadow: `0 0 8px ${sp.color}` }}
                  />
                )}
              </span>
            ))}
          </div>

          <div
            id={`${testId}-eco-panel-${renderedApp.id}`}
            role="region"
            aria-label={`Papan statistik ${renderedApp.name}`}
            data-testid={`${testId}-eco-panel-${renderedApp.id}`}
            className={`relative rounded-[24px] p-5 sm:p-6 overflow-hidden ${
              phase === 'closing' ? 'orias-eco-burn-close' : 'orias-eco-burn-open'
            }`}
            style={{
              background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 52%, #F3F8FF 100%)',
              border: `1.5px solid ${renderedAura.frameOuter}`,
              boxShadow: `0 22px 50px -30px ${renderedAura.softGlow}, inset 0 1px 0 rgba(255,255,255,0.95)`,
            }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-[8px] rounded-[17px]" style={{ border: `1px solid ${renderedAura.frameInner}` }} />

            <div aria-hidden="true" className="pointer-events-none absolute top-[3px] left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3 bg-[#FCFBF9] rounded-full">
              <span className="w-6 h-[1.5px] rounded-full opacity-55" style={{ background: renderedAura.primary }} />
              <Star4Svg size={11} color="#FFD426" className="drop-shadow-[0_0_4px_rgba(217,119,6,0.55)]" />
              <span className="w-6 h-[1.5px] rounded-full opacity-55" style={{ background: renderedAura.primary }} />
            </div>

            <ArcaneCornerBracket position="tl" stroke={renderedAura.cornerStroke} />
            <ArcaneCornerBracket position="tr" stroke={renderedAura.cornerStroke} />
            <ArcaneCornerBracket position="bl" stroke={renderedAura.cornerStroke} />
            <ArcaneCornerBracket position="br" stroke={renderedAura.cornerStroke} />

            <svg aria-hidden="true" viewBox="0 0 220 140" fill="none" className="pointer-events-none absolute -top-2 right-4 w-52 h-32 opacity-[0.11]">
              <circle cx="156" cy="52" r="46" stroke={renderedAura.primary} strokeWidth="1" strokeDasharray="3 4" />
              <circle cx="156" cy="52" r="28" stroke={renderedAura.primary} strokeWidth="0.9" />
              <path d="M98 22L156 52L196 28M156 52L130 104" stroke={renderedAura.primary} strokeWidth="0.9" />
              <circle cx="98" cy="22" r="2.2" fill={renderedAura.primary} />
              <circle cx="156" cy="52" r="3" fill="#FFD426" />
              <circle cx="196" cy="28" r="2.2" fill={renderedAura.primary} />
              <circle cx="130" cy="104" r="2.2" fill={renderedAura.primary} />
            </svg>

            <div className="relative z-10 space-y-5 px-1 sm:px-2 py-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 bg-white"
                    style={{
                      border: `1.5px solid ${renderedAura.frameOuter}`,
                      boxShadow: `0 8px 20px -10px ${renderedAura.softGlow}`,
                    }}
                  >
                    {renderBorderlessAppLogo(renderedApp, renderedAura, 'header')}
                  </span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg font-extrabold text-[#1A1429] tracking-tight">
                      {renderedApp.name}
                    </h3>
                    {typeof renderedApp.exp === 'number' && renderedApp.exp > 0 && (
                      <OriasBadge shape="cloud" tone={renderedAura.badgeTone} size="sm">
                        +{renderedApp.exp.toLocaleString('id-ID')} EXP
                      </OriasBadge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {renderedApp.badge && (
                    <OriasBadge shape="crystal" tone="prism" size="sm" sparkle>
                      {renderedApp.badge}
                    </OriasBadge>
                  )}
                  {renderedApp.href && (
                    <a
                      href={renderedApp.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center h-7 px-3 rounded-full bg-white/90 border border-[#DCE5F5] hover:border-[#5227CC] font-mono text-[11px] font-bold text-[#5227CC] transition-colors"
                    >
                      Buka ↗
                    </a>
                  )}
                </div>
              </div>

              {renderedApp.cadenceStats && renderedApp.cadenceStats.length > 0 && (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {renderedApp.cadenceStats.map((cadence, idx) => {
                      const ca = CADENCE_ACCENTS[idx % CADENCE_ACCENTS.length];
                      return (
                        <div
                          key={cadence.period}
                          className="relative rounded-[18px] bg-white/90 border border-[#E4ECF8] overflow-hidden p-4 space-y-3 shadow-[0_12px_28px_-22px_rgba(26,20,41,0.35)]"
                        >
                          <span aria-hidden="true" className="block absolute top-0 left-0 right-0 h-[3px]" style={{ background: ca.beam }} />
                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider" style={{ color: ca.label }}>
                              {cadence.period}
                            </span>
                            <span
                              className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border"
                              style={{ backgroundColor: ca.chipBg, borderColor: ca.chipBorder, color: ca.chipText }}
                            >
                              {cadence.totalList} Habit
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#EFF3FA]">
                            <div>
                              <p className="font-display text-xl font-extrabold text-[#1A1429] tabular-nums leading-none">
                                {cadence.currentStreak}
                              </p>
                              <p className="font-mono text-[9.5px] font-bold uppercase text-[#64748B] mt-1.5">
                                Streak Kini
                              </p>
                            </div>
                            <div className="pl-2 border-l border-[#EFF3FA]">
                              <div className="inline-flex items-center gap-1">
                                <p className="font-display text-xl font-extrabold text-[#D97706] tabular-nums leading-none">
                                  {cadence.bestStreak}
                                </p>
                                <Star4Svg size={10} color="#FFD426" />
                              </div>
                              <p className="font-mono text-[9.5px] font-bold uppercase text-[#64748B] mt-1.5">
                                Rekor Tertinggi
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {renderedApp.metrics && renderedApp.metrics.length > 0 && (
                    <div
                      className="relative rounded-[18px] px-5 py-3.5 overflow-hidden text-white flex flex-wrap items-center justify-between gap-4"
                      style={{
                        background: 'linear-gradient(125deg, #16102E 0%, #241852 60%, #17274D 100%)',
                        boxShadow: '0 14px 30px -20px rgba(22,16,46,0.75)',
                      }}
                    >
                      <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                        {renderedApp.metrics.map((metric, idx) => (
                          <div key={metric.label} className={idx > 0 ? 'sm:pl-8 sm:border-l sm:border-white/15' : ''}>
                            <p className="font-display text-xl font-extrabold tabular-nums leading-tight text-white">
                              {metric.value}
                            </p>
                            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/65 mt-0.5">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                      <Star4Svg size={14} color="#FFD426" className="opacity-85 shrink-0" />
                    </div>
                  )}
                </div>
              )}

              {(!renderedApp.cadenceStats || renderedApp.cadenceStats.length === 0) &&
                renderedApp.metrics &&
                renderedApp.metrics.length > 0 && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
                    {coreMetrics.length > 0 && (
                      <div
                        className={`${
                          streakMetrics.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
                        } relative rounded-[18px] bg-white/95 border border-[#E2EAF7] overflow-hidden flex flex-col justify-center`}
                      >
                        <span aria-hidden="true" className="block absolute top-0 left-0 right-0 h-[3px]" style={{ background: renderedAura.barGradient }} />
                        <div
                          className={`grid divide-y sm:divide-y-0 sm:divide-x divide-[#EBF0FA] ${
                            coreMetrics.length === 1
                              ? 'grid-cols-1'
                              : coreMetrics.length === 2
                                ? 'grid-cols-1 sm:grid-cols-2'
                                : 'grid-cols-1 sm:grid-cols-3'
                          }`}
                        >
                          {coreMetrics.map((metric, idx) => (
                            <div key={metric.label} className="px-4 py-4 flex flex-col justify-center">
                              <div className="flex items-center gap-1.5">
                                <p className="font-display text-2xl font-extrabold tabular-nums leading-tight" style={{ color: idx === 0 ? renderedAura.leadText : '#1A1429' }}>
                                  {metric.value}
                                </p>
                                {idx === 0 && <Star4Svg size={10} color="#FFD426" />}
                              </div>
                              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B] mt-1">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {streakMetrics.length > 0 && (
                      <div
                        className={`${
                          coreMetrics.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'
                        } relative rounded-[18px] px-5 py-4 overflow-hidden text-white flex items-center`}
                        style={{
                          background: 'linear-gradient(135deg, #16102E 0%, #261856 58%, #14284B 100%)',
                          boxShadow: '0 16px 32px -22px rgba(22,16,46,0.85)',
                        }}
                      >
                        <span aria-hidden="true" className="pointer-events-none absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl opacity-35" style={{ background: renderedAura.primary }} />
                        <div className="relative z-10 w-full grid grid-cols-2 gap-4 divide-x divide-white/15">
                          {streakMetrics.map((metric, idx) => {
                            const isBest = /terpanjang|rekor|best|maks/i.test(metric.label) || idx === 1;
                            return (
                              <div key={metric.label} className={idx > 0 ? 'pl-4' : ''}>
                                <div className="inline-flex items-center gap-1.5">
                                  {!isBest && (
                                    <span className="relative inline-flex w-2 h-2">
                                      <span className="orias-badge-sonar absolute inset-0 rounded-full bg-[#34D399]" />
                                      <span className="relative w-2 h-2 rounded-full bg-[#34D399]" />
                                    </span>
                                  )}
                                  <p className="font-display text-2xl font-extrabold tabular-nums leading-tight" style={{ color: isBest ? '#FFD426' : '#FFFFFF' }}>
                                    {metric.value}
                                  </p>
                                  {isBest && <Star4Svg size={11} color="#FFD426" />}
                                </div>
                                <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-white/65 mt-1">
                                  {metric.label}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

              {activeQuests.length > 0 && (
                <div className="space-y-2.5" data-testid={`${testId}-active-quests`}>
                  <div className="flex items-center gap-2">
                    <Star4Svg size={10} color={renderedAura.primary} />
                    <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#545A6E]">
                      {renderedApp.questsHeading ?? 'Quest Aktif'}
                    </p>
                  </div>

                  <div className={`grid gap-3 ${activeQuests.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
                    {activeQuests.map((quest) => {
                      const countdown = formatQuestCountdown(quest.expiresAt, nowMs);
                      return (
                        <div
                          key={quest.id}
                          className="relative rounded-[16px] bg-white/95 border border-[#E2EAF7] pl-5 pr-4 py-3.5 space-y-2.5 overflow-hidden shadow-[0_10px_24px_-22px_rgba(26,20,41,0.4)]"
                        >
                          <span aria-hidden="true" className="absolute left-0 top-2.5 bottom-2.5 w-[3.5px] rounded-r-full" style={{ background: renderedAura.barGradient }} />
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-display text-xs font-extrabold text-[#1A1429] leading-snug">
                              {quest.title}
                            </p>
                            {quest.meta && (
                              <span className="font-mono text-[10.5px] font-extrabold shrink-0" style={{ color: renderedAura.leadText }}>
                                {quest.meta}
                              </span>
                            )}
                          </div>
                          <OriasTooltip placement="top" fullWidth content={`${quest.progress}%`}>
                            <OriasProgress value={quest.progress} size="sm" tone="prism" showValue={false} />
                          </OriasTooltip>
                          {(countdown || quest.rewardExp) && (
                            <div className="flex items-center justify-between gap-2 pt-0.5 font-mono text-[10px] font-bold">
                              {countdown ? <span className="text-[#64748B]">{countdown}</span> : <span />}
                              {quest.rewardExp ? (
                                <span className="px-2 py-0.5 rounded-full bg-[#F5F2FF] border border-[#E3DCFA]" style={{ color: renderedAura.leadText }}>
                                  +{quest.rewardExp} EXP
                                </span>
                              ) : null}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {renderedApp.tags && renderedApp.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {renderedApp.tags.map((tag) => (
                    <OriasTag key={tag} size="sm" variant="soft">
                      {tag}
                    </OriasTag>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
