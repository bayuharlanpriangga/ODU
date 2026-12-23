import type { OriasDropDownOption } from '@orias/ui';
import { ProfileBanner } from './ProfileBanner';
import { FourPillars } from './FourPillars';
import { WuXingCard } from './WuXingCard';
import { TenGodsCard } from './TenGodsCard';
import { ShenShaPanel } from './ShenShaPanel';
import { InteractionsBoard } from './InteractionsBoard';

export type BaziComponentKind =
  | 'profile-banner'
  | 'four-pillars'
  | 'wuxing-card'
  | 'ten-gods-card'
  | 'shensha-panel'
  | 'interactions-board';

export const BAZI_COMPONENT_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'profile-banner', label: 'Profile Banner' },
  { value: 'four-pillars', label: 'Four Pillars' },
  { value: 'wuxing-card', label: 'Wu Xing Card' },
  { value: 'ten-gods-card', label: 'Ten Gods Card' },
  { value: 'shensha-panel', label: 'Shen Sha Panel' },
  { value: 'interactions-board', label: 'Interactions Board' },
];

export function BaziComponents({ selected }: { selected: BaziComponentKind }) {
  return (
    <div data-testid="bazi-components-section">
      {selected === 'profile-banner' ? (
        <ProfileBanner />
      ) : selected === 'four-pillars' ? (
        <FourPillars />
      ) : selected === 'wuxing-card' ? (
        <WuXingCard />
      ) : selected === 'ten-gods-card' ? (
        <TenGodsCard />
      ) : selected === 'shensha-panel' ? (
        <ShenShaPanel />
      ) : (
        <InteractionsBoard />
      )}
    </div>
  );
}
