// ============================================================================
// Orias Cross-Ecosystem Skin Shop & Top Up Economy Utilities
// Pricing tiers across 40 Orias skin themes, Bundle discounts, Top Up packages,
// Indonesian payment methods, and checkout math.
// ============================================================================

import {
  getOriasAvatarFrame,
  type OriasAvatarFrameCategory,
  type OriasAvatarFrameId,
} from '../../catalogs/Skins/avatarFrames';

export type OriasSkinShopSlot =
  | 'bundle'
  | 'border'
  | 'bubble'
  | 'banner'
  | 'nama'
  | 'transisi';

export type OriasSkinRarity = 'Standard' | 'Rare' | 'Epic' | 'Mythic';

export interface OriasSkinPriceInfo {
  rarity: OriasSkinRarity;
  /** Regular price in unified Orias currency (Bloop) */
  price: number;
  /** Original sum before discount (populated for 'bundle') */
  originalPrice?: number;
  /** Discount percentage (e.g. 25 for Bundle Set) */
  discountPercent?: number;
}

export interface OriasTopUpPackage {
  id: string;
  /** Base currency crystals granted */
  amount: number;
  /** Extra bonus crystals granted */
  bonus: number;
  /** Price in IDR (Rupiah) */
  priceIdr: number;
  /** Optional highlight badge, e.g. 'Populer', 'Terlaris', 'Terhemat' */
  tag?: string;
}

export type OriasPaymentGroup = 'qris' | 'ewallet' | 'va';

export interface OriasTopUpPaymentMethod {
  id: string;
  name: string;
  group: OriasPaymentGroup;
  groupLabel: string;
  /** Fixed admin fee in IDR (0 for QRIS) */
  feeIdr: number;
  /** Short badge text, e.g. 'Instan · Rp 0' */
  badge: string;
}

export interface OriasTopUpCheckoutSummary {
  baseAmount: number;
  packageBonus: number;
  promoBonus: number;
  totalCurrency: number;
  subtotalIdr: number;
  feeIdr: number;
  totalIdr: number;
  promoApplied: boolean;
  promoLabel?: string;
}

const CATEGORY_RARITY: Record<OriasAvatarFrameCategory, OriasSkinRarity> = {
  Kreatif: 'Standard',
  Elemental: 'Rare',
  Energi: 'Rare',
  Astral: 'Epic',
  Bayangan: 'Epic',
  Kristal: 'Mythic',
};

const BASE_SLOT_PRICE: Record<Exclude<OriasSkinShopSlot, 'bundle'>, number> = {
  nama: 180,
  border: 240,
  bubble: 260,
  banner: 300,
  transisi: 340,
};

const RARITY_MULTIPLIER: Record<OriasSkinRarity, number> = {
  Standard: 1,
  Rare: 1.15,
  Epic: 1.35,
  Mythic: 1.6,
};

function roundToTen(value: number): number {
  return Math.round(value / 10) * 10;
}

/**
 * Resolves the rarity and price (in Orias currency) for any skin theme and slot.
 * Selecting `'bundle'` grants all 5 slots (Border, Bubble, Banner, Nama, Transisi) at 25% off.
 */
export function getSkinSlotPrice(
  skinId: OriasAvatarFrameId,
  slot: OriasSkinShopSlot
): OriasSkinPriceInfo {
  const meta = getOriasAvatarFrame(skinId);
  const rarity: OriasSkinRarity = meta ? CATEGORY_RARITY[meta.category] : 'Rare';
  const mult = RARITY_MULTIPLIER[rarity];

  if (slot !== 'bundle') {
    return {
      rarity,
      price: roundToTen(BASE_SLOT_PRICE[slot] * mult),
    };
  }

  const slots: Exclude<OriasSkinShopSlot, 'bundle'>[] = [
    'border',
    'bubble',
    'banner',
    'nama',
    'transisi',
  ];
  const originalPrice = slots.reduce(
    (sum, s) => sum + roundToTen(BASE_SLOT_PRICE[s] * mult),
    0
  );
  const discountPercent = 25;
  const price = roundToTen(originalPrice * (1 - discountPercent / 100));

  return {
    rarity,
    price,
    originalPrice,
    discountPercent,
  };
}

export const DEFAULT_ORIAS_TOPUP_PACKAGES: readonly OriasTopUpPackage[] = [
  { id: 'pack-150', amount: 150, bonus: 0, priceIdr: 15_000 },
  { id: 'pack-350', amount: 350, bonus: 30, priceIdr: 35_000 },
  { id: 'pack-750', amount: 750, bonus: 100, priceIdr: 75_000, tag: 'Populer' },
  { id: 'pack-1500', amount: 1_500, bonus: 250, priceIdr: 149_000, tag: 'Terlaris' },
  { id: 'pack-3200', amount: 3_200, bonus: 650, priceIdr: 299_000 },
  { id: 'pack-6500', amount: 6_500, bonus: 1_500, priceIdr: 599_000, tag: 'Terhemat' },
] as const;

export const DEFAULT_ORIAS_PAYMENT_METHODS: readonly OriasTopUpPaymentMethod[] = [
  { id: 'qris', name: 'QRIS', group: 'qris', groupLabel: 'Instan', feeIdr: 0, badge: 'Bebas Biaya' },
  { id: 'gopay', name: 'GoPay', group: 'ewallet', groupLabel: 'E-Wallet', feeIdr: 1_500, badge: 'Instan' },
  { id: 'ovo', name: 'OVO', group: 'ewallet', groupLabel: 'E-Wallet', feeIdr: 1_500, badge: 'Instan' },
  { id: 'dana', name: 'DANA', group: 'ewallet', groupLabel: 'E-Wallet', feeIdr: 1_500, badge: 'Instan' },
  { id: 'shopeepay', name: 'ShopeePay', group: 'ewallet', groupLabel: 'E-Wallet', feeIdr: 1_500, badge: 'Instan' },
  { id: 'va-bca', name: 'BCA Virtual Account', group: 'va', groupLabel: 'Virtual Account', feeIdr: 2_500, badge: 'Otomatis' },
  { id: 'va-mandiri', name: 'Mandiri Virtual Account', group: 'va', groupLabel: 'Virtual Account', feeIdr: 2_500, badge: 'Otomatis' },
  { id: 'va-bni', name: 'BNI Virtual Account', group: 'va', groupLabel: 'Virtual Account', feeIdr: 2_500, badge: 'Otomatis' },
] as const;

/** Formats integer Rupiah cleanly, e.g. `Rp 75.000`. */
export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `Rp ${safe.toLocaleString('id-ID')}`;
}

/**
 * Computes full Top Up order totals including package bonus, optional promo code bonus,
 * and payment admin fee. Supported built-in promo codes: `'ORIAS10'` (+10% extra crystals)
 * and `'STARLIGHT'` (+50 bonus crystals).
 */
export function computeTopUpCheckout(
  pkg: OriasTopUpPackage,
  method: OriasTopUpPaymentMethod,
  promoCode = ''
): OriasTopUpCheckoutSummary {
  const normalized = promoCode.trim().toUpperCase();
  let promoBonus = 0;
  let promoApplied = false;
  let promoLabel: string | undefined;

  if (normalized === 'ORIAS10') {
    promoBonus = Math.max(10, Math.round(pkg.amount * 0.1));
    promoApplied = true;
    promoLabel = 'ORIAS10 (+10% Bonus)';
  } else if (normalized === 'STARLIGHT') {
    promoBonus = 50;
    promoApplied = true;
    promoLabel = 'STARLIGHT (+50 Bonus)';
  }

  return {
    baseAmount: pkg.amount,
    packageBonus: pkg.bonus,
    promoBonus,
    totalCurrency: pkg.amount + pkg.bonus + promoBonus,
    subtotalIdr: pkg.priceIdr,
    feeIdr: method.feeIdr,
    totalIdr: pkg.priceIdr + method.feeIdr,
    promoApplied,
    promoLabel,
  };
}
