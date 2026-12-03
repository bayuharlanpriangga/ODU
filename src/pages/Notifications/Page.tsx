import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Toast } from './Toast';
import { Banner } from './Banner';
import { EmptyState } from './EmptyState';

type NotificationSubPage = 'toast' | 'banner' | 'empty-state';

const NOTIFICATION_SUBPAGE_TABS: readonly { id: NotificationSubPage; label: string }[] = [
  { id: 'toast', label: 'Toast' },
  { id: 'banner', label: 'Banner' },
  { id: 'empty-state', label: 'Empty State' },
];

export function NotificationsPage() {
  const [activeSubPage, setActiveSubPage] = useState<NotificationSubPage>('toast');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="notifications-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={NOTIFICATION_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="toast"
          ariaLabel="Sub-halaman kategori notifikasi Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori notifikasi"
          wandAriaLabelClosed="Tampilkan tab kategori notifikasi dengan tongkat sihir"
          wandTestId="notifications-magic-wand"
          tabsTestId="notifications-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'toast' ? (
          <Toast />
        ) : activeSubPage === 'banner' ? (
          <Banner />
        ) : (
          <EmptyState />
        )}
      </OriasTabPanel>
    </div>
  );
}
