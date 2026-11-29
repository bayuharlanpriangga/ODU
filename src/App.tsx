import { useEffect, useState } from 'react';
import { DocsShell } from './components/DocsShell/DocsShell';
import { TokenExportModal } from './components/TokenExportModal';
import { OverviewPage } from './pages/OverviewPage';
import { ColorPage } from './pages/ColorPage';
import { TypographyPage } from './pages/TypographyPage';
import { IconsPage } from './pages/IconsPage';
import { ButtonsPage } from './pages/Buttons/Page';
import { CardsPage } from './pages/Cards/Page';
import { NavigationPage } from './pages/Navigations/Page';
import { TabsPage } from './pages/Tabs/Page';
import { DropdownPage } from './pages/DropdownPage';
import { FormsPage } from './pages/FormsPage';
import { ModalPage } from './pages/Modals/Page';
import { NotificationsPage } from './pages/Notifications/Page';
import { LoadingPage } from './pages/Loading/Page';
import { ChartsPage } from './pages/Charts/Page';
import { DateTimePage } from './pages/DateTime/Page';
import { TablePage } from './pages/TablePage';
import { SecurityScanPage } from './pages/SecurityScan/Page';
import { MetafisikaPage } from './pages/Metafisika/Page';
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
      case 'colors':
        return <ColorPage />;
      case 'typography':
        return <TypographyPage />;
      case 'icons':
        return <IconsPage />;
      case 'buttons':
        return <ButtonsPage />;
      case 'cards':
        return <CardsPage />;
      case 'navigation':
        return <NavigationPage />;
      case 'tabs':
        return <TabsPage />;
      case 'dropdown':
        return <DropdownPage />;
      case 'forms':
        return <FormsPage />;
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
      case 'table':
        return <TablePage />;
      case 'security-scan':
        return <SecurityScanPage />;
      case 'metafisika':
        return <MetafisikaPage />;
      default:
        return (
          <OverviewPage
            onSelectPage={handleSelectPage}
            onOpenExport={() => setExportModalOpen(true)}
          />
        );
    }
  };

  return (
    <>
      <DocsShell
        activePage={activePage}
        fullBleed={activePage === 'overview'}
        onSelectPage={handleSelectPage}
        onOpenExport={() => setExportModalOpen(true)}
      >
        {renderPage()}
      </DocsShell>

      <TokenExportModal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
      />
    </>
  );
}
