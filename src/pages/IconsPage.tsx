import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import {
  ICON_CATALOG,
  OriasAnimatedIcon,
  OriasButton,
  OriasMagicTabs,
  filterIcons,
  getIconKineticProfile,
  getIconVariantColors,
  type IconCategory,
  type IconKineticProfile,
  type IconStyleVariant,
  type OriasIconMeta,
} from '@orias/ui';

type CatalogIconVariant = Exclude<IconStyleVariant, 'inverse'>;

const DEFAULT_ICON_SIZE = 24;
const DEFAULT_ICON_STROKE = 1.75;
const DEFAULT_ICON_VARIANT: CatalogIconVariant = 'duotone-ice';

const CATEGORY_TABS: { id: IconCategory; label: string }[] = [
  { id: 'all', label: 'Semua (24)' },
  { id: 'navigasi', label: 'Navigasi' },
  { id: 'aksi', label: 'Aksi' },
  { id: 'saas', label: 'Data & SaaS' },
  { id: 'status', label: 'Status' },
];

function buildIconStyleSnippet(icon: OriasIconMeta): string {
  const colors = getIconVariantColors(DEFAULT_ICON_VARIANT);
  return `// ${icon.name} — Gaya Ikon "Astral Crystal Offset"
<svg
  width={${DEFAULT_ICON_SIZE}}
  height={${DEFAULT_ICON_SIZE}}
  viewBox="0 0 24 24"
  fill="none"
  stroke="${colors.stroke}"
  strokeWidth={${DEFAULT_ICON_STROKE}}
  strokeLinecap="round"
  strokeLinejoin="round"
>
  {/* Lapisan Kristal Pastel Mengambang (+1.4, +1.4) */}
  <rect x="4" y="4" width="16" height="16" rx="5" transform="translate(1.4, 1.4)" stroke="none" fill="${colors.fill}" fillOpacity={${colors.fillOpacity}} />
  {/* Garis Tinta Bulat Ramah */}
  <rect x="4" y="4" width="16" height="16" rx="5" />
  {/* Kilau Bintang 4-Sudut Kuning Sitrin */}
  <path d="M19 2.5Q19 5 21.5 5Q19 5 19 7.5Q19 5 16.5 5Q19 5 19 2.5Z" fill="${colors.spark}" stroke="none" />
</svg>`;
}

function buildIconAnimationSnippet(
  icon: OriasIconMeta,
  profile: IconKineticProfile
): string {
  return `// ${icon.name} — Interaksi Klik "${profile.label}" (${profile.durationMs}ms)
const [burst, setBurst] = useState(0);

<button
  type="button"
  onClick={() => setBurst((n) => n + 1)}
  className="relative inline-flex items-center justify-center p-2 rounded-[12px] cursor-pointer"
>
  {burst > 0 && (
    <span
      key={\`ring-\${burst}\`}
      style={{ animation: "orias-refract-ring 460ms cubic-bezier(0.16,1,0.3,1) forwards" }}
      className="pointer-events-none absolute inset-0 rounded-full border border-[#49A6F2] bg-[#E5F4FF]/45"
    />
  )}
  <span
    key={\`icon-\${burst}\`}
    style={burst > 0 ? { animation: "${profile.keyframe} ${profile.durationMs}ms ${profile.easing}" } : undefined}
  >
    <OriasSvgIcon id="${icon.id}" size={${DEFAULT_ICON_SIZE}} />
  </span>
</button>`;
}

export function IconsPage() {
  const [category, setCategory] = useState<IconCategory>('all');
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('grid');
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

  const isSearchExpanded = searchOpen || search.length > 0;

  const filtered = filterIcons(ICON_CATALOG, category, search);
  const selectedIcon =
    ICON_CATALOG.find((item) => item.id === selectedId) ?? ICON_CATALOG[0];
  const selectedProfile = getIconKineticProfile(selectedIcon.id);

  const handleIconClick = (id: string) => {
    setSelectedId(id);
    setTileBursts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setInspectorBurst((n) => n + 1);
  };

  return (
    <div className="space-y-6">
      {/* Compact Magical Toolbar: Left Trackless Magic Wand Slingshot Tabs · Right Expanding Search */}
      <section
        aria-label="Kontrol katalog ikon"
        className="flex flex-wrap items-center justify-between gap-3 min-h-[46px]"
      >
        {/* Left: Reusable Trackless Magic Wand Summoner + Chromatic Prism Slingshot Tabs */}
        <OriasMagicTabs
          tabs={CATEGORY_TABS}
          value={category}
          onChange={(next) => setCategory(next)}
          ariaLabel="Kategori katalog ikon"
          wandAriaLabelOpen="Sembunyikan tab kategori ikon"
          wandAriaLabelClosed="Tampilkan tab kategori ikon dengan tongkat sihir"
          resettableFilterValue="all"
          onResetFilter={() => setCategory('all')}
          wandTestId="magic-tabs-wand-btn"
          tabsTestId="magic-category-tabs"
        />

        {/* Right (Pojok Kanan Atas Halaman): Compact Expanding Search Icon Button */}
        <div className="ml-auto flex items-center justify-end">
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
                  placeholder="Cari ikon..."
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

      {/* Icon Grid */}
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
                  className={`group relative overflow-hidden p-4 rounded-[15px] text-left transition-all duration-200 flex flex-col items-center justify-center gap-3 cursor-pointer ${
                    isSelected
                      ? 'orias-card-prism orias-card-prism-active -translate-y-0.5'
                      : 'bg-white border border-[#D4DBE6] shadow-[0_2.5px_0_rgba(212,219,230,0.7)] hover:-translate-y-1 hover:border-[#93D2FF] hover:shadow-[0_4px_0_rgba(147,210,255,0.65),0_12px_20px_-10px_rgba(82,39,204,0.22)] active:translate-y-0'
                  }`}
                >
                  {isSelected && (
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
                  )}
                  <div className="h-12 flex items-center justify-center">
                    <OriasAnimatedIcon
                      iconId={icon.id}
                      size={DEFAULT_ICON_SIZE}
                      strokeWidth={DEFAULT_ICON_STROKE}
                      variant={DEFAULT_ICON_VARIANT}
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
              Tidak ditemukan ikon untuk "{search}"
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

          <div className="flex flex-wrap items-center gap-3 shrink-0">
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
              label: 'Style Ikon',
              title: `${selectedIcon.name}.svg — Gaya Astral Crystal Offset`,
              code: buildIconStyleSnippet(selectedIcon),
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
    </div>
  );
}
