import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_TZOLKIN_NAWALS,
  OriasButton,
  OriasModal,
  OriasPlaygroundCard,
  OriasTabs,
  OriasTzolkinNawalCard,
  TZOLKIN_COLOR_META,
  TZOLKIN_NAWAL_COLOR_ORDER,
  getTzolkinNawalsByColor,
  type OriasTzolkinNawalColor,
  type OriasTzolkinNawalData,
} from '@orias/ui';

type NawalColorFilter = 'all' | OriasTzolkinNawalColor;

const NAWAL_COLOR_TABS: readonly { id: NawalColorFilter; label: string }[] = [
  { id: 'all', label: 'Semua Warna (20)' },
  { id: 'red', label: 'Red · Merah (5)' },
  { id: 'white', label: 'White · Putih (5)' },
  { id: 'blue', label: 'Blue · Biru (5)' },
  { id: 'yellow', label: 'Yellow · Kuning (5)' },
];

const NAWAL_CODE_TABS = [
  {
    id: 'single',
    label: 'Aset Nawal Tunggal',
    title: 'NawalShowcase.tsx — Menampilkan Kartu Aset Tzolkin Nawal',
    code: `import { OriasTzolkinNawalCard } from '@bayuharlanpriangga/orias-ui';

export function DailyNawalCard() {
  return (
    <div className="flex flex-wrap gap-4">
      <OriasTzolkinNawalCard nawalId="blue-eagle" size="md" />
      <OriasTzolkinNawalCard nawalId="red-serpent" size="md" />
    </div>
  );
}`,
  },
  {
    id: 'color-group',
    label: 'Kelompok Warna Nawal',
    title: 'NawalByColor.tsx — Mengambil Nawal Berdasarkan Kelompok Warna',
    code: `import {
  OriasTzolkinNawalCard,
  getTzolkinNawalsByColor,
} from '@bayuharlanpriangga/orias-ui';

// Pilihan warna: 'red' | 'white' | 'blue' | 'yellow'
const blueNawals = getTzolkinNawalsByColor('blue');

export function BlueNawalGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
      {blueNawals.map((nawal) => (
        <OriasTzolkinNawalCard key={nawal.id} nawal={nawal} />
      ))}
    </div>
  );
}`,
  },
] as const;

export function TzolkinNawal() {
  const [activeColor, setActiveColor] = useState<NawalColorFilter>('all');
  const [selectedNawal, setSelectedNawal] = useState<OriasTzolkinNawalData | null>(null);
  const [copied, setCopied] = useState(false);

  const visibleColors: readonly OriasTzolkinNawalColor[] =
    activeColor === 'all' ? TZOLKIN_NAWAL_COLOR_ORDER : [activeColor];

  const selectedMeta = selectedNawal ? TZOLKIN_COLOR_META[selectedNawal.color] : null;
  const selectedSnippet = selectedNawal
    ? `<OriasTzolkinNawalCard nawalId="${selectedNawal.id}" size="md" />`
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
      {/* Subtab Pengelompokan Warna Tipe Tzolk'in */}
      <div
        data-testid="tzolkin-nawal-color-subtabs"
        className="flex flex-col gap-2.5 bg-white/92 border border-[#D8E2F2] rounded-[16px] p-4 shadow-[0_2px_0_rgba(212,219,230,0.55)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
            SUBTAB KELOMPOK WARNA TZOLKIN NAWAL ({ORIAS_TZOLKIN_NAWALS.length} SOLAR SEALS)
          </p>
          <span className="font-mono text-[10.5px] text-[#545A6E]">
            Red · White · Blue · Yellow
          </span>
        </div>

        <div className="overflow-x-auto orias-no-scrollbar">
          <OriasTabs<NawalColorFilter>
            ariaLabel="Subtab kelompok warna Tzolkin Nawal"
            value={activeColor}
            onChange={setActiveColor}
            size="xs"
            tabs={NAWAL_COLOR_TABS}
          />
        </div>
      </div>

      {/* Color-Matched Playground Sections */}
      {visibleColors.map((colorKey, idx) => {
        const meta = TZOLKIN_COLOR_META[colorKey];
        const p = meta.palette;
        const nawals = getTzolkinNawalsByColor(colorKey);
        const secNo = String(idx + 1).padStart(2, '0');

        return (
          <OriasPlaygroundCard
            key={colorKey}
            eyebrow={`KELOMPOK ${meta.label.toUpperCase()} · ${meta.direction.toUpperCase()} · ${meta.role.toUpperCase()}`}
            title={`${secNo}. ${meta.label} Nawals (${meta.labelId})`}
            description={meta.description}
            testId={`tzolkin-nawal-group-${colorKey}`}
            padding="lg"
            headerAction={
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] font-bold border"
                style={{
                  backgroundColor: p.softBg,
                  borderColor: p.border,
                  color: p.ink,
                }}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full border border-white/80"
                  style={{ backgroundColor: p.primary }}
                />
                <span>5 Solar Seals</span>
              </span>
            }
            footer={`Klik aset Nawal ${meta.label} mana saja untuk melihat detail kekuatan, esensi, dan menyalin JSX-nya.`}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 justify-items-center">
              {nawals.map((nawal) => (
                <OriasTzolkinNawalCard
                  key={nawal.id}
                  nawal={nawal}
                  size="sm"
                  onClick={(item) => {
                    setCopied(false);
                    setSelectedNawal(item);
                  }}
                />
              ))}
            </div>
          </OriasPlaygroundCard>
        );
      })}

      {/* Code Block */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            Pemakaian Aset Tzolkin Nawal di Library
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Impor langsung <code className="font-mono text-[#5227CC]">OriasTzolkinNawalCard</code> atau <code className="font-mono text-[#5227CC]">OriasTzolkinNawalArtwork</code> dari paket <code className="font-mono text-[#5227CC]">@bayuharlanpriangga/orias-ui</code>.
          </p>
        </div>
        <CodeBlock tabs={NAWAL_CODE_TABS} />
      </section>

      {/* Nawal Detail Inspector Modal */}
      {selectedNawal && selectedMeta && (
        <OriasModal
          open={Boolean(selectedNawal)}
          onClose={() => setSelectedNawal(null)}
          size="lg"
          testId="tzolkin-nawal-detail-modal"
          eyebrow={`Tzolkin Nawal #${String(selectedNawal.number).padStart(2, '0')} · ${selectedMeta.labelId}`}
          title={`${selectedNawal.name} (${selectedNawal.mayanName})`}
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
            <div className="md:col-span-5 flex justify-center">
              <OriasTzolkinNawalCard
                nawal={selectedNawal}
                size="lg"
                interactive={false}
              />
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
