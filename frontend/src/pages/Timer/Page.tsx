import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel, type OriasTimerStyle } from '@orias/ui';
import { JamPasir } from './Hourglass';
import { FlipClock } from './FlipClock';
import { IrisanWaktu } from './TimeSlice';
import { OrbitKomet } from './CometOrbit';
import { TabungRamuan } from './PotionTube';
import { LilinSihir } from './MagicCandle';
import { ZenDigital } from './ZenDigital';
import { MatriksBintang } from './StarMatrix';

const TIMER_STYLE_TABS: readonly { id: OriasTimerStyle; label: string }[] = [
  { id: 'hourglass', label: 'Hourglass' },
  { id: 'flip', label: 'Flip Clock' },
  { id: 'wedge', label: 'Time Slice' },
  { id: 'orbit', label: 'Comet Orbit' },
  { id: 'potion', label: 'Potion Tube' },
  { id: 'candle', label: 'Magic Candle' },
  { id: 'zen', label: 'Zen Digital' },
  { id: 'matrix', label: 'Star Matrix' },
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
