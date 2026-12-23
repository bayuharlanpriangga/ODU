import {
  ORIAS_METAPHYSICS_MODAL_SURFACE as S,
  OriasMetaphysicsModalShell,
  PlayfulCloud,
  PlayfulSparkle,
  type OriasSystemInterpretationModalProps,
} from '../modalShared';

const SI_HUA_PEARLS = [
  { char: '禄', bg: '#ECFDF5', border: '#A7E8D0', text: '#047857' },
  { char: '权', bg: '#FFFBEB', border: '#F6DC84', text: '#B45309' },
  { char: '科', bg: '#EFF6FF', border: '#B6DEFC', text: '#1D4ED8' },
  { char: '忌', bg: '#FFF1F5', border: '#FDA4AF', text: '#BE123C' },
] as const;

function ZiWeiPlayfulScene() {
  return (
    <svg viewBox="0 0 540 142" fill="none" className="h-full w-full">
      {/* Big Dipper (北斗七星) Celestial Constellation Arc */}
      <path
        d="M 78 46 L 116 38 L 154 44 L 188 54 L 194 82 L 156 84 L 154 44"
        stroke="#C4B5FD"
        strokeWidth="1.7"
        strokeDasharray="4 4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      {/* 7 Glowing Big Dipper Stars */}
      {[
        [78, 46],
        [116, 38],
        [154, 44],
        [188, 54],
        [194, 82],
        [156, 84],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={idx === 2 ? 4.2 : 3.2}
          fill="#FFD426"
          stroke="#B45309"
          strokeWidth="1.2"
        />
      ))}

      {/* Playful Fluffy Clouds */}
      <PlayfulCloud x={20} y={66} scale={0.94} />
      <PlayfulCloud x={446} y={66} scale={0.92} shade="#D9EEFF" stroke="#B6DAFB" />

      {/* Plump 3D Imperial Purple Star Crown (Right Sky) */}
      <g transform="translate(382 24)">
        <path
          d="M 8 34 L 4 14 L 16 22 L 24 8 L 32 22 L 44 14 L 40 34 Z"
          fill="#EDE9FE"
          stroke={S.accentSoft}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect x="8" y="32" width="32" height="6" rx="3" fill="#FFD426" stroke="#D99B00" strokeWidth="1.1" />
        <circle cx="24" cy="5" r="3" fill="#FFD426" stroke="#D99B00" strokeWidth="1" />
      </g>

      <PlayfulSparkle cx={356} cy={30} r={3.6} fill="#FFD426" stroke="#D99B00" strokeWidth={0.7} />
      <PlayfulSparkle cx={434} cy={34} r={3.4} fill="#76C7FF" stroke="#2D8CE0" strokeWidth={0.7} />
    </svg>
  );
}

/**
 * OriasInterpretationZiWeiModal — Playful Purple Star Observatory Modal
 * Unified Orias cloud-arch modal adorned with Big Dipper stars, Imperial Crown,
 * `紫微` charm pill, and the 4 Si Hua pastel pearls (禄 · 权 · 科 · 忌).
 */
export function OriasInterpretationZiWeiModal({
  open,
  onClose,
  item,
  closeOnBackdrop = true,
  testId = 'orias-ziwei-modal',
}: OriasSystemInterpretationModalProps) {
  return (
    <OriasMetaphysicsModalShell
      open={open}
      onClose={onClose}
      item={item}
      system="ziwei"
      closeOnBackdrop={closeOnBackdrop}
      testId={testId}
      headerScene={<ZiWeiPlayfulScene />}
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
          紫微
        </span>
      }
      divider={
        <div className="inline-flex items-center gap-1.5">
          {SI_HUA_PEARLS.map((p) => (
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
            backgroundColor: idx % 2 === 0 ? '#E8E0FF' : '#FFF7D6',
            borderColor: idx % 2 === 0 ? S.accentSoft : '#D99B00',
          }}
        />
      )}
    />
  );
}
