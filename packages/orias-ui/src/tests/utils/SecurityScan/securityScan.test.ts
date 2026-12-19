import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STANDARD_KEYPAD_DIGITS,
  appendPinDigit,
  buildKeypadDigits,
  isPinComplete,
  normalizeScanCode,
  removeLastPinDigit,
} from '../../../lib/utils/SecurityScan/securityScan.ts';

test('appendPinDigit, removeLastPinDigit, and isPinComplete enforce numeric input and max length', () => {
  let pin = '';
  pin = appendPinDigit(pin, '1', 4);
  pin = appendPinDigit(pin, 'a', 4); // ignored
  pin = appendPinDigit(pin, '2', 4);
  pin = appendPinDigit(pin, '3', 4);
  assert.equal(pin, '123');
  assert.equal(isPinComplete(pin, 4), false);

  pin = appendPinDigit(pin, '4', 4);
  assert.equal(pin, '1234');
  assert.equal(isPinComplete(pin, 4), true);

  pin = appendPinDigit(pin, '9', 4); // clamped
  assert.equal(pin, '1234');

  pin = removeLastPinDigit(pin);
  assert.equal(pin, '123');
});

test('buildKeypadDigits preserves all 10 unique digits in both standard and scrambled modes', () => {
  const std = buildKeypadDigits(false);
  assert.deepEqual(std, [...STANDARD_KEYPAD_DIGITS]);

  let seed = 17;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const scrambled = buildKeypadDigits(true, rng);
  assert.equal(scrambled.length, 10);
  assert.equal(new Set(scrambled).size, 10);
  assert.notDeepEqual(scrambled, std);
});

test('normalizeScanCode trims whitespace cleanly', () => {
  assert.equal(normalizeScanCode('  899 1002 441  '), '8991002441');
  assert.equal(normalizeScanCode('   '), '');
});
