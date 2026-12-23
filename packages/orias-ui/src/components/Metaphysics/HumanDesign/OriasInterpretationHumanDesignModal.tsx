import {
  ORIAS_METAPHYSICS_MODAL_SURFACE as S,
  OriasMetaphysicsModalShell,
  PlayfulCloud,
  PlayfulSparkle,
  type OriasSystemInterpretationModalProps,
} from '../modalShared';

function HumanDesignPlayfulScene() {
  return (
    <svg viewBox="0 0 540 142" fill="none" className="h-full w-full">
      {/* Smooth Braided Pastel Energy Conduit Ribbons */}
      <path
        d="M 78 82 C 132 50, 174 52, 226 68"
        stroke="#C4B5FD"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M 78 89 C 132 58, 174 60, 226 75"
        stroke="#8ED0FF"
        strokeWidth="1.8"
        strokeDasharray="4 6"
        strokeLinecap="round"
        opacity="0.68"
      />
      <path
        d="M 462 82 C 408 50, 366 52, 314 68"
        stroke="#8ED0FF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M 462 89 C 408 58, 366 60, 314 75"
        stroke="#C4B5FD"
        strokeWidth="1.8"
        strokeDasharray="4 6"
        strokeLinecap="round"
        opacity="0.68"
      />

      {/* Chunky 3D Puffy Clouds */}
      <PlayfulCloud x={20} y={70} scale={0.88} />
      <PlayfulCloud x={452} y={70} scale={0.88} shade="#D9EEFF" stroke="#B6DAFB" />

      {/* Glossy 3D Pillowy BodyGraph Triangle Jewel (Left) */}
      <g transform="translate(98 26)">
        <path
          d="M 16 2 L 30 25 Q 31.5 28.5 27.5 28.5 L 4.5 28.5 Q 0.5 28.5 2 25 Z"
          transform="translate(0 2.4)"
          fill="#D4C5FC"
          opacity="0.72"
        />
        <path
          d="M 16 2 L 30 25 Q 31.5 28.5 27.5 28.5 L 4.5 28.5 Q 0.5 28.5 2 25 Z"
          fill="#F5F0FF"
          stroke={S.accentSoft}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="18" r="3.4" fill="#FFD426" stroke="#D99B00" strokeWidth="0.9" />
      </g>

      {/* Glossy 3D Mini Candy Diamond Bead (Left) */}
      <rect
        x="160"
        y="42"
        width="14"
        height="14"
        rx="4"
        transform="rotate(45 167 49)"
        fill="#FFF3BF"
        stroke="#D99B00"
        strokeWidth="1.35"
      />

      {/* Glossy 3D Pillowy BodyGraph Square Jewel (Right) */}
      <g transform="translate(402 28)">
        <rect x="2" y="4.4" width="26" height="26" rx="8.5" fill="#BFE2FC" opacity="0.75" />
        <rect x="2" y="2" width="26" height="26" rx="8.5" fill="#EDF7FF" stroke={S.secondary} strokeWidth="1.5" />
        <path d="M 8 7 H 16" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="15" cy="15" r="3.6" fill="#C4B5FD" stroke={S.accent} strokeWidth="0.9" />
      </g>

      {/* Glossy 3D Mini Candy Diamond Bead (Right) */}
      <rect
        x="364"
        y="42"
        width="14"
        height="14"
        rx="4"
        transform="rotate(45 371 49)"
        fill="#F1ECFF"
        stroke={S.accentSoft}
        strokeWidth="1.35"
      />

      <PlayfulSparkle cx={142} cy={28} r={3.4} fill="#FFD426" stroke="#D99B00" strokeWidth={0.7} />
      <PlayfulSparkle cx={394} cy={28} r={3.4} fill="#76C7FF" stroke="#2D8CE0" strokeWidth={0.7} />
    </svg>
  );
}

/**
 * OriasInterpretationHumanDesignModal — Playful BodyGraph Candy-Jewel Modal
 * Unified Orias cloud-arch modal adorned with chunky 3D pastel BodyGraph jewels,
 * braided prism ribbons, and rounded diamond charms.
 */
export function OriasInterpretationHumanDesignModal({
  open,
  onClose,
  item,
  closeOnBackdrop = true,
  testId = 'orias-human-design-modal',
}: OriasSystemInterpretationModalProps) {
  return (
    <OriasMetaphysicsModalShell
      open={open}
      onClose={onClose}
      item={item}
      system="human-design"
      closeOnBackdrop={closeOnBackdrop}
      testId={testId}
      headerScene={<HumanDesignPlayfulScene />}
      divider={
        <svg width="50" height="16" viewBox="0 0 50 16" fill="none">
          <circle cx="8" cy="8" r="3" fill="#E8E0FF" stroke={S.accentSoft} strokeWidth="1" />
          <rect
            x="20"
            y="3"
            width="10"
            height="10"
            rx="3.2"
            transform="rotate(45 25 8)"
            fill="#FFF3BF"
            stroke="#D99B00"
            strokeWidth="1.2"
          />
          <circle cx="42" cy="8" r="3" fill="#DDF1FF" stroke={S.secondary} strokeWidth="1" />
        </svg>
      }
      renderSectionBullet={(idx) => (
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 rotate-45 rounded-[2.5px] border shrink-0"
          style={{
            backgroundColor: idx % 2 === 0 ? '#E8E0FF' : '#DDF1FF',
            borderColor: idx % 2 === 0 ? S.accentSoft : S.secondary,
          }}
        />
      )}
    />
  );
}
