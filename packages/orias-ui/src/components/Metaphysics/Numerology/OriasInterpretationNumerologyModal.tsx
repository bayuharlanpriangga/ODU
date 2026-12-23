import {
  ORIAS_METAPHYSICS_MODAL_SURFACE as S,
  OriasMetaphysicsModalShell,
  PlayfulCloud,
  PlayfulSparkle,
  type OriasSystemInterpretationModalProps,
} from '../modalShared';

function NumerologyPlayfulScene() {
  return (
    <svg viewBox="0 0 540 142" fill="none" className="h-full w-full">
      {/* Whimsical Dotted Harmonic Wave */}
      <path
        d="M 46 104 Q 160 28 270 54 Q 380 80 494 104"
        stroke="#CFC0F8"
        strokeWidth="1.4"
        strokeDasharray="4 6"
        strokeLinecap="round"
        opacity="0.58"
      />

      {/* Chunky 3D Puffy Clouds */}
      <PlayfulCloud x={20} y={66} scale={0.94} />
      <PlayfulCloud x={448} y={64} scale={0.92} shade="#D9EEFF" stroke="#B6DAFB" />

      {/* Plump 3D Glossy Crystal Prism Triangle Charm (Left Sky) */}
      <g transform="translate(106 24)">
        <path
          d="M 16 2 L 30 25 Q 31.5 28.5 27.5 28.5 L 4.5 28.5 Q 0.5 28.5 2 25 Z"
          transform="translate(0 2.4)"
          fill="#BFE2FC"
          opacity="0.72"
        />
        <path
          d="M 16 2 L 30 25 Q 31.5 28.5 27.5 28.5 L 4.5 28.5 Q 0.5 28.5 2 25 Z"
          fill="#EDF7FF"
          stroke={S.secondary}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="18.5" r="3.6" fill="#FFD426" stroke="#D99B00" strokeWidth="0.9" />
      </g>

      {/* Plump 3D Glossy Lavender Hexagon Gem Charm (Right Sky) */}
      <g transform="translate(394 26)">
        <polygon
          points="15,4.4 27,10.9 27,23.9 15,30.4 3,23.9 3,10.9"
          fill="#D4C5FC"
          opacity="0.72"
        />
        <polygon
          points="15,2 27,8.5 27,21.5 15,28 3,21.5 3,8.5"
          fill="#F4EFFF"
          stroke={S.accentSoft}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <PlayfulSparkle cx={15} cy={15} r={4.8} fill="#FFD426" stroke="#D99B00" strokeWidth={0.75} />
      </g>

      {/* Candy Geometry Beads */}
      <circle cx={166} cy={38} r="3" fill="#FFD426" stroke="#D99B00" strokeWidth="0.85" />
      <circle cx={374} cy={38} r="3" fill="#8ED0FF" stroke={S.secondary} strokeWidth="0.85" />
    </svg>
  );
}

/**
 * OriasInterpretationNumerologyModal — Playful Sacred Geometry Gem Modal
 * Unified Orias cloud-arch modal adorned with chunky 3D prism triangles,
 * glossy hexagon gems, fluffy clouds, and bubbly numbered reading stickers.
 */
export function OriasInterpretationNumerologyModal({
  open,
  onClose,
  item,
  closeOnBackdrop = true,
  testId = 'orias-numerology-modal',
}: OriasSystemInterpretationModalProps) {
  return (
    <OriasMetaphysicsModalShell
      open={open}
      onClose={onClose}
      item={item}
      system="numerology"
      closeOnBackdrop={closeOnBackdrop}
      testId={testId}
      headerScene={<NumerologyPlayfulScene />}
      divider={
        <svg width="52" height="16" viewBox="0 0 52 16" fill="none">
          <polygon points="9,3 14.5,12.5 3.5,12.5" fill="#E8F5FF" stroke={S.secondary} strokeWidth="1.15" strokeLinejoin="round" />
          <polygon points="26,2 32.5,8 26,14 19.5,8" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.15" strokeLinejoin="round" />
          <circle cx="43" cy="8" r="3.8" fill="#EFEAFF" stroke={S.accentSoft} strokeWidth="1.15" />
        </svg>
      }
      renderSectionBullet={(idx) => (
        <span
          className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white border font-mono text-[9px] font-extrabold tabular-nums shrink-0"
          style={{
            borderColor: S.chipBorder,
            color: S.accent,
          }}
        >
          0{idx + 1}
        </span>
      )}
    />
  );
}
