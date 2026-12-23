import { CodeBlock } from '../../../components/CodeBlock';
import { OriasBaziArtwork } from '@orias/ui';
import {
  MetaphysicsInspectionStage,
  type MetaphysicsInspectionCardEntry,
} from '../InspectionStage';

const BAZI_INTERPRETATIONS: readonly MetaphysicsInspectionCardEntry[] = [
  {
    id: 'jia-wood',
    eyebrow: 'Day Master · Heavenly Stem',
    title: '甲 Jia · Yang Wood',
    subtitle: 'Pohon Tinggi · Integritas, Pertumbuhan & Visi',
    badge: 'Wood · Yang',
    preview: <OriasBaziArtwork symbol="jia" size={40} showAura={false} showSparkles={false} />,
    item: {
      id: 'jia-wood',
      eyebrow: 'Day Master · Heavenly Stem 01',
      badge: 'Yang Wood · 甲',
      title: 'Jia (甲) — Yang Wood Pillar',
      subtitle: 'Pohon Aras Raksasa · Teguh, Pelindung & Terus Bertumbuh',
      tone: 'prism',
      icon: <OriasBaziArtwork symbol="jia" size={64} showAura={false} />,
      keywords: ['Integritas', 'Pelopor', 'Pertumbuhan'],
      summary:
        'Seperti pohon besar yang menjulang ke langit, Day Master Jia berdiri teguh pada prinsip, melindungi sekitar, dan selalu mencari ruang tumbuh.',
      sections: [
        {
          label: 'Sifat Elemen (Wu Xing)',
          content:
            'Kuat dalam perencanaan jangka panjang, jujur, dan cenderung menjadi penopang utama bagi tim maupun keluarga.',
        },
        {
          label: 'Interaksi Elemen',
          content:
            'Membutuhkan Air (Water) untuk nutrisi akar dan Logam (Metal) secukupnya untuk memangkas ranting agar bentuk karya makin indah.',
        },
        {
          label: 'Saran Penyelarasan',
          content:
            'Latih fleksibilitas seperti bambu ketika menghadapi perubahan mendadak agar keteguhan tidak berubah menjadi kaku.',
        },
      ],
    },
  },
  {
    id: 'bing-fire',
    eyebrow: 'Month Pillar · Heavenly Stem',
    title: '丙 Bing · Yang Fire',
    subtitle: 'Matahari Terbit · Kehangatan, Karisma & Semangat',
    badge: 'Fire · Yang',
    preview: <OriasBaziArtwork symbol="bing" size={40} showAura={false} showSparkles={false} />,
    item: {
      id: 'bing-fire',
      eyebrow: 'Month Pillar · Heavenly Stem 03',
      badge: 'Yang Fire · 丙',
      title: 'Bing (丙) — Yang Fire Pillar',
      subtitle: 'Cahaya Surya · Optimisme, Kehadiran & Kedermawanan',
      tone: 'prism',
      icon: <OriasBaziArtwork symbol="bing" size={64} showAura={false} />,
      keywords: ['Kehangatan', 'Antusias', 'Terbuka'],
      summary:
        'Memancarkan energi hangat yang menghidupkan suasana, mudah menggerakkan orang lain lewat semangat yang tulus.',
      sections: [
        {
          label: 'Sifat Elemen (Wu Xing)',
          content:
            'Cepat bertindak, murah hati, dan tidak suka menyimpan dendam—seperti matahari yang selalu terbit kembali setiap pagi.',
        },
        {
          label: 'Interaksi Elemen',
          content:
            'Harmonis dengan Air (Water) sebagai cermin pantulan cahaya, dan menghangatkan Tanah (Earth) agar subur.',
        },
      ],
    },
  },
  {
    id: 'chen-earth',
    eyebrow: 'Year Pillar · Earthly Branch',
    title: '辰 Chen · Dragon Earth',
    subtitle: 'Naga Musim Semi · Reservoir Air & Ambisi Besar',
    badge: 'Earth · Branch',
    preview: <OriasBaziArtwork symbol="chen" size={40} showAura={false} showSparkles={false} />,
    item: {
      id: 'chen-earth',
      eyebrow: 'Year Pillar · Earthly Branch 05',
      badge: 'Earth · 辰 Dragon',
      title: 'Chen (辰) — Dragon Earth Branch',
      subtitle: 'Gudang Air Musim Semi · Visi Luas & Daya Tampung',
      tone: 'prism',
      icon: <OriasBaziArtwork symbol="chen" size={64} showAura={false} />,
      keywords: ['Reservoir', 'Strategis', 'Ambisi Mulia'],
      summary:
        'Cabang bumi Naga yang menyimpan potensi tersembunyi—tenang di permukaan namun kaya sumber daya dan gagasan besar.',
      sections: [
        {
          label: 'Hidden Stems (Qi Tersembunyi)',
          content:
            'Mengandung Wu (Yang Earth), Yi (Yin Wood), dan Gui (Yin Water)—menyatukan stabilitas, kreativitas, dan kebijaksanaan.',
        },
      ],
    },
  },
  {
    id: 'zi-water',
    eyebrow: 'Hour Pillar · Earthly Branch',
    title: '子 Zi · Rat Water',
    subtitle: 'Samudra Tengah Malam · Kecerdasan & Adaptasi',
    badge: 'Water · Branch',
    preview: <OriasBaziArtwork symbol="zi" size={40} showAura={false} showSparkles={false} />,
    item: {
      id: 'zi-water',
      eyebrow: 'Hour Pillar · Earthly Branch 01',
      badge: 'Water · 子 Rat',
      title: 'Zi (子) — Midnight Water Branch',
      subtitle: 'Air Murni · Strategi, Intuisi & Kelincahan Pikiran',
      tone: 'prism',
      icon: <OriasBaziArtwork symbol="zi" size={64} showAura={false} />,
      keywords: ['Cerdas', 'Adaptif', 'Strategis'],
      summary:
        'Air jernih tengah malam yang sangat peka membaca peluang, lincah menembus celah sempit, dan tajam dalam analisis.',
      sections: [
        {
          label: 'Sifat Elemen (Wu Xing)',
          content:
            'Mengalir tenang menuju tujuan jangka panjang; kuat dalam riset, negosiasi, dan membangun jejaring strategis.',
        },
      ],
    },
  },
];

const BAZI_MODAL_CODE = [
  {
    id: 'provider',
    label: 'Magic Inspection',
    title: 'BaziInspection.tsx — OriasInterpretationProvider (system="bazi")',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
} from '@bayuharlanpriangga/orias-ui';

export function BaziPillarsReading({ items }) {
  return (
    <OriasInterpretationProvider system="bazi" auraTone="emerald" items={items}>
      <OriasInterpretationButton size={56} />
      {/* Klik Pilar Stem/Branch untuk menyambar energi & membuka OriasBaziModal */}
    </OriasInterpretationProvider>
  );
}`,
  },
  {
    id: 'standalone',
    label: 'Standalone Modal',
    title: 'StandaloneBaziModal.tsx — OriasBaziModal',
    code: `import { OriasBaziModal } from '@bayuharlanpriangga/orias-ui';

<OriasBaziModal
  open={open}
  onClose={() => setOpen(false)}
  item={selectedPillar}
/>`,
  },
] as const;

export function BaziInterpretation() {
  return (
    <div className="space-y-8 pb-12" data-testid="metafisika-bazi-interpretation">
      <MetaphysicsInspectionStage
        system="bazi"
        auraTone="prism"
        sectionTitle="01. BaZi Interpretation"
        testIdPrefix="bazi-interp"
        entries={BAZI_INTERPRETATIONS}
        gridClassName="grid-cols-1 sm:grid-cols-2"
      />
      <CodeBlock tabs={BAZI_MODAL_CODE} />
    </div>
  );
}
