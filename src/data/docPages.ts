import { formatNavIndex, type PageSectionItem } from '@orias/ui';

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
  | 'calendar'
  | 'table'
  | 'security-scan'
  | 'metafisika';

export interface DocPageMeta {
  id: DocPageId;
  group: 'Pengantar' | 'Fondasi' | 'Komponen';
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
      'Paket loading halaman layar penuh (Astral Prism Orbit + aurora tepi) serta loading progress aksi Komet Prisma & cincin interaktif.',
    keywords: ['loading', 'spinner', 'progress', 'muat', 'proses', 'overlay', 'aurora', 'animasi'],
  },
  {
    id: 'charts',
    group: 'Komponen',
    title: 'Chart & Diagram',
    shortTitle: 'Chart',
    description:
      'Komponen visualisasi data bergaya kristal 4 warna Orias untuk dashboard & analitik: diagram area, batang grup/tumpuk, donat distribusi, sparkline, dan birth chart astrologi.',
    keywords: ['chart', 'diagram', 'grafik', 'dashboard', 'analitik', 'area', 'bar', 'batang', 'donat', 'donut', 'sparkline', 'astrology', 'astrologi', 'birthchart', 'birth chart', 'natal', 'zodiak'],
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
];

export const DOC_GROUPS: ('Pengantar' | 'Fondasi' | 'Komponen')[] = [
  'Pengantar',
  'Fondasi',
  'Komponen',
];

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
  table: 'table-grid',
  'security-scan': 'shield',
  metafisika: 'spark-magic',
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
