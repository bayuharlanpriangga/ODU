import { useState } from 'react';
import {
  OriasArticleCard,
  OriasMbtiArtwork,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasArticleGlossaryEntry,
  type OriasArticleInfoboxItem,
  type OriasArticleLayout,
  type OriasArticleReference,
  type OriasArticleSection,
} from '@orias/ui';
import { CodeBlock } from '../../components/CodeBlock';

const LAYOUT_OPTIONS: readonly { id: OriasArticleLayout; label: string }[] = [
  { id: 'wiki', label: 'Wiki / Ensiklopedia' },
  { id: 'editorial', label: 'Editorial Fokus' },
  { id: 'ringkas', label: 'Ringkas Expandable' },
];

const DEMO_GLOSSARY: readonly OriasArticleGlossaryEntry[] = [
  {
    term: 'Fungsi Kognitif',
    category: 'Psikologi Analitis',
    shortDef:
      'Delapan pola dasar pemrosesan informasi dan pengambilan keputusan yang dirumuskan Carl Gustav Jung, terdiri atas empat fungsi persepsi dan empat fungsi penilaian.',
  },
  {
    term: 'Intuisi Introvert',
    category: 'Fungsi Persepsi (Ni)',
    shortDef:
      'Proses kognitif yang memadatkan pola tersembunyi, simbol, dan implikasi jangka panjang menjadi satu wawasan menyeluruh dari dalam diri.',
  },
  {
    term: 'Heuristik',
    category: 'Ilmu Kognitif',
    shortDef:
      'Strategi jalan pintas mental yang membantu otak menyaring informasi kompleks secara cepat agar keputusan tetap efisien di bawah keterbatasan waktu.',
  },
  {
    term: 'Plastisitas Kognitif',
    category: 'Neurosains',
    shortDef:
      'Kemampuan sistem saraf untuk beradaptasi, membentuk jalur koneksi baru, dan mengembangkan keterampilan mental sepanjang rentang hidup.',
  },
  {
    term: 'Tipologi',
    category: 'Taksonomi',
    shortDef:
      'Sistem pengelompokan fenomena atau karakteristik manusia berdasarkan pola struktur yang berulang untuk memudahkan kajian edukatif.',
  },
];

const DEMO_INFOBOX: readonly OriasArticleInfoboxItem[] = [
  { label: 'Disiplin', value: 'Psikologi Analitis & Kognitif' },
  { label: 'Tokoh Awal', value: 'Carl Gustav Jung (1921)' },
  { label: 'Struktur', value: '8 Fungsi · 16 Arketipe', accent: true },
  { label: 'Kategori', value: 'Ensiklopedia Edukasi' },
  { label: 'Tingkat', value: 'Pengantar – Menengah' },
];

const DEMO_SECTIONS: readonly OriasArticleSection[] = [
  {
    id: 'sejarah-gagasan',
    title: 'Akar Sejarah & Kerangka Tipologi',
    paragraphs: [
      'Gagasan mengenai Tipologi kepribadian modern berawal dari karya monumental Carl Gustav Jung berjudul Psychologische Typen pada tahun 1921. Alih-alih melabeli manusia ke dalam kotak perilaku yang kaku, Jung mengamati bahwa setiap individu memiliki preferensi alami dalam cara menyerap realitas dan menimbang keputusan.',
      'Preferensi tersebut bekerja mirip dengan dominasi tangan kanan atau kiri: setiap orang mampu memakai keduanya, namun satu sisi terasa lebih spontan, hemat energi, dan terasah sejak dini. Di sinilah konsep Fungsi Kognitif berperan sebagai peta navigasi mental, bukan batasan nasib.',
    ],
    callout: {
      tone: 'info',
      title: 'Catatan Metodologis',
      body: 'Dalam literatur edukasi modern, peta tipologi paling efektif digunakan sebagai alat refleksi bahasa bersama — membantu tim memahami perbedaan cara berpikir tanpa mereduksi keunikan individu.',
    },
  },
  {
    id: 'arsitektur-fungsi',
    title: 'Bagaimana Fungsi Persepsi & Penilaian Bekerja',
    paragraphs: [
      'Setiap arketipe memadukan dua sumbu utama: cara otak mengumpulkan data (Sensing dan Intuition) serta cara otak mengevaluasi pilihan (Thinking dan Feeling). Misalnya, Intuisi Introvert cenderung mencari pola konvergen menuju satu visi masa depan yang utuh, sementara fungsi ekstrovert menguji hipotesis langsung ke lingkungan sekitar.',
      'Ketika menghadapi persoalan baru, manusia mengandalkan Heuristik yang dipengaruhi oleh fungsi dominannya. Pemikir strategis akan memetakan struktur sebab-akibat terlebih dahulu, sedangkan mediator empatik lebih peka membaca dampak emosional dan nilai yang dipertaruhkan.',
    ],
    quote: {
      text: 'Klasifikasi bukanlah tujuan akhir; ia hanyalah kompas untuk memahami keragaman sudut pandang kesadaran manusia.',
      author: 'Adaptasi Prinsip Psikologi Analitis · Arsip Orias',
    },
    deepDive: {
      title: 'Mengapa Tumpukan Fungsi Selalu Berpasangan?',
      content:
        'Dalam model empat fungsi (Dominan, Penunjang, Tersier, Inferior), fungsi persepsi dan penilaian selalu saling menyeimbangkan antara orientasi batin (Introvert) dan orientasi luar (Ekstrovert). Keseimbangan ini mencegah pikiran terjebak dalam gema internal semata ataupun reaksi impulsif tanpa refleksi.',
    },
  },
  {
    id: 'perkembangan-sepanjang-hayat',
    title: 'Perkembangan & Plastisitas Sepanjang Hayat',
    paragraphs: [
      'Salah satu kesalahpahaman paling umum di internet adalah menganggap tipe kepribadian bersifat statis seumur hidup. Penelitian modern mengenai Plastisitas Kognitif menunjukkan bahwa latihan sadar, lingkungan belajar, dan pengalaman sosial terus memperluas keluwesan berpikir seseorang.',
      'Pada praktiknya, kartu edukasi dan panduan refleksi yang baik menyajikan penjelasan yang bernuansa — memberi ruang bagi glosarium istilah, perbandingan objektif, serta rujukan sumber agar pembaca tidak berhenti pada stereotip singkat.',
    ],
    callout: {
      tone: 'magic',
      title: 'Prinsip Desain Edukasi Orias',
      body: 'Gunakan lebar paragraf 60–68 karakter, fitur glosarium interaktif untuk istilah teknis, dan pilihan permukaan baca (Porselen, Hangat, Malam) agar pembaca tetap fokus saat membaca materi panjang.',
    },
  },
];

const DEMO_REFERENCES: readonly OriasArticleReference[] = [
  {
    id: 'jung-1921',
    label: 'Jung, C. G. (1921)',
    detail: 'Psychologische Typen (Psychological Types). Rascher Verlag, Zürich.',
  },
  {
    id: 'kahneman-2011',
    label: 'Kahneman, D. (2011)',
    detail: 'Thinking, Fast and Slow — Kajian mengenai heuristik dan dua sistem penalaran kognitif.',
  },
  {
    id: 'orias-typography',
    label: 'Orias Design System (2026)',
    detail: 'Standar Keterbacaan Editorial WCAG AAA untuk artikel panjang dan ensiklopedia digital.',
  },
];

const MINI_FEED_ARTICLES = [
  {
    category: 'Astronomi · Horologi',
    title: 'Astrolabe & Presisi Navigasi Bintang Klasik',
    subtitle: 'Bagaimana piringan kuningan berukir memetakan posisi langit malam selama berabad-abad.',
    updatedAt: 'Nov 2026',
    summary:
      'Astrolabe adalah komputer analog langit pertama yang memproyeksikan bola langit ke bidang datar stereografis.',
    lead: 'Sebelum teleskop modern ditemukan, para astronom menggunakan Astrolabe untuk menentukan waktu, garis lintang, hingga terbitnya rasi bintang dengan presisi luar biasa.',
    sections: [
      {
        id: 'mekanisme-piringan',
        title: 'Mekanisme Proyeksi Stereografis',
        paragraphs: [
          'Rahasia akurasi astrolabe terletak pada proyeksi stereografis yang mempertahankan bentuk sudut lingkaran dari bola langit ke permukaan datar kuningan.',
          'Dengan memutar jaring bintang bernama rete di atas pelat lintang, pengguna dapat mensimulasikan pergerakan langit sepanjang 24 jam secara real-time.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Astrolabe',
        category: 'Horologi',
        shortDef: 'Instrumen astronomi kuno berbentuk cakram untuk mengukur ketinggian benda langit dan menghitung waktu.',
      },
    ],
  },
  {
    category: 'Desain · Tipografi',
    title: 'Mengapa Lebar 65 Karakter Nyaman untuk Mata?',
    subtitle: 'Ilmu keterbacaan di balik ritme sakade mata pada halaman artikel dan ensiklopedia web.',
    updatedAt: 'Des 2026',
    summary:
      'Baris teks yang terlalu panjang membuat mata kesulitan mencari awal baris berikutnya, sedangkan baris terlalu pendek memutus alur pemahaman.',
    lead: 'Dalam tipografi editorial, konsep Measure atau panjang baris optimal berkisar antara 60 hingga 70 karakter termasuk spasi agar pembacaan panjang tetap ringan.',
    sections: [
      {
        id: 'ritme-sakade',
        title: 'Ritme Gerak Mata Saat Membaca',
        paragraphs: [
          'Ketika membaca, mata manusia tidak meluncur mulus melainkan melompat dalam hentakan kecil yang disebut sakade. Panjang baris ideal menjaga energi kognitif tetap stabil.',
          'Memadukan measure yang disiplin dengan line-height 1.75 dan kontras warna AAA secara drastis menurunkan kelelahan mata pada layar digital.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Measure',
        category: 'Tipografi',
        shortDef: 'Lebar horizontal satu blok baris teks, umumnya diukur dalam satuan jumlah karakter (ch).',
      },
    ],
  },
] as const;

const ARTICLE_CODE_TABS = [
  {
    id: 'wiki',
    label: 'Mode Wiki',
    title: 'OriasArticleCard.tsx — Mode Ensiklopedia / Wikipedia Lengkap',
    code: `import { OriasArticleCard } from '@bayuharlanpriangga/orias-ui';

<OriasArticleCard
  layout="wiki"
  category="Ensiklopedia · Psikologi"
  title="Arsitektur Kognitif & Fungsi Psikologis"
  subtitle="Memahami pola persepsi dan pengambilan keputusan manusia."
  author="Tim Editorial Orias"
  updatedAt="Desember 2026"
  summary="Ringkasan inti cepat yang langsung terbaca dalam 5 detik."
  lead="Paragraf pembuka dengan drop-cap dan istilah Fungsi Kognitif interaktif."
  infoboxTitle="Tipologi Jungian"
  infoboxItems={[
    { label: 'Tokoh Awal', value: 'Carl Gustav Jung (1921)' },
    { label: 'Struktur', value: '8 Fungsi · 16 Arketipe', accent: true },
  ]}
  glossary={[
    {
      term: 'Fungsi Kognitif',
      category: 'Psikologi',
      shortDef: 'Delapan pola dasar pemrosesan mental Jungian.',
    },
  ]}
  sections={[
    {
      id: 'bab-1',
      title: 'Dasar Teori',
      paragraphs: ['Paragraf edukasi panjang yang nyaman dibaca...'],
      deepDive: {
        title: 'Detail Tambahan',
        content: 'Penjelasan mendalam yang bisa dibuka-tutup rapi.',
      },
    },
  ]}
  references={[
    { id: 'ref-1', label: 'Jung (1921)', detail: 'Psychologische Typen.' },
  ]}
/>`,
  },
  {
    id: 'editorial',
    label: 'Mode Editorial',
    title: 'OriasArticleCard.tsx — Mode Fokus Baca 1 Kolom',
    code: `import { OriasArticleCard } from '@bayuharlanpriangga/orias-ui';

<OriasArticleCard
  layout="editorial"
  defaultSurface="parchment"
  title="Seni Tipografi untuk Bacaan Panjang"
  summary="Satu kolom baca optimal 66ch dengan kontrol ukuran teks & mode baca."
  lead="Desain bacaan panjang yang tenang membantu pembaca menyerap materi kompleks..."
  sections={sections}
/>`,
  },
  {
    id: 'ringkas',
    label: 'Mode Ringkas',
    title: 'OriasArticleCard.tsx — Preview Artikel Expandable untuk Feed',
    code: `import { OriasArticleCard } from '@bayuharlanpriangga/orias-ui';

<OriasArticleCard
  layout="ringkas"
  showToolbar={false}
  title="Astrolabe & Presisi Navigasi Bintang"
  summary="Ringkasan singkat sebelum pembaca membuka artikel penuh."
  lead="Teks pembuka dengan efek fade halus dan tombol Baca Artikel Lengkap."
  sections={sections}
/>`,
  },
] as const;

export function Article() {
  const [activeLayout, setActiveLayout] = useState<OriasArticleLayout>('wiki');

  return (
    <div className="space-y-10" data-testid="cards-article-subpage">
      <OriasPlaygroundCard
        title="01. Kartu Artikel"
        padding="lg"
        overflowVisible
        testId="cards-article-playground"
        headerAction={
          <OriasTabs<OriasArticleLayout>
            ariaLabel="Pilih mode layout OriasArticleCard"
            tabs={LAYOUT_OPTIONS}
            value={activeLayout}
            size="xs"
            onChange={(next) => setActiveLayout(next)}
          />
        }
      >
        <OriasArticleCard
          layout={activeLayout}
          category="Ensiklopedia · Psikologi"
          title="Arsitektur Kognitif & Fungsi Psikologis Jungian"
          subtitle="Panduan bacaan panjang tentang bagaimana delapan pola pemrosesan mental membentuk sudut pandang, intuisi, dan keputusan manusia."
          author="Tim Riset Ensiklopedia Orias"
          updatedAt="Desember 2026"
          summary="Model Fungsi Kognitif memetakan dua aktivitas inti pikiran manusia — menyerap informasi (persepsi) dan menimbang keputusan (penilaian) — dalam spektrum introvert dan ekstrovert yang terus berkembang sepanjang hidup."
          lead="Setiap manusia memandang dunia melalui lensa kognitif yang unik. Gagasan mengenai Tipologi kepribadian bukan sekadar hiburan kuis singkat, melainkan kerangka reflektif tentang bagaimana Fungsi Kognitif bekerja secara harmonis di balik layar kesadaran kita sehari-hari."
          infoboxTitle="Tipologi Jungian"
          infoboxSubtitle="Kerangka 8 Fungsi Kognitif"
          infoboxEmblem={
            <OriasMbtiArtwork type="INTJ" className="w-36 h-auto" />
          }
          infoboxItems={DEMO_INFOBOX}
          glossary={DEMO_GLOSSARY}
          sections={DEMO_SECTIONS}
          references={DEMO_REFERENCES}
          testId="demo-article-card-main"
        />
      </OriasPlaygroundCard>

      <OriasPlaygroundCard
        title="02. Grid Artikel"
        padding="lg"
        overflowVisible
        testId="cards-article-feed-playground"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {MINI_FEED_ARTICLES.map((item) => (
            <OriasArticleCard
              key={item.title}
              layout="ringkas"
              showToolbar={false}
              showReadingProgress={false}
              dropCap={false}
              category={item.category}
              title={item.title}
              subtitle={item.subtitle}
              updatedAt={item.updatedAt}
              summary={item.summary}
              lead={item.lead}
              sections={item.sections}
              glossary={item.glossary}
            />
          ))}
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Kartu Artikel
        </h2>
        <CodeBlock tabs={ARTICLE_CODE_TABS} />
      </section>
    </div>
  );
}
