import { CodeBlock } from '../../../components/CodeBlock';
import { OriasNumerologyArtwork } from '@orias/ui';
import {
  MetaphysicsInspectionStage,
  type MetaphysicsInspectionCardEntry,
} from '../InspectionStage';

const NUMEROLOGY_INTERPRETATIONS: readonly MetaphysicsInspectionCardEntry[] = [
  {
    id: 'num-1',
    eyebrow: 'Core Number · Vibration 1',
    title: 'Life Path 1 · Sang Perintis',
    subtitle: 'Kepemimpinan Mandiri, Orisinalitas & Inisiatif',
    badge: 'Core · 1',
    preview: <OriasNumerologyArtwork number="1" size={40} showAura={false} showSparkles={false} />,
    item: {
      id: 'num-1',
      eyebrow: 'Core Vibration · Number 1',
      badge: 'Core · 1',
      title: 'Life Path 1 — Sang Perintis',
      subtitle: 'The Pioneer · Frekuensi Awal, Keberanian & Kemandirian',
      tone: 'prism',
      icon: <OriasNumerologyArtwork number="1" size={64} showAura={false} />,
      keywords: ['Perintis', 'Mandiri', 'Orisinal'],
      summary:
        'Frekuensi titik awal yang merintis jalan baru di tempat yang sebelumnya belum pernah dilalui orang lain.',
      sections: [
        {
          label: 'Frekuensi Cahaya',
          content:
            'Keberanian mengambil keputusan cepat, visi tajam, dan kemampuan menginspirasi lewat keteladanan aksi nyata.',
        },
        {
          label: 'Penyeimbang Bayangan',
          content:
            'Beri ruang bagi kolaborasi agar kemandirian tidak berubah menjadi rasa harus menanggung segalanya sendirian.',
        },
      ],
    },
  },
  {
    id: 'num-7',
    eyebrow: 'Core Number · Vibration 7',
    title: 'Life Path 7 · Sang Pencari',
    subtitle: 'Kebijaksanaan Analitis, Intuisi & Kedalaman Batin',
    badge: 'Core · 7',
    preview: <OriasNumerologyArtwork number="7" size={40} showAura={false} showSparkles={false} />,
    item: {
      id: 'num-7',
      eyebrow: 'Core Vibration · Number 7',
      badge: 'Core · 7',
      title: 'Life Path 7 — Sang Pencari',
      subtitle: 'The Seeker · Kontemplasi, Riset & Kebenaran Tersembunyi',
      tone: 'prism',
      icon: <OriasNumerologyArtwork number="7" size={64} showAura={false} />,
      keywords: ['Analitis', 'Kontemplatif', 'Intuitif'],
      summary:
        'Memadukan ketajaman nalar dengan keheningan mistis untuk menembus permukaan dan menemukan hakikat di balik pola.',
      sections: [
        {
          label: 'Frekuensi Cahaya',
          content:
            'Sangat unggul dalam riset mendalam, filosofi, arsitektur sistem, dan membaca makna simbolik yang luput dari banyak orang.',
        },
        {
          label: 'Penyeimbang Bayangan',
          content:
            'Seimbangkan waktu menyendiri dengan berbagi temuan kepada orang terdekat agar wawasanmu membumi.',
        },
      ],
    },
  },
  {
    id: 'num-11',
    eyebrow: 'Master Number · 11/2',
    title: 'Master 11 · Sang Penerang',
    subtitle: 'Intuisi Tinggi, Kanal Inspirasi & Visi Spiritual',
    badge: 'Master · 11',
    preview: <OriasNumerologyArtwork number="11" size={40} showAura={false} showSparkles={false} />,
    item: {
      id: 'num-11',
      eyebrow: 'Master Vibration · 11 / 2',
      badge: 'Master · 11',
      title: 'Master Number 11 — Sang Penerang',
      subtitle: 'The Illuminator · Kanal Intuisi & Inspirasi Kolektif',
      tone: 'prism',
      icon: <OriasNumerologyArtwork number="11" size={64} showAura={false} />,
      keywords: ['Visioner', 'Intuisi Tajam', 'Penerang'],
      summary:
        'Angka Master pertama yang bekerja seperti prisma cahaya—menangkap inspirasi halus dan memancarkannya dalam karya yang menggugah.',
      sections: [
        {
          label: 'Frekuensi Cahaya',
          content:
            'Mampu merasakan atmosfer emosional dengan akurat serta menghadirkan ide kreatif yang mendahului zamannya.',
        },
        {
          label: 'Penyeimbang Bayangan',
          content:
            'Jaga ritme istirahat sistem saraf agar kepekaan tinggi tetap menjadi kekuatan, bukan kecemasan berlebih.',
        },
      ],
    },
  },
  {
    id: 'num-22',
    eyebrow: 'Master Number · 22/4',
    title: 'Master 22 · Arsitek Agung',
    subtitle: 'Manifestasi Skala Besar, Struktur & Warisan Nyata',
    badge: 'Master · 22',
    preview: <OriasNumerologyArtwork number="22" size={40} showAura={false} showSparkles={false} />,
    item: {
      id: 'num-22',
      eyebrow: 'Master Vibration · 22 / 4',
      badge: 'Master · 22',
      title: 'Master Number 22 — Arsitek Agung',
      subtitle: 'Master Builder · Mengubah Visi Besar Menjadi Fondasi Abadi',
      tone: 'prism',
      icon: <OriasNumerologyArtwork number="22" size={64} showAura={false} />,
      keywords: ['Arsitektur', 'Manifestasi', 'Dampak Luas'],
      summary:
        'Menyatukan intuisi tinggi angka 11 dengan disiplin struktural angka 4 untuk membangun sistem nyata yang bertahan lama.',
      sections: [
        {
          label: 'Frekuensi Cahaya',
          content:
            'Bakat langka mengubah mimpi ambisius menjadi cetak biru terukur, rapi, dan bermanfaat bagi banyak orang.',
        },
        {
          label: 'Penyeimbang Bayangan',
          content:
            'Pecah visi raksasa menjadi tonggak kecil yang bisa dirayakan agar tidak terbebani ekspektasi sendiri.',
        },
      ],
    },
  },
];

const NUMEROLOGY_MODAL_CODE = [
  {
    id: 'provider',
    label: 'Magic Inspection',
    title: 'NumerologyInspection.tsx — OriasInterpretationProvider (system="numerology")',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
} from '@bayuharlanpriangga/orias-ui';

export function NumerologyReading({ items }) {
  return (
    <OriasInterpretationProvider system="numerology" auraTone="sky" items={items}>
      <OriasInterpretationButton size={56} />
      {/* Klik Angka Core/Master untuk menyambar energi & membuka OriasNumerologyModal */}
    </OriasInterpretationProvider>
  );
}`,
  },
  {
    id: 'standalone',
    label: 'Standalone Modal',
    title: 'StandaloneNumerologyModal.tsx — OriasNumerologyModal',
    code: `import { OriasNumerologyModal } from '@bayuharlanpriangga/orias-ui';

<OriasNumerologyModal
  open={open}
  onClose={() => setOpen(false)}
  item={selectedNumber}
/>`,
  },
] as const;

export function NumerologyInterpretation() {
  return (
    <div className="space-y-8 pb-12" data-testid="metafisika-numerology-interpretation">
      <MetaphysicsInspectionStage
        system="numerology"
        auraTone="prism"
        sectionTitle="01. Numerology Interpretation"
        testIdPrefix="numerology-interp"
        entries={NUMEROLOGY_INTERPRETATIONS}
        gridClassName="grid-cols-1 sm:grid-cols-2"
      />
      <CodeBlock tabs={NUMEROLOGY_MODAL_CODE} />
    </div>
  );
}
