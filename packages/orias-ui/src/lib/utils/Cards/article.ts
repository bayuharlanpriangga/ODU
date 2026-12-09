export type OriasArticleLayout = 'wiki' | 'editorial' | 'ringkas';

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
