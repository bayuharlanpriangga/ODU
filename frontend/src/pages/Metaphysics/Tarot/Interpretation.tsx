import { CodeBlock } from '../../../components/CodeBlock';
import {
  ORIAS_MAJOR_ARCANA,
  OriasTarotArtwork,
  getMinorArcanaBySuit,
  getTarotCardById,
  type OriasTarotCardData,
} from '@orias/ui';
import {
  MetaphysicsInspectionStage,
  type MetaphysicsInspectionCardEntry,
} from '../InspectionStage';

const STAR_CARD: OriasTarotCardData = getTarotCardById('major-17') ?? ORIAS_MAJOR_ARCANA[0];
const MAGICIAN_CARD: OriasTarotCardData = getTarotCardById('major-01') ?? ORIAS_MAJOR_ARCANA[1];
const QUEEN_CUPS_CARD: OriasTarotCardData =
  getMinorArcanaBySuit('cups').find((c) => c.rank === 'queen') ?? ORIAS_MAJOR_ARCANA[2];
const ACE_WANDS_CARD: OriasTarotCardData =
  getMinorArcanaBySuit('wands').find((c) => c.rank === 'ace') ?? ORIAS_MAJOR_ARCANA[3];

const TAROT_INTERPRETATIONS: readonly MetaphysicsInspectionCardEntry[] = [
  {
    id: STAR_CARD.id,
    eyebrow: `Major Arcana · ${STAR_CARD.roman}`,
    title: `${STAR_CARD.name} · ${STAR_CARD.nameId}`,
    subtitle: 'Harapan, Pemulihan Jiwa & Kejernihan Visi',
    badge: 'Upright',
    preview: <OriasTarotArtwork card={STAR_CARD} className="w-9 h-9" />,
    item: {
      id: STAR_CARD.id,
      eyebrow: `Major Arcana · ${STAR_CARD.roman} · ${STAR_CARD.element}`,
      badge: 'Upright',
      title: `${STAR_CARD.name} — ${STAR_CARD.nameId}`,
      subtitle: 'Arcana Pemulihan · Inspirasi & Kejernihan Batin',
      tone: 'prism',
      icon: <OriasTarotArtwork card={STAR_CARD} className="w-16 h-16" />,
      keywords: STAR_CARD.keywords,
      summary:
        'Setelah badai dan keraguan, cahaya tenang turun memandu langkahmu menuju masa depan yang selaras dengan hati.',
      sections: [
        { label: 'Makna Upright', content: STAR_CARD.uprightMeaning },
        { label: 'Sisi Bayangan (Reversed)', content: STAR_CARD.reversedMeaning },
        {
          label: 'Pesan Oracle',
          content:
            'Biarkan karya dan niatmu bersinar tulus tanpa perlu terburu-buru membuktikan apa pun kepada dunia.',
        },
      ],
    },
  },
  {
    id: MAGICIAN_CARD.id,
    eyebrow: `Major Arcana · ${MAGICIAN_CARD.roman}`,
    title: `${MAGICIAN_CARD.name} · ${MAGICIAN_CARD.nameId}`,
    subtitle: 'Manifestasi, Fokus Kehendak & Penguasaan Elemen',
    badge: 'Upright',
    preview: <OriasTarotArtwork card={MAGICIAN_CARD} className="w-9 h-9" />,
    item: {
      id: MAGICIAN_CARD.id,
      eyebrow: `Major Arcana · ${MAGICIAN_CARD.roman} · ${MAGICIAN_CARD.element}`,
      badge: 'Upright',
      title: `${MAGICIAN_CARD.name} — ${MAGICIAN_CARD.nameId}`,
      subtitle: 'Arcana Manifestasi · Kehendak & Keahlian Nyata',
      tone: 'prism',
      icon: <OriasTarotArtwork card={MAGICIAN_CARD} className="w-16 h-16" />,
      keywords: MAGICIAN_CARD.keywords,
      summary:
        'Seluruh alat yang kamu butuhkan sudah ada di atas meja—kini waktunya menyatukan visi dengan tindakan terarah.',
      sections: [
        { label: 'Makna Upright', content: MAGICIAN_CARD.uprightMeaning },
        { label: 'Sisi Bayangan (Reversed)', content: MAGICIAN_CARD.reversedMeaning },
      ],
    },
  },
  {
    id: QUEEN_CUPS_CARD.id,
    eyebrow: 'Minor Arcana · Cups',
    title: `${QUEEN_CUPS_CARD.name} · ${QUEEN_CUPS_CARD.nameId}`,
    subtitle: 'Intuisi Mendalam, Empati & Ketenangan Rasa',
    badge: QUEEN_CUPS_CARD.element,
    preview: <OriasTarotArtwork card={QUEEN_CUPS_CARD} className="w-9 h-9" />,
    item: {
      id: QUEEN_CUPS_CARD.id,
      eyebrow: 'Minor Arcana · Suit of Cups',
      badge: QUEEN_CUPS_CARD.element,
      title: `${QUEEN_CUPS_CARD.name} — ${QUEEN_CUPS_CARD.nameId}`,
      subtitle: 'Elemen Air · Empati Jernih & Kecerdasan Hati',
      tone: 'prism',
      icon: <OriasTarotArtwork card={QUEEN_CUPS_CARD} className="w-16 h-16" />,
      keywords: QUEEN_CUPS_CARD.keywords,
      summary:
        'Kedewasaan emosional yang mampu mendengarkan tanpa larut, menjadikan intuisi sebagai kompas yang lembut namun tajam.',
      sections: [
        { label: 'Makna Upright', content: QUEEN_CUPS_CARD.uprightMeaning },
        { label: 'Sisi Bayangan (Reversed)', content: QUEEN_CUPS_CARD.reversedMeaning },
      ],
    },
  },
  {
    id: ACE_WANDS_CARD.id,
    eyebrow: 'Minor Arcana · Wands',
    title: `${ACE_WANDS_CARD.name} · ${ACE_WANDS_CARD.nameId}`,
    subtitle: 'Percikan Api Baru, Keberanian & Momentum Awal',
    badge: ACE_WANDS_CARD.element,
    preview: <OriasTarotArtwork card={ACE_WANDS_CARD} className="w-9 h-9" />,
    item: {
      id: ACE_WANDS_CARD.id,
      eyebrow: 'Minor Arcana · Suit of Wands',
      badge: ACE_WANDS_CARD.element,
      title: `${ACE_WANDS_CARD.name} — ${ACE_WANDS_CARD.nameId}`,
      subtitle: 'Elemen Api · Percikan Awal & Semangat Penciptaan',
      tone: 'prism',
      icon: <OriasTarotArtwork card={ACE_WANDS_CARD} className="w-16 h-16" />,
      keywords: ACE_WANDS_CARD.keywords,
      summary:
        'Ledakan inspirasi segar yang mengajakmu melompat melampaui rutinitas lama menuju petualangan kreatif baru.',
      sections: [
        { label: 'Makna Upright', content: ACE_WANDS_CARD.uprightMeaning },
        { label: 'Sisi Bayangan (Reversed)', content: ACE_WANDS_CARD.reversedMeaning },
      ],
    },
  },
];

const TAROT_MODAL_CODE = [
  {
    id: 'provider',
    label: 'Magic Inspection',
    title: 'TarotInspection.tsx — OriasInterpretationProvider (system="tarot")',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
} from '@bayuharlanpriangga/orias-ui';

export function TarotSpreadReading({ items }) {
  return (
    <OriasInterpretationProvider system="tarot" auraTone="indigo" items={items}>
      <OriasInterpretationButton size={56} />
      {/* Klik kartu Tarot untuk menyambar energi & membuka OriasTarotModal */}
    </OriasInterpretationProvider>
  );
}`,
  },
  {
    id: 'standalone',
    label: 'Standalone Modal',
    title: 'StandaloneTarotModal.tsx — OriasTarotModal',
    code: `import { OriasTarotModal } from '@bayuharlanpriangga/orias-ui';

<OriasTarotModal
  open={open}
  onClose={() => setOpen(false)}
  item={selectedCard}
/>`,
  },
] as const;

export function TarotInterpretation() {
  return (
    <div className="space-y-8 pb-12" data-testid="metafisika-tarot-interpretation">
      <MetaphysicsInspectionStage
        system="tarot"
        auraTone="prism"
        sectionTitle="01. Tarot Interpretation"
        testIdPrefix="tarot-interp"
        entries={TAROT_INTERPRETATIONS}
        gridClassName="grid-cols-1 sm:grid-cols-2"
      />
      <CodeBlock tabs={TAROT_MODAL_CODE} />
    </div>
  );
}
