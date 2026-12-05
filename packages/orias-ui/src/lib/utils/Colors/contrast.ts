/* ---------------- WCAG CONTRAST MATH ---------------- */

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return null;
  }
  const intVal = parseInt(cleaned, 16);
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

export function calculateRelativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;

  const transform = (channel: number) => {
    const sRGB = channel / 255;
    return sRGB <= 0.03928
      ? sRGB / 12.92
      : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  };

  return (
    0.2126 * transform(rgb.r) +
    0.7152 * transform(rgb.g) +
    0.0722 * transform(rgb.b)
  );
}

export function calculateContrastRatio(hexA: string, hexB: string): number {
  const lumA = calculateRelativeLuminance(hexA);
  const lumB = calculateRelativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  const ratio = (lighter + 0.05) / (darker + 0.05);
  return Math.round(ratio * 100) / 100;
}

export interface WcagEvaluation {
  ratio: number;
  level: 'AAA' | 'AA' | 'AA Besar' | 'Gagal';
  passesNormalText: boolean;
  passesLargeText: boolean;
  label: string;
}

export function getWcagRating(fgHex: string, bgHex: string): WcagEvaluation {
  const ratio = calculateContrastRatio(fgHex, bgHex);
  if (ratio >= 7) {
    return {
      ratio,
      level: 'AAA',
      passesNormalText: true,
      passesLargeText: true,
      label: 'Lulus AAA (Sangat Optimal)',
    };
  }
  if (ratio >= 4.5) {
    return {
      ratio,
      level: 'AA',
      passesNormalText: true,
      passesLargeText: true,
      label: 'Lulus AA (Teks Normal & Besar)',
    };
  }
  if (ratio >= 3) {
    return {
      ratio,
      level: 'AA Besar',
      passesNormalText: false,
      passesLargeText: true,
      label: 'Lulus AA Besar (Judul >= 24px / Ikon)',
    };
  }
  return {
    ratio,
    level: 'Gagal',
    passesNormalText: false,
    passesLargeText: false,
    label: 'Kontras Kurang (Hindari untuk Teks)',
  };
}
