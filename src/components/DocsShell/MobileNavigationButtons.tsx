import { OriasMobileDock } from '@orias/ui';
import type { DocPageId, DocPageMeta } from '../../data/docPages';

interface MobileNavigationButtonsProps {
  currentMeta: DocPageMeta;
  prevPage: DocPageMeta | null;
  nextPage: DocPageMeta | null;
  bursts: Record<string, number>;
  onOpenMobileMenu: () => void;
  onNavigate: (id: DocPageId) => void;
  onTriggerBurst: (key: string) => void;
}

export function MobileNavigationButtons({
  currentMeta,
  prevPage,
  nextPage,
  bursts,
  onOpenMobileMenu,
  onNavigate,
  onTriggerBurst,
}: MobileNavigationButtonsProps) {
  return (
    <OriasMobileDock
      currentTitle={currentMeta.shortTitle}
      onOpenMenu={onOpenMobileMenu}
      hasPrev={Boolean(prevPage)}
      hasNext={Boolean(nextPage)}
      onPrev={() => prevPage && onNavigate(prevPage.id)}
      onNext={() => nextPage && onNavigate(nextPage.id)}
      bursts={bursts}
      onTriggerBurst={onTriggerBurst}
    />
  );
}
