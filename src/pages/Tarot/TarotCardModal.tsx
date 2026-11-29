import { useEffect, useState } from 'react';
import {
  OriasButton,
  OriasModal,
  OriasTarotCard,
  TAROT_SUIT_META,
  type OriasTarotCardData,
} from '@orias/ui';

interface TarotCardModalProps {
  card: OriasTarotCardData | null;
  initialReversed?: boolean;
  onClose: () => void;
}

export function TarotCardModal({
  card,
  initialReversed = false,
  onClose,
}: TarotCardModalProps) {
  const [faceDown, setFaceDown] = useState(false);
  const [reversed, setReversed] = useState(initialReversed);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setFaceDown(false);
    setReversed(initialReversed);
    setCopied(false);
  }, [card, initialReversed]);

  if (!card) return null;

  const meta = TAROT_SUIT_META[card.suit];
  const jsxSnippet = `<OriasTarotCard cardId="${card.id}"${reversed ? ' reversed' : ''} flippable />`;

  const handleCopySnippet = async () => {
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
      open={Boolean(card)}
      onClose={onClose}
      size="lg"
      testId="tarot-card-detail-modal"
      eyebrow={`${meta.label} · Elemen ${card.element}`}
      title={`${card.roman} · ${card.name}`}
      subtitle={card.nameId}
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2.5 w-full">
          <code className="text-[11px] font-mono text-[#5227CC] bg-[#F4F0FF] border border-[#DFD4FC] rounded-[9px] px-2.5 py-1.5 truncate max-w-full sm:max-w-[340px]">
            {jsxSnippet}
          </code>
          <div className="flex items-center gap-2 ml-auto">
            <OriasButton
              variant="ice"
              size="sm"
              iconId={copied ? 'check-bezel' : 'copy'}
              onClick={handleCopySnippet}
            >
              <span>{copied ? 'JSX Tersalin!' : 'Salin JSX'}</span>
            </OriasButton>
            <OriasButton variant="primary" size="sm" onClick={onClose}>
              <span>Tutup</span>
            </OriasButton>
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Enlarged 3D Tarot Card */}
        <div className="md:col-span-5 flex flex-col items-center gap-3.5">
          <OriasTarotCard
            card={card}
            size="lg"
            faceDown={faceDown}
            reversed={reversed}
            flippable
            onFlip={setFaceDown}
            testId="tarot-modal-preview-card"
          />
          <div className="flex flex-wrap items-center justify-center gap-2">
            <OriasButton
              variant="outline"
              size="sm"
              iconId="swap"
              onClick={() => setFaceDown((prev) => !prev)}
            >
              <span>{faceDown ? 'Buka Depan' : 'Lihat Belakang'}</span>
            </OriasButton>
            <OriasButton
              variant="outline"
              size="sm"
              iconId="reset"
              onClick={() => setReversed((prev) => !prev)}
            >
              <span>{reversed ? 'Posisi Tegak' : 'Posisi Terbalik'}</span>
            </OriasButton>
          </div>
        </div>

        {/* Right: Keywords & Upright / Reversed Meanings */}
        <div className="md:col-span-7 space-y-4 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-2.5 py-1 rounded-full font-mono text-[11px] font-bold border"
              style={{
                backgroundColor: meta.softBgHex,
                borderColor: meta.borderHex,
                color: meta.inkHex,
              }}
            >
              ID: {card.id}
            </span>
            {card.keywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-1 rounded-full bg-[#F5F7FC] border border-[#DCE4F2] text-[11px] font-semibold text-[#1A1429]"
              >
                ✦ {kw}
              </span>
            ))}
          </div>

          <div
            className={`rounded-[14px] p-4 border transition-colors ${
              !reversed
                ? 'bg-[#F6F3FF] border-[#CBB8FA]'
                : 'bg-[#F8FAFD] border-[#E2E8F2]'
            }`}
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
              Makna Tegak (Upright)
            </p>
            <p className="text-xs sm:text-[13px] text-[#1A1429] leading-relaxed mt-1">
              {card.uprightMeaning}
            </p>
          </div>

          <div
            className={`rounded-[14px] p-4 border transition-colors ${
              reversed
                ? 'bg-[#FFFBE3] border-[#F2C72B]'
                : 'bg-[#F8FAFD] border-[#E2E8F2]'
            }`}
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8F6E00]">
              Makna Terbalik (Reversed)
            </p>
            <p className="text-xs sm:text-[13px] text-[#1A1429] leading-relaxed mt-1">
              {card.reversedMeaning}
            </p>
          </div>

          <p className="text-[11px] text-[#545A6E] leading-relaxed">
            Klik langsung pada kartu di sebelah kiri untuk menguji animasi flip 3D ke motif belakang Grimoire Orias.
          </p>
        </div>
      </div>
    </OriasModal>
  );
}
