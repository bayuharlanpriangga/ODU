import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  BAZI_ELEMENT_META,
  BAZI_ELEMENT_ORDER,
  OriasBaziArtwork,
  OriasButton,
  OriasModal,
  OriasPlaygroundCard,
  getBaziSymbolsByElement,
  type OriasBaziSymbolData,
} from '@orias/ui';

const BAZI_CODE_TABS = [
  {
    id: 'single',
    label: 'Simbol Hanzi Tunggal',
    title: 'BaziShowcase.tsx — Menampilkan Simbol BaZi Borderless',
    code: `import { OriasBaziArtwork } from '@bayuharlanpriangga/orias-ui';

export function BaziDayMaster() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <OriasBaziArtwork symbol="jia" size={120} />
      <OriasBaziArtwork symbol="丙" size={120} />
      <OriasBaziArtwork symbol="chen" size={120} />
      <OriasBaziArtwork symbol="申" size={120} />
      <OriasBaziArtwork symbol="zi" size={120} />
    </div>
  );
}`,
  },
  {
    id: 'by-element',
    label: 'Per Elemen Wu Xing',
    title: 'BaziByElement.tsx — Mengelompokkan 10 Stems & 12 Branches',
    code: `import {
  OriasBaziArtwork,
  getBaziSymbolsByElement,
} from '@bayuharlanpriangga/orias-ui';

// Elemen: 'wood' | 'fire' | 'earth' | 'metal' | 'water'
const woodSymbols = getBaziSymbolsByElement('wood');

export function WoodElementRow() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {woodSymbols.map((item) => (
        <OriasBaziArtwork key={item.id} data={item} size={104} />
      ))}
    </div>
  );
}`,
  },
] as const;

export function Bazi() {
  const [selectedSymbol, setSelectedSymbol] = useState<OriasBaziSymbolData | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedMeta = selectedSymbol ? BAZI_ELEMENT_META[selectedSymbol.element] : null;
  const selectedSnippet = selectedSymbol
    ? `<OriasBaziArtwork symbol="${selectedSymbol.id}" size={120} />`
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
    <div className="space-y-10 pb-12" data-testid="metafisika-subpage-bazi">
      {BAZI_ELEMENT_ORDER.map((elemKey, idx) => {
        const meta = BAZI_ELEMENT_META[elemKey];
        const items = getBaziSymbolsByElement(elemKey);
        const secNo = String(idx + 1).padStart(2, '0');

        return (
          <OriasPlaygroundCard
            key={elemKey}
            title={`${secNo}. ${meta.labelEn}`}
            testId={`bazi-element-${elemKey}`}
            padding="lg"
          >
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-7 py-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`bazi-item-${item.id}`}
                  onClick={() => {
                    setSelectedSymbol(item);
                    setCopied(false);
                  }}
                  className="group flex flex-col items-center text-center gap-2 focus:outline-none cursor-pointer"
                >
                  <div className="w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06] group-active:scale-95">
                    <OriasBaziArtwork data={item} />
                  </div>

                  <div className="space-y-0.5">
                    <p className="font-display text-sm font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors">
                      {item.pinyin}
                    </p>
                    <p className="font-mono text-[10.5px] text-[#545A6E]">
                      {item.label}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </OriasPlaygroundCard>
        );
      })}

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#1A1429]">
          Pemakaian Aset BaZi di Library
        </h2>
        <CodeBlock tabs={[...BAZI_CODE_TABS]} />
      </section>

      {selectedSymbol && selectedMeta && (
        <OriasModal
          open={Boolean(selectedSymbol)}
          onClose={() => setSelectedSymbol(null)}
          size="md"
          testId="bazi-detail-modal"
          eyebrow={`${selectedSymbol.kind === 'stem' ? 'Heavenly Stem' : 'Earthly Branch'} · ${selectedMeta.label}`}
          title={`${selectedSymbol.hanzi} · ${selectedSymbol.pinyin}`}
          subtitle={selectedSymbol.label}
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
                  onClick={() => setSelectedSymbol(null)}
                >
                  <span>Tutup</span>
                </OriasButton>
              </div>
            </div>
          }
        >
          <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
            <div className="w-40 h-40 shrink-0 flex items-center justify-center">
              <OriasBaziArtwork data={selectedSymbol} size={156} />
            </div>

            <div className="space-y-3 text-left">
              <div className="flex flex-wrap gap-1.5">
                {selectedSymbol.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: selectedMeta.palette.softBg,
                      borderColor: selectedMeta.palette.border,
                      color: selectedMeta.palette.text,
                    }}
                  >
                    {kw}
                  </span>
                ))}
              </div>

              <p className="text-sm leading-relaxed text-[#545A6E]">
                {selectedSymbol.description}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <div className="rounded-xl bg-[#F4F5F8] px-3 py-2">
                  <p className="font-mono text-[9.5px] uppercase text-[#64748B]">Polaritas</p>
                  <p className="font-bold text-[#1A1429] capitalize">{selectedSymbol.polarity}</p>
                </div>
                <div className="rounded-xl bg-[#F4F5F8] px-3 py-2">
                  <p className="font-mono text-[9.5px] uppercase text-[#64748B]">
                    {selectedSymbol.hours ? 'Jam Cabang' : 'Urutan'}
                  </p>
                  <p className="font-bold text-[#1A1429]">
                    {selectedSymbol.hours ?? `Stem #${selectedSymbol.order}`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </OriasModal>
      )}
    </div>
  );
}
