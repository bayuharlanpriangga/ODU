import type { CSSProperties, ReactNode } from 'react';
import type { OriasAvatarFrameId } from '../../../tokens/avatarFrames';
import type { NameplateSpec } from './shared';
import { ASTRAL_NAME_SPECS, renderAstralNameArt } from './Astral';
import { KRISTAL_NAME_SPECS, renderKristalNameArt } from './Kristal';
import { ELEMENTAL_NAME_SPECS, renderElementalNameArt } from './Elemental';
import { BAYANGAN_NAME_SPECS, renderBayanganNameArt } from './Bayangan';
import { ENERGI_NAME_SPECS, renderEnergiNameArt } from './Energi';
import { KREATIF_NAME_SPECS, renderKreatifNameArt } from './Kreatif';

export type OriasNameSkinId = OriasAvatarFrameId;
export type OriasNameSkinSize = 'sm' | 'md' | 'lg' | 'xl';

export interface OriasNameSkinProps {
  /** Theme skin matching the Orias Border & Banner themes (`'none'` renders standard ink) */
  skin?: OriasNameSkinId | 'none';
  /** Display scale */
  size?: OriasNameSkinSize;
  /** Enable 60fps flowing gradient shimmer, aura pulse & ambient particles (default true) */
  animated?: boolean;
  /** Render the theme's signature sculpted wrapping frame ornaments around the plate (default true) */
  showOrnament?: boolean;
  /** Semantic element wrapper (default `'span'`) */
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
  children: ReactNode;
  className?: string;
  testId?: string;
}

const NAMEPLATE_SPECS: Record<OriasNameSkinId, NameplateSpec> = {
  ...ASTRAL_NAME_SPECS,
  ...KRISTAL_NAME_SPECS,
  ...ELEMENTAL_NAME_SPECS,
  ...BAYANGAN_NAME_SPECS,
  ...ENERGI_NAME_SPECS,
  ...KREATIF_NAME_SPECS,
} as Record<OriasNameSkinId, NameplateSpec>;

const SIZE_SPECS: Record<
  OriasNameSkinSize,
  { text: string; pad: string; outerMargin: string; ornamentScale: string }
> = {
  sm: {
    text: 'text-[11px] sm:text-xs',
    pad: 'px-3 py-0.5',
    outerMargin: 'mx-1 my-0.5',
    ornamentScale: 'scale-[0.72]',
  },
  md: {
    text: 'text-sm sm:text-[15px]',
    pad: 'px-4 py-1.5',
    outerMargin: 'mx-2 my-1',
    ornamentScale: 'scale-[0.88]',
  },
  lg: {
    text: 'text-lg sm:text-xl',
    pad: 'px-5 py-1.5',
    outerMargin: 'mx-2.5 my-1.5',
    ornamentScale: 'scale-100',
  },
  xl: {
    text: 'text-xl sm:text-2xl',
    pad: 'px-6 py-2',
    outerMargin: 'mx-3 my-2',
    ornamentScale: 'scale-110',
  },
};

const SHAPE_RADIUS: Record<NameplateSpec['shape'], string> = {
  pill: 'rounded-full',
  crest: 'rounded-[16px]',
  bevel: 'rounded-[11px]',
  pixel: 'rounded-[5px]',
};

function NameplateFrameArt({
  skin,
  animated,
  scaleClass,
}: {
  skin: OriasNameSkinId;
  animated: boolean;
  scaleClass: string;
}) {
  const props = { skin, animated, scaleClass };
  return (
    renderAstralNameArt(props) ??
    renderKristalNameArt(props) ??
    renderElementalNameArt(props) ??
    renderBayanganNameArt(props) ??
    renderEnergiNameArt(props) ??
    renderKreatifNameArt(props)
  );
}

/**
 * Internal atmospheric background effects inside the wrapped nameplate.
 */
function NameplateInternalFx({
  skin,
  spec,
  animated,
}: {
  skin: OriasNameSkinId;
  spec: NameplateSpec;
  animated: boolean;
}) {
  return (
    <>
      {/* Crisp inner ornamental border */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[3px] ${SHAPE_RADIUS[spec.shape]}`}
        style={{
          border:
            skin === 'arcane-rune' || skin === 'celestial-astrolabe'
              ? `1px dashed ${spec.innerBorder}`
              : `1px solid ${spec.innerBorder}`,
        }}
      />

      {/* Sweeping diagonal crystal sheen */}
      {animated && (
        <span
          aria-hidden="true"
          className="orias-bubble-sheen pointer-events-none absolute inset-y-0 left-0 w-16 z-10"
          style={{
            background: `linear-gradient(90deg, transparent, ${spec.sheenColor}, transparent)`,
          }}
        />
      )}

      {/* Theme-specific internal ambient motion */}
      {skin === 'abyssal-tide' && (
        <svg
          viewBox="0 0 200 18"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 w-[115%] h-3 opacity-45 z-10 ${
            animated ? 'orias-skin-wave' : ''
          }`}
        >
          <path
            d="M0 9C25 1 50 16 75 8C100 1 125 16 150 8C175 1 190 12 200 8V18H0V9Z"
            fill="#7DD3FC"
          />
        </svg>
      )}

      {(skin === 'cyber-prism' || skin === 'pixel-arcade') && animated && (
        <span
          aria-hidden="true"
          className="orias-skin-scanline pointer-events-none absolute inset-x-0 top-0 h-2.5 z-10"
          style={{
            background:
              skin === 'cyber-prism'
                ? 'linear-gradient(180deg, transparent, rgba(34,211,238,0.45), transparent)'
                : 'linear-gradient(180deg, transparent, rgba(236,72,153,0.38), transparent)',
          }}
        />
      )}

      {skin === 'inferno-blaze' && animated && (
        <>
          <span
            aria-hidden="true"
            className="orias-bubble-ember pointer-events-none absolute bottom-1 left-[22%] w-1.5 h-1.5 rounded-full bg-[#FEF08A] z-10"
          />
          <span
            aria-hidden="true"
            className="orias-bubble-ember pointer-events-none absolute bottom-1 right-[24%] w-1.5 h-1.5 rounded-full bg-[#FB923C] z-10"
            style={{ animationDelay: '900ms' }}
          />
        </>
      )}

      {skin === 'sakura-bloom' && animated && (
        <>
          <span
            aria-hidden="true"
            className="orias-skin-petal pointer-events-none absolute top-0 left-[30%] w-2 h-1.5 rounded-full bg-[#F472B6]/80 z-10"
          />
          <span
            aria-hidden="true"
            className="orias-skin-petal pointer-events-none absolute top-0 right-[26%] w-1.5 h-1.5 rounded-full bg-[#F9A8D4]/90 z-10"
            style={{ animationDelay: '1400ms' }}
          />
        </>
      )}

      {/* Ambient twinkling starlight motes */}
      {animated && (
        <>
          <span
            aria-hidden="true"
            className="orias-skin-twinkle pointer-events-none absolute top-1 left-3 w-1.5 h-1.5 rounded-full z-10"
            style={{ backgroundColor: spec.sparkColorA, boxShadow: `0 0 6px ${spec.sparkColorA}` }}
          />
          <span
            aria-hidden="true"
            className="orias-skin-twinkle pointer-events-none absolute bottom-1 right-4 w-1.5 h-1.5 rounded-full z-10"
            style={{
              backgroundColor: spec.sparkColorB,
              boxShadow: `0 0 6px ${spec.sparkColorB}`,
              animationDelay: '1100ms',
            }}
          />
        </>
      )}
    </>
  );
}

/**
 * OriasNameSkin — 20 Grand Wrapped Magical Nameplate Cosmetics.
 * Wraps the entire display name inside a luminous, animated, ornament-framed nameplate
 * synced 1:1 with OriasAvatarFrame, OriasProfileBanner, OriasProfileEffect & OriasChatBubbleSkin.
 */
export function OriasNameSkin({
  skin = 'none',
  size = 'md',
  animated = true,
  showOrnament = true,
  as: Tag = 'span',
  children,
  className = '',
  testId = 'orias-name-skin',
}: OriasNameSkinProps) {
  const sizeSpec = SIZE_SPECS[size];

  if (!skin || skin === 'none') {
    return (
      <Tag
        data-testid={testId}
        data-skin="none"
        className={`font-display font-extrabold text-[#1A1429] tracking-tight leading-tight ${sizeSpec.text} ${className}`}
      >
        {children}
      </Tag>
    );
  }

  const spec = NAMEPLATE_SPECS[skin];
  const radiusClass = SHAPE_RADIUS[spec.shape];

  const plateStyle: CSSProperties = {
    border: '2px solid transparent',
    backgroundImage: `${spec.plateBg}, ${spec.rimGradient}`,
    backgroundOrigin: 'border-box',
    backgroundClip: 'padding-box, border-box',
    boxShadow: spec.shadow,
    isolation: spec.invertText ? 'isolate' : undefined,
  };

  const textStyle: CSSProperties = spec.invertText
    ? {
        color: '#FFFFFF',
        mixBlendMode: 'difference',
      }
    : {
        backgroundImage: spec.textGradient,
        backgroundSize: animated ? '240% 100%' : '100% 100%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
        filter: spec.textGlow,
      };

  return (
    <Tag
      data-testid={testId}
      data-skin={skin}
      className={`relative inline-flex items-center justify-center align-middle select-none ${
        showOrnament ? sizeSpec.outerMargin : ''
      } ${className}`}
    >
      {/* Layer 1: Radiant Outer Pulsing Aura Halo */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1.5 blur-md ${radiusClass} ${
          animated ? 'orias-skin-aura-pulse' : 'opacity-70'
        }`}
        style={{ background: spec.auraGradient }}
      />

      {/* Layer 2: Bespoke Sculpted Wrapping Frame Ornaments */}
      {showOrnament && (
        <NameplateFrameArt
          skin={skin}
          animated={animated}
          scaleClass={sizeSpec.ornamentScale}
        />
      )}

      {/* Layer 3: Sculpted Dual-Rim Glowing Nameplate Shell */}
      <span
        className={`relative z-10 inline-flex items-center justify-center overflow-hidden leading-tight ${radiusClass} ${sizeSpec.pad} ${
          animated && !spec.invertText ? 'orias-skin-border-flow' : ''
        }`}
        style={plateStyle}
      >
        <NameplateInternalFx skin={skin} spec={spec} animated={animated} />

        {/* Layer 4: Luminous High-Contrast Name Typography */}
        <span
          className={`relative z-20 whitespace-nowrap font-extrabold ${
            spec.mono ? 'font-mono tracking-normal' : 'font-display tracking-tight'
          } ${sizeSpec.text} ${animated ? spec.animClass : ''}`}
          style={textStyle}
        >
          {children}
        </span>
      </span>
    </Tag>
  );
}
