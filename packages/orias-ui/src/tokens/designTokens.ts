export type DocPageId =
  | 'overview'
  | 'colors'
  | 'typography'
  | 'icons'
  | 'buttons'
  | 'cards'
  | 'navigation'
  | 'tabs'
  | 'dropdown'
  | 'forms'
  | 'modal'
  | 'notifications'
  | 'loading'
  | 'charts'
  | 'calendar';

export interface DocPageMeta {
  id: DocPageId;
  group: 'Pengantar' | 'Fondasi' | 'Komponen';
  title: string;
  shortTitle: string;
  description: string;
  keywords: string[];
}

export const DOC_PAGES: DocPageMeta[] = [
  {
    id: 'overview',
    group: 'Pengantar',
    title: 'Home',
    shortTitle: 'Home',
    description:
      'Prinsip arsitektur magis & playful Orias, panduan pemasangan token, dan peta dokumentasi lengkap untuk seluruh produk SaaS Anda.',
    keywords: ['home', 'beranda', 'ringkasan', 'instalasi', 'panduan', 'saas', 'mulai'],
  },
  {
    id: 'colors',
    group: 'Fondasi',
    title: 'Sistem Warna',
    shortTitle: 'Warna',
    description:
      'Token komponen warna Putih Perak, Biru Ice, Ungu Royal, dan Kuning Cerah dengan pemetaan peran semantik serta kalkulator kontras WCAG 2.1.',
    keywords: ['warna', 'palet', 'ungu', 'biru ice', 'kuning cerah', 'putih perak', 'kontras', 'wcag', 'scrollbar', 'gradien'],
  },
  {
    id: 'typography',
    group: 'Fondasi',
    title: 'Tipografi & Skala',
    shortTitle: 'Tipografi',
    description:
      'Pasangan huruf 2+1 Bricolage Grotesque, Plus Jakarta Sans, dan JetBrains Mono tabular untuk antarmuka web berkepadatan tinggi.',
    keywords: ['tipografi', 'font', 'huruf', 'skala', 'heading', 'tabular', 'mono'],
  },
  {
    id: 'icons',
    group: 'Fondasi',
    title: 'Ikonografi',
    shortTitle: 'Ikon',
    description:
      'Pustaka ikon Astral Crystal Offset bergaya magis & playful lengkap dengan animasi klik interaktif dan salin kode SVG/JSX.',
    keywords: ['ikon', 'icon', 'svg', 'duotone', 'astral', 'simbol', 'grafis', 'animasi'],
  },
  {
    id: 'buttons',
    group: 'Komponen',
    title: 'Tombol',
    shortTitle: 'Tombol',
    description:
      'Konfigurator tombol kristal kenyal 3D, varian warna primer/biru ice/kuning cerah/garis luar, animasi klik bintang, serta status muat dan nonaktif.',
    keywords: ['tombol', 'button', 'cta', 'aksi', 'animasi', 'loading', 'disabled'],
  },
  {
    id: 'cards',
    group: 'Komponen',
    title: 'Kartu',
    shortTitle: 'Kartu',
    description:
      'Arsitektur kartu prisma melayang, kartu metrik KPI tabular, kartu paket SaaS, animasi kilau sudut, dan uji kompatibilitas latar.',
    keywords: ['kartu', 'card', 'surface', 'permukaan', 'kpi', 'pricing', 'prisma'],
  },
  {
    id: 'navigation',
    group: 'Komponen',
    title: 'Navigasi',
    shortTitle: 'Navigasi',
    description:
      'Pola navigasi aplikasi SaaS: bilah atas switch navigation, sidebar komet meluncur, tahapan alur kerja, dan paginasi interaktif.',
    keywords: ['navigasi', 'navbar', 'sidebar', 'breadcrumb', 'stepper', 'paginasi', 'menu'],
  },
  {
    id: 'tabs',
    group: 'Komponen',
    title: 'Tab',
    shortTitle: 'Tab',
    description:
      'Gaya tab prisma magis dengan animasi Chromatic Slingshot 3-kanal, transisi panel searah, serta pemanggil tab tongkat sihir dan partikel bintang.',
    keywords: ['tab', 'tabs', 'segmen', 'slingshot', 'animasi', 'tongkat sihir', 'partikel'],
  },
  {
    id: 'dropdown',
    group: 'Komponen',
    title: 'Dropdown',
    shortTitle: 'Dropdown',
    description:
      'Gaya dropdown kristal melayang dengan tepi gradien 4 warna, bintang sitrin aktif, animasi spring pop & kaskade pilihan, serta dukungan keyboard.',
    keywords: ['dropdown', 'select', 'menu', 'popover', 'pilihan', 'animasi', 'combobox'],
  },
  {
    id: 'forms',
    group: 'Komponen',
    title: 'Formulir & Input',
    shortTitle: 'Formulir & Input',
    description:
      'Kolom teks fokus prisma 4 warna, kotak pencarian, sakelar toggle bintang, kotak centang, radio kristal, dan validasi aksesibel.',
    keywords: ['form', 'formulir', 'input', 'toggle', 'switch', 'checkbox', 'radio', 'validasi'],
  },
  {
    id: 'modal',
    group: 'Komponen',
    title: 'Modal & Dialog',
    shortTitle: 'Modal',
    description:
      'Dialog kristal melayang bergaya magis & playful dengan tepi gradien 4 warna, animasi pegas masuk, dialog konfirmasi, dan modal ekspor.',
    keywords: ['modal', 'dialog', 'popup', 'konfirmasi', 'ekspor', 'overlay', 'tutup'],
  },
  {
    id: 'notifications',
    group: 'Komponen',
    title: 'Notifikasi',
    shortTitle: 'Notifikasi',
    description:
      'Komponen umpan balik Toast mengambang dengan progres prisma dan Banner status 4 varian untuk komunikasi sistem yang jernih.',
    keywords: ['notifikasi', 'toast', 'banner', 'alert', 'peringatan', 'sukses', 'info', 'status'],
  },
  {
    id: 'loading',
    group: 'Komponen',
    title: 'Loading',
    shortTitle: 'Loading',
    description:
      'Paket loading layar penuh tanpa kartu: Spinner Orbit Prisma Astral di tengah layar dipadukan dengan aurora gradien lembut di keempat sisi layar.',
    keywords: ['loading', 'spinner', 'muat', 'proses', 'overlay', 'aurora', 'animasi'],
  },
  {
    id: 'charts',
    group: 'Komponen',
    title: 'Chart & Diagram',
    shortTitle: 'Chart',
    description:
      'Komponen visualisasi data bergaya kristal 4 warna Orias untuk dashboard & analitik: diagram area, batang grup/tumpuk, donat distribusi, dan sparkline.',
    keywords: ['chart', 'diagram', 'grafik', 'dashboard', 'analitik', 'area', 'bar', 'batang', 'donat', 'donut', 'sparkline'],
  },
  {
    id: 'calendar',
    group: 'Komponen',
    title: 'Kalender',
    shortTitle: 'Kalender',
    description:
      'Komponen kalender kristal 4 warna Orias & DatePicker mengambang: pilihan tanggal tunggal, rentang pita Biru Ice, pemilih bulan/tahun cepat, penanda agenda, dan pintasan dashboard.',
    keywords: ['kalender', 'calendar', 'tanggal', 'date', 'datepicker', 'rentang', 'range', 'jadwal', 'agenda'],
  },
];

export const DOC_GROUPS: ('Pengantar' | 'Fondasi' | 'Komponen')[] = [
  'Pengantar',
  'Fondasi',
  'Komponen',
];

export function searchDocPages(query: string): DocPageMeta[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return DOC_PAGES;
  return DOC_PAGES.filter(
    (page) =>
      page.title.toLowerCase().includes(normalized) ||
      page.description.toLowerCase().includes(normalized) ||
      page.group.toLowerCase().includes(normalized) ||
      page.keywords.some((kw) => kw.toLowerCase().includes(normalized))
  );
}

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

/* ---------------- ICONOGRAPHY CATALOG ---------------- */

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

export const DOC_PAGE_ICON_MAP: Record<DocPageId, string> = {
  overview: 'grid',
  colors: 'palette-prism',
  typography: 'type-glyph',
  icons: 'spark-prism',
  buttons: 'cursor-click',
  cards: 'layers',
  navigation: 'sidebar',
  tabs: 'tabs-prism',
  dropdown: 'dropdown-prism',
  forms: 'form-input',
  modal: 'modal-prism',
  notifications: 'bell',
  loading: 'loader',
  charts: 'chart-bar',
  calendar: 'calendar',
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

/* ---------------- FORM VALIDATION ---------------- */

export interface DemoFormInput {
  projectName: string;
  email: string;
  scope: string;
}

export interface DemoFormErrors {
  projectName?: string;
  email?: string;
}

export function validateDemoForm(input: DemoFormInput): {
  isValid: boolean;
  errors: DemoFormErrors;
} {
  const errors: DemoFormErrors = {};

  if (!input.projectName.trim() || input.projectName.trim().length < 3) {
    errors.projectName = 'Nama ruang kerja minimal 3 karakter.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim()) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Format email belum valid (contoh: tim@domain.id).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/* ---------------- EXPORT GENERATORS ---------------- */

export function generateCssVariables(): string {
  const lines = [
    '/* Orias SaaS Design System — CSS Custom Properties */',
    ':root {',
    '  /* Tipografi */',
    '  --font-display: "Bricolage Grotesque", sans-serif;',
    '  --font-sans: "Plus Jakarta Sans", sans-serif;',
    '  --font-mono: "JetBrains Mono", monospace;',
    '',
  ];

  for (const family of COLOR_FAMILIES) {
    lines.push(`  /* ${family.title} (${family.allocation}) */`);
    for (const token of family.tokens) {
      lines.push(`  ${token.cssVar}: ${token.hex};`);
    }
    lines.push('');
  }

  lines.push('  /* Kurva Animasi (Motion) */');
  for (const motion of MOTION_TOKENS) {
    lines.push(`  ${motion.cssVar}: ${motion.curve};`);
  }

  lines.push('');
  lines.push('  /* Geometri Khas Chamfer */');
  lines.push(
    '  --orias-chamfer-sm: polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 0 100%);'
  );
  lines.push(
    '  --orias-chamfer-md: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%);'
  );
  lines.push(
    '  --orias-chamfer-lg: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%);'
  );
  lines.push('');
  lines.push('  /* Scrollbar Gradien Gabungan Palet */');
  lines.push('  --orias-scrollbar-track: #E9ECF2;');
  lines.push(
    '  --orias-scrollbar-gradient-y: linear-gradient(180deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%);'
  );
  lines.push(
    '  --orias-scrollbar-gradient-x: linear-gradient(90deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%);'
  );
  lines.push('}');
  lines.push('');
  lines.push(SCROLLBAR_CSS_SNIPPET);
  lines.push('');
  lines.push(ACTIVE_HIGHLIGHT_CSS_SNIPPET);
  return lines.join('\n');
}

export const SCROLLBAR_CSS_SNIPPET = `/* Orias Gradient Scrollbar */
::-webkit-scrollbar { width: 12px; height: 12px; }
::-webkit-scrollbar-track {
  background: linear-gradient(180deg, #F4F5F8 0%, #E9ECF2 100%);
  border-left: 1px solid #D4DBE6;
}
::-webkit-scrollbar-thumb {
  background: linear-gradient(
    180deg,
    #5227CC 0%, #49A6F2 46%,
    #93D2FF 72%, #FFD426 100%
  );
  border: 2px solid #E9ECF2;
  border-radius: 3px;
}`;

export const ACTIVE_HIGHLIGHT_CSS_SNIPPET = `/* Orias Palette-Gradient Active Navigation & Tab Highlight */
.orias-nav-active,
.orias-tab-active {
  position: relative;
  color: #1A1429;
  border: 1px solid transparent;
  background-image:
    linear-gradient(96deg, #EFEAFE 0%, #E5F4FF 48%, #FFFFFF 72%, #FFF8D4 100%),
    linear-gradient(90deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%);
  background-origin: border-box;
  background-clip: padding-box, border-box;
}
.orias-nav-active::before {
  content: "";
  position: absolute;
  left: -1px; top: -1px; bottom: -1px; width: 3.5px;
  background: linear-gradient(180deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%);
}
.orias-tab-active::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0; height: 2.5px;
  background: linear-gradient(90deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%);
}`;

export function generateTailwindTheme(): string {
  const lines = [
    '/* Orias SaaS Design System — Tailwind CSS v4 @theme */',
    '@theme {',
    '  --font-display: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;',
    '  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;',
    '  --font-mono: "JetBrains Mono", ui-monospace, monospace;',
    '',
  ];

  for (const token of ALL_COLOR_TOKENS) {
    lines.push(`  ${token.cssVar}: ${token.hex};`);
  }

  lines.push('');
  for (const motion of MOTION_TOKENS) {
    lines.push(`  ${motion.cssVar}: ${motion.curve};`);
  }

  lines.push('}');
  return lines.join('\n');
}

export function generateJsonTokens(): string {
  const payload = {
    system: 'Orias SaaS Design System',
    aesthetic: 'Presisi Bezel Perak & Chamfer 45°',
    typography: {
      display: 'Bricolage Grotesque',
      body: 'Plus Jakarta Sans',
      mono: 'JetBrains Mono',
    },
    colors: Object.fromEntries(
      COLOR_FAMILIES.map((fam) => [
        fam.id,
        Object.fromEntries(fam.tokens.map((t) => [t.id, t.hex])),
      ])
    ),
    motion: Object.fromEntries(
      MOTION_TOKENS.map((m) => [
        m.id,
        { curve: m.curve, durationMs: m.durationMs },
      ])
    ),
  };
  return JSON.stringify(payload, null, 2);
}
