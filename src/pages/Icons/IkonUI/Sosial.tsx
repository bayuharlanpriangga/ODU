import { ICON_CATALOG, filterIcons } from '@orias/ui';
import { IconGridStage } from '../IconGridStage';
import type { IkonUiSubPageProps } from './Semua';

export function Sosial({ searchQuery = '', onResetSearch }: IkonUiSubPageProps) {
  const icons = filterIcons(ICON_CATALOG, 'sosial', searchQuery);
  return (
    <IconGridStage
      title="01. Ikon Sosial"
      icons={icons}
      searchQuery={searchQuery}
      onResetSearch={onResetSearch}
      testId="icons-ui-sosial"
    />
  );
}
