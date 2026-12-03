import { useState } from 'react';
import {
  ICON_CATALOG,
  ICON_DOMAIN_CATEGORIES,
  ORIAS_ASTROLOGY_ICONS,
  ORIAS_ASTROLOGY_PLANETS,
  ORIAS_ASTROLOGY_SIGNS,
  OriasMagicTabs,
  OriasSearchBar,
  OriasTabPanel,
  OriasTabs,
  getIconsByCategory,
  type IconCategory,
  type OriasAstrologyGroup,
} from '@orias/ui';
import { Semua } from './IkonUI/Semua';
import { Navigasi } from './IkonUI/Navigasi';
import { Aksi } from './IkonUI/Aksi';
import { Magis } from './IkonUI/Magis';
import { Sosial } from './IkonUI/Sosial';
import { Keuangan } from './IkonUI/Keuangan';
import { Produktivitas } from './IkonUI/Produktivitas';
import { Media } from './IkonUI/Media';
import { Sistem } from './IkonUI/Sistem';
import { Keamanan } from './IkonUI/Keamanan';
import { Planet } from './Astrology/Planet';
import { Tanda } from './Astrology/Tanda';

type TopIconGroup = 'ui' | 'astrology';

const TOP_TABS: readonly { id: TopIconGroup; label: string }[] = [
  { id: 'ui', label: `Ikon UI (${ICON_CATALOG.length})` },
  { id: 'astrology', label: `Astrologi (${ORIAS_ASTROLOGY_ICONS.length})` },
];

const UI_SUBTABS: readonly { id: IconCategory; label: string }[] = [
  { id: 'all', label: `Semua (${ICON_CATALOG.length})` },
  ...ICON_DOMAIN_CATEGORIES.map((cat) => ({
    id: cat.id as IconCategory,
    label: `${cat.label} (${getIconsByCategory(cat.id).length})`,
  })),
];

const ASTROLOGY_SUBTABS: readonly { id: OriasAstrologyGroup; label: string }[] = [
  { id: 'planet', label: `Planet (${ORIAS_ASTROLOGY_PLANETS.length})` },
  { id: 'sign', label: `Tanda (${ORIAS_ASTROLOGY_SIGNS.length})` },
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

  const renderUiSubPage = () => {
    switch (uiSubTab) {
      case 'navigasi':
        return <Navigasi searchQuery={search} onResetSearch={resetSearch} />;
      case 'aksi':
        return <Aksi searchQuery={search} onResetSearch={resetSearch} />;
      case 'magis':
        return <Magis searchQuery={search} onResetSearch={resetSearch} />;
      case 'sosial':
        return <Sosial searchQuery={search} onResetSearch={resetSearch} />;
      case 'keuangan':
        return <Keuangan searchQuery={search} onResetSearch={resetSearch} />;
      case 'produktivitas':
        return <Produktivitas searchQuery={search} onResetSearch={resetSearch} />;
      case 'media':
        return <Media searchQuery={search} onResetSearch={resetSearch} />;
      case 'sistem':
        return <Sistem searchQuery={search} onResetSearch={resetSearch} />;
      case 'keamanan':
        return <Keamanan searchQuery={search} onResetSearch={resetSearch} />;
      default:
        return <Semua searchQuery={search} onResetSearch={resetSearch} />;
    }
  };

  return (
    <div className="space-y-6" data-testid="icons-page">
      {/* Top Toolbar: 2 Main Tabs (Ikon UI | Astrologi) + Expanding Search */}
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
            <div className="overflow-x-auto pb-1">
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
              {renderUiSubPage()}
            </OriasTabPanel>
          </div>
        ) : (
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
        )}
      </OriasTabPanel>
    </div>
  );
}
