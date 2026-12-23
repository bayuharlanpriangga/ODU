import { CodeBlock } from '../../../components/CodeBlock';
import { OriasAstrologyIcon } from '@orias/ui';
import {
  MetaphysicsInspectionStage,
  type MetaphysicsInspectionCardEntry,
} from '../InspectionStage';

const ASTROLOGY_INTERPRETATIONS: readonly MetaphysicsInspectionCardEntry[] = [
  {
    id: 'sun-conj-venus',
    eyebrow: 'Major Aspect · Conjunction',
    title: 'Sun Conjunction Venus',
    subtitle: 'Aries · House 10 · Radiance & Appeal',
    badge: 'Orb 1°24′',
    preview: (
      <span className="inline-flex items-center gap-0.5">
        <OriasAstrologyIcon id="sun" size={20} showSpark={false} />
        <span className="font-mono text-[10px] font-extrabold text-[#B45309]">☌</span>
        <OriasAstrologyIcon id="venus" size={20} showSpark={false} />
      </span>
    ),
    item: {
      id: 'sun-conj-venus',
      eyebrow: 'Major Aspect · Conjunction',
      badge: 'Orb 1°24′',
      title: 'Sun Conjunction Venus',
      subtitle: 'Aries · House 10 · Radiance & Appeal',
      tone: 'prism',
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
    },
  },
  {
    id: 'moon-trine-jupiter',
    eyebrow: 'Major Aspect · Trine',
    title: 'Moon Trine Jupiter',
    subtitle: 'Leo – Sagittarius · Emotional Expansion',
    badge: 'Orb 2°46′',
    preview: (
      <span className="inline-flex items-center gap-0.5">
        <OriasAstrologyIcon id="moon" size={20} showSpark={false} />
        <span className="font-mono text-[10px] font-extrabold text-[#0F766E]">△</span>
        <OriasAstrologyIcon id="jupiter" size={20} showSpark={false} />
      </span>
    ),
    item: {
      id: 'moon-trine-jupiter',
      eyebrow: 'Major Aspect · Trine',
      badge: 'Orb 2°46′',
      title: 'Moon Trine Jupiter',
      subtitle: 'Leo – Sagittarius · Emotional Expansion',
      tone: 'prism',
      icon: (
        <span className="inline-flex items-center gap-0.5">
          <OriasAstrologyIcon id="moon" size={22} showSpark={false} />
          <span className="font-mono text-xs font-extrabold text-[#0F766E]">△</span>
          <OriasAstrologyIcon id="jupiter" size={22} showSpark={false} />
        </span>
      ),
      keywords: ['Optimis', 'Dermawan', 'Intuisi Luas'],
      summary:
        'Arus alami antara emosi dan keyakinan hidup menciptakan ketenangan batin yang menenangkan orang di sekitarmu.',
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
    id: 'mars-square-saturn',
    eyebrow: 'Major Aspect · Square',
    title: 'Mars Square Saturn',
    subtitle: 'Capricorn – Aries · Forged Discipline',
    badge: 'Orb 3°11′',
    preview: (
      <span className="inline-flex items-center gap-0.5">
        <OriasAstrologyIcon id="mars" size={20} showSpark={false} />
        <span className="font-mono text-[10px] font-extrabold text-[#BE185D]">□</span>
        <OriasAstrologyIcon id="saturn" size={20} showSpark={false} />
      </span>
    ),
    item: {
      id: 'mars-square-saturn',
      eyebrow: 'Major Aspect · Square',
      badge: 'Orb 3°11′',
      title: 'Mars Square Saturn',
      subtitle: 'Capricorn – Aries · Forged Discipline',
      tone: 'prism',
      icon: (
        <span className="inline-flex items-center gap-0.5">
          <OriasAstrologyIcon id="mars" size={22} showSpark={false} />
          <span className="font-mono text-xs font-extrabold text-[#BE185D]">□</span>
          <OriasAstrologyIcon id="saturn" size={22} showSpark={false} />
        </span>
      ),
      keywords: ['Ketangguhan', 'Strategi', 'Presisi'],
      summary:
        'Gesekan antara dorongan bertindak cepat dan batas struktur menempamu menjadi eksekutor yang tahan uji.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Energi besar bertemu rem kedisiplinan—ketika diselaraskan, menghasilkan daya tahan kerja yang luar biasa.',
        },
        {
          label: 'Cahaya & Potensi',
          content:
            'Mampu menyelesaikan proyek panjang dan kompleks yang membuat orang lain menyerah di tengah jalan.',
        },
        {
          label: 'Tantangan & Saran',
          content:
            'Salurkan frustrasi lewat target bertahap yang terukur agar tidak memicu kelelahan atau keras kepala.',
        },
      ],
    },
  },
  {
    id: 'mercury-sextile-uranus',
    eyebrow: 'Major Aspect · Sextile',
    title: 'Mercury Sextile Uranus',
    subtitle: 'Aquarius – Aries · Electric Insight',
    badge: 'Orb 1°52′',
    preview: (
      <span className="inline-flex items-center gap-0.5">
        <OriasAstrologyIcon id="mercury" size={20} showSpark={false} />
        <span className="font-mono text-[10px] font-extrabold text-[#0369A1]">⚹</span>
        <OriasAstrologyIcon id="uranus" size={20} showSpark={false} />
      </span>
    ),
    item: {
      id: 'mercury-sextile-uranus',
      eyebrow: 'Major Aspect · Sextile',
      badge: 'Orb 1°52′',
      title: 'Mercury Sextile Uranus',
      subtitle: 'Aquarius – Aries · Electric Insight',
      tone: 'prism',
      icon: (
        <span className="inline-flex items-center gap-0.5">
          <OriasAstrologyIcon id="mercury" size={22} showSpark={false} />
          <span className="font-mono text-xs font-extrabold text-[#0369A1]">⚹</span>
          <OriasAstrologyIcon id="uranus" size={22} showSpark={false} />
        </span>
      ),
      keywords: ['Inovatif', 'Kilat', 'Original'],
      summary:
        'Pikiran bekerja seperti antena penangkap pola—sering melahirkan terobosan ide di luar kebiasaan umum.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Kecerdasan analitis berpadu dengan kilatan intuisi futuristik, sangat cepat menangkap konsep baru.',
        },
        {
          label: 'Cahaya & Potensi',
          content:
            'Cocok untuk arsitektur sistem, desain konsep, riset teknologi, dan pemecahan masalah kreatif.',
        },
      ],
    },
  },
];

const ASTROLOGY_MODAL_CODE = [
  {
    id: 'provider',
    label: 'Magic Inspection',
    title: 'AstrologyInspection.tsx — OriasInterpretationProvider (system="astrology")',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  useOriasInterpretation,
} from '@bayuharlanpriangga/orias-ui';

export function AstrologyReading({ items }) {
  return (
    <OriasInterpretationProvider system="astrology" auraTone="gold" items={items}>
      <OriasInterpretationButton size={56} />
      {/* Setiap target dengan getTargetProps(item) akan memicu sambaran energi & membuka OriasAstrologyModal */}
    </OriasInterpretationProvider>
  );
}`,
  },
  {
    id: 'standalone',
    label: 'Standalone Modal',
    title: 'StandaloneAstrologyModal.tsx — OriasAstrologyModal',
    code: `import { OriasAstrologyModal } from '@bayuharlanpriangga/orias-ui';

<OriasAstrologyModal
  open={open}
  onClose={() => setOpen(false)}
  item={selectedAspect}
/>`,
  },
] as const;

export function AstrologyInterpretation() {
  return (
    <div className="space-y-8 pb-12" data-testid="metafisika-astrology-interpretation">
      <MetaphysicsInspectionStage
        system="astrology"
        auraTone="prism"
        sectionTitle="01. Astrology Interpretation"
        testIdPrefix="astrology-interp"
        entries={ASTROLOGY_INTERPRETATIONS}
        gridClassName="grid-cols-1 sm:grid-cols-2"
      />
      <CodeBlock tabs={ASTROLOGY_MODAL_CODE} />
    </div>
  );
}
