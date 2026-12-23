import {
  ORIAS_METAPHYSICS_MODAL_SURFACE as S,
  OriasMetaphysicsModalShell,
  PlayfulCloud,
  PlayfulSparkle,
  type OriasSystemInterpretationModalProps,
} from '../modalShared';

function TarotPlayfulScene() {
  return (
    <svg viewBox="0 0 540 142" fill="none" className="h-full w-full">
      {/* Playful Scalloped Storybook Canopy Garland */}
      <path
        d="M 40 50 Q 100 80 162 50 Q 216 74 270 48 Q 324 74 378 50 Q 440 80 500 50"
        stroke="#D4C5FC"
        strokeWidth="1.5"
        strokeDasharray="4 5"
        fill="none"
        opacity="0.72"
      />

      {/* Chunky 3D Puffy Clouds */}
      <PlayfulCloud x={20} y={66} scale={0.94} />
      <PlayfulCloud x={448} y={66} scale={0.92} shade="#E5DCFA" stroke="#CBBDF6" />

      {/* Chunky 3D Glossy Fanned Mini Tarot Cards (Left) */}
      <g transform="translate(106 26) rotate(-14)">
        <rect x="0" y="2.4" width="24" height="33" rx="6" fill="#D5C8FA" opacity="0.75" />
        <rect x="0" y="0" width="24" height="33" rx="6" fill="#F5F0FF" stroke={S.accentSoft} strokeWidth="1.45" />
        <rect x="3" y="3" width="18" height="27" rx="3.5" stroke="#D5C8FA" strokeWidth="0.9" fill="#FFFFFF" />
        <PlayfulSparkle cx={12} cy={16.5} r={4.8} fill="#FFD426" stroke="#D99B00" strokeWidth={0.75} />
      </g>
      <g transform="translate(128 36) rotate(9)">
        <rect x="0" y="2" width="21" height="29" rx="5.5" fill="#BFE2FC" opacity="0.72" />
        <rect x="0" y="0" width="21" height="29" rx="5.5" fill="#FFFFFF" stroke={S.secondary} strokeWidth="1.35" />
        <circle cx="10.5" cy="14.5" r="3.6" fill="#E6F4FF" stroke={S.secondary} strokeWidth="1" />
      </g>

      {/* Chunky 3D Glossy Fanned Mini Tarot Cards (Right) */}
      <g transform="translate(404 26) rotate(14)">
        <rect x="0" y="2.4" width="24" height="33" rx="6" fill="#D5C8FA" opacity="0.75" />
        <rect x="0" y="0" width="24" height="33" rx="6" fill="#F5F0FF" stroke={S.accentSoft} strokeWidth="1.45" />
        <rect x="3" y="3" width="18" height="27" rx="3.5" stroke="#D5C8FA" strokeWidth="0.9" fill="#FFFFFF" />
        <path d="M 13 11 A 5.2 5.2 0 1 0 13 22 A 3.8 3.8 0 1 1 13 11 Z" fill="#FFF2B3" stroke="#D99B00" strokeWidth="0.95" />
      </g>
      <g transform="translate(384 38) rotate(-10)">
        <rect x="0" y="2" width="21" height="29" rx="5.5" fill="#D5C8FA" opacity="0.7" />
        <rect x="0" y="0" width="21" height="29" rx="5.5" fill="#FFFFFF" stroke={S.accentSoft} strokeWidth="1.35" />
        <PlayfulSparkle cx={10.5} cy={14.5} r={3.8} fill="#7DC5FA" stroke="#2D8CE0" strokeWidth={0.7} />
      </g>
    </svg>
  );
}

/**
 * OriasInterpretationTarotModal — Playful Storybook Arcana Sanctuary Modal
 * Unified Orias cloud-arch modal adorned with chunky 3D fanned mini tarot cards,
 * scalloped canopy garland, fluffy clouds, and a cozy oracle epigraph cushion.
 */
export function OriasInterpretationTarotModal({
  open,
  onClose,
  item,
  closeOnBackdrop = true,
  testId = 'orias-tarot-modal',
}: OriasSystemInterpretationModalProps) {
  return (
    <OriasMetaphysicsModalShell
      open={open}
      onClose={onClose}
      item={item}
      system="tarot"
      closeOnBackdrop={closeOnBackdrop}
      testId={testId}
      headerScene={<TarotPlayfulScene />}
      summaryVariant="oracle"
      divider={
        <svg width="54" height="16" viewBox="0 0 54 16" fill="none">
          <PlayfulSparkle cx={10} cy={8} r={3.8} fill="#C4B5FD" stroke={S.accentSoft} strokeWidth={0.75} />
          <PlayfulSparkle cx={27} cy={8} r={6} fill="#FFD426" stroke="#D99B00" strokeWidth={0.8} />
          <PlayfulSparkle cx={44} cy={8} r={3.8} fill="#8ED0FF" stroke={S.secondary} strokeWidth={0.75} />
        </svg>
      }
      renderSectionBullet={(idx) => (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0" aria-hidden="true">
          <PlayfulSparkle
            cx={6}
            cy={6}
            r={5}
            fill={idx % 2 === 0 ? '#D8C9FF' : '#FFD426'}
            stroke={idx % 2 === 0 ? S.accent : '#D99B00'}
            strokeWidth={0.8}
          />
        </svg>
      )}
    />
  );
}
