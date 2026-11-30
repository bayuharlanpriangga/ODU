import { useState } from 'react';
import {
  OriasMagicTabs,
  OriasTabPanel,
  type OriasBackgroundStyle,
} from '@orias/ui';
import { AuroraPrism } from './AuroraPrism';
import { ConstellationGrid } from './ConstellationGrid';
import { StarlightDrift } from './StarlightDrift';
import { MeteorShower } from './MeteorShower';
import { AstrolabeRings } from './AstrolabeRings';
import { PrismBokeh } from './PrismBokeh';
import { CrystalCaustics } from './CrystalCaustics';
import { ArcaneRuneSnow } from './ArcaneRuneSnow';
import { GravityStarWeb } from './GravityStarWeb';
import { LevitationShards } from './LevitationShards';
import { FireflyCloudscape } from './FireflyCloudscape';
import { PrismMandala } from './PrismMandala';

const BACKGROUND_STYLE_TABS: readonly {
  id: OriasBackgroundStyle;
  label: string;
}[] = [
  { id: 'aurora-prism', label: 'Aurora Prism' },
  { id: 'constellation-grid', label: 'Constellation Grid' },
  { id: 'starlight-drift', label: 'Starlight Drift' },
  { id: 'meteor-shower', label: 'Meteor Shower' },
  { id: 'astrolabe-rings', label: 'Astrolabe Rings' },
  { id: 'prism-bokeh', label: 'Prism Bokeh' },
  { id: 'crystal-caustics', label: 'Crystal Caustics' },
  { id: 'arcane-rune-snow', label: 'Arcane Rune Snow' },
  { id: 'gravity-star-web', label: 'Gravity Star Web' },
  { id: 'levitation-shards', label: 'Levitation Shards' },
  { id: 'firefly-cloudscape', label: 'Firefly Cloudscape' },
  { id: 'prism-mandala', label: 'Prism Mandala' },
];

export function BackgroundsPage() {
  const [activeStyle, setActiveStyle] =
    useState<OriasBackgroundStyle>('aurora-prism');
  const [direction, setDirection] = useState<1 | -1>(1);

  const renderActiveStyle = () => {
    switch (activeStyle) {
      case 'aurora-prism':
        return <AuroraPrism />;
      case 'constellation-grid':
        return <ConstellationGrid />;
      case 'starlight-drift':
        return <StarlightDrift />;
      case 'meteor-shower':
        return <MeteorShower />;
      case 'astrolabe-rings':
        return <AstrolabeRings />;
      case 'prism-bokeh':
        return <PrismBokeh />;
      case 'crystal-caustics':
        return <CrystalCaustics />;
      case 'arcane-rune-snow':
        return <ArcaneRuneSnow />;
      case 'gravity-star-web':
        return <GravityStarWeb />;
      case 'levitation-shards':
        return <LevitationShards />;
      case 'firefly-cloudscape':
        return <FireflyCloudscape />;
      case 'prism-mandala':
        return <PrismMandala />;
    }
  };

  return (
    <div className="space-y-6" data-testid="backgrounds-page-root">
      {/* Standalone Page-Level Magic Wand Category Tabs (12 Background Styles) */}
      <div
        data-testid="backgrounds-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={BACKGROUND_STYLE_TABS}
          value={activeStyle}
          defaultTabId="aurora-prism"
          ariaLabel="Sub-halaman style Background Orias"
          wandAriaLabelOpen="Sembunyikan tab style background"
          wandAriaLabelClosed="Tampilkan 12 style background dengan tongkat sihir"
          wandTestId="backgrounds-magic-wand"
          tabsTestId="backgrounds-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveStyle(next);
          }}
        />
      </div>

      {/* Dedicated Background Style View */}
      <OriasTabPanel panelKey={activeStyle} direction={direction}>
        {renderActiveStyle()}
      </OriasTabPanel>
    </div>
  );
}
