import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  ASTROLOGY_ELEMENT_META,
  ORIAS_ASTROLOGY_PLANETS,
  ORIAS_ASTROLOGY_SIGNS,
  OriasAstrologyIcon,
  OriasButton,
  OriasPlaygroundCard,
  filterAstrologyIcons,
  type OriasAstrologyElement,
  type OriasAstrologyIconId,
  type OriasAstrologyIconMeta,
} from '@orias/ui';

const ELEMENT_FILTERS: readonly { id: 'all' | OriasAstrologyElement; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'api', label: 'Api' },
  { id: 'bumi', label: 'Bumi' },
  { id: 'udara', label: 'Udara' },
  { id: 'air', label: 'Air' },
];

const TILE_BASE =
  'group relative overflow-hidden p-4 rounded-[15px] text-left transition-all duration-200 flex flex-col items-center justify-center gap-3 cursor-pointer';
const TILE_ACTIVE = 'orias-card-prism orias-card-prism-active -translate-y-0.5';
const TILE_IDLE =
  'bg-white border border-[#DCE5F5] shadow-[0_2.5px_0_rgba(212,219,230,0.68)] hover:-translate-y-0.5 hover:border-[#93D2FF]';

function buildAstrologySnippet(
  icon: OriasAstrologyIconMeta,
  active: boolean,
  fnName: string
): string {
  return `import { OriasAstrologyIcon } from '@bayuharlanpriangga/orias-ui';

// ${icon.label} (${icon.name} ${icon.symbol}) — ${icon.categoryLabel}
export function ${fnName}() {
  return (
    <OriasAstrologyIcon
      id="${icon.id}"
      size={24}
      active={${active ? 'true' : 'false'}}
    />
  );
}`;
}

export interface AstrologySubPageProps {
  searchQuery?: string;
  onResetSearch?: () => void;
}

export function Planet({ searchQuery = '', onResetSearch }: AstrologySubPageProps) {
  const [selectedId, setSelectedId] = useState<OriasAstrologyIconId>('mercury');
  const [active, setActive] = useState(true);

  const items = filterAstrologyIcons('planet', searchQuery, 'all');
  const selected =
    items.find((i) => i.id === selectedId) ?? items[0] ?? ORIAS_ASTROLOGY_PLANETS[0];

  return (
    <div className="space-y-8" data-testid="astrology-subpage-planet">
      <OriasPlaygroundCard
        title="01. Planet & Titik Astrologi"
        padding="lg"
        testId="astrology-planet-card"
        headerAction={
          <OriasButton
            variant={active ? 'ice' : 'outline'}
            size="sm"
            onClick={() => setActive((v) => !v)}
            className="!h-8 !px-3"
          >
            <span>{active ? 'Status: Aktif' : 'Status: Default'}</span>
          </OriasButton>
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
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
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
                    className={`${TILE_BASE} ${isSelected ? TILE_ACTIVE : TILE_IDLE}`}
                  >
                    <div className="h-11 flex items-center justify-center">
                      <OriasAstrologyIcon
                        id={item.id}
                        size={26}
                        active={isSelected || active}
                      />
                    </div>
                    <div className="text-center w-full">
                      <p className="text-xs font-bold text-[#1A1429] truncate">
                        {item.label}
                      </p>
                      <p className="font-mono text-[10px] text-[#64748B] truncate mt-0.5">
                        {item.symbol} · {item.name}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-[18px] bg-white border border-[#DCE5F5] p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-[14px] orias-draft-grid bg-[#FAFBFD] border border-[#DCE5F5] flex items-center justify-center">
                  <OriasAstrologyIcon id={selected.id} size={34} active={active} />
                </div>
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                    {selected.label} ({selected.name} {selected.symbol})
                  </h3>
                  <p className="text-xs text-[#545A6E] mt-0.5">{selected.usage}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Planet Astrologi
        </h2>
        <CodeBlock
          tabs={[
            {
              id: 'planet-icon',
              label: selected.label,
              title: `OriasAstrologyIcon — ${selected.name} (${selected.id})`,
              code: buildAstrologySnippet(selected, active, 'PlanetIconExample'),
            },
          ]}
        />
      </section>
    </div>
  );
}

export function Tanda({ searchQuery = '', onResetSearch }: AstrologySubPageProps) {
  const [element, setElement] = useState<'all' | OriasAstrologyElement>('all');
  const [selectedId, setSelectedId] = useState<OriasAstrologyIconId>('aries');
  const [active, setActive] = useState(true);

  const items = filterAstrologyIcons('sign', searchQuery, element);
  const selected =
    items.find((i) => i.id === selectedId) ?? items[0] ?? ORIAS_ASTROLOGY_SIGNS[0];

  return (
    <div className="space-y-8" data-testid="astrology-subpage-tanda">
      <OriasPlaygroundCard
        title="01. Tanda Zodiak"
        padding="lg"
        testId="astrology-tanda-card"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1.5" data-testid="zodiac-element-filter">
              {ELEMENT_FILTERS.map((ef) => {
                const isSelected = element === ef.id;
                const meta = ef.id === 'all' ? null : ASTROLOGY_ELEMENT_META[ef.id];
                return (
                  <button
                    key={ef.id}
                    type="button"
                    onClick={() => setElement(ef.id)}
                    style={
                      meta
                        ? {
                            backgroundColor: isSelected ? meta.palette.stroke : meta.palette.badgeBg,
                            borderColor: isSelected ? meta.palette.stroke : meta.palette.badgeBorder,
                            color: isSelected ? '#FFFFFF' : meta.palette.badgeText,
                          }
                        : undefined
                    }
                    className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold transition-all cursor-pointer ${
                      !meta
                        ? isSelected
                          ? 'bg-[#5227CC] border-[#5227CC] text-white'
                          : 'bg-white border-[#DCE5F5] text-[#545A6E] hover:border-[#93D2FF]'
                        : ''
                    }`}
                  >
                    {ef.label}
                  </button>
                );
              })}
            </div>

            <OriasButton
              variant={active ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setActive((v) => !v)}
              className="!h-8 !px-3"
            >
              <span>{active ? 'Status: Aktif' : 'Status: Default'}</span>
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
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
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
                    className={`${TILE_BASE} ${isSelected ? TILE_ACTIVE : TILE_IDLE}`}
                  >
                    <div className="h-11 flex items-center justify-center">
                      <OriasAstrologyIcon
                        id={item.id}
                        size={26}
                        active={isSelected || active}
                      />
                    </div>
                    <div className="text-center w-full">
                      <p className="text-xs font-bold text-[#1A1429] truncate">
                        {item.label}
                      </p>
                      <p className="font-mono text-[10px] text-[#64748B] truncate mt-0.5">
                        {item.symbol} · {item.dateRange}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-[18px] bg-white border border-[#DCE5F5] p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-[14px] orias-draft-grid bg-[#FAFBFD] border border-[#DCE5F5] flex items-center justify-center">
                  <OriasAstrologyIcon id={selected.id} size={34} active={active} />
                </div>
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                    {selected.label} ({selected.name} {selected.symbol})
                  </h3>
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

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Tanda Zodiak
        </h2>
        <CodeBlock
          tabs={[
            {
              id: 'sign-icon',
              label: selected.label,
              title: `OriasAstrologyIcon — ${selected.name} (${selected.id})`,
              code: buildAstrologySnippet(selected, active, 'ZodiacIconExample'),
            },
          ]}
        />
      </section>
    </div>
  );
}
