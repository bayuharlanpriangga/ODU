import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  ORIAS_ZIWEI_MAJOR_STARS,
  ORIAS_ZIWEI_SI_HUA,
  OriasBadge,
  OriasButton,
  OriasModal,
  OriasPlaygroundCard,
  OriasZiWeiArtwork,
  type OriasZiWeiSiHuaData,
  type OriasZiWeiStarData,
} from '@orias/ui';

type SelectedAsset =
  | { kind: 'star'; data: OriasZiWeiStarData }
  | { kind: 'sihua'; data: OriasZiWeiSiHuaData };

const ZIWEI_ARTWORK_CODE = [
  {
    id: 'stars',
    label: '14 Major Stars',
    title: 'ZiWeiStars.tsx — Menampilkan 14 Bintang Utama Zi Wei Dou Shu',
    code: `import { OriasZiWeiArtwork } from '@bayuharlanpriangga/orias-ui';

export function RulingStarsRow() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <OriasZiWeiArtwork id="zi-wei" size={112} />
      <OriasZiWeiArtwork id="ju-men" size={112} />
      <OriasZiWeiArtwork id="tian-tong" size={112} />
      <OriasZiWeiArtwork id="tian-fu" size={112} />
    </div>
  );
}`,
  },
  {
    id: 'sihua',
    label: '4 Si Hua Seals',
    title: 'SiHuaSeals.tsx — 4 Segel Transformasi (化禄 · 化权 · 化科 · 化忌)',
    code: `import { OriasZiWeiArtwork } from '@bayuharlanpriangga/orias-ui';

export function FourTransformations() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <OriasZiWeiArtwork id="hua-lu" size={104} />
      <OriasZiWeiArtwork id="hua-quan" size={104} />
      <OriasZiWeiArtwork id="hua-ke" size={104} />
      <OriasZiWeiArtwork id="hua-ji" size={104} />
    </div>
  );
}`,
  },
] as const;

export function ZiWeiArtwork() {
  const [selected, setSelected] = useState<SelectedAsset | null>(null);
  const [copied, setCopied] = useState(false);

  const northStars = ORIAS_ZIWEI_MAJOR_STARS.filter((s) => s.group === 'north');
  const southStars = ORIAS_ZIWEI_MAJOR_STARS.filter((s) => s.group === 'south');

  const snippet = selected
    ? `<OriasZiWeiArtwork id="${selected.data.id}" size={112} />`
    : '';

  const handleCopy = async () => {
    if (!snippet) return;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-10 pb-12" data-testid="metafisika-subpage-ziwei-artwork">
      {/* 01. Northern Dipper Stars (6) */}
      <OriasPlaygroundCard
        title="01. Northern Dipper Stars (北斗六星)"
        testId="ziwei-artwork-north"
        padding="lg"
      >
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 py-2">
          {northStars.map((star) => (
            <button
              key={star.id}
              type="button"
              data-testid={`ziwei-artwork-item-${star.id}`}
              onClick={() => {
                setSelected({ kind: 'star', data: star });
                setCopied(false);
              }}
              className="group flex flex-col items-center text-center gap-2 focus:outline-none cursor-pointer"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06]">
                <OriasZiWeiArtwork star={star} />
              </div>
              <div className="space-y-0.5">
                <p translate="no" className="notranslate font-display text-sm font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors">
                  {star.name} · {star.hanzi}
                </p>
                <p className="font-mono text-[10.5px] text-[#545A6E]">{star.titleId}</p>
              </div>
            </button>
          ))}
        </div>
      </OriasPlaygroundCard>

      {/* 02. Southern Dipper Stars (8) */}
      <OriasPlaygroundCard
        title="02. Southern Dipper Stars (南斗八星)"
        testId="ziwei-artwork-south"
        padding="lg"
      >
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-6 py-2">
          {southStars.map((star) => (
            <button
              key={star.id}
              type="button"
              data-testid={`ziwei-artwork-item-${star.id}`}
              onClick={() => {
                setSelected({ kind: 'star', data: star });
                setCopied(false);
              }}
              className="group flex flex-col items-center text-center gap-2 focus:outline-none cursor-pointer"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06]">
                <OriasZiWeiArtwork star={star} />
              </div>
              <div className="space-y-0.5">
                <p translate="no" className="notranslate font-display text-sm font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors">
                  {star.name} · {star.hanzi}
                </p>
                <p className="font-mono text-[10.5px] text-[#545A6E]">{star.titleId}</p>
              </div>
            </button>
          ))}
        </div>
      </OriasPlaygroundCard>

      {/* 03. Four Transformations (Si Hua) */}
      <OriasPlaygroundCard
        title="03. Four Transformations (四化)"
        testId="ziwei-artwork-sihua"
        padding="lg"
      >
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-6 py-2">
          {ORIAS_ZIWEI_SI_HUA.map((seal) => (
            <button
              key={seal.id}
              type="button"
              data-testid={`ziwei-artwork-item-${seal.id}`}
              onClick={() => {
                setSelected({ kind: 'sihua', data: seal });
                setCopied(false);
              }}
              className="group flex flex-col items-center text-center gap-2 focus:outline-none cursor-pointer"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06]">
                <OriasZiWeiArtwork siHua={seal} />
              </div>
              <div className="space-y-0.5">
                <p translate="no" className="notranslate font-display text-sm font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors">
                  {seal.name} · {seal.hanzi}
                </p>
                <p className="font-mono text-[10.5px] text-[#545A6E]">{seal.titleId}</p>
              </div>
            </button>
          ))}
        </div>
      </OriasPlaygroundCard>

      <CodeBlock tabs={[...ZIWEI_ARTWORK_CODE]} />

      {selected && (
        <OriasModal
          open={Boolean(selected)}
          onClose={() => setSelected(null)}
          size="md"
          testId="ziwei-artwork-detail-modal"
          title={`${selected.data.name} (${selected.data.hanzi}) · ${selected.data.titleId}`}
          subtitle={selected.data.title}
          footer={
            <div className="flex flex-wrap items-center justify-between gap-2.5 w-full">
              <code className="text-[11px] font-mono text-[#5227CC] bg-[#F4F0FF] border border-[#DFD4FC] rounded-[9px] px-2.5 py-1.5 truncate max-w-full sm:max-w-[320px]">
                {snippet}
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
                <OriasButton variant="primary" size="sm" onClick={() => setSelected(null)}>
                  <span>Tutup</span>
                </OriasButton>
              </div>
            </div>
          }
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-36 h-36 shrink-0 flex items-center justify-center">
              <OriasZiWeiArtwork id={selected.data.id} size={144} />
            </div>
            <div className="space-y-3 text-left flex-1">
              <p className="text-sm text-[#32384A] leading-relaxed">
                {selected.data.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {selected.data.keywords.map((kw) => (
                  <OriasBadge key={kw} tone="prism" size="sm" sparkle>
                    {kw}
                  </OriasBadge>
                ))}
              </div>
            </div>
          </div>
        </OriasModal>
      )}
    </div>
  );
}
