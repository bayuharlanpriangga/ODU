import { useEffect, useMemo, useState } from 'react';
import { OriasAvatar } from '../AvatarTag/OriasAvatar';
import { OriasBadge, type OriasBadgeTone } from '../AvatarTag/OriasBadge';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasBloopIcon } from '../Icons/UIIcons/OriasBloopIcon';
import { OriasChatBubbleSkin } from '../Skins/ChatBubble/OriasChatBubbleSkin';
import { OriasEmptyState } from '../Notifications/OriasEmptyState';
import { OriasModal } from '../Modals/OriasModal';
import { OriasNameSkin } from '../Skins/NameSkin/OriasNameSkin';
import { OriasProfileBanner } from '../Skins/ProfileBanner/OriasProfileBanner';
import { OriasProfileEffect } from '../Skins/ProfileTransition/OriasProfileEffect';
import { OriasSearchBar } from '../Navigations/OriasSearchBar';
import { OriasTabs } from '../Tabs/OriasTabs';
import {
  ORIAS_AVATAR_FRAMES,
  ORIAS_AVATAR_FRAME_CATEGORIES,
  filterOriasAvatarFrames,
  type OriasAvatarFrameCategory,
  type OriasAvatarFrameId,
} from '../../lib/catalogs/Skins/avatarFrames';
import {
  getSkinSlotPrice,
  type OriasSkinRarity,
  type OriasSkinShopSlot,
} from '../../lib/utils/TemplatePages/skinShop';
import { ArcaneCornerBracket, Star4Svg } from './Profile/ecosystemShared';

export interface OriasSkinPurchasePayload {
  skinId: OriasAvatarFrameId;
  slot: OriasSkinShopSlot;
  price: number;
}

export interface OriasSkinShopLayoutProps {
  /** User's unified Bloop balance (`user_profiles.bloop_balance`) */
  balance?: number;
  /** Display name of the Orias virtual currency (default `'Bloop'`) */
  currencyName?: string;
  /** User profile name shown inside live preview stage */
  previewName?: string;
  /** Optional user avatar image URL for live Border preview */
  previewAvatarSrc?: string;
  /** Initial active shop slot tab (default `'bundle'`) */
  initialSlot?: OriasSkinShopSlot;
  /** Owned skin IDs per slot */
  ownedBanners?: readonly OriasAvatarFrameId[];
  ownedFrames?: readonly OriasAvatarFrameId[];
  ownedNameSkins?: readonly OriasAvatarFrameId[];
  ownedChatBubbles?: readonly OriasAvatarFrameId[];
  ownedEffects?: readonly OriasAvatarFrameId[];
  /** Triggered when a user confirms purchasing a skin or bundle */
  onPurchase?: (payload: OriasSkinPurchasePayload) => void;
  /** Triggered when a user clicks "Pakai" on an already owned skin */
  onEquipSkin?: (slot: OriasSkinShopSlot, skinId: OriasAvatarFrameId) => void;
  /** Triggered when a user clicks "Top Up" */
  onOpenTopUp?: () => void;
  /** Triggered when a user clicks "Profil" */
  onOpenProfile?: () => void;
  className?: string;
  testId?: string;
}

type ShopCategoryFilter = 'Semua' | OriasAvatarFrameCategory;

const RARITY_TONE: Record<OriasSkinRarity, OriasBadgeTone> = {
  Standard: 'emerald',
  Rare: 'ice',
  Epic: 'amethyst',
  Mythic: 'citrine',
};

const SLOT_LABELS: Record<OriasSkinShopSlot, string> = {
  bundle: 'Bundle',
  border: 'Border',
  bubble: 'Bubble',
  banner: 'Banner',
  nama: 'Nama',
  transisi: 'Transisi',
};

/**
 * OriasSkinShopLayout — Magical Playful Orias Skin Boutique
 * Uses Orias sculpted badges (cloud, crystal, ticket, ribbon), OriasSearchBar,
 * Arcane corner ornaments, and tactile prism cards.
 */
export function OriasSkinShopLayout({
  balance = 1250,
  currencyName = 'Bloop',
  previewName = 'Bayu Harlan',
  previewAvatarSrc,
  initialSlot = 'bundle',
  ownedBanners = ['prism-orbit'],
  ownedFrames = ['prism-orbit'],
  ownedNameSkins = ['prism-orbit'],
  ownedChatBubbles = ['prism-orbit'],
  ownedEffects = ['prism-orbit'],
  onPurchase,
  onEquipSkin,
  onOpenTopUp,
  onOpenProfile,
  className = '',
  testId = 'orias-skin-shop-layout',
}: OriasSkinShopLayoutProps) {
  const [slot, setSlot] = useState<OriasSkinShopSlot>(initialSlot);
  const [category, setCategory] = useState<ShopCategoryFilter>('Semua');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<OriasAvatarFrameId>('cosmic-nebula');
  const [effectPlayKey, setEffectPlayKey] = useState(1);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [purchaseToast, setPurchaseToast] = useState<string | null>(null);

  useEffect(() => {
    setSlot(initialSlot);
  }, [initialSlot]);

  const isSlotItemOwned = (targetSlot: OriasSkinShopSlot, id: OriasAvatarFrameId): boolean => {
    if (targetSlot === 'border') return ownedFrames.includes(id);
    if (targetSlot === 'bubble') return ownedChatBubbles.includes(id);
    if (targetSlot === 'banner') return ownedBanners.includes(id);
    if (targetSlot === 'nama') return ownedNameSkins.includes(id);
    if (targetSlot === 'transisi') return ownedEffects.includes(id);
    return (
      ownedFrames.includes(id) &&
      ownedChatBubbles.includes(id) &&
      ownedBanners.includes(id) &&
      ownedNameSkins.includes(id) &&
      ownedEffects.includes(id)
    );
  };

  const items = useMemo(
    () => filterOriasAvatarFrames(category, query),
    [category, query]
  );

  const selectedMeta = useMemo(
    () =>
      items.find((item) => item.id === selectedId) ??
      ORIAS_AVATAR_FRAMES.find((item) => item.id === selectedId) ??
      ORIAS_AVATAR_FRAMES[0],
    [items, selectedId]
  );

  const selectedPricing = useMemo(
    () => getSkinSlotPrice(selectedMeta.id, slot),
    [selectedMeta.id, slot]
  );

  const selectedOwned = isSlotItemOwned(slot, selectedMeta.id);
  const canAfford = balance >= selectedPricing.price;

  const handleConfirmPurchase = () => {
    if (selectedOwned || !canAfford) return;
    onPurchase?.({
      skinId: selectedMeta.id,
      slot,
      price: selectedPricing.price,
    });
    setConfirmOpen(false);
    setPurchaseToast(`${selectedMeta.name} (${SLOT_LABELS[slot]}) masuk ke Style Profil!`);
    window.setTimeout(() => setPurchaseToast(null), 3200);
  };

  return (
    <div
      data-testid={testId}
      className={`relative w-full rounded-[28px] bg-white border border-[#DCE5F5] shadow-[0_24px_60px_-34px_rgba(82,39,204,0.24)] overflow-hidden ${className}`}
    >
      {/* 1. Light Pearlescent Orias Atelier Header */}
      <div
        className="relative px-5 sm:px-8 py-5 border-b border-[#E6EEF9] overflow-hidden"
        style={{
          background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF7FF 52%, #F1F8FF 100%)',
        }}
      >
        <ArcaneCornerBracket position="tl" stroke="#6F44EB" />
        <ArcaneCornerBracket position="tr" stroke="#49A6F2" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-3.5">
            <OriasBloopIcon size={44} medallion />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-extrabold text-[#1A1429] tracking-tight">
                  Toko Skin
                </h2>
                <OriasBadge shape="cloud" tone="prism" size="sm" sparkle>
                  {ORIAS_AVATAR_FRAMES.length} Tema
                </OriasBadge>
              </div>
              <p className="font-mono text-[11px] font-semibold text-[#64748B] mt-0.5">
                Satuan atau Bundle 5 slot hemat 25%
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div data-testid={`${testId}-balance`}>
              <OriasBadge shape="crystal" tone="citrine" size="md">
                <span className="inline-flex items-center gap-1.5">
                  <OriasBloopIcon size={16} />
                  <span>
                    {balance.toLocaleString('id-ID')} {currencyName}
                  </span>
                </span>
              </OriasBadge>
            </div>

            {onOpenTopUp && (
              <OriasButton
                variant="citrine"
                size="sm"
                onClick={onOpenTopUp}
                data-testid={`${testId}-topup-btn`}
              >
                <span>+ Top Up</span>
              </OriasButton>
            )}

            {onOpenProfile && (
              <OriasButton
                variant="outline"
                size="sm"
                onClick={onOpenProfile}
                data-testid={`${testId}-profile-btn`}
              >
                <span>← Profil</span>
              </OriasButton>
            )}
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        {purchaseToast && (
          <div
            role="status"
            data-testid={`${testId}-toast`}
            className="rounded-[16px] bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-3 flex items-center justify-between gap-3 text-xs font-bold text-[#065F46] shadow-[0_3px_0_rgba(167,243,208,0.6)]"
          >
            <span className="inline-flex items-center gap-2">
              <Star4Svg size={12} color="#10B981" />
              <span>{purchaseToast}</span>
            </span>
            {onOpenProfile && (
              <button
                type="button"
                onClick={onOpenProfile}
                className="font-mono text-[11px] font-extrabold underline cursor-pointer shrink-0"
              >
                Buka Profil →
              </button>
            )}
          </div>
        )}

        {/* 2. Sculpted Arcane Live Preview Stage */}
        <section
          aria-label="Pratinjau langsung skin terpilih"
          data-testid={`${testId}-preview-stage`}
          className="relative rounded-[24px] p-4 sm:p-5 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
          style={{
            background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 55%, #F2F9FF 100%)',
            border: '1.5px solid rgba(111, 68, 235, 0.24)',
            boxShadow: '0 18px 40px -28px rgba(82, 39, 204, 0.28)',
          }}
        >
          <ArcaneCornerBracket position="bl" stroke="#6F44EB" />
          <ArcaneCornerBracket position="br" stroke="#D97706" />

          {/* Visual Showcase Canvas */}
          <div className="relative z-10 lg:col-span-7 rounded-[18px] bg-white border border-[#DCE5F5] overflow-hidden shadow-[0_3px_0_rgba(212,219,230,0.65)]">
            {slot === 'bundle' ? (
              <div className="relative">
                <div className="relative overflow-hidden">
                  <OriasProfileBanner
                    skin={selectedMeta.id}
                    animated
                    heightClassName="h-28"
                  />
                  <OriasProfileEffect
                    effect={selectedMeta.id}
                    playKey={effectPlayKey}
                  />
                </div>
                <div className="px-4 pb-4 -mt-8 relative z-10 flex flex-wrap items-end justify-between gap-3">
                  <div className="flex items-end gap-3">
                    <OriasAvatar
                      name={previewName}
                      src={previewAvatarSrc}
                      size="xl"
                      frame={selectedMeta.id}
                      frameAnimated
                    />
                    <div className="pb-1">
                      <OriasNameSkin skin={selectedMeta.id} size="md" animated>
                        {previewName}
                      </OriasNameSkin>
                    </div>
                  </div>
                  <div className="max-w-[250px]">
                    <OriasChatBubbleSkin skin={selectedMeta.id} align="left" animated>
                      Set {selectedMeta.name} aktif!
                    </OriasChatBubbleSkin>
                  </div>
                </div>
              </div>
            ) : slot === 'banner' ? (
              <OriasProfileBanner
                skin={selectedMeta.id}
                animated
                heightClassName="h-44"
              />
            ) : slot === 'border' ? (
              <div className="h-44 flex items-center justify-center bg-[#FAFBFD] orias-draft-grid">
                <OriasAvatar
                  name={previewName}
                  src={previewAvatarSrc}
                  size="2xl"
                  frame={selectedMeta.id}
                  frameAnimated
                />
              </div>
            ) : slot === 'bubble' ? (
              <div className="h-44 px-6 flex items-center justify-center bg-[#FAFBFD] orias-draft-grid">
                <OriasChatBubbleSkin skin={selectedMeta.id} align="left" animated>
                  Tampilan chat tema {selectedMeta.name}.
                </OriasChatBubbleSkin>
              </div>
            ) : slot === 'nama' ? (
              <div className="h-44 px-6 flex items-center justify-center bg-[#FAFBFD] orias-draft-grid">
                <OriasNameSkin skin={selectedMeta.id} size="lg" animated>
                  {previewName}
                </OriasNameSkin>
              </div>
            ) : (
              <div className="relative h-44 overflow-hidden">
                <OriasProfileBanner
                  skin={selectedMeta.id}
                  animated={false}
                  heightClassName="h-44"
                />
                <OriasProfileEffect
                  effect={selectedMeta.id}
                  playKey={effectPlayKey}
                />
                <button
                  type="button"
                  onClick={() => setEffectPlayKey((k) => k + 1)}
                  className="absolute bottom-3 right-3 z-20 h-7 px-3 rounded-full bg-[#1A1429]/75 hover:bg-[#1A1429] text-[#FFD426] font-mono text-[10.5px] font-bold cursor-pointer"
                >
                  ✦ Putar Ulang
                </button>
              </div>
            )}
          </div>

          {/* Right Action Panel — Clean, Crisp, Zero Slop */}
          <div className="relative z-10 lg:col-span-5 space-y-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <OriasBadge shape="crystal" tone={RARITY_TONE[selectedPricing.rarity]} size="sm" sparkle>
                  {selectedPricing.rarity}
                </OriasBadge>
                <OriasBadge shape="cloud" tone="prism" size="sm">
                  {selectedMeta.category}
                </OriasBadge>
                {slot === 'bundle' && (
                  <OriasBadge shape="ticket" tone="citrine" size="sm">
                    5 Slot · -25%
                  </OriasBadge>
                )}
              </div>

              <h3 className="font-display text-2xl font-extrabold text-[#1A1429] tracking-tight">
                {selectedMeta.name}
              </h3>
            </div>

            {/* Tactile Price Strip */}
            <div className="rounded-[16px] bg-white border border-[#DCE5F5] px-4 py-3 flex items-center justify-between gap-2 shadow-[0_2.5px_0_rgba(212,219,230,0.65)]">
              <div className="flex items-center gap-2">
                <OriasBloopIcon size={22} />
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-xl font-extrabold text-[#5227CC] tabular-nums">
                    {selectedPricing.price.toLocaleString('id-ID')} {currencyName}
                  </span>
                  {selectedPricing.originalPrice && (
                    <span className="font-mono text-xs font-bold text-[#94A3B8] line-through tabular-nums">
                      {selectedPricing.originalPrice.toLocaleString('id-ID')}
                    </span>
                  )}
                </div>
              </div>

              <span className="font-mono text-[10px] font-extrabold uppercase text-[#64748B]">
                {SLOT_LABELS[slot]}
              </span>
            </div>

            {/* Action CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              {selectedOwned ? (
                <>
                  <OriasBadge shape="ribbon" tone="emerald" size="md">
                    Dimiliki ✓
                  </OriasBadge>
                  {onEquipSkin && (
                    <OriasButton
                      variant="primary"
                      size="sm"
                      onClick={() => onEquipSkin(slot, selectedMeta.id)}
                      data-testid={`${testId}-equip-btn`}
                    >
                      <span>Pakai</span>
                    </OriasButton>
                  )}
                </>
              ) : canAfford ? (
                <OriasButton
                  variant="primary"
                  size="md"
                  onClick={() => setConfirmOpen(true)}
                  data-testid={`${testId}-buy-btn`}
                  className="w-full sm:w-auto"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span>Tukar ·</span>
                    <OriasBloopIcon size={16} />
                    <span>
                      {selectedPricing.price.toLocaleString('id-ID')} {currencyName}
                    </span>
                  </span>
                </OriasButton>
              ) : (
                <div className="w-full space-y-2">
                  <p className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#E11D48]">
                    <span>Kurang</span>
                    <OriasBloopIcon size={14} />
                    <span>
                      {(selectedPricing.price - balance).toLocaleString('id-ID')} {currencyName}
                    </span>
                  </p>
                  {onOpenTopUp && (
                    <OriasButton
                      variant="citrine"
                      size="sm"
                      onClick={onOpenTopUp}
                      data-testid={`${testId}-insufficient-topup-btn`}
                    >
                      <span>+ Top Up {currencyName}</span>
                    </OriasButton>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 3. Slot Tabs + Signature Expanding OriasSearchBar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 min-h-[42px]">
            <div className="overflow-x-auto orias-scroll-hidden pb-1 flex-1 min-w-0">
              <OriasTabs<OriasSkinShopSlot>
                ariaLabel="Pilih jenis slot di Toko Skin"
                value={slot}
                onChange={(next) => {
                  setSlot(next);
                  setEffectPlayKey((k) => k + 1);
                }}
                size="sm"
                tabs={[
                  { id: 'bundle', label: 'Bundle (-25%)' },
                  { id: 'border', label: 'Border' },
                  { id: 'bubble', label: 'Bubble' },
                  { id: 'banner', label: 'Banner' },
                  { id: 'nama', label: 'Nama' },
                  { id: 'transisi', label: 'Transisi' },
                ]}
              />
            </div>

            <OriasSearchBar
              value={query}
              onChange={setQuery}
              expanded={searchOpen}
              onExpandedChange={setSearchOpen}
              expandDirection="left"
              size="sm"
              placeholder="Cari skin..."
              ariaLabel="Cari tema skin"
              testId={`${testId}-search`}
              className="shrink-0"
            />
          </div>

          <div className="overflow-x-auto orias-scroll-hidden pb-1">
            <OriasTabs<ShopCategoryFilter>
              ariaLabel="Filter kategori tema skin"
              value={category}
              onChange={setCategory}
              size="xs"
              tabs={[
                { id: 'Semua', label: `Semua (${ORIAS_AVATAR_FRAMES.length})` },
                ...ORIAS_AVATAR_FRAME_CATEGORIES.map((cat) => ({ id: cat, label: cat })),
              ]}
            />
          </div>
        </div>

        {/* 4. Tactile Orias Skin Catalog Grid */}
        {items.length === 0 ? (
          <OriasEmptyState
            title="Skin tidak ditemukan"
            description={`Tidak ada tema untuk "${query}".`}
            actions={
              <OriasButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery('');
                  setSearchOpen(false);
                }}
              >
                <span>Reset</span>
              </OriasButton>
            }
          />
        ) : (
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5"
            data-testid={`${testId}-grid`}
          >
            {items.map((item) => {
              const pricing = getSkinSlotPrice(item.id, slot);
              const owned = isSlotItemOwned(slot, item.id);
              const isSelected = item.id === selectedMeta.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setEffectPlayKey((k) => k + 1);
                  }}
                  data-testid={`${testId}-card-${item.id}`}
                  className={`group relative text-left flex flex-col justify-between rounded-[18px] overflow-hidden transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'orias-card-prism orias-card-prism-active -translate-y-0.5'
                      : 'bg-white border border-[#DCE5F5] shadow-[0_3px_0_rgba(212,219,230,0.7)] hover:-translate-y-0.5 hover:border-[#93D2FF] hover:shadow-[0_4px_0_rgba(147,210,255,0.6),0_12px_20px_-14px_rgba(82,39,204,0.25)] active:translate-y-0'
                  }`}
                >
                  {isSelected && (
                    <span className="pointer-events-none absolute top-2 right-2 z-20">
                      <Star4Svg size={12} color="#FFD426" className="drop-shadow-[0_0_4px_rgba(217,119,6,0.7)]" />
                    </span>
                  )}

                  {slot === 'banner' || slot === 'bundle' ? (
                    <div className="relative">
                      <OriasProfileBanner
                        skin={item.id}
                        animated={false}
                        heightClassName="h-20"
                      />
                      {slot === 'bundle' && (
                        <div className="absolute -bottom-5 left-3 z-10">
                          <OriasAvatar
                            name={item.name}
                            src={previewAvatarSrc}
                            size="sm"
                            frame={item.id}
                            frameAnimated={false}
                          />
                        </div>
                      )}
                    </div>
                  ) : slot === 'border' ? (
                    <div className="h-24 flex items-center justify-center bg-[#FAFBFD] orias-draft-grid pt-2">
                      <OriasAvatar
                        name={item.name}
                        src={previewAvatarSrc}
                        size="md"
                        frame={item.id}
                        frameAnimated={false}
                      />
                    </div>
                  ) : slot === 'bubble' ? (
                    <div className="h-24 px-3 flex items-center justify-center bg-[#FAFBFD] orias-draft-grid">
                      <OriasChatBubbleSkin skin={item.id} align="left" animated={false}>
                        {item.name}
                      </OriasChatBubbleSkin>
                    </div>
                  ) : slot === 'nama' ? (
                    <div className="h-24 px-3 flex items-center justify-center bg-[#FAFBFD] orias-draft-grid">
                      <OriasNameSkin skin={item.id} size="sm" animated={false}>
                        {item.name}
                      </OriasNameSkin>
                    </div>
                  ) : (
                    <div className="relative h-20 overflow-hidden">
                      <OriasProfileBanner
                        skin={item.id}
                        animated={false}
                        heightClassName="h-20"
                      />
                      <OriasProfileEffect effect={item.id} loop />
                    </div>
                  )}

                  <div
                    className={`px-3 py-2.5 flex items-center justify-between gap-2 bg-white border-t border-[#EFF4FC] ${
                      slot === 'bundle' ? 'pt-6' : ''
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xs font-extrabold text-[#1A1429] truncate">
                        {item.name}
                      </p>
                      <p className="font-mono text-[9px] font-bold text-[#64748B]">
                        {pricing.rarity}
                      </p>
                    </div>

                    {owned ? (
                      <OriasBadge shape="crystal" tone="emerald" size="sm">
                        Dimiliki
                      </OriasBadge>
                    ) : (
                      <OriasBadge shape="cloud" tone="amethyst" size="sm">
                        <span className="inline-flex items-center gap-1">
                          <OriasBloopIcon size={13} />
                          <span>{pricing.price.toLocaleString('id-ID')}</span>
                        </span>
                      </OriasBadge>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Purchase Confirmation Modal */}
      <OriasModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={`Tukar ${selectedMeta.name}`}
        subtitle={`${SLOT_LABELS[slot]} · ${selectedPricing.rarity}`}
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-2">
            <OriasButton variant="outline" size="sm" onClick={() => setConfirmOpen(false)}>
              <span>Batal</span>
            </OriasButton>
            <OriasButton
              variant="primary"
              size="sm"
              onClick={handleConfirmPurchase}
              data-testid={`${testId}-confirm-buy-btn`}
            >
              <span className="inline-flex items-center gap-1.5">
                <span>Tukar</span>
                <OriasBloopIcon size={15} />
                <span>{selectedPricing.price.toLocaleString('id-ID')}</span>
              </span>
            </OriasButton>
          </div>
        }
      >
        <div className="rounded-[14px] bg-[#FAFBFD] border border-[#E4ECF8] p-3.5 space-y-2 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[#64748B]">Saldo</span>
            <span className="inline-flex items-center gap-1.5 font-bold text-[#1A1429]">
              <OriasBloopIcon size={15} />
              <span>
                {balance.toLocaleString('id-ID')} {currencyName}
              </span>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#64748B]">Harga</span>
            <span className="inline-flex items-center gap-1.5 font-bold text-[#E11D48]">
              <span>-</span>
              <OriasBloopIcon size={15} />
              <span>
                {selectedPricing.price.toLocaleString('id-ID')} {currencyName}
              </span>
            </span>
          </div>
          <div className="pt-2 border-t border-[#E4ECF8] flex items-center justify-between">
            <span className="font-bold text-[#1A1429]">Sisa</span>
            <span className="inline-flex items-center gap-1.5 font-extrabold text-[#5227CC]">
              <OriasBloopIcon size={15} />
              <span>
                {Math.max(0, balance - selectedPricing.price).toLocaleString('id-ID')} {currencyName}
              </span>
            </span>
          </div>
        </div>
      </OriasModal>
    </div>
  );
}
