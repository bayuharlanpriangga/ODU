import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel, type OriasTimerStyle } from '@orias/ui';
import { JamPasir } from './JamPasir';
import { FlipClock } from './FlipClock';
import { IrisanWaktu } from './IrisanWaktu';
import { OrbitKomet } from './OrbitKomet';
import { TabungRamuan } from './TabungRamuan';
import { LilinSihir } from './LilinSihir';
import { ZenDigital } from './ZenDigital';
import { MatriksBintang } from './MatriksBintang';

const TIMER_STYLE_TABS: readonly { id: OriasTimerStyle; label: string }[] = [
  { id: 'hourglass', label: 'Jam Pasir' },
  { id: 'flip', label: 'Flip Clock' },
  { id: 'wedge', label: 'Irisan Waktu' },
  { id: 'orbit', label: 'Orbit Komet' },
  { id: 'potion', label: 'Tabung Ramuan' },
  { id: 'candle', label: 'Lilin Sihir' },
  { id: 'zen', label: 'Zen Digital' },
  { id: 'matrix', label: 'Matriks Bintang' },
];

export function TimerPage() {
  const [activeStyle, setActiveStyle] = useState<OriasTimerStyle>('hourglass');
  const [direction, setDirection] = useState<1 | -1>(1);

  const renderActiveStyle = () => {
    switch (activeStyle) {
      case 'hourglass':
        return <JamPasir />;
      case 'flip':
        return <FlipClock />;
      case 'wedge':
        return <IrisanWaktu />;
      case 'orbit':
        return <OrbitKomet />;
      case 'potion':
        return <TabungRamuan />;
      case 'candle':
        return <LilinSihir />;
      case 'zen':
        return <ZenDigital />;
      case 'matrix':
        return <MatriksBintang />;
    }
  };

  return (
    <div className="space-y-6" data-testid="timer-page-root">
      {/* Standalone Page-Level Magic Wand Category Tabs (8 Timer Styles) */}
      <div
        data-testid="timer-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={TIMER_STYLE_TABS}
          value={activeStyle}
          defaultTabId="hourglass"
          ariaLabel="Sub-halaman style Timer dan Pomodoro Orias"
          wandAriaLabelOpen="Sembunyikan tab style timer"
          wandAriaLabelClosed="Tampilkan 8 style timer dengan tongkat sihir"
          wandTestId="timer-magic-wand"
          tabsTestId="timer-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveStyle(next);
          }}
        />
      </div>

      {/* Dedicated Timer Style View */}
      <OriasTabPanel panelKey={activeStyle} direction={direction}>
        {renderActiveStyle()}
      </OriasTabPanel>
    </div>
  );
}
