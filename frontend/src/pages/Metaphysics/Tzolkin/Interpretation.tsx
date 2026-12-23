import { CodeBlock } from '../../../components/CodeBlock';
import { OriasTzolkinNawalArtwork } from '@orias/ui';
import {
  MetaphysicsInspectionStage,
  type MetaphysicsInspectionCardEntry,
} from '../InspectionStage';

const TZOLKIN_INTERPRETATIONS: readonly MetaphysicsInspectionCardEntry[] = [
  {
    id: 'yellow-sun',
    eyebrow: 'Kin 40 · Solar Seal 20 · Ahau',
    title: 'Yellow Sun · Matahari Kuning',
    subtitle: 'Universal Fire · Enlightenment & Wholeness',
    badge: 'Tone 1 · Magnetic',
    preview: <OriasTzolkinNawalArtwork nawalId="yellow-sun" size={40} showAura={false} />,
    item: {
      id: 'yellow-sun',
      eyebrow: 'Kin 40 · Solar Seal 20 · Ahau',
      badge: 'Tone 1 · Magnetic',
      title: 'Yellow Sun — Matahari Kuning',
      subtitle: 'South · Yellow Castle · Universal Fire & Life',
      tone: 'prism',
      icon: <OriasTzolkinNawalArtwork nawalId="yellow-sun" size={64} showAura={false} />,
      keywords: ['Pencerahan', 'Api Semesta', 'Kehangatan'],
      summary:
        'Membawa cahaya kesadaran penuh yang menerangi arah komunitas serta mengingatkan setiap orang pada keutuhan dirinya.',
      sections: [
        {
          label: 'Esensi Nawal (Ahau)',
          content:
            'Kejernihan batin dan cinta tanpa syarat—energi matahari yang menyinari tanpa memilih-milih.',
        },
        {
          label: 'Oracle Cross',
          content:
            'Analog: Blue Storm (katalis perubahan) · Antipode: White Dog (kesetiaan hati) · Occult: Red Dragon (kelahiran baru).',
        },
        {
          label: 'Selaras Harian',
          content:
            'Bagikan kehangatan melalui tindakan sederhana dan hindari merasa harus memikul beban semua orang sendirian.',
        },
      ],
    },
  },
  {
    id: 'red-dragon',
    eyebrow: 'Kin 1 · Solar Seal 1 · Imix',
    title: 'Red Dragon · Naga Merah',
    subtitle: 'Nurturing Birth · Primal Trust & Initiation',
    badge: 'Tone 1 · Origin',
    preview: <OriasTzolkinNawalArtwork nawalId="red-dragon" size={40} showAura={false} />,
    item: {
      id: 'red-dragon',
      eyebrow: 'Kin 1 · Solar Seal 1 · Imix',
      badge: 'East · Initiation',
      title: 'Red Dragon — Naga Merah',
      subtitle: 'Red Eastern Castle · Kelahiran & Pemeliharaan',
      tone: 'prism',
      icon: <OriasTzolkinNawalArtwork nawalId="red-dragon" size={64} showAura={false} />,
      keywords: ['Kelahiran', 'Pemeliharaan', 'Kepercayaan Awal'],
      summary:
        'Segel pembuka siklus 260 hari—memercikkan keberanian untuk memulai babak baru sambil merawat fondasi kehidupan.',
      sections: [
        {
          label: 'Esensi Nawal (Imix)',
          content:
            'Energi penciptaan pertama yang hangat dan protektif; mengingatkan bahwa merawat diri adalah sumber tenaga berkarya.',
        },
        {
          label: 'Selaras Harian',
          content:
            'Mulai proyek yang lama tertunda hari ini dengan langkah paling lembut namun konsisten.',
        },
      ],
    },
  },
  {
    id: 'blue-storm',
    eyebrow: 'Kin 19 · Solar Seal 19 · Cauac',
    title: 'Blue Storm · Badai Biru',
    subtitle: 'Self-Generation · Catalytic Transformation',
    badge: 'Tone 6 · Rhythmic',
    preview: <OriasTzolkinNawalArtwork nawalId="blue-storm" size={40} showAura={false} />,
    item: {
      id: 'blue-storm',
      eyebrow: 'Kin 19 · Solar Seal 19 · Cauac',
      badge: 'West · Transform',
      title: 'Blue Storm — Badai Biru',
      subtitle: 'Blue Western Castle · Katalis Pembaruan Energi',
      tone: 'prism',
      icon: <OriasTzolkinNawalArtwork nawalId="blue-storm" size={64} showAura={false} />,
      keywords: ['Katalis', 'Transformasi', 'Energi Mandiri'],
      summary:
        'Pusaran energi pembaruan yang meruntuhkan pola usang secara cepat agar ruang baru yang jauh lebih hidup terbuka.',
      sections: [
        {
          label: 'Esensi Nawal (Cauac)',
          content:
            'Kapasitas regenerasi alami yang tinggi—semakin tenang pusat batinmu, semakin konstruktif perubahan di sekitarmu.',
        },
        {
          label: 'Selaras Harian',
          content:
            'Jadilah mata badai yang hening di tengah perubahan besar, lalu arahkan energinya pada inovasi.',
        },
      ],
    },
  },
  {
    id: 'white-wizard',
    eyebrow: 'Kin 14 · Solar Seal 14 · Ix',
    title: 'White Wizard · Penyihir Putih',
    subtitle: 'Timelessness · Enchantment & Receptivity',
    badge: 'Tone 1 · Enchant',
    preview: <OriasTzolkinNawalArtwork nawalId="white-wizard" size={40} showAura={false} />,
    item: {
      id: 'white-wizard',
      eyebrow: 'Kin 14 · Solar Seal 14 · Ix',
      badge: 'North · Refine',
      title: 'White Wizard — Penyihir Putih',
      subtitle: 'White Northern Castle · Keabadian & Daya Pikat Hati',
      tone: 'prism',
      icon: <OriasTzolkinNawalArtwork nawalId="white-wizard" size={64} showAura={false} />,
      keywords: ['Keheningan', 'Pesona Batin', 'Keselarasan'],
      summary:
        'Mengajarkan sihir sejati yang lahir dari kehadiran utuh di momen sekarang, tanpa manipulasi dan tanpa tergesa.',
      sections: [
        {
          label: 'Esensi Nawal (Ix)',
          content:
            'Koneksi langsung dengan kebijaksanaan hati; ketika pikiran hening, sinkronisitas mengalir dengan sendirinya.',
        },
      ],
    },
  },
];

const TZOLKIN_MODAL_CODE = [
  {
    id: 'provider',
    label: 'Magic Inspection',
    title: 'TzolkinInspection.tsx — OriasInterpretationProvider (system="tzolkin")',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
} from '@bayuharlanpriangga/orias-ui';

export function TzolkinCodexReading({ items }) {
  return (
    <OriasInterpretationProvider system="tzolkin" auraTone="gold" items={items}>
      <OriasInterpretationButton size={56} />
      {/* Klik Kin / Nawal untuk menyambar energi & membuka OriasTzolkinModal */}
    </OriasInterpretationProvider>
  );
}`,
  },
  {
    id: 'standalone',
    label: 'Standalone Modal',
    title: 'StandaloneTzolkinModal.tsx — OriasTzolkinModal',
    code: `import { OriasTzolkinModal } from '@bayuharlanpriangga/orias-ui';

<OriasTzolkinModal
  open={open}
  onClose={() => setOpen(false)}
  item={selectedKin}
/>`,
  },
] as const;

export function TzolkinInterpretation() {
  return (
    <div className="space-y-8 pb-12" data-testid="metafisika-tzolkin-interpretation">
      <MetaphysicsInspectionStage
        system="tzolkin"
        auraTone="prism"
        sectionTitle="01. Tzolkin Interpretation"
        testIdPrefix="tzolkin-interp"
        entries={TZOLKIN_INTERPRETATIONS}
        gridClassName="grid-cols-1 sm:grid-cols-2"
      />
      <CodeBlock tabs={TZOLKIN_MODAL_CODE} />
    </div>
  );
}
