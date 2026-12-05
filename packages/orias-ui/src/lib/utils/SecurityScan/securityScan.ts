// ============================================================================
// Orias Security PIN & POS Scanner Utilities (Pure Functions)
// ============================================================================

export type OriasScanMode = 'barcode' | 'qr';
export type OriasScanStatus = 'idle' | 'scanning' | 'success' | 'error';
export type OriasPinStatus = 'idle' | 'verifying' | 'success' | 'error';

export const STANDARD_KEYPAD_DIGITS: readonly string[] = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '0',
] as const;

/**
 * Appends a single numeric digit to a PIN string up to `maxLength`.
 */
export function appendPinDigit(
  current: string,
  digit: string,
  maxLength: number
): string {
  const safeMax = Math.max(1, Math.floor(maxLength));
  const cleaned = digit.replace(/\D/g, '').slice(0, 1);
  if (!cleaned || current.length >= safeMax) return current;
  return `${current}${cleaned}`;
}

/**
 * Removes the last digit from a PIN string.
 */
export function removeLastPinDigit(current: string): string {
  return current.length > 0 ? current.slice(0, -1) : '';
}

/**
 * Returns true when the PIN has reached its required length.
 */
export function isPinComplete(pin: string, length: number): boolean {
  return pin.length === Math.max(1, Math.floor(length));
}

/**
 * Returns keypad digits `[1..9, 0]` or a Fisher-Yates scrambled 10-digit layout
 * for anti-shoulder-surfing finance PIN pads.
 */
export function buildKeypadDigits(
  scramble = false,
  rng: () => number = Math.random
): string[] {
  const digits = [...STANDARD_KEYPAD_DIGITS];
  if (!scramble) return digits;

  for (let i = digits.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [digits[i], digits[j]] = [digits[j], digits[i]];
  }
  return digits;
}

/**
 * Normalizes a manually entered POS barcode/SKU or QR code payload.
 */
export function normalizeScanCode(raw: string): string {
  return raw.trim().replace(/\s+/g, '');
}
