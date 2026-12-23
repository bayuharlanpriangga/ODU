import { formatNavIndex, type PageSectionItem } from '@orias/ui';

export type DocPageId =
  | 'overview'
  | 'templates'
  | 'colors'
  | 'typography'
  | 'icons'
  | 'backgrounds'
  | 'effect'
  | 'motion'
  | 'buttons'
  | 'cards'
  | 'avatar-tag'
  | 'skins'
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
  | 'spinner'
  | 'table'
  | 'security-scan'
  | 'metaphysics'
  | 'typology';

export interface DocPageMeta {
  id: DocPageId;
  group: 'Overview' | 'Templates' | 'Foundations' | 'Components';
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
    group: 'Overview',
    title: 'Home',
    shortTitle: 'Home',
    description:
      'Template halaman utama khas ekosistem Orias (Astral Atelier): hero asimetris 60/40, kanvas grid kristal, preset tema proyek, dan bento ritmis siap pakai.',
    keywords: ['home', 'overview', 'beranda', 'ringkasan', 'instalasi', 'panduan', 'saas', 'mulai'],
  },
  {
    id: 'templates',
    group: 'Templates',
    title: 'Template Pages',
    shortTitle: 'Templates',
    description:
      'Kumpulan template halaman siap pakai khas Orias — Crystal Gatehouse Login (`OriasLoginLayout`), Personality Test (`OriasPersonalityTest`), Cross-Ecosystem Profile (`OriasProfileLayout`), serta Astral Command Deck (`OriasDashboardLayout`).',
    keywords: ['template', 'templates', 'halaman template', 'login', 'masuk', 'daftar', 'auth', 'autentikasi', 'maskot', 'portal', 'kunci', 'gerbang', 'mbti', 'tes kepribadian', 'personality', 'kuis', 'quiz', 'likert', 'neraca', 'kompas', 'ramuan', 'profil', 'profile', 'banner', 'skin', 'cover', 'bio', 'dashboard', 'analitik', 'command', 'kpi', 'akuntansi', 'habit'],
  },
  {
    id: 'colors',
    group: 'Foundations',
    title: 'Color System',
    shortTitle: 'Colors',
    description:
      'Token komponen warna Putih Perak, Biru Ice, Ungu Royal, dan Kuning Cerah dengan pemetaan peran semantik serta kalkulator kontras WCAG 2.1.',
    keywords: ['color', 'colors', 'warna', 'palet', 'ungu', 'biru ice', 'kuning cerah', 'putih perak', 'kontras', 'wcag', 'scrollbar', 'gradien'],
  },
  {
    id: 'typography',
    group: 'Foundations',
    title: 'Typography & Scale',
    shortTitle: 'Typography',
    description:
      'Pasangan huruf 2+1 Bricolage Grotesque, Plus Jakarta Sans, dan JetBrains Mono tabular untuk antarmuka web berkepadatan tinggi.',
    keywords: ['typography', 'tipografi', 'font', 'huruf', 'skala', 'heading', 'tabular', 'mono'],
  },
  {
    id: 'icons',
    group: 'Foundations',
    title: 'Iconography',
    shortTitle: 'Icons',
    description:
      'Pustaka ikon Astral Crystal Offset & 27 ikon Astrologi (Planet, North/South Node, Chiron, Lilith, Fortune, serta 12 Tanda Zodiak berwarna elemen).',
    keywords: ['icon', 'icons', 'ikon', 'svg', 'duotone', 'astral', 'simbol', 'grafis', 'animasi', 'astrology', 'astrologi', 'planet', 'zodiak', 'aries', 'leo', 'mercury', 'chiron', 'lilith', 'fortune', 'north node'],
  },
  {
    id: 'backgrounds',
    group: 'Foundations',
    title: 'Backgrounds',
    shortTitle: 'Backgrounds',
    description:
      'Koleksi 12 style latar belakang kristal Orias (`OriasBackground`) siap pakai: Aurora Prism, Constellation Grid, Starlight Drift, Meteor Shower, Astrolabe Rings, Prism Bokeh, Crystal Caustics, Arcane Rune Snow, Gravity Star Web, Levitation Shards, Firefly Cloudscape, dan Prism Mandala.',
    keywords: ['background', 'backgrounds', 'latar', 'latar belakang', 'canvas', 'aurora', 'grid', 'constellation', 'starlight', 'meteor', 'astrolabe', 'bokeh', 'caustics', 'rune', 'snow', 'gravity', 'web', 'shards', 'levitation', 'firefly', 'cloudscape', 'mandala', 'twilight', 'wallpaper'],
  },
  {
    id: 'effect',
    group: 'Foundations',
    title: 'Effects',
    shortTitle: 'Effects',
    description:
      'Koleksi efek interaksi 60fps & audio sintetis Orias: Click (6 style partikel + 4 suara klik), Cursor (6 style trail kursor), dan Typing (4 style percikan pengetikan + 3 suara tuts).',
    keywords: ['effect', 'effects', 'efek', 'click', 'klik', 'suara', 'sound', 'audio', 'cursor', 'kursor', 'trail', 'typing', 'ketik', 'keyboard', 'partikel', 'starlight', 'ripple', 'rune', 'shards', 'comet', 'aurora', 'orbit', 'caret'],
  },
  {
    id: 'motion',
    group: 'Foundations',
    title: 'Motion',
    shortTitle: 'Motion',
    description:
      '6 primitif motion khas Orias (zero-dependency GPU & spring physics): Portal Reveal, Levitate 3D Magnetic Tilt, Spell Stagger, Alchemical Number odometer, Whisper Text mantra, serta Presence mount/exit.',
    keywords: ['motion', 'animasi', 'animation', 'portal', 'reveal', 'levitate', 'tilt', '3d', 'magnetic', 'stagger', 'radial', 'number', 'counter', 'odometer', 'whisper', 'text', 'decode', 'rune', 'presence', 'exit', 'spring'],
  },
  {
    id: 'buttons',
    group: 'Components',
    title: 'Buttons',
    shortTitle: 'Buttons',
    description:
      'Ruang uji tombol kristal kenyal 3D, sakelar toggle bintang prisma, tombol radio kristal, dan checkbox kristal lengkap dengan animasi klik.',
    keywords: ['button', 'buttons', 'tombol', 'toggle', 'radio', 'checkbox', 'centang', 'cta', 'aksi', 'animasi', 'loading', 'disabled'],
  },
  {
    id: 'cards',
    group: 'Components',
    title: 'Cards',
    shortTitle: 'Cards',
    description:
      'Arsitektur kartu prisma melayang, paket 8 kartu dashboard modular (Stat, Overview, Quota, Breakdown, Top List, Activity, Module, Checklist), kartu produk e-commerce, kartu artikel Grimoire (`OriasArticleCard`), serta Accordion, Carousel, Timeline & Kanban.',
    keywords: ['card', 'cards', 'kartu', 'dashboard', 'stat', 'overview', 'quota', 'breakdown', 'toplist', 'leaderboard', 'activity', 'module', 'checklist', 'onboarding', 'surface', 'permukaan', 'kpi', 'product', 'produk', 'prisma', 'article', 'artikel', 'wiki', 'ensiklopedia', 'accordion', 'collapsible', 'lipat', 'faq', 'referensi'],
  },
  {
    id: 'avatar-tag',
    group: 'Components',
    title: 'Avatar, Tag & Badge',
    shortTitle: 'Avatar & Badge',
    description:
      'Komponen profil OriasAvatar & OriasAvatarGroup, chip filter interaktif OriasTag (Charm, Bookmark, Stamp, Jelly 3D), serta 7 lencana sculpted unik OriasBadge (Cloud, Sprout, Shield, Bolt, Crown, Seal, Radar) & OriasCounterBadge.',
    keywords: ['avatar', 'profil', 'profile', 'user', 'group', 'status', 'online', 'tag', 'chip', 'badge', 'awan', 'cloud', 'sprout', 'shield', 'bolt', 'crown', 'seal', 'radar', 'counter', 'notifikasi', 'label', 'filter'],
  },
  {
    id: 'skins',
    group: 'Components',
    title: 'Skins',
    shortTitle: 'Skins',
    description:
      'Koleksi kosmetik 1 paket bergaya magis-playful Orias: 20 Avatar Border (`OriasAvatarFrame`), 20 Profile Banner (`OriasProfileBanner`), 20 Profile Transition (`OriasProfileEffect`), 20 Name Skin (`OriasNameSkin`), dan 20 Chat Bubble (`OriasChatBubbleSkin`).',
    keywords: ['skin', 'skins', 'border avatar', 'avatar border', 'banner', 'transisi', 'efek profil', 'skin nama', 'name skin', 'nama', 'bubble chat', 'chat bubble', 'chat skin', 'frame', 'bingkai', 'decoration', 'orbit', 'astrolabe', 'grimoire', 'solstice', 'eclipse', 'monarch', 'glacier', 'champion', 'vanguard', 'geode', 'sylvan', 'sakura', 'ignis', 'tide', 'volt', 'neko', 'seraph', 'nimbus', 'imp', 'arcade'],
  },
  {
    id: 'navigation',
    group: 'Components',
    title: 'Navigation',
    shortTitle: 'Navigation',
    description:
      'Pola navigasi aplikasi SaaS: desktop sidebar komet, dock & laci mobile, paginasi kristal, tahapan alur kerja, serta search bar kristal mengembang.',
    keywords: ['navigation', 'navigasi', 'navbar', 'sidebar', 'mobile', 'stepper', 'tahapan', 'pagination', 'paginasi', 'menu', 'search', 'searchbar', 'search bar', 'pencarian'],
  },
  {
    id: 'tabs',
    group: 'Components',
    title: 'Tabs',
    shortTitle: 'Tabs',
    description:
      'Gaya tab prisma magis dengan animasi Chromatic Slingshot 3-kanal, transisi panel searah, serta pemanggil tab tongkat sihir dan partikel bintang.',
    keywords: ['tab', 'tabs', 'segmen', 'slingshot', 'animasi', 'tongkat sihir', 'partikel', 'magic'],
  },
  {
    id: 'dropdown',
    group: 'Components',
    title: 'Dropdown',
    shortTitle: 'Dropdown',
    description:
      'Gaya dropdown kristal melayang dengan tepi gradien 4 warna, bintang sitrin aktif, animasi spring pop & kaskade pilihan, serta dukungan keyboard.',
    keywords: ['dropdown', 'select', 'menu', 'popover', 'pilihan', 'animasi', 'combobox'],
  },
  {
    id: 'forms',
    group: 'Components',
    title: 'Forms & Input',
    shortTitle: 'Forms',
    description:
      'Kolom teks fokus prisma 4 warna, kotak pencarian, dropdown pilihan, dan validasi aksesibel.',
    keywords: ['form', 'forms', 'formulir', 'input', 'validasi'],
  },
  {
    id: 'bars',
    group: 'Components',
    title: 'Bars',
    shortTitle: 'Bars',
    description:
      'Koleksi komponen bar & track magis Orias: Range Slider kristal berputar (`OriasSlider` & `OriasRangeSlider`), Scroll Bar prisma melayang (`OriasScrollBar`), dan Reading Progress Bar komet bintang (`OriasReadingProgressBar`).',
    keywords: ['bar', 'bars', 'slider', 'range', 'range slider', 'scrollbar', 'scroll bar', 'reading progress', 'progress baca', 'komet', 'konstelasi', 'track'],
  },
  {
    id: 'modal',
    group: 'Components',
    title: 'Modal & Dialog',
    shortTitle: 'Modal',
    description:
      'Dialog kristal melayang bergaya magis & playful (Modal, Guide Book 3D Grimoire), panel geser Drawer / Bottom Sheet (`OriasDrawer`), Tooltip (`OriasTooltip`), Popover (`OriasPopover`), Atelier Panel (`OriasAtelierPanel`), serta Floating AI Chat Bubble BYOK (`OriasAiChatBubble`).',
    keywords: ['modal', 'dialog', 'drawer', 'sheet', 'side sheet', 'bottom sheet', 'panel geser', 'popup', 'konfirmasi', 'ekspor', 'overlay', 'tutup', 'tooltip', 'hint', 'petunjuk', 'popover', 'grimoire', 'guide book', 'panel', 'kustomisasi', 'atelier', 'picker', 'suasana', 'tema', 'ai', 'chat', 'bubble', 'floating', 'byok', 'api key', 'gemini', 'openai', 'claude', 'anthropic', 'groq', 'deepseek', 'openrouter', 'provider'],
  },
  {
    id: 'notifications',
    group: 'Components',
    title: 'Notifications',
    shortTitle: 'Notifications',
    description:
      'Komponen umpan balik Toast mengambang dengan progres prisma, Banner status 4 varian, serta Empty State berilustrasi kristal (`OriasEmptyState`) untuk kondisi data kosong, pencarian nihil, offline, atau galat.',
    keywords: ['notification', 'notifications', 'notifikasi', 'toast', 'banner', 'alert', 'peringatan', 'sukses', 'info', 'status', 'empty', 'empty state', 'kosong', 'offline', 'error', 'galat', 'inbox'],
  },
  {
    id: 'loading',
    group: 'Components',
    title: 'Loading',
    shortTitle: 'Loading',
    description:
      'Paket loading halaman layar penuh (Astral Prism Orbit + aurora tepi), loading progress aksi Komet Prisma & cincin interaktif, serta placeholder shimmer Skeleton (`OriasSkeleton` & `OriasSkeletonCard`).',
    keywords: ['loading', 'spinner', 'progress', 'skeleton', 'shimmer', 'placeholder', 'muat', 'proses', 'overlay', 'aurora', 'animasi'],
  },
  {
    id: 'charts',
    group: 'Components',
    title: 'Charts & Diagrams',
    shortTitle: 'Charts',
    description:
      'Komponen visualisasi data & statistik bergaya kristal 4 warna Orias: diagram area, bar, donut, sparkline, birth chart astrologi, bodygraph human design, histogram + kurva normal, box plot + outlier, scatter regresi, correlation heatmap, dan Q-Q plot normalitas.',
    keywords: ['chart', 'charts', 'diagram', 'grafik', 'dashboard', 'analitik', 'statistik', 'spss', 'area', 'bar', 'batang', 'donat', 'donut', 'sparkline', 'astrology', 'astrologi', 'birthchart', 'human design', 'bodygraph', 'gate', 'channel', 'center', 'generator', 'projector', 'manifestor', 'reflector', 'histogram', 'normal', 'boxplot', 'box plot', 'outlier', 'scatter', 'regresi', 'heatmap', 'korelasi', 'qqplot', 'qq plot', 'normalitas'],
  },
  {
    id: 'calendar',
    group: 'Components',
    title: 'Calendar & Time',
    shortTitle: 'Calendar',
    description:
      'Komponen kalender kristal 4 warna Orias, DatePicker mengambang, serta pemilih waktu bergaya Celestial Chrono-Dial (OriasTimeDial & OriasTimePicker) dengan fase langit hidup.',
    keywords: ['calendar', 'kalender', 'tanggal', 'date', 'datepicker', 'rentang', 'range', 'jadwal', 'agenda', 'time', 'waktu', 'timepicker', 'jam', 'menit', 'chrono', 'dial'],
  },
  {
    id: 'timer',
    group: 'Components',
    title: 'Timer & Pomodoro',
    shortTitle: 'Timer',
    description:
      'Model timer & Pomodoro serbaguna (`useOriasTimer` & `OriasTimer`) untuk web timer maupun habit tracker dengan 8 style magis ikonik: Hourglass, Flip Clock 3D, Time Slice, Comet Orbit, Potion Tube, Magic Candle, Zen Digital, dan Star Matrix.',
    keywords: ['timer', 'pomodoro', 'countdown', 'stopwatch', 'habit', 'fokus', 'hourglass', 'jam pasir', 'flip clock', 'time slice', 'irisan waktu', 'time timer', 'orbit', 'potion', 'ramuan', 'candle', 'lilin', 'zen', 'matrix'],
  },
  {
    id: 'spinner',
    group: 'Components',
    title: 'Spinner',
    shortTitle: 'Spinner',
    description:
      'Komponen pengacak pilihan & spinner interaktif Orias (`useOriasSpinner` & `OriasSpinner`) dengan 6 style animasi penuh partikel energi: Crystal Wheel, Arcane Gachapon, Mystic Card Draw, Lucky Reel, Crystal Vortex Draw, dan Oracle Coin & Cube.',
    keywords: ['spinner', 'undian', 'wheel', 'roda', 'acak', 'random', 'picker', 'gacha', 'gachapon', 'kartu', 'slot', 'reel', 'vortex', 'dadu', 'koin', 'coin', 'cube', 'arisan', 'doorprize'],
  },
  {
    id: 'table',
    group: 'Components',
    title: 'Table',
    shortTitle: 'Table',
    description:
      'Komponen tabel data bergaya buku kristal fantasi 4 warna (OriasTable & OriasTableBadge): sorting, pencarian, seleksi baris, densitas, shimmer loading, dan paginasi terintegrasi.',
    keywords: ['table', 'tabel', 'data', 'grid', 'sort', 'sorting', 'filter', 'daftar', 'baris', 'kolom', 'ledger'],
  },
  {
    id: 'security-scan',
    group: 'Components',
    title: 'Security & Scan',
    shortTitle: 'Security',
    description:
      'Komponen pemindai kasir Barcode/QRIS (OriasScanFrame) dengan bingkai laser prisma 4 warna dan layar enkripsi PIN keuangan (OriasPinPad) dengan bintang kristal serta keypad 3D anti-intip.',
    keywords: ['security', 'keamanan', 'scan', 'scanner', 'kasir', 'pos', 'barcode', 'qr', 'qris', 'pin', 'enkripsi', 'keuangan', 'brankas', 'vault', 'keypad'],
  },
  {
    id: 'metaphysics',
    group: 'Components',
    title: 'Metaphysics',
    shortTitle: 'Metaphysics',
    description:
      'Pustaka lengkap aset metafisika bergaya magis-playful Orias: 78 kartu Tarot (Tarot Major & Tarot Minor), 20 Tzolkin Nawal & 5 Tzolkin Castle, serta 22 simbol Hanzi BaZi 5 Elemen (`OriasBaziArtwork`).',
    keywords: ['metaphysics', 'metafisika', 'tarot', 'major', 'mayor', 'minor', 'arcana', 'pentacles', 'swords', 'cups', 'wands', 'tzolkin', 'nawal', 'castle', 'bazi', 'hanzi', 'wu xing', 'stems', 'branches', 'wood', 'fire', 'earth', 'metal', 'water', 'red', 'white', 'blue', 'yellow', 'green', 'eagle', 'serpent', 'maya'],
  },
  {
    id: 'typology',
    group: 'Components',
    title: 'Typology',
    shortTitle: 'Typology',
    description:
      'Pustaka lengkap 16 karakter vektor interaktif MBTI (`OriasMbtiStage` & `OriasMbtiArtwork`) dengan animasi skeletal halus 60fps, ekspresi khas, serta kostum terkelompok 4 warna (Purple Analyst, Green Diplomat, Blue Sentinel, Yellow Explorer).',
    keywords: ['typology', 'tipologi', 'mbti', 'karakter', 'character', 'vektor', 'svg', 'animasi', 'analyst', 'diplomat', 'sentinel', 'explorer', 'intj', 'intp', 'entj', 'entp', 'infj', 'infp', 'enfj', 'enfp', 'istj', 'isfj', 'estj', 'esfj', 'istp', 'isfp', 'estp', 'esfp', 'kepribadian'],
  },
];

export const DOC_GROUPS: ('Overview' | 'Templates' | 'Foundations' | 'Components')[] = [
  'Overview',
  'Templates',
  'Foundations',
  'Components',
];

export const DOC_PAGE_ICON_MAP: Record<DocPageId, string> = {
  overview: 'home',
  templates: 'layout-template',
  colors: 'palette',
  typography: 'type-glyph',
  icons: 'shapes',
  backgrounds: 'wallpaper',
  effect: 'wand',
  motion: 'spark-prism',
  buttons: 'cursor-click',
  cards: 'cards-stack',
  'avatar-tag': 'badge-user',
  skins: 'crown',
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
  timer: 'timer',
  spinner: 'lucky-wheel',
  table: 'table-grid',
  'security-scan': 'shield',
  metaphysics: 'magic-orb',
  typology: 'persona-masks',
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
      subtitle: 'Jump to section on active page',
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
    'export ekspor token css tailwind json download unduh'.includes(normalized) ||
    normalized.includes('export') ||
    normalized.includes('ekspor') ||
    normalized.includes('token');

  const actionItems: CommandPaletteItem[] = exportMatches
    ? [
        {
          kind: 'action',
          id: 'action-export',
          title: 'Export Design Tokens (CSS / Tailwind / JSON)',
          subtitle: 'Open Orias design system token export modal',
          badge: 'CMD',
        },
      ]
    : [];

  return [...pageItems, ...sectionItems, ...actionItems];
}
