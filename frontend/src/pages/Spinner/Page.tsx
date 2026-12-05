import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel, type OriasSpinnerStyle } from '@orias/ui';
import { CrystalWheel } from './CrystalWheel';
import { ArcaneGachapon } from './ArcaneGachapon';
import { MysticCardDraw } from './MysticCardDraw';
import { LuckyReel } from './LuckyReel';
import { CrystalVortexDraw } from './CrystalVortexDraw';
import { OracleCoinCube } from './OracleCoinCube';

const UNDIAN_STYLE_TABS: readonly { id: OriasSpinnerStyle; label: string }[] = [
  { id: 'crystal-wheel', label: 'Crystal Wheel' },
  { id: 'arcane-gachapon', label: 'Arcane Gachapon' },
  { id: 'mystic-card-draw', label: 'Mystic Card Draw' },
  { id: 'lucky-reel', label: 'Lucky Reel' },
  { id: 'crystal-vortex-draw', label: 'Crystal Vortex Draw' },
  { id: 'oracle-coin-cube', label: 'Oracle Coin & Cube' },
];

export function SpinnerPage() {
  const [activeStyle, setActiveStyle] = useState<OriasSpinnerStyle>('crystal-wheel');
  const [direction, setDirection] = useState<1 | -1>(1);

  const renderActiveStyle = () => {
    switch (activeStyle) {
      case 'crystal-wheel':
        return <CrystalWheel />;
      case 'arcane-gachapon':
        return <ArcaneGachapon />;
      case 'mystic-card-draw':
        return <MysticCardDraw />;
      case 'lucky-reel':
        return <LuckyReel />;
      case 'crystal-vortex-draw':
        return <CrystalVortexDraw />;
      case 'oracle-coin-cube':
        return <OracleCoinCube />;
    }
  };

  return (
    <div className="space-y-6" data-testid="undian-page-root">
      {/* Standalone Page-Level Magic Wand Category Tabs (6 Spinner Styles) */}
      <div
        data-testid="undian-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={UNDIAN_STYLE_TABS}
          value={activeStyle}
          defaultTabId="crystal-wheel"
          ariaLabel="Sub-halaman style Undian dan Spinner Orias"
          wandAriaLabelOpen="Sembunyikan tab style undian"
          wandAriaLabelClosed="Tampilkan 6 style undian dengan tongkat sihir"
          wandTestId="undian-magic-wand"
          tabsTestId="undian-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveStyle(next);
          }}
        />
      </div>

      {/* Dedicated Spinner Style View */}
      <OriasTabPanel panelKey={activeStyle} direction={direction}>
        {renderActiveStyle()}
      </OriasTabPanel>
    </div>
  );
}
