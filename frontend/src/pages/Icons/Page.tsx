import { useState } from 'react';
import {
  ICON_CATALOG,
  ICON_DOMAIN_CATEGORIES,
  ORIAS_ASTROLOGY_ICONS,
  ORIAS_ASTROLOGY_PLANETS,
  ORIAS_ASTROLOGY_SIGNS,
  ORIAS_HABIT_ICONS,
  OriasMagicTabs,
  OriasSearchBar,
  OriasTabPanel,
  OriasTabs,
  getIconsByCategory,
  type IconCategory,
  type OriasAstrologyGroup,
} from '@orias/ui';
import { IkonUISection } from './UIIcons';
import { Planet, Tanda } from './Astrology';
import { HabitTracker } from './HabitTracker';

type TopIconGroup = 'ui' | 'astrology' | 'habit';

const TOP_TABS: readonly { id: TopIconGroup; label: string }[] = [
  { id: 'ui', label: `UI Icons (${ICON_CATALOG.length})` },
  { id: 'astrology', label: `Astrology (${ORIAS_ASTROLOGY_ICONS.length})` },
  { id: 'habit', label: `Habit Tracker (${ORIAS_HABIT_ICONS.length})` },
];

const UI_SUBTABS: readonly { id: IconCategory; label: string }[] = [
  { id: 'all', label: `All (${ICON_CATALOG.length})` },
  ...ICON_DOMAIN_CATEGORIES.map((cat) => ({
    id: cat.id as IconCategory,
    label: `${cat.label} (${getIconsByCategory(cat.id).length})`,
  })),
];

const ASTROLOGY_SUBTABS: readonly { id: OriasAstrologyGroup; label: string }[] = [
  { id: 'planet', label: `Planets (${ORIAS_ASTROLOGY_PLANETS.length})` },
  { id: 'sign', label: `Signs (${ORIAS_ASTROLOGY_SIGNS.length})` },
];

export function IconsPage() {
  const [topTab, setTopTab] = useState<TopIconGroup>('ui');
  const [topDir, setTopDir] = useState<1 | -1>(1);

  const [uiSubTab, setUiSubTab] = useState<IconCategory>('all');
  const [uiSubDir, setUiSubDir] = useState<1 | -1>(1);

  const [astroSubTab, setAstroSubTab] = useState<OriasAstrologyGroup>('planet');
  const [astroSubDir, setAstroSubDir] = useState<1 | -1>(1);

  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const resetSearch = () => {
    setSearch('');
    setSearchOpen(false);
  };

  return (
    <div className="space-y-6" data-testid="icons-page">
      {/* Top Toolbar: 3 Main Tabs (Ikon UI | Astrologi | Habit Tracker) + Expanding Search */}
      <section
        aria-label="Navigasi koleksi ikon Orias"
        className="flex items-center justify-between gap-3 min-h-[46px] min-w-0"
      >
        <OriasMagicTabs<TopIconGroup>
          tabs={TOP_TABS}
          value={topTab}
          defaultTabId="ui"
          ariaLabel="Koleksi utama ikon Orias"
          wandAriaLabelOpen="Sembunyikan tab koleksi ikon"
          wandAriaLabelClosed="Tampilkan tab koleksi ikon dengan tongkat sihir"
          wandTestId="magic-tabs-wand-btn"
          tabsTestId="magic-category-tabs"
          className="flex-1 min-w-0"
          onChange={(next, dir) => {
            setTopDir(dir);
            setTopTab(next);
          }}
        />

        <OriasSearchBar
          value={search}
          onChange={setSearch}
          expanded={searchOpen}
          onExpandedChange={setSearchOpen}
          expandDirection="left"
          placeholder={
            topTab === 'astrology'
              ? 'Cari planet / zodiak...'
              : topTab === 'habit'
                ? 'Cari ikon habit tracker...'
                : `Cari ${ICON_CATALOG.length} ikon UI...`
          }
          ariaLabel="Cari ikon Orias"
          openAriaLabel="Buka pencarian ikon"
          clearAriaLabel="Tutup pencarian ikon"
          testId="icon-search"
          className="shrink-0"
        />
      </section>

      <OriasTabPanel panelKey={topTab} direction={topDir}>
        {topTab === 'ui' ? (
          <div className="space-y-5" data-testid="icons-ui-section">
            {/* Domain Sub-Tabs inside Ikon UI */}
            <div className="overflow-x-auto orias-scroll-hidden pb-1">
              <OriasTabs<IconCategory>
                ariaLabel="Sub-tab kategori ikon UI"
                value={uiSubTab}
                onChange={(next, dir) => {
                  setUiSubDir(dir);
                  setUiSubTab(next);
                }}
                size="sm"
                tabs={UI_SUBTABS}
              />
            </div>

            <OriasTabPanel panelKey={uiSubTab} direction={uiSubDir}>
              <IkonUISection
                category={uiSubTab}
                searchQuery={search}
                onResetSearch={resetSearch}
              />
            </OriasTabPanel>
          </div>
        ) : topTab === 'astrology' ? (
          <div className="space-y-5" data-testid="astrology-icons-panel">
            {/* Sub-Tabs inside Astrologi: Planet & Tanda */}
            <OriasTabs<OriasAstrologyGroup>
              ariaLabel="Sub-tab ikon astrologi"
              value={astroSubTab}
              onChange={(next, dir) => {
                setAstroSubDir(dir);
                setAstroSubTab(next);
              }}
              size="sm"
              tabs={ASTROLOGY_SUBTABS}
            />

            <OriasTabPanel panelKey={astroSubTab} direction={astroSubDir}>
              {astroSubTab === 'planet' ? (
                <Planet searchQuery={search} onResetSearch={resetSearch} />
              ) : (
                <Tanda searchQuery={search} onResetSearch={resetSearch} />
              )}
            </OriasTabPanel>
          </div>
        ) : (
          <HabitTracker searchQuery={search} onResetSearch={resetSearch} />
        )}
      </OriasTabPanel>
    </div>
  );
}
