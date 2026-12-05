import { useId, type ReactNode } from 'react';
import type { OriasAvatarFrameId } from '../../../lib/catalogs/Skins/avatarFrames';
// Astral (8)
import { OrbitArt } from './Astral/Orbit';
import { AstrolabeArt } from './Astral/Astrolabe';
import { GrimoireArt } from './Astral/Grimoire';
import { SolsticeArt } from './Astral/Solstice';
import { EclipseArt } from './Astral/Eclipse';
import { YinYangArt } from './Astral/YinYang';
import { ChronoArt } from './Astral/Chrono';
import { CosmicArt } from './Astral/Cosmic';
// Kristal (5)
import { MonarchArt } from './Crystal/Monarch';
import { GlacierArt } from './Crystal/Glacier';
import { ChampionArt } from './Crystal/Champion';
import { VanguardArt } from './Crystal/Vanguard';
import { GeodeArt } from './Crystal/Geode';
// Elemental (10)
import { SylvanArt } from './Elemental/Sylvan';
import { SakuraArt } from './Elemental/Sakura';
import { IgnisArt } from './Elemental/Ignis';
import { TideArt } from './Elemental/Tide';
import { VoltArt } from './Elemental/Volt';
import { ZephyrArt } from './Elemental/Zephyr';
import { TerraArt } from './Elemental/Terra';
import { MagmaArt } from './Elemental/Magma';
import { VenomArt } from './Elemental/Venom';
import { BlizzardArt } from './Elemental/Blizzard';
// Bayangan (6)
import { UmbraArt } from './Shadow/Umbra';
import { NightmareArt } from './Shadow/Nightmare';
import { PhantomArt } from './Shadow/Phantom';
import { CrimsonArt } from './Shadow/Crimson';
import { MirageArt } from './Shadow/Mirage';
import { DemonArt } from './Shadow/Demon';
// Energi (6)
import { PlasmaArt } from './Energy/Plasma';
import { PulseArt } from './Energy/Pulse';
import { ReactorArt } from './Energy/Reactor';
import { VitalisArt } from './Energy/Vitalis';
import { GravityArt } from './Energy/Gravity';
import { AetherArt } from './Energy/Aether';
// Kreatif (5)
import { NekoArt } from './Creative/Neko';
import { SeraphArt } from './Creative/Seraph';
import { NimbusArt } from './Creative/Nimbus';
import { ImpArt } from './Creative/Imp';
import { ArcadeArt } from './Creative/Arcade';

export interface OriasAvatarFrameProps {
  /** Which handcrafted Orias border asset to render (40 official borders) */
  frame: OriasAvatarFrameId;
  /** Enable gentle GPU-friendly ambient animation (default true) */
  animated?: boolean;
  /**
   * Optional pixel size when rendered standalone (without wrapping children).
   * When wrapping children, the frame auto-scales to 148% around the child box.
   */
  size?: number;
  /** Optional content (e.g., an avatar image or initials badge) wrapped inside the border */
  children?: ReactNode;
  className?: string;
  testId?: string;
}

function renderFrameArtwork(
  frame: OriasAvatarFrameId,
  uid: string,
  animated: boolean
): ReactNode {
  switch (frame) {
    // Astral (8)
    case 'prism-orbit':
      return <OrbitArt uid={uid} animated={animated} />;
    case 'celestial-astrolabe':
      return <AstrolabeArt uid={uid} animated={animated} />;
    case 'arcane-rune':
      return <GrimoireArt uid={uid} animated={animated} />;
    case 'citrine-sunburst':
      return <SolsticeArt uid={uid} animated={animated} />;
    case 'eclipse-halo':
      return <EclipseArt uid={uid} animated={animated} />;
    case 'yin-yang':
      return <YinYangArt uid={uid} animated={animated} />;
    case 'chrono-hour':
      return <ChronoArt uid={uid} animated={animated} />;
    case 'cosmic-nebula':
      return <CosmicArt uid={uid} animated={animated} />;
    // Kristal (5)
    case 'crystal-crown':
      return <MonarchArt uid={uid} animated={animated} />;
    case 'frost-aurora':
      return <GlacierArt uid={uid} animated={animated} />;
    case 'royal-laurel':
      return <ChampionArt uid={uid} animated={animated} />;
    case 'cyber-prism':
      return <VanguardArt uid={uid} animated={animated} />;
    case 'amethyst-geode':
      return <GeodeArt uid={uid} animated={animated} />;
    // Elemental (10)
    case 'botanical-wreath':
      return <SylvanArt uid={uid} animated={animated} />;
    case 'sakura-bloom':
      return <SakuraArt uid={uid} animated={animated} />;
    case 'inferno-blaze':
      return <IgnisArt uid={uid} animated={animated} />;
    case 'abyssal-tide':
      return <TideArt uid={uid} animated={animated} />;
    case 'thunder-volt':
      return <VoltArt uid={uid} animated={animated} />;
    case 'zephyr-gale':
      return <ZephyrArt uid={uid} animated={animated} />;
    case 'terra-monolith':
      return <TerraArt uid={uid} animated={animated} />;
    case 'magma-core':
      return <MagmaArt uid={uid} animated={animated} />;
    case 'venom-acid':
      return <VenomArt uid={uid} animated={animated} />;
    case 'blizzard-snow':
      return <BlizzardArt uid={uid} animated={animated} />;
    // Bayangan (6)
    case 'umbra-void':
      return <UmbraArt uid={uid} animated={animated} />;
    case 'nightmare-thorn':
      return <NightmareArt uid={uid} animated={animated} />;
    case 'phantom-wisp':
      return <PhantomArt uid={uid} animated={animated} />;
    case 'crimson-blood':
      return <CrimsonArt uid={uid} animated={animated} />;
    case 'mirage-prism':
      return <MirageArt uid={uid} animated={animated} />;
    case 'demon-abyss':
      return <DemonArt uid={uid} animated={animated} />;
    // Energi (6)
    case 'plasma-arc':
      return <PlasmaArt uid={uid} animated={animated} />;
    case 'sonic-pulse':
      return <PulseArt uid={uid} animated={animated} />;
    case 'nuclear-reactor':
      return <ReactorArt uid={uid} animated={animated} />;
    case 'vitalis-heal':
      return <VitalisArt uid={uid} animated={animated} />;
    case 'gravity-well':
      return <GravityArt uid={uid} animated={animated} />;
    case 'aether-levitate':
      return <AetherArt uid={uid} animated={animated} />;
    // Kreatif (5)
    case 'neko-crystal':
      return <NekoArt uid={uid} animated={animated} />;
    case 'angelic-wings':
      return <SeraphArt uid={uid} animated={animated} />;
    case 'starlight-cloud':
      return <NimbusArt uid={uid} animated={animated} />;
    case 'arcane-horns':
      return <ImpArt uid={uid} animated={animated} />;
    case 'pixel-arcade':
      return <ArcadeArt uid={uid} animated={animated} />;
  }
}

/**
 * OriasAvatarFrame — 40 Bold, High-Detail SVG Avatar Border Assets.
 * Can be rendered standalone (transparent decorative SVG border) or wrapping any avatar child.
 */
export function OriasAvatarFrame({
  frame,
  animated = true,
  size,
  children,
  className = '',
  testId = `orias-avatar-frame-${frame}`,
}: OriasAvatarFrameProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const standaloneSize = !children && size !== undefined ? size : undefined;

  const svgOverlay = (
    <svg
      viewBox="0 0 148 148"
      fill="none"
      aria-hidden="true"
      className={
        children
          ? 'pointer-events-none select-none absolute -inset-[24%] w-[148%] h-[148%] z-10 overflow-visible'
          : `pointer-events-none select-none overflow-visible ${className}`
      }
      width={standaloneSize}
      height={standaloneSize}
      data-testid={children ? `${testId}-overlay` : testId}
      data-frame={frame}
    >
      {renderFrameArtwork(frame, uid, animated)}
    </svg>
  );

  if (!children) {
    return svgOverlay;
  }

  return (
    <span
      data-testid={testId}
      data-frame={frame}
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
    >
      {children}
      {svgOverlay}
    </span>
  );
}
