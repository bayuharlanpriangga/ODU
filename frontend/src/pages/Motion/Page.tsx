import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { PortalReveal } from './PortalReveal';
import { Levitate } from './Levitate';
import { SpellStagger } from './SpellStagger';
import { AlchemicalNumber } from './AlchemicalNumber';
import { WhisperText } from './WhisperText';
import { Presence } from './Presence';

type MotionSubPage =
  | 'portal-reveal'
  | 'levitate'
  | 'spell-stagger'
  | 'alchemical-number'
  | 'whisper-text'
  | 'presence';

const MOTION_SUBPAGE_TABS: readonly { id: MotionSubPage; label: string }[] = [
  { id: 'portal-reveal', label: 'Portal Reveal' },
  { id: 'levitate', label: 'Levitate' },
  { id: 'spell-stagger', label: 'Spell Stagger' },
  { id: 'alchemical-number', label: 'Alchemical Number' },
  { id: 'whisper-text', label: 'Whisper Text' },
  { id: 'presence', label: 'Presence' },
];

export function MotionPage() {
  const [activeSubPage, setActiveSubPage] = useState<MotionSubPage>('portal-reveal');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6" data-testid="motion-page-root">
      <div
        data-testid="motion-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={MOTION_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="portal-reveal"
          ariaLabel="Sub-halaman kategori Motion Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori motion"
          wandAriaLabelClosed="Tampilkan 6 kategori motion dengan tongkat sihir"
          wandTestId="motion-magic-wand"
          tabsTestId="motion-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'portal-reveal' ? (
          <PortalReveal />
        ) : activeSubPage === 'levitate' ? (
          <Levitate />
        ) : activeSubPage === 'spell-stagger' ? (
          <SpellStagger />
        ) : activeSubPage === 'alchemical-number' ? (
          <AlchemicalNumber />
        ) : activeSubPage === 'whisper-text' ? (
          <WhisperText />
        ) : (
          <Presence />
        )}
      </OriasTabPanel>
    </div>
  );
}
