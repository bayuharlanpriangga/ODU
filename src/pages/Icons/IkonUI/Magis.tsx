import { ICON_CATALOG, filterIcons } from '@orias/ui';
import { IconGridStage } from '../IconGridStage';
import type { IkonUiSubPageProps } from './Semua';

export function Magis({ searchQuery = '', onResetSearch }: IkonUiSubPageProps) {
  const icons = filterIcons(ICON_CATALOG, 'magis', searchQuery);
  return (
    <IconGridStage
      title="01. Ikon Magis"
      icons={icons}
      searchQuery={searchQuery}
      onResetSearch={onResetSearch}
      testId="icons-ui-magis"
    />
  );
}
