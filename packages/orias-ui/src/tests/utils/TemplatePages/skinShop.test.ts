import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ORIAS_PAYMENT_METHODS,
  DEFAULT_ORIAS_TOPUP_PACKAGES,
  computeTopUpCheckout,
  formatRupiah,
  getSkinSlotPrice,
} from '../../../lib/utils/TemplatePages/skinShop';

describe('skinShopUtils', () => {
  it('computes consistent per-slot prices and 25% discounted bundle pricing across rarities', () => {
    const border = getSkinSlotPrice('prism-orbit', 'border');
    const banner = getSkinSlotPrice('prism-orbit', 'banner');
    const bundle = getSkinSlotPrice('prism-orbit', 'bundle');

    assert.ok(border.price > 0);
    assert.ok(banner.price > border.price);
    assert.equal(bundle.discountPercent, 25);
    assert.ok(bundle.originalPrice !== undefined && bundle.price < bundle.originalPrice);

    const kawaii = getSkinSlotPrice('neko-crystal', 'border');
    const regal = getSkinSlotPrice('crystal-crown', 'border');
    assert.equal(kawaii.rarity, 'Standard');
    assert.equal(regal.rarity, 'Mythic');
    assert.ok(regal.price > kawaii.price);
  });

  it('calculates Top Up checkout totals, promo bonuses, and IDR formatting cleanly', () => {
    const pkg = DEFAULT_ORIAS_TOPUP_PACKAGES[2]; // 750 + 100, Rp 75.000
    const qris = DEFAULT_ORIAS_PAYMENT_METHODS[0]; // fee 0
    const va = DEFAULT_ORIAS_PAYMENT_METHODS[5]; // fee 2.500

    const basic = computeTopUpCheckout(pkg, qris);
    assert.equal(basic.totalCurrency, 850);
    assert.equal(basic.totalIdr, 75_000);
    assert.equal(basic.promoApplied, false);

    const withPromo = computeTopUpCheckout(pkg, va, ' orias10 ');
    assert.equal(withPromo.promoApplied, true);
    assert.equal(withPromo.promoBonus, 75);
    assert.equal(withPromo.totalCurrency, 925);
    assert.equal(withPromo.totalIdr, 77_500);

    assert.equal(formatRupiah(77_500), 'Rp 77.500');
    assert.equal(formatRupiah(0), 'Rp 0');
  });
});
