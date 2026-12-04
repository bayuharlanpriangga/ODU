// ============================================================================
// Orias Habit Tracker Icons Catalog — 72 Playful Magical Charm Icon Assets
// 12 Pure 1-Word Categories × 6 Handcrafted Icons Each
// ============================================================================

export type OriasHabitCategory =
  | 'nutrisi'
  | 'olahraga'
  | 'kesehatan'
  | 'tidur'
  | 'mental'
  | 'belajar'
  | 'fokus'
  | 'kreatif'
  | 'keuangan'
  | 'rumah'
  | 'sosial'
  | 'spiritual';

export type OriasHabitIconId =
  // Nutrisi (6)
  | 'minum-air'
  | 'makan-salad'
  | 'buah-segar'
  | 'sarapan'
  | 'masak-sendiri'
  | 'tanpa-gula'
  // Olahraga (6)
  | 'lari'
  | 'gym'
  | 'yoga'
  | 'sepeda'
  | 'renang'
  | 'jalan-kaki'
  // Kesehatan (6)
  | 'skincare'
  | 'sikat-gigi'
  | 'vitamin'
  | 'minum-obat'
  | 'berjemur'
  | 'istirahat-mata'
  // Tidur (6)
  | 'tidur-awal'
  | 'bangun-pagi'
  | 'tidur-siang'
  | 'tanpa-hp'
  | 'kualitas-tidur'
  | 'jadwal-tidur'
  // Mental (6)
  | 'meditasi'
  | 'latihan-napas'
  | 'jurnal'
  | 'bersyukur'
  | 'detoks-medsos'
  | 'afirmasi'
  // Belajar (6)
  | 'baca-buku'
  | 'kursus'
  | 'bahasa'
  | 'catatan'
  | 'podcast'
  | 'hafalan'
  // Fokus (6)
  | 'deep-work'
  | 'ngoding'
  | 'todo-list'
  | 'rencana'
  | 'review'
  | 'inbox-zero'
  // Kreatif (6)
  | 'menggambar'
  | 'musik'
  | 'menulis'
  | 'fotografi'
  | 'tanaman'
  | 'desain'
  // Keuangan (6)
  | 'menabung'
  | 'catat-keuangan'
  | 'investasi'
  | 'tanpa-impulsif'
  | 'budget'
  | 'dana-darurat'
  // Rumah (6)
  | 'rapikan-kasur'
  | 'bersih-bersih'
  | 'cuci-piring'
  | 'laundry'
  | 'hewan'
  | 'declutter'
  // Sosial (6)
  | 'keluarga'
  | 'teman'
  | 'kebaikan'
  | 'pasangan'
  | 'komunitas'
  | 'empati'
  // Spiritual (6)
  | 'ibadah'
  | 'baca-kitab'
  | 'puasa'
  | 'sedekah'
  | 'refleksi'
  | 'alam';

export interface OriasHabitCategoryMeta {
  id: OriasHabitCategory;
  label: string;
  accentHex: string;
  softBgHex: string;
  borderHex: string;
}

export interface OriasHabitIconMeta {
  id: OriasHabitIconId;
  name: string;
  label: string;
  category: OriasHabitCategory;
  accentHex: string;
  keywords: readonly string[];
  usage: string;
}

export const ORIAS_HABIT_CATEGORIES: readonly OriasHabitCategoryMeta[] = [
  { id: 'nutrisi', label: 'Nutrisi', accentHex: '#10B981', softBgHex: '#ECFDF5', borderHex: '#A7F3D0' },
  { id: 'olahraga', label: 'Olahraga', accentHex: '#F97316', softBgHex: '#FFF7ED', borderHex: '#FED7AA' },
  { id: 'kesehatan', label: 'Kesehatan', accentHex: '#F43F5E', softBgHex: '#FFF1F2', borderHex: '#FECDD3' },
  { id: 'tidur', label: 'Tidur', accentHex: '#6366F1', softBgHex: '#EEF2FF', borderHex: '#C7D2FE' },
  { id: 'mental', label: 'Mental', accentHex: '#A855F7', softBgHex: '#FAF5FF', borderHex: '#E9D5FF' },
  { id: 'belajar', label: 'Belajar', accentHex: '#3B82F6', softBgHex: '#EFF6FF', borderHex: '#BFDBFE' },
  { id: 'fokus', label: 'Fokus', accentHex: '#5227CC', softBgHex: '#F5F3FF', borderHex: '#DDD6FE' },
  { id: 'kreatif', label: 'Kreatif', accentHex: '#EC4899', softBgHex: '#FDF2F8', borderHex: '#FBCFE8' },
  { id: 'keuangan', label: 'Keuangan', accentHex: '#F59E0B', softBgHex: '#FFFBEB', borderHex: '#FDE68A' },
  { id: 'rumah', label: 'Rumah', accentHex: '#14B8A6', softBgHex: '#F0FDFA', borderHex: '#99F6E4' },
  { id: 'sosial', label: 'Sosial', accentHex: '#FB7185', softBgHex: '#FFF1F2', borderHex: '#FECDD3' },
  { id: 'spiritual', label: 'Spiritual', accentHex: '#0EA5E9', softBgHex: '#F0F9FF', borderHex: '#BAE6FD' },
] as const;

export const ORIAS_HABIT_ICONS: readonly OriasHabitIconMeta[] = [
  // ── 01. Nutrisi (6) ──
  { id: 'minum-air', name: 'MinumAir', label: 'Minum Air', category: 'nutrisi', accentHex: '#0EA5E9', keywords: ['air', 'water', 'hidrasi', 'botol', 'minum', 'nutrisi'], usage: 'Target hidrasi harian 8 gelas / botol air mineral.' },
  { id: 'makan-salad', name: 'MakanSalad', label: 'Makan Salad', category: 'nutrisi', accentHex: '#10B981', keywords: ['salad', 'sayur', 'sehat', 'mangkuk', 'diet', 'nutrisi'], usage: 'Kebiasaan makan sayur hijau dan porsi seimbang harian.' },
  { id: 'buah-segar', name: 'BuahSegar', label: 'Buah Segar', category: 'nutrisi', accentHex: '#F43F5E', keywords: ['buah', 'apel', 'fruit', 'vitamin', 'segar', 'nutrisi'], usage: 'Konsumsi buah segar kaya serat dan vitamin setiap hari.' },
  { id: 'sarapan', name: 'Sarapan', label: 'Sarapan', category: 'nutrisi', accentHex: '#F59E0B', keywords: ['sarapan', 'breakfast', 'pancake', 'pagi', 'madu', 'nutrisi'], usage: 'Sarapan pagi teratur sebagai sumber energi memulai hari.' },
  { id: 'masak-sendiri', name: 'MasakSendiri', label: 'Masak Sendiri', category: 'nutrisi', accentHex: '#7C3AED', keywords: ['masak', 'dapur', 'panci', 'cook', 'mealprep', 'nutrisi'], usage: 'Memasak makanan rumahan sendiri yang lebih bersih dan hemat.' },
  { id: 'tanpa-gula', name: 'TanpaGula', label: 'Tanpa Gula', category: 'nutrisi', accentHex: '#059669', keywords: ['teh', 'herbal', 'gula', 'detoks', 'mint', 'sugarfree', 'nutrisi'], usage: 'Mengurangi gula tambahan dengan teh herbal & minuman alami.' },

  // ── 02. Olahraga (6) ──
  { id: 'lari', name: 'Lari', label: 'Lari', category: 'olahraga', accentHex: '#F97316', keywords: ['lari', 'jogging', 'run', 'sepatu', 'kardio', 'olahraga'], usage: 'Lari pagi atau sore untuk menjaga stamina jantung.' },
  { id: 'gym', name: 'Gym', label: 'Gym', category: 'olahraga', accentHex: '#5227CC', keywords: ['gym', 'dumbbell', 'beban', 'workout', 'otot', 'olahraga'], usage: 'Latihan kekuatan angkat beban atau kalistenik rutin.' },
  { id: 'yoga', name: 'Yoga', label: 'Yoga', category: 'olahraga', accentHex: '#10B981', keywords: ['yoga', 'stretching', 'kelenturan', 'matras', 'olahraga'], usage: 'Peregangan tubuh dan keseimbangan napas harian.' },
  { id: 'sepeda', name: 'Sepeda', label: 'Bersepeda', category: 'olahraga', accentHex: '#0EA5E9', keywords: ['sepeda', 'cycling', 'gowes', 'bike', 'olahraga'], usage: 'Bersepeda santai atau kardio di luar ruangan.' },
  { id: 'renang', name: 'Renang', label: 'Renang', category: 'olahraga', accentHex: '#0284C7', keywords: ['renang', 'swim', 'kolam', 'air', 'kacamata', 'olahraga'], usage: 'Olahraga renang menyeluruh yang ramah sendi.' },
  { id: 'jalan-kaki', name: 'JalanKaki', label: 'Jalan Kaki', category: 'olahraga', accentHex: '#22C55E', keywords: ['jalan', 'langkah', 'steps', 'walk', '10k', 'olahraga'], usage: 'Target 8.000–10.000 langkah aktif setiap hari.' },

  // ── 03. Kesehatan (6) ──
  { id: 'skincare', name: 'Skincare', label: 'Skincare', category: 'kesehatan', accentHex: '#EC4899', keywords: ['skincare', 'serum', 'wajah', 'glowing', 'perawatan', 'kesehatan'], usage: 'Rutinitas perawatan kulit pagi dan malam hari.' },
  { id: 'sikat-gigi', name: 'SikatGigi', label: 'Sikat Gigi', category: 'kesehatan', accentHex: '#38BDF8', keywords: ['gigi', 'sikat', 'dental', 'floss', 'bersih', 'kesehatan'], usage: 'Menyikat gigi rutin 2x sehari dan menjaga kebersihan mulut.' },
  { id: 'vitamin', name: 'Vitamin', label: 'Vitamin', category: 'kesehatan', accentHex: '#F59E0B', keywords: ['vitamin', 'suplemen', 'kapsul', 'imun', 'kesehatan'], usage: 'Minum suplemen & vitamin harian tepat waktu.' },
  { id: 'minum-obat', name: 'MinumObat', label: 'Minum Obat', category: 'kesehatan', accentHex: '#F43F5E', keywords: ['obat', 'herbal', 'ramuan', 'medis', 'sembuh', 'kesehatan'], usage: 'Pengingat jadwal konsumsi obat atau ramuan kesehatan.' },
  { id: 'berjemur', name: 'Berjemur', label: 'Berjemur', category: 'kesehatan', accentHex: '#FACC15', keywords: ['matahari', 'sun', 'vitamin-d', 'pagi', 'berjemur', 'kesehatan'], usage: 'Berjemur 10–15 menit di pagi hari untuk vitamin D alami.' },
  { id: 'istirahat-mata', name: 'IstirahatMata', label: 'Istirahat Mata', category: 'kesehatan', accentHex: '#8B5CF6', keywords: ['mata', 'layar', '20-20-20', 'masker', 'istirahat', 'kesehatan'], usage: 'Mengistirahatkan mata dari layar gadget secara berkala.' },

  // ── 04. Tidur (6) ──
  { id: 'tidur-awal', name: 'TidurAwal', label: 'Tidur Awal', category: 'tidur', accentHex: '#6366F1', keywords: ['tidur', 'sleep', 'bulan', 'malam', 'awal', 'istirahat'], usage: 'Tidur lebih awal sebelum larut malam untuk pemulihan penuh.' },
  { id: 'bangun-pagi', name: 'BangunPagi', label: 'Bangun Pagi', category: 'tidur', accentHex: '#F97316', keywords: ['bangun', 'alarm', 'pagi', 'morning', 'subuh', 'tidur'], usage: 'Bangun pagi konsisten tanpa menunda alarm.' },
  { id: 'tidur-siang', name: 'TidurSiang', label: 'Tidur Siang', category: 'tidur', accentHex: '#A78BFA', keywords: ['nap', 'powernap', 'siang', 'bantal', 'awan', 'tidur'], usage: 'Power nap singkat 15–20 menit untuk menyegarkan energi.' },
  { id: 'tanpa-hp', name: 'TanpaHp', label: 'Tanpa HP', category: 'tidur', accentHex: '#3B82F6', keywords: ['hp', 'screenfree', 'gadget', 'malam', 'tidur'], usage: 'Jauhkan ponsel 30–60 menit sebelum tidur.' },
  { id: 'kualitas-tidur', name: 'KualitasTidur', label: 'Tidur Nyenyak', category: 'tidur', accentHex: '#0EA5E9', keywords: ['nyenyak', 'mimpi', 'dream', 'deep-sleep', 'tidur'], usage: 'Menjaga durasi tidur berkualitas 7–8 jam setiap malam.' },
  { id: 'jadwal-tidur', name: 'JadwalTidur', label: 'Jadwal Tidur', category: 'tidur', accentHex: '#7C3AED', keywords: ['jadwal', 'jam', 'sirkadian', 'konsisten', 'tidur'], usage: 'Menjaga jam tidur dan bangun yang konsisten setiap hari.' },

  // ── 05. Mental (6) ──
  { id: 'meditasi', name: 'Meditasi', label: 'Meditasi', category: 'mental', accentHex: '#A855F7', keywords: ['meditasi', 'lotus', 'tenang', 'mindful', 'mental'], usage: 'Sesi meditasi hening untuk menenangkan pikiran.' },
  { id: 'latihan-napas', name: 'LatihanNapas', label: 'Latihan Napas', category: 'mental', accentHex: '#06B6D4', keywords: ['napas', 'breathwork', 'oksigen', 'rileks', 'mental'], usage: 'Teknik pernapasan dalam untuk meredakan stres seketika.' },
  { id: 'jurnal', name: 'Jurnal', label: 'Jurnal', category: 'mental', accentHex: '#6D28D9', keywords: ['jurnal', 'diary', 'tulis', 'refleksi', 'mental'], usage: 'Menulis isi pikiran, perasaan, dan evaluasi harian.' },
  { id: 'bersyukur', name: 'Bersyukur', label: 'Bersyukur', category: 'mental', accentHex: '#F43F5E', keywords: ['syukur', 'gratitude', 'hati', 'bahagia', 'mental'], usage: 'Mencatat 3 hal yang disyukuri setiap hari.' },
  { id: 'detoks-medsos', name: 'DetoksMedsos', label: 'Detoks Medsos', category: 'mental', accentHex: '#10B981', keywords: ['detoks', 'sosmed', 'scroll', 'offline', 'mental'], usage: 'Membatasi doomscrolling media sosial demi kejernihan pikiran.' },
  { id: 'afirmasi', name: 'Afirmasi', label: 'Afirmasi', category: 'mental', accentHex: '#F59E0B', keywords: ['afirmasi', 'percaya-diri', 'cermin', 'positif', 'mental'], usage: 'Mengucapkan afirmasi positif untuk membangun ketahanan mental.' },

  // ── 06. Belajar (6) ──
  { id: 'baca-buku', name: 'BacaBuku', label: 'Baca Buku', category: 'belajar', accentHex: '#5227CC', keywords: ['buku', 'baca', 'reading', 'grimoire', 'literasi', 'belajar'], usage: 'Membaca minimal 10–20 halaman buku setiap hari.' },
  { id: 'kursus', name: 'Kursus', label: 'Kursus', category: 'belajar', accentHex: '#2563EB', keywords: ['kursus', 'kuliah', 'kelas', 'materi', 'belajar'], usage: 'Menyelesaikan modul belajar online atau materi kuliah.' },
  { id: 'bahasa', name: 'Bahasa', label: 'Bahasa Asing', category: 'belajar', accentHex: '#0EA5E9', keywords: ['bahasa', 'english', 'kosakata', 'speaking', 'belajar'], usage: 'Latihan kosakata dan percakapan bahasa asing harian.' },
  { id: 'catatan', name: 'Catatan', label: 'Buat Catatan', category: 'belajar', accentHex: '#F59E0B', keywords: ['catatan', 'notes', 'rangkuman', 'tulis', 'belajar'], usage: 'Merangkum poin penting dari bahan yang dipelajari.' },
  { id: 'podcast', name: 'Podcast', label: 'Podcast', category: 'belajar', accentHex: '#8B5CF6', keywords: ['podcast', 'audio', 'headphone', 'dengar', 'belajar'], usage: 'Mendengarkan podcast edukatif atau buku audio.' },
  { id: 'hafalan', name: 'Hafalan', label: 'Flashcard', category: 'belajar', accentHex: '#10B981', keywords: ['flashcard', 'hafalan', 'anki', 'memori', 'belajar'], usage: 'Mengulang kartu hafalan dengan metode spaced repetition.' },

  // ── 07. Fokus (6) ──
  { id: 'deep-work', name: 'DeepWork', label: 'Deep Work', category: 'fokus', accentHex: '#EF4444', keywords: ['pomodoro', 'timer', 'deep-work', 'konsentrasi', 'fokus'], usage: 'Sesi kerja mendalam bebas gangguan dengan timer fokus.' },
  { id: 'ngoding', name: 'Ngoding', label: 'Ngoding', category: 'fokus', accentHex: '#06B6D4', keywords: ['coding', 'ngoding', 'laptop', 'program', 'dev', 'fokus'], usage: 'Latihan pemrograman atau membangun proyek kode harian.' },
  { id: 'todo-list', name: 'TodoList', label: 'To-Do List', category: 'fokus', accentHex: '#10B981', keywords: ['todo', 'checklist', 'tugas', 'selesai', 'fokus'], usage: 'Menyelesaikan 3 prioritas tugas utama hari ini.' },
  { id: 'rencana', name: 'Rencana', label: 'Rencana Hari', category: 'fokus', accentHex: '#5227CC', keywords: ['rencana', 'jadwal', 'planner', 'kalender', 'fokus'], usage: 'Menyusun jadwal dan prioritas sebelum memulai aktivitas.' },
  { id: 'review', name: 'Review', label: 'Review Progres', category: 'fokus', accentHex: '#F59E0B', keywords: ['review', 'evaluasi', 'mingguan', 'grafik', 'fokus'], usage: 'Mengevaluasi capaian target harian dan mingguan.' },
  { id: 'inbox-zero', name: 'InboxZero', label: 'Inbox Zero', category: 'fokus', accentHex: '#3B82F6', keywords: ['inbox', 'email', 'pesan', 'rapi', 'fokus'], usage: 'Merapikan kotak masuk email dan pesan penting.' },

  // ── 08. Kreatif (6) ──
  { id: 'menggambar', name: 'Menggambar', label: 'Menggambar', category: 'kreatif', accentHex: '#EC4899', keywords: ['gambar', 'lukis', 'palet', 'seni', 'sketsa', 'kreatif'], usage: 'Latihan sketsa, ilustrasi, atau melukis harian.' },
  { id: 'musik', name: 'Musik', label: 'Musik', category: 'kreatif', accentHex: '#A855F7', keywords: ['musik', 'instrumen', 'nada', 'gitar', 'piano', 'kreatif'], usage: 'Berlatih alat musik, vokal, atau membuat komposisi.' },
  { id: 'menulis', name: 'Menulis', label: 'Menulis', category: 'kreatif', accentHex: '#3B82F6', keywords: ['menulis', 'artikel', 'cerita', 'pena', 'blog', 'kreatif'], usage: 'Menulis cerita, esai, atau konten kreatif rutin.' },
  { id: 'fotografi', name: 'Fotografi', label: 'Fotografi', category: 'kreatif', accentHex: '#06B6D4', keywords: ['foto', 'kamera', 'jepret', 'visual', 'kreatif'], usage: 'Menangkap momen kreatif atau latihan komposisi foto.' },
  { id: 'tanaman', name: 'Tanaman', label: 'Rawat Tanaman', category: 'kreatif', accentHex: '#10B981', keywords: ['tanaman', 'kebun', 'siram', 'pot', 'hijau', 'kreatif'], usage: 'Menyiram dan merawat tanaman hias atau kebun kecil.' },
  { id: 'desain', name: 'Desain', label: 'Desain', category: 'kreatif', accentHex: '#F59E0B', keywords: ['desain', 'ui', 'kerajinan', 'prisma', 'karya', 'kreatif'], usage: 'Eksplorasi desain visual, UI, atau kerajinan tangan.' },

  // ── 09. Keuangan (6) ──
  { id: 'menabung', name: 'Menabung', label: 'Menabung', category: 'keuangan', accentHex: '#EC4899', keywords: ['tabung', 'celengan', 'saving', 'koin', 'keuangan'], usage: 'Menyisihkan tabungan rutin harian atau mingguan.' },
  { id: 'catat-keuangan', name: 'CatatKeuangan', label: 'Catat Belanja', category: 'keuangan', accentHex: '#10B981', keywords: ['catat', 'pengeluaran', 'cashflow', 'buku', 'keuangan'], usage: 'Mencatat setiap pemasukan dan pengeluaran harian.' },
  { id: 'investasi', name: 'Investasi', label: 'Investasi', category: 'keuangan', accentHex: '#22C55E', keywords: ['investasi', 'saham', 'tumbuh', 'aset', 'keuangan'], usage: 'Alokasi dana investasi rutin dan memantau portofolio.' },
  { id: 'tanpa-impulsif', name: 'TanpaImpulsif', label: 'Hemat Jajan', category: 'keuangan', accentHex: '#5227CC', keywords: ['hemat', 'impulsif', 'no-spend', 'perisai', 'keuangan'], usage: 'Hari tanpa belanja impulsif atau jajan tidak perlu.' },
  { id: 'budget', name: 'Budget', label: 'Cek Budget', category: 'keuangan', accentHex: '#F59E0B', keywords: ['budget', 'anggaran', 'pos', 'alokasi', 'keuangan'], usage: 'Menjaga pengeluaran tetap sesuai pos anggaran.' },
  { id: 'dana-darurat', name: 'DanaDarurat', label: 'Dana Darurat', category: 'keuangan', accentHex: '#0EA5E9', keywords: ['darurat', 'brankas', 'aman', 'cadangan', 'keuangan'], usage: 'Membangun dan menjaga simpanan dana darurat.' },

  // ── 10. Rumah (6) ──
  { id: 'rapikan-kasur', name: 'RapikanKasur', label: 'Rapikan Kasur', category: 'rumah', accentHex: '#6366F1', keywords: ['kasur', 'kamar', 'tidur', 'rapi', 'rumah'], usage: 'Merapikan tempat tidur segera setelah bangun pagi.' },
  { id: 'bersih-bersih', name: 'BersihBersih', label: 'Bersih Rumah', category: 'rumah', accentHex: '#F59E0B', keywords: ['sapu', 'bersih', 'lantai', 'kamar', 'rumah'], usage: 'Menyapu atau membersihkan area kamar & rumah 10 menit.' },
  { id: 'cuci-piring', name: 'CuciPiring', label: 'Cuci Piring', category: 'rumah', accentHex: '#06B6D4', keywords: ['piring', 'cuci', 'dapur', 'sabun', 'rumah'], usage: 'Langsung mencuci piring agar wastafel selalu bersih.' },
  { id: 'laundry', name: 'Laundry', label: 'Lipat Baju', category: 'rumah', accentHex: '#8B5CF6', keywords: ['baju', 'laundry', 'lipat', 'cuci', 'lemari', 'rumah'], usage: 'Mencuci dan melipat pakaian tanpa menumpuk.' },
  { id: 'hewan', name: 'Hewan', label: 'Rawat Hewan', category: 'rumah', accentHex: '#F97316', keywords: ['hewan', 'kucing', 'anjing', 'pet', 'pakan', 'rumah'], usage: 'Memberi makan, minum, dan bermain bersama hewan peliharaan.' },
  { id: 'declutter', name: 'Declutter', label: 'Declutter', category: 'rumah', accentHex: '#14B8A6', keywords: ['declutter', 'kotak', 'barang', 'beres', 'rumah'], usage: 'Menyingkirkan barang tak terpakai agar ruang tetap lega.' },

  // ── 11. Sosial (6) ──
  { id: 'keluarga', name: 'Keluarga', label: 'Keluarga', category: 'sosial', accentHex: '#F43F5E', keywords: ['keluarga', 'orangtua', 'rumah', 'kabar', 'sosial'], usage: 'Menghubungi atau meluangkan waktu hangat bersama keluarga.' },
  { id: 'teman', name: 'Teman', label: 'Sapa Teman', category: 'sosial', accentHex: '#F59E0B', keywords: ['teman', 'sahabat', 'nongkrong', 'chat', 'sosial'], usage: 'Menyapa sahabat atau menjaga silaturahmi hangat.' },
  { id: 'kebaikan', name: 'Kebaikan', label: 'Kebaikan', category: 'sosial', accentHex: '#EC4899', keywords: ['kebaikan', 'hadiah', 'bantu', 'kindness', 'sosial'], usage: 'Melakukan satu tindakan kebaikan kecil untuk orang lain.' },
  { id: 'pasangan', name: 'Pasangan', label: 'Waktu Pasangan', category: 'sosial', accentHex: '#E11D48', keywords: ['pasangan', 'cinta', 'hati', 'quality-time', 'sosial'], usage: 'Meluangkan waktu berkualitas tanpa gangguan bersama pasangan.' },
  { id: 'komunitas', name: 'Komunitas', label: 'Komunitas', category: 'sosial', accentHex: '#6366F1', keywords: ['komunitas', 'jejaring', 'tim', 'grup', 'sosial'], usage: 'Berkontribusi aktif di komunitas atau lingkaran belajar.' },
  { id: 'empati', name: 'Empati', label: 'Mendengarkan', category: 'sosial', accentHex: '#FB7185', keywords: ['empati', 'dengar', 'peduli', 'obrolan', 'sosial'], usage: 'Hadir penuh dan mendengarkan orang lain dengan empati.' },

  // ── 12. Spiritual (6) ──
  { id: 'ibadah', name: 'Ibadah', label: 'Ibadah', category: 'spiritual', accentHex: '#6366F1', keywords: ['ibadah', 'doa', 'shalat', 'lentera', 'spiritual'], usage: 'Menjaga ibadah dan doa tepat waktu setiap hari.' },
  { id: 'baca-kitab', name: 'BacaKitab', label: 'Baca Kitab', category: 'spiritual', accentHex: '#10B981', keywords: ['kitab', 'tilawah', 'renungan', 'baca', 'spiritual'], usage: 'Membaca kitab suci dan merenungi maknanya rutin.' },
  { id: 'puasa', name: 'Puasa', label: 'Puasa', category: 'spiritual', accentHex: '#0EA5E9', keywords: ['puasa', 'fasting', 'bulan', 'lentera', 'spiritual'], usage: 'Menjalankan puasa sunnah atau pengendalian diri.' },
  { id: 'sedekah', name: 'Sedekah', label: 'Sedekah', category: 'spiritual', accentHex: '#F59E0B', keywords: ['sedekah', 'amal', 'berbagi', 'koin', 'spiritual'], usage: 'Berbagi rezeki atau bersedekah rutin dengan tulus.' },
  { id: 'refleksi', name: 'Refleksi', label: 'Refleksi Malam', category: 'spiritual', accentHex: '#7C3AED', keywords: ['refleksi', 'muhasabah', 'hening', 'malam', 'spiritual'], usage: 'Merenung tenang di penghujung hari dan memperbaiki niat.' },
  { id: 'alam', name: 'Alam', label: 'Menyatu Alam', category: 'spiritual', accentHex: '#22C55E', keywords: ['alam', 'gunung', 'udara', 'syukur', 'nature', 'spiritual'], usage: 'Menikmati udara segar dan keindahan alam sejenak.' },
] as const;

export function getHabitIconById(
  id: OriasHabitIconId | string | null | undefined
): OriasHabitIconMeta | undefined {
  if (!id) return undefined;
  return ORIAS_HABIT_ICONS.find((item) => item.id === id);
}

export function filterHabitIcons(
  category: 'all' | OriasHabitCategory = 'all',
  query = ''
): OriasHabitIconMeta[] {
  const q = query.trim().toLowerCase();
  return ORIAS_HABIT_ICONS.filter((item) => {
    const matchCategory = category === 'all' || item.category === category;
    if (!matchCategory) return false;
    if (!q) return true;
    return (
      item.id.includes(q) ||
      item.label.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.keywords.some((kw) => kw.includes(q))
    );
  });
}
