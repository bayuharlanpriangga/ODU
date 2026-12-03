import { ICON_CATALOG, filterIcons } from '@orias/ui';
import { IconGridStage } from '../IconGridStage';
import type { IkonUiSubPageProps } from './Semua';

export function Aksi({ searchQuery = '', onResetSearch }: IkonUiSubPageProps) {
  const icons = filterIcons(ICON_CATALOG, 'aksi', searchQuery);
  return (
    <IconGridStage
      title="01. Ikon Aksi"
      icons={icons}
      searchQuery={searchQuery}
      onResetSearch={onResetSearch}
      testId="icons-ui-aksi"
    />
  );
}
