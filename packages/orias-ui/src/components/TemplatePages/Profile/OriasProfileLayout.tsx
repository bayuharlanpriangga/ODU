import {
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  OriasAvatar,
  OriasAvatarGroup,
  type OriasAvatarGroupItem,
  type OriasAvatarStatus,
} from '../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../AvatarTag/Badge/OriasBadge';
import { OriasButton } from '../../Buttons/OriasButton';
import { OriasBloopIcon } from '../../Icons/UIIcons/OriasBloopIcon';
import {
  OriasChatBubbleSkin,
  type OriasChatBubbleSkinId,
} from '../../Skins/ChatBubble/OriasChatBubbleSkin';
import { OriasDrawer } from '../../Modals/OriasDrawer';
import { OriasEmptyState } from '../../Notifications/OriasEmptyState';
import { OriasInput, OriasTextarea } from '../../Forms/OriasInput';
import { OriasNameSkin, type OriasNameSkinId } from '../../Skins/NameSkin/OriasNameSkin';
import { OriasProfileBanner, type OriasProfileSkinId } from '../../Skins/ProfileBanner/OriasProfileBanner';
import { OriasProfileEffect } from '../../Skins/ProfileTransition/OriasProfileEffect';
import { OriasProgress } from '../../Loading/OriasProgress';
import { OriasTabs } from '../../Tabs/OriasTabs';
import { OriasTag } from '../../AvatarTag/Tag/OriasTag';
import { OriasTooltip } from '../../Modals/OriasTooltip';
import {
  ORIAS_AVATAR_FRAMES,
  ORIAS_AVATAR_FRAME_CATEGORIES,
  getOriasAvatarFrame,
  type OriasAvatarFrameCategory,
  type OriasAvatarFrameId,
  type OriasAvatarFrameMeta,
} from '../../../lib/catalogs/Skins/avatarFrames';
import { computeUnifiedProfileLevel } from '../../../lib/utils/TemplatePages/profileEcosystem';
import { buildDefaultEcosystems } from './defaultEcosystems';
import type {
  OriasProfileEcosystemAccent,
  OriasProfileEcosystemApp,
  OriasProfileEcosystemKind,
  OriasProfileEcosystemMetric,
} from './ecosystemShared';
import { OriasProfileEcosystemBoard } from './OriasProfileEcosystemBoard';

export type {
  OriasProfileEcosystemAccent,
  OriasProfileEcosystemApp,
  OriasProfileEcosystemKind,
  OriasProfileEcosystemMetric,
};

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
   * When provided, Style Profil, SKIN counter & Koleksi Skin drawer display only owned skins.
   */
  ownedBanners?: readonly OriasProfileSkinId[];
  ownedFrames?: readonly OriasAvatarFrameId[];
  ownedNameSkins?: readonly OriasNameSkinId[];
  ownedChatBubbles?: readonly OriasChatBubbleSkinId[];
  ownedEffects?: readonly OriasProfileSkinId[];
  /** Called when the user clicks "Toko Skin" inside Style Profil or Koleksi Skin */
  onOpenShop?: (slot?: OriasProfileSkinSlot) => void;
  /** @deprecated Kept for backwards compatibility when showing locked items externally */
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
  /** Optional unified Bloop currency balance (`user_profiles.bloop_balance`) */
  bloopBalance?: number;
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
 * Features unified Account Level from combined ecosystem EXP, modular Ecosystem Boards
 * (Habit Tracker, Belajar, Akuntansi, Metafisika), auto-expiring active quests with countdowns,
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
  onOpenShop,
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
  bloopBalance,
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

  const activeSlotOwnedItems =
    activeSlot === 'banner'
      ? ownedBannerItems
      : activeSlot === 'border'
        ? ownedBorderItems
        : activeSlot === 'nama'
          ? ownedNameItems
          : ownedEffectItems;

  const ownedCategoriesForActiveSlot = useMemo(() => {
    const present = new Set(activeSlotOwnedItems.map((item) => item.category));
    return ORIAS_AVATAR_FRAME_CATEGORIES.filter((cat) => present.has(cat));
  }, [activeSlotOwnedItems]);

  useEffect(() => {
    if (
      skinCategory !== 'Semua' &&
      !ownedCategoriesForActiveSlot.includes(skinCategory)
    ) {
      setSkinCategory('Semua');
    }
  }, [skinCategory, ownedCategoriesForActiveSlot]);

  const visibleSkins = useMemo(
    () =>
      skinCategory === 'Semua'
        ? activeSlotOwnedItems
        : activeSlotOwnedItems.filter((item) => item.category === skinCategory),
    [activeSlotOwnedItems, skinCategory]
  );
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

        {/* 3. Stats Strip (Pengikut · Mengikuti · Skin · Unified Cross-Ecosystem Level) */}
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

            {bloopBalance !== undefined && (
              <div data-testid={`${testId}-bloop-balance`}>
                <p className="inline-flex items-center gap-1.5 font-display text-lg font-extrabold text-[#5227CC] tabular-nums leading-tight">
                  <OriasBloopIcon size={19} />
                  <span>{bloopBalance.toLocaleString('id-ID')}</span>
                </p>
                <p className="font-mono text-[10px] font-bold uppercase text-[#64748B] mt-0.5">
                  Bloop
                </p>
              </div>
            )}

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

        {/* 4. Modular Ecosystem Web Logo Dock + Arcane Framed Magic Board */}
        <OriasProfileEcosystemBoard
          ecosystems={ecosystems}
          defaultExpandedEcosystemId={defaultExpandedEcosystemId}
          nowMs={nowMs}
          testId={testId}
        />
      </div>

      {/* Built-in Style Profil & Edit Profile Drawer */}
      {showStyleEditor && (
        <OriasDrawer
          open={styleOpen}
          onClose={() => setStyleOpen(false)}
          placement="right"
          size="md"
          title="Style Profil"
          testId={`${testId}-style-drawer`}
          footer={
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {onOpenShop && (
                  <OriasButton
                    variant="ice"
                    size="sm"
                    onClick={() => {
                      setStyleOpen(false);
                      onOpenShop(activeSlot);
                    }}
                    data-testid={`${testId}-open-shop-btn`}
                  >
                    <span>✦ Toko Skin</span>
                  </OriasButton>
                )}
                {localEffect !== 'none' && (
                  <OriasButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setStyleOpen(false);
                      replayEntrance();
                    }}
                  >
                    <span>Putar Transisi</span>
                  </OriasButton>
                )}
              </div>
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
                      { id: 'banner', label: `Banner (${ownedBannerItems.length})` },
                      { id: 'border', label: `Border (${ownedBorderItems.length})` },
                      { id: 'nama', label: `Nama (${ownedNameItems.length})` },
                      { id: 'transisi', label: `Transisi (${ownedEffectItems.length})` },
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

                {ownedCategoriesForActiveSlot.length > 1 && (
                  <OriasTabs<SkinCategoryFilter>
                    ariaLabel="Filter kategori skin dimiliki"
                    value={skinCategory}
                    onChange={setSkinCategory}
                    size="xs"
                    tabs={[
                      { id: 'Semua', label: `Semua (${activeSlotOwnedItems.length})` },
                      ...ownedCategoriesForActiveSlot.map((cat) => ({ id: cat, label: cat })),
                    ]}
                  />
                )}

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

                {visibleSkins.length === 0 ? (
                  <div className="rounded-[16px] border border-dashed border-[#DCE5F5] bg-[#FAFBFD] p-5 text-center space-y-3">
                    <OriasEmptyState
                      frameless
                      size="sm"
                      title="Belum ada skin dimiliki"
                      description="Jelajahi Toko Skin untuk membeli skin baru dan melengkapi koleksimu."
                    />
                    {onOpenShop && (
                      <OriasButton
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          setStyleOpen(false);
                          onOpenShop(activeSlot);
                        }}
                      >
                        <span>✦ Belanja di Toko Skin</span>
                      </OriasButton>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {visibleSkins.map((item) => {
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
                              : 'border border-[#E1E8F4] hover:border-[#93D2FF]'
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
                            {isActive && (
                              <OriasBadge size="sm" tone="amethyst" shape="cloud">
                                Dipakai
                              </OriasBadge>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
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
                        <OriasBadge size="sm" tone="amethyst" shape="cloud">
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
