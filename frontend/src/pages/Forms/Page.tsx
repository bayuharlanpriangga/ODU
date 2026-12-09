import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Input } from './Input';
import { Combobox } from './Combobox';
import { FileUpload } from './FileUpload';
import { Otp } from './Otp';
import { Number as NumberSubPage } from './Number';

type FormSubPage = 'input' | 'combobox' | 'file-upload' | 'otp' | 'number';

const FORM_SUBPAGE_TABS: readonly { id: FormSubPage; label: string }[] = [
  { id: 'input', label: 'Input' },
  { id: 'combobox', label: 'Combobox' },
  { id: 'file-upload', label: 'File Upload' },
  { id: 'otp', label: 'OTP' },
  { id: 'number', label: 'Number' },
];

export function FormsPage() {
  const [activeSubPage, setActiveSubPage] = useState<FormSubPage>('input');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs */}
      <div
        data-testid="forms-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={FORM_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="input"
          ariaLabel="Sub-halaman kategori formulir Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori formulir"
          wandAriaLabelClosed="Tampilkan tab kategori formulir dengan tongkat sihir"
          wandTestId="forms-magic-wand"
          tabsTestId="forms-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'input' ? (
          <Input />
        ) : activeSubPage === 'combobox' ? (
          <Combobox />
        ) : activeSubPage === 'file-upload' ? (
          <FileUpload />
        ) : activeSubPage === 'otp' ? (
          <Otp />
        ) : (
          <NumberSubPage />
        )}
      </OriasTabPanel>
    </div>
  );
}
