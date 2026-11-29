/* ---------------- COLOR SYSTEM ---------------- */

export type ColorFamilyId = 'silver' | 'amethyst' | 'ice' | 'citrine';

export interface ColorToken {
  id: string;
  family: ColorFamilyId;
  name: string;
  cssVar: string;
  hex: string;
  role: string;
  usage: string;
}

export interface ColorFamily {
  id: ColorFamilyId;
  title: string;
  allocation: string;
  description: string;
  tokens: ColorToken[];
}

export const COLOR_FAMILIES: ColorFamily[] = [
  {
    id: 'silver',
    title: 'Putih Perak',
    allocation: '60% Kanvas & Permukaan',
    description:
      'Fondasi netral dingin menyerupai aluminium anodisasi halus. Menahan kepadatan UI SaaS agar fokus pengguna tetap tenang dan terarah.',
    tokens: [
      {
        id: 'silver-canvas',
        family: 'silver',
        name: 'Kanvas Perak',
        cssVar: '--color-silver-canvas',
        hex: '#F4F5F8',
        role: 'Latar Aplikasi',
        usage: 'Latar utama workspace dan panel dokumentasi',
      },
      {
        id: 'silver-surface',
        family: 'silver',
        name: 'Porselen Perak',
        cssVar: '--color-silver-surface',
        hex: '#FFFFFF',
        role: 'Permukaan Kartu',
        usage: 'Kontainer utama, tabel data, panel formulir, modal',
      },
      {
        id: 'silver-satin',
        family: 'silver',
        name: 'Satin Perak',
        cssVar: '--color-silver-satin',
        hex: '#E9ECF2',
        role: 'Permukaan Terbenam',
        usage: 'Trek kontrol segmen, latar input, header tabel',
      },
      {
        id: 'silver-hairline',
        family: 'silver',
        name: 'Garis Perak',
        cssVar: '--color-silver-hairline',
        hex: '#D4DBE6',
        role: 'Garis 1px',
        usage: 'Pembatas struktural, tepi kartu, rel sidebar',
      },
    ],
  },
  {
    id: 'ice',
    title: 'Biru Ice',
    allocation: '30% Struktur & Fokus Dingin',
    description:
      'Nuansa kristal es jernih untuk membingkai navigasi aktif, tombol sekunder, cincin fokus input, dan panel informasional.',
    tokens: [
      {
        id: 'ice-frost',
        family: 'ice',
        name: 'Embun Ice',
        cssVar: '--color-ice-frost',
        hex: '#E5F4FF',
        role: 'Latar Sorotan',
        usage: 'Tombol sekunder, baris terpilih, banner info',
      },
      {
        id: 'ice-crystal',
        family: 'ice',
        name: 'Kristal Ice',
        cssVar: '--color-ice-crystal',
        hex: '#93D2FF',
        role: 'Cincin Fokus',
        usage: 'Focus ring input, batas panel info, trek progres',
      },
      {
        id: 'ice-line',
        family: 'ice',
        name: 'Cakrawala Ice',
        cssVar: '--color-ice-line',
        hex: '#49A6F2',
        role: 'Garis Aktif',
        usage: 'Aksen sudut chamfer sekunder, garis grafik data',
      },
      {
        id: 'ice-cobalt',
        family: 'ice',
        name: 'Kobalt Ice',
        cssVar: '--color-ice-cobalt',
        hex: '#0A549E',
        role: 'Teks Kontras Ice',
        usage: 'Label tombol sekunder & tautan di atas biru ice',
      },
    ],
  },
  {
    id: 'amethyst',
    title: 'Ungu Royal',
    allocation: '7% Aksi Primer & Tinta',
    description:
      'Ungu mineral pekat yang solid tanpa gradasi neon. Menjadi penanda keputusan utama, fokus keyboard, dan tipografi inti Tinta Malam.',
    tokens: [
      {
        id: 'amethyst-ink',
        family: 'amethyst',
        name: 'Tinta Malam',
        cssVar: '--color-amethyst-ink',
        hex: '#1A1429',
        role: 'Teks Utama',
        usage: 'Heading, isi paragraf, blok kode, permukaan kontras gelap',
      },
      {
        id: 'amethyst-core',
        family: 'amethyst',
        name: 'Ungu Inti',
        cssVar: '--color-amethyst-core',
        hex: '#5227CC',
        role: 'Aksi Primer',
        usage: 'Tombol CTA utama, item sidebar aktif, tab terpilih',
      },
      {
        id: 'amethyst-deep',
        family: 'amethyst',
        name: 'Ungu Dalam',
        cssVar: '--color-amethyst-deep',
        hex: '#3B1899',
        role: 'Hover Primer',
        usage: 'Status hover dan aktif tombol aksi utama',
      },
      {
        id: 'amethyst-mist',
        family: 'amethyst',
        name: 'Kabut Ungu',
        cssVar: '--color-amethyst-mist',
        hex: '#EFEAFE',
        role: 'Sorotan Halus',
        usage: 'Latar menu aktif lembut & aksen duotone ikon',
      },
    ],
  },
  {
    id: 'citrine',
    title: 'Kuning Cerah',
    allocation: '3% Titik Presisi',
    description:
      'Kuning sitrin berenergi tinggi yang dipakai secara presisi pada sudut potong chamfer, tombol sorotan khusus, dan indikator penting.',
    tokens: [
      {
        id: 'citrine-bright',
        family: 'citrine',
        name: 'Kuning Sitrin',
        cssVar: '--color-citrine-bright',
        hex: '#FFD426',
        role: 'Aksen Presisi',
        usage: 'Takik chamfer primer, tombol sorotan, indikator aktif',
      },
      {
        id: 'citrine-gold',
        family: 'citrine',
        name: 'Kuning Emas',
        cssVar: '--color-citrine-gold',
        hex: '#E5B800',
        role: 'Hover Kuning',
        usage: 'Status hover tombol kuning cerah & batas peringatan',
      },
      {
        id: 'citrine-glow',
        family: 'citrine',
        name: 'Pijar Sitrin',
        cssVar: '--color-citrine-glow',
        hex: '#FFE678',
        role: 'Sorotan Halus',
        usage: 'Sorotan duotone ikon & seleksi teks',
      },
      {
        id: 'citrine-soft',
        family: 'citrine',
        name: 'Kuning Embun',
        cssVar: '--color-citrine-soft',
        hex: '#FFF8D4',
        role: 'Latar Peringatan',
        usage: 'Banner perhatian dengan teks Tinta Malam ber-kontras AAA',
      },
    ],
  },
];

export const ALL_COLOR_TOKENS: ColorToken[] = COLOR_FAMILIES.flatMap(
  (family) => family.tokens
);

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

/* ---------------- ICONOGRAPHY CATALOG & KINETICS ---------------- */

export type IconCategory = 'all' | 'navigasi' | 'aksi' | 'saas' | 'status';

export interface OriasIconMeta {
  id: string;
  name: string;
  label: string;
  category: Exclude<IconCategory, 'all'>;
  categoryLabel: string;
  usage: string;
}

export const ICON_CATALOG: OriasIconMeta[] = [
  { id: 'grid', name: 'OriasGrid', label: 'Dasbor Grid', category: 'navigasi', categoryLabel: 'Navigasi', usage: 'Halaman ringkasan utama & tata letak modul' },
  { id: 'layers', name: 'OriasLayers', label: 'Lapisan Token', category: 'navigasi', categoryLabel: 'Navigasi', usage: 'Fondasi sistem, lapisan elevasi, hirarki' },
  { id: 'compass', name: 'OriasCompass', label: 'Eksplorasi', category: 'navigasi', categoryLabel: 'Navigasi', usage: 'Navigasi lintas modul & panduan awal' },
  { id: 'sidebar', name: 'OriasSidebar', label: 'Bilah Sisi', category: 'navigasi', categoryLabel: 'Navigasi', usage: 'Kontrol buka/tutup navigasi samping' },
  { id: 'arrow-chamfer', name: 'OriasArrowUpRight', label: 'Tautan Aksi', category: 'navigasi', categoryLabel: 'Navigasi', usage: 'Membuka detail halaman atau tautan keluar' },
  { id: 'command', name: 'OriasCommand', label: 'Palet Perintah', category: 'navigasi', categoryLabel: 'Navigasi', usage: 'Pencarian cepat & pintasan keyboard' },
  { id: 'plus-chamfer', name: 'OriasPlus', label: 'Tambah Baru', category: 'aksi', categoryLabel: 'Aksi', usage: 'Membuat data, entitas, atau proyek baru' },
  { id: 'sliders', name: 'OriasSliders', label: 'Filter Presisi', category: 'aksi', categoryLabel: 'Aksi', usage: 'Pengaturan parameter & filter tabel' },
  { id: 'copy', name: 'OriasCopy', label: 'Salin Kode', category: 'aksi', categoryLabel: 'Aksi', usage: 'Menyalin token, cuplikan, atau ID entitas' },
  { id: 'download', name: 'OriasExport', label: 'Ekspor Berkas', category: 'aksi', categoryLabel: 'Aksi', usage: 'Unduh laporan CSV, token CSS, atau arsip' },
  { id: 'search', name: 'OriasSearch', label: 'Pencarian', category: 'aksi', categoryLabel: 'Aksi', usage: 'Kolom pencarian global & filter daftar' },
  { id: 'spark-prism', name: 'OriasPrism', label: 'Refraksi Gaya', category: 'aksi', categoryLabel: 'Aksi', usage: 'Tema, pratinjau tampilan, dan preset visual' },
  { id: 'chart-bar', name: 'OriasAnalytics', label: 'Analitik Batang', category: 'saas', categoryLabel: 'Data & SaaS', usage: 'Kartu metrik KPI & tren performa berkala' },
  { id: 'database', name: 'OriasVault', label: 'Penyimpanan Data', category: 'saas', categoryLabel: 'Data & SaaS', usage: 'Skema basis data, sinkronisasi, cadangan' },
  { id: 'users', name: 'OriasTeam', label: 'Anggota Tim', category: 'saas', categoryLabel: 'Data & SaaS', usage: 'Manajemen peran, kolaborator, akses SaaS' },
  { id: 'billing', name: 'OriasInvoice', label: 'Tagihan & Paket', category: 'saas', categoryLabel: 'Data & SaaS', usage: 'Langganan, faktur, dan batas kuota akun' },
  { id: 'shield', name: 'OriasShield', label: 'Keamanan Akses', category: 'saas', categoryLabel: 'Data & SaaS', usage: 'Otentikasi, audit izin, dan proteksi sesi' },
  { id: 'terminal', name: 'OriasApi', label: 'Integrasi API', category: 'saas', categoryLabel: 'Data & SaaS', usage: 'Webhook, kunci layanan, dokumentasi dev' },
  { id: 'check-bezel', name: 'OriasVerified', label: 'Terverifikasi', category: 'status', categoryLabel: 'Status', usage: 'Status berhasil, kontras lulus, tugas selesai' },
  { id: 'alert-chamfer', name: 'OriasWarning', label: 'Peringatan', category: 'status', categoryLabel: 'Status', usage: 'Perhatian kuota, validasi, atau risiko ringan' },
  { id: 'info-prism', name: 'OriasInfo', label: 'Informasi', category: 'status', categoryLabel: 'Status', usage: 'Catatan dokumentasi, panduan kontekstual' },
  { id: 'clock', name: 'OriasLatency', label: 'Durasi & Jadwal', category: 'status', categoryLabel: 'Status', usage: 'Jadwal tugas, riwayat aktivitas, metrik waktu' },
  { id: 'bell', name: 'OriasInbox', label: 'Aktivitas Masuk', category: 'status', categoryLabel: 'Status', usage: 'Notifikasi sistem yang dapat ditindaklanjuti' },
  { id: 'lock', name: 'OriasLock', label: 'Terkunci', category: 'status', categoryLabel: 'Status', usage: 'Akses terbatas, kolom baca-saja, enkripsi' },
];

export function filterIcons(
  icons: OriasIconMeta[],
  category: IconCategory,
  query: string
): OriasIconMeta[] {
  const normalized = query.trim().toLowerCase();
  return icons.filter((icon) => {
    const matchesCategory = category === 'all' || icon.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    return (
      icon.label.toLowerCase().includes(normalized) ||
      icon.name.toLowerCase().includes(normalized) ||
      icon.usage.toLowerCase().includes(normalized)
    );
  });
}

export type IconKineticType =
  | 'prism-snap'
  | 'vector-launch'
  | 'dial-sweep'
  | 'telemetry-surge'
  | 'seal-confirm';

export interface IconKineticProfile {
  type: IconKineticType;
  label: string;
  keyframe: string;
  durationMs: number;
  easing: string;
  description: string;
}

export const ICON_KINETIC_PROFILES: Record<IconKineticType, IconKineticProfile> = {
  'prism-snap': {
    type: 'prism-snap',
    label: 'Prism Snap',
    keyframe: 'orias-icon-prism-snap',
    durationMs: 420,
    easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
    description: 'Kunci rotasi kontra-sudut chamfer dengan cincin refraksi biru ice.',
  },
  'vector-launch': {
    type: 'vector-launch',
    label: 'Vector Launch',
    keyframe: 'orias-icon-vector-launch',
    durationMs: 400,
    easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
    description: 'Dorongan vektor diagonal cepat lalu kembali presisi ke titik asal.',
  },
  'dial-sweep': {
    type: 'dial-sweep',
    label: 'Dial Sweep',
    keyframe: 'orias-icon-dial-sweep',
    durationMs: 440,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    description: 'Ayunan mekanis ala kenop presisi horologi sebelum mengunci titik nol.',
  },
  'telemetry-surge': {
    type: 'telemetry-surge',
    label: 'Telemetry Surge',
    keyframe: 'orias-icon-telemetry-surge',
    durationMs: 420,
    easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
    description: 'Kompresi vertikal singkat diikuti lonjakan skala data yang stabil.',
  },
  'seal-confirm': {
    type: 'seal-confirm',
    label: 'Seal Confirm',
    keyframe: 'orias-icon-seal-confirm',
    durationMs: 460,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    description: 'Ketukan penguncian dua tahap dengan kilau reticle kuning sitrin.',
  },
};

const ICON_KINETIC_MAP: Record<string, IconKineticType> = {
  grid: 'prism-snap',
  layers: 'prism-snap',
  sidebar: 'prism-snap',
  command: 'prism-snap',
  'spark-prism': 'prism-snap',
  'palette-prism': 'prism-snap',
  'type-glyph': 'prism-snap',
  'form-input': 'prism-snap',
  menu: 'prism-snap',
  'arrow-chamfer': 'vector-launch',
  'plus-chamfer': 'vector-launch',
  copy: 'vector-launch',
  download: 'vector-launch',
  'cursor-click': 'vector-launch',
  play: 'vector-launch',
  'chevron-right': 'vector-launch',
  'chevron-left': 'vector-launch',
  'chevron-down': 'vector-launch',
  compass: 'dial-sweep',
  sliders: 'dial-sweep',
  search: 'dial-sweep',
  clock: 'dial-sweep',
  calendar: 'dial-sweep',
  reset: 'dial-sweep',
  swap: 'dial-sweep',
  'chart-bar': 'telemetry-surge',
  database: 'telemetry-surge',
  users: 'telemetry-surge',
  billing: 'telemetry-surge',
  terminal: 'telemetry-surge',
  'table-grid': 'telemetry-surge',
  sort: 'telemetry-surge',
  'check-bezel': 'seal-confirm',
  'alert-chamfer': 'seal-confirm',
  'info-prism': 'seal-confirm',
  bell: 'seal-confirm',
  shield: 'seal-confirm',
  lock: 'seal-confirm',
  'modal-prism': 'prism-snap',
  close: 'seal-confirm',
};

export function getIconKineticProfile(iconId: string): IconKineticProfile {
  const type = ICON_KINETIC_MAP[iconId] ?? 'prism-snap';
  return ICON_KINETIC_PROFILES[type];
}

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
