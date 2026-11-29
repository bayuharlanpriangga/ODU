export interface PageSectionItem {
  id: string;
  label: string;
}

export function formatNavIndex(zeroBasedIndex: number): string {
  const safe = Math.max(0, Math.floor(zeroBasedIndex)) + 1;
  return String(safe).padStart(2, '0');
}

export function calculateScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0) return 0;
  const ratio = scrollTop / maxScroll;
  return Math.max(0, Math.min(1, Math.round(ratio * 1000) / 1000));
}

export function getActiveSectionId(
  sections: { id: string; top: number }[],
  thresholdPx = 140
): string | null {
  if (sections.length === 0) return null;
  let active = sections[0].id;
  for (const section of sections) {
    if (section.top <= thresholdPx) {
      active = section.id;
    } else {
      break;
    }
  }
  return active;
}
