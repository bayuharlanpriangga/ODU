import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Scan } from './Scan';
import { Pin } from './Pin';

type SecurityScanSubPage = 'scan' | 'pin';

const SECURITY_SCAN_TABS: readonly { id: SecurityScanSubPage; label: string }[] = [
  { id: 'scan', label: 'POS Scanner' },
  { id: 'pin', label: 'PIN Encryption' },
];

export function SecurityScanPage() {
  const [activeSubPage, setActiveSubPage] = useState<SecurityScanSubPage>('scan');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="security-scan-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={SECURITY_SCAN_TABS}
          value={activeSubPage}
          defaultTabId="scan"
          ariaLabel="Sub-halaman kategori Keamanan dan Scan Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori keamanan dan scan"
          wandAriaLabelClosed="Tampilkan tab kategori keamanan dan scan dengan tongkat sihir"
          wandTestId="security-scan-magic-wand"
          tabsTestId="security-scan-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'scan' ? <Scan /> : <Pin />}
      </OriasTabPanel>
    </div>
  );
}
