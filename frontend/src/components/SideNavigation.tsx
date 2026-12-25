import {
  OriasSideNavigation,
  type OriasSideNavItem,
} from '@orias/ui';
import {
  DOC_PAGES,
  DOC_PAGE_ICON_MAP,
  type DocPageId,
} from '../data/docPages';

interface SideNavigationProps {
  activePage: DocPageId;
  railCollapsed: boolean;
  mobileOpen: boolean;
  scrollProgress?: number;
  bursts: Record<string, number>;
  onNavigate: (id: DocPageId) => void;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onTriggerBurst: (key: string) => void;
}

const DOC_SIDE_NAV_ITEMS: OriasSideNavItem[] = DOC_PAGES.map((page) => ({
  id: page.id,
  label: page.title,
  shortLabel: page.shortTitle,
  iconId: DOC_PAGE_ICON_MAP[page.id],
}));

export function SideNavigation({
  activePage,
  railCollapsed,
  mobileOpen,
  scrollProgress,
  bursts,
  onNavigate,
  onToggleCollapse,
  onCloseMobile,
  onTriggerBurst,
}: SideNavigationProps) {
  return (
    <OriasSideNavigation
      items={DOC_SIDE_NAV_ITEMS}
      activeId={activePage}
      onSelect={(id) => onNavigate(id as DocPageId)}
      brand={{
        title: 'Orias',
        ariaLabel: 'Orias — Ringkasan Sistem',
        onClick: () => onNavigate('overview'),
      }}
      collapsed={railCollapsed}
      onToggleCollapse={() => onToggleCollapse()}
      mobileOpen={mobileOpen}
      onCloseMobile={onCloseMobile}
      scrollProgress={scrollProgress}
      bursts={bursts}
      onTriggerBurst={onTriggerBurst}
      desktopAriaLabel="Navigasi dokumentasi"
      mobileAriaLabel="Navigasi dokumentasi mobile"
    />
  );
}
