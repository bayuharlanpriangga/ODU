import { useState } from 'react';
import {
  OriasMagicTabs,
  OriasTabPanel,
  type OriasLoginEnterPayload,
} from '@orias/ui';
import { Login } from './Login';
import { TesKepribadian } from './TesKepribadian';
import { Profil } from './Profil';
import { Dashboard } from './Dashboard';

type TemplateSubPage = 'login' | 'tes-kepribadian' | 'profil' | 'dashboard';

const TEMPLATE_TABS: readonly { id: TemplateSubPage; label: string }[] = [
  { id: 'login', label: 'Login Portal' },
  { id: 'tes-kepribadian', label: 'Tes Kepribadian' },
  { id: 'profil', label: 'Profil' },
  { id: 'dashboard', label: 'Dashboard' },
];

interface TemplatePagesProps {
  onEnterApp?: (payload: OriasLoginEnterPayload) => void;
}

export function TemplatePages({ onEnterApp }: TemplatePagesProps) {
  const [activeSubPage, setActiveSubPage] = useState<TemplateSubPage>('login');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="w-full" data-testid="template-pages-root">
      {/* Compact Magic Wand Sub-Page Switcher Bar (clears floating header cleanly) */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-22 pb-2 flex flex-wrap items-center justify-between gap-3">
        <OriasMagicTabs
          tabs={TEMPLATE_TABS}
          value={activeSubPage}
          defaultTabId="login"
          ariaLabel="Sub-halaman kategori Halaman Template Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori halaman template"
          wandAriaLabelClosed="Tampilkan tab kategori halaman template dengan tongkat sihir"
          wandTestId="template-pages-magic-wand"
          tabsTestId="template-pages-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Active Template View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'login' ? (
          <Login onEnterApp={onEnterApp} />
        ) : activeSubPage === 'tes-kepribadian' ? (
          <TesKepribadian />
        ) : activeSubPage === 'profil' ? (
          <Profil />
        ) : (
          <Dashboard />
        )}
      </OriasTabPanel>
    </div>
  );
}
