import { useState } from 'react';
import {
  OriasButton,
  OriasModal,
  OriasTabPanel,
  OriasTabs,
} from '@orias/ui';
import {
  generateCssVariables,
  generateJsonTokens,
  generateTailwindTheme,
} from '../data/docShowcase';

type ExportFormat = 'css' | 'tailwind' | 'json';

interface TokenExportModalProps {
  open: boolean;
  onClose: () => void;
}

export function TokenExportModal({ open, onClose }: TokenExportModalProps) {
  const [format, setFormat] = useState<ExportFormat>('css');
  const [tabDirection, setTabDirection] = useState<1 | -1>(1);
  const [copied, setCopied] = useState(false);

  const content =
    format === 'css'
      ? generateCssVariables()
      : format === 'tailwind'
      ? generateTailwindTheme()
      : generateJsonTokens();

  const fileName =
    format === 'css'
      ? 'orias-tokens.css'
      : format === 'tailwind'
      ? 'orias-tailwind-theme.css'
      : 'orias-tokens.json';

  const codeLines = content.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      // Visual confirmation fallback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <OriasModal
      open={open}
      onClose={onClose}
      size="lg"
      testId="token-export-modal"
      eyebrow="Ekspor Token Sistem Desain"
      title="Bawa Identitas Orias ke Semua Web Anda"
      footer={
        <>
          <p className="text-xs text-[#545A6E]">
            Mencakup Putih Perak, Biru Ice, Ungu Royal, Kuning Cerah &amp; tipografi.
          </p>
          <div className="flex items-center gap-2.5">
            <OriasButton
              variant="ice"
              size="sm"
              iconId="download"
              onClick={handleDownload}
            >
              <span>Unduh Berkas</span>
            </OriasButton>
            <OriasButton
              variant="primary"
              size="sm"
              iconId={copied ? 'check-bezel' : 'copy'}
              onClick={handleCopy}
            >
              <span>{copied ? 'Berhasil Disalin' : 'Salin Token'}</span>
            </OriasButton>
          </div>
        </>
      }
    >
      <div className="space-y-4">
        {/* Format Selector Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <OriasTabs
            ariaLabel="Format ekspor token"
            value={format}
            onChange={(next, dir) => {
              setTabDirection(dir);
              setFormat(next);
              setCopied(false);
            }}
            tabs={[
              { id: 'css', label: 'CSS Variables' },
              { id: 'tailwind', label: 'Tailwind v4' },
              { id: 'json', label: 'JSON Tokens' },
            ]}
          />
          <span className="font-mono text-xs font-semibold text-[#5227CC]">
            {fileName}
          </span>
        </div>

        {/* Bright Silver-Ice Code Preview (Zero Black Background) */}
        <div className="rounded-[15px] border border-[#D4DBE6] bg-[#F7F9FD] overflow-hidden shadow-[inset_0_1px_2px_rgba(82,39,204,0.05)]">
          <div
            aria-hidden="true"
            className="h-[2.5px] w-full"
            style={{ background: 'var(--orias-scrollbar-gradient-x)' }}
          />
          <div className="max-h-[42vh] overflow-auto p-4 sm:p-5">
            <OriasTabPanel panelKey={format} direction={tabDirection}>
              <pre
                className="font-mono text-xs leading-relaxed text-[#1A1429]"
                data-testid="export-token-code"
              >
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
            </OriasTabPanel>
          </div>
        </div>
      </div>
    </OriasModal>
  );
}
