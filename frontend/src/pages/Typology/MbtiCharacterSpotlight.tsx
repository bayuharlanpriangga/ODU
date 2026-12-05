import { useEffect, useState } from 'react';
import {
  MBTI_EMOTE_LABELS,
  MBTI_GROUP_META,
  ORIAS_MBTI_BY_CODE,
  OriasButton,
  OriasMbtiStage,
  OriasModal,
  getMbtiArtworkJsxSnippet,
  type OriasMbtiCode,
} from '@orias/ui';

export interface MbtiTypeComponentProps {
  /** Render compact gallery card or interactive spotlight */
  view?: 'spotlight' | 'card';
  /** Whether this card is currently selected in the gallery */
  selected?: boolean;
  /** Click handler when rendered as a gallery card */
  onSelect?: (code: OriasMbtiCode) => void;
}

export interface MbtiSpotlightModalProps {
  code: OriasMbtiCode | null;
  onClose: () => void;
}

export function MbtiSpotlightModal({ code, onClose }: MbtiSpotlightModalProps) {
  const [copied, setCopied] = useState(false);
  const [emoteTrigger, setEmoteTrigger] = useState(0);

  useEffect(() => {
    setCopied(false);
    setEmoteTrigger(0);
  }, [code]);

  if (!code) return null;

  const char = ORIAS_MBTI_BY_CODE[code];
  const jsxSnippet = getMbtiArtworkJsxSnippet(code, { surface: 'light' });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsxSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <OriasModal
      open={Boolean(code)}
      onClose={onClose}
      size="lg"
      title={`${char.code} — ${char.titleId}`}
      testId={`mbti-spotlight-modal-${code.toLowerCase()}`}
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2.5 w-full">
          <code className="text-[11px] font-mono text-[#5227CC] bg-[#F4F0FF] border border-[#DFD4FC] rounded-[9px] px-2.5 py-1.5 truncate max-w-full sm:max-w-[420px]">
            {jsxSnippet}
          </code>
          <OriasButton
            variant="ice"
            size="sm"
            iconId={copied ? 'check-bezel' : 'copy'}
            onClick={handleCopy}
          >
            <span>{copied ? 'Tersalin!' : 'Salin JSX'}</span>
          </OriasButton>
        </div>
      }
    >
      <div
        data-testid={`mbti-spotlight-${code.toLowerCase()}`}
        className="space-y-4"
      >
        <OriasMbtiStage
          type={code}
          surface="light"
          interactive
          height={410}
          emoteTrigger={emoteTrigger}
          testId={`mbti-live-vector-${code.toLowerCase()}`}
        />

        <div className="flex justify-end">
          <OriasButton
            variant="citrine"
            size="sm"
            onClick={() => {
              setEmoteTrigger((t) => t + 1);
            }}
          >
            <span>Aksi: {MBTI_EMOTE_LABELS[code]}</span>
          </OriasButton>
        </div>
      </div>
    </OriasModal>
  );
}

export function MbtiCharacterView({
  code,
  view = 'spotlight',
  selected = false,
  onSelect,
}: MbtiTypeComponentProps & { code: OriasMbtiCode }) {
  const char = ORIAS_MBTI_BY_CODE[code];
  const groupMeta = MBTI_GROUP_META[char.group];

  const [copied, setCopied] = useState(false);
  const [emoteTrigger, setEmoteTrigger] = useState(0);

  if (view === 'card') {
    return (
      <button
        type="button"
        onClick={() => onSelect?.(code)}
        data-testid={`mbti-card-${code.toLowerCase()}`}
        aria-pressed={selected}
        className={`group text-left w-full rounded-[20px] p-3 border bg-white transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] ${
          selected
            ? 'shadow-[0_12px_28px_-10px_rgba(82,39,204,0.28)] -translate-y-0.5'
            : 'border-[#DCE4F2] hover:border-[#B5C4DD] hover:-translate-y-0.5 hover:shadow-md'
        }`}
        style={
          selected
            ? {
                borderColor: groupMeta.primaryHex,
                boxShadow: `0 0 0 2px ${groupMeta.borderHex}, 0 12px 26px -12px rgba(26,20,41,0.22)`,
              }
            : undefined
        }
      >
        <OriasMbtiStage
          type={code}
          interactive={false}
          animateOnHover
          surface="light"
          height={236}
          className="w-full"
        />

        <div className="mt-2.5 px-1 space-y-0.5">
          <span className="block font-['Bricolage_Grotesque'] text-base font-bold text-[#1A1429]">
            {char.code}
          </span>
          <p className="text-xs font-medium text-[#545A6E] truncate">
            {char.titleId}
          </p>
        </div>
      </button>
    );
  }

  const jsxSnippet = getMbtiArtworkJsxSnippet(code, { surface: 'light' });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsxSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      data-testid={`mbti-spotlight-${code.toLowerCase()}`}
      className="rounded-[24px] border border-[#D4DBE6] bg-white p-4 sm:p-6 shadow-[0_14px_38px_-22px_rgba(26,20,41,0.18)] space-y-4"
    >
      {/* Compact Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-['Bricolage_Grotesque'] text-xl sm:text-2xl font-bold text-[#1A1429] tracking-tight min-w-0">
          {char.code} — {char.titleId}
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          <code className="hidden md:inline-block text-[11px] font-mono text-[#5227CC] bg-[#F4F0FF] border border-[#DFD4FC] rounded-[9px] px-2.5 py-1.5 truncate max-w-[420px]">
            {jsxSnippet}
          </code>
          <OriasButton
            variant="ice"
            size="sm"
            iconId={copied ? 'check-bezel' : 'copy'}
            onClick={handleCopy}
          >
            <span>{copied ? 'Tersalin!' : 'Salin JSX'}</span>
          </OriasButton>
        </div>
      </div>

      {/* Live Interactive Vector Stage */}
      <OriasMbtiStage
        type={code}
        surface="light"
        interactive
        height={410}
        emoteTrigger={emoteTrigger}
        testId={`mbti-live-vector-${code.toLowerCase()}`}
      />

      <div className="flex justify-end">
        <OriasButton
          variant="citrine"
          size="sm"
          onClick={() => {
            setEmoteTrigger((t) => t + 1);
          }}
        >
          <span>Aksi: {MBTI_EMOTE_LABELS[code]}</span>
        </OriasButton>
      </div>
    </div>
  );
}
