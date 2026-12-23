import { useEffect, useId, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { OriasBadge, type OriasBadgeTone } from '../AvatarTag/Badge/OriasBadge';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasInput } from '../Forms/OriasInput';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasConfirmTone = 'danger' | 'warning' | 'magic' | 'success';

export interface OriasConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  /** Semantic Archmage wax-seal tone (default `'danger'`) */
  tone?: OriasConfirmTone;
  title: string;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Optional safety phrase user must type before the seal unlocks (e.g. `"HAPUS"`) */
  requireConfirmText?: string;
  /** External loading state on the confirm button */
  loading?: boolean;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Custom crest artwork override */
  icon?: ReactNode;
  className?: string;
  testId?: string;
}

const TONE_THEME: Record<
  OriasConfirmTone,
  {
    rimGradient: string;
    headerBg: string;
    badgeTone: OriasBadgeTone;
    confirmBg: string;
    confirmShadow: string;
    sealLabel: string;
    accentColor: string;
  }
> = {
  danger: {
    rimGradient: 'linear-gradient(135deg, #FB7185 0%, #E11D48 45%, #FFD426 82%, #7C5AF0 100%)',
    headerBg: 'linear-gradient(135deg, #FFF1F3 0%, #FFF7FA 55%, #FFFBEB 100%)',
    badgeTone: 'rose',
    confirmBg: 'linear-gradient(135deg, #E11D48 0%, #BE123C 100%)',
    confirmShadow: '0 4px 0 rgba(136,19,55,0.45), 0 12px 24px -10px rgba(225,29,72,0.55)',
    sealLabel: 'Segel Bahaya',
    accentColor: '#E11D48',
  },
  warning: {
    rimGradient: 'linear-gradient(135deg, #F59E0B 0%, #FFD426 48%, #7C5AF0 88%, #49A6F2 100%)',
    headerBg: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 55%, #F5F3FF 100%)',
    badgeTone: 'citrine',
    confirmBg: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    confirmShadow: '0 4px 0 rgba(146,64,14,0.42), 0 12px 24px -10px rgba(245,158,11,0.52)',
    sealLabel: 'Segel Peringatan',
    accentColor: '#D97706',
  },
  magic: {
    rimGradient: 'linear-gradient(135deg, #5227CC 0%, #49A6F2 48%, #93D2FF 74%, #FFD426 100%)',
    headerBg: 'linear-gradient(135deg, #F4EEFF 0%, #EDF7FF 55%, #FFFCE6 100%)',
    badgeTone: 'prism',
    confirmBg: 'linear-gradient(135deg, #5227CC 0%, #3B55E6 65%, #49A6F2 100%)',
    confirmShadow: '0 4px 0 rgba(45,16,120,0.48), 0 12px 24px -10px rgba(82,39,204,0.58)',
    sealLabel: 'Mantra Konfirmasi',
    accentColor: '#5227CC',
  },
  success: {
    rimGradient: 'linear-gradient(135deg, #10B981 0%, #34D399 45%, #49A6F2 75%, #FFD426 100%)',
    headerBg: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 55%, #FFFCE8 100%)',
    badgeTone: 'emerald',
    confirmBg: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    confirmShadow: '0 4px 0 rgba(6,78,59,0.42), 0 12px 24px -10px rgba(16,185,129,0.52)',
    sealLabel: 'Segel Restu',
    accentColor: '#059669',
  },
};

/** Handcrafted Playful Archmage Wax-Seal Familiar Crest perched on top of the dialog */
function ArcaneSealMedallion({ tone }: { tone: OriasConfirmTone }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `orias-confirm-seal-${uid}`;

  const colors =
    tone === 'danger'
      ? { a: '#FB7185', b: '#E11D48', c: '#881337' }
      : tone === 'warning'
        ? { a: '#FDE047', b: '#F59E0B', c: '#78350F' }
        : tone === 'success'
          ? { a: '#6EE7B7', b: '#10B981', c: '#064E3B' }
          : { a: '#93D2FF', b: '#5227CC', c: '#24105E' };

  return (
    <svg
      width="74"
      height="74"
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_10px_18px_rgba(26,20,41,0.28)]"
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="10" x2="68" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colors.a} />
          <stop offset="52%" stopColor={colors.b} />
          <stop offset="100%" stopColor={colors.c} />
        </linearGradient>
      </defs>

      {/* Outer Scalloped Arcane Wax-Seal Starburst */}
      <circle cx="40" cy="40" r="35" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2.4" />
      <circle
        cx="40"
        cy="40"
        r="30"
        stroke="#FFD426"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <circle cx="40" cy="40" r="26" fill={`url(#${gradId})`} stroke="#1A1429" strokeWidth="2.1" />

      {/* Glossy Top-Left Crystal Arc */}
      <path
        d="M 23 32 C 26 22, 36 18, 46 20"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Bespoke Playful Tone Glyph */}
      {tone === 'danger' && (
        <g>
          {/* Enchanted Fiery Caution Flame + Exclamation Gem */}
          <path
            d="M 40 23 C 46 30, 52 35, 51 44 C 50 51, 45 55, 40 55 C 34 55, 29 50, 29 43 C 29 36, 35 31, 40 23 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect x="38.2" y="34" width="3.6" height="10.5" rx="1.8" fill="#1A1429" />
          <circle cx="40" cy="48.5" r="2.2" fill="#1A1429" />
        </g>
      )}

      {tone === 'warning' && (
        <g>
          {/* Enchanted Golden Crystal Bell */}
          <path
            d="M 40 25 C 32.5 25, 29 31, 29 38 L 26 47 L 54 47 L 51 38 C 51 31, 47.5 25, 40 25 Z"
            fill="#FFFFFF"
            stroke="#1A1429"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="51.5" r="3.6" fill="#FFD426" stroke="#1A1429" strokeWidth="1.8" />
          <rect x="38.4" y="31" width="3.2" height="8" rx="1.6" fill="#D97706" />
          <circle cx="40" cy="42.5" r="1.8" fill="#D97706" />
        </g>
      )}

      {tone === 'magic' && (
        <g>
          {/* Playful Mini Wizard Hat + Star Spark */}
          <path
            d="M 24 46 C 30 42, 50 42, 56 46 C 50 49.5, 30 49.5, 24 46 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 30 44 C 33 34, 37 26, 46 24 C 49 23.5, 51 26, 49 29 C 47 31, 46 33, 48 37 L 50 44 Z"
            fill="#FFFFFF"
            stroke="#1A1429"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M 52 27 L 53.3 30.2 L 56.5 31.5 L 53.3 32.8 L 52 36 L 50.7 32.8 L 47.5 31.5 L 50.7 30.2 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="0.9"
          />
        </g>
      )}

      {tone === 'success' && (
        <g>
          <path
            d="M 30 41 L 37 48 L 51 32"
            stroke="#FFFFFF"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 30 41 L 37 48 L 51 32"
            stroke="#FFD426"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Twin Orbiting Citrine Sparkles */}
      <path
        d="M 11 18 L 12.6 22.4 L 17 24 L 12.6 25.6 L 11 30 L 9.4 25.6 L 5 24 L 9.4 22.4 Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="1"
      />
      <path
        d="M 69 52 L 70.3 55.2 L 73.5 56.5 L 70.3 57.8 L 69 61 L 67.7 57.8 L 64.5 56.5 L 67.7 55.2 Z"
        fill="#93D2FF"
        stroke="#1A1429"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * OriasConfirmDialog — Iconic Archmage Wax-Seal Confirmation Decree
 * One-line decision modal for destructive actions, warnings, or magical confirmations,
 * featuring a perched animated wax-seal medallion, optional safety phrase unlock,
 * and buoyant spring entrance.
 */
export function OriasConfirmDialog({
  open,
  onClose,
  onConfirm,
  tone = 'danger',
  title,
  description,
  confirmLabel = tone === 'danger' ? 'Ya, Hapus Sekarang' : 'Lanjutkan Mantra',
  cancelLabel = 'Batal',
  requireConfirmText,
  loading = false,
  size,
  icon,
  className = '',
  testId = 'orias-confirm-dialog',
}: OriasConfirmDialogProps) {
  const resolvedSize = useOriasSize(size);
  const titleId = useId();
  const [typedPhrase, setTypedPhrase] = useState('');
  const [internalLoading, setInternalLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setTypedPhrase('');
      setInternalLoading(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !loading && !internalLoading) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, loading, internalLoading]);

  if (!open) return null;

  const theme = TONE_THEME[tone];
  const busy = loading || internalLoading;
  const phraseLocked =
    Boolean(requireConfirmText) &&
    typedPhrase.trim().toLowerCase() !== requireConfirmText!.trim().toLowerCase();

  const maxW =
    resolvedSize === 'lg'
      ? 'max-w-[460px]'
      : resolvedSize === 'md'
        ? 'max-w-[410px]'
        : 'max-w-[368px]';

  const handleConfirmClick = async () => {
    if (busy || phraseLocked) return;
    try {
      const maybePromise = onConfirm();
      if (maybePromise && typeof (maybePromise as Promise<void>).then === 'function') {
        setInternalLoading(true);
        await maybePromise;
      }
    } finally {
      setInternalLoading(false);
    }
  };

  const node = (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid={testId}
      data-tone={tone}
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#16102E]/55 backdrop-blur-[6px] orias-atelier-backdrop-in"
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onClose();
      }}
    >
      <div
        className={`orias-modal-pop-in relative w-full ${maxW} mt-8 p-[2.25px] rounded-[26px] shadow-[0_8px_0_rgba(26,20,41,0.28),0_32px_68px_-18px_rgba(26,20,41,0.52)] overflow-visible ${className}`}
        style={{ background: theme.rimGradient }}
      >
        {/* Perched Archmage Wax-Seal Medallion */}
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 z-20">
          {icon ?? <ArcaneSealMedallion tone={tone} />}
        </div>

        <div className="relative rounded-[24px] bg-white overflow-hidden">
          {/* Tinted Celestial Top Arch Banner */}
          <div
            className="relative px-5 pt-12 pb-4 text-center border-b border-[#EDF1FA]"
            style={{ background: theme.headerBg }}
          >
            {/* Subtle Corner Filigree Brackets */}
            <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 rounded-tl-[4px] opacity-40" style={{ borderColor: theme.accentColor }} />
            <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 rounded-tr-[4px] opacity-40" style={{ borderColor: theme.accentColor }} />

            <div className="flex justify-center">
              <OriasBadge shape="cloud" tone={theme.badgeTone} size="sm" sparkle>
                {theme.sealLabel}
              </OriasBadge>
            </div>

            <h3
              id={titleId}
              className="font-display text-base sm:text-lg font-extrabold text-[#1A1429] mt-2 leading-snug"
            >
              {title}
            </h3>

            {description && (
              <div className="mt-1.5 text-xs sm:text-[13px] text-[#4E556B] leading-relaxed">
                {description}
              </div>
            )}
          </div>

          {/* Optional Phrase Confirmation Unlock Chamber */}
          {requireConfirmText && (
            <div className="px-5 pt-4 pb-1 space-y-1.5 bg-white">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#32384A]">
                  Ketik <code className="px-1.5 py-0.5 rounded bg-[#FFF1F2] border border-[#FECDD3] font-mono font-extrabold text-[#BE123C]">{requireConfirmText}</code> untuk membuka segel
                </span>
                <span
                  className={`font-mono text-[10px] font-extrabold ${
                    phraseLocked ? 'text-[#94A3B8]' : 'text-[#059669]'
                  }`}
                >
                  {phraseLocked ? '🔒 Terkunci' : '✦ Terbuka'}
                </span>
              </div>
              <OriasInput
                size="sm"
                value={typedPhrase}
                onChange={(e) => setTypedPhrase(e.target.value)}
                placeholder={requireConfirmText}
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          )}

          {/* Tactile Decision Footer */}
          <div className="px-5 py-4 bg-gradient-to-b from-white to-[#FAF8FF] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
            <OriasButton
              type="button"
              variant="outline"
              size="sm"
              disabled={busy}
              onClick={onClose}
              className="sm:min-w-[96px]"
            >
              <span>{cancelLabel}</span>
            </OriasButton>

            <button
              type="button"
              disabled={busy || phraseLocked}
              onClick={() => void handleConfirmClick()}
              data-testid={`${testId}-confirm`}
              className="h-9 px-4 rounded-[12px] font-display text-xs font-extrabold text-white inline-flex items-center justify-center gap-2 transition-all hover:brightness-105 active:translate-y-[1px] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              style={{
                background: theme.confirmBg,
                boxShadow: theme.confirmShadow,
              }}
            >
              {busy ? (
                <>
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                  <span>Memproses...</span>
                </>
              ) : (
                <>
                  <span>✦</span>
                  <span>{confirmLabel}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}
