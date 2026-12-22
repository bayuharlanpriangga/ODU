export type IconDomainCategory =
  | 'navigasi'
  | 'aksi'
  | 'magis'
  | 'sosial'
  | 'keuangan'
  | 'produktivitas'
  | 'media'
  | 'sistem'
  | 'keamanan';

export type IconCategory = 'all' | IconDomainCategory;

export interface OriasIconCategoryMeta {
  id: IconDomainCategory;
  label: string;
}

export const ICON_DOMAIN_CATEGORIES: readonly OriasIconCategoryMeta[] = [
  { id: 'navigasi', label: 'Navigation' },
  { id: 'aksi', label: 'Action' },
  { id: 'magis', label: 'Magic' },
  { id: 'sosial', label: 'Social' },
  { id: 'keuangan', label: 'Finance' },
  { id: 'produktivitas', label: 'Productivity' },
  { id: 'media', label: 'Media' },
  { id: 'sistem', label: 'System' },
  { id: 'keamanan', label: 'Security' },
] as const;

export interface OriasIconMeta {
  id: string;
  name: string;
  label: string;
  category: IconDomainCategory;
  categoryLabel: string;
  usage: string;
  motionNote: string;
}

export const ICON_CATALOG: OriasIconMeta[] = [
  /* ==================== 1. NAVIGASI (18) ==================== */
  { id: 'home', name: 'OriasHome', label: 'Beranda', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Halaman utama, portal beranda, navigasi inti', motionNote: 'Atap terangkat halus & pintu emas terbuka dari ambang' },
  { id: 'grid', name: 'OriasGrid', label: 'Dasbor', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Ringkasan modul, tata letak kartu, menu utama', motionNote: 'Modul mengunci padat sambil permata kanan atas berputar 90°' },
  { id: 'compass', name: 'OriasCompass', label: 'Eksplorasi', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Jelajah modul, panduan awal, arah', motionNote: 'Jarum kompas berputar mencari utara lalu mengunci presisi' },
  { id: 'sidebar', name: 'OriasSidebar', label: 'Bilah Sisi', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Kontrol buka/tutup navigasi samping', motionNote: 'Panel samping meluncur masuk & baris konten aktif' },
  { id: 'menu', name: 'OriasMenu', label: 'Menu', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Tombol navigasi ringkas & drawer mobile', motionNote: 'Tiga kapsul menu meluncur berurutan dari kiri' },
  { id: 'layers', name: 'OriasLayers', label: 'Lapisan', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Fondasi sistem, elevasi, tumpukan layer', motionNote: 'Lapisan atas melayang naik diikuti tumpukan bawah' },
  { id: 'folder', name: 'OriasFolder', label: 'Folder', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Direktori proyek, grup berkas, koleksi', motionNote: 'Tab folder terangkat halus & dokumen emas mengintip' },
  { id: 'folder-open', name: 'OriasFolderOpen', label: 'Folder Terbuka', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Direktori aktif yang sedang dibuka', motionNote: 'Tutup depan folder membuka keluar dengan elastis' },
  { id: 'bookmark', name: 'OriasBookmark', label: 'Markah', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Simpan halaman, daftar baca, penanda', motionNote: 'Pita markah turun mengunci & bintang kecil muncul' },
  { id: 'map-pin', name: 'OriasMapPin', label: 'Lokasi', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Alamat, titik peta, lokasi profil', motionNote: 'Pin jatuh menancap lembut dengan titik inti bercahaya' },
  { id: 'globe', name: 'OriasGlobe', label: 'Globe', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Bahasa, situs publik, jangkauan global', motionNote: 'Bola dunia berotasi singkat dengan aksen meridian' },
  { id: 'link', name: 'OriasLink', label: 'Tautan', category: 'navigasi', categoryLabel: 'Navigation', usage: 'URL, koneksi antar halaman, referensi', motionNote: 'Dua mata rantai saling mendekat mengunci' },
  { id: 'arrow-chamfer', name: 'OriasArrowUpRight', label: 'Buka Tautan', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Tautan keluar & membuka detail halaman', motionNote: 'Panah diagonal meluncur ke kanan atas lalu settle' },
  { id: 'arrow-up', name: 'OriasArrowUp', label: 'Panah Atas', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Kembali ke atas, naik urutan, prioritas', motionNote: 'Kepala panah meluncur mantap ke atas' },
  { id: 'arrow-down', name: 'OriasArrowDown', label: 'Panah Bawah', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Gulir ke bawah, turun urutan, ekspansi', motionNote: 'Kepala panah meluncur mantap ke bawah' },
  { id: 'arrow-left', name: 'OriasArrowLeft', label: 'Panah Kiri', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Kembali, langkah sebelumnya, halaman lalu', motionNote: 'Panah meluncur presisi ke kiri' },
  { id: 'arrow-right', name: 'OriasArrowRight', label: 'Panah Kanan', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Lanjut, langkah berikutnya, mulai aksi', motionNote: 'Panah meluncur presisi ke kanan' },
  { id: 'chevron-down', name: 'OriasChevronDown', label: 'Dropdown', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Indikator dropdown, akordeon, daftar lipat', motionNote: 'Kapsul chevron turun ringan mengikuti arah buka' },
  { id: 'layout-template', name: 'OriasTemplate', label: 'Template', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Halaman template siap pakai & struktur bento', motionNote: 'Header emas & panel bento meluncur menyusun tata letak' },
  { id: 'tabs-prism', name: 'OriasTabsIcon', label: 'Tab', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Navigasi tab segmen & pergeseran panel', motionNote: 'Kapsul tab aktif meluncur mulus melintasi rel' },
  { id: 'dropdown-prism', name: 'OriasDropdownIcon', label: 'Menu Lipat', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Menu dropdown & pilihan mengambang', motionNote: 'Panel pilihan turun halus dari pemicu atas' },
  { id: 'modal-prism', name: 'OriasModalIcon', label: 'Modal', category: 'navigasi', categoryLabel: 'Navigation', usage: 'Dialog melayang, laci drawer, jendela popup', motionNote: 'Jendela dialog terangkat maju dengan kilau sudut' },

  /* ==================== 2. AKSI (18) ==================== */
  { id: 'plus-chamfer', name: 'OriasPlus', label: 'Tambah', category: 'aksi', categoryLabel: 'Action', usage: 'Membuat data, entitas, atau proyek baru', motionNote: 'Lencana berputar 90° saat simbol tambah mengunci' },
  { id: 'minus', name: 'OriasMinus', label: 'Kurang', category: 'aksi', categoryLabel: 'Action', usage: 'Kurangi jumlah, ciutkan panel, hapus item', motionNote: 'Kapsul mengecil ringan lalu mengunci stabil' },
  { id: 'close', name: 'OriasClose', label: 'Tutup', category: 'aksi', categoryLabel: 'Action', usage: 'Tutup modal, hapus tag, batalkan dialog', motionNote: 'Silang berputar halus 90° mengunci di tengah' },
  { id: 'check', name: 'OriasCheck', label: 'Centang', category: 'aksi', categoryLabel: 'Action', usage: 'Konfirmasi, simpan perubahan, selesai', motionNote: 'Garis centang tergores mulus di dalam lencana solid' },
  { id: 'edit', name: 'OriasEdit', label: 'Ubah', category: 'aksi', categoryLabel: 'Action', usage: 'Sunting profil, ubah teks, mode editor', motionNote: 'Pena mengayun menuliskan goresan garis aksen' },
  { id: 'trash', name: 'OriasTrash', label: 'Hapus', category: 'aksi', categoryLabel: 'Action', usage: 'Hapus data, bersihkan item, buang', motionNote: 'Tutup tempat sampah terbuka ke atas lalu menutup mantap' },
  { id: 'copy', name: 'OriasCopy', label: 'Salin', category: 'aksi', categoryLabel: 'Action', usage: 'Salin kode, tautan, atau API key', motionNote: 'Lembar salinan depan meluncur miring keluar' },
  { id: 'download', name: 'OriasDownload', label: 'Unduh', category: 'aksi', categoryLabel: 'Action', usage: 'Unduh berkas, ekspor CSV, simpan arsip', motionNote: 'Panah turun meluncur masuk ke baki unduhan' },
  { id: 'upload', name: 'OriasUpload', label: 'Unggah', category: 'aksi', categoryLabel: 'Action', usage: 'Unggah foto, impor dokumen, kirim berkas', motionNote: 'Panah naik meluncur keluar dari baki unggahan' },
  { id: 'share', name: 'OriasShare', label: 'Bagikan', category: 'aksi', categoryLabel: 'Action', usage: 'Bagikan profil, tautan, atau hasil', motionNote: 'Simpul jaringan berpendar melebar berurutan' },
  { id: 'send', name: 'OriasSend', label: 'Kirim', category: 'aksi', categoryLabel: 'Action', usage: 'Kirim pesan chat, submit form, publikasi', motionNote: 'Pesawat kertas meluncur ke kanan atas lalu settle' },
  { id: 'search', name: 'OriasSearch', label: 'Cari', category: 'aksi', categoryLabel: 'Action', usage: 'Pencarian global, temukan item, filter cepat', motionNote: 'Lensa kaca pembesar miring membidik lalu mengunci' },
  { id: 'sliders', name: 'OriasSliders', label: 'Kontrol', category: 'aksi', categoryLabel: 'Action', usage: 'Pengaturan parameter & equalizer kontrol', motionNote: 'Kenop geser bergerak ke posisi aktif berlawanan' },
  { id: 'filter', name: 'OriasFilter', label: 'Saring', category: 'aksi', categoryLabel: 'Action', usage: 'Filter tabel, kategori, dan hasil pencarian', motionNote: 'Corong filter turun halus & butir hasil muncul di bawah' },
  { id: 'refresh', name: 'OriasRefresh', label: 'Segarkan', category: 'aksi', categoryLabel: 'Action', usage: 'Muat ulang data, sinkronisasi, ulangi', motionNote: 'Panah lingkaran berputar mulus mengunci ulang' },
  { id: 'eye', name: 'OriasEye', label: 'Lihat', category: 'aksi', categoryLabel: 'Action', usage: 'Intip API key, pratinjau, tampilkan konten', motionNote: 'Pupil mata membesar fokus dengan kilau kornea' },
  { id: 'eye-off', name: 'OriasEyeOff', label: 'Sembunyi', category: 'aksi', categoryLabel: 'Action', usage: 'Sembunyikan sandi, privasi, mode rahasia', motionNote: 'Garis diagonal tergores mulus menutup pandangan' },
  { id: 'more-horizontal', name: 'OriasMore', label: 'Lainnya', category: 'aksi', categoryLabel: 'Action', usage: 'Menu aksi tambahan, opsi kartu, titik tiga', motionNote: 'Tiga titik opsi bergelombang berurutan kiri ke kanan' },
  { id: 'cursor-click', name: 'OriasCursorClick', label: 'Klik Tombol', category: 'aksi', categoryLabel: 'Action', usage: 'Interaksi tombol, CTA, dan aksi klik', motionNote: 'Kursor menekan mantap sambil percikan klik emas muncul' },
  { id: 'form-input', name: 'OriasFormInput', label: 'Input Teks', category: 'aksi', categoryLabel: 'Action', usage: 'Formulir isian, kolom teks, validasi input', motionNote: 'Garis label meluncur & kursor ketik emas menyala' },

  /* ==================== 3. MAGIS (20) ==================== */
  { id: 'spark-prism', name: 'OriasSparkAI', label: 'AI & Sihir', category: 'magis', categoryLabel: 'Magic', usage: 'Asisten AI, refraksi gaya, efek otomatis', motionNote: 'Prisma bintang mekar berotasi diikuti dua kilau samping' },
  { id: 'ai-bot', name: 'OriasAiBot', label: 'Bot AI', category: 'magis', categoryLabel: 'Magic', usage: 'Asisten AI, chatbot, agen cerdas', motionNote: 'Antena berpendar & dua mata bot berkedip aktif' },
  { id: 'wand', name: 'OriasWand', label: 'Tongkat Sihir', category: 'magis', categoryLabel: 'Magic', usage: 'Aksi otomatis, tab sihir, kustomisasi cepat', motionNote: 'Tongkat mengayun halus sambil bintang ujung mekar' },
  { id: 'brain', name: 'OriasBrain', label: 'Nalar AI', category: 'magis', categoryLabel: 'Magic', usage: 'Penalaran AI, model bahasa, wawasan pintar', motionNote: 'Dua belahan nalar menyala dengan simpul emas aktif' },
  { id: 'key', name: 'OriasKey', label: 'Kunci API', category: 'magis', categoryLabel: 'Magic', usage: 'BYOK API key, token akses, buka fitur', motionNote: 'Kunci berputar halus seperti membuka brankas' },
  { id: 'crystal', name: 'OriasCrystal', label: 'Kristal', category: 'magis', categoryLabel: 'Magic', usage: 'Token premium, mata uang ekosistem, skin', motionNote: 'Permata kristal terangkat dengan faset kilau emas' },
  { id: 'crown', name: 'OriasCrown', label: 'Mahkota', category: 'magis', categoryLabel: 'Magic', usage: 'Tier premium, juara, koleksi skin eksklusif', motionNote: 'Mahkota duduk mantap sambil 3 permata puncak bermunculan' },
  { id: 'flame', name: 'OriasFlame', label: 'Streak Api', category: 'magis', categoryLabel: 'Magic', usage: 'Streak habit harian, tren panas, energi', motionNote: 'Lidah api menyala naik elastis & inti bara emas muncul' },
  { id: 'bolt', name: 'OriasBolt', label: 'Kilat', category: 'magis', categoryLabel: 'Magic', usage: 'Aksi instan, tes cepat, boost performa', motionNote: 'Petir menyambar turun tajam dengan kilau instan' },
  { id: 'moon', name: 'OriasMoon', label: 'Bulan', category: 'magis', categoryLabel: 'Magic', usage: 'Mode malam, tema gelap, fase bulan', motionNote: 'Sabit bulan berayun lembut & bintang kecil muncul' },
  { id: 'sun', name: 'OriasSun', label: 'Matahari', category: 'magis', categoryLabel: 'Magic', usage: 'Mode terang, pagi hari, energi siang', motionNote: 'Inti surya mekar sambil sinar berputar singkat' },
  { id: 'stars', name: 'OriasStars', label: 'Rasi Bintang', category: 'magis', categoryLabel: 'Magic', usage: 'Efek spesial, pencapaian langka, koleksi', motionNote: 'Tiga bintang bermunculan berurutan membentuk rasi' },
  { id: 'magic-orb', name: 'OriasMagicOrb', label: 'Lentera Sihir', category: 'magis', categoryLabel: 'Magic', usage: 'Metafisika, ramalan tarot, bola kristal sihir', motionNote: 'Bola lentera sihir berpendar sambil bintang inti mekar' },
  { id: 'lucky-wheel', name: 'OriasLuckyWheel', label: 'Roda Undian', category: 'magis', categoryLabel: 'Magic', usage: 'Undian acak, spinner gacha, doorprize', motionNote: 'Roda undian berputar cepat & penunjuk emas mengunci hadiah' },
  { id: 'astrology', name: 'OriasAstrology', label: 'Astrology', category: 'magis', categoryLabel: 'Magic', usage: 'Ikon sistem universal Astrologi, roda zodiak & astrolab', motionNote: 'Cincin astrolab berputar presisi sambil bintang pusat & planet mengorbit' },
  { id: 'bazi', name: 'OriasBazi', label: 'BaZi', category: 'magis', categoryLabel: 'Magic', usage: 'Ikon sistem universal BaZi (Empat Pilar Takdir / Four Pillars)', motionNote: 'Empat pilar takdir mengunci stabil dengan mutiara puncak bercahaya' },
  { id: 'numerology', name: 'OriasNumerology', label: 'Numerology', category: 'magis', categoryLabel: 'Magic', usage: 'Ikon sistem universal Numerologi & geometri sakral Pythagoras', motionNote: 'Segitiga sakral menyala sambil tiga simpul angka & bintang inti muncul' },
  { id: 'human-design', name: 'OriasHumanDesign', label: 'Human Design', category: 'magis', categoryLabel: 'Magic', usage: 'Ikon sistem universal Human Design & peta energi BodyGraph', motionNote: 'Siluet BodyGraph mengunci padat & pusat G-Center berpendar emas' },
  { id: 'zi-wei-dou-shu', name: 'OriasZiWeiDouShu', label: 'Zi Wei Dou Shu', category: 'magis', categoryLabel: 'Magic', usage: 'Ikon sistem universal Zi Wei Dou Shu (Bintang Kaisar & 12 Istana)', motionNote: 'Bingkai istana langit mengunci & rasi Biduk Bintang Kaisar menyala' },
  { id: 'tzolkin', name: 'OriasTzolkin', label: "Tzolk'in", category: 'magis', categoryLabel: 'Magic', usage: "Ikon sistem universal kalender sakral Maya Tzolk'in (13×20)", motionNote: 'Batu surya Maya berputar mengunci sambil glif titik-batang menyala' },

  /* ==================== 4. SOSIAL (16) ==================== */
  { id: 'user', name: 'OriasUser', label: 'Profil', category: 'sosial', categoryLabel: 'Social', usage: 'Akun pribadi, avatar pengguna, info penulis', motionNote: 'Kepala & bahu profil naik mengunci dengan aksen kerah' },
  { id: 'users', name: 'OriasTeam', label: 'Tim', category: 'sosial', categoryLabel: 'Social', usage: 'Anggota tim, komunitas, pengikut bersama', motionNote: 'Anggota utama & rekan di samping muncul berurutan' },
  { id: 'user-plus', name: 'OriasUserPlus', label: 'Ikuti', category: 'sosial', categoryLabel: 'Social', usage: 'Tambah teman, ikuti profil, undang anggota', motionNote: 'Lencana tanda tambah emas bermunculan di samping profil' },
  { id: 'user-check', name: 'OriasUserCheck', label: 'Mengikuti', category: 'sosial', categoryLabel: 'Social', usage: 'Pengguna terverifikasi & status mengikuti', motionNote: 'Centang konfirmasi tergores di sisi profil' },
  { id: 'message-circle', name: 'OriasChat', label: 'Obrolan', category: 'sosial', categoryLabel: 'Social', usage: 'Bubble chat, pesan langsung, ruang diskusi', motionNote: 'Balon mengembang solid sambil 3 titik ketik bergelombang' },
  { id: 'mail', name: 'OriasMail', label: 'Surel', category: 'sosial', categoryLabel: 'Social', usage: 'Kotak masuk email, undangan, newsletter', motionNote: 'Tutup amplop membuka lembut & pesan emas mengintip' },
  { id: 'bell', name: 'OriasBell', label: 'Notifikasi', category: 'sosial', categoryLabel: 'Social', usage: 'Notifikasi masuk, pengingat quest, alarm', motionNote: 'Lonceng berayun pendulum, bandul ikut berayun & titik muncul' },
  { id: 'phone', name: 'OriasPhone', label: 'Telepon', category: 'sosial', categoryLabel: 'Social', usage: 'Kontak suara, panggilan dukungan, bantuan', motionNote: 'Gagang telepon bergetar halus dengan gelombang dering' },
  { id: 'at-sign', name: 'OriasMention', label: 'Sebutan', category: 'sosial', categoryLabel: 'Social', usage: 'Handle @username, mention tim, alamat', motionNote: 'Lingkar @ berputar singkat mengunci inti tengah' },
  { id: 'megaphone', name: 'OriasMegaphone', label: 'Pengumuman', category: 'sosial', categoryLabel: 'Social', usage: 'Siaran pembaruan, promo, pengumuman resmi', motionNote: 'Corong miring ke atas sambil gelombang suara memancar' },
  { id: 'heart', name: 'OriasHeart', label: 'Favorit', category: 'sosial', categoryLabel: 'Social', usage: 'Suka, koleksi tersimpan, apresiasi', motionNote: 'Detak jantung ganda organik dengan kilau lembut' },
  { id: 'thumbs-up', name: 'OriasThumbsUp', label: 'Suka', category: 'sosial', categoryLabel: 'Social', usage: 'Persetujuan, ulasan positif, voting naik', motionNote: 'Jempol terangkat miring mantap ke atas' },
  { id: 'thumbs-down', name: 'OriasThumbsDown', label: 'Kurang Suka', category: 'sosial', categoryLabel: 'Social', usage: 'Umpan balik koreksi, voting turun', motionNote: 'Jempol menunduk halus ke bawah' },
  { id: 'smile', name: 'OriasSmile', label: 'Reaksi', category: 'sosial', categoryLabel: 'Social', usage: 'Emoji reaksi, mood tracker, testimoni', motionNote: 'Wajah ceria mengembang sambil senyum tergores mulus' },
  { id: 'gift', name: 'OriasGift', label: 'Hadiah', category: 'sosial', categoryLabel: 'Social', usage: 'Bonus harian, redeem skin, hadiah referral', motionNote: 'Tutup kotak kado & pita emas melompat membuka ke atas' },
  { id: 'reply', name: 'OriasReply', label: 'Balas', category: 'sosial', categoryLabel: 'Social', usage: 'Balas komentar, kutip pesan, utas diskusi', motionNote: 'Panah lengkung meluncur memutar ke kiri' },
  { id: 'badge-user', name: 'OriasAvatarBadge', label: 'Avatar Badge', category: 'sosial', categoryLabel: 'Social', usage: 'Avatar pengguna berbingkai & lencana status', motionNote: 'Lencana bintang emas bermunculan di pojok avatar' },
  { id: 'persona-masks', name: 'OriasPersona', label: 'Tipologi', category: 'sosial', categoryLabel: 'Social', usage: 'Tes kepribadian, karakter MBTI, peran persona', motionNote: 'Dua topeng persona meluncur saling melengkapi' },

  /* ==================== 5. KEUANGAN (18) ==================== */
  { id: 'wallet', name: 'OriasWallet', label: 'Dompet', category: 'keuangan', categoryLabel: 'Finance', usage: 'Akuntansi, saldo kas, dompet digital', motionNote: 'Kartu emas meluncur keluar dari dompet & pengait terkunci' },
  { id: 'coins', name: 'OriasCoins', label: 'Koin', category: 'keuangan', categoryLabel: 'Finance', usage: 'Poin reward, saldo koin, tabungan', motionNote: 'Tumpukan koin emas jatuh menumpuk berurutan' },
  { id: 'billing', name: 'OriasInvoice', label: 'Tagihan', category: 'keuangan', categoryLabel: 'Finance', usage: 'Faktur, langganan paket, catatan kas', motionNote: 'Lembar tagihan terangkat & stempel lunas muncul' },
  { id: 'credit-card', name: 'OriasCard', label: 'Kartu Bayar', category: 'keuangan', categoryLabel: 'Finance', usage: 'Metode pembayaran, debit/kredit, checkout', motionNote: 'Kartu meluncur miring dengan chip emas berkilau' },
  { id: 'receipt', name: 'OriasReceipt', label: 'Struk', category: 'keuangan', categoryLabel: 'Finance', usage: 'Bukti transaksi, pengeluaran harian, nota', motionNote: 'Kertas struk bergerigi meluncur turun keluar' },
  { id: 'chart-bar', name: 'OriasAnalytics', label: 'Analitik', category: 'keuangan', categoryLabel: 'Finance', usage: 'KPI ekosistem, grafik batang, laporan', motionNote: 'Tiga pilar grafik tumbuh berurutan diikuti kilau puncak' },
  { id: 'trending-up', name: 'OriasTrendUp', label: 'Tren Naik', category: 'keuangan', categoryLabel: 'Finance', usage: 'Pertumbuhan pemasukan, performa naik', motionNote: 'Kurva grafik tergores naik menuju puncak panah' },
  { id: 'trending-down', name: 'OriasTrendDown', label: 'Tren Turun', category: 'keuangan', categoryLabel: 'Finance', usage: 'Penurunan biaya, evaluasi performa', motionNote: 'Kurva grafik tergores turun menuju panah bawah' },
  { id: 'pie-chart', name: 'OriasPieChart', label: 'Proporsi', category: 'keuangan', categoryLabel: 'Finance', usage: 'Alokasi anggaran, pangsa kategori', motionNote: 'Irisan kue kuadran atas meluncur lepas keluar' },
  { id: 'percent', name: 'OriasPercent', label: 'Diskon', category: 'keuangan', categoryLabel: 'Finance', usage: 'Persentase rasio, promo diskon, bunga', motionNote: 'Garis miring tergores & dua lingkaran persen pop' },
  { id: 'shopping-bag', name: 'OriasBag', label: 'Tas Belanja', category: 'keuangan', categoryLabel: 'Finance', usage: 'Toko skin, belanja produk, pesanan', motionNote: 'Tali tas terangkat ringan seolah ditenteng' },
  { id: 'cart', name: 'OriasCart', label: 'Keranjang', category: 'keuangan', categoryLabel: 'Finance', usage: 'Keranjang checkout e-commerce', motionNote: 'Keranjang meluncur maju ke kanan dengan rem pegas' },
  { id: 'store', name: 'OriasStore', label: 'Toko', category: 'keuangan', categoryLabel: 'Finance', usage: 'Marketplace, etalase, gerai resmi', motionNote: 'Kanopi toko memantul lembut & pintu terbuka' },
  { id: 'tag', name: 'OriasTag', label: 'Label Harga', category: 'keuangan', categoryLabel: 'Finance', usage: 'Harga, kategori produk, kupon promo', motionNote: 'Label berayun ringan pada lubang tali gantungan' },
  { id: 'package', name: 'OriasPackage', label: 'Paket', category: 'keuangan', categoryLabel: 'Finance', usage: 'Bundel produk, inventaris, kiriman', motionNote: 'Kotak 3D jatuh mendarat dengan segel pita emas' },
  { id: 'truck', name: 'OriasTruck', label: 'Pengiriman', category: 'keuangan', categoryLabel: 'Finance', usage: 'Status kurir, logistik, pelacakan paket', motionNote: 'Truk meluncur ke kanan dengan roda berputar mantap' },
  { id: 'ticket', name: 'OriasTicket', label: 'Voucher', category: 'keuangan', categoryLabel: 'Finance', usage: 'Kupon tukar, tiket acara, redeem kode', motionNote: 'Tiket miring ringan sambil bintang voucher muncul' },
  { id: 'qr-code', name: 'OriasQrCode', label: 'Kode QR', category: 'keuangan', categoryLabel: 'Finance', usage: 'Pembayaran QRIS, pindai tautan, tiket', motionNote: 'Tiga kotak sudut & titik pindai emas menyala' },

  /* ==================== 6. PRODUKTIVITAS (18) ==================== */
  { id: 'book-open', name: 'OriasGrimoire', label: 'Belajar', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Modul belajar, dokumentasi, grimoire', motionNote: 'Halaman terbuka melebar sambil pita pembatas turun' },
  { id: 'graduation-cap', name: 'OriasAcademy', label: 'Akademi', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Kelulusan modul, sertifikat, kursus', motionNote: 'Topi toga terangkat merayakan dengan rumbai berayun' },
  { id: 'target', name: 'OriasTarget', label: 'Target', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Sasaran habit, tujuan mingguan, fokus', motionNote: 'Lingkaran fokus mengunci tepat pada titik tengah emas' },
  { id: 'trophy', name: 'OriasTrophy', label: 'Trofi', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Rekor terbaik, juara leaderboard, quest', motionNote: 'Piala terangkat bangga diikuti bintang kemenangan' },
  { id: 'award', name: 'OriasAward', label: 'Lencana', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Pencapaian milestone, gelar profil', motionNote: 'Medali berputar halus & pita bawah turun terbuka' },
  { id: 'checklist', name: 'OriasChecklist', label: 'Daftar Tugas', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Habit harian, to-do list, daftar periksa', motionNote: 'Centang tergores & baris tugas selesai berurutan' },
  { id: 'calendar', name: 'OriasCalendar', label: 'Kalender', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Jadwal bulanan, pemilih tanggal, agenda', motionNote: 'Header kalender mengunci & titik tanggal aktif muncul' },
  { id: 'calendar-check', name: 'OriasCalendarCheck', label: 'Jadwal Tuntas', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Habit harian selesai, kehadiran penuh', motionNote: 'Centang emas tergores rapi di tengah kalender' },
  { id: 'clock', name: 'OriasClock', label: 'Waktu', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Riwayat aktivitas, durasi, jadwal', motionNote: 'Jarum jam berputar presisi mengunci pukul tepat' },
  { id: 'timer', name: 'OriasTimer', label: 'Stopwatch', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Fokus Pomodoro, hitung mundur quest', motionNote: 'Tombol atas ditekan turun & jarum stopwatch bergerak' },
  { id: 'rocket', name: 'OriasRocket', label: 'Peluncuran', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Mulai proyek, naik level, mode sprint', motionNote: 'Roket meluncur diagonal ke kanan atas dengan api ekor' },
  { id: 'note', name: 'OriasNote', label: 'Catatan', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Jurnal harian, catatan belajar, memo', motionNote: 'Sudut lipatan kertas membuka & baris catatan muncul' },
  { id: 'flag', name: 'OriasFlag', label: 'Milestone', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Penanda prioritas, capaian tahap, lapor', motionNote: 'Bendera berkibar meluncur dari tiang ke kanan' },
  { id: 'lightbulb', name: 'OriasIdea', label: 'Ide', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Tips belajar, inspirasi, solusi cerdas', motionNote: 'Bohlam menyala hangat diikuti tiga sinar atas' },
  { id: 'puzzle', name: 'OriasPuzzle', label: 'Plugin', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Ekstensi, integrasi ekosistem, kuis logika', motionNote: 'Keping puzzle miring mengunci masuk ke posisinya' },
  { id: 'hourglass', name: 'OriasHourglass', label: 'Batas Waktu', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Countdown quest, tenggat waktu, antrean', motionNote: 'Jam pasir berayun miring sambil butir emas turun' },
  { id: 'repeat', name: 'OriasRepeat', label: 'Rutinitas', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Habit berulang, siklus daily/weekly', motionNote: 'Dua panah siklus berputar sinkron mengunci' },
  { id: 'medal', name: 'OriasMedal', label: 'Medali', category: 'produktivitas', categoryLabel: 'Productivity', usage: 'Peringkat 1-3, penghargaan konsistensi', motionNote: 'Medali berayun lembut dengan bintang tengah berkilau' },

  /* ==================== 7. MEDIA (14) ==================== */
  { id: 'image', name: 'OriasImage', label: 'Gambar', category: 'media', categoryLabel: 'Media', usage: 'Galeri foto, banner, unggah gambar', motionNote: 'Matahari emas terbit di balik puncak gunung' },
  { id: 'video', name: 'OriasVideo', label: 'Video', category: 'media', categoryLabel: 'Media', usage: 'Kursus video, rekaman, panggilan video', motionNote: 'Lensa proyektor meluncur keluar siap merekam' },
  { id: 'music', name: 'OriasMusic', label: 'Musik', category: 'media', categoryLabel: 'Media', usage: 'Audio fokus, efek suara, daftar putar', motionNote: 'Not balok memantul ritmis mengikuti ketukan' },
  { id: 'play', name: 'OriasPlay', label: 'Putar', category: 'media', categoryLabel: 'Media', usage: 'Mulai video, putar animasi, mulai timer', motionNote: 'Segitiga putar meluncur mantap ke kanan' },
  { id: 'pause', name: 'OriasPause', label: 'Jeda', category: 'media', categoryLabel: 'Media', usage: 'Jeda pemutaran, hentikan timer sementara', motionNote: 'Dua batang jeda mengunci sejajar berurutan' },
  { id: 'mic', name: 'OriasMic', label: 'Mikrofon', category: 'media', categoryLabel: 'Media', usage: 'Input suara AI, rekaman, obrolan suara', motionNote: 'Kapsul mikrofon terangkat dengan indikator aktif' },
  { id: 'volume', name: 'OriasVolume', label: 'Suara', category: 'media', categoryLabel: 'Media', usage: 'Volume audio, efek suara klik Orias', motionNote: 'Dua gelombang suara memancar keluar berurutan' },
  { id: 'volume-mute', name: 'OriasMute', label: 'Bisu', category: 'media', categoryLabel: 'Media', usage: 'Matikan suara, mode hening', motionNote: 'Tanda silang tergores di samping speaker' },
  { id: 'camera', name: 'OriasCamera', label: 'Kamera', category: 'media', categoryLabel: 'Media', usage: 'Ambil foto profil, pindai dokumen', motionNote: 'Lensa kamera mengunci fokus & kilat flash berkedip' },
  { id: 'headphones', name: 'OriasHeadphones', label: 'Audio', category: 'media', categoryLabel: 'Media', usage: 'Podcast, musik belajar, dukungan audio', motionNote: 'Bantalan telinga memantul lembut ke dalam' },
  { id: 'file-text', name: 'OriasDocument', label: 'Dokumen', category: 'media', categoryLabel: 'Media', usage: 'Artikel, PDF, catatan dokumentasi', motionNote: 'Sudut kertas melipat rapi & baris teks muncul' },
  { id: 'palette', name: 'OriasPalette', label: 'Palet Warna', category: 'media', categoryLabel: 'Media', usage: 'Tema tampilan, kustomisasi warna, desain', motionNote: 'Palet berputar lembut dengan titik cat warna pop' },
  { id: 'paperclip', name: 'OriasAttach', label: 'Lampiran', category: 'media', categoryLabel: 'Media', usage: 'Lampirkan berkas di chat atau formulir', motionNote: 'Klip kertas meluncur turun menjepit dokumen' },
  { id: 'scissors', name: 'OriasScissors', label: 'Potong', category: 'media', categoryLabel: 'Media', usage: 'Potong teks, crop gambar, editor cepat', motionNote: 'Bilah gunting mengayun memotong presisi' },
  { id: 'type-glyph', name: 'OriasTypography', label: 'Tipografi', category: 'media', categoryLabel: 'Media', usage: 'Skala huruf, font display, gaya teks', motionNote: 'Palang huruf membuka & aksen alas emas mengunci' },
  { id: 'shapes', name: 'OriasShapes', label: 'Geometri', category: 'media', categoryLabel: 'Media', usage: 'Pustaka ikon, aset vektor, bentuk dasar', motionNote: 'Keempat bentuk geometri mengunci sambil bintang mekar' },
  { id: 'wallpaper', name: 'OriasWallpaper', label: 'Latar Kanvas', category: 'media', categoryLabel: 'Media', usage: 'Background aurora, tema wallpaper, kanvas', motionNote: 'Gelombang aurora & bintang langit berkilau di kanvas' },
  { id: 'cards-stack', name: 'OriasCardsStack', label: 'Tumpuk Kartu', category: 'media', categoryLabel: 'Media', usage: 'Komponen kartu, dek konten, accordion', motionNote: 'Kartu belakang mengembang miring keluar seperti dek' },

  /* ==================== 8. SISTEM (16) ==================== */
  { id: 'code', name: 'OriasCode', label: 'Kode', category: 'sistem', categoryLabel: 'System', usage: 'Cuplikan kode, mode developer, inspeksi', motionNote: 'Kurung sudut kiri & kanan membuka melebar' },
  { id: 'terminal', name: 'OriasApi', label: 'Terminal', category: 'sistem', categoryLabel: 'System', usage: 'CLI, webhook, integrasi API developer', motionNote: 'Prompt panah meluncur & kursor garis bawah berkedip' },
  { id: 'database', name: 'OriasVault', label: 'Basis Data', category: 'sistem', categoryLabel: 'System', usage: 'Penyimpanan data, sinkronisasi, cadangan', motionNote: 'Tiga cakram basis data menumpuk stabil dari bawah' },
  { id: 'cloud', name: 'OriasCloud', label: 'Awan', category: 'sistem', categoryLabel: 'System', usage: 'Sinkronisasi lintas perangkat, penyimpanan cloud', motionNote: 'Awan melayang lembut naik dengan kilau sinkron' },
  { id: 'settings', name: 'OriasSettings', label: 'Pengaturan', category: 'sistem', categoryLabel: 'System', usage: 'Preferensi sistem, konfigurasi model/akun', motionNote: 'Roda gigi berputar mekanis 90° lalu mengunci' },
  { id: 'laptop', name: 'OriasLaptop', label: 'Desktop', category: 'sistem', categoryLabel: 'System', usage: 'Tampilan desktop, perangkat kerja', motionNote: 'Layar laptop tegak terbuka & basis mengunci' },
  { id: 'smartphone', name: 'OriasMobile', label: 'Ponsel', category: 'sistem', categoryLabel: 'System', usage: 'Tampilan mobile, aplikasi seluler, OTP', motionNote: 'Ponsel bergetar ringan & tombol layar menyala' },
  { id: 'server', name: 'OriasServer', label: 'Server', category: 'sistem', categoryLabel: 'System', usage: 'Status layanan, infrastruktur, node aktif', motionNote: 'Dua rak server mengunci & lampu status menyala' },
  { id: 'bug', name: 'OriasBug', label: 'Debug', category: 'sistem', categoryLabel: 'System', usage: 'Pelaporan kendala, uji coba, inspeksi bug', motionNote: 'Kumbang debug bergoyang lembut siap diinspeksi' },
  { id: 'command', name: 'OriasCommand', label: 'Pintasan', category: 'sistem', categoryLabel: 'System', usage: 'Command palette (Ctrl+K) & pintasan keyboard', motionNote: 'Keempat simpul pintasan memutar mengunci' },
  { id: 'pin', name: 'OriasPin', label: 'Sematkan', category: 'sistem', categoryLabel: 'System', usage: 'Sematkan pesan, catatan penting, sidebar', motionNote: 'Paku pin menancap diagonal ke kiri bawah' },
  { id: 'printer', name: 'OriasPrinter', label: 'Cetak', category: 'sistem', categoryLabel: 'System', usage: 'Cetak faktur, laporan PDF, dokumen', motionNote: 'Kertas hasil cetak meluncur keluar dari bawah' },
  { id: 'archive', name: 'OriasArchive', label: 'Arsip', category: 'sistem', categoryLabel: 'System', usage: 'Arsipkan proyek selesai, kotak penyimpanan', motionNote: 'Tutup kotak arsip menutup rapat di atas badan' },
  { id: 'wifi', name: 'OriasWifi', label: 'Terhubung', category: 'sistem', categoryLabel: 'System', usage: 'Koneksi daring, status jaringan aktif', motionNote: 'Gelombang sinyal memancar naik berurutan' },
  { id: 'wifi-off', name: 'OriasWifiOff', label: 'Luring', category: 'sistem', categoryLabel: 'System', usage: 'Koneksi terputus, mode offline', motionNote: 'Garis pemutus tergores melintasi gelombang sinyal' },
  { id: 'battery', name: 'OriasBattery', label: 'Energi', category: 'sistem', categoryLabel: 'System', usage: 'Status daya, kuota energi, kapasitas', motionNote: 'Isian bar daya terisi mantap dari kiri ke kanan' },
  { id: 'loader', name: 'OriasLoader', label: 'Loading', category: 'sistem', categoryLabel: 'System', usage: 'Status memuat, spinner orbit, proses berjalan', motionNote: 'Cincin orbit berputar gesit diikuti titik komet emas' },
  { id: 'table-grid', name: 'OriasTableGrid', label: 'Tabel Data', category: 'sistem', categoryLabel: 'System', usage: 'Tabel ledger, daftar terstruktur, kolom data', motionNote: 'Baris header emas meluncur masuk & sel tabel mengunci' },

  /* ==================== 9. KEAMANAN (14) ==================== */
  { id: 'shield', name: 'OriasShield', label: 'Keamanan', category: 'keamanan', categoryLabel: 'Security', usage: 'Proteksi akun, verifikasi, izin aman', motionNote: 'Perisai mengunci solid sambil centang cutout tergores' },
  { id: 'shield-alert', name: 'OriasShieldAlert', label: 'Waspada', category: 'keamanan', categoryLabel: 'Security', usage: 'Peringatan keamanan, audit akses, proteksi', motionNote: 'Perisai bergetar lembut & tanda seru emas menyala' },
  { id: 'lock', name: 'OriasLock', label: 'Terkunci', category: 'keamanan', categoryLabel: 'Security', usage: 'Skin terkunci, enkripsi, privasi akun', motionNote: 'Tangkai gembok turun mengunci rapat dengan klik' },
  { id: 'unlock', name: 'OriasUnlock', label: 'Terbuka', category: 'keamanan', categoryLabel: 'Security', usage: 'Akses terbuka, skin ter-unlock, izin aktif', motionNote: 'Tangkai gembok melompat terbuka ke atas' },
  { id: 'fingerprint', name: 'OriasBiometric', label: 'Biometrik', category: 'keamanan', categoryLabel: 'Security', usage: 'Login passkey, verifikasi sidik jari', motionNote: 'Lengkung sidik jari berpendar tergores dari inti' },
  { id: 'check-bezel', name: 'OriasVerified', label: 'Terverifikasi', category: 'keamanan', categoryLabel: 'Security', usage: 'Status lulus, berhasil, tugas selesai', motionNote: 'Lencana bulat mengunci & centang tergores mulus' },
  { id: 'alert-chamfer', name: 'OriasWarning', label: 'Peringatan', category: 'keamanan', categoryLabel: 'Security', usage: 'Perhatian kuota, validasi, peringatan ringan', motionNote: 'Segitiga memantul ringan & tanda seru emas muncul' },
  { id: 'info-prism', name: 'OriasInfo', label: 'Informasi', category: 'keamanan', categoryLabel: 'Security', usage: 'Catatan dokumentasi, tooltip, info detail', motionNote: 'Huruf i terangkat rapi di dalam lencana solid' },
  { id: 'help-circle', name: 'OriasHelp', label: 'Bantuan', category: 'keamanan', categoryLabel: 'Security', usage: 'Pusat bantuan, FAQ, panduan pengguna', motionNote: 'Tanda tanya bergoyang halus dengan titik emas' },
  { id: 'ban', name: 'OriasBan', label: 'Dilarang', category: 'keamanan', categoryLabel: 'Security', usage: 'Blokir akses, nonaktif, tindakan dibatasi', motionNote: 'Garis palang tergores melintasi lingkaran solid' },
  { id: 'power', name: 'OriasPower', label: 'Daya', category: 'keamanan', categoryLabel: 'Security', usage: 'Aktif/nonaktif layanan, sakelar utama', motionNote: 'Tiang daya turun mengaktifkan cincin solid' },
  { id: 'log-in', name: 'OriasLogIn', label: 'Masuk', category: 'keamanan', categoryLabel: 'Security', usage: 'Masuk akun, autentikasi portal', motionNote: 'Panah meluncur masuk ke dalam pintu gerbang' },
  { id: 'log-out', name: 'OriasLogOut', label: 'Keluar', category: 'keamanan', categoryLabel: 'Security', usage: 'Keluar sesi, tutup koneksi akun', motionNote: 'Panah meluncur keluar dari pintu gerbang' },
  { id: 'scan', name: 'OriasScan', label: 'Pindai', category: 'keamanan', categoryLabel: 'Security', usage: 'Pindai keamanan, pemindai QR & wajah', motionNote: 'Empat sudut bidik mengunci sambil garis pindai turun' },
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
      icon.id.toLowerCase().includes(normalized) ||
      icon.label.toLowerCase().includes(normalized) ||
      icon.name.toLowerCase().includes(normalized) ||
      icon.usage.toLowerCase().includes(normalized)
    );
  });
}

export function getIconsByCategory(category: IconDomainCategory): OriasIconMeta[] {
  return ICON_CATALOG.filter((icon) => icon.category === category);
}

export function getIconMetaById(id: string): OriasIconMeta | undefined {
  return ICON_CATALOG.find((icon) => icon.id === id);
}
