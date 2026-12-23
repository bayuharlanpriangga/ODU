import {
  ORIAS_METAPHYSICS_MODAL_SURFACE as S,
  OriasMetaphysicsModalShell,
  PlayfulCloud,
  PlayfulSparkle,
  type OriasSystemInterpretationModalProps,
} from '../modalShared';

function AstrologyPlayfulScene() {
  return (
    <svg viewBox="0 0 540 142" fill="none" className="h-full w-full">
      {/* Gentle Dotted Star Orbit Arch */}
      <path
        d="M 28 118 Q 270 20 512 118"
        stroke={S.accentSoft}
        strokeWidth="1.4"
        strokeDasharray="5 6"
        strokeLinecap="round"
        opacity="0.34"
      />
      <path
        d="M 74 102 Q 270 30 466 102"
        stroke={S.secondary}
        strokeWidth="1.1"
        opacity="0.24"
      />

      {/* Chunky 3D Puffy Clouds Left & Right */}
      <PlayfulCloud x={22} y={66} scale={0.96} />
      <PlayfulCloud x={448} y={64} scale={0.92} shade="#D9EEFF" stroke="#B6DAFB" />

      {/* Glossy 3D Pastel Crescent Moon Charm (Left Sky) */}
      <g transform="translate(104 26)">
        <path
          d="M 18 3 A 14.5 14.5 0 1 0 30 24 A 11 11 0 1 1 18 3 Z"
          transform="translate(0 2.2)"
          fill="#E8C65B"
          opacity="0.55"
        />
        <path
          d="M 18 3 A 14.5 14.5 0 1 0 30 24 A 11 11 0 1 1 18 3 Z"
          fill="#FFF2B3"
          stroke="#D99B00"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M 10.5 12 C 9.2 15.5 9.8 19.5 12 22.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.9" />
        <PlayfulSparkle cx={29} cy={7} r={4.2} fill="#FFD426" stroke="#D99B00" strokeWidth={0.75} />
      </g>

      {/* Glossy 3D Pastel Ringed Saturn Charm (Right Sky) */}
      <g transform="translate(392 26)">
        <ellipse
          cx="18"
          cy="17"
          rx="22"
          ry="7"
          transform="rotate(-18 18 17)"
          stroke="#7DC5FA"
          strokeWidth="3.2"
          fill="none"
          opacity="0.7"
        />
        <circle cx="18" cy="19" r="11" fill="#D5C8FA" opacity="0.65" />
        <circle cx="18" cy="17" r="11" fill="#F2ECFF" stroke={S.accentSoft} strokeWidth="1.5" />
        <path d="M 12.5 12.5 A 6 6 0 0 1 20 11" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        <path
          d="M 1 23 C 8 26 24 21 35 12"
          stroke={S.secondary}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <PlayfulSparkle cx={36} cy={7} r={3.5} fill="#FFD426" stroke="#D99B00" strokeWidth={0.7} />
      </g>

      {/* Playful Floating Candy Star Dots */}
      <circle cx={166} cy={40} r="2.8" fill="#BFAFF8" />
      <circle cx={374} cy={40} r="2.8" fill="#8ED0FF" />
    </svg>
  );
}

/**
 * OriasInterpretationAstrologyModal — Playful Storybook Celestial Observatory Modal
 * Unified Orias cloud-arch modal adorned with chunky 3D pastel clouds,
 * glossy crescent moon, mini ringed Saturn, and starry charms.
 */
export function OriasInterpretationAstrologyModal({
  open,
  onClose,
  item,
  closeOnBackdrop = true,
  testId = 'orias-astrology-modal',
}: OriasSystemInterpretationModalProps) {
  return (
    <OriasMetaphysicsModalShell
      open={open}
      onClose={onClose}
      item={item}
      system="astrology"
      closeOnBackdrop={closeOnBackdrop}
      testId={testId}
      headerScene={<AstrologyPlayfulScene />}
      divider={
        <svg width="50" height="16" viewBox="0 0 50 16" fill="none">
          <path d="M 9 3 A 5 5 0 1 0 13 12.5 A 3.8 3.8 0 1 1 9 3 Z" fill="#FFF2B3" stroke="#D99B00" strokeWidth="1" />
          <PlayfulSparkle cx={25} cy={8} r={5.8} fill="#FFD426" stroke="#D99B00" strokeWidth={0.8} />
          <circle cx={40} cy={8} r="3.8" fill="#E6F4FF" stroke={S.secondary} strokeWidth="1.15" />
        </svg>
      }
      renderSectionBullet={(idx) => (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0" aria-hidden="true">
          <PlayfulSparkle
            cx={6}
            cy={6}
            r={5}
            fill={idx % 2 === 0 ? '#FFD426' : '#7DC5FA'}
            stroke={idx % 2 === 0 ? '#D99B00' : '#2D8CE0'}
            strokeWidth={0.8}
          />
        </svg>
      )}
    />
  );
}
