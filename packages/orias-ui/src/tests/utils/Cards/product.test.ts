import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateDiscountPercent,
  formatRupiahPrice,
  resolvePriceDisplay,
  validateProductImageFile,
} from '../../../lib/utils/Cards/product';

test('calculateDiscountPercent computes rounded discount percent and rejects invalid inputs', () => {
  assert.equal(calculateDiscountPercent(360000, 480000), 25);
  assert.equal(calculateDiscountPercent(199000, 249000), 20);
  assert.equal(calculateDiscountPercent(249000, 249000), null);
  assert.equal(calculateDiscountPercent(300000, 200000), null);
  assert.equal(calculateDiscountPercent(0, 100000), null);
  assert.equal(calculateDiscountPercent(100000, undefined), null);
});

test('formatRupiahPrice and resolvePriceDisplay format Indonesian currency cleanly', () => {
  assert.equal(formatRupiahPrice(249000), 'Rp 249.000');
  assert.equal(formatRupiahPrice(1250000), 'Rp 1.250.000');
  assert.equal(formatRupiahPrice(-500), 'Rp 0');
  assert.equal(resolvePriceDisplay(590000), 'Rp 590.000');
  assert.equal(resolvePriceDisplay('$49.00'), '$49.00');
});

test('validateProductImageFile enforces image MIME types and max file size', () => {
  assert.deepEqual(validateProductImageFile({ type: 'image/png', size: 120_000 }), { ok: true });
  assert.deepEqual(validateProductImageFile({ type: 'image/webp', size: 2_500_000 }), { ok: true });

  const nonImage = validateProductImageFile({ type: 'application/pdf', size: 1000 });
  assert.equal(nonImage.ok, false);

  const oversized = validateProductImageFile({ type: 'image/jpeg', size: 12 * 1024 * 1024 }, 8 * 1024 * 1024);
  assert.equal(oversized.ok, false);
});
