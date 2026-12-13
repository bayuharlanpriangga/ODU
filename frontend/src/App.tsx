import { useEffect, useState } from 'react';
import { OriasExperienceProvider } from '@orias/ui';
import { DocsShell } from './components/DocsShell';
import { TokenExportModal } from './components/TokenExportModal';
import { OverviewPage } from './pages/Home/Page';
import { TemplatePages } from './pages/TemplatePages/Page';
import { ColorPage } from './pages/Colors/Page';
import { TypographyPage } from './pages/Typography/Page';
import { IconsPage } from './pages/Icons/Page';
import { BackgroundsPage } from './pages/Backgrounds/Page';
import { EffectPage } from './pages/Effect/Page';
import { MotionPage } from './pages/Motion/Page';
import { ButtonsPage } from './pages/Buttons/Page';
import { CardsPage } from './pages/Cards/Page';
import { AvatarTagPage } from './pages/AvatarTag/Page';
import { SkinsPage } from './pages/Skins/Page';
import { NavigationPage } from './pages/Navigations/Page';
import { TabsPage } from './pages/Tabs/Page';
import { DropdownPage } from './pages/Dropdown/Page';
import { FormsPage } from './pages/Forms/Page';
import { BarsPage } from './pages/Bars/Page';
import { ModalPage } from './pages/Modals/Page';
import { NotificationsPage } from './pages/Notifications/Page';
import { LoadingPage } from './pages/Loading/Page';
import { ChartsPage } from './pages/Charts/Page';
import { DateTimePage } from './pages/DateTime/Page';
import { TimerPage } from './pages/Timer/Page';
import { SpinnerPage } from './pages/Spinner/Page';
import { TablePage } from './pages/Table/Page';
import { SecurityScanPage } from './pages/SecurityScan/Page';
import { MetaphysicsPage } from './pages/Metaphysics/Page';
import { TypologyPage } from './pages/Typology/Page';
import { DOC_PAGES, type DocPageId } from './data/docPages';

function readHashPage(): DocPageId {
  const hash = window.location.hash.replace(/^#/, '') as DocPageId;
  return DOC_PAGES.some((p) => p.id === hash) ? hash : 'overview';
}

export default function App() {
  const [activePage, setActivePage] = useState<DocPageId>(() => readHashPage());
  const [exportModalOpen, setExportModalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setActivePage(readHashPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectPage = (id: DocPageId) => {
    setActivePage(id);
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
    if (id === 'overview') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'overview':
        return (
          <OverviewPage
            onSelectPage={handleSelectPage}
            onOpenExport={() => setExportModalOpen(true)}
          />
        );
      case 'templates':
        return (
          <TemplatePages
            onEnterApp={() => handleSelectPage('overview')}
          />
        );
      case 'colors':
        return <ColorPage />;
      case 'typography':
        return <TypographyPage />;
      case 'icons':
        return <IconsPage />;
      case 'backgrounds':
        return <BackgroundsPage />;
      case 'effect':
        return <EffectPage />;
      case 'motion':
        return <MotionPage />;
      case 'buttons':
        return <ButtonsPage />;
      case 'cards':
        return <CardsPage />;
      case 'avatar-tag':
        return <AvatarTagPage />;
      case 'skins':
        return <SkinsPage />;
      case 'navigation':
        return <NavigationPage />;
      case 'tabs':
        return <TabsPage />;
      case 'dropdown':
        return <DropdownPage />;
      case 'forms':
        return <FormsPage />;
      case 'bars':
        return <BarsPage />;
      case 'modal':
        return <ModalPage onOpenExport={() => setExportModalOpen(true)} />;
      case 'notifications':
        return <NotificationsPage />;
      case 'loading':
        return <LoadingPage />;
      case 'charts':
        return <ChartsPage />;
      case 'calendar':
        return <DateTimePage />;
      case 'timer':
        return <TimerPage />;
      case 'spinner':
        return <SpinnerPage />;
      case 'table':
        return <TablePage />;
      case 'security-scan':
        return <SecurityScanPage />;
      case 'metaphysics':
        return <MetaphysicsPage />;
      case 'typology':
        return <TypologyPage />;
      default:
        return (
          <OverviewPage
            onSelectPage={handleSelectPage}
            onOpenExport={() => setExportModalOpen(true)}
          />
        );
    }
  };

  const currentPageMeta = DOC_PAGES.find((p) => p.id === activePage) ?? DOC_PAGES[0];

  return (
    <OriasExperienceProvider
      pageKey={activePage}
      pageLabel={currentPageMeta.title}
      persistKey="orias-docs-atelier"
      showFloatingTrigger
    >
      <DocsShell
        activePage={activePage}
        fullBleed={activePage === 'overview' || activePage === 'templates'}
        onSelectPage={handleSelectPage}
      >
        {renderPage()}
      </DocsShell>

      <TokenExportModal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
      />
    </OriasExperienceProvider>
  );
}
