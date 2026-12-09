// ============================================================================
// Pure Domain Utilities for Orias Advanced Form Components
// Combobox filtering · File Upload validation · OTP parsing · Number/Currency math
// ============================================================================

import type { ReactNode } from 'react';

export interface OriasComboboxOption {
  value: string;
  label: string;
  description?: string;
  badge?: string;
  /** Custom leading visual: any ReactNode (SVG logo, icon component, emoji, avatar, etc.) */
  icon?: ReactNode;
  /** Built-in Orias UI icon ID shortcut (e.g. `'spark-prism'`, `'wand'`, `'shield'`) */
  iconId?: string;
  /** Optional image/logo URL rendered inside a clean rounded mini medallion */
  logoSrc?: string;
  /** Accessible alt text for `logoSrc` */
  logoAlt?: string;
  /** Optional color swatch dot (only rendered when explicitly provided) */
  swatch?: string;
  disabled?: boolean;
}

/** Filters combobox options case-insensitively across label, value, and description */
export function filterComboboxOptions(
  options: readonly OriasComboboxOption[],
  query: string
): OriasComboboxOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...options];
  return options.filter(
    (opt) =>
      opt.label.toLowerCase().includes(q) ||
      opt.value.toLowerCase().includes(q) ||
      (opt.description?.toLowerCase().includes(q) ?? false)
  );
}

/** Formats raw byte count into clean human-readable KB / MB / GB strings */
export function formatUploadFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1).replace(/\.0$/, '')} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2).replace(/\.?0+$/, '')} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

/** Checks whether a file name/MIME satisfies an HTML `accept` string (e.g. `"image/*,.pdf"`) */
export function matchesFileAccept(
  fileName: string,
  mimeType: string,
  accept?: string
): boolean {
  if (!accept || !accept.trim()) return true;
  const rules = accept
    .split(',')
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;

  const lowerName = fileName.toLowerCase();
  const lowerMime = mimeType.toLowerCase();

  return rules.some((rule) => {
    if (rule === '*' || rule === '*/*') return true;
    if (rule.startsWith('.')) return lowerName.endsWith(rule);
    if (rule.endsWith('/*')) {
      const prefix = rule.slice(0, -1);
      return lowerMime.startsWith(prefix);
    }
    return lowerMime === rule;
  });
}

/** Sanitizes OTP input string to allowed characters and exact length */
export function sanitizeOtpCode(
  raw: string,
  length: number,
  alphanumeric = false
): string {
  const cleaned = alphanumeric
    ? raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
    : raw.replace(/\D/g, '');
  return cleaned.slice(0, Math.max(1, length));
}

/** Applies a pasted or typed chunk into an existing OTP string starting at `startIndex` */
export function applyOtpChunk(
  current: string,
  startIndex: number,
  chunk: string,
  length: number,
  alphanumeric = false
): string {
  const safeLen = Math.max(1, length);
  const chars = Array.from({ length: safeLen }, (_, idx) => current[idx] ?? '');
  const sanitized = sanitizeOtpCode(chunk, safeLen, alphanumeric);
  for (let i = 0; i < sanitized.length && startIndex + i < safeLen; i += 1) {
    chars[startIndex + i] = sanitized[i];
  }
  // Compact trailing empty slots while preserving filled positions
  return chars.join('').slice(0, safeLen);
}

/** Clamps and rounds a numeric value safely respecting min, max, and decimal precision */
export function clampOriasNumber(
  value: number,
  min?: number,
  max?: number,
  precision = 0
): number {
  let next = Number.isFinite(value) ? value : (min ?? 0);
  if (min !== undefined && next < min) next = min;
  if (max !== undefined && next > max) next = max;
  const factor = Math.pow(10, Math.max(0, Math.min(6, precision)));
  return Math.round(next * factor) / factor;
}

/** Formats a numeric value for display in default, currency, or percent mode */
export function formatOriasNumberDisplay(
  value: number,
  options: {
    format?: 'decimal' | 'currency' | 'percent';
    currencySymbol?: string;
    locale?: string;
    precision?: number;
  } = {}
): string {
  const {
    format = 'decimal',
    currencySymbol = 'Rp',
    locale = 'id-ID',
    precision = 0,
  } = options;
  if (!Number.isFinite(value)) return '';
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(value);
  if (format === 'currency') return `${currencySymbol} ${formatted}`;
  if (format === 'percent') return `${formatted}%`;
  return formatted;
}
