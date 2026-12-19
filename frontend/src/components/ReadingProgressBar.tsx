import {
  OriasGrimoireProgress,
  OriasLiveSection,
  type PageSectionItem,
} from '@orias/ui';
import { type SwitchPopoverKind } from './SwitchNavigation';

interface ReadingProgressBarProps {
  sections: PageSectionItem[];
  activeSection: PageSectionItem | null;
  isScrolled: boolean;
  openPopover: SwitchPopoverKind;
  bursts: Record<string, number>;
  onTogglePopover: () => void;
  onJumpSection: (sectionId: string) => void;
  onTriggerBurst: (key: string) => void;
}

export function ReadingProgressBar({
  sections,
  activeSection,
  isScrolled,
  openPopover,
  bursts,
  onTogglePopover,
  onJumpSection,
  onTriggerBurst,
}: ReadingProgressBarProps) {
  return (
    <OriasLiveSection
      sections={sections}
      activeSection={activeSection}
      isScrolled={isScrolled}
      open={openPopover === 'section'}
      onOpenChange={() => onTogglePopover()}
      onJumpSection={onJumpSection}
      bursts={bursts}
      onTriggerBurst={onTriggerBurst}
    />
  );
}

interface GrimoireReadingProgressProps {
  scrollProgress: number;
  onClick?: () => void;
}

export function GrimoireReadingProgress({
  scrollProgress,
  onClick,
}: GrimoireReadingProgressProps) {
  return (
    <OriasGrimoireProgress
      scrollProgress={scrollProgress}
      size="sm"
      showPercent={false}
      onClick={onClick}
      testId="header-grimoire-progress"
    />
  );
}
