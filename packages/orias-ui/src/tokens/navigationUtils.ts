import {
  DOC_PAGES,
  searchDocPages,
  type DocPageId,
  type DocPageMeta,
} from './designTokens';

export interface PageSectionItem {
  id: string;
  label: string;
}

export interface CommandPaletteItem {
  kind: 'page' | 'section' | 'action';
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  pageId?: DocPageId;
  sectionId?: string;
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

export function getPagesInGroup(group: DocPageMeta['group']): DocPageMeta[] {
  return DOC_PAGES.filter((page) => page.group === group);
}

export function getPageIndexMap(): Record<DocPageId, string> {
  return Object.fromEntries(
    DOC_PAGES.map((page, index) => [page.id, formatNavIndex(index)])
  ) as Record<DocPageId, string>;
}

export function filterCommandItems(
  query: string,
  sections: PageSectionItem[]
): CommandPaletteItem[] {
  const normalized = query.trim().toLowerCase();
  const indexMap = getPageIndexMap();

  const sectionItems: CommandPaletteItem[] = sections
    .filter((sec) => !normalized || sec.label.toLowerCase().includes(normalized))
    .map((sec, idx) => ({
      kind: 'section',
      id: `section-${sec.id}`,
      title: sec.label,
      subtitle: 'Lompat ke bagian di halaman aktif',
      badge: `§${formatNavIndex(idx)}`,
      sectionId: sec.id,
    }));

  const pageItems: CommandPaletteItem[] = searchDocPages(query).map((page) => ({
    kind: 'page',
    id: `page-${page.id}`,
    title: page.title,
    subtitle: `${page.group} · ${page.description}`,
    badge: indexMap[page.id],
    pageId: page.id,
  }));

  const exportMatches =
    !normalized ||
    'ekspor token css tailwind json unduh'.includes(normalized) ||
    normalized.includes('ekspor') ||
    normalized.includes('token');

  const actionItems: CommandPaletteItem[] = exportMatches
    ? [
        {
          kind: 'action',
          id: 'action-export',
          title: 'Ekspor Token Desain (CSS / Tailwind / JSON)',
          subtitle: 'Buka modal ekspor token sistem Orias',
          badge: 'CMD',
        },
      ]
    : [];

  return [...pageItems, ...sectionItems, ...actionItems];
}
