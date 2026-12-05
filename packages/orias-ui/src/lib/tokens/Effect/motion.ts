/* ---------------- MOTION & ANIMATION SYSTEM ---------------- */

export interface MotionToken {
  id: string;
  name: string;
  cssVar: string;
  curve: string;
  durationMs: number;
  usage: string;
  svgPath: string;
}

export const MOTION_TOKENS: MotionToken[] = [
  {
    id: 'snap',
    name: 'Orias Snap',
    cssVar: '--ease-orias-snap',
    curve: 'cubic-bezier(0.16, 1, 0.3, 1)',
    durationMs: 180,
    usage: 'Transisi standar tombol, kartu hover, dan pembukaan menu dropdown.',
    svgPath: 'M 8 72 C 20 8, 34 8, 92 8',
  },
  {
    id: 'glide',
    name: 'Orias Glide',
    cssVar: '--ease-orias-glide',
    curve: 'cubic-bezier(0.22, 1, 0.36, 1)',
    durationMs: 280,
    usage: 'Pergeseran drawer, panel modal chamfer, dan transisi antar halaman.',
    svgPath: 'M 8 72 C 26 14, 40 10, 92 8',
  },
  {
    id: 'tactile',
    name: 'Orias Tactile',
    cssVar: '--ease-orias-tactile',
    curve: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
    durationMs: 220,
    usage: 'Umpan balik sakelar toggle, tombol tekan, dan pergeseran indikator tab.',
    svgPath: 'M 8 72 C 36 -8, 60 6, 92 8',
  },
  {
    id: 'exit',
    name: 'Orias Exit',
    cssVar: '--ease-orias-exit',
    curve: 'cubic-bezier(0.4, 0, 1, 1)',
    durationMs: 140,
    usage: 'Menutup toast, banner notifikasi, atau elemen keluar dari layar.',
    svgPath: 'M 8 72 C 42 72, 92 72, 92 8',
  },
];

export function getMotionTokenCss(token: MotionToken): string {
  return `transition: transform ${token.durationMs}ms var(${token.cssVar}), opacity ${token.durationMs}ms var(${token.cssVar});`;
}
