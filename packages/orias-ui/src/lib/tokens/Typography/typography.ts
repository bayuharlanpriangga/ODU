/* ---------------- TYPOGRAPHY ---------------- */

export interface TypeScaleToken {
  id: string;
  label: string;
  fontFamily: 'display' | 'sans' | 'mono';
  fontName: string;
  sizeLabel: string;
  lineHeight: string;
  tracking: string;
  weight: string;
  sampleText: string;
  className: string;
}

export const TYPE_SCALE: TypeScaleToken[] = [
  {
    id: 'display',
    label: 'Display Hero',
    fontFamily: 'display',
    fontName: 'Bricolage Grotesque',
    sizeLabel: '48px / 3rem',
    lineHeight: '1.08',
    tracking: '-0.03em',
    weight: '700 Bold',
    sampleText: 'Sistem Antarmuka Presisi Perak',
    className:
      'font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]',
  },
  {
    id: 'heading',
    label: 'Judul Halaman',
    fontFamily: 'display',
    fontName: 'Bricolage Grotesque',
    sizeLabel: '30px / 1.875rem',
    lineHeight: '1.18',
    tracking: '-0.025em',
    weight: '700 Bold',
    sampleText: 'Arsitektur Komponen SaaS Modular',
    className:
      'font-display text-2xl sm:text-[1.875rem] font-bold tracking-[-0.025em] leading-[1.18]',
  },
  {
    id: 'subheading',
    label: 'Judul Panel',
    fontFamily: 'display',
    fontName: 'Bricolage Grotesque',
    sizeLabel: '18px / 1.125rem',
    lineHeight: '1.32',
    tracking: '-0.015em',
    weight: '600 SemiBold',
    sampleText: 'Konfigurasi Ruang Kerja & Hak Akses',
    className:
      'font-display text-base sm:text-lg font-semibold tracking-[-0.015em] leading-[1.32]',
  },
  {
    id: 'body',
    label: 'Teks Utama',
    fontFamily: 'sans',
    fontName: 'Plus Jakarta Sans',
    sizeLabel: '15px / 0.9375rem',
    lineHeight: '1.62',
    tracking: '0em',
    weight: '400 Regular',
    sampleText:
      'Dirancang untuk membaca dokumentasi teknis, formulir operasional, dan panel pengaturan aplikasi SaaS secara nyaman sepanjang hari.',
    className: 'font-sans text-[15px] font-normal leading-[1.62]',
  },
  {
    id: 'caption',
    label: 'Label & Metadata',
    fontFamily: 'sans',
    fontName: 'Plus Jakarta Sans',
    sizeLabel: '12px / 0.75rem',
    lineHeight: '1.45',
    tracking: '0.005em',
    weight: '500 Medium',
    sampleText: 'Diperbarui 14 menit lalu · Ruang Kerja Produksi',
    className: 'font-sans text-xs font-medium leading-[1.45]',
  },
  {
    id: 'mono',
    label: 'Data & Kode Tabular',
    fontFamily: 'mono',
    fontName: 'JetBrains Mono',
    sizeLabel: '13px / 0.8125rem',
    lineHeight: '1.5',
    tracking: '0em',
    weight: '400 Regular',
    sampleText: 'Rp 14.820.500 · 99,98% · --color-amethyst-core',
    className: 'font-mono text-[13px] tabular-nums leading-[1.5]',
  },
];
