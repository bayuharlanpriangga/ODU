import { useEffect, useState } from 'react';
import { OriasCodeBlock, OriasDropDown } from '@orias/ui';

export interface CodeBlockTab {
  id: string;
  label: string;
  title?: string;
  code: string;
}

interface CodeBlockProps {
  title?: string;
  code?: string;
  tabs?: readonly CodeBlockTab[];
  defaultTabId?: string;
}

/**
 * Docs wrapper: places the category OriasDropDown OUTSIDE and ABOVE
 * the pure OriasCodeBlock so the code block itself remains clean and self-contained.
 */
export function CodeBlock({
  title = 'React + Tailwind JSX',
  code = '',
  tabs,
  defaultTabId,
}: CodeBlockProps) {
  const hasCategories = Boolean(tabs && tabs.length > 0);
  const firstTabId = defaultTabId ?? tabs?.[0]?.id ?? '';
  const [activeTabId, setActiveTabId] = useState<string>(firstTabId);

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

  const dropdownOptions = hasCategories
    ? tabs!.map((tab) => ({
        value: tab.id,
        label: tab.label,
      }))
    : [];

  if (!hasCategories || !activeTab) {
    return <OriasCodeBlock title={displayedTitle} code={displayedCode} />;
  }

  return (
    <div className="space-y-3">
      {/* Category Selector Placed Outside the Pure Code Block */}
      <div className="w-[232px] max-w-full" data-testid="codeblock-category-dropdown">
        <OriasDropDown
          ariaLabel="Pilih kategori cuplikan kode"
          value={activeTab.id}
          onChange={(nextId) => setActiveTabId(nextId)}
          options={dropdownOptions}
          size="sm"
        />
      </div>

      <OriasCodeBlock title={displayedTitle} code={displayedCode} />
    </div>
  );
}
