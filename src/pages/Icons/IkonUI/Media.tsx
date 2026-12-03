import { ICON_CATALOG, filterIcons } from '@orias/ui';
import { IconGridStage } from '../IconGridStage';
import type { IkonUiSubPageProps } from './Semua';

export function Media({ searchQuery = '', onResetSearch }: IkonUiSubPageProps) {
  const icons = filterIcons(ICON_CATALOG, 'media', searchQuery);
  return (
    <IconGridStage
      title="01. Ikon Media"
      icons={icons}
      searchQuery={searchQuery}
      onResetSearch={onResetSearch}
      testId="icons-ui-media"
    />
  );
}
