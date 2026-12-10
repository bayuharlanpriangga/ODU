import { useState } from 'react';
import {
  OriasMagicTabs,
  OriasTabPanel,
  OriasTabs,
  type OriasClickEffectStyle,
  type OriasCursorSkinStyle,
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

// Subfolder: Cursor/Trail (6 Styles)
import { CometRibbon } from './Cursor/Trail/CometRibbon';
import { StardustSprinkle } from './Cursor/Trail/StardustSprinkle';
import { BubbleBeads } from './Cursor/Trail/BubbleBeads';
import { ConstellationThread } from './Cursor/Trail/ConstellationThread';
import { PrismTriangles } from './Cursor/Trail/PrismTriangles';
import { ArcaneRunes } from './Cursor/Trail/ArcaneRunes';

// Subfolder: Cursor/Skin (6 Styles)
import { ArchmageWand } from './Cursor/Skin/ArchmageWand';
import { PrismArrow } from './Cursor/Skin/PrismArrow';
import { StarlightQuill } from './Cursor/Skin/StarlightQuill';
import { AstralKey } from './Cursor/Skin/AstralKey';
import { CrescentBroom } from './Cursor/Skin/CrescentBroom';
import { WitchPaw } from './Cursor/Skin/WitchPaw';

// Subfolder: Typing (4 Styles)
import { SparkleCaret } from './Typing/SparkleCaret';
import { FloatingEcho } from './Typing/FloatingEcho';
import { PrismKeystroke } from './Typing/PrismKeystroke';
import { Comet } from './Typing/Comet';

type EfekCategory = 'click' | 'cursor' | 'ketik';
type CursorSubMode = 'trail' | 'skin';

const MAIN_TABS: readonly { id: EfekCategory; label: string }[] = [
  { id: 'click', label: 'Click' },
  { id: 'cursor', label: 'Cursor' },
  { id: 'ketik', label: 'Typing' },
];

const CURSOR_MODE_TABS: readonly { id: CursorSubMode; label: string }[] = [
  { id: 'trail', label: 'Trail' },
  { id: 'skin', label: 'Skin' },
];

const CLICK_SUB_TABS: readonly { id: OriasClickEffectStyle; label: string }[] = [
  { id: 'starlight-burst', label: 'Starlight Burst' },
  { id: 'prism-ripple', label: 'Prism Ripple' },
  { id: 'arcane-rune', label: 'Arcane Rune' },
  { id: 'crystal-shards', label: 'Crystal Shards' },
  { id: 'comet-sparks', label: 'Comet Sparks' },
  { id: 'aurora-bloom', label: 'Aurora Bloom' },
];

const CURSOR_TRAIL_SUB_TABS: readonly { id: OriasCursorTrailStyle; label: string }[] = [
  { id: 'comet-ribbon', label: 'Comet Ribbon' },
  { id: 'stardust-sprinkle', label: 'Stardust Sprinkle' },
  { id: 'bubble-beads', label: 'Bubble Beads' },
  { id: 'constellation-thread', label: 'Constellation Thread' },
  { id: 'prism-triangles', label: 'Prism Triangles' },
  { id: 'arcane-runes-trail', label: 'Arcane Runes' },
];

const CURSOR_SKIN_SUB_TABS: readonly { id: OriasCursorSkinStyle; label: string }[] = [
  { id: 'archmage-wand', label: 'Archmage Wand' },
  { id: 'prism-arrow', label: 'Prism Arrow' },
  { id: 'starlight-quill', label: 'Starlight Quill' },
  { id: 'astral-key', label: 'Astral Key' },
  { id: 'crescent-broom', label: 'Crescent Broom' },
  { id: 'witch-paw', label: 'Witch Paw' },
];

const KETIK_SUB_TABS: readonly { id: OriasTypingEffectStyle; label: string }[] = [
  { id: 'sparkle-caret', label: 'Sparkle Caret' },
  { id: 'floating-echo', label: 'Floating Echo' },
  { id: 'prism-keystroke', label: 'Prism Keystroke' },
  { id: 'comet-typing', label: 'Comet' },
];

export function EffectPage() {
  const [category, setCategory] = useState<EfekCategory>('click');
  const [categoryDir, setCategoryDir] = useState<1 | -1>(1);

  const [clickStyle, setClickStyle] = useState<OriasClickEffectStyle>('starlight-burst');
  const [clickDir, setClickDir] = useState<1 | -1>(1);

  const [cursorMode, setCursorMode] = useState<CursorSubMode>('trail');
  const [cursorModeDir, setCursorModeDir] = useState<1 | -1>(1);

  const [cursorTrailStyle, setCursorTrailStyle] = useState<OriasCursorTrailStyle>('comet-ribbon');
  const [cursorTrailDir, setCursorTrailDir] = useState<1 | -1>(1);

  const [cursorSkinStyle, setCursorSkinStyle] = useState<OriasCursorSkinStyle>('archmage-wand');
  const [cursorSkinDir, setCursorSkinDir] = useState<1 | -1>(1);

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

  const renderCursorTrailStyle = () => {
    switch (cursorTrailStyle) {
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
        return <ArcaneRunes />;
    }
  };

  const renderCursorSkinStyle = () => {
    switch (cursorSkinStyle) {
      case 'archmage-wand':
        return <ArchmageWand />;
      case 'prism-arrow':
        return <PrismArrow />;
      case 'starlight-quill':
        return <StarlightQuill />;
      case 'astral-key':
        return <AstralKey />;
      case 'crescent-broom':
        return <CrescentBroom />;
      case 'witch-paw':
        return <WitchPaw />;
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
        return <Comet />;
    }
  };

  return (
    <div className="space-y-6" data-testid="efek-page-root">
      {/* Top-Level Category Tabs: Click, Cursor, Typing */}
      <div
        data-testid="efek-main-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={MAIN_TABS}
          value={category}
          defaultTabId="click"
          ariaLabel="Kategori utama Efek Orias: Click, Cursor, dan Typing"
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
          <div className="space-y-5">
            {/* Cursor Sub-Tab Switcher: Trail | Skin */}
            <div className="flex flex-wrap items-center gap-3">
              <OriasTabs<CursorSubMode>
                tabs={CURSOR_MODE_TABS}
                value={cursorMode}
                size="sm"
                ariaLabel="Sub-kategori Kursor: Trail dan Skin"
                onChange={(next, dir) => {
                  setCursorModeDir(dir);
                  setCursorMode(next);
                }}
              />
            </div>

            <OriasTabPanel panelKey={cursorMode} direction={cursorModeDir}>
              {cursorMode === 'trail' ? (
                <div className="space-y-6">
                  <OriasTabs
                    tabs={CURSOR_TRAIL_SUB_TABS}
                    value={cursorTrailStyle}
                    size="sm"
                    ariaLabel="Sub-tab 6 style Cursor Trail"
                    onChange={(next, dir) => {
                      setCursorTrailDir(dir);
                      setCursorTrailStyle(next);
                    }}
                  />
                  <OriasTabPanel panelKey={cursorTrailStyle} direction={cursorTrailDir}>
                    {renderCursorTrailStyle()}
                  </OriasTabPanel>
                </div>
              ) : (
                <div className="space-y-6">
                  <OriasTabs
                    tabs={CURSOR_SKIN_SUB_TABS}
                    value={cursorSkinStyle}
                    size="sm"
                    ariaLabel="Sub-tab 6 style Cursor Skin"
                    onChange={(next, dir) => {
                      setCursorSkinDir(dir);
                      setCursorSkinStyle(next);
                    }}
                  />
                  <OriasTabPanel panelKey={cursorSkinStyle} direction={cursorSkinDir}>
                    {renderCursorSkinStyle()}
                  </OriasTabPanel>
                </div>
              )}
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
