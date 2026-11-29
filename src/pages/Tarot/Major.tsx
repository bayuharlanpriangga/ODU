import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_MAJOR_ARCANA,
  OriasButton,
  OriasPlaygroundCard,
  OriasTarotCard,
  drawRandomTarotCards,
  type DrawnTarotCard,
  type OriasTarotCardData,
} from '@orias/ui';
import { TarotCardModal } from './TarotCardModal';

const MAJOR_CODE_TABS = [
  {
    id: 'single',
    label: 'Kartu Tunggal',
    title: 'TarotCardExample.tsx — Menampilkan Kartu Major Arcana 3D',
    code: `import { OriasTarotCard } from '@bayuharlanpriangga/orias-ui';

export function FeaturedStarCard() {
  return (
    <OriasTarotCard
      cardId="major-17"
      size="lg"
      flippable
      defaultFaceDown={false}
    />
  );
}`,
  },
  {
    id: 'spread',
    label: 'Tarik 3 Kartu',
    title: 'ThreeCardSpread.tsx — Tebaran Masa Lalu, Kini & Masa Depan',
    code: `import { useState } from 'react';
import {
  ORIAS_MAJOR_ARCANA,
  OriasButton,
  OriasTarotCard,
  drawRandomTarotCards,
} from '@bayuharlanpriangga/orias-ui';

export function ThreeCardSpread() {
  const [spread, setSpread] = useState(() =>
    drawRandomTarotCards(3, { pool: ORIAS_MAJOR_ARCANA, allowReversed: true })
  );

  return (
    <div className="space-y-4">
      <OriasButton
        variant="primary"
        onClick={() => setSpread(drawRandomTarotCards(3, { pool: ORIAS_MAJOR_ARCANA }))}
      >
        Acak 3 Kartu
      </OriasButton>
      <div className="flex flex-wrap gap-4">
        {spread.map((item) => (
          <OriasTarotCard
            key={item.card.id}
            card={item.card}
            reversed={item.reversed}
            defaultFaceDown
            flippable
          />
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    id: 'catalog',
    label: 'Data 22 Major',
    title: 'majorCatalog.ts — Mengakses Katalog 22 Major Arcana',
    code: `import {
  ORIAS_MAJOR_ARCANA,
  getTarotCardById,
} from '@bayuharlanpriangga/orias-ui';

// Total 22 kartu (0 The Fool — XXI The World)
console.log(ORIAS_MAJOR_ARCANA.length); // 22

// Ambil kartu berdasarkan ID
const sun = getTarotCardById('major-19');
console.log(sun?.name, sun?.uprightMeaning);`,
  },
] as const;

const SPREAD_POSITIONS = ['Masa Lalu', 'Masa Kini', 'Masa Depan'] as const;

export function Major() {
  const [allFaceDown, setAllFaceDown] = useState(false);
  const [allReversed, setAllReversed] = useState(false);
  const [selectedCard, setSelectedCard] = useState<OriasTarotCardData | null>(null);
  const [selectedReversed, setSelectedReversed] = useState(false);
  const [spread, setSpread] = useState<DrawnTarotCard[] | null>(null);
  const [spreadRevealed, setSpreadRevealed] = useState<boolean[]>([false, false, false]);

  const handleDrawThree = () => {
    const next = drawRandomTarotCards(3, {
      pool: ORIAS_MAJOR_ARCANA,
      allowReversed: true,
      reversedChance: 0.25,
    });
    setSpread(next);
    setSpreadRevealed([false, false, false]);
  };

  return (
    <div className="space-y-10 pb-12" data-testid="tarot-subpage-major">
      {/* Interactive 3-Card Mini Reading Drawer */}
      {spread && (
        <OriasPlaygroundCard
          eyebrow="TEBARAN 3 KARTU · KLIK UNTUK MEMBUKA"
          title="Ramalan Singkat Major Arcana"
          description="Klik setiap kartu tertutup untuk membalik 3D dan melihat maknanya, atau tarik ulang tebaran baru."
          stageTone="ice"
          testId="tarot-major-spread-playground"
          headerAction={
            <div className="flex flex-wrap items-center gap-2">
              <OriasButton
                variant="primary"
                size="sm"
                iconId="spark-magic"
                onClick={handleDrawThree}
              >
                <span>Acak Lagi</span>
              </OriasButton>
              <OriasButton
                variant="outline"
                size="sm"
                onClick={() => setSpread(null)}
              >
                <span>Tutup Tebaran</span>
              </OriasButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 justify-items-center">
            {spread.map((entry, idx) => {
              const revealed = spreadRevealed[idx];
              return (
                <div key={`${entry.card.id}-${idx}`} className="flex flex-col items-center gap-2.5 text-center max-w-[210px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#93D2FF] font-mono text-[10px] font-bold text-[#0A549E]">
                    0{idx + 1} · {SPREAD_POSITIONS[idx]}
                  </span>
                  <OriasTarotCard
                    card={entry.card}
                    size="md"
                    faceDown={!revealed}
                    reversed={entry.reversed}
                    flippable
                    onFlip={(nextFaceDown) =>
                      setSpreadRevealed((prev) =>
                        prev.map((val, i) => (i === idx ? !nextFaceDown : val))
                      )
                    }
                  />
                  {revealed ? (
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold text-[#5227CC]">
                        {entry.card.nameId} {entry.reversed ? '(Terbalik)' : '(Tegak)'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCard(entry.card);
                          setSelectedReversed(entry.reversed);
                        }}
                        className="text-[11px] font-mono font-bold text-[#0A549E] hover:underline cursor-pointer"
                      >
                        Lihat detail makna →
                      </button>
                    </div>
                  ) : (
                    <p className="text-[11px] text-[#545A6E]">Klik kartu untuk membuka</p>
                  )}
                </div>
              );
            })}
          </div>
        </OriasPlaygroundCard>
      )}

      {/* 01. Complete 22 Major Arcana Gallery */}
      <OriasPlaygroundCard
        eyebrow="MAJOR ARCANA · 22 ARKETIPE UTAMA (0 – XXI)"
        title="01. Koleksi Lengkap 22 Kartu Major Arcana"
        description="Setiap kartu memiliki ilustrasi vektor kristal Orias tersendiri, sisi belakang Grimoire, serta dukungan posisi tegak & terbalik. Klik kartu mana saja untuk inspeksi besar dan salin kode JSX-nya."
        testId="tarot-major-gallery"
        padding="lg"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasButton
              variant="citrine"
              size="sm"
              iconId="spark-magic"
              data-testid="tarot-draw-major-btn"
              onClick={handleDrawThree}
            >
              <span>Tarik 3 Kartu</span>
            </OriasButton>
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
        }
        footer="Total 22 kartu Major Arcana (0 The Fool hingga XXI The World) — siap diimpor langsung dari @bayuharlanpriangga/orias-ui."
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 justify-items-center">
          {ORIAS_MAJOR_ARCANA.map((card) => (
            <OriasTarotCard
              key={card.id}
              card={card}
              size="sm"
              faceDown={allFaceDown}
              reversed={allReversed}
              showSubtitle
              onClick={(clicked) => {
                setSelectedCard(clicked);
                setSelectedReversed(allReversed);
              }}
              className="w-full max-w-[168px]"
            />
          ))}
        </div>
      </OriasPlaygroundCard>

      {/* 02. Code Specifications */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            02. Pemakaian Aset Major Arcana di Proyek Tarot
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Gunakan komponen <code className="font-mono text-[#5227CC]">OriasTarotCard</code> dan helper <code className="font-mono text-[#5227CC]">drawRandomTarotCards</code> langsung dari paket library.
          </p>
        </div>
        <CodeBlock tabs={MAJOR_CODE_TABS} />
      </section>

      <TarotCardModal
        card={selectedCard}
        initialReversed={selectedReversed}
        onClose={() => setSelectedCard(null)}
      />
    </div>
  );
}
