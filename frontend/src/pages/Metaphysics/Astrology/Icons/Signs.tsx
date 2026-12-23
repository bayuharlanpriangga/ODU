import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  ORIAS_ASTROLOGY_SIGNS,
  OriasAstrologyIcon,
  OriasButton,
  OriasPlaygroundCard,
  OriasTabs,
  filterAstrologyIcons,
  type OriasAstrologyElement,
  type OriasAstrologyIconId,
  type OriasAstrologyIconMeta,
} from '@orias/ui';

const PREVIEW_SIZES: readonly number[] = [20, 32, 44];

const ELEMENT_FILTERS: readonly { id: 'all' | OriasAstrologyElement; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'api', label: 'Fire' },
  { id: 'bumi', label: 'Earth' },
  { id: 'udara', label: 'Air' },
  { id: 'air', label: 'Water' },
];

const TILE_BASE =
  'group relative overflow-hidden p-3 rounded-[16px] text-center transition-all duration-200 flex flex-col items-center justify-center gap-2 cursor-pointer';
const TILE_ACTIVE = 'orias-card-prism orias-card-prism-active -translate-y-0.5';
const TILE_IDLE =
  'bg-white border border-[#DCE5F5] shadow-[0_2.5px_0_rgba(212,219,230,0.68)] hover:-translate-y-0.5 hover:border-[#93D2FF] hover:shadow-[0_4px_0_rgba(147,210,255,0.6),0_12px_20px_-12px_rgba(82,39,204,0.2)] active:translate-y-0';

function buildSignSnippet(icon: OriasAstrologyIconMeta, size: number, active: boolean): string {
  return `import { OriasAstrologyIcon } from '@bayuharlanpriangga/orias-ui';

// ${icon.name} (${icon.symbol}) — ${icon.categoryLabel}
export function ZodiacIconExample() {
  return (
    <OriasAstrologyIcon
      id="${icon.id}"
      size={${size}}
      active={${active ? 'true' : 'false'}}
    />
  );
}`;
}

export interface AstrologySignsProps {
  searchQuery?: string;
  onResetSearch?: () => void;
}

export function Signs({ searchQuery = '', onResetSearch }: AstrologySignsProps) {
  const [element, setElement] = useState<'all' | OriasAstrologyElement>('all');
  const [selectedId, setSelectedId] = useState<OriasAstrologyIconId>('aries');
  const [size, setSize] = useState<number>(32);
  const [active, setActive] = useState(true);

  const items = filterAstrologyIcons('sign', searchQuery, element);
  const selected =
    items.find((i) => i.id === selectedId) ?? items[0] ?? ORIAS_ASTROLOGY_SIGNS[0];

  return (
    <div className="space-y-8" data-testid="astrology-subpage-signs">
      <OriasPlaygroundCard
        title="01. Signs"
        padding="lg"
        testId="astrology-signs-card"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <div translate="no" className="notranslate" data-testid="zodiac-element-filter">
              <OriasTabs<'all' | OriasAstrologyElement>
                ariaLabel="Filter elemen zodiak"
                value={element}
                onChange={(next) => setElement(next)}
                track="none"
                size="xs"
                tabs={ELEMENT_FILTERS}
              />
            </div>

            <div className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE5F5] px-1 py-0.5">
              {PREVIEW_SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSize(sz)}
                  className={`h-6 px-2 rounded-full font-mono text-[10.5px] font-bold transition-all cursor-pointer ${
                    size === sz
                      ? 'bg-[#5227CC] text-white'
                      : 'text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {sz}px
                </button>
              ))}
            </div>

            <OriasButton
              variant={active ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setActive((v) => !v)}
              className="!h-8 !px-3"
            >
              <span>{active ? 'Active' : 'Idle'}</span>
            </OriasButton>
          </div>
        }
      >
        {items.length === 0 ? (
          <div className="p-8 bg-white border border-[#DCE5F5] rounded-[16px] text-center space-y-3">
            <p className="text-sm font-semibold text-[#1A1429]">
              Tidak ditemukan tanda zodiak untuk &quot;{searchQuery}&quot;
            </p>
            {onResetSearch && (
              <OriasButton
                variant="primary"
                size="sm"
                onClick={() => {
                  setElement('all');
                  onResetSearch();
                }}
              >
                <span>Reset Filter</span>
              </OriasButton>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            <div
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5"
              data-testid="astrology-grid-sign"
            >
              {items.map((item) => {
                const isSelected = item.id === selected.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    data-testid={`astrology-icon-tile-${item.id}`}
                    data-element={item.element ?? 'celestial'}
                    aria-pressed={isSelected}
                    className={`${TILE_BASE} ${isSelected ? TILE_ACTIVE : TILE_IDLE}`}
                  >
                    <div className="h-12 flex items-center justify-center">
                      <OriasAstrologyIcon
                        id={item.id}
                        size={size}
                        active={isSelected || active}
                      />
                    </div>
                    <p
                      translate="no"
                      className="notranslate text-[11.5px] font-bold text-[#1A1429] truncate w-full"
                    >
                      {item.name}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-[18px] bg-white border border-[#DCE5F5] p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-16 h-16 rounded-[16px] orias-draft-grid bg-[#FAFBFD] border border-[#DCE5F5] flex items-center justify-center">
                      <OriasAstrologyIcon id={selected.id} size={46} active={false} />
                    </div>
                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#5227CC]">
                      Idle
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-16 h-16 rounded-[16px] orias-draft-grid bg-[#F4F9FF] border border-[#93D2FF] flex items-center justify-center">
                      <OriasAstrologyIcon id={selected.id} size={46} active />
                    </div>
                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#0A66C2]">
                      Active
                    </span>
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3
                      translate="no"
                      className="notranslate font-display text-base font-extrabold text-[#1A1429]"
                    >
                      {selected.name} {selected.symbol}
                    </h3>
                    <span
                      translate="no"
                      className="notranslate font-mono text-[10.5px] font-semibold text-[#5227CC] bg-[#F3EEFF] px-2 py-0.5 rounded-full"
                    >
                      {selected.id}
                    </span>
                  </div>
                  <p className="text-xs text-[#545A6E] mt-0.5">
                    {selected.usage}
                    {selected.dateRange ? ` (${selected.dateRange})` : ''}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </OriasPlaygroundCard>

      <CodeBlock
        tabs={[
          {
            id: 'sign-icon',
            label: selected.name,
            title: `OriasAstrologyIcon — ${selected.name} (${selected.id})`,
            code: buildSignSnippet(selected, size, active),
          },
        ]}
      />
    </div>
  );
}
