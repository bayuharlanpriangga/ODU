import { ICON_CATALOG, filterIcons } from '@orias/ui';
import { IconGridStage } from '../IconGridStage';
import type { IkonUiSubPageProps } from './Semua';

export function Keuangan({ searchQuery = '', onResetSearch }: IkonUiSubPageProps) {
  const icons = filterIcons(ICON_CATALOG, 'keuangan', searchQuery);
  return (
    <IconGridStage
      title="01. Ikon Keuangan"
      icons={icons}
      searchQuery={searchQuery}
      onResetSearch={onResetSearch}
      testId="icons-ui-keuangan"
    />
  );
}
