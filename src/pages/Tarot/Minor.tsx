import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_MINOR_ARCANA,
  OriasButton,
  OriasPlaygroundCard,
  OriasTabs,
  OriasTarotCard,
  TAROT_MINOR_SUIT_ORDER,
  TAROT_SUIT_META,
  getMinorArcanaBySuit,
  type OriasTarotCardData,
  type OriasTarotMinorSuit,
} from '@orias/ui';
import { TarotCardModal } from './TarotCardModal';

type MinorFilter = 'all' | OriasTarotMinorSuit;

const MINOR_FILTER_TABS: readonly { id: MinorFilter; label: string }[] = [
  { id: 'all', label: 'Semua Elemen (56)' },
  { id: 'pentacles', label: 'Pentacles · Bumi (14)' },
  { id: 'swords', label: 'Swords · Udara (14)' },
  { id: 'cups', label: 'Cups · Air (14)' },
  { id: 'wands', label: 'Wands · Api (14)' },
];

const MINOR_CODE_TABS = [
  {
    id: 'suit',
    label: 'Filter Elemen Minor',
    title: 'MinorByElement.tsx — Mengambil Kartu Minor per Elemen',
    code: `import {
  OriasTarotCard,
  getMinorArcanaBySuit,
} from '@bayuharlanpriangga/orias-ui';

export function PentaclesGallery() {
  // Pilihan suit: 'pentacles' | 'swords' | 'cups' | 'wands'
  const pentacles = getMinorArcanaBySuit('pentacles');

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {pentacles.map((card) => (
        <OriasTarotCard key={card.id} card={card} size="sm" flippable />
      ))}
    </div>
  );
}`,
  },
  {
    id: 'full-deck',
    label: 'Semua 78 Kartu',
    title: 'fullTarotDeck.ts — Menggabungkan Major + Minor (78 Kartu)',
    code: `import {
  ORIAS_TAROT_DECK,
  drawRandomTarotCards,
  filterTarotDeck,
} from '@bayuharlanpriangga/orias-ui';

// 78 kartu lengkap (22 Major + 56 Minor)
console.log(ORIAS_TAROT_DECK.length); // 78

// Cari kartu elemen Udara (Swords)
const airCards = filterTarotDeck({ arcana: 'minor', suit: 'swords' });

// Tarik 5 kartu acak dari seluruh deck
const reading = drawRandomTarotCards(5, { allowReversed: true });`,
  },
] as const;

export function Minor() {
  const [activeSuit, setActiveSuit] = useState<MinorFilter>('all');
  const [allFaceDown, setAllFaceDown] = useState(false);
  const [allReversed, setAllReversed] = useState(false);
  const [selectedCard, setSelectedCard] = useState<OriasTarotCardData | null>(null);

  const visibleSuits: readonly OriasTarotMinorSuit[] =
    activeSuit === 'all' ? TAROT_MINOR_SUIT_ORDER : [activeSuit];

  return (
    <div className="space-y-10 pb-12" data-testid="tarot-subpage-minor">
      {/* Element Switcher Bar inside Minor Arcana */}
      <div
        data-testid="tarot-minor-element-controls"
        className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between bg-white/92 border border-[#D8E2F2] rounded-[16px] p-4 shadow-[0_2px_0_rgba(212,219,230,0.55)]"
      >
        <div className="space-y-1.5 min-w-0">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
            PENGELOMPOKAN ELEMEN MINOR ARCANA ({ORIAS_MINOR_ARCANA.length} KARTU)
          </p>
          <div className="overflow-x-auto orias-no-scrollbar">
            <OriasTabs<MinorFilter>
              ariaLabel="Filter elemen Minor Arcana"
              value={activeSuit}
              onChange={setActiveSuit}
              size="xs"
              tabs={MINOR_FILTER_TABS}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <OriasButton
            variant="ice"
            size="sm"
            iconId="swap"
            onClick={() => setAllFaceDown((prev) => !prev)}
          >
            <span>{allFaceDown ? 'Buka Semua' : 'Balik Belakang'}</span>
          </OriasButton>
          <OriasButton
            variant="outline"
            size="sm"
            iconId="reset"
            onClick={() => setAllReversed((prev) => !prev)}
          >
            <span>{allReversed ? 'Tegak' : 'Terbalik'}</span>
          </OriasButton>
        </div>
      </div>

      {/* Elemental Suit Sections (Pentacles, Swords, Cups, Wands) */}
      {visibleSuits.map((suit, suitIdx) => {
        const meta = TAROT_SUIT_META[suit];
        const cards = getMinorArcanaBySuit(suit);
        const sectionNo = String(suitIdx + 1).padStart(2, '0');

        return (
          <OriasPlaygroundCard
            key={suit}
            eyebrow={`ELEMEN ${meta.element.toUpperCase()} · ${meta.labelId.toUpperCase()} · 14 KARTU`}
            title={`${sectionNo}. ${meta.label} (${meta.element})`}
            description={meta.description}
            testId={`tarot-minor-suit-${suit}`}
            padding="lg"
            headerAction={
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] font-bold border"
                style={{
                  backgroundColor: meta.softBgHex,
                  borderColor: meta.borderHex,
                  color: meta.inkHex,
                }}
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: meta.accentHex }}
                />
                <span>Ace – 10 · Page · Knight · Queen · King</span>
              </span>
            }
            footer={`14 kartu ${meta.label} (${meta.element}) — klik kartu mana saja untuk melihat detail makna & menyalin JSX.`}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 justify-items-center">
              {cards.map((card) => (
                <OriasTarotCard
                  key={card.id}
                  card={card}
                  size="sm"
                  faceDown={allFaceDown}
                  reversed={allReversed}
                  showSubtitle
                  onClick={setSelectedCard}
                  className="w-full max-w-[168px]"
                />
              ))}
            </div>
          </OriasPlaygroundCard>
        );
      })}

      {/* Code Specifications */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            Pemakaian Aset Minor Arcana per Elemen
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Ambil seluruh 56 kartu Minor atau pisahkan langsung berdasarkan elemen (<code className="font-mono text-[#5227CC]">pentacles</code>, <code className="font-mono text-[#5227CC]">swords</code>, <code className="font-mono text-[#5227CC]">cups</code>, <code className="font-mono text-[#5227CC]">wands</code>).
          </p>
        </div>
        <CodeBlock tabs={MINOR_CODE_TABS} />
      </section>

      <TarotCardModal
        card={selectedCard}
        initialReversed={allReversed}
        onClose={() => setSelectedCard(null)}
      />
    </div>
  );
}
