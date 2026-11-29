import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import {
  ASTROLOGY_ELEMENT_META,
  ICON_CATALOG,
  ORIAS_ASTROLOGY_ICONS,
  ORIAS_ASTROLOGY_PLANETS,
  ORIAS_ASTROLOGY_SIGNS,
  OriasAnimatedAstrologyIcon,
  OriasAnimatedIcon,
  OriasButton,
  OriasMagicTabs,
  OriasTabPanel,
  OriasTabs,
  filterAstrologyIcons,
  filterIcons,
  getAstrologyIconById,
  getAstrologyKineticProfile,
  getIconKineticProfile,
  type IconCategory,
  type IconKineticProfile,
  type IconStyleVariant,
  type OriasAstrologyElement,
  type OriasAstrologyGroup,
  type OriasAstrologyIconId,
  type OriasAstrologyIconMeta,
  type OriasIconMeta,
} from '@orias/ui';

type CatalogIconVariant = Exclude<IconStyleVariant, 'inverse'>;
type IconsTabCategory = IconCategory | 'astrologi';

const DEFAULT_ICON_SIZE = 24;
const DEFAULT_ICON_STROKE = 1.75;
const DEFAULT_ICON_VARIANT: CatalogIconVariant = 'duotone-ice';

const CATEGORY_TABS: { id: IconsTabCategory; label: string }[] = [
  { id: 'all', label: 'Semua (24)' },
  { id: 'navigasi', label: 'Navigasi' },
  { id: 'aksi', label: 'Aksi' },
  { id: 'saas', label: 'Data & SaaS' },
  { id: 'status', label: 'Status' },
  { id: 'astrologi', label: 'Astrologi (27)' },
];

const ASTROLOGY_SUBTABS: readonly { id: OriasAstrologyGroup; label: string }[] = [
  { id: 'planet', label: `Planet (${ORIAS_ASTROLOGY_PLANETS.length})` },
  { id: 'sign', label: `Tanda (${ORIAS_ASTROLOGY_SIGNS.length})` },
];

const ELEMENT_FILTERS: readonly { id: 'all' | OriasAstrologyElement; label: string }[] = [
  { id: 'all', label: 'Semua Elemen' },
  { id: 'api', label: 'Api' },
  { id: 'bumi', label: 'Bumi' },
  { id: 'udara', label: 'Udara' },
  { id: 'air', label: 'Air' },
];

function buildIconStyleSnippet(icon: OriasIconMeta, active: boolean): string {
  return `import { OriasSvgIcon } from '@bayuharlanpriangga/orias-ui';

// ${icon.name} — Garis Bersih (Default) & Isian Terpusat Saat Aktif
export function CleanIconExample() {
  return (
    <div className="inline-flex items-center gap-3">
      {/* Default: garis bersih tanpa isian warna */}
      <OriasSvgIcon id="${icon.id}" size={${DEFAULT_ICON_SIZE}} />

      {/* Aktif: ruang dalam terisi warna halus sesuai varian */}
      <OriasSvgIcon id="${icon.id}" size={${DEFAULT_ICON_SIZE}} active={${active ? 'true' : 'true'}} />
    </div>
  );
}`;
}

function buildIconAnimationSnippet(
  icon: OriasIconMeta,
  profile: IconKineticProfile
): string {
  return `import { useState } from 'react';
import { OriasAnimatedIcon } from '@bayuharlanpriangga/orias-ui';

// ${icon.name} — Interaksi Klik "${profile.label}" (${profile.durationMs}ms)
export function AnimatedIconButton() {
  const [burst, setBurst] = useState(0);
  const [active, setActive] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        setBurst((n) => n + 1);
        setActive((prev) => !prev);
      }}
      className="p-2 rounded-[12px] cursor-pointer"
    >
      <OriasAnimatedIcon
        iconId="${icon.id}"
        size={${DEFAULT_ICON_SIZE}}
        active={active}
        burstKey={burst}
      />
    </button>
  );
}`;
}

function buildAstrologyComponentSnippet(
  icon: OriasAstrologyIconMeta,
  active: boolean
): string {
  return `import { useState } from 'react';
import {
  OriasAstrologyIcon,
  OriasAnimatedAstrologyIcon,
} from '@bayuharlanpriangga/orias-ui';

// ${icon.label} (${icon.name} ${icon.symbol}) — ${icon.categoryLabel}
export function AstrologyBadge() {
  const [burst, setBurst] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setBurst((n) => n + 1)}
      className="inline-flex items-center gap-2 cursor-pointer"
    >
      <OriasAnimatedAstrologyIcon
        id="${icon.id}"
        size={24}
        active={${active ? 'true' : 'false'}}
        burstKey={burst}
      />
      <span>${icon.label}</span>
    </button>
  );
}`;
}

function buildAstrologyCatalogSnippet(group: OriasAstrologyGroup): string {
  return group === 'planet'
    ? `import {
  ORIAS_ASTROLOGY_PLANETS,
  OriasAstrologyIcon,
} from '@bayuharlanpriangga/orias-ui';

// 15 Planet & Titik (Sun–Pluto, North/South Node, Chiron, Lilith, Fortune)
export function PlanetList({ activeId }: { activeId?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      {ORIAS_ASTROLOGY_PLANETS.map((planet) => (
        <span key={planet.id} className="inline-flex items-center gap-1.5">
          <OriasAstrologyIcon id={planet.id} size={22} active={planet.id === activeId} />
          <span>{planet.label}</span>
        </span>
      ))}
    </div>
  );
}`
    : `import {
  ORIAS_ASTROLOGY_SIGNS,
  OriasAstrologyIcon,
  getZodiacSignsByElement,
} from '@bayuharlanpriangga/orias-ui';

// 12 Tanda Zodiak berwarna otomatis sesuai elemen: Api, Bumi, Udara, Air
const fireSigns = getZodiacSignsByElement('api'); // Aries, Leo, Sagittarius

export function ZodiacList({ activeId }: { activeId?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      {ORIAS_ASTROLOGY_SIGNS.map((sign) => (
        <span key={sign.id} className="inline-flex items-center gap-1.5">
          <OriasAstrologyIcon id={sign.id} size={22} active={sign.id === activeId} />
          <span>{sign.label}</span>
        </span>
      ))}
    </div>
  );
}`;
}

function ActiveCornerStar() {
  return (
    <span
      aria-hidden="true"
      className="orias-nav-star-land pointer-events-none absolute top-2 right-2 inline-flex"
    >
      <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
          fill="#FFD426"
          stroke="#E5B800"
          strokeWidth="0.7"
        />
      </svg>
    </span>
  );
}

const UNIFIED_ICON_TILE_BASE =
  'group relative overflow-hidden p-4 rounded-[15px] text-left transition-all duration-200 flex flex-col items-center justify-center gap-3 cursor-pointer';

const UNIFIED_ICON_TILE_ACTIVE = 'orias-card-prism orias-card-prism-active -translate-y-0.5';
const UNIFIED_ICON_TILE_IDLE =
  'bg-white border border-[#D4DBE6] shadow-[0_2.5px_0_rgba(212,219,230,0.7)] hover:-translate-y-1 hover:border-[#93D2FF] hover:shadow-[0_4px_0_rgba(147,210,255,0.65),0_12px_20px_-10px_rgba(82,39,204,0.22)] active:translate-y-0';

export function IconsPage() {
  const [category, setCategory] = useState<IconsTabCategory>('all');
  const [astroSubTab, setAstroSubTab] = useState<OriasAstrologyGroup>('planet');
  const [astroSubDir, setAstroSubDir] = useState<1 | -1>(1);
  const [signElement, setSignElement] = useState<'all' | OriasAstrologyElement>('all');
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const [selectedId, setSelectedId] = useState<string>('grid');
  const [selectedAstroId, setSelectedAstroId] = useState<OriasAstrologyIconId>('mercury');
  const [inspectorActive, setInspectorActive] = useState(false);
  const [tileBursts, setTileBursts] = useState<Record<string, number>>({});
  const [inspectorBurst, setInspectorBurst] = useState<number>(0);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const focusTimer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(focusTimer);
    }
  }, [searchOpen]);

  const handleCloseSearch = () => {
    setSearch('');
    setSearchOpen(false);
  };

  const isAstrology = category === 'astrologi';
  const isSearchExpanded = searchOpen || search.length > 0;

  // Standard Orias UI icons
  const filtered = isAstrology
    ? []
    : filterIcons(ICON_CATALOG, category, search);
  const selectedIcon =
    ICON_CATALOG.find((item) => item.id === selectedId) ?? ICON_CATALOG[0];
  const selectedProfile = getIconKineticProfile(selectedIcon.id);

  // Astrology icons (Planet / Sign subtab + optional element filter)
  const filteredAstro = isAstrology
    ? filterAstrologyIcons(
        astroSubTab,
        search,
        astroSubTab === 'sign' ? signElement : 'all'
      )
    : [];

  const selectedAstroIcon =
    getAstrologyIconById(selectedAstroId) ?? ORIAS_ASTROLOGY_ICONS[0];
  const selectedAstroProfile = getAstrologyKineticProfile(selectedAstroIcon.id);

  const handleIconClick = (id: string) => {
    setSelectedId(id);
    setTileBursts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setInspectorBurst((n) => n + 1);
  };

  const handleAstroClick = (id: OriasAstrologyIconId) => {
    setSelectedAstroId(id);
    setTileBursts((prev) => ({ ...prev, [`astro-${id}`]: (prev[`astro-${id}`] ?? 0) + 1 }));
    setInspectorBurst((n) => n + 1);
  };

  const handleChangeAstroSubTab = (next: OriasAstrologyGroup, dir: 1 | -1) => {
    setAstroSubDir(dir);
    setAstroSubTab(next);
    if (next === 'planet' && selectedAstroIcon.group !== 'planet') {
      setSelectedAstroId('mercury');
    } else if (next === 'sign' && selectedAstroIcon.group !== 'sign') {
      setSelectedAstroId('aries');
    }
  };

  return (
    <div className="space-y-6">
      {/* Compact Magical Toolbar: Left Trackless Magic Wand Slingshot Tabs · Right Expanding Search */}
      <section
        aria-label="Kontrol katalog ikon"
        className="flex items-center justify-between gap-3 min-h-[46px] min-w-0"
      >
        <OriasMagicTabs<IconsTabCategory>
          tabs={CATEGORY_TABS}
          value={category}
          onChange={(next) => setCategory(next)}
          defaultTabId="all"
          ariaLabel="Kategori katalog ikon"
          wandAriaLabelOpen="Sembunyikan tab kategori ikon"
          wandAriaLabelClosed="Tampilkan tab kategori ikon dengan tongkat sihir"
          wandTestId="magic-tabs-wand-btn"
          tabsTestId="magic-category-tabs"
          className="flex-1 min-w-0"
        />

        {/* Right: Compact Expanding Search Icon Button */}
        <div className="shrink-0 flex items-center justify-end">
          <div
            data-testid="icon-search-container"
            data-expanded={isSearchExpanded}
            className={`relative h-10 transition-[width] duration-300 ease-[cubic-bezier(0.34,1.3,0.64,1)] ${
              isSearchExpanded ? 'w-[228px] sm:w-[260px]' : 'w-10'
            }`}
          >
            {!isSearchExpanded ? (
              <button
                type="button"
                data-testid="icon-search-toggle"
                aria-label="Buka pencarian ikon"
                aria-expanded={false}
                title="Cari ikon"
                onClick={() => setSearchOpen(true)}
                className="orias-dropdown-trigger w-10 h-10 rounded-[12px] inline-flex items-center justify-center cursor-pointer"
              >
                <OriasAnimatedIcon
                  iconId="search"
                  size={18}
                  variant="duotone-ice"
                  compact
                />
              </button>
            ) : (
              <div className="orias-input-wrap relative w-full h-10">
                <label htmlFor="icon-search" className="sr-only">
                  Cari ikon Orias
                </label>
                <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none inline-flex z-10">
                  <OriasAnimatedIcon
                    iconId="search"
                    size={16}
                    variant="duotone-ice"
                    compact
                  />
                </span>
                <input
                  ref={searchInputRef}
                  id="icon-search"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      handleCloseSearch();
                    }
                  }}
                  onBlur={() => {
                    if (!search.trim()) {
                      setSearchOpen(false);
                    }
                  }}
                  placeholder={isAstrology ? 'Cari planet / zodiak...' : 'Cari ikon...'}
                  className="orias-input-prism w-full h-10 pl-9.5 pr-8 text-xs font-medium text-[#1A1429] placeholder:text-[#8A91A6]"
                />
                <button
                  type="button"
                  data-testid="icon-search-close"
                  aria-label="Tutup pencarian ikon"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleCloseSearch}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-[8px] inline-flex items-center justify-center text-[#545A6E] hover:text-[#5227CC] hover:bg-[#EFEAFE] transition-colors cursor-pointer"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path
                      d="M3 3L9 9M9 3L3 9"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================== ASTROLOGY TAB VIEW (PLANET & TANDA SUBTABS) ==================== */}
      {isAstrology ? (
        <div className="space-y-6" data-testid="astrology-icons-panel">
          {/* Subtab Row: Planet & Tanda (+ Element Filter Pills when on Tanda) */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <OriasTabs<OriasAstrologyGroup>
              ariaLabel="Subtab ikon astrologi: Planet dan Tanda"
              value={astroSubTab}
              onChange={handleChangeAstroSubTab}
              size="sm"
              tabs={ASTROLOGY_SUBTABS}
            />

            {astroSubTab === 'sign' ? (
              <div
                data-testid="zodiac-element-filter"
                className="flex flex-wrap items-center gap-1.5"
              >
                {ELEMENT_FILTERS.map((ef) => {
                  const isActive = signElement === ef.id;
                  const meta = ef.id === 'all' ? null : ASTROLOGY_ELEMENT_META[ef.id];
                  return (
                    <button
                      key={ef.id}
                      type="button"
                      onClick={() => setSignElement(ef.id)}
                      style={
                        meta
                          ? {
                              backgroundColor: isActive ? meta.palette.stroke : meta.palette.badgeBg,
                              borderColor: isActive ? meta.palette.stroke : meta.palette.badgeBorder,
                              color: isActive ? '#FFFFFF' : meta.palette.badgeText,
                            }
                          : undefined
                      }
                      className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                        !meta
                          ? isActive
                            ? 'bg-[#5227CC] border-[#5227CC] text-white'
                            : 'bg-white border-[#D4DBE6] text-[#545A6E] hover:border-[#93D2FF]'
                          : ''
                      }`}
                    >
                      {meta && (
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full"
                          style={{
                            backgroundColor: isActive ? '#FFD426' : meta.palette.stroke,
                          }}
                        />
                      )}
                      <span>{ef.label}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-[11px] font-mono text-[#545A6E]">
                Planet, North/South Node, Chiron, Lilith &amp; Fortune
              </p>
            )}
          </div>

          {/* Unified Icon Grid (Identical Card Wrapper & Kinetic Animation as Standard Icons) */}
          <OriasTabPanel panelKey={`${astroSubTab}-${signElement}`} direction={astroSubDir}>
            {filteredAstro.length > 0 ? (
              <div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
                data-testid={`astrology-grid-${astroSubTab}`}
              >
                {filteredAstro.map((item) => {
                  const isSelected = item.id === selectedAstroIcon.id;
                  const profile = getAstrologyKineticProfile(item.id);
                  const burstKey = tileBursts[`astro-${item.id}`] ?? 0;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAstroClick(item.id)}
                      data-testid={`astrology-icon-tile-${item.id}`}
                      data-element={item.element ?? 'celestial'}
                      data-burst-count={burstKey}
                      className={`${UNIFIED_ICON_TILE_BASE} ${
                        isSelected ? UNIFIED_ICON_TILE_ACTIVE : UNIFIED_ICON_TILE_IDLE
                      }`}
                    >
                      {isSelected && <ActiveCornerStar />}
                      <div className="h-12 flex items-center justify-center">
                        <OriasAnimatedAstrologyIcon
                          id={item.id}
                          size={DEFAULT_ICON_SIZE}
                          strokeWidth={DEFAULT_ICON_STROKE}
                          active={isSelected}
                          burstKey={burstKey}
                          speedMultiplier={1}
                          profile={profile}
                        />
                      </div>
                      <div className="text-center w-full">
                        <p className="text-xs font-semibold text-[#1A1429] truncate">
                          {item.label}
                        </p>
                        <p className="font-mono text-[10px] text-[#545A6E] truncate mt-0.5">
                          {profile.label}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 bg-white border border-[#D4DBE6] rounded-[16px] text-center">
                <p className="text-sm font-semibold text-[#1A1429]">
                  Tidak ditemukan ikon astrologi untuk &quot;{search}&quot;
                </p>
                <OriasButton
                  variant="primary"
                  size="sm"
                  iconId="reset"
                  onClick={() => {
                    setSearch('');
                    setSearchOpen(false);
                    setSignElement('all');
                  }}
                  className="mt-4"
                >
                  Reset Filter Astrologi
                </OriasButton>
              </div>
            )}
          </OriasTabPanel>

          {/* Unified Astrology Icon Inspector */}
          <section className="orias-card-prism relative p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <button
                  type="button"
                  onClick={() => setInspectorBurst((n) => n + 1)}
                  aria-label={`Uji animasi klik ${selectedAstroIcon.label}`}
                  className="w-20 h-20 rounded-[14px] orias-draft-grid border border-[#D4DBE6] hover:border-[#5227CC] bg-[#F4F5F8] flex items-center justify-center shrink-0 overflow-hidden cursor-pointer transition-colors"
                >
                  <OriasAnimatedAstrologyIcon
                    id={selectedAstroIcon.id}
                    size={36}
                    strokeWidth={DEFAULT_ICON_STROKE}
                    active={inspectorActive}
                    burstKey={inspectorBurst}
                    speedMultiplier={1}
                    profile={selectedAstroProfile}
                  />
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#5227CC]">
                    Inspektor Ikon · {selectedAstroIcon.categoryLabel} · Profil Gerak {selectedAstroProfile.label}
                  </p>
                  <h2
                    className="font-display text-xl font-bold text-[#1A1429]"
                    data-testid="selected-astrology-title"
                  >
                    {selectedAstroIcon.label} ({selectedAstroIcon.name} {selectedAstroIcon.symbol})
                  </h2>
                  <p className="mt-0.5 text-xs text-[#545A6E]">
                    {selectedAstroIcon.usage}
                    {selectedAstroIcon.dateRange ? ` (${selectedAstroIcon.dateRange})` : ''}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <OriasButton
                  variant={inspectorActive ? 'ice' : 'outline'}
                  size="sm"
                  onClick={() => setInspectorActive((prev) => !prev)}
                >
                  <span>{inspectorActive ? 'Status: Aktif (Terisi)' : 'Status: Default (Garis)'}</span>
                </OriasButton>
                <OriasButton
                  variant="primary"
                  size="sm"
                  iconId="play"
                  onClick={() => setInspectorBurst((n) => n + 1)}
                >
                  Putar Animasi Klik
                </OriasButton>
                <span className="font-mono text-xs text-[#545A6E] tabular-nums">
                  {selectedAstroProfile.durationMs}ms
                </span>
              </div>
            </div>
          </section>

          {/* Code Block for Astrology Icons */}
          <section className="space-y-3" data-testid="astrology-code-section">
            <h2 className="font-display text-xl font-bold text-[#1A1429]">
              Cuplikan Kode Ikon Astrologi
            </h2>
            <CodeBlock
              tabs={[
                {
                  id: 'astro-component',
                  label: 'Ikon Terpilih',
                  title: `OriasAstrologyIcon — ${selectedAstroIcon.name} (${selectedAstroIcon.id})`,
                  code: buildAstrologyComponentSnippet(selectedAstroIcon, inspectorActive),
                },
                {
                  id: 'astro-catalog',
                  label: astroSubTab === 'planet' ? 'Semua Planet (15)' : 'Semua Tanda (12)',
                  title:
                    astroSubTab === 'planet'
                      ? 'PlanetList.tsx — 15 Planet & Titik Astrologi'
                      : 'ZodiacList.tsx — 12 Tanda Zodiak Berwarna Elemen',
                  code: buildAstrologyCatalogSnippet(astroSubTab),
                },
              ]}
            />
          </section>
        </div>
      ) : (
        /* ==================== STANDARD ORIAS UI ICONS VIEW ==================== */
        <>
          <section>
            {filtered.length > 0 ? (
              <div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
                data-testid="icon-catalog-grid"
              >
                {filtered.map((icon) => {
                  const isSelected = icon.id === selectedIcon.id;
                  const profile = getIconKineticProfile(icon.id);
                  const burstKey = tileBursts[icon.id] ?? 0;

                  return (
                    <button
                      key={icon.id}
                      type="button"
                      onClick={() => handleIconClick(icon.id)}
                      data-burst-count={burstKey}
                      className={`${UNIFIED_ICON_TILE_BASE} ${
                        isSelected ? UNIFIED_ICON_TILE_ACTIVE : UNIFIED_ICON_TILE_IDLE
                      }`}
                    >
                      {isSelected && <ActiveCornerStar />}
                      <div className="h-12 flex items-center justify-center">
                        <OriasAnimatedIcon
                          iconId={icon.id}
                          size={DEFAULT_ICON_SIZE}
                          strokeWidth={DEFAULT_ICON_STROKE}
                          variant={DEFAULT_ICON_VARIANT}
                          active={isSelected}
                          burstKey={burstKey}
                          speedMultiplier={1}
                          profile={profile}
                        />
                      </div>
                      <div className="text-center w-full">
                        <p className="text-xs font-semibold text-[#1A1429] truncate">
                          {icon.label}
                        </p>
                        <p className="font-mono text-[10px] text-[#545A6E] truncate mt-0.5">
                          {profile.label}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 bg-white border border-[#D4DBE6] rounded-[16px] text-center">
                <p className="text-sm font-semibold text-[#1A1429]">
                  Tidak ditemukan ikon untuk &quot;{search}&quot;
                </p>
                <p className="mt-1 text-xs text-[#545A6E]">
                  Coba kata kunci lain atau kembalikan filter kategori ke Semua.
                </p>
                <OriasButton
                  variant="primary"
                  size="sm"
                  iconId="reset"
                  onClick={() => {
                    setSearch('');
                    setSearchOpen(false);
                    setCategory('all');
                  }}
                  className="mt-4"
                >
                  Reset Pencarian Ikon
                </OriasButton>
              </div>
            )}
          </section>

          {/* Selected Icon Inspector & Interactive Kinetic Stage */}
          <section className="orias-card-prism relative p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setInspectorBurst((n) => n + 1)}
                  aria-label={`Uji animasi klik ${selectedIcon.label}`}
                  className="w-20 h-20 rounded-[14px] orias-draft-grid border border-[#D4DBE6] hover:border-[#5227CC] bg-[#F4F5F8] flex items-center justify-center shrink-0 overflow-hidden cursor-pointer transition-colors"
                >
                  <OriasAnimatedIcon
                    iconId={selectedIcon.id}
                    size={36}
                    strokeWidth={DEFAULT_ICON_STROKE}
                    variant={DEFAULT_ICON_VARIANT}
                    active={inspectorActive}
                    burstKey={inspectorBurst}
                    speedMultiplier={1}
                    profile={selectedProfile}
                  />
                </button>
                <div>
                  <p className="text-xs font-medium text-[#5227CC]">
                    Inspektor Ikon · {selectedIcon.categoryLabel} · Profil Gerak {selectedProfile.label}
                  </p>
                  <h2
                    className="font-display text-xl font-bold text-[#1A1429]"
                    data-testid="selected-icon-title"
                  >
                    {selectedIcon.label} ({selectedIcon.name})
                  </h2>
                  <p className="mt-0.5 text-xs text-[#545A6E]">
                    {selectedIcon.usage} — {selectedProfile.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <OriasButton
                  variant={inspectorActive ? 'ice' : 'outline'}
                  size="sm"
                  onClick={() => setInspectorActive((prev) => !prev)}
                >
                  <span>{inspectorActive ? 'Status: Aktif (Terisi)' : 'Status: Default (Garis)'}</span>
                </OriasButton>
                <OriasButton
                  variant="primary"
                  size="sm"
                  iconId="play"
                  onClick={() => setInspectorBurst((n) => n + 1)}
                >
                  Putar Animasi Klik
                </OriasButton>
                <span className="font-mono text-xs text-[#545A6E] tabular-nums">
                  {selectedProfile.durationMs}ms
                </span>
              </div>
            </div>
          </section>

          {/* Dedicated Separated Icon Code Snippet Section */}
          <section className="space-y-3" data-testid="icon-code-section">
            <h2 className="font-display text-xl font-bold text-[#1A1429]">
              Cuplikan Kode Ikon
            </h2>
            <CodeBlock
              tabs={[
                {
                  id: 'style',
                  label: 'Style & Active',
                  title: `${selectedIcon.name}.tsx — Garis Bersih & State Aktif`,
                  code: buildIconStyleSnippet(selectedIcon, inspectorActive),
                },
                {
                  id: 'animasi',
                  label: 'Animasi Ikon',
                  title: `${selectedIcon.name}.tsx — Interaksi Klik ${selectedProfile.label}`,
                  code: buildIconAnimationSnippet(selectedIcon, selectedProfile),
                },
              ]}
            />
          </section>
        </>
      )}
    </div>
  );
}
