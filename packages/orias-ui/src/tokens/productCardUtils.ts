/**
 * Pure utilities for OriasProductCard — pricing, discount calculation & upload validation.
 */

export const DEFAULT_MAX_PRODUCT_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB

/**
 * Calculates whole-number discount percentage (1–99) when originalPrice > price > 0.
 * Returns null when there is no valid discount.
 */
export function calculateDiscountPercent(
  price: number,
  originalPrice?: number
): number | null {
  if (
    typeof price !== 'number' ||
    typeof originalPrice !== 'number' ||
    !Number.isFinite(price) ||
    !Number.isFinite(originalPrice) ||
    price <= 0 ||
    originalPrice <= price
  ) {
    return null;
  }

  const raw = Math.round(((originalPrice - price) / originalPrice) * 100);
  if (raw <= 0) return null;
  return Math.min(99, raw);
}

/**
 * Formats a numeric price in Indonesian Rupiah style (e.g. 249000 -> "Rp 249.000").
 */
export function formatRupiahPrice(amount: number): string {
  if (!Number.isFinite(amount)) return 'Rp 0';
  const rounded = Math.max(0, Math.round(amount));
  const grouped = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp ${grouped}`;
}

/**
 * Resolves display text for a price prop that may be numeric or pre-formatted string.
 */
export function resolvePriceDisplay(price: number | string): string {
  return typeof price === 'number' ? formatRupiahPrice(price) : price;
}

export type ImageValidationResult =
  | { ok: true }
  | { ok: false; reason: string };

/**
 * Validates a user-selected product image file before previewing it in the card canvas.
 */
export function validateProductImageFile(
  file: { type?: string; size?: number } | null | undefined,
  maxBytes: number = DEFAULT_MAX_PRODUCT_IMAGE_BYTES
): ImageValidationResult {
  if (!file) {
    return { ok: false, reason: 'Berkas gambar tidak ditemukan.' };
  }
  const mime = (file.type ?? '').toLowerCase();
  if (!mime.startsWith('image/')) {
    return { ok: false, reason: 'Pilih berkas gambar (PNG, JPG, WebP, atau SVG).' };
  }
  if (typeof file.size === 'number' && file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    return { ok: false, reason: `Ukuran gambar maksimal ${maxMb} MB.` };
  }
  return { ok: true };
}
