import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_TZOLKIN_CASTLES,
  OriasButton,
  OriasModal,
  OriasPlaygroundCard,
  OriasTabs,
  OriasTzolkinCastleCard,
  TZOLKIN_COLOR_META,
  type OriasTzolkinCastleColor,
  type OriasTzolkinCastleData,
} from '@orias/ui';

type CastleColorFilter = 'all' | OriasTzolkinCastleColor;

const CASTLE_COLOR_TABS: readonly { id: CastleColorFilter; label: string }[] = [
  { id: 'all', label: 'Semua Castle (5)' },
  { id: 'red', label: 'Red Castle' },
  { id: 'white', label: 'White Castle' },
  { id: 'blue', label: 'Blue Castle' },
  { id: 'yellow', label: 'Yellow Castle' },
  { id: 'green', label: 'Green Castle' },
];

const CASTLE_CODE_TABS = [
  {
    id: 'castle-card',
    label: 'Aset Tzolkin Castle',
    title: 'TzolkinCastlesGrid.tsx — Menampilkan 5 Istana Warna Tzolk’in',
    code: `import {
  ORIAS_TZOLKIN_CASTLES,
  OriasTzolkinCastleCard,
} from '@bayuharlanpriangga/orias-ui';

export function TzolkinCastlesGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {ORIAS_TZOLKIN_CASTLES.map((castle) => (
        <OriasTzolkinCastleCard key={castle.id} castle={castle} />
      ))}
    </div>
  );
}`,
  },
  {
    id: 'castle-single',
    label: 'Castle by ID',
    title: 'SingleCastle.tsx — Memilih Castle Spesifik (Red/White/Blue/Yellow/Green)',
    code: `import { OriasTzolkinCastleCard } from '@bayuharlanpriangga/orias-ui';

export function CentralGreenCastle() {
  // Pilihan ID: 'red-castle' | 'white-castle' | 'blue-castle' | 'yellow-castle' | 'green-castle'
  return <OriasTzolkinCastleCard castleId="green-castle" size="lg" />;
}`,
  },
] as const;

export function TzolkinCastle() {
  const [activeColor, setActiveColor] = useState<CastleColorFilter>('all');
  const [selectedCastle, setSelectedCastle] = useState<OriasTzolkinCastleData | null>(null);
  const [copied, setCopied] = useState(false);

  const visibleCastles =
    activeColor === 'all'
      ? ORIAS_TZOLKIN_CASTLES
      : ORIAS_TZOLKIN_CASTLES.filter((c) => c.color === activeColor);

  const selectedMeta = selectedCastle ? TZOLKIN_COLOR_META[selectedCastle.color] : null;
  const selectedSnippet = selectedCastle
    ? `<OriasTzolkinCastleCard castleId="${selectedCastle.id}" size="md" />`
    : '';

  const handleCopy = async () => {
    if (!selectedSnippet) return;
    try {
      await navigator.clipboard.writeText(selectedSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-10 pb-12" data-testid="metafisika-subpage-tzolkin-castle">
      <OriasPlaygroundCard
        eyebrow="5 TZOLKIN CASTLES · SIKLUS 260 KIN (5 × 52 HARI)"
        title="01. Koleksi 5 Istana Warna Tzolk'in (Red · White · Blue · Yellow · Green)"
        description="Setiap Castle memiliki arsitektur fantasi magis-playful tersendiri dan warna yang menyesuaikan kelompoknya — mulai dari Red Castle (Timur), White Castle (Utara), Blue Castle (Barat), Yellow Castle (Selatan), hingga Green Castle (Tengah)."
        testId="tzolkin-castle-gallery"
        padding="lg"
        toolbar={
          <div className="w-full overflow-x-auto orias-no-scrollbar">
            <OriasTabs<CastleColorFilter>
              ariaLabel="Filter warna Tzolkin Castle"
              value={activeColor}
              onChange={setActiveColor}
              size="xs"
              tabs={CASTLE_COLOR_TABS}
            />
          </div>
        }
        footer="Klik istana mana saja untuk melihat pratinjau besar, rentang Kin, tema pelataran, dan menyalin kode JSX-nya."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 justify-items-center">
          {visibleCastles.map((castle) => (
            <OriasTzolkinCastleCard
              key={castle.id}
              castle={castle}
              size="md"
              onClick={(item) => {
                setCopied(false);
                setSelectedCastle(item);
              }}
            />
          ))}
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            02. Pemakaian Aset Tzolkin Castle di Library
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Gunakan <code className="font-mono text-[#5227CC]">OriasTzolkinCastleCard</code> atau <code className="font-mono text-[#5227CC]">OriasTzolkinCastleArtwork</code> langsung dari <code className="font-mono text-[#5227CC]">@bayuharlanpriangga/orias-ui</code>.
          </p>
        </div>
        <CodeBlock tabs={CASTLE_CODE_TABS} />
      </section>

      {/* Castle Detail Modal */}
      {selectedCastle && selectedMeta && (
        <OriasModal
          open={Boolean(selectedCastle)}
          onClose={() => setSelectedCastle(null)}
          size="lg"
          testId="tzolkin-castle-detail-modal"
          eyebrow={`Istana 0${selectedCastle.number} · ${selectedCastle.kinRange}`}
          title={selectedCastle.name}
          subtitle={`${selectedCastle.nameId} · ${selectedCastle.court}`}
          footer={
            <div className="flex flex-wrap items-center justify-between gap-2.5 w-full">
              <code className="text-[11px] font-mono text-[#5227CC] bg-[#F4F0FF] border border-[#DFD4FC] rounded-[9px] px-2.5 py-1.5 truncate max-w-full sm:max-w-[360px]">
                {selectedSnippet}
              </code>
              <div className="flex items-center gap-2 ml-auto">
                <OriasButton
                  variant="ice"
                  size="sm"
                  iconId={copied ? 'check-bezel' : 'copy'}
                  onClick={handleCopy}
                >
                  <span>{copied ? 'JSX Tersalin!' : 'Salin JSX'}</span>
                </OriasButton>
                <OriasButton
                  variant="primary"
                  size="sm"
                  onClick={() => setSelectedCastle(null)}
                >
                  <span>Tutup</span>
                </OriasButton>
              </div>
            </div>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-6 flex justify-center">
              <OriasTzolkinCastleCard
                castle={selectedCastle}
                size="lg"
                interactive={false}
              />
            </div>

            <div className="md:col-span-6 space-y-4 min-w-0">
              <div className="flex flex-wrap gap-1.5">
                {selectedCastle.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 rounded-full border text-[11px] font-semibold"
                    style={{
                      backgroundColor: selectedMeta.palette.softBg,
                      borderColor: selectedMeta.palette.border,
                      color: selectedMeta.palette.ink,
                    }}
                  >
                    ✦ {kw}
                  </span>
                ))}
              </div>

              <div className="rounded-[14px] bg-[#F8FAFD] border border-[#E2E8F2] p-4 space-y-1.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                  {selectedCastle.theme}
                </p>
                <p className="text-xs sm:text-[13px] text-[#1A1429] leading-relaxed">
                  {selectedCastle.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-[11px] bg-[#F5F7FC] border border-[#DCE4F2] p-3">
                  <p className="font-mono text-[9.5px] font-bold uppercase text-[#545A6E]">Arah &amp; Peran</p>
                  <p className="font-bold text-[#1A1429] mt-0.5">{selectedCastle.direction} · {selectedMeta.role}</p>
                </div>
                <div className="rounded-[11px] bg-[#F5F7FC] border border-[#DCE4F2] p-3">
                  <p className="font-mono text-[9.5px] font-bold uppercase text-[#545A6E]">Rentang Siklus</p>
                  <p className="font-bold text-[#1A1429] mt-0.5">{selectedCastle.kinRange}</p>
                </div>
              </div>
            </div>
          </div>
        </OriasModal>
      )}
    </div>
  );
}
