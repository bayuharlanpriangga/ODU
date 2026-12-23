import {
  ORIAS_METAPHYSICS_MODAL_SURFACE as S,
  OriasMetaphysicsModalShell,
  PlayfulCloud,
  PlayfulSparkle,
  type OriasSystemInterpretationModalProps,
} from '../modalShared';

function TzolkinPlayfulScene() {
  return (
    <svg viewBox="0 0 540 142" fill="none" className="h-full w-full">
      {/* Playful Rounded Mayan Sun-Arch Dotted Halo */}
      <path
        d="M 88 100 A 182 76 0 0 1 452 100"
        stroke="#DDD4FA"
        strokeWidth="1.6"
        strokeDasharray="6 6"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Chunky 3D Puffy Clouds */}
      <PlayfulCloud x={22} y={66} scale={0.94} />
      <PlayfulCloud x={448} y={64} scale={0.92} shade="#D9EEFF" stroke="#B6DAFB" />

      {/* Plump 3D Glossy Mayan Sun-Plush Charm (Left Sky) */}
      <g transform="translate(106 24)">
        <circle cx="18" cy="20.2" r="10.5" fill="#E8C65B" opacity="0.6" />
        <circle cx="18" cy="18" r="10.5" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.5" />
        <circle cx="18" cy="18" r="4.5" fill="#FFD426" />
        <path d="M 13 13 A 6 6 0 0 1 19.5 11.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={(18 + Math.cos(rad) * 13.4).toFixed(1)}
              y1={(18 + Math.sin(rad) * 13.4).toFixed(1)}
              x2={(18 + Math.cos(rad) * 16.4).toFixed(1)}
              y2={(18 + Math.sin(rad) * 16.4).toFixed(1)}
              stroke="#D99B00"
              strokeWidth="2"
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* Chunky 3D Pastel Mayan Galactic Tone Bead-and-Bar Charm (Right Sky) */}
      <g transform="translate(388 30)">
        <circle cx="8" cy="9" r="4" fill="#F2ECFF" stroke={S.accentSoft} strokeWidth="1.4" />
        <circle cx="20" cy="9" r="4" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.4" />
        <circle cx="32" cy="9" r="4" fill="#E6F4FF" stroke={S.secondary} strokeWidth="1.4" />
        <rect x="2" y="19.5" width="36" height="8" rx="4" fill="#D5C8FA" opacity="0.72" />
        <rect x="2" y="17.5" width="36" height="8" rx="4" fill="#F4EFFF" stroke={S.accentSoft} strokeWidth="1.4" />
        <path d="M 8 20.5 H 20" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <PlayfulSparkle cx={162} cy={30} r={3.4} fill="#FFD426" stroke="#D99B00" strokeWidth={0.7} />
      <PlayfulSparkle cx={376} cy={30} r={3.4} fill="#7DC5FA" stroke="#2D8CE0" strokeWidth={0.7} />
    </svg>
  );
}

/**
 * OriasInterpretationTzolkinModal — Playful Mayan Solar Codex Modal
 * Unified Orias cloud-arch modal adorned with a plump 3D Mayan sun charm,
 * candy pastel Galactic Tone beads & bar, and fluffy clouds.
 */
export function OriasInterpretationTzolkinModal({
  open,
  onClose,
  item,
  closeOnBackdrop = true,
  testId = 'orias-tzolkin-modal',
}: OriasSystemInterpretationModalProps) {
  return (
    <OriasMetaphysicsModalShell
      open={open}
      onClose={onClose}
      item={item}
      system="tzolkin"
      closeOnBackdrop={closeOnBackdrop}
      testId={testId}
      headerScene={<TzolkinPlayfulScene />}
      divider={
        <svg width="60" height="16" viewBox="0 0 60 16" fill="none">
          <circle cx="8" cy="8" r="3.2" fill="#EFEAFF" stroke={S.accentSoft} strokeWidth="1.1" />
          <rect x="17" y="4.8" width="26" height="6.4" rx="3.2" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.15" />
          <circle cx="52" cy="8" r="3.2" fill="#E6F4FF" stroke={S.secondary} strokeWidth="1.1" />
        </svg>
      }
      renderSectionBullet={(idx) => (
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 rounded-[4px] border shrink-0"
          style={{
            backgroundColor: idx % 2 === 0 ? '#FFF3BF' : '#EFEAFF',
            borderColor: idx % 2 === 0 ? '#D99B00' : S.accentSoft,
          }}
        />
      )}
    />
  );
}
