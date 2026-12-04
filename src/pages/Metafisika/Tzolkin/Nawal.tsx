import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasButton,
  OriasModal,
  OriasPlaygroundCard,
  OriasTzolkinNawalArtwork,
  TZOLKIN_COLOR_META,
  TZOLKIN_NAWAL_COLOR_ORDER,
  getTzolkinNawalsByColor,
  type OriasTzolkinNawalData,
} from '@orias/ui';

const NAWAL_CODE_TABS = [
  {
    id: 'single',
    label: 'Aset Nawal Borderless',
    title: 'NawalShowcase.tsx — Menampilkan Medallion Tzolkin Nawal Borderless',
    code: `import { OriasTzolkinNawalArtwork } from '@bayuharlanpriangga/orias-ui';

export function DailyNawalEmblems() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <OriasTzolkinNawalArtwork nawalId="blue-eagle" size={140} />
      <OriasTzolkinNawalArtwork nawalId="red-dragon" size={140} />
      <OriasTzolkinNawalArtwork nawalId="yellow-sun" size={140} />
    </div>
  );
}`,
  },
  {
    id: 'color-group',
    label: 'Kelompok Warna Nawal',
    title: 'NawalByColor.tsx — Mengambil Nawal Berdasarkan Kelompok Warna',
    code: `import {
  OriasTzolkinNawalArtwork,
  getTzolkinNawalsByColor,
} from '@bayuharlanpriangga/orias-ui';

// Pilihan warna: 'red' | 'white' | 'blue' | 'yellow'
const blueNawals = getTzolkinNawalsByColor('blue');

export function BlueNawalGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
      {blueNawals.map((nawal) => (
        <OriasTzolkinNawalArtwork key={nawal.id} nawal={nawal} size={132} />
      ))}
    </div>
  );
}`,
  },
] as const;

export function Nawal() {
  const [selectedNawal, setSelectedNawal] = useState<OriasTzolkinNawalData | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedMeta = selectedNawal ? TZOLKIN_COLOR_META[selectedNawal.color] : null;
  const selectedSnippet = selectedNawal
    ? `<OriasTzolkinNawalArtwork nawalId="${selectedNawal.id}" size={140} />`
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
    <div className="space-y-10 pb-12" data-testid="metafisika-subpage-tzolkin-nawal">
      {TZOLKIN_NAWAL_COLOR_ORDER.map((colorKey, idx) => {
        const meta = TZOLKIN_COLOR_META[colorKey];
        const nawals = getTzolkinNawalsByColor(colorKey);
        const secNo = String(idx + 1).padStart(2, '0');

        return (
          <OriasPlaygroundCard
            key={colorKey}
            title={`${secNo}. ${meta.label} Nawals`}
            testId={`tzolkin-nawal-group-${colorKey}`}
            padding="lg"
          >
            <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-7 py-2">
              {nawals.map((nawal) => (
                <button
                  key={nawal.id}
                  type="button"
                  data-testid={`tzolkin-nawal-item-${nawal.id}`}
                  onClick={() => {
                    setCopied(false);
                    setSelectedNawal(nawal);
                  }}
                  className="group flex flex-col items-center text-center gap-2 focus:outline-none cursor-pointer"
                >
                  <div className="w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.07] group-active:scale-95">
                    <OriasTzolkinNawalArtwork nawal={nawal} />
                  </div>

                  <div className="space-y-0.5">
                    <p className="font-display text-sm font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors">
                      {nawal.name}
                    </p>
                    <p className="font-mono text-[10.5px] text-[#545A6E]">
                      {nawal.mayanName}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </OriasPlaygroundCard>
        );
      })}

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#1A1429]">
          Pemakaian Aset Tzolkin Nawal di Library
        </h2>
        <CodeBlock tabs={[...NAWAL_CODE_TABS]} />
      </section>

      {/* Nawal Detail Inspector Modal */}
      {selectedNawal && selectedMeta && (
        <OriasModal
          open={Boolean(selectedNawal)}
          onClose={() => setSelectedNawal(null)}
          size="lg"
          testId="tzolkin-nawal-detail-modal"
          eyebrow={`Tzolkin Nawal #${String(selectedNawal.number).padStart(2, '0')} · ${selectedMeta.labelId}`}
          title={`${selectedNawal.name} · ${selectedNawal.mayanName}`}
          subtitle={selectedNawal.nameId}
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
                  onClick={() => setSelectedNawal(null)}
                >
                  <span>Tutup</span>
                </OriasButton>
              </div>
            </div>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 flex justify-center py-2">
              <OriasTzolkinNawalArtwork nawal={selectedNawal} size={184} />
            </div>

            <div className="md:col-span-7 space-y-4 min-w-0">
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Kekuatan', val: selectedNawal.power },
                  { label: 'Aksi', val: selectedNawal.action },
                  { label: 'Esensi', val: selectedNawal.essence },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[12px] p-3 border text-center"
                    style={{
                      backgroundColor: selectedMeta.palette.softBg,
                      borderColor: selectedMeta.palette.border,
                    }}
                  >
                    <p
                      className="font-mono text-[9.5px] font-bold uppercase"
                      style={{ color: selectedMeta.palette.ink }}
                    >
                      {stat.label}
                    </p>
                    <p className="font-display text-xs font-bold text-[#1A1429] mt-0.5">
                      {stat.val}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-[14px] bg-[#F8FAFD] border border-[#E2E8F2] p-4 space-y-1.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                  Karakter &amp; Makna Nawal
                </p>
                <p className="text-xs sm:text-[13px] text-[#1A1429] leading-relaxed">
                  {selectedNawal.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#545A6E]">
                <span>Arah: <strong className="text-[#1A1429]">{selectedNawal.direction}</strong></span>
                <span>·</span>
                <span>Nama Maya: <strong className="text-[#1A1429]">{selectedNawal.mayanName}</strong></span>
                <span>·</span>
                <span>ID: <strong className="text-[#5227CC]">{selectedNawal.id}</strong></span>
              </div>
            </div>
          </div>
        </OriasModal>
      )}
    </div>
  );
}
