import { useState } from 'react';
import {
  OriasMagicTabs,
  OriasTabPanel,
  OriasTabs,
  type OriasClickEffectStyle,
  type OriasCursorTrailStyle,
  type OriasTypingEffectStyle,
} from '@orias/ui';

// Subfolder: Click (6 Styles)
import { StarlightBurst } from './Click/StarlightBurst';
import { PrismRipple } from './Click/PrismRipple';
import { ArcaneRune } from './Click/ArcaneRune';
import { CrystalShards } from './Click/CrystalShards';
import { CometSparks } from './Click/CometSparks';
import { AuroraBloom } from './Click/AuroraBloom';

// Subfolder: Cursor (6 Styles)
import { CometRibbon } from './Cursor/CometRibbon';
import { StardustSprinkle } from './Cursor/StardustSprinkle';
import { BubbleBeads } from './Cursor/BubbleBeads';
import { ConstellationThread } from './Cursor/ConstellationThread';
import { PrismTriangles } from './Cursor/PrismTriangles';
import { ArcaneRunesTrail } from './Cursor/ArcaneRunesTrail';

// Subfolder: Ketik (4 Styles)
import { SparkleCaret } from './Typing/SparkleCaret';
import { FloatingEcho } from './Typing/FloatingEcho';
import { PrismKeystroke } from './Typing/PrismKeystroke';
import { CometTyping } from './Typing/CometTyping';

type EfekCategory = 'click' | 'cursor' | 'ketik';

const MAIN_TABS: readonly { id: EfekCategory; label: string }[] = [
  { id: 'click', label: 'Click' },
  { id: 'cursor', label: 'Cursor' },
  { id: 'ketik', label: 'Typing' },
];

const CLICK_SUB_TABS: readonly { id: OriasClickEffectStyle; label: string }[] = [
  { id: 'starlight-burst', label: 'Starlight Burst' },
  { id: 'prism-ripple', label: 'Prism Ripple' },
  { id: 'arcane-rune', label: 'Arcane Rune' },
  { id: 'crystal-shards', label: 'Crystal Shards' },
  { id: 'comet-sparks', label: 'Comet Sparks' },
  { id: 'aurora-bloom', label: 'Aurora Bloom' },
];

const CURSOR_SUB_TABS: readonly { id: OriasCursorTrailStyle; label: string }[] = [
  { id: 'comet-ribbon', label: 'Comet Ribbon' },
  { id: 'stardust-sprinkle', label: 'Stardust Sprinkle' },
  { id: 'bubble-beads', label: 'Bubble Beads' },
  { id: 'constellation-thread', label: 'Constellation Thread' },
  { id: 'prism-triangles', label: 'Prism Triangles' },
  { id: 'arcane-runes-trail', label: 'Arcane Runes Trail' },
];

const KETIK_SUB_TABS: readonly { id: OriasTypingEffectStyle; label: string }[] = [
  { id: 'sparkle-caret', label: 'Sparkle Caret' },
  { id: 'floating-echo', label: 'Floating Echo' },
  { id: 'prism-keystroke', label: 'Prism Keystroke' },
  { id: 'comet-typing', label: 'Comet Typing' },
];

export function EffectPage() {
  const [category, setCategory] = useState<EfekCategory>('click');
  const [categoryDir, setCategoryDir] = useState<1 | -1>(1);

  const [clickStyle, setClickStyle] = useState<OriasClickEffectStyle>('starlight-burst');
  const [clickDir, setClickDir] = useState<1 | -1>(1);

  const [cursorStyle, setCursorStyle] = useState<OriasCursorTrailStyle>('comet-ribbon');
  const [cursorDir, setCursorDir] = useState<1 | -1>(1);

  const [ketikStyle, setKetikStyle] = useState<OriasTypingEffectStyle>('sparkle-caret');
  const [ketikDir, setKetikDir] = useState<1 | -1>(1);

  const renderClickStyle = () => {
    switch (clickStyle) {
      case 'starlight-burst':
        return <StarlightBurst />;
      case 'prism-ripple':
        return <PrismRipple />;
      case 'arcane-rune':
        return <ArcaneRune />;
      case 'crystal-shards':
        return <CrystalShards />;
      case 'comet-sparks':
        return <CometSparks />;
      case 'aurora-bloom':
        return <AuroraBloom />;
    }
  };

  const renderCursorStyle = () => {
    switch (cursorStyle) {
      case 'comet-ribbon':
        return <CometRibbon />;
      case 'stardust-sprinkle':
        return <StardustSprinkle />;
      case 'bubble-beads':
        return <BubbleBeads />;
      case 'constellation-thread':
        return <ConstellationThread />;
      case 'prism-triangles':
        return <PrismTriangles />;
      case 'arcane-runes-trail':
        return <ArcaneRunesTrail />;
    }
  };

  const renderKetikStyle = () => {
    switch (ketikStyle) {
      case 'sparkle-caret':
        return <SparkleCaret />;
      case 'floating-echo':
        return <FloatingEcho />;
      case 'prism-keystroke':
        return <PrismKeystroke />;
      case 'comet-typing':
        return <CometTyping />;
    }
  };

  return (
    <div className="space-y-6" data-testid="efek-page-root">
      {/* Top-Level Category Tabs: Click, Cursor, Ketik */}
      <div
        data-testid="efek-main-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={MAIN_TABS}
          value={category}
          defaultTabId="click"
          ariaLabel="Kategori utama Efek Orias: Click, Cursor, dan Ketik"
          wandAriaLabelOpen="Sembunyikan tab kategori efek"
          wandAriaLabelClosed="Tampilkan 3 kategori efek dengan tongkat sihir"
          wandTestId="efek-magic-wand"
          tabsTestId="efek-magic-tabs"
          onChange={(next, dir) => {
            setCategoryDir(dir);
            setCategory(next);
          }}
        />
      </div>

      {/* Category View with Sub-Tabs per Style */}
      <OriasTabPanel panelKey={category} direction={categoryDir}>
        {category === 'click' && (
          <div className="space-y-6">
            <OriasTabs
              tabs={CLICK_SUB_TABS}
              value={clickStyle}
              size="sm"
              ariaLabel="Sub-tab 6 style Efek Click"
              onChange={(next, dir) => {
                setClickDir(dir);
                setClickStyle(next);
              }}
            />
            <OriasTabPanel panelKey={clickStyle} direction={clickDir}>
              {renderClickStyle()}
            </OriasTabPanel>
          </div>
        )}

        {category === 'cursor' && (
          <div className="space-y-6">
            <OriasTabs
              tabs={CURSOR_SUB_TABS}
              value={cursorStyle}
              size="sm"
              ariaLabel="Sub-tab 6 style Efek Cursor Trail"
              onChange={(next, dir) => {
                setCursorDir(dir);
                setCursorStyle(next);
              }}
            />
            <OriasTabPanel panelKey={cursorStyle} direction={cursorDir}>
              {renderCursorStyle()}
            </OriasTabPanel>
          </div>
        )}

        {category === 'ketik' && (
          <div className="space-y-6">
            <OriasTabs
              tabs={KETIK_SUB_TABS}
              value={ketikStyle}
              size="sm"
              ariaLabel="Sub-tab 4 style Efek Ketik"
              onChange={(next, dir) => {
                setKetikDir(dir);
                setKetikStyle(next);
              }}
            />
            <OriasTabPanel panelKey={ketikStyle} direction={ketikDir}>
              {renderKetikStyle()}
            </OriasTabPanel>
          </div>
        )}
      </OriasTabPanel>
    </div>
  );
}
