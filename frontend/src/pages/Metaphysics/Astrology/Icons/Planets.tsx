import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  ORIAS_ASTROLOGY_PLANETS,
  OriasAstrologyIcon,
  OriasButton,
  OriasPlaygroundCard,
  filterAstrologyIcons,
  type OriasAstrologyIconId,
  type OriasAstrologyIconMeta,
} from '@orias/ui';

const PREVIEW_SIZES: readonly number[] = [20, 32, 44];

const TILE_BASE =
  'group relative overflow-hidden p-3 rounded-[16px] text-center transition-all duration-200 flex flex-col items-center justify-center gap-2 cursor-pointer';
const TILE_ACTIVE = 'orias-card-prism orias-card-prism-active -translate-y-0.5';
const TILE_IDLE =
  'bg-white border border-[#DCE5F5] shadow-[0_2.5px_0_rgba(212,219,230,0.68)] hover:-translate-y-0.5 hover:border-[#93D2FF] hover:shadow-[0_4px_0_rgba(147,210,255,0.6),0_12px_20px_-12px_rgba(82,39,204,0.2)] active:translate-y-0';

function buildPlanetSnippet(icon: OriasAstrologyIconMeta, size: number, active: boolean): string {
  return `import { OriasAstrologyIcon } from '@bayuharlanpriangga/orias-ui';

// ${icon.name} (${icon.symbol}) — ${icon.categoryLabel}
export function PlanetIconExample() {
  return (
    <OriasAstrologyIcon
      id="${icon.id}"
      size={${size}}
      active={${active ? 'true' : 'false'}}
    />
  );
}`;
}

export interface AstrologyPlanetsProps {
  searchQuery?: string;
  onResetSearch?: () => void;
}

export function Planets({ searchQuery = '', onResetSearch }: AstrologyPlanetsProps) {
  const [selectedId, setSelectedId] = useState<OriasAstrologyIconId>('sun');
  const [size, setSize] = useState<number>(32);
  const [active, setActive] = useState(true);

  const items = filterAstrologyIcons('planet', searchQuery, 'all');
  const selected =
    items.find((i) => i.id === selectedId) ?? items[0] ?? ORIAS_ASTROLOGY_PLANETS[0];

  return (
    <div className="space-y-8" data-testid="astrology-subpage-planet">
      <OriasPlaygroundCard
        title="01. Planets"
        padding="lg"
        testId="astrology-planet-card"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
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
              Tidak ditemukan ikon planet untuk &quot;{searchQuery}&quot;
            </p>
            {onResetSearch && (
              <OriasButton variant="primary" size="sm" onClick={onResetSearch}>
                <span>Reset Pencarian</span>
              </OriasButton>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            <div
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5"
              data-testid="astrology-grid-planet"
            >
              {items.map((item) => {
                const isSelected = item.id === selected.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    data-testid={`astrology-icon-tile-${item.id}`}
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
                  <p className="text-xs text-[#545A6E] mt-0.5">{selected.usage}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </OriasPlaygroundCard>

      <CodeBlock
        tabs={[
          {
            id: 'planet-icon',
            label: selected.name,
            title: `OriasAstrologyIcon — ${selected.name} (${selected.id})`,
            code: buildPlanetSnippet(selected, size, active),
          },
        ]}
      />
    </div>
  );
}
