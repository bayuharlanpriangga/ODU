import { ICON_CATALOG, filterIcons } from '@orias/ui';
import { IconGridStage } from '../IconGridStage';

export interface IkonUiSubPageProps {
  searchQuery?: string;
  onResetSearch?: () => void;
}

export function Semua({ searchQuery = '', onResetSearch }: IkonUiSubPageProps) {
  const icons = filterIcons(ICON_CATALOG, 'all', searchQuery);
  return (
    <IconGridStage
      title="01. Semua Ikon UI"
      icons={icons}
      searchQuery={searchQuery}
      onResetSearch={onResetSearch}
      testId="icons-ui-semua"
    />
  );
}
