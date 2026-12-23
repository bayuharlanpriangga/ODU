import type { OriasDropDownOption } from '@orias/ui';
import { ProfileBanner } from './ProfileBanner';
import { KinCard } from './KinCard';
import { OracleCard } from './OracleCard';
import { WavespellCard } from './WavespellCard';
import { CastleCard } from './CastleCard';

export type TzolkinComponentKind =
  | 'profile-banner'
  | 'kin-card'
  | 'oracle-card'
  | 'wavespell-card'
  | 'castle-card';

export const TZOLKIN_COMPONENT_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'profile-banner', label: 'Profile Banner' },
  { value: 'kin-card', label: 'Kin Card' },
  { value: 'oracle-card', label: 'Oracle Card' },
  { value: 'wavespell-card', label: 'Wavespell Card' },
  { value: 'castle-card', label: 'Castle Card' },
];

export function TzolkinComponents({ selected }: { selected: TzolkinComponentKind }) {
  return (
    <div data-testid="tzolkin-components-section">
      {selected === 'profile-banner' ? (
        <ProfileBanner />
      ) : selected === 'kin-card' ? (
        <KinCard />
      ) : selected === 'oracle-card' ? (
        <OracleCard />
      ) : selected === 'wavespell-card' ? (
        <WavespellCard />
      ) : (
        <CastleCard />
      )}
    </div>
  );
}
