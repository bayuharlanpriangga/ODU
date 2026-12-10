import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasSkinShopLayout,
  type OriasAvatarFrameId,
  type OriasSkinPurchasePayload,
  type OriasSkinShopSlot,
} from '@orias/ui';
import { ORIAS_SAMPLE_PORTRAIT } from '../Skins/samplePortrait';

const SHOP_CODE_TABS = [
  {
    id: 'skin-shop',
    label: 'OriasSkinShopLayout',
    title: 'OriasSkinShopLayout.tsx — Toko Skin Satuan & Bundle Set (-25%)',
    code: `import { OriasSkinShopLayout } from '@bayuharlanpriangga/orias-ui';

export function SkinShopPage({ user, onBuy, onEquip, goTopUp, goProfile }) {
  return (
    <OriasSkinShopLayout
      balance={user.bloop_balance}
      currencyName="Bloop"
      previewName={user.name}
      previewAvatarSrc={user.avatarUrl}
      ownedBanners={user.ownedBanners}
      ownedFrames={user.ownedFrames}
      ownedNameSkins={user.ownedNameSkins}
      ownedChatBubbles={user.ownedChatBubbles}
      ownedEffects={user.ownedEffects}
      onPurchase={({ skinId, slot, price }) => onBuy(skinId, slot, price)}
      onEquipSkin={(slot, skinId) => onEquip(slot, skinId)}
      onOpenTopUp={goTopUp}
      onOpenProfile={goProfile}
    />
  );
}`,
  },
] as const;

export interface TokoSkinPageProps {
  balance?: number;
  initialSlot?: OriasSkinShopSlot;
  ownedBanners?: readonly OriasAvatarFrameId[];
  ownedFrames?: readonly OriasAvatarFrameId[];
  ownedNameSkins?: readonly OriasAvatarFrameId[];
  ownedChatBubbles?: readonly OriasAvatarFrameId[];
  ownedEffects?: readonly OriasAvatarFrameId[];
  onPurchase?: (payload: OriasSkinPurchasePayload) => void;
  onEquipSkin?: (slot: OriasSkinShopSlot, skinId: OriasAvatarFrameId) => void;
  onOpenTopUp?: () => void;
  onOpenProfile?: () => void;
}

export function TokoSkin({
  balance = 1250,
  initialSlot = 'bundle',
  ownedBanners,
  ownedFrames,
  ownedNameSkins,
  ownedChatBubbles,
  ownedEffects,
  onPurchase,
  onEquipSkin,
  onOpenTopUp,
  onOpenProfile,
}: TokoSkinPageProps) {
  return (
    <div
      className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10"
      data-testid="template-subpage-toko-skin"
    >
      <OriasSkinShopLayout
        balance={balance}
        currencyName="Bloop"
        previewName="Bayu Harlan"
        previewAvatarSrc={ORIAS_SAMPLE_PORTRAIT}
        initialSlot={initialSlot}
        ownedBanners={ownedBanners}
        ownedFrames={ownedFrames}
        ownedNameSkins={ownedNameSkins}
        ownedChatBubbles={ownedChatBubbles}
        ownedEffects={ownedEffects}
        onPurchase={onPurchase}
        onEquipSkin={onEquipSkin}
        onOpenTopUp={onOpenTopUp}
        onOpenProfile={onOpenProfile}
      />

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Toko Skin
        </h2>
        <CodeBlock tabs={SHOP_CODE_TABS} />
      </section>
    </div>
  );
}
