import type { OriasDropDownOption } from '@orias/ui';
import { ProfileBanner } from './ProfileBanner';
import { MingPanBoard } from './MingPanBoard';
import { DaXianBoard } from './DaXianBoard';
import { SiHuaCard } from './SiHuaCard';

export type ZiWeiComponentKind =
  | 'profile-banner'
  | 'ming-pan'
  | 'da-xian'
  | 'si-hua';

export const ZIWEI_COMPONENT_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'profile-banner', label: 'Profile Banner' },
  { value: 'ming-pan', label: 'Ming Pan (12 Palaces)' },
  { value: 'da-xian', label: 'Da Xian (10-Year Cycles)' },
  { value: 'si-hua', label: 'Si Hua & Ruling Stars' },
];

export function ZiWeiComponents({ selected }: { selected: ZiWeiComponentKind }) {
  return (
    <div data-testid="ziwei-components-section">
      {selected === 'profile-banner' ? (
        <ProfileBanner />
      ) : selected === 'ming-pan' ? (
        <MingPanBoard />
      ) : selected === 'da-xian' ? (
        <DaXianBoard />
      ) : (
        <SiHuaCard />
      )}
    </div>
  );
}
