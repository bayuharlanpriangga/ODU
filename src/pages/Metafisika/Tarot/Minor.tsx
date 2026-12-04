import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasTarotCard,
  TAROT_MINOR_SUIT_ORDER,
  TAROT_SUIT_META,
  getMinorArcanaBySuit,
  type OriasTarotCardData,
} from '@orias/ui';
import { TarotCardModal } from '../TarotCardModal';

const MINOR_CODE_TABS = [
  {
    id: 'suit',
    label: 'Filter Elemen Minor',
    title: 'MinorByElement.tsx — Mengambil Kartu Tarot Minor per Elemen',
    code: `import {
  OriasTarotCard,
  getMinorArcanaBySuit,
} from '@bayuharlanpriangga/orias-ui';

export function PentaclesGallery() {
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
    title: 'fullTarotDeck.ts — Menggabungkan Tarot Mayor + Minor (78 Kartu)',
    code: `import {
  ORIAS_TAROT_DECK,
  drawRandomTarotCards,
  filterTarotDeck,
} from '@bayuharlanpriangga/orias-ui';

console.log(ORIAS_TAROT_DECK.length); // 78
const airCards = filterTarotDeck({ arcana: 'minor', suit: 'swords' });
const reading = drawRandomTarotCards(5, { allowReversed: true });`,
  },
] as const;

export function Minor() {
  const [allFaceDown, setAllFaceDown] = useState(false);
  const [allReversed, setAllReversed] = useState(false);
  const [selectedCard, setSelectedCard] = useState<OriasTarotCardData | null>(null);

  return (
    <div className="space-y-10 pb-12" data-testid="metafisika-subpage-tarot-minor">
      {TAROT_MINOR_SUIT_ORDER.map((suit, suitIdx) => {
        const meta = TAROT_SUIT_META[suit];
        const cards = getMinorArcanaBySuit(suit);
        const sectionNo = String(suitIdx + 1).padStart(2, '0');

        return (
          <OriasPlaygroundCard
            key={suit}
            title={`${sectionNo}. ${meta.label}`}
            testId={`tarot-minor-suit-${suit}`}
            padding="lg"
            headerAction={
              suitIdx === 0 ? (
                <div className="flex flex-wrap items-center gap-2">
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
              ) : undefined
            }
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

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#1A1429]">
          Pemakaian Aset Tarot Minor per Elemen
        </h2>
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
