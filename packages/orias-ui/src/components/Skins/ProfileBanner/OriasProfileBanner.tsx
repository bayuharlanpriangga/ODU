import { useId, type ReactNode } from 'react';
import type { OriasAvatarFrameId } from '../../../lib/catalogs/Skins/avatarFrames';
// Astral (8)
import { OrbitBanner } from './Astral/Orbit';
import { AstrolabeBanner } from './Astral/Astrolabe';
import { GrimoireBanner } from './Astral/Grimoire';
import { SolsticeBanner } from './Astral/Solstice';
import { EclipseBanner } from './Astral/Eclipse';
import { YinYangBanner } from './Astral/YinYang';
import { ChronoBanner } from './Astral/Chrono';
import { CosmicBanner } from './Astral/Cosmic';
// Kristal (5)
import { MonarchBanner } from './Crystal/Monarch';
import { GlacierBanner } from './Crystal/Glacier';
import { ChampionBanner } from './Crystal/Champion';
import { VanguardBanner } from './Crystal/Vanguard';
import { GeodeBanner } from './Crystal/Geode';
// Elemental (10)
import { SylvanBanner } from './Elemental/Sylvan';
import { SakuraBanner } from './Elemental/Sakura';
import { IgnisBanner } from './Elemental/Ignis';
import { TideBanner } from './Elemental/Tide';
import { VoltBanner } from './Elemental/Volt';
import { ZephyrBanner } from './Elemental/Zephyr';
import { TerraBanner } from './Elemental/Terra';
import { MagmaBanner } from './Elemental/Magma';
import { VenomBanner } from './Elemental/Venom';
import { BlizzardBanner } from './Elemental/Blizzard';
// Bayangan (6)
import { UmbraBanner } from './Shadow/Umbra';
import { NightmareBanner } from './Shadow/Nightmare';
import { PhantomBanner } from './Shadow/Phantom';
import { CrimsonBanner } from './Shadow/Crimson';
import { MirageBanner } from './Shadow/Mirage';
import { DemonBanner } from './Shadow/Demon';
// Energi (6)
import { PlasmaBanner } from './Energy/Plasma';
import { PulseBanner } from './Energy/Pulse';
import { ReactorBanner } from './Energy/Reactor';
import { VitalisBanner } from './Energy/Vitalis';
import { GravityBanner } from './Energy/Gravity';
import { AetherBanner } from './Energy/Aether';
// Kreatif (5)
import { NekoBanner } from './Creative/Neko';
import { SeraphBanner } from './Creative/Seraph';
import { NimbusBanner } from './Creative/Nimbus';
import { ImpBanner } from './Creative/Imp';
import { ArcadeBanner } from './Creative/Arcade';

export type OriasProfileSkinId = OriasAvatarFrameId;

export interface OriasProfileBannerProps {
  /** Theme skin ID matching the 40 Orias Avatar Borders */
  skin: OriasProfileSkinId;
  /** Enable subtle 60fps ambient animation (default true) */
  animated?: boolean;
  /** Optional height utility class (default `'h-48 sm:h-56'`) */
  heightClassName?: string;
  /** Optional children overlaid inside the banner (e.g. top-right badge or action) */
  children?: ReactNode;
  className?: string;
  testId?: string;
}

function renderBannerArt(
  skin: OriasProfileSkinId,
  uid: string,
  animated: boolean
): ReactNode {
  switch (skin) {
    // Astral (8)
    case 'prism-orbit':
      return <OrbitBanner uid={uid} animated={animated} />;
    case 'celestial-astrolabe':
      return <AstrolabeBanner uid={uid} animated={animated} />;
    case 'arcane-rune':
      return <GrimoireBanner uid={uid} animated={animated} />;
    case 'citrine-sunburst':
      return <SolsticeBanner uid={uid} animated={animated} />;
    case 'eclipse-halo':
      return <EclipseBanner uid={uid} animated={animated} />;
    case 'yin-yang':
      return <YinYangBanner uid={uid} animated={animated} />;
    case 'chrono-hour':
      return <ChronoBanner uid={uid} animated={animated} />;
    case 'cosmic-nebula':
      return <CosmicBanner uid={uid} animated={animated} />;
    // Kristal (5)
    case 'crystal-crown':
      return <MonarchBanner uid={uid} animated={animated} />;
    case 'frost-aurora':
      return <GlacierBanner uid={uid} animated={animated} />;
    case 'royal-laurel':
      return <ChampionBanner uid={uid} animated={animated} />;
    case 'cyber-prism':
      return <VanguardBanner uid={uid} animated={animated} />;
    case 'amethyst-geode':
      return <GeodeBanner uid={uid} animated={animated} />;
    // Elemental (10)
    case 'botanical-wreath':
      return <SylvanBanner uid={uid} animated={animated} />;
    case 'sakura-bloom':
      return <SakuraBanner uid={uid} animated={animated} />;
    case 'inferno-blaze':
      return <IgnisBanner uid={uid} animated={animated} />;
    case 'abyssal-tide':
      return <TideBanner uid={uid} animated={animated} />;
    case 'thunder-volt':
      return <VoltBanner uid={uid} animated={animated} />;
    case 'zephyr-gale':
      return <ZephyrBanner uid={uid} animated={animated} />;
    case 'terra-monolith':
      return <TerraBanner uid={uid} animated={animated} />;
    case 'magma-core':
      return <MagmaBanner uid={uid} animated={animated} />;
    case 'venom-acid':
      return <VenomBanner uid={uid} animated={animated} />;
    case 'blizzard-snow':
      return <BlizzardBanner uid={uid} animated={animated} />;
    // Bayangan (6)
    case 'umbra-void':
      return <UmbraBanner uid={uid} animated={animated} />;
    case 'nightmare-thorn':
      return <NightmareBanner uid={uid} animated={animated} />;
    case 'phantom-wisp':
      return <PhantomBanner uid={uid} animated={animated} />;
    case 'crimson-blood':
      return <CrimsonBanner uid={uid} animated={animated} />;
    case 'mirage-prism':
      return <MirageBanner uid={uid} animated={animated} />;
    case 'demon-abyss':
      return <DemonBanner uid={uid} animated={animated} />;
    // Energi (6)
    case 'plasma-arc':
      return <PlasmaBanner uid={uid} animated={animated} />;
    case 'sonic-pulse':
      return <PulseBanner uid={uid} animated={animated} />;
    case 'nuclear-reactor':
      return <ReactorBanner uid={uid} animated={animated} />;
    case 'vitalis-heal':
      return <VitalisBanner uid={uid} animated={animated} />;
    case 'gravity-well':
      return <GravityBanner uid={uid} animated={animated} />;
    case 'aether-levitate':
      return <AetherBanner uid={uid} animated={animated} />;
    // Kreatif (5)
    case 'neko-crystal':
      return <NekoBanner uid={uid} animated={animated} />;
    case 'angelic-wings':
      return <SeraphBanner uid={uid} animated={animated} />;
    case 'starlight-cloud':
      return <NimbusBanner uid={uid} animated={animated} />;
    case 'arcane-horns':
      return <ImpBanner uid={uid} animated={animated} />;
    case 'pixel-arcade':
      return <ArcadeBanner uid={uid} animated={animated} />;
  }
}

/**
 * OriasProfileBanner — 40 Illustrated, Animated SVG Profile Banner Skins
 * synced 1:1 with the 40 Orias Avatar Border themes.
 */
export function OriasProfileBanner({
  skin,
  animated = true,
  heightClassName = 'h-48 sm:h-56',
  children,
  className = '',
  testId = `orias-profile-banner-${skin}`,
}: OriasProfileBannerProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  return (
    <div
      data-testid={testId}
      data-skin={skin}
      className={`relative w-full overflow-hidden select-none ${heightClassName} ${className}`}
    >
      <svg
        viewBox="0 0 1200 320"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
        className="w-full h-full block"
      >
        {renderBannerArt(skin, uid, animated)}
      </svg>

      {/* Subtle bottom depth seam for clean transition into profile card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1A1429]/28 to-transparent"
      />

      {children}
    </div>
  );
}
