import { ICON_CATALOG, filterIcons, type IconCategory } from '@orias/ui';
import { IconGridStage } from './IconGridStage';

export interface IkonUiSubPageProps {
  searchQuery?: string;
  onResetSearch?: () => void;
}

const IKON_UI_STAGE_META: Record<IconCategory, { title: string; testId: string }> = {
  all: { title: '01. All UI Icons', testId: 'icons-ui-all' },
  navigasi: { title: '01. Navigation', testId: 'icons-ui-navigation' },
  aksi: { title: '01. Action', testId: 'icons-ui-action' },
  magis: { title: '01. Magic', testId: 'icons-ui-magic' },
  sosial: { title: '01. Social', testId: 'icons-ui-social' },
  keuangan: { title: '01. Finance', testId: 'icons-ui-finance' },
  produktivitas: { title: '01. Productivity', testId: 'icons-ui-productivity' },
  media: { title: '01. Media', testId: 'icons-ui-media' },
  sistem: { title: '01. System', testId: 'icons-ui-system' },
  keamanan: { title: '01. Security', testId: 'icons-ui-security' },
};

export interface IkonUiSectionProps extends IkonUiSubPageProps {
  category: IconCategory;
}

export function IkonUISection({
  category,
  searchQuery = '',
  onResetSearch,
}: IkonUiSectionProps) {
  const meta = IKON_UI_STAGE_META[category] ?? IKON_UI_STAGE_META.all;
  const icons = filterIcons(ICON_CATALOG, category, searchQuery);

  return (
    <IconGridStage
      title={meta.title}
      icons={icons}
      searchQuery={searchQuery}
      onResetSearch={onResetSearch}
      testId={meta.testId}
    />
  );
}

export function All(props: IkonUiSubPageProps) {
  return <IkonUISection category="all" {...props} />;
}
export function Navigation(props: IkonUiSubPageProps) {
  return <IkonUISection category="navigasi" {...props} />;
}
export function Action(props: IkonUiSubPageProps) {
  return <IkonUISection category="aksi" {...props} />;
}
export function Magic(props: IkonUiSubPageProps) {
  return <IkonUISection category="magis" {...props} />;
}
export function Social(props: IkonUiSubPageProps) {
  return <IkonUISection category="sosial" {...props} />;
}
export function Finance(props: IkonUiSubPageProps) {
  return <IkonUISection category="keuangan" {...props} />;
}
export function Productivity(props: IkonUiSubPageProps) {
  return <IkonUISection category="produktivitas" {...props} />;
}
export function Media(props: IkonUiSubPageProps) {
  return <IkonUISection category="media" {...props} />;
}
export function System(props: IkonUiSubPageProps) {
  return <IkonUISection category="sistem" {...props} />;
}
export function Security(props: IkonUiSubPageProps) {
  return <IkonUISection category="keamanan" {...props} />;
}
