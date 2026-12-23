import type { OriasDropDownOption } from '@orias/ui';
import { ProfileBanner } from './ProfileBanner';
import { WheelFrame } from './WheelFrame';
import { BigThreeCard } from './BigThreeCard';
import { CompositionCard } from './CompositionCard';
import { PlanetsPanel } from './PlanetsPanel';
import { HouseGrid } from './HouseGrid';
import { AspectsBoard } from './AspectsBoard';

export type AstrologyComponentKind =
  | 'profile-banner'
  | 'wheel-frame'
  | 'big-three-card'
  | 'composition-card'
  | 'planets-panel'
  | 'house-grid'
  | 'aspects-board';

export const ASTROLOGY_COMPONENT_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'profile-banner', label: 'Profile Banner' },
  { value: 'wheel-frame', label: 'Wheel Frame' },
  { value: 'big-three-card', label: 'Big Three Card' },
  { value: 'composition-card', label: 'Composition Card' },
  { value: 'planets-panel', label: 'Planets Panel' },
  { value: 'house-grid', label: 'House Grid' },
  { value: 'aspects-board', label: 'Aspects Board' },
];

export function AstrologyComponents({ selected }: { selected: AstrologyComponentKind }) {
  return (
    <div data-testid="astrology-components-section">
      {selected === 'profile-banner' ? (
        <ProfileBanner />
      ) : selected === 'wheel-frame' ? (
        <WheelFrame />
      ) : selected === 'big-three-card' ? (
        <BigThreeCard />
      ) : selected === 'composition-card' ? (
        <CompositionCard />
      ) : selected === 'planets-panel' ? (
        <PlanetsPanel />
      ) : selected === 'house-grid' ? (
        <HouseGrid />
      ) : (
        <AspectsBoard />
      )}
    </div>
  );
}
