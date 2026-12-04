import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  ORIAS_TZOLKIN_CASTLES,
  OriasButton,
  OriasModal,
  OriasPlaygroundCard,
  OriasTzolkinCastleArtwork,
  TZOLKIN_COLOR_META,
  type OriasTzolkinCastleData,
} from '@orias/ui';

const CASTLE_CODE_TABS = [
  {
    id: 'castle-grid',
    label: 'Aset Tzolkin Castle',
    title: 'TzolkinCastlesGrid.tsx — Menampilkan 5 Istana Warna Tzolk’in Borderless',
    code: `import {
  ORIAS_TZOLKIN_CASTLES,
  OriasTzolkinCastleArtwork,
} from '@bayuharlanpriangga/orias-ui';

export function TzolkinCastlesGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {ORIAS_TZOLKIN_CASTLES.map((castle) => (
        <OriasTzolkinCastleArtwork key={castle.id} castle={castle} size={220} />
      ))}
    </div>
  );
}`,
  },
  {
    id: 'castle-single',
    label: 'Castle by ID',
    title: 'SingleCastle.tsx — Memilih Castle Spesifik (Red/White/Blue/Yellow/Green)',
    code: `import { OriasTzolkinCastleArtwork } from '@bayuharlanpriangga/orias-ui';

export function CentralGreenCastle() {
  // Pilihan ID: 'red-castle' | 'white-castle' | 'blue-castle' | 'yellow-castle' | 'green-castle'
  return <OriasTzolkinCastleArtwork castleId="green-castle" size={260} />;
}`,
  },
] as const;

export function Castle() {
  const [selectedCastle, setSelectedCastle] = useState<OriasTzolkinCastleData | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedMeta = selectedCastle ? TZOLKIN_COLOR_META[selectedCastle.color] : null;
  const selectedSnippet = selectedCastle
    ? `<OriasTzolkinCastleArtwork castleId="${selectedCastle.id}" size={240} />`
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
        title="01. Tzolk'in Castle"
        testId="tzolkin-castle-gallery"
        padding="lg"
      >
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 py-4 justify-items-center">
          {ORIAS_TZOLKIN_CASTLES.map((castle) => (
            <button
              key={castle.id}
              type="button"
              data-testid={`tzolkin-castle-item-${castle.id}`}
              onClick={() => {
                setCopied(false);
                setSelectedCastle(castle);
              }}
              className="group flex flex-col items-center text-center gap-2 focus:outline-none cursor-pointer"
            >
              <div className="w-56 h-44 sm:w-64 sm:h-52 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.06] group-active:scale-95">
                <OriasTzolkinCastleArtwork castle={castle} />
              </div>

              <div className="space-y-0.5">
                <p className="font-display text-sm sm:text-[15px] font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors">
                  {castle.name}
                </p>
                <p className="font-mono text-[10.5px] text-[#545A6E]">
                  {castle.kinRange}
                </p>
              </div>
            </button>
          ))}
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#1A1429]">
          02. Pemakaian Aset Tzolkin Castle di Library
        </h2>
        <CodeBlock tabs={[...CASTLE_CODE_TABS]} />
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
            <div className="md:col-span-6 flex justify-center py-2">
              <OriasTzolkinCastleArtwork castle={selectedCastle} size={248} />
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
