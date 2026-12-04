import { ICON_CATALOG, filterIcons, type IconCategory } from '@orias/ui';
import { IconGridStage } from './IconGridStage';

export interface IkonUiSubPageProps {
  searchQuery?: string;
  onResetSearch?: () => void;
}

const IKON_UI_STAGE_META: Record<IconCategory, { title: string; testId: string }> = {
  all: { title: '01. Semua Ikon UI', testId: 'icons-ui-semua' },
  navigasi: { title: '01. Ikon Navigasi', testId: 'icons-ui-navigasi' },
  aksi: { title: '01. Ikon Aksi', testId: 'icons-ui-aksi' },
  magis: { title: '01. Ikon Magis', testId: 'icons-ui-magis' },
  sosial: { title: '01. Ikon Sosial', testId: 'icons-ui-sosial' },
  keuangan: { title: '01. Ikon Keuangan', testId: 'icons-ui-keuangan' },
  produktivitas: { title: '01. Ikon Produktivitas', testId: 'icons-ui-produktivitas' },
  media: { title: '01. Ikon Media', testId: 'icons-ui-media' },
  sistem: { title: '01. Ikon Sistem', testId: 'icons-ui-sistem' },
  keamanan: { title: '01. Ikon Keamanan', testId: 'icons-ui-keamanan' },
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

export function Semua(props: IkonUiSubPageProps) {
  return <IkonUISection category="all" {...props} />;
}
export function Navigasi(props: IkonUiSubPageProps) {
  return <IkonUISection category="navigasi" {...props} />;
}
export function Aksi(props: IkonUiSubPageProps) {
  return <IkonUISection category="aksi" {...props} />;
}
export function Magis(props: IkonUiSubPageProps) {
  return <IkonUISection category="magis" {...props} />;
}
export function Sosial(props: IkonUiSubPageProps) {
  return <IkonUISection category="sosial" {...props} />;
}
export function Keuangan(props: IkonUiSubPageProps) {
  return <IkonUISection category="keuangan" {...props} />;
}
export function Produktivitas(props: IkonUiSubPageProps) {
  return <IkonUISection category="produktivitas" {...props} />;
}
export function Media(props: IkonUiSubPageProps) {
  return <IkonUISection category="media" {...props} />;
}
export function Sistem(props: IkonUiSubPageProps) {
  return <IkonUISection category="sistem" {...props} />;
}
export function Keamanan(props: IkonUiSubPageProps) {
  return <IkonUISection category="keamanan" {...props} />;
}
