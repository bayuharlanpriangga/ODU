import { CodeBlock } from '../../../components/CodeBlock';
import {
  MetaphysicsInspectionStage,
  type MetaphysicsInspectionCardEntry,
} from '../InspectionStage';

function HdGlyphBadge({
  code,
  color,
  shape,
}: {
  code: string;
  color: string;
  shape: 'diamond' | 'square' | 'triangle';
}) {
  return (
    <div className="relative flex h-10 w-10 items-center justify-center">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        {shape === 'diamond' ? (
          <polygon
            points="18,3 33,18 18,33 3,18"
            fill={`${color}18`}
            stroke={color}
            strokeWidth="1.8"
          />
        ) : shape === 'triangle' ? (
          <polygon
            points="18,4 33,30 3,30"
            fill={`${color}18`}
            stroke={color}
            strokeWidth="1.8"
          />
        ) : (
          <rect
            x="5"
            y="5"
            width="26"
            height="26"
            rx="5"
            fill={`${color}18`}
            stroke={color}
            strokeWidth="1.8"
          />
        )}
      </svg>
      <span
        className="absolute font-mono text-[10px] font-black tracking-tight"
        style={{ color }}
      >
        {code}
      </span>
    </div>
  );
}

const HUMAN_DESIGN_INTERPRETATIONS: readonly MetaphysicsInspectionCardEntry[] = [
  {
    id: 'channel-34-20',
    eyebrow: 'Integration Circuit · Channel',
    title: 'Channel 34–20 · Charisma',
    subtitle: 'Sacral ↔ Throat · Manifesting Power in the Now',
    badge: '34–20',
    preview: <HdGlyphBadge code="34·20" color="#5227CC" shape="diamond" />,
    item: {
      id: 'channel-34-20',
      eyebrow: 'Integration Circuit · Channel',
      badge: 'Channel 34–20',
      title: 'Channel of Charisma',
      subtitle: 'Sacral Center ↔ Throat Center · Manifesting Generator Signature',
      tone: 'prism',
      icon: <HdGlyphBadge code="34·20" color="#5227CC" shape="diamond" />,
      keywords: ['Respons Instan', 'Karisma', 'Otonomi'],
      summary:
        'Menghubungkan daya hidup Sacral langsung ke pusat ekspresi Throat, menghadirkan kekuatan aksi nyata saat merespons momen kini.',
      sections: [
        {
          label: 'Conscious · Personality (Gate 20)',
          content:
            'Kesadaran yang jernih di momen sekarang—tahu persis apa yang perlu diucapkan atau diwujudkan ketika energi sudah menyala.',
        },
        {
          label: 'Unconscious · Design (Gate 34)',
          content:
            'Mesin tenaga murni yang bekerja otomatis di latar belakang; paling kuat ketika dipicu respons autentik, bukan paksaan pikiran.',
        },
        {
          label: 'Strategi Selaras',
          content:
            'Tunggu sinyal respons tubuh sebelum melompat ke komitmen besar agar energimu mengalir deras tanpa burnout.',
        },
      ],
    },
  },
  {
    id: 'center-g',
    eyebrow: 'Defined Center · Magnetic Monopole',
    title: 'G Center · Direction & Love',
    subtitle: 'Identity Compass · Consistency of Self',
    badge: 'Defined',
    preview: <HdGlyphBadge code="G" color="#B45309" shape="diamond" />,
    item: {
      id: 'center-g',
      eyebrow: 'Defined Center · Magnetic Monopole',
      badge: 'Defined',
      title: 'G Center (Identity & Direction)',
      subtitle: 'Kompas Jati Diri · Arah Hidup & Frekuensi Cinta',
      tone: 'prism',
      icon: <HdGlyphBadge code="G" color="#B45309" shape="diamond" />,
      keywords: ['Kompas Batin', 'Autentik', 'Stabil'],
      summary:
        'Pusat kompas magnetik yang memberi rasa arah yang konsisten serta daya tarik alami menuju lingkungan dan orang yang tepat.',
      sections: [
        {
          label: 'Frekuensi Selaras',
          content:
            'Kamu membawa rasa identitas yang stabil ke setiap ruangan; orang lain sering merasa lebih terarah saat berada di dekatmu.',
        },
        {
          label: 'Not-Self Watch',
          content:
            'Hindari memaksakan arahmu kepada orang dengan G Center terbuka yang memang dirancang fleksibel mengikuti tempat.',
        },
      ],
    },
  },
  {
    id: 'gate-1-line-3',
    eyebrow: 'Individual Circuit · Creative Gate',
    title: 'Gate 1.3 · Self-Expression',
    subtitle: 'The Creative · Trial, Adaptation & Originality',
    badge: 'Gate 1.3',
    preview: <HdGlyphBadge code="1.3" color="#BE185D" shape="square" />,
    item: {
      id: 'gate-1-line-3',
      eyebrow: 'Individual Circuit · Creative Gate',
      badge: 'Line 3 · Martyr',
      title: 'Gate 1 · The Creative (Line 3)',
      subtitle: 'G Center · Energi Karya Orisinal Melalui Eksperimen',
      tone: 'prism',
      icon: <HdGlyphBadge code="1.3" color="#BE185D" shape="square" />,
      keywords: ['Eksperimental', 'Orisinal', 'Kreatif'],
      summary:
        'Dorongan mendalam untuk menciptakan sesuatu yang benar-benar unik melalui eksperimen langsung dan keberanian mencoba ulang.',
      sections: [
        {
          label: 'Hadiah Utama',
          content:
            'Kreativitasmu bukan teori—ia lahir dari iterasi nyata, menemukan apa yang gagal, lalu memolesnya menjadi karya ikonik.',
        },
        {
          label: 'Ritme Melankoli Kreatif',
          content:
            'Hormati fase jeda sunyi saat inspirasi belum turun; di sanalah mutasi ide baru sedang dimasak.',
        },
      ],
    },
  },
  {
    id: 'solar-plexus-authority',
    eyebrow: 'Inner Authority · Emotional Wave',
    title: 'Solar Plexus Authority',
    subtitle: 'Clarity Over Time · No Truth in the Now',
    badge: 'Authority',
    preview: <HdGlyphBadge code="SP" color="#0369A1" shape="triangle" />,
    item: {
      id: 'solar-plexus-authority',
      eyebrow: 'Inner Authority · Emotional Wave',
      badge: 'Emotional',
      title: 'Solar Plexus Inner Authority',
      subtitle: 'Gelombang Emosi · Kejernihan Datang Setelah Tidur Semalam',
      tone: 'prism',
      icon: <HdGlyphBadge code="SP" color="#0369A1" shape="triangle" />,
      keywords: ['Kedalaman Rasa', 'Kejernihan', 'Kesabaran'],
      summary:
        'Keputusan terbaikmu bukan diambil di puncak antusiasme atau lembah keraguan, melainkan saat gelombang emosi mulai tenang.',
      sections: [
        {
          label: 'Cara Kerja Otoritas',
          content:
            'Beri dirimu ruang 24–72 jam untuk merasakan keputusan dari berbagai sudut emosi sebelum menjawab ya atau tidak.',
        },
        {
          label: 'Kekuatan Empati',
          content:
            'Gelombang emosimu memberi kedalaman artistik, intuisi relasional, dan resonansi yang kuat dalam memimpin tim.',
        },
      ],
    },
  },
];

const HD_MODAL_CODE = [
  {
    id: 'provider',
    label: 'Magic Inspection',
    title: 'HumanDesignInspection.tsx — OriasInterpretationProvider (system="human-design")',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
} from '@bayuharlanpriangga/orias-ui';

export function BodyGraphReading({ items }) {
  return (
    <OriasInterpretationProvider system="human-design" auraTone="prism" items={items}>
      <OriasInterpretationButton size={56} />
      {/* Klik Center / Channel / Gate untuk memicu sambaran energi & OriasHumanDesignModal */}
    </OriasInterpretationProvider>
  );
}`,
  },
  {
    id: 'standalone',
    label: 'Standalone Modal',
    title: 'StandaloneHumanDesignModal.tsx — OriasHumanDesignModal',
    code: `import { OriasHumanDesignModal } from '@bayuharlanpriangga/orias-ui';

<OriasHumanDesignModal
  open={open}
  onClose={() => setOpen(false)}
  item={selectedGate}
/>`,
  },
] as const;

export function HumanDesignInterpretation() {
  return (
    <div className="space-y-8 pb-12" data-testid="metafisika-hd-interpretation">
      <MetaphysicsInspectionStage
        system="human-design"
        auraTone="prism"
        sectionTitle="01. Human Design Interpretation"
        testIdPrefix="hd-interp"
        entries={HUMAN_DESIGN_INTERPRETATIONS}
        gridClassName="grid-cols-1 sm:grid-cols-2"
      />
      <CodeBlock tabs={HD_MODAL_CODE} />
    </div>
  );
}
