import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAstrologyIcon,
  OriasButton,
  OriasInterpretationButton,
  OriasInterpretationModal,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  useOriasInterpretation,
  type OriasAstrologyPlanetId,
  type OriasInterpretationItem,
} from '@orias/ui';

interface DemoAspectRow {
  from: OriasAstrologyPlanetId;
  to: OriasAstrologyPlanetId;
  aspect: string;
  symbol: string;
  orb: string;
  nature: string;
  item: OriasInterpretationItem;
}

const DEMO_ASPECTS: readonly DemoAspectRow[] = [
  {
    from: 'sun',
    to: 'venus',
    aspect: 'Conjunction',
    symbol: '☌',
    orb: '1°24′',
    nature: 'Harmonious',
    item: {
      id: 'sun-conj-venus',
      eyebrow: 'Major Aspect · Conjunction',
      badge: 'Orb 1°24′',
      title: 'Sun Conjunction Venus',
      subtitle: 'Aries · House 10 · Radiance & Appeal',
      tone: 'gold',
      icon: (
        <span className="inline-flex items-center gap-0.5">
          <OriasAstrologyIcon id="sun" size={22} showSpark={false} />
          <span className="font-mono text-xs font-extrabold text-[#B45309]">☌</span>
          <OriasAstrologyIcon id="venus" size={22} showSpark={false} />
        </span>
      ),
      keywords: ['Karisma', 'Kreativitas', 'Ekspresi Diri'],
      summary:
        'Menyatukan pusat identitas dengan rasa keindahan sehingga kehadiranmu terasa hangat, magnetis, dan autentik di ruang publik.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Keinginan untuk bersinar berjalan beriringan dengan kebutuhan akan harmoni, estetika, dan hubungan yang tulus.',
        },
        {
          label: 'Cahaya & Potensi',
          content:
            'Sangat mendukung karya kreatif, kepemimpinan yang persuasif, serta kemampuan membangun kepercayaan orang lain dengan mudah.',
        },
        {
          label: 'Tantangan & Saran',
          content:
            'Jaga batas agar tidak terlalu bergantung pada pujian atau validasi luar saat mengambil keputusan penting.',
        },
      ],
      note: 'Tip: Gunakan panah ← / → atau tombol Prev / Next untuk langsung membaca aspek berikutnya.',
    },
  },
  {
    from: 'moon',
    to: 'jupiter',
    aspect: 'Trine',
    symbol: '△',
    orb: '2°46′',
    nature: 'Flow',
    item: {
      id: 'moon-trine-jupiter',
      eyebrow: 'Major Aspect · Trine',
      badge: 'Orb 2°46′',
      title: 'Moon Trine Jupiter',
      subtitle: 'Leo – Libra · Emotional Expansion',
      tone: 'emerald',
      icon: (
        <span className="inline-flex items-center gap-0.5">
          <OriasAstrologyIcon id="moon" size={22} showSpark={false} />
          <span className="font-mono text-xs font-extrabold text-[#0F766E]">△</span>
          <OriasAstrologyIcon id="jupiter" size={22} showSpark={false} />
        </span>
      ),
      keywords: ['Optimis', 'Dermawan', 'Intuisi Luas'],
      summary:
        'Arus alami antara emosi dan keyakinan hidup menciptakan rasa percaya diri batin yang menenangkan orang di sekitarmu.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Perasaan mudah menemukan makna positif bahkan di tengah perubahan, didukung naluri kebaikan dan empati yang lapang.',
        },
        {
          label: 'Cahaya & Potensi',
          content:
            'Membawa keberuntungan sosial, bakat membimbing, dan kemampuan memulihkan semangat diri sendiri dengan cepat.',
        },
        {
          label: 'Tantangan & Saran',
          content:
            'Hati-hati meremehkan detail kecil atau terlalu percaya bahwa semuanya akan beres dengan sendirinya.',
        },
      ],
    },
  },
  {
    from: 'mars',
    to: 'saturn',
    aspect: 'Square',
    symbol: '□',
    orb: '3°11′',
    nature: 'Tension',
    item: {
      id: 'mars-square-saturn',
      eyebrow: 'Major Aspect · Square',
      badge: 'Orb 3°11′',
      title: 'Mars Square Saturn',
      subtitle: 'Aquarius – Cancer · Forged Discipline',
      tone: 'rose',
      icon: (
        <span className="inline-flex items-center gap-0.5">
          <OriasAstrologyIcon id="mars" size={22} showSpark={false} />
          <span className="font-mono text-xs font-extrabold text-[#BE185D]">□</span>
          <OriasAstrologyIcon id="saturn" size={22} showSpark={false} />
        </span>
      ),
      keywords: ['Ketahanan', 'Strategi', 'Uji Sabar'],
      summary:
        'Gesekan antara dorongan bertindak cepat dan standar struktur tinggi membentuk daya tahan luar biasa saat dikelola dengan sadar.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Energi terasa seperti menginjak gas dan rem bersamaan — memicu frustrasi awal, namun menempa ketelitian yang langka.',
        },
        {
          label: 'Cahaya & Potensi',
          content:
            'Mampu menuntaskan proyek jangka panjang yang berat dan bekerja konsisten jauh melampaui fase semangat sementara.',
        },
        {
          label: 'Tantangan & Saran',
          content:
            'Pecah target besar menjadi langkah kecil yang terukur agar energi tidak macet oleh perfeksionisme.',
        },
      ],
    },
  },
  {
    from: 'mercury',
    to: 'uranus',
    aspect: 'Sextile',
    symbol: '⚹',
    orb: '1°52′',
    nature: 'Spark',
    item: {
      id: 'mercury-sextile-uranus',
      eyebrow: 'Major Aspect · Sextile',
      badge: 'Orb 1°52′',
      title: 'Mercury Sextile Uranus',
      subtitle: 'Aries – Pisces · Electric Insight',
      tone: 'sky',
      icon: (
        <span className="inline-flex items-center gap-0.5">
          <OriasAstrologyIcon id="mercury" size={22} showSpark={false} />
          <span className="font-mono text-xs font-extrabold text-[#0369A1]">⚹</span>
          <OriasAstrologyIcon id="uranus" size={22} showSpark={false} />
        </span>
      ),
      keywords: ['Inovatif', 'Cepat Tangkap', 'Orisinal'],
      summary:
        'Pikiran mudah menangkap pola baru dan menghubungkan ide-ide yang bagi orang lain terlihat berjauhan.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Komunikasi terasa segar, ringkas, dan sering memunculkan terobosan spontan saat sedang santai atau berdiskusi.',
        },
        {
          label: 'Cahaya & Potensi',
          content:
            'Cocok untuk desain sistem, teknologi, riset kreatif, dan pemecahan masalah non-konvensional.',
        },
      ],
    },
  },
  {
    from: 'sun',
    to: 'pluto',
    aspect: 'Opposition',
    symbol: '☍',
    orb: '4°05′',
    nature: 'Depth',
    item: {
      id: 'sun-opp-pluto',
      eyebrow: 'Major Aspect · Opposition',
      badge: 'Orb 4°05′',
      title: 'Sun Opposition Pluto',
      subtitle: 'Aries – Sagittarius · Power & Rebirth',
      tone: 'indigo',
      icon: (
        <span className="inline-flex items-center gap-0.5">
          <OriasAstrologyIcon id="sun" size={22} showSpark={false} />
          <span className="font-mono text-xs font-extrabold text-[#3730A3]">☍</span>
          <OriasAstrologyIcon id="pluto" size={22} showSpark={false} />
        </span>
      ),
      keywords: ['Transformasi', 'Intensitas', 'Kedaulatan'],
      summary:
        'Mengajakmu mengenali kekuatan batin yang mendalam melalui dinamika cermin dengan orang lain dan perubahan besar.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Hidup sering menghadapkan pilihan tegas tentang integritas, kendali, dan keberanian melepaskan versi lama diri.',
        },
        {
          label: 'Cahaya & Potensi',
          content:
            'Menghasilkan kejelasan psikologis tajam, keberanian bertransformasi, dan pengaruh yang terasa kuat.',
        },
      ],
    },
  },
];

const DEMO_ITEMS = DEMO_ASPECTS.map((a) => a.item);

const INTERPRETATION_CODE_TABS = [
  {
    id: 'provider',
    label: 'Crystal Ball Inspect Mode',
    title: 'AspectInterpretationDemo.tsx — Provider + 3D Crystal Ball + Target Rows',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  useOriasInterpretation,
  type OriasInterpretationItem,
} from '@bayuharlanpriangga/orias-ui';

function AspectTable({ rows }: { rows: { id: string; label: string; item: OriasInterpretationItem }[] }) {
  const { getTargetProps } = useOriasInterpretation();

  return (
    <div>
      {/* Bebas ditaruh di mana saja — 3D tanpa label & tanpa position fixed */}
      <OriasInterpretationButton size={64} />

      {rows.map((row) => (
        <div key={row.id} {...getTargetProps(row.item)}>
          {row.label}
        </div>
      ))}
    </div>
  );
}

export function Page() {
  return (
    <OriasInterpretationProvider items={rows.map((r) => r.item)}>
      <AspectTable rows={rows} />
    </OriasInterpretationProvider>
  );
}`,
  },
  {
    id: 'standalone',
    label: 'Standalone Modal',
    title: 'StandaloneInterpretation.tsx — Tanpa Provider',
    code: `import { useState } from 'react';
import { OriasInterpretationModal } from '@bayuharlanpriangga/orias-ui';

export function StandaloneDemo({ item }: { item: OriasInterpretationItem }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Buka Interpretasi</button>
      <OriasInterpretationModal
        open={open}
        onClose={() => setOpen(false)}
        item={item}
      />
    </>
  );
}`,
  },
] as const;

function LanternInspectPlayground() {
  const { inspecting, getTargetProps } = useOriasInterpretation();

  return (
    <OriasPlaygroundCard
      title="01. Interpretation Modal"
      testId="interpretation-modal-playground"
      padding="lg"
      overflowVisible
      headerAction={
        <div className="p-2">
          <OriasInterpretationButton
            size={66}
            testId="demo-interpretation-button"
          />
        </div>
      }
      footer={
        inspecting
          ? 'Mode Bola Kristal aktif — klik salah satu baris aspek di atas untuk menembakkan energi & membuka interpretasi (Esc untuk keluar).'
          : 'Klik Bola Kristal 3D di pojok kanan header untuk menyalakan aura tepi layar, lalu klik baris aspek mana saja.'
      }
    >
      <div className="w-full max-w-[680px] mx-auto space-y-2.5">
        {DEMO_ASPECTS.map((row) => (
          <div
            key={row.item.id}
            {...getTargetProps(row.item)}
            className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#E2E8F4] bg-white/95 px-4 py-3 transition-all"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center gap-1 shrink-0">
                <OriasAstrologyIcon id={row.from} size={20} showSpark={false} />
                <span className="font-mono text-sm font-extrabold text-[#5227CC] px-0.5">
                  {row.symbol}
                </span>
                <OriasAstrologyIcon id={row.to} size={20} showSpark={false} />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#1A1429] truncate">
                  {row.aspect}
                </p>
                <p className="font-mono text-[10.5px] text-[#545A6E] capitalize">
                  {row.from} – {row.to}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-[11px] font-bold tabular-nums text-[#545A6E]">
                {row.orb}
              </span>
              <span className="rounded-full border border-[#E3EAF6] bg-[#F7F9FD] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1A1429]">
                {row.nature}
              </span>
            </div>
          </div>
        ))}
      </div>
    </OriasPlaygroundCard>
  );
}

export function Interpretation() {
  const [standaloneOpen, setStandaloneOpen] = useState(false);

  return (
    <div className="space-y-10 pb-12" data-testid="modals-subpage-interpretation">
      <OriasInterpretationProvider items={DEMO_ITEMS} auraTone="prism">
        <LanternInspectPlayground />
      </OriasInterpretationProvider>

      <OriasPlaygroundCard
        title="02. Standalone Modal"
        testId="interpretation-standalone-playground"
        padding="md"
      >
        <div className="flex items-center justify-center py-4">
          <OriasButton
            variant="primary"
            size="md"
            onClick={() => setStandaloneOpen(true)}
          >
            <span>Buka Scrying Prism Modal</span>
          </OriasButton>
        </div>

        <OriasInterpretationModal
          open={standaloneOpen}
          onClose={() => setStandaloneOpen(false)}
          item={DEMO_ITEMS[0]}
          testId="demo-standalone-interpretation-modal"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Interpretation Modal
        </h2>
        <CodeBlock tabs={INTERPRETATION_CODE_TABS} />
      </section>
    </div>
  );
}
