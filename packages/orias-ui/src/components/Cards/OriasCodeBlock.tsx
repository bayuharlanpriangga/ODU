import { useState } from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';

export interface OriasCodeBlockProps {
  title?: string;
  code: string;
  copyLabel?: string;
  copiedLabel?: string;
  showLineNumbers?: boolean;
  className?: string;
}

/**
 * OriasCodeBlock — Pure Bright Silver-Ice Code Block
 * Features the 4-color Orias top prism ribbon, monospace header, kinetic copy button,
 * and tabular line numbers (without any embedded dropdown/tabs).
 */
export function OriasCodeBlock({
  title = 'React + Tailwind JSX',
  code,
  copyLabel = 'Salin Kode',
  copiedLabel = 'Tersalin',
  showLineNumbers = true,
  className = '',
}: OriasCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const codeLines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Visual fallback when clipboard API is blocked
    }
    setBurstKey((n) => n + 1);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      data-testid="orias-code-block"
      className={`relative rounded-[16px] bg-white text-[#1A1429] border border-[#D4DBE6] shadow-[0_3px_0_rgba(212,219,230,0.65),0_14px_28px_-18px_rgba(82,39,204,0.18)] ${className}`}
    >
      {/* Top 4-Color Orias Prism Accent Ribbon */}
      <div className="rounded-t-[15px] overflow-hidden">
        <div
          aria-hidden="true"
          className="h-[3px] w-full"
          style={{ background: 'var(--orias-scrollbar-gradient-x)' }}
        />
      </div>

      {/* Pure Light Crystal Header (Title + Kinetic Copy Action) */}
      <div className="px-4 sm:px-5 py-3 bg-gradient-to-r from-[#F6F3FF] via-[#F2F8FF] to-[#FFFDF0] border-b border-[#E2E8F2] flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-semibold text-[#5227CC] truncate">
          {title}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer active:translate-y-[1px] ${
            copied
              ? 'orias-tab-active text-[#1A1429]'
              : 'orias-dropdown-trigger text-[#1A1429]'
          }`}
        >
          <OriasAnimatedIcon
            iconId={copied ? 'check-bezel' : 'copy'}
            size={14}
            variant={copied ? 'duotone-ice' : 'duotone-purple'}
            burstKey={burstKey}
            compact
          />
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>

      {/* Bright Silver-Ice Code Canvas */}
      <OriasScrollArea
        orientation="horizontal"
        surface="inset"
        edgeInset={10}
        depKey={code.length}
        className="bg-[#F7F9FD] rounded-b-[15px]"
      >
        <pre className="p-4 sm:p-5 text-xs font-mono leading-relaxed text-[#1A1429]">
          <code className="block min-w-max">
            {codeLines.map((line, idx) => (
              <span key={idx} className="flex items-start gap-4">
                {showLineNumbers && (
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 text-right select-none text-[11px] text-[#8A94AC] tabular-nums"
                  >
                    {idx + 1}
                  </span>
                )}
                <span className="whitespace-pre text-[#1A1429]">
                  {line.length > 0 ? line : ' '}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </OriasScrollArea>
    </div>
  );
}
