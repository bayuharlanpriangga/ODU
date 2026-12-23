import type { OriasDropDownOption } from '@orias/ui';
import { ProfileBanner } from './ProfileBanner';
import { BodyGraphFrame } from './BodyGraphFrame';
import { BlueprintCard } from './BlueprintCard';
import { VariablesCard } from './VariablesCard';
import { ChannelsBoard } from './ChannelsBoard';
import { GatesPanel } from './GatesPanel';

export type HumanDesignComponentKind =
  | 'profile-banner'
  | 'bodygraph-frame'
  | 'blueprint-card'
  | 'variables-card'
  | 'channels-board'
  | 'gates-panel';

export const HD_COMPONENT_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'profile-banner', label: 'Profile Banner' },
  { value: 'bodygraph-frame', label: 'BodyGraph Frame' },
  { value: 'blueprint-card', label: 'Blueprint Card' },
  { value: 'variables-card', label: 'Variables Card' },
  { value: 'channels-board', label: 'Channels Board' },
  { value: 'gates-panel', label: 'Gates Panel' },
];

export function HumanDesignComponents({ selected }: { selected: HumanDesignComponentKind }) {
  return (
    <div data-testid="hd-components-section">
      {selected === 'profile-banner' ? (
        <ProfileBanner />
      ) : selected === 'bodygraph-frame' ? (
        <BodyGraphFrame />
      ) : selected === 'blueprint-card' ? (
        <BlueprintCard />
      ) : selected === 'variables-card' ? (
        <VariablesCard />
      ) : selected === 'channels-board' ? (
        <ChannelsBoard />
      ) : (
        <GatesPanel />
      )}
    </div>
  );
}
