import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildQrisPayloadString,
  formatPaymentClock,
  formatPaymentCountdown,
  formatSegmentedVa,
  generateQrMatrix,
  generateVirtualAccountDigits,
  getPaymentInstructions,
  getPaymentStageIndex,
  ORIAS_PAYMENT_STAGES,
  resolveCredentialMode,
} from '../../../lib/utils/TemplatePages/payment';
import { DEFAULT_ORIAS_PAYMENT_METHODS } from '../../../lib/utils/TemplatePages/skinShop';

test('ORIAS_PAYMENT_STAGES defines the exact 4 real-time payment phases in order', () => {
  assert.deepEqual(
    ORIAS_PAYMENT_STAGES.map((s) => s.id),
    ['waiting', 'received', 'processing', 'success']
  );
  assert.equal(getPaymentStageIndex('waiting'), 0);
  assert.equal(getPaymentStageIndex('received'), 1);
  assert.equal(getPaymentStageIndex('processing'), 2);
  assert.equal(getPaymentStageIndex('success'), 3);
});

test('generateVirtualAccountDigits and formatSegmentedVa produce stable 16-digit grouped VA numbers', () => {
  const bcaA = generateVirtualAccountDigits('va-bca', 'ORS-102938');
  const bcaB = generateVirtualAccountDigits('va-bca', 'ORS-102938');
  const mandiri = generateVirtualAccountDigits('va-mandiri', 'ORS-102938');

  assert.equal(bcaA, bcaB);
  assert.equal(bcaA.length, 16);
  assert.ok(bcaA.startsWith('88010'));
  assert.ok(mandiri.startsWith('89508'));
  assert.notEqual(bcaA, mandiri);

  const grouped = formatSegmentedVa(bcaA);
  assert.equal(grouped.split(' ').length, 4);
});

test('generateQrMatrix produces a deterministic 25x25 matrix with 3 finder patterns and quiet center', () => {
  const payload = buildQrisPayloadString('ORS-778899', 75000);
  const m1 = generateQrMatrix(payload, 25);
  const m2 = generateQrMatrix(payload, 25);

  assert.equal(m1.length, 25);
  assert.equal(m1[0].length, 25);
  assert.deepEqual(m1, m2);

  // Top-left 7x7 finder corners must be solid dark
  assert.equal(m1[0][0], true);
  assert.equal(m1[6][6], true);
  assert.equal(m1[3][3], true);
  // Center quiet window (12,12) stays open for Orias seal
  assert.equal(m1[12][12], false);
});

test('formatPaymentCountdown and formatPaymentClock format tabular numerals accurately', () => {
  assert.equal(formatPaymentCountdown(900), '15:00');
  assert.equal(formatPaymentCountdown(65), '01:05');
  assert.equal(formatPaymentCountdown(-5), '00:00');

  const d = new Date(2026, 11, 4, 9, 5, 7);
  assert.equal(formatPaymentClock(d), '09:05:07');
});

test('resolveCredentialMode and getPaymentInstructions tailor guidance for QRIS vs VA', () => {
  const qris = DEFAULT_ORIAS_PAYMENT_METHODS[0];
  const vaBca = DEFAULT_ORIAS_PAYMENT_METHODS.find((m) => m.id === 'va-bca')!;

  assert.equal(resolveCredentialMode(qris), 'qris');
  assert.equal(resolveCredentialMode(vaBca), 'va');

  const vaSteps = getPaymentInstructions(vaBca, '8801 0123 4567 8901', 'Rp 77.500');
  assert.equal(vaSteps[0].id, 'mbanking');
  assert.ok(vaSteps[0].steps.some((s) => s.includes('8801 0123 4567 8901')));

  const qrSteps = getPaymentInstructions(qris, '', 'Rp 75.000');
  assert.equal(qrSteps[0].id, 'scan');
  assert.ok(qrSteps[0].steps.some((s) => s.includes('Rp 75.000')));
});
