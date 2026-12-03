export type OriasArticleLayout = 'wiki' | 'editorial' | 'ringkas';

export type OriasArticleReadingSurface = 'porcelain' | 'parchment' | 'night';

export type OriasArticleFontScale = 'sm' | 'md' | 'lg';

export interface OriasArticleInfoboxItem {
  label: string;
  value: string;
  accent?: boolean;
}

export interface OriasArticleGlossaryEntry {
  /** Exact term matched case-insensitively inside article paragraphs */
  term: string;
  /** Concise encyclopedic explanation shown inside the inline popover */
  shortDef: string;
  /** Optional short domain badge (e.g. 'Neurologi', 'Filosofi') */
  category?: string;
}

export interface OriasArticleCallout {
  tone: 'info' | 'magic' | 'warning';
  title: string;
  body: string;
}

export interface OriasArticleQuote {
  text: string;
  author?: string;
}

export interface OriasArticleDeepDive {
  title: string;
  content: string;
}

export interface OriasArticleSection {
  id: string;
  title: string;
  paragraphs: readonly string[];
  callout?: OriasArticleCallout;
  quote?: OriasArticleQuote;
  deepDive?: OriasArticleDeepDive;
}

export interface OriasArticleReference {
  id: string;
  label: string;
  detail: string;
  url?: string;
}

export interface OriasArticleWordCountInput {
  title?: string;
  subtitle?: string;
  summary?: string;
  lead?: string;
  sections?: readonly OriasArticleSection[];
}

export type OriasGlossaryToken =
  | { type: 'text'; value: string }
  | { type: 'term'; value: string; entry: OriasArticleGlossaryEntry };

export interface OriasArticleSurfaceTheme {
  id: OriasArticleReadingSurface;
  label: string;
  bg: string;
  panelBg: string;
  border: string;
  heading: string;
  body: string;
  muted: string;
  summaryBg: string;
  summaryBorder: string;
  summaryText: string;
  termColor: string;
  termUnderline: string;
  popoverBg: string;
  popoverBorder: string;
  quoteBg: string;
  fadeFrom: string;
}

export const ARTICLE_SURFACE_THEMES: Record<
  OriasArticleReadingSurface,
  OriasArticleSurfaceTheme
> = {
  porcelain: {
    id: 'porcelain',
    label: 'Porselen',
    bg: '#FFFFFF',
    panelBg: '#F4F6FA',
    border: '#D4DBE6',
    heading: '#1A1429',
    body: '#2C273F',
    muted: '#5E6478',
    summaryBg: '#E5F4FF',
    summaryBorder: '#93D2FF',
    summaryText: '#0A549E',
    termColor: '#5227CC',
    termUnderline: '#8B5CF6',
    popoverBg: '#FFFFFF',
    popoverBorder: '#C4B5FD',
    quoteBg: '#F7F4FF',
    fadeFrom: 'rgba(255, 255, 255, 0.98)',
  },
  parchment: {
    id: 'parchment',
    label: 'Hangat',
    bg: '#FBF8F1',
    panelBg: '#F3EDE0',
    border: '#E1D6C0',
    heading: '#261D14',
    body: '#3C3024',
    muted: '#746350',
    summaryBg: '#FFF8D4',
    summaryBorder: '#E5B800',
    summaryText: '#694C00',
    termColor: '#5227CC',
    termUnderline: '#D99A00',
    popoverBg: '#FFFDF7',
    popoverBorder: '#DFC78A',
    quoteBg: '#F5EFE1',
    fadeFrom: 'rgba(251, 248, 241, 0.98)',
  },
  night: {
    id: 'night',
    label: 'Malam',
    bg: '#1A1429',
    panelBg: '#241C38',
    border: '#382C54',
    heading: '#F5F3FF',
    body: '#DDD6FE',
    muted: '#A69BC4',
    summaryBg: '#232042',
    summaryBorder: '#49A6F2',
    summaryText: '#93D2FF',
    termColor: '#FFD426',
    termUnderline: '#93D2FF',
    popoverBg: '#282040',
    popoverBorder: '#7C5AF0',
    quoteBg: '#231A38',
    fadeFrom: 'rgba(26, 20, 41, 0.98)',
  },
};

export const ARTICLE_FONT_SCALE_STEPS: readonly OriasArticleFontScale[] = [
  'sm',
  'md',
  'lg',
];

export const ARTICLE_FONT_SCALE_SPECS: Record<
  OriasArticleFontScale,
  { fontSizePx: number; lineHeight: number; label: string }
> = {
  sm: { fontSizePx: 14.5, lineHeight: 1.72, label: 'Ringkas' },
  md: { fontSizePx: 16, lineHeight: 1.78, label: 'Nyaman' },
  lg: { fontSizePx: 18, lineHeight: 1.82, label: 'Besar' },
};

function countWordsInString(text?: string): number {
  if (!text) return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function countArticleWords(input: OriasArticleWordCountInput): number {
  let total =
    countWordsInString(input.title) +
    countWordsInString(input.subtitle) +
    countWordsInString(input.summary) +
    countWordsInString(input.lead);

  for (const section of input.sections ?? []) {
    total += countWordsInString(section.title);
    for (const p of section.paragraphs) {
      total += countWordsInString(p);
    }
    if (section.callout) {
      total +=
        countWordsInString(section.callout.title) +
        countWordsInString(section.callout.body);
    }
    if (section.quote) {
      total +=
        countWordsInString(section.quote.text) +
        countWordsInString(section.quote.author);
    }
    if (section.deepDive) {
      total +=
        countWordsInString(section.deepDive.title) +
        countWordsInString(section.deepDive.content);
    }
  }

  return total;
}

export function estimateReadingMinutes(wordCount: number, wpm = 200): number {
  if (!Number.isFinite(wordCount) || wordCount <= 0) return 1;
  const safeWpm = Math.max(80, wpm);
  return Math.max(1, Math.ceil(wordCount / safeWpm));
}

export function formatReadingTime(minutes: number): string {
  const safeMin = Math.max(1, Math.round(minutes));
  return `${safeMin} mnt baca`;
}

export function clampFontScaleStep(
  current: OriasArticleFontScale,
  delta: -1 | 1
): OriasArticleFontScale {
  const idx = ARTICLE_FONT_SCALE_STEPS.indexOf(current);
  const nextIdx = Math.max(
    0,
    Math.min(ARTICLE_FONT_SCALE_STEPS.length - 1, idx + delta)
  );
  return ARTICLE_FONT_SCALE_STEPS[nextIdx];
}

export function computeReadingProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const scrollable = scrollHeight - clientHeight;
  if (scrollable <= 0) return scrollTop > 0 ? 100 : 0;
  const pct = (scrollTop / scrollable) * 100;
  return Math.max(0, Math.min(100, Math.round(pct)));
}

export function computeArticleViewportProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  if (rectHeight <= 0 || viewportHeight <= 0) return 0;
  const totalTravel = Math.max(1, rectHeight - viewportHeight * 0.55);
  const consumed = viewportHeight * 0.35 - rectTop;
  const pct = (consumed / totalTravel) * 100;
  return Math.max(0, Math.min(100, Math.round(pct)));
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Splits a plain text paragraph into ordered plain-text and matched glossary-term tokens.
 * Matches longest terms first (case-insensitive, word-boundary safe) so multi-word encyclopedic
 * concepts take precedence over shorter substrings.
 */
export function tokenizeParagraphWithGlossary(
  paragraph: string,
  glossary: readonly OriasArticleGlossaryEntry[]
): OriasGlossaryToken[] {
  if (!paragraph || glossary.length === 0) {
    return paragraph ? [{ type: 'text', value: paragraph }] : [];
  }

  const validEntries = glossary
    .filter((entry) => entry.term.trim().length > 0)
    .sort((a, b) => b.term.length - a.term.length);

  if (validEntries.length === 0) {
    return [{ type: 'text', value: paragraph }];
  }

  const entryByLower = new Map<string, OriasArticleGlossaryEntry>();
  for (const entry of validEntries) {
    const key = entry.term.trim().toLowerCase();
    if (!entryByLower.has(key)) {
      entryByLower.set(key, entry);
    }
  }

  const pattern = Array.from(entryByLower.keys())
    .map((term) => escapeRegExp(term))
    .join('|');
  const regex = new RegExp(`(?<![\\p{L}\\p{N}])(${pattern})(?![\\p{L}\\p{N}])`, 'giu');

  const tokens: OriasGlossaryToken[] = [];
  let lastIndex = 0;

  for (const match of paragraph.matchAll(regex)) {
    const start = match.index ?? 0;
    const matchedText = match[0];
    if (start > lastIndex) {
      tokens.push({ type: 'text', value: paragraph.slice(lastIndex, start) });
    }
    const entry = entryByLower.get(matchedText.toLowerCase());
    if (entry) {
      tokens.push({ type: 'term', value: matchedText, entry });
    } else {
      tokens.push({ type: 'text', value: matchedText });
    }
    lastIndex = start + matchedText.length;
  }

  if (lastIndex < paragraph.length) {
    tokens.push({ type: 'text', value: paragraph.slice(lastIndex) });
  }

  return tokens;
}

export function buildArticleCitation(input: {
  title: string;
  author?: string;
  updatedAt?: string;
  category?: string;
}): string {
  const authorPart = input.author ? `${input.author}. ` : '';
  const datePart = input.updatedAt ? ` (${input.updatedAt}). ` : '. ';
  const catPart = input.category ? ` [${input.category}]` : '';
  return `${authorPart}"${input.title}"${datePart}Ensiklopedia Orias${catPart}.`;
}
