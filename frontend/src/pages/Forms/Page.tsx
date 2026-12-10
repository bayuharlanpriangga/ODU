import { useState } from 'react';
import {
  OriasMagicTabs,
  OriasTabPanel,
  OriasTabs,
  type OriasRatingStyle,
} from '@orias/ui';
import { Input } from './Input';
import { Combobox } from './Combobox';
import { FileUpload } from './FileUpload';
import { Otp } from './Otp';
import { Number as NumberSubPage } from './Number';
import { Stars } from './Rating/Stars';
import { Crystal } from './Rating/Crystal';
import { Potion } from './Rating/Potion';

type FormSubPage = 'input' | 'combobox' | 'file-upload' | 'otp' | 'number' | 'rating';

const FORM_SUBPAGE_TABS: readonly { id: FormSubPage; label: string }[] = [
  { id: 'input', label: 'Input' },
  { id: 'combobox', label: 'Combobox' },
  { id: 'file-upload', label: 'File Upload' },
  { id: 'otp', label: 'OTP' },
  { id: 'number', label: 'Number' },
  { id: 'rating', label: 'Rating' },
];

const RATING_STYLE_SUB_TABS: readonly { id: OriasRatingStyle; label: string }[] = [
  { id: 'stars', label: 'Stars' },
  { id: 'crystal', label: 'Crystal' },
  { id: 'potion', label: 'Potion' },
];

export function FormsPage() {
  const [activeSubPage, setActiveSubPage] = useState<FormSubPage>('input');
  const [direction, setDirection] = useState<1 | -1>(1);

  const [ratingStyle, setRatingStyle] = useState<OriasRatingStyle>('stars');
  const [ratingDir, setRatingDir] = useState<1 | -1>(1);

  const renderRatingStyle = () => {
    switch (ratingStyle) {
      case 'crystal':
        return <Crystal />;
      case 'potion':
        return <Potion />;
      case 'stars':
      default:
        return <Stars />;
    }
  };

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
        ) : activeSubPage === 'number' ? (
          <NumberSubPage />
        ) : (
          <div className="space-y-6" data-testid="forms-subpage-rating">
            <OriasTabs<OriasRatingStyle>
              tabs={RATING_STYLE_SUB_TABS}
              value={ratingStyle}
              size="sm"
              ariaLabel="Sub-tab 3 style Rating Orias"
              onChange={(next, dir) => {
                setRatingDir(dir);
                setRatingStyle(next);
              }}
            />
            <OriasTabPanel panelKey={ratingStyle} direction={ratingDir}>
              {renderRatingStyle()}
            </OriasTabPanel>
          </div>
        )}
      </OriasTabPanel>
    </div>
  );
}
