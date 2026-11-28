import {
  DOC_PAGES,
  DOC_PAGE_ICON_MAP,
  OriasSwitchMenu,
  type DocPageId,
  type DocPageMeta,
  type OriasSwitchMenuItem,
} from '@orias/ui';

export type SwitchPopoverKind = 'page' | 'section' | null;

interface SwitchNavigationProps {
  activePage: DocPageId;
  currentMeta: DocPageMeta;
  openPopover: SwitchPopoverKind;
  bursts: Record<string, number>;
  onTogglePopover: (kind: 'page') => void;
  onNavigate: (id: DocPageId) => void;
  onTriggerBurst: (key: string) => void;
}

const DOC_SWITCH_ITEMS: OriasSwitchMenuItem[] = DOC_PAGES.map((pg) => ({
  id: pg.id,
  label: pg.title,
  iconId: DOC_PAGE_ICON_MAP[pg.id],
}));

export function SwitchNavigation({
  activePage,
  currentMeta,
  openPopover,
  bursts,
  onTogglePopover,
  onNavigate,
  onTriggerBurst,
}: SwitchNavigationProps) {
  return (
    <OriasSwitchMenu
      items={DOC_SWITCH_ITEMS}
      activeId={activePage}
      onSelect={(id) => onNavigate(id as DocPageId)}
      heading="HALAMAN ORIAS"
      headingTag="h1"
      triggerAriaLabel={`Pindah halaman Orias, saat ini ${currentMeta.title}`}
      open={openPopover === 'page'}
      onOpenChange={() => onTogglePopover('page')}
      bursts={bursts}
      onTriggerBurst={onTriggerBurst}
    />
  );
}
