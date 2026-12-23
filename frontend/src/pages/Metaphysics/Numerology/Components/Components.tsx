import type { OriasDropDownOption } from '@orias/ui';
import { ProfileBanner } from './ProfileBanner';
import { CoreBoard } from './CoreBoard';
import { CyclesTimeline } from './CyclesTimeline';
import { NameBlueprint } from './NameBlueprint';
import { PlanesCard } from './PlanesCard';
import { HybridCard } from './HybridCard';
import { ResonanceGrid } from './ResonanceGrid';

export type NumerologyComponentKind =
  | 'profile-banner'
  | 'core-board'
  | 'cycles-timeline'
  | 'name-blueprint'
  | 'planes-card'
  | 'hybrid-card'
  | 'resonance-grid';

export const NUMEROLOGY_COMPONENT_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'profile-banner', label: 'Profile Banner' },
  { value: 'core-board', label: 'Core Board' },
  { value: 'cycles-timeline', label: 'Cycles Timeline' },
  { value: 'name-blueprint', label: 'Name Blueprint' },
  { value: 'planes-card', label: 'Planes of Expression' },
  { value: 'hybrid-card', label: 'Hybrid Synthesis' },
  { value: 'resonance-grid', label: 'Resonance Grid' },
];

export function NumerologyComponents({ selected }: { selected: NumerologyComponentKind }) {
  return (
    <div data-testid="numerology-components-section">
      {selected === 'profile-banner' ? (
        <ProfileBanner />
      ) : selected === 'core-board' ? (
        <CoreBoard />
      ) : selected === 'cycles-timeline' ? (
        <CyclesTimeline />
      ) : selected === 'name-blueprint' ? (
        <NameBlueprint />
      ) : selected === 'planes-card' ? (
        <PlanesCard />
      ) : selected === 'hybrid-card' ? (
        <HybridCard />
      ) : (
        <ResonanceGrid />
      )}
    </div>
  );
}
