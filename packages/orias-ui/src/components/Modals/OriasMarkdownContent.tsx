import { Fragment, useMemo, useState, type ReactNode } from 'react';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import {
  parseAiChatMarkdown,
  type OriasMarkdownBlockNode,
  type OriasMarkdownInlineNode,
} from '../../lib/utils/Modals/aiChatMarkdown';

export interface OriasMarkdownContentProps {
  /** Raw Markdown text (e.g., AI assistant response) */
  content: string;
  className?: string;
  testId?: string;
}

function renderInlineNodes(
  nodes: readonly OriasMarkdownInlineNode[],
  keyPrefix: string
): ReactNode[] {
  return nodes.map((node, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (node.type) {
      case 'text':
        return <Fragment key={key}>{node.value}</Fragment>;
      case 'bold':
        return (
          <strong key={key} className="font-extrabold">
            {renderInlineNodes(node.children, key)}
          </strong>
        );
      case 'italic':
        return (
          <em key={key} className="italic opacity-95">
            {renderInlineNodes(node.children, key)}
          </em>
        );
      case 'bold-italic':
        return (
          <strong key={key} className="font-extrabold italic">
            {renderInlineNodes(node.children, key)}
          </strong>
        );
      case 'strike':
        return (
          <del key={key} className="line-through opacity-70">
            {renderInlineNodes(node.children, key)}
          </del>
        );
      case 'code':
        return (
          <code
            key={key}
            className="font-mono text-[0.88em] font-semibold px-1.5 py-[1px] rounded-[6px] border break-words"
            style={{
              backgroundColor: 'color-mix(in srgb, currentColor 9%, transparent)',
              borderColor: 'color-mix(in srgb, currentColor 16%, transparent)',
            }}
          >
            {node.value}
          </code>
        );
      case 'link':
        return (
          <a
            key={key}
            href={node.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-dotted underline-offset-2 font-semibold hover:opacity-80 transition-opacity"
          >
            {renderInlineNodes(node.label, key)}
          </a>
        );
    }
  });
}

function MarkdownCodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="my-2 rounded-[14px] overflow-hidden border border-[#3B2678]/60 bg-[#140D2A] text-[#F1EDFF] shadow-xs">
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-[#1E1440] border-b border-white/10">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#93D2FF]">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/10 hover:bg-[#FFD426]/25 text-[#E5E0FF] hover:text-[#FFD426] transition-colors cursor-pointer"
        >
          {copied ? '✓ Tersalin' : 'Salin'}
        </button>
      </div>
      <OriasScrollArea orientation="horizontal" surface="dark" edgeInset={6}>
        <pre className="p-3 text-[11.5px] leading-relaxed font-mono">
          <code>{code}</code>
        </pre>
      </OriasScrollArea>
    </div>
  );
}

function renderBlock(block: OriasMarkdownBlockNode, idx: number): ReactNode {
  const key = `md-b-${idx}`;

  switch (block.type) {
    case 'heading': {
      const sizeClasses: Record<1 | 2 | 3 | 4 | 5 | 6, string> = {
        1: 'text-[15.5px] mt-3 first:mt-0 mb-1.5',
        2: 'text-[14.5px] mt-3 first:mt-0 mb-1.5',
        3: 'text-[13.5px] mt-2.5 first:mt-0 mb-1',
        4: 'text-[13px] mt-2 first:mt-0 mb-1',
        5: 'text-[12.5px] mt-2 first:mt-0 mb-0.5',
        6: 'text-[12px] mt-1.5 first:mt-0 mb-0.5 opacity-90',
      };
      const Tag = `h${block.level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
      return (
        <Tag
          key={key}
          className={`font-display font-extrabold leading-snug tracking-[-0.01em] flex items-baseline gap-1.5 ${sizeClasses[block.level]}`}
        >
          {block.level <= 3 && (
            <span aria-hidden="true" className="text-[10px] text-[#FFD426] shrink-0 select-none">
              ✦
            </span>
          )}
          <span className="min-w-0 break-words">{renderInlineNodes(block.children, key)}</span>
        </Tag>
      );
    }

    case 'paragraph':
      return (
        <p key={key} className="leading-relaxed break-words">
          {block.lines.map((lineTokens, lineIdx) => (
            <Fragment key={`${key}-l-${lineIdx}`}>
              {lineIdx > 0 && <br />}
              {renderInlineNodes(lineTokens, `${key}-l-${lineIdx}`)}
            </Fragment>
          ))}
        </p>
      );

    case 'unordered-list':
      return (
        <ul key={key} className="space-y-1.5 my-1">
          {block.items.map((item, itemIdx) => (
            <li
              key={`${key}-li-${itemIdx}`}
              className="flex items-start gap-2 leading-relaxed break-words"
              style={item.indent > 0 ? { paddingLeft: `${item.indent * 14}px` } : undefined}
            >
              <span
                aria-hidden="true"
                className="mt-[0.42em] inline-block shrink-0 w-1.5 h-1.5 rotate-45 rounded-[1.5px] opacity-80"
                style={{ backgroundColor: 'currentColor' }}
              />
              <span className="min-w-0 flex-1">
                {renderInlineNodes(item.children, `${key}-li-${itemIdx}`)}
              </span>
            </li>
          ))}
        </ul>
      );

    case 'ordered-list':
      return (
        <ol key={key} start={block.start} className="space-y-1.5 my-1">
          {block.items.map((item, itemIdx) => (
            <li
              key={`${key}-oli-${itemIdx}`}
              className="flex items-start gap-2 leading-relaxed break-words"
              style={item.indent > 0 ? { paddingLeft: `${item.indent * 14}px` } : undefined}
            >
              <span className="font-mono text-[11px] font-extrabold opacity-75 shrink-0 min-w-[1.25rem] mt-[0.15em]">
                {block.start + itemIdx}.
              </span>
              <span className="min-w-0 flex-1">
                {renderInlineNodes(item.children, `${key}-oli-${itemIdx}`)}
              </span>
            </li>
          ))}
        </ol>
      );

    case 'code-block':
      return <MarkdownCodeBlock key={key} language={block.language} code={block.code} />;

    case 'blockquote':
      return (
        <blockquote
          key={key}
          className="my-1.5 pl-3 py-1 rounded-r-[10px] border-l-[3px] italic opacity-90 space-y-1"
          style={{
            borderColor: 'color-mix(in srgb, currentColor 45%, transparent)',
            backgroundColor: 'color-mix(in srgb, currentColor 6%, transparent)',
          }}
        >
          {block.lines.map((lineTokens, lineIdx) => (
            <p key={`${key}-q-${lineIdx}`} className="leading-relaxed break-words">
              {renderInlineNodes(lineTokens, `${key}-q-${lineIdx}`)}
            </p>
          ))}
        </blockquote>
      );

    case 'table':
      return (
        <OriasScrollArea
          key={key}
          orientation="horizontal"
          surface="inset"
          edgeInset={6}
          className="my-2 rounded-[12px] border"
          style={{
            borderColor: 'color-mix(in srgb, currentColor 18%, transparent)',
          }}
        >
          <table className="w-full text-left border-collapse text-[12px]">
            <thead>
              <tr
                style={{
                  backgroundColor: 'color-mix(in srgb, currentColor 8%, transparent)',
                }}
              >
                {block.headers.map((headerTokens, hIdx) => (
                  <th
                    key={`${key}-th-${hIdx}`}
                    className="px-2.5 py-1.5 font-display font-extrabold border-b whitespace-nowrap"
                    style={{
                      borderColor: 'color-mix(in srgb, currentColor 16%, transparent)',
                    }}
                  >
                    {renderInlineNodes(headerTokens, `${key}-th-${hIdx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr key={`${key}-tr-${rIdx}`}>
                  {row.map((cellTokens, cIdx) => (
                    <td
                      key={`${key}-td-${rIdx}-${cIdx}`}
                      className="px-2.5 py-1.5 border-b last:border-b-0 align-top break-words"
                      style={{
                        borderColor: 'color-mix(in srgb, currentColor 10%, transparent)',
                      }}
                    >
                      {renderInlineNodes(cellTokens, `${key}-td-${rIdx}-${cIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </OriasScrollArea>
      );

    case 'hr':
      return (
        <hr
          key={key}
          className="my-2.5 border-0 h-[1px]"
          style={{
            backgroundColor: 'color-mix(in srgb, currentColor 20%, transparent)',
          }}
        />
      );
  }
}

/**
 * Rich, XSS-safe Markdown renderer tailored for Orias AI Chat bubbles
 * and adaptable across both default and skinned chat bubble themes.
 */
export function OriasMarkdownContent({
  content,
  className = '',
  testId,
}: OriasMarkdownContentProps) {
  const blocks = useMemo(() => parseAiChatMarkdown(content), [content]);

  return (
    <div
      data-testid={testId}
      className={`text-[13px] leading-relaxed space-y-2 break-words ${className}`}
    >
      {blocks.map((block, idx) => renderBlock(block, idx))}
    </div>
  );
}
