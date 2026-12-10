import { useState } from 'react';
import {
  OriasMagicTabs,
  OriasTabPanel,
  type OriasAvatarFrameId,
  type OriasChatBubbleSkinId,
  type OriasLoginEnterPayload,
  type OriasNameSkinId,
  type OriasProfileSkinId,
  type OriasProfileSkinSelection,
  type OriasProfileSkinSlot,
  type OriasSkinPurchasePayload,
  type OriasSkinShopSlot,
  type OriasTopUpCompletePayload,
} from '@orias/ui';
import { Login } from './Login';
import { TesKepribadian } from './PersonalityTest';
import { Profil } from './Profile';
import { TokoSkin } from './SkinShop';
import { TopUp } from './TopUp';
import { Pembayaran } from './Payment';
import { Dashboard } from './Dashboard';

type TemplateSubPage =
  | 'login'
  | 'tes-kepribadian'
  | 'profil'
  | 'toko-skin'
  | 'top-up'
  | 'pembayaran'
  | 'dashboard';

const TEMPLATE_TABS: readonly { id: TemplateSubPage; label: string }[] = [
  { id: 'login', label: 'Login Portal' },
  { id: 'tes-kepribadian', label: 'Personality Test' },
  { id: 'profil', label: 'Profile' },
  { id: 'toko-skin', label: 'Skin Shop' },
  { id: 'top-up', label: 'Top Up' },
  { id: 'pembayaran', label: 'Payment' },
  { id: 'dashboard', label: 'Dashboard' },
];

function appendUnique<T>(list: readonly T[], item: T): T[] {
  return list.includes(item) ? [...list] : [...list, item];
}

interface TemplatePagesProps {
  onEnterApp?: (payload: OriasLoginEnterPayload) => void;
}

export function TemplatePages({ onEnterApp }: TemplatePagesProps) {
  const [activeSubPage, setActiveSubPage] = useState<TemplateSubPage>('login');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [shopInitialSlot, setShopInitialSlot] = useState<OriasSkinShopSlot>('bundle');
  const [activeOrder, setActiveOrder] = useState<OriasTopUpCompletePayload | null>(null);

  // Shared Live Cross-Ecosystem Economy State (Profil <-> Toko Skin <-> Top Up <-> Pembayaran)
  const [balance, setBalance] = useState<number>(1250);
  const [ownedBanners, setOwnedBanners] = useState<OriasProfileSkinId[]>([
    'prism-orbit',
    'celestial-astrolabe',
    'frost-aurora',
    'sakura-bloom',
    'eclipse-halo',
  ]);
  const [ownedFrames, setOwnedFrames] = useState<OriasAvatarFrameId[]>([
    'prism-orbit',
    'crystal-crown',
    'cyber-prism',
    'inferno-blaze',
    'neko-crystal',
    'angelic-wings',
  ]);
  const [ownedNameSkins, setOwnedNameSkins] = useState<OriasNameSkinId[]>([
    'prism-orbit',
    'crystal-crown',
    'thunder-volt',
    'angelic-wings',
  ]);
  const [ownedChatBubbles, setOwnedChatBubbles] = useState<OriasChatBubbleSkinId[]>([
    'prism-orbit',
    'neko-crystal',
    'inferno-blaze',
    'angelic-wings',
    'pixel-arcade',
  ]);
  const [ownedEffects, setOwnedEffects] = useState<OriasProfileSkinId[]>([
    'prism-orbit',
    'eclipse-halo',
    'inferno-blaze',
    'starlight-cloud',
  ]);

  const [equipped, setEquipped] = useState<OriasProfileSkinSelection>({
    bannerSkin: 'prism-orbit',
    avatarFrame: 'prism-orbit',
    nameSkin: 'prism-orbit',
    entranceEffect: 'prism-orbit',
  });
  const [equippedBubble, setEquippedBubble] = useState<OriasChatBubbleSkinId | 'none'>('prism-orbit');

  const navigateSubPage = (next: TemplateSubPage) => {
    const curIdx = TEMPLATE_TABS.findIndex((t) => t.id === activeSubPage);
    const nextIdx = TEMPLATE_TABS.findIndex((t) => t.id === next);
    setDirection(nextIdx >= curIdx ? 1 : -1);
    setActiveSubPage(next);
  };

  const handleOpenShopFromProfile = (slot?: OriasProfileSkinSlot) => {
    setShopInitialSlot(slot ?? 'bundle');
    navigateSubPage('toko-skin');
  };

  const handlePurchaseSkin = ({ skinId, slot, price }: OriasSkinPurchasePayload) => {
    setBalance((prev) => Math.max(0, prev - price));
    if (slot === 'bundle' || slot === 'banner') {
      setOwnedBanners((prev) => appendUnique(prev, skinId));
    }
    if (slot === 'bundle' || slot === 'border') {
      setOwnedFrames((prev) => appendUnique(prev, skinId));
    }
    if (slot === 'bundle' || slot === 'nama') {
      setOwnedNameSkins((prev) => appendUnique(prev, skinId));
    }
    if (slot === 'bundle' || slot === 'bubble') {
      setOwnedChatBubbles((prev) => appendUnique(prev, skinId));
    }
    if (slot === 'bundle' || slot === 'transisi') {
      setOwnedEffects((prev) => appendUnique(prev, skinId));
    }
  };

  const handleEquipFromShop = (slot: OriasSkinShopSlot, skinId: OriasAvatarFrameId) => {
    setEquipped((prev) => ({
      bannerSkin: slot === 'bundle' || slot === 'banner' ? skinId : prev.bannerSkin,
      avatarFrame: slot === 'bundle' || slot === 'border' ? skinId : prev.avatarFrame,
      nameSkin: slot === 'bundle' || slot === 'nama' ? skinId : prev.nameSkin,
      entranceEffect: slot === 'bundle' || slot === 'transisi' ? skinId : prev.entranceEffect,
    }));
    if (slot === 'bundle' || slot === 'bubble') {
      setEquippedBubble(skinId);
    }
    navigateSubPage('profil');
  };

  const handleProceedToPayment = (payload: OriasTopUpCompletePayload) => {
    setActiveOrder(payload);
    navigateSubPage('pembayaran');
  };

  const handleCompleteTopUp = ({ summary }: OriasTopUpCompletePayload) => {
    setBalance((prev) => prev + summary.totalCurrency);
  };

  return (
    <div className="w-full" data-testid="template-pages-root">
      {/* Compact Magic Wand Sub-Page Switcher Bar */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-22 pb-2 flex flex-wrap items-center justify-between gap-3">
        <OriasMagicTabs
          tabs={TEMPLATE_TABS}
          value={activeSubPage}
          defaultTabId="login"
          ariaLabel="Sub-halaman kategori Halaman Template Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori halaman template"
          wandAriaLabelClosed="Tampilkan tab kategori halaman template dengan tongkat sihir"
          wandTestId="template-pages-magic-wand"
          tabsTestId="template-pages-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Active Template View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'login' ? (
          <Login onEnterApp={onEnterApp} />
        ) : activeSubPage === 'tes-kepribadian' ? (
          <TesKepribadian />
        ) : activeSubPage === 'profil' ? (
          <Profil
            bloopBalance={balance}
            bannerSkin={equipped.bannerSkin}
            avatarFrame={equipped.avatarFrame}
            nameSkin={equipped.nameSkin}
            chatBubbleSkin={equippedBubble}
            entranceEffect={equipped.entranceEffect}
            ownedBanners={ownedBanners}
            ownedFrames={ownedFrames}
            ownedNameSkins={ownedNameSkins}
            ownedChatBubbles={ownedChatBubbles}
            ownedEffects={ownedEffects}
            onSkinChange={setEquipped}
            onOpenShop={handleOpenShopFromProfile}
          />
        ) : activeSubPage === 'toko-skin' ? (
          <TokoSkin
            balance={balance}
            initialSlot={shopInitialSlot}
            ownedBanners={ownedBanners}
            ownedFrames={ownedFrames}
            ownedNameSkins={ownedNameSkins}
            ownedChatBubbles={ownedChatBubbles}
            ownedEffects={ownedEffects}
            onPurchase={handlePurchaseSkin}
            onEquipSkin={handleEquipFromShop}
            onOpenTopUp={() => navigateSubPage('top-up')}
            onOpenProfile={() => navigateSubPage('profil')}
          />
        ) : activeSubPage === 'top-up' ? (
          <TopUp
            balance={balance}
            onProceedToPayment={handleProceedToPayment}
            onCompleteTopUp={handleCompleteTopUp}
            onOpenShop={() => navigateSubPage('toko-skin')}
          />
        ) : activeSubPage === 'pembayaran' ? (
          <Pembayaran
            order={activeOrder}
            balance={balance}
            onPaymentSuccess={handleCompleteTopUp}
            onBackToTopUp={() => navigateSubPage('top-up')}
            onOpenShop={() => navigateSubPage('toko-skin')}
          />
        ) : (
          <Dashboard />
        )}
      </OriasTabPanel>
    </div>
  );
}
