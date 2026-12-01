import { formatNavIndex, type PageSectionItem } from '@orias/ui';

export type DocPageId =
  | 'overview'
  | 'templates'
  | 'colors'
  | 'typography'
  | 'icons'
  | 'backgrounds'
  | 'efek'
  | 'buttons'
  | 'cards'
  | 'navigation'
  | 'tabs'
  | 'dropdown'
  | 'forms'
  | 'bars'
  | 'modal'
  | 'notifications'
  | 'loading'
  | 'charts'
  | 'calendar'
  | 'timer'
  | 'undian'
  | 'table'
  | 'security-scan'
  | 'metafisika'
  | 'tipologi';

export interface DocPageMeta {
  id: DocPageId;
  group: 'Pengantar' | 'Template' | 'Fondasi' | 'Komponen';
  title: string;
  shortTitle: string;
  description: string;
  keywords: string[];
}

export interface CommandPaletteItem {
  kind: 'page' | 'section' | 'action';
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  pageId?: DocPageId;
  sectionId?: string;
}

export const DOC_PAGES: DocPageMeta[] = [
  {
    id: 'overview',
    group: 'Pengantar',
    title: 'Home',
    shortTitle: 'Home',
    description:
      'Template halaman utama khas ekosistem Orias (Astral Atelier): hero asimetris 60/40, kanvas grid kristal, preset tema proyek, dan bento ritmis siap pakai.',
    keywords: ['home', 'beranda', 'ringkasan', 'instalasi', 'panduan', 'saas', 'mulai'],
  },
  {
    id: 'templates',
    group: 'Template',
    title: 'Halaman Template',
    shortTitle: 'Template',
    description:
      'Kumpulan template halaman & interaksi siap pakai khas Orias — Crystal Gatehouse Login (trio maskot Lumi, Noctis, Mochi) serta Input & Transisi Tes Kepribadian (`OriasPersonalityTest`) dengan 3 gaya input unik (Neraca Kristal, Kompas Astral, Ramuan Sihir) dan transisi selesai 60fps.',
    keywords: ['template', 'halaman template', 'login', 'masuk', 'daftar', 'auth', 'autentikasi', 'maskot', 'portal', 'kunci', 'gerbang', 'mbti', 'tes kepribadian', 'personality', 'kuis', 'quiz', 'likert', 'neraca', 'kompas', 'ramuan'],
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
      'Pustaka ikon Astral Crystal Offset & 27 ikon Astrologi (Planet, North/South Node, Chiron, Lilith, Fortune, serta 12 Tanda Zodiak berwarna elemen).',
    keywords: ['ikon', 'icon', 'svg', 'duotone', 'astral', 'simbol', 'grafis', 'animasi', 'astrologi', 'planet', 'zodiak', 'aries', 'leo', 'mercury', 'chiron', 'lilith', 'fortune', 'north node'],
  },
  {
    id: 'backgrounds',
    group: 'Fondasi',
    title: 'Background',
    shortTitle: 'Background',
    description:
      'Koleksi 12 style latar belakang kristal Orias (`OriasBackground`) siap pakai: Aurora Prism, Constellation Grid, Starlight Drift, Meteor Shower, Astrolabe Rings, Prism Bokeh, Crystal Caustics, Arcane Rune Snow, Gravity Star Web, Levitation Shards, Firefly Cloudscape, dan Prism Mandala.',
    keywords: ['background', 'latar', 'latar belakang', 'canvas', 'aurora', 'grid', 'constellation', 'starlight', 'meteor', 'astrolabe', 'bokeh', 'caustics', 'rune', 'snow', 'gravity', 'web', 'shards', 'levitation', 'firefly', 'cloudscape', 'mandala', 'twilight', 'wallpaper'],
  },
  {
    id: 'efek',
    group: 'Fondasi',
    title: 'Efek',
    shortTitle: 'Efek',
    description:
      'Koleksi efek interaksi 60fps & audio sintetis Orias: Click (6 style partikel + 4 suara klik), Cursor (6 style trail kursor), dan Ketik (4 style percikan pengetikan + 3 suara tuts).',
    keywords: ['efek', 'click', 'klik', 'suara', 'sound', 'audio', 'cursor', 'kursor', 'trail', 'ketik', 'typing', 'keyboard', 'partikel', 'starlight', 'ripple', 'rune', 'shards', 'comet', 'aurora', 'orbit', 'caret'],
  },
  {
    id: 'buttons',
    group: 'Komponen',
    title: 'Tombol',
    shortTitle: 'Tombol',
    description:
      'Ruang uji tombol kristal kenyal 3D, sakelar toggle bintang prisma, tombol radio kristal, dan checkbox kristal lengkap dengan animasi klik.',
    keywords: ['tombol', 'button', 'toggle', 'radio', 'checkbox', 'centang', 'cta', 'aksi', 'animasi', 'loading', 'disabled'],
  },
  {
    id: 'cards',
    group: 'Komponen',
    title: 'Kartu',
    shortTitle: 'Kartu',
    description:
      'Arsitektur kartu prisma melayang, kartu metrik KPI tabular, kartu paket SaaS, dan kartu produk e-commerce dengan kanvas upload.',
    keywords: ['kartu', 'card', 'surface', 'permukaan', 'kpi', 'produk', 'pricing', 'prisma'],
  },
  {
    id: 'navigation',
    group: 'Komponen',
    title: 'Navigasi',
    shortTitle: 'Navigasi',
    description:
      'Pola navigasi aplikasi SaaS: desktop sidebar komet, dock & laci mobile, paginasi kristal, tahapan alur kerja, serta search bar kristal mengembang.',
    keywords: ['navigasi', 'navbar', 'sidebar', 'mobile', 'stepper', 'tahapan', 'paginasi', 'menu', 'search', 'searchbar', 'search bar', 'pencarian'],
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
      'Kolom teks fokus prisma 4 warna, kotak pencarian, dropdown pilihan, dan validasi aksesibel.',
    keywords: ['form', 'formulir', 'input', 'validasi'],
  },
  {
    id: 'bars',
    group: 'Komponen',
    title: 'Bar',
    shortTitle: 'Bar',
    description:
      'Koleksi komponen bar & track magis Orias: Range Slider kristal berputar (`OriasSlider` & `OriasRangeSlider`), Scroll Bar prisma melayang (`OriasScrollArea`), dan Reading Progress Bar komet bintang (`OriasReadingProgressBar`).',
    keywords: ['bar', 'slider', 'range', 'range slider', 'scrollbar', 'scroll bar', 'scroll area', 'reading progress', 'progress baca', 'komet', 'konstelasi', 'track'],
  },
  {
    id: 'modal',
    group: 'Komponen',
    title: 'Modal & Dialog',
    shortTitle: 'Modal',
    description:
      'Dialog kristal melayang bergaya magis & playful (Modal Biasa, Buku Panduan 3D Grimoire), gelembung petunjuk Tooltip kristal (`OriasTooltip`), serta Panel Kustomisasi terpadu (`OriasAtelierPanel`) untuk mengganti Background & Efek Klik langsung di antarmuka.',
    keywords: ['modal', 'dialog', 'popup', 'konfirmasi', 'ekspor', 'overlay', 'tutup', 'tooltip', 'hint', 'petunjuk', 'popover', 'grimoire', 'panel', 'kustomisasi', 'atelier', 'picker', 'suasana', 'tema'],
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
      'Paket loading halaman layar penuh (Astral Prism Orbit + aurora tepi) serta loading progress aksi Komet Prisma & cincin interaktif.',
    keywords: ['loading', 'spinner', 'progress', 'muat', 'proses', 'overlay', 'aurora', 'animasi'],
  },
  {
    id: 'charts',
    group: 'Komponen',
    title: 'Chart & Diagram',
    shortTitle: 'Chart',
    description:
      'Komponen visualisasi data & statistik bergaya kristal 4 warna Orias: diagram area, batang, donat, sparkline, birth chart astrologi, histogram + kurva normal, box plot + outlier, scatter regresi, correlation heatmap, dan Q-Q plot normalitas.',
    keywords: ['chart', 'diagram', 'grafik', 'dashboard', 'analitik', 'statistik', 'spss', 'area', 'bar', 'batang', 'donat', 'donut', 'sparkline', 'astrology', 'astrologi', 'birthchart', 'histogram', 'normal', 'boxplot', 'box plot', 'outlier', 'scatter', 'regresi', 'heatmap', 'korelasi', 'qqplot', 'qq plot', 'normalitas'],
  },
  {
    id: 'calendar',
    group: 'Komponen',
    title: 'Kalender & Waktu',
    shortTitle: 'Kalender & Waktu',
    description:
      'Komponen kalender kristal 4 warna Orias, DatePicker mengambang, serta pemilih waktu bergaya Celestial Chrono-Dial (OriasTimeDial & OriasTimePicker) dengan fase langit hidup.',
    keywords: ['kalender', 'calendar', 'tanggal', 'date', 'datepicker', 'rentang', 'range', 'jadwal', 'agenda', 'waktu', 'time', 'timepicker', 'jam', 'menit', 'chrono', 'dial'],
  },
  {
    id: 'timer',
    group: 'Komponen',
    title: 'Timer & Pomodoro',
    shortTitle: 'Timer',
    description:
      'Model timer & Pomodoro serbaguna (`useOriasTimer` & `OriasTimer`) untuk web timer maupun habit tracker dengan 8 style magis ikonik: Jam Pasir, Flip Clock 3D, Irisan Waktu, Orbit Komet, Tabung Ramuan, Lilin Sihir, Zen Digital, dan Matriks Bintang.',
    keywords: ['timer', 'pomodoro', 'countdown', 'stopwatch', 'habit', 'fokus', 'jam pasir', 'hourglass', 'flip clock', 'irisan waktu', 'time timer', 'orbit', 'ramuan', 'potion', 'lilin', 'candle', 'zen', 'matrix'],
  },
  {
    id: 'undian',
    group: 'Komponen',
    title: 'Undian',
    shortTitle: 'Undian',
    description:
      'Komponen pengacak pilihan & spinner interaktif Orias (`useOriasUndian` & `OriasUndian`) dengan 6 style animasi penuh partikel energi: Crystal Wheel, Arcane Gachapon, Mystic Card Draw, Lucky Reel, Crystal Vortex Draw, dan Oracle Coin & Cube.',
    keywords: ['undian', 'spinner', 'wheel', 'roda', 'acak', 'random', 'picker', 'gacha', 'gachapon', 'kartu', 'slot', 'reel', 'vortex', 'dadu', 'koin', 'coin', 'cube', 'arisan', 'doorprize'],
  },
  {
    id: 'table',
    group: 'Komponen',
    title: 'Tabel',
    shortTitle: 'Tabel',
    description:
      'Komponen tabel data bergaya buku kristal fantasi 4 warna (OriasTable & OriasTableBadge): sorting, pencarian, seleksi baris, densitas, shimmer loading, dan paginasi terintegrasi.',
    keywords: ['tabel', 'table', 'data', 'grid', 'sort', 'sorting', 'filter', 'daftar', 'baris', 'kolom', 'ledger'],
  },
  {
    id: 'security-scan',
    group: 'Komponen',
    title: 'Keamanan & Scan',
    shortTitle: 'Keamanan & Scan',
    description:
      'Komponen pemindai kasir Barcode/QRIS (OriasScanFrame) dengan bingkai laser prisma 4 warna dan layar enkripsi PIN keuangan (OriasPinPad) dengan bintang kristal serta keypad 3D anti-intip.',
    keywords: ['keamanan', 'security', 'scan', 'scanner', 'kasir', 'pos', 'barcode', 'qr', 'qris', 'pin', 'enkripsi', 'keuangan', 'brankas', 'vault', 'keypad'],
  },
  {
    id: 'metafisika',
    group: 'Komponen',
    title: 'Metafisika',
    shortTitle: 'Metafisika',
    description:
      'Pustaka lengkap aset metafisika bergaya magis-playful Orias: 78 kartu Tarot (Tarot Mayor & Tarot Minor) serta 20 Tzolkin Nawal (4 warna) dan 5 Tzolkin Castle (5 warna).',
    keywords: ['metafisika', 'tarot', 'mayor', 'minor', 'arcana', 'pentacles', 'swords', 'cups', 'wands', 'tzolkin', 'nawal', 'castle', 'red', 'white', 'blue', 'yellow', 'green', 'eagle', 'serpent', 'maya'],
  },
  {
    id: 'tipologi',
    group: 'Komponen',
    title: 'Tipologi',
    shortTitle: 'Tipologi',
    description:
      'Pustaka lengkap 16 karakter vektor interaktif MBTI (`OriasMbtiStage` & `OriasMbtiArtwork`) dengan animasi skeletal halus 60fps, ekspresi khas, serta kostum terkelompok 4 warna (Ungu Analyst, Hijau Diplomat, Biru Sentinel, Kuning Explorer).',
    keywords: ['tipologi', 'mbti', 'karakter', 'character', 'vektor', 'svg', 'animasi', 'analyst', 'diplomat', 'sentinel', 'explorer', 'intj', 'intp', 'entj', 'entp', 'infj', 'infp', 'enfj', 'enfp', 'istj', 'isfj', 'estj', 'esfj', 'istp', 'isfp', 'estp', 'esfp', 'kepribadian'],
  },
];

export const DOC_GROUPS: ('Pengantar' | 'Template' | 'Fondasi' | 'Komponen')[] = [
  'Pengantar',
  'Template',
  'Fondasi',
  'Komponen',
];

export const DOC_PAGE_ICON_MAP: Record<DocPageId, string> = {
  overview: 'grid',
  templates: 'wand',
  colors: 'palette-prism',
  typography: 'type-glyph',
  icons: 'spark-prism',
  backgrounds: 'layers',
  efek: 'spark-magic',
  buttons: 'cursor-click',
  cards: 'layers',
  navigation: 'sidebar',
  tabs: 'tabs-prism',
  dropdown: 'dropdown-prism',
  forms: 'form-input',
  bars: 'sliders',
  modal: 'modal-prism',
  notifications: 'bell',
  loading: 'loader',
  charts: 'chart-bar',
  calendar: 'calendar',
  timer: 'clock',
  undian: 'compass',
  table: 'table-grid',
  'security-scan': 'shield',
  metafisika: 'spark-magic',
  tipologi: 'spark-prism',
};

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

export function getPagesInGroup(group: DocPageMeta['group']): DocPageMeta[] {
  return DOC_PAGES.filter((page) => page.group === group);
}

export function getPageIndexMap(): Record<DocPageId, string> {
  return Object.fromEntries(
    DOC_PAGES.map((page, index) => [page.id, formatNavIndex(index)])
  ) as Record<DocPageId, string>;
}

export function filterCommandItems(
  query: string,
  sections: PageSectionItem[]
): CommandPaletteItem[] {
  const normalized = query.trim().toLowerCase();
  const indexMap = getPageIndexMap();

  const sectionItems: CommandPaletteItem[] = sections
    .filter((sec) => !normalized || sec.label.toLowerCase().includes(normalized))
    .map((sec, idx) => ({
      kind: 'section',
      id: `section-${sec.id}`,
      title: sec.label,
      subtitle: 'Lompat ke bagian di halaman aktif',
      badge: `§${formatNavIndex(idx)}`,
      sectionId: sec.id,
    }));

  const pageItems: CommandPaletteItem[] = searchDocPages(query).map((page) => ({
    kind: 'page',
    id: `page-${page.id}`,
    title: page.title,
    subtitle: `${page.group} · ${page.description}`,
    badge: indexMap[page.id],
    pageId: page.id,
  }));

  const exportMatches =
    !normalized ||
    'ekspor token css tailwind json unduh'.includes(normalized) ||
    normalized.includes('ekspor') ||
    normalized.includes('token');

  const actionItems: CommandPaletteItem[] = exportMatches
    ? [
        {
          kind: 'action',
          id: 'action-export',
          title: 'Ekspor Token Desain (CSS / Tailwind / JSON)',
          subtitle: 'Buka modal ekspor token sistem Orias',
          badge: 'CMD',
        },
      ]
    : [];

  return [...pageItems, ...sectionItems, ...actionItems];
}
