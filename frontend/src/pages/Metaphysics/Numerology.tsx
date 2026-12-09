import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  NUMEROLOGY_GROUP_META,
  OriasButton,
  OriasModal,
  OriasNumerologyArtwork,
  OriasPlaygroundCard,
  getNumerologyByGroup,
  type OriasNumerologyData,
} from '@orias/ui';

const NUMEROLOGY_CODE_TABS = [
  {
    id: 'single',
    label: 'Angka Numerologi Tunggal',
    title: 'NumerologyShowcase.tsx — Menampilkan Angka Numerologi Orias',
    code: `import { OriasNumerologyArtwork } from '@bayuharlanpriangga/orias-ui';

export function LifePathRow() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <OriasNumerologyArtwork number={1} size={120} />
      <OriasNumerologyArtwork number={7} size={120} />
      <OriasNumerologyArtwork number="11" size={120} />
      <OriasNumerologyArtwork number="22" size={120} />
      <OriasNumerologyArtwork number="33" size={120} />
    </div>
  );
}`,
  },
  {
    id: 'by-group',
    label: 'Core & Master Numbers',
    title: 'NumerologyGroups.tsx — Mengelompokkan Core (1–9) dan Master (11, 22, 33)',
    code: `import {
  OriasNumerologyArtwork,
  getNumerologyByGroup,
} from '@bayuharlanpriangga/orias-ui';

const masterNumbers = getNumerologyByGroup('master');

export function MasterNumberRow() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {masterNumbers.map((item) => (
        <OriasNumerologyArtwork key={item.id} data={item} size={112} />
      ))}
    </div>
  );
}`,
  },
] as const;

export function Numerology() {
  const [selected, setSelected] = useState<OriasNumerologyData | null>(null);
  const [copied, setCopied] = useState(false);

  const coreNumbers = getNumerologyByGroup('core');
  const masterNumbers = getNumerologyByGroup('master');

  const selectedSnippet = selected
    ? `<OriasNumerologyArtwork number="${selected.id}" size={120} />`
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
    <div className="space-y-10 pb-12" data-testid="metafisika-subpage-numerology">
      {/* 01. Core Numbers (1-9) */}
      <OriasPlaygroundCard
        title={`01. ${NUMEROLOGY_GROUP_META.core.label}`}
        testId="numerology-group-core"
        padding="lg"
      >
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-7 py-2">
          {coreNumbers.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`numerology-item-${item.id}`}
              onClick={() => {
                setSelected(item);
                setCopied(false);
              }}
              className="group flex flex-col items-center text-center gap-2 focus:outline-none cursor-pointer"
            >
              <div className="w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06] group-active:scale-95">
                <OriasNumerologyArtwork data={item} />
              </div>

              <div className="space-y-0.5">
                <p className="font-display text-sm font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors">
                  {item.archetypeId}
                </p>
                <p className="font-mono text-[10.5px] text-[#545A6E]">
                  {item.archetype}
                </p>
              </div>
            </button>
          ))}
        </div>
      </OriasPlaygroundCard>

      {/* 02. Master Numbers (11, 22, 33) */}
      <OriasPlaygroundCard
        title={`02. ${NUMEROLOGY_GROUP_META.master.label}`}
        testId="numerology-group-master"
        padding="lg"
      >
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 py-2">
          {masterNumbers.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`numerology-item-${item.id}`}
              onClick={() => {
                setSelected(item);
                setCopied(false);
              }}
              className="group flex flex-col items-center text-center gap-2 focus:outline-none cursor-pointer"
            >
              <div className="w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06] group-active:scale-95">
                <OriasNumerologyArtwork data={item} />
              </div>

              <div className="space-y-0.5">
                <p className="font-display text-sm font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors">
                  Master {item.id} · {item.archetypeId}
                </p>
                <p className="font-mono text-[10.5px] text-[#545A6E]">
                  {item.archetype}
                </p>
              </div>
            </button>
          ))}
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#1A1429]">
          Pemakaian Aset Numerology di Library
        </h2>
        <CodeBlock tabs={[...NUMEROLOGY_CODE_TABS]} />
      </section>

      {selected && (
        <OriasModal
          open={Boolean(selected)}
          onClose={() => setSelected(null)}
          size="md"
          testId="numerology-detail-modal"
          eyebrow={`${selected.group === 'master' ? 'Master Number' : 'Core Vibration'} · ${selected.planet}`}
          title={`Angka ${selected.id} · ${selected.archetypeId}`}
          subtitle={selected.archetype}
          footer={
            <div className="flex flex-wrap items-center justify-between gap-2.5 w-full">
              <code className="text-[11px] font-mono text-[#5227CC] bg-[#F4F0FF] border border-[#DFD4FC] rounded-[9px] px-2.5 py-1.5 truncate max-w-full sm:max-w-[320px]">
                {selectedSnippet}
              </code>
              <div className="flex items-center gap-2 ml-auto">
                <OriasButton
                  variant="ice"
                  size="sm"
                  iconId={copied ? 'check-bezel' : 'copy'}
                  onClick={handleCopy}
                >
                  <span>{copied ? 'Tersalin!' : 'Salin JSX'}</span>
                </OriasButton>
                <OriasButton
                  variant="primary"
                  size="sm"
                  onClick={() => setSelected(null)}
                >
                  <span>Tutup</span>
                </OriasButton>
              </div>
            </div>
          }
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-40 h-40 shrink-0 flex items-center justify-center">
              <OriasNumerologyArtwork data={selected} size={156} />
            </div>

            <div className="space-y-3 text-left flex-1">
              <p className="text-sm text-[#32384A] leading-relaxed">
                {selected.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {selected.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold border"
                    style={{
                      backgroundColor: selected.palette.softBg,
                      borderColor: selected.palette.border,
                      color: selected.palette.text,
                    }}
                  >
                    ✦ {kw}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <div className="rounded-[12px] border border-[#E2E8F5] bg-[#F8FAFF] px-3 py-2">
                  <span className="block font-mono text-[9.5px] uppercase text-[#6F7894]">
                    Planet Resonansi
                  </span>
                  <span className="font-bold text-[#1A1429]">{selected.planet}</span>
                </div>
                <div className="rounded-[12px] border border-[#E2E8F5] bg-[#F8FAFF] px-3 py-2">
                  <span className="block font-mono text-[9.5px] uppercase text-[#6F7894]">
                    Elemen Getaran
                  </span>
                  <span className="font-bold text-[#1A1429]">{selected.element}</span>
                </div>
              </div>
            </div>
          </div>
        </OriasModal>
      )}
    </div>
  );
}
