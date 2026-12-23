import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel, OriasTabs } from '@orias/ui';
import { Stat } from './Dashboard/Stat';
import { Overview } from './Dashboard/Overview';
import { Quota } from './Dashboard/Quota';
import { Breakdown } from './Dashboard/Breakdown';
import { TopList } from './Dashboard/TopList';
import { Activity } from './Dashboard/Activity';
import { Module } from './Dashboard/Module';
import { Checklist } from './Dashboard/Checklist';
import { Metaphysics as LibraryMetaphysics } from './Metaphysics';
import { Product } from './Product';
import { Article } from './Article';
import { Accordion } from './Accordion';
import { Carousel } from './Carousel';
import { Timeline } from './Timeline';
import { Kanban } from './Kanban';

type CardSubPage =
  | 'dashboard'
  | 'library'
  | 'produk'
  | 'artikel'
  | 'accordion'
  | 'carousel'
  | 'timeline'
  | 'kanban';

type LibraryCardTab = 'metaphysics';

type DashboardCardTab =
  | 'stat'
  | 'overview'
  | 'quota'
  | 'breakdown'
  | 'toplist'
  | 'activity'
  | 'module'
  | 'checklist';

const CARD_SUBPAGE_TABS: readonly { id: CardSubPage; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'library', label: 'Library' },
  { id: 'produk', label: 'Product' },
  { id: 'artikel', label: 'Article & Wiki' },
  { id: 'accordion', label: 'Accordion' },
  { id: 'carousel', label: 'Carousel' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'kanban', label: 'Kanban' },
];

const LIBRARY_SUB_TABS: readonly { id: LibraryCardTab; label: string }[] = [
  { id: 'metaphysics', label: 'Metaphysics' },
];

const DASHBOARD_SUB_TABS: readonly { id: DashboardCardTab; label: string }[] = [
  { id: 'stat', label: 'Stat' },
  { id: 'overview', label: 'Overview' },
  { id: 'quota', label: 'Quota' },
  { id: 'breakdown', label: 'Breakdown' },
  { id: 'toplist', label: 'Top List' },
  { id: 'activity', label: 'Activity' },
  { id: 'module', label: 'Module' },
  { id: 'checklist', label: 'Checklist' },
];

export function CardsPage() {
  const [activeSubPage, setActiveSubPage] = useState<CardSubPage>('dashboard');
  const [direction, setDirection] = useState<1 | -1>(1);

  const [dashboardTab, setDashboardTab] = useState<DashboardCardTab>('stat');
  const [dashboardDir, setDashboardDir] = useState<1 | -1>(1);

  const [libraryTab, setLibraryTab] = useState<LibraryCardTab>('metaphysics');
  const [libraryDir, setLibraryDir] = useState<1 | -1>(1);

  const renderDashboardCard = () => {
    switch (dashboardTab) {
      case 'overview':
        return <Overview />;
      case 'quota':
        return <Quota />;
      case 'breakdown':
        return <Breakdown />;
      case 'toplist':
        return <TopList />;
      case 'activity':
        return <Activity />;
      case 'module':
        return <Module />;
      case 'checklist':
        return <Checklist />;
      case 'stat':
      default:
        return <Stat />;
    }
  };

  return (
    <div className="space-y-6">
      <div
        data-testid="cards-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={CARD_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="dashboard"
          ariaLabel="Sub-halaman kategori kartu Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori kartu"
          wandAriaLabelClosed="Tampilkan tab kategori kartu dengan tongkat sihir"
          wandTestId="cards-magic-wand"
          tabsTestId="cards-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'dashboard' ? (
          <div className="space-y-6" data-testid="cards-subpage-dashboard">
            <OriasTabs<DashboardCardTab>
              tabs={DASHBOARD_SUB_TABS}
              value={dashboardTab}
              size="sm"
              ariaLabel="Sub-tab komponen kartu dashboard Orias"
              onChange={(next, dir) => {
                setDashboardDir(dir);
                setDashboardTab(next);
              }}
            />

            <OriasTabPanel panelKey={dashboardTab} direction={dashboardDir}>
              {renderDashboardCard()}
            </OriasTabPanel>
          </div>
        ) : activeSubPage === 'library' ? (
          <div className="space-y-6" data-testid="cards-subpage-library">
            <OriasTabs<LibraryCardTab>
              tabs={LIBRARY_SUB_TABS}
              value={libraryTab}
              size="sm"
              ariaLabel="Sub-tab komponen kartu library Orias"
              onChange={(next, dir) => {
                setLibraryDir(dir);
                setLibraryTab(next);
              }}
            />

            <OriasTabPanel panelKey={libraryTab} direction={libraryDir}>
              <LibraryMetaphysics />
            </OriasTabPanel>
          </div>
        ) : activeSubPage === 'produk' ? (
          <Product />
        ) : activeSubPage === 'artikel' ? (
          <Article />
        ) : activeSubPage === 'accordion' ? (
          <Accordion />
        ) : activeSubPage === 'carousel' ? (
          <Carousel />
        ) : activeSubPage === 'timeline' ? (
          <Timeline />
        ) : (
          <Kanban />
        )}
      </OriasTabPanel>
    </div>
  );
}
