// ============================================================================
// Pure, Zero-Dependency Markdown Parser for Orias AI Chat Responses
// Safely parses LLM Markdown (headings, bold/italic/strike, lists, tables,
// blockquotes, fenced code blocks, inline code, links, dividers) into typed
// AST nodes without dangerouslySetInnerHTML.
// ============================================================================

export type OriasMarkdownInlineNode =
  | { type: 'text'; value: string }
  | { type: 'bold'; children: OriasMarkdownInlineNode[] }
  | { type: 'italic'; children: OriasMarkdownInlineNode[] }
  | { type: 'bold-italic'; children: OriasMarkdownInlineNode[] }
  | { type: 'strike'; children: OriasMarkdownInlineNode[] }
  | { type: 'code'; value: string }
  | { type: 'link'; label: OriasMarkdownInlineNode[]; href: string };

export interface OriasMarkdownListItem {
  indent: number;
  children: OriasMarkdownInlineNode[];
}

export type OriasMarkdownBlockNode =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; children: OriasMarkdownInlineNode[] }
  | { type: 'paragraph'; lines: OriasMarkdownInlineNode[][] }
  | { type: 'unordered-list'; items: OriasMarkdownListItem[] }
  | { type: 'ordered-list'; start: number; items: OriasMarkdownListItem[] }
  | { type: 'code-block'; language: string; code: string }
  | { type: 'blockquote'; lines: OriasMarkdownInlineNode[][] }
  | { type: 'table'; headers: OriasMarkdownInlineNode[][]; rows: OriasMarkdownInlineNode[][][] }
  | { type: 'hr' };

const SAFE_LINK_PROTOCOL = /^(https?:\/\/|mailto:)/i;

/**
 * Validates that a Markdown link destination uses a safe protocol.
 */
export function isSafeMarkdownHref(href: string): boolean {
  const trimmed = href.trim();
  return SAFE_LINK_PROTOCOL.test(trimmed);
}

/**
 * Parses inline Markdown spans (code, links, bold-italic, bold, italic, strike)
 * into a safe tree of inline nodes.
 */
export function parseMarkdownInline(input: string, depth = 0): OriasMarkdownInlineNode[] {
  if (!input) return [];
  if (depth > 4) return [{ type: 'text', value: input }];

  const nodes: OriasMarkdownInlineNode[] = [];
  // Matches in priority order: inline code, link, bold-italic, bold (** or __), strike, italic (* or _)
  const tokenRe =
    /(`[^`\n]+`)|(\[([^\]\n]+)\]\(([^)\s]+)\))|(\*\*\*([^*\n]+?)\*\*\*)|(\*\*([^*\n]+?)\*\*)|(__(?!_)([^_\n]+?)__)|(~~([^~\n]+?)~~)|(\*(?!\s)([^*\n]+?)(?<!\s)\*)|((?<![A-Za-z0-9])_(?!\s)([^_\n]+?)(?<!\s)_(?![A-Za-z0-9]))/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRe.exec(input)) !== null) {
    if (match.index > lastIndex) {
      nodes.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }

    if (match[1]) {
      // `inline code`
      nodes.push({ type: 'code', value: match[1].slice(1, -1) });
    } else if (match[2]) {
      // [label](href)
      const labelText = match[3];
      const href = match[4].trim();
      if (isSafeMarkdownHref(href)) {
        nodes.push({
          type: 'link',
          label: parseMarkdownInline(labelText, depth + 1),
          href,
        });
      } else {
        nodes.push({ type: 'text', value: labelText });
      }
    } else if (match[5]) {
      // ***bold italic***
      nodes.push({
        type: 'bold-italic',
        children: parseMarkdownInline(match[6], depth + 1),
      });
    } else if (match[7]) {
      // **bold**
      nodes.push({
        type: 'bold',
        children: parseMarkdownInline(match[8], depth + 1),
      });
    } else if (match[9]) {
      // __bold__
      nodes.push({
        type: 'bold',
        children: parseMarkdownInline(match[10], depth + 1),
      });
    } else if (match[11]) {
      // ~~strike~~
      nodes.push({
        type: 'strike',
        children: parseMarkdownInline(match[12], depth + 1),
      });
    } else if (match[13]) {
      // *italic*
      nodes.push({
        type: 'italic',
        children: parseMarkdownInline(match[14], depth + 1),
      });
    } else if (match[15]) {
      // _italic_
      nodes.push({
        type: 'italic',
        children: parseMarkdownInline(match[16], depth + 1),
      });
    }

    lastIndex = tokenRe.lastIndex;
  }

  if (lastIndex < input.length) {
    nodes.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return nodes;
}

const HEADING_RE = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
const FENCE_RE = /^\s{0,3}(`{3,}|~{3,})\s*([a-zA-Z0-9_+#.-]*)\s*$/;
const HR_RE = /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/;
const UL_RE = /^(\s*)[-*+]\s+(.+)$/;
const OL_RE = /^(\s*)(\d+)[.)]\s+(.+)$/;
const BLOCKQUOTE_RE = /^\s{0,3}>\s?(.*)$/;
const TABLE_SEP_RE = /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/;

function splitTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
  return trimmed.split('|').map((cell) => cell.trim());
}

function isBlockStart(lines: string[], idx: number): boolean {
  const line = lines[idx];
  if (line === undefined) return false;
  if (!line.trim()) return true;
  if (FENCE_RE.test(line)) return true;
  if (HEADING_RE.test(line)) return true;
  if (HR_RE.test(line)) return true;
  if (UL_RE.test(line)) return true;
  if (OL_RE.test(line)) return true;
  if (BLOCKQUOTE_RE.test(line)) return true;
  if (
    line.includes('|') &&
    idx + 1 < lines.length &&
    TABLE_SEP_RE.test(lines[idx + 1])
  ) {
    return true;
  }
  return false;
}

/**
 * Parses a full Markdown string (such as an LLM chat reply) into structured block AST nodes.
 */
export function parseAiChatMarkdown(markdown: string): OriasMarkdownBlockNode[] {
  if (!markdown) return [];

  const normalized = markdown.replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n');
  const blocks: OriasMarkdownBlockNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip empty lines
    if (!line.trim()) {
      i++;
      continue;
    }

    // 1. Fenced code block (```lang ... ```)
    const fenceMatch = FENCE_RE.exec(line);
    if (fenceMatch) {
      const fenceChar = fenceMatch[1][0];
      const fenceLen = fenceMatch[1].length;
      const language = fenceMatch[2] || '';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length) {
        const closeLine = lines[i];
        const closeRe = new RegExp(`^\\s{0,3}${fenceChar}{${fenceLen},}\\s*$`);
        if (closeRe.test(closeLine)) {
          i++;
          break;
        }
        codeLines.push(closeLine);
        i++;
      }
      blocks.push({
        type: 'code-block',
        language,
        code: codeLines.join('\n'),
      });
      continue;
    }

    // 2. Heading (# .. ######)
    const headingMatch = HEADING_RE.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4 | 5 | 6;
      blocks.push({
        type: 'heading',
        level,
        children: parseMarkdownInline(headingMatch[2]),
      });
      i++;
      continue;
    }

    // 3. Horizontal rule (---, ***, ___)
    if (HR_RE.test(line)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // 4. Markdown table
    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      TABLE_SEP_RE.test(lines[i + 1])
    ) {
      const headerCells = splitTableRow(line).map((cell) => parseMarkdownInline(cell));
      i += 2; // skip header + separator
      const rows: OriasMarkdownInlineNode[][][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        const rawCells = splitTableRow(lines[i]);
        const normalizedCells = headerCells.map((_, colIdx) =>
          parseMarkdownInline(rawCells[colIdx] ?? '')
        );
        rows.push(normalizedCells);
        i++;
      }
      blocks.push({ type: 'table', headers: headerCells, rows });
      continue;
    }

    // 5. Blockquote (> ...)
    if (BLOCKQUOTE_RE.test(line)) {
      const quoteLines: OriasMarkdownInlineNode[][] = [];
      while (i < lines.length) {
        const bqMatch = BLOCKQUOTE_RE.exec(lines[i]);
        if (!bqMatch) break;
        quoteLines.push(parseMarkdownInline(bqMatch[1]));
        i++;
      }
      blocks.push({ type: 'blockquote', lines: quoteLines });
      continue;
    }

    // 6. Unordered list (-, *, +)
    if (UL_RE.test(line)) {
      const items: OriasMarkdownListItem[] = [];
      while (i < lines.length) {
        const ulMatch = UL_RE.exec(lines[i]);
        if (!ulMatch) break;
        const indent = Math.min(2, Math.floor(ulMatch[1].length / 2));
        let itemText = ulMatch[2].trim();
        i++;
        // Collect indented continuation lines that aren't new blocks
        while (
          i < lines.length &&
          lines[i].trim() &&
          /^\s{2,}/.test(lines[i]) &&
          !isBlockStart(lines, i)
        ) {
          itemText += ' ' + lines[i].trim();
          i++;
        }
        items.push({ indent, children: parseMarkdownInline(itemText) });
      }
      blocks.push({ type: 'unordered-list', items });
      continue;
    }

    // 7. Ordered list (1., 2., ...)
    const olFirst = OL_RE.exec(line);
    if (olFirst) {
      const start = Math.max(1, Number.parseInt(olFirst[2], 10) || 1);
      const items: OriasMarkdownListItem[] = [];
      while (i < lines.length) {
        const olMatch = OL_RE.exec(lines[i]);
        if (!olMatch) break;
        const indent = Math.min(2, Math.floor(olMatch[1].length / 2));
        let itemText = olMatch[3].trim();
        i++;
        while (
          i < lines.length &&
          lines[i].trim() &&
          /^\s{2,}/.test(lines[i]) &&
          !isBlockStart(lines, i)
        ) {
          itemText += ' ' + lines[i].trim();
          i++;
        }
        items.push({ indent, children: parseMarkdownInline(itemText) });
      }
      blocks.push({ type: 'ordered-list', start, items });
      continue;
    }

    // 8. Paragraph (group consecutive non-block lines)
    const paraLines: OriasMarkdownInlineNode[][] = [];
    while (i < lines.length && lines[i].trim()) {
      if (paraLines.length > 0 && isBlockStart(lines, i)) break;
      paraLines.push(parseMarkdownInline(lines[i]));
      i++;
    }
    blocks.push({ type: 'paragraph', lines: paraLines });
  }

  return blocks;
}
