import { useEffect, useState } from 'react';
import { OriasAnimatedIcon } from './OriasIcon';
import { OriasDropDown } from './OriasDropDown';

export interface OriasCodeBlockTab {
  id: string;
  label: string;
  title?: string;
  code: string;
}

export interface OriasCodeBlockProps {
  title?: string;
  code?: string;
  tabs?: readonly OriasCodeBlockTab[];
  defaultTabId?: string;
  copyLabel?: string;
  copiedLabel?: string;
  className?: string;
}

/**
 * OriasCodeBlock — Bright Silver-Ice Code Canvas with 4-Color Top Prism Ribbon,
 * OriasDropDown Category Selector, Line Numbers, and Kinetic Copy Button.
 */
export function OriasCodeBlock({
  title = 'React + Tailwind JSX',
  code = '',
  tabs,
  defaultTabId,
  copyLabel = 'Salin Kode',
  copiedLabel = 'Tersalin',
  className = '',
}: OriasCodeBlockProps) {
  const hasCategories = Boolean(tabs && tabs.length > 0);
  const firstTabId = defaultTabId ?? tabs?.[0]?.id ?? '';
  const [activeTabId, setActiveTabId] = useState<string>(firstTabId);
  const [copied, setCopied] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (!tabs || tabs.length === 0) return;
    if (!tabs.some((t) => t.id === activeTabId)) {
      setActiveTabId(tabs[0].id);
    }
  }, [tabs, activeTabId]);

  const activeTab = hasCategories
    ? tabs!.find((t) => t.id === activeTabId) ?? tabs![0]
    : null;

  const displayedCode = activeTab ? activeTab.code : code;
  const displayedTitle = activeTab?.title ?? title;
  const codeLines = displayedCode.split('\n');

  const dropdownOptions = hasCategories
    ? tabs!.map((tab) => ({
        value: tab.id,
        label: tab.label,
      }))
    : [];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(displayedCode);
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

      {/* Light Crystal Header with OriasDropDown Category Selector + Copy Action */}
      <div className="px-4 sm:px-5 py-3 bg-gradient-to-r from-[#F6F3FF] via-[#F2F8FF] to-[#FFFDF0] border-b border-[#E2E8F2] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          {hasCategories && activeTab && (
            <div className="w-[216px] shrink-0" data-testid="codeblock-category-dropdown">
              <OriasDropDown
                ariaLabel="Pilih kategori cuplikan kode"
                value={activeTab.id}
                onChange={(nextId) => setActiveTabId(nextId)}
                options={dropdownOptions}
                size="sm"
              />
            </div>
          )}
          <span className="font-mono text-[11px] font-semibold text-[#5227CC] truncate">
            {displayedTitle}
          </span>
        </div>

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
            variant={copied ? 'duotone-purple' : 'duotone-ice'}
            burstKey={burstKey}
            compact
          />
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>

      {/* Bright Silver-Ice Code Canvas */}
      <div className="bg-[#F7F9FD] rounded-b-[15px] overflow-hidden">
        <pre className="p-4 sm:p-5 text-xs font-mono leading-relaxed overflow-x-auto text-[#1A1429]">
          <code className="block min-w-max">
            {codeLines.map((line, idx) => (
              <span key={idx} className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="w-6 shrink-0 text-right select-none text-[11px] text-[#8A94AC] tabular-nums"
                >
                  {idx + 1}
                </span>
                <span className="whitespace-pre text-[#1A1429]">
                  {line.length > 0 ? line : ' '}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
