import type { CSSProperties, ReactNode } from 'react';
import type { OriasAvatarFrameId } from '../../../lib/catalogs/Skins/avatarFrames';
import type { NameplateSpec } from './shared';
// Astral (8)
import { OrbitNameArt, OrbitNameSpec } from './Astral/Orbit';
import { AstrolabeNameArt, AstrolabeNameSpec } from './Astral/Astrolabe';
import { GrimoireNameArt, GrimoireNameSpec } from './Astral/Grimoire';
import { SolsticeNameArt, SolsticeNameSpec } from './Astral/Solstice';
import { EclipseNameArt, EclipseNameSpec } from './Astral/Eclipse';
import { YinYangNameArt, YinYangNameSpec } from './Astral/YinYang';
import { ChronoNameArt, ChronoNameSpec } from './Astral/Chrono';
import { CosmicNameArt, CosmicNameSpec } from './Astral/Cosmic';
// Kristal (5)
import { MonarchNameArt, MonarchNameSpec } from './Crystal/Monarch';
import { GlacierNameArt, GlacierNameSpec } from './Crystal/Glacier';
import { ChampionNameArt, ChampionNameSpec } from './Crystal/Champion';
import { VanguardNameArt, VanguardNameSpec } from './Crystal/Vanguard';
import { GeodeNameArt, GeodeNameSpec } from './Crystal/Geode';
// Elemental (10)
import { SylvanNameArt, SylvanNameSpec } from './Elemental/Sylvan';
import { SakuraNameArt, SakuraNameSpec } from './Elemental/Sakura';
import { IgnisNameArt, IgnisNameSpec } from './Elemental/Ignis';
import { TideNameArt, TideNameSpec } from './Elemental/Tide';
import { VoltNameArt, VoltNameSpec } from './Elemental/Volt';
import { ZephyrNameArt, ZephyrNameSpec } from './Elemental/Zephyr';
import { TerraNameArt, TerraNameSpec } from './Elemental/Terra';
import { MagmaNameArt, MagmaNameSpec } from './Elemental/Magma';
import { VenomNameArt, VenomNameSpec } from './Elemental/Venom';
import { BlizzardNameArt, BlizzardNameSpec } from './Elemental/Blizzard';
// Bayangan (6)
import { UmbraNameArt, UmbraNameSpec } from './Shadow/Umbra';
import { NightmareNameArt, NightmareNameSpec } from './Shadow/Nightmare';
import { PhantomNameArt, PhantomNameSpec } from './Shadow/Phantom';
import { CrimsonNameArt, CrimsonNameSpec } from './Shadow/Crimson';
import { MirageNameArt, MirageNameSpec } from './Shadow/Mirage';
import { DemonNameArt, DemonNameSpec } from './Shadow/Demon';
// Energi (6)
import { PlasmaNameArt, PlasmaNameSpec } from './Energy/Plasma';
import { PulseNameArt, PulseNameSpec } from './Energy/Pulse';
import { ReactorNameArt, ReactorNameSpec } from './Energy/Reactor';
import { VitalisNameArt, VitalisNameSpec } from './Energy/Vitalis';
import { GravityNameArt, GravityNameSpec } from './Energy/Gravity';
import { AetherNameArt, AetherNameSpec } from './Energy/Aether';
// Kreatif (5)
import { NekoNameArt, NekoNameSpec } from './Creative/Neko';
import { SeraphNameArt, SeraphNameSpec } from './Creative/Seraph';
import { NimbusNameArt, NimbusNameSpec } from './Creative/Nimbus';
import { ImpNameArt, ImpNameSpec } from './Creative/Imp';
import { ArcadeNameArt, ArcadeNameSpec } from './Creative/Arcade';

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
  // Astral (8)
  'prism-orbit': OrbitNameSpec,
  'celestial-astrolabe': AstrolabeNameSpec,
  'arcane-rune': GrimoireNameSpec,
  'citrine-sunburst': SolsticeNameSpec,
  'eclipse-halo': EclipseNameSpec,
  'yin-yang': YinYangNameSpec,
  'chrono-hour': ChronoNameSpec,
  'cosmic-nebula': CosmicNameSpec,
  // Kristal (5)
  'crystal-crown': MonarchNameSpec,
  'frost-aurora': GlacierNameSpec,
  'royal-laurel': ChampionNameSpec,
  'cyber-prism': VanguardNameSpec,
  'amethyst-geode': GeodeNameSpec,
  // Elemental (10)
  'botanical-wreath': SylvanNameSpec,
  'sakura-bloom': SakuraNameSpec,
  'inferno-blaze': IgnisNameSpec,
  'abyssal-tide': TideNameSpec,
  'thunder-volt': VoltNameSpec,
  'zephyr-gale': ZephyrNameSpec,
  'terra-monolith': TerraNameSpec,
  'magma-core': MagmaNameSpec,
  'venom-acid': VenomNameSpec,
  'blizzard-snow': BlizzardNameSpec,
  // Bayangan (6)
  'umbra-void': UmbraNameSpec,
  'nightmare-thorn': NightmareNameSpec,
  'phantom-wisp': PhantomNameSpec,
  'crimson-blood': CrimsonNameSpec,
  'mirage-prism': MirageNameSpec,
  'demon-abyss': DemonNameSpec,
  // Energi (6)
  'plasma-arc': PlasmaNameSpec,
  'sonic-pulse': PulseNameSpec,
  'nuclear-reactor': ReactorNameSpec,
  'vitalis-heal': VitalisNameSpec,
  'gravity-well': GravityNameSpec,
  'aether-levitate': AetherNameSpec,
  // Kreatif (5)
  'neko-crystal': NekoNameSpec,
  'angelic-wings': SeraphNameSpec,
  'starlight-cloud': NimbusNameSpec,
  'arcane-horns': ImpNameSpec,
  'pixel-arcade': ArcadeNameSpec,
};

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
  switch (skin) {
    // Astral (8)
    case 'prism-orbit':
      return <OrbitNameArt animated={animated} scaleClass={scaleClass} />;
    case 'celestial-astrolabe':
      return <AstrolabeNameArt animated={animated} scaleClass={scaleClass} />;
    case 'arcane-rune':
      return <GrimoireNameArt animated={animated} scaleClass={scaleClass} />;
    case 'citrine-sunburst':
      return <SolsticeNameArt animated={animated} scaleClass={scaleClass} />;
    case 'eclipse-halo':
      return <EclipseNameArt animated={animated} scaleClass={scaleClass} />;
    case 'yin-yang':
      return <YinYangNameArt animated={animated} scaleClass={scaleClass} />;
    case 'chrono-hour':
      return <ChronoNameArt animated={animated} scaleClass={scaleClass} />;
    case 'cosmic-nebula':
      return <CosmicNameArt animated={animated} scaleClass={scaleClass} />;
    // Kristal (5)
    case 'crystal-crown':
      return <MonarchNameArt animated={animated} scaleClass={scaleClass} />;
    case 'frost-aurora':
      return <GlacierNameArt animated={animated} scaleClass={scaleClass} />;
    case 'royal-laurel':
      return <ChampionNameArt animated={animated} scaleClass={scaleClass} />;
    case 'cyber-prism':
      return <VanguardNameArt animated={animated} scaleClass={scaleClass} />;
    case 'amethyst-geode':
      return <GeodeNameArt animated={animated} scaleClass={scaleClass} />;
    // Elemental (10)
    case 'botanical-wreath':
      return <SylvanNameArt animated={animated} scaleClass={scaleClass} />;
    case 'sakura-bloom':
      return <SakuraNameArt animated={animated} scaleClass={scaleClass} />;
    case 'inferno-blaze':
      return <IgnisNameArt animated={animated} scaleClass={scaleClass} />;
    case 'abyssal-tide':
      return <TideNameArt animated={animated} scaleClass={scaleClass} />;
    case 'thunder-volt':
      return <VoltNameArt animated={animated} scaleClass={scaleClass} />;
    case 'zephyr-gale':
      return <ZephyrNameArt animated={animated} scaleClass={scaleClass} />;
    case 'terra-monolith':
      return <TerraNameArt animated={animated} scaleClass={scaleClass} />;
    case 'magma-core':
      return <MagmaNameArt animated={animated} scaleClass={scaleClass} />;
    case 'venom-acid':
      return <VenomNameArt animated={animated} scaleClass={scaleClass} />;
    case 'blizzard-snow':
      return <BlizzardNameArt animated={animated} scaleClass={scaleClass} />;
    // Bayangan (6)
    case 'umbra-void':
      return <UmbraNameArt animated={animated} scaleClass={scaleClass} />;
    case 'nightmare-thorn':
      return <NightmareNameArt animated={animated} scaleClass={scaleClass} />;
    case 'phantom-wisp':
      return <PhantomNameArt animated={animated} scaleClass={scaleClass} />;
    case 'crimson-blood':
      return <CrimsonNameArt animated={animated} scaleClass={scaleClass} />;
    case 'mirage-prism':
      return <MirageNameArt animated={animated} scaleClass={scaleClass} />;
    case 'demon-abyss':
      return <DemonNameArt animated={animated} scaleClass={scaleClass} />;
    // Energi (6)
    case 'plasma-arc':
      return <PlasmaNameArt animated={animated} scaleClass={scaleClass} />;
    case 'sonic-pulse':
      return <PulseNameArt animated={animated} scaleClass={scaleClass} />;
    case 'nuclear-reactor':
      return <ReactorNameArt animated={animated} scaleClass={scaleClass} />;
    case 'vitalis-heal':
      return <VitalisNameArt animated={animated} scaleClass={scaleClass} />;
    case 'gravity-well':
      return <GravityNameArt animated={animated} scaleClass={scaleClass} />;
    case 'aether-levitate':
      return <AetherNameArt animated={animated} scaleClass={scaleClass} />;
    // Kreatif (5)
    case 'neko-crystal':
      return <NekoNameArt animated={animated} scaleClass={scaleClass} />;
    case 'angelic-wings':
      return <SeraphNameArt animated={animated} scaleClass={scaleClass} />;
    case 'starlight-cloud':
      return <NimbusNameArt animated={animated} scaleClass={scaleClass} />;
    case 'arcane-horns':
      return <ImpNameArt animated={animated} scaleClass={scaleClass} />;
    case 'pixel-arcade':
      return <ArcadeNameArt animated={animated} scaleClass={scaleClass} />;
  }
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
