import {
  ORIAS_METAPHYSICS_MODAL_SURFACE as S,
  OriasMetaphysicsModalShell,
  PlayfulCloud,
  PlayfulSparkle,
  type OriasSystemInterpretationModalProps,
} from '../modalShared';

const WUXING_PEARLS = [
  { char: '木', bg: '#ECFDF5', border: '#A7E8D0', text: '#0F766E' },
  { char: '火', bg: '#FFF1F5', border: '#F6C2D2', text: '#BE185D' },
  { char: '土', bg: '#FFFBEB', border: '#F2D88B', text: '#A16207' },
  { char: '金', bg: '#F4F1FF', border: '#D7CBF8', text: '#5227CC' },
  { char: '水', bg: '#EFF8FF', border: '#B9E0FC', text: '#0369A1' },
] as const;

function BaziPlayfulScene() {
  return (
    <svg viewBox="0 0 540 142" fill="none" className="h-full w-full">
      {/* Silky Auspicious Breeze Ribbons */}
      <path
        d="M 52 86 C 110 60, 158 92, 222 66"
        stroke="#CFC0F8"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M 488 86 C 430 60, 382 92, 318 66"
        stroke="#9BD4FC"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.64"
      />

      {/* Chunky 3D Puffy Auspicious Clouds */}
      <PlayfulCloud x={20} y={64} scale={0.96} />
      <PlayfulCloud x={446} y={64} scale={0.94} shade="#D9EEFF" stroke="#B6DAFB" />

      {/* Plump 3D Glossy Pastel Oriental Paper Lantern (Left Sky) */}
      <g transform="translate(110 20)">
        <line x1="14" y1="0" x2="14" y2="6" stroke={S.accentSoft} strokeWidth="1.4" strokeLinecap="round" />
        <rect x="9.5" y="5.5" width="9" height="3.5" rx="1.5" fill="#FFD426" stroke="#D99B00" strokeWidth="1" />
        <ellipse cx="14" cy="21" rx="12" ry="10.5" fill="#D5C8FA" opacity="0.68" />
        <ellipse cx="14" cy="19" rx="12" ry="10.5" fill="#F6F2FF" stroke={S.accentSoft} strokeWidth="1.45" />
        <path d="M 14 8.5 C 9.5 13, 9.5 25, 14 29.5 M 14 8.5 C 18.5 13, 18.5 25, 14 29.5" stroke="#CFC0F8" strokeWidth="1.1" />
        <path d="M 7.5 14 C 6.5 16.5 6.8 19.5 8 21.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="9.5" y="29" width="9" height="3.2" rx="1.5" fill="#FFD426" stroke="#D99B00" strokeWidth="1" />
        <line x1="14" y1="32.5" x2="14" y2="40" stroke="#D99B00" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Plump 3D Glossy Pastel Taiji Harmony Pearl (Right Sky) */}
      <g transform="translate(394 26)">
        <circle cx="15" cy="17.2" r="12.5" fill="#BFE2FC" opacity="0.72" />
        <circle cx="15" cy="15" r="12.5" fill="#EFF7FF" stroke={S.secondary} strokeWidth="1.5" />
        <path d="M 15 2.5 A 12.5 12.5 0 0 1 15 27.5 A 6.25 6.25 0 0 1 15 15 A 6.25 6.25 0 0 0 15 2.5 Z" fill="#E6DDFF" />
        <circle cx="15" cy="8.8" r="2.4" fill={S.secondary} />
        <circle cx="15" cy="21.2" r="2.4" fill="#FFFFFF" stroke={S.accentSoft} strokeWidth="1" />
        <path d="M 8 10 A 8 8 0 0 1 12 6" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
      </g>

      <PlayfulSparkle cx={158} cy={28} r={3.4} fill="#FFD426" stroke="#D99B00" strokeWidth={0.7} />
      <PlayfulSparkle cx={380} cy={28} r={3.4} fill="#76C7FF" stroke="#2D8CE0" strokeWidth={0.7} />
    </svg>
  );
}

/**
 * OriasInterpretationBaziModal — Playful Silk Cloud & Paper Lantern Modal
 * Unified Orias cloud-arch modal adorned with chunky 3D auspicious clouds,
 * pastel paper lantern, glossy Taiji pearl, `八字` charm pill, and Wu Xing pastel pearls.
 */
export function OriasInterpretationBaziModal({
  open,
  onClose,
  item,
  closeOnBackdrop = true,
  testId = 'orias-bazi-modal',
}: OriasSystemInterpretationModalProps) {
  return (
    <OriasMetaphysicsModalShell
      open={open}
      onClose={onClose}
      item={item}
      system="bazi"
      closeOnBackdrop={closeOnBackdrop}
      testId={testId}
      headerScene={<BaziPlayfulScene />}
      systemTag={
        <span
          aria-hidden="true"
          className="rounded-full border-[1.5px] px-2 py-0.5 font-display text-[10px] font-extrabold leading-none shadow-[0_2px_0_rgba(218,208,246,0.75)]"
          style={{
            backgroundColor: S.chipBg,
            borderColor: S.chipBorder,
            color: S.accent,
          }}
        >
          八字
        </span>
      }
      divider={
        <div className="inline-flex items-center gap-1.5">
          {WUXING_PEARLS.map((p) => (
            <span
              key={p.char}
              className="inline-flex h-5.5 w-5.5 items-center justify-center rounded-full border text-[10px] font-bold shadow-[0_1.5px_0_rgba(214,204,244,0.65)]"
              style={{
                backgroundColor: p.bg,
                borderColor: p.border,
                color: p.text,
              }}
            >
              {p.char}
            </span>
          ))}
        </div>
      }
      renderSectionBullet={(idx) => (
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 rounded-full border shrink-0"
          style={{
            backgroundColor: idx % 2 === 0 ? '#E8E0FF' : '#DDF1FF',
            borderColor: idx % 2 === 0 ? S.accentSoft : S.secondary,
          }}
        />
      )}
    />
  );
}
