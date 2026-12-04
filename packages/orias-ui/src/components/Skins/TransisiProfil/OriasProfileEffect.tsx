import { useId, type ReactNode } from 'react';
import type { OriasProfileSkinId } from '../BannerProfil/OriasProfileBanner';
// Astral (8)
import { OrbitEffect } from './Astral/Orbit';
import { AstrolabeEffect } from './Astral/Astrolabe';
import { GrimoireEffect } from './Astral/Grimoire';
import { SolsticeEffect } from './Astral/Solstice';
import { EclipseEffect } from './Astral/Eclipse';
import { YinYangEffect } from './Astral/YinYang';
import { ChronoEffect } from './Astral/Chrono';
import { CosmicEffect } from './Astral/Cosmic';
// Kristal (5)
import { MonarchEffect } from './Kristal/Monarch';
import { GlacierEffect } from './Kristal/Glacier';
import { ChampionEffect } from './Kristal/Champion';
import { VanguardEffect } from './Kristal/Vanguard';
import { GeodeEffect } from './Kristal/Geode';
// Elemental (10)
import { SylvanEffect } from './Elemental/Sylvan';
import { SakuraEffect } from './Elemental/Sakura';
import { IgnisEffect } from './Elemental/Ignis';
import { TideEffect } from './Elemental/Tide';
import { VoltEffect } from './Elemental/Volt';
import { ZephyrEffect } from './Elemental/Zephyr';
import { TerraEffect } from './Elemental/Terra';
import { MagmaEffect } from './Elemental/Magma';
import { VenomEffect } from './Elemental/Venom';
import { BlizzardEffect } from './Elemental/Blizzard';
// Bayangan (6)
import { UmbraEffect } from './Bayangan/Umbra';
import { NightmareEffect } from './Bayangan/Nightmare';
import { PhantomEffect } from './Bayangan/Phantom';
import { CrimsonEffect } from './Bayangan/Crimson';
import { MirageEffect } from './Bayangan/Mirage';
import { DemonEffect } from './Bayangan/Demon';
// Energi (6)
import { PlasmaEffect } from './Energi/Plasma';
import { PulseEffect } from './Energi/Pulse';
import { ReactorEffect } from './Energi/Reactor';
import { VitalisEffect } from './Energi/Vitalis';
import { GravityEffect } from './Energi/Gravity';
import { AetherEffect } from './Energi/Aether';
// Kreatif (5)
import { NekoEffect } from './Kreatif/Neko';
import { SeraphEffect } from './Kreatif/Seraph';
import { NimbusEffect } from './Kreatif/Nimbus';
import { ImpEffect } from './Kreatif/Imp';
import { ArcadeEffect } from './Kreatif/Arcade';

export interface OriasProfileEffectProps {
  /** Which theme entrance transition to play (synced 1:1 with the 40 Orias Skins) */
  effect: OriasProfileSkinId;
  /** Change this value to replay the entrance animation on demand */
  playKey?: number | string;
  /** Loop continuously (handy for catalog thumbnails; default false plays once cleanly on visit) */
  loop?: boolean;
  className?: string;
  testId?: string;
}

const AURA_COLORS: Record<OriasProfileSkinId, { glow: string; rim: string }> = {
  // Astral (8)
  'prism-orbit': { glow: '#5227CC', rim: '#FFD426' },
  'celestial-astrolabe': { glow: '#261768', rim: '#F5B800' },
  'arcane-rune': { glow: '#431BA8', rim: '#93D2FF' },
  'citrine-sunburst': { glow: '#EA580C', rim: '#FFD426' },
  'eclipse-halo': { glow: '#090417', rim: '#F59E0B' },
  'yin-yang': { glow: '#1A1429', rim: '#F8FAFC' },
  'chrono-hour': { glow: '#1E3A8A', rim: '#FBBF24' },
  'cosmic-nebula': { glow: '#7C3AED', rim: '#F472B6' },
  // Kristal (5)
  'crystal-crown': { glow: '#5227CC', rim: '#FFD426' },
  'frost-aurora': { glow: '#1D4ED8', rim: '#67E8F9' },
  'royal-laurel': { glow: '#431BA8', rim: '#FFD426' },
  'cyber-prism': { glow: '#0C4A6E', rim: '#38BDF8' },
  'amethyst-geode': { glow: '#5227CC', rim: '#A78BFA' },
  // Elemental (10)
  'botanical-wreath': { glow: '#065F46', rim: '#34D399' },
  'sakura-bloom': { glow: '#BE185D', rim: '#FBCFE8' },
  'inferno-blaze': { glow: '#BE123C', rim: '#FFD426' },
  'abyssal-tide': { glow: '#0369A1', rim: '#7DD3FC' },
  'thunder-volt': { glow: '#2E1065', rim: '#FFD426' },
  'zephyr-gale': { glow: '#0F766E', rim: '#99F6E4' },
  'terra-monolith': { glow: '#78350F', rim: '#34D399' },
  'magma-core': { glow: '#9A3412', rim: '#FDE047' },
  'venom-acid': { glow: '#365314', rim: '#A3E635' },
  'blizzard-snow': { glow: '#1D4ED8', rim: '#FFFFFF' },
  // Bayangan (6)
  'umbra-void': { glow: '#090714', rim: '#A78BFA' },
  'nightmare-thorn': { glow: '#4C0519', rim: '#FB7185' },
  'phantom-wisp': { glow: '#1E1B4B', rim: '#7DD3FC' },
  'crimson-blood': { glow: '#6B0724', rim: '#FDA4AF' },
  'mirage-prism': { glow: '#6D28D9', rim: '#38BDF8' },
  'demon-abyss': { glow: '#450A0A', rim: '#F97316' },
  // Energi (6)
  'plasma-arc': { glow: '#6B21A8', rim: '#22D3EE' },
  'sonic-pulse': { glow: '#312E81', rim: '#EC4899' },
  'nuclear-reactor': { glow: '#14532D', rim: '#4ADE80' },
  'vitalis-heal': { glow: '#047857', rim: '#FEF08A' },
  'gravity-well': { glow: '#090714', rim: '#FBBF24' },
  'aether-levitate': { glow: '#4338CA', rim: '#BAE6FD' },
  // Kreatif (5)
  'neko-crystal': { glow: '#7C3AED', rim: '#F9A8D4' },
  'angelic-wings': { glow: '#49A6F2', rim: '#FFFDF0' },
  'starlight-cloud': { glow: '#60A5FA', rim: '#FFD426' },
  'arcane-horns': { glow: '#4C1D95', rim: '#F472B6' },
  'pixel-arcade': { glow: '#431BA8', rim: '#38BDF8' },
};

function renderBespokeEffect(
  effect: OriasProfileSkinId,
  uid: string,
  loopCls: string
): ReactNode {
  switch (effect) {
    // Astral (8)
    case 'prism-orbit':
      return <OrbitEffect uid={uid} loopCls={loopCls} />;
    case 'celestial-astrolabe':
      return <AstrolabeEffect uid={uid} loopCls={loopCls} />;
    case 'arcane-rune':
      return <GrimoireEffect uid={uid} loopCls={loopCls} />;
    case 'citrine-sunburst':
      return <SolsticeEffect uid={uid} loopCls={loopCls} />;
    case 'eclipse-halo':
      return <EclipseEffect uid={uid} loopCls={loopCls} />;
    case 'yin-yang':
      return <YinYangEffect uid={uid} loopCls={loopCls} />;
    case 'chrono-hour':
      return <ChronoEffect uid={uid} loopCls={loopCls} />;
    case 'cosmic-nebula':
      return <CosmicEffect uid={uid} loopCls={loopCls} />;
    // Kristal (5)
    case 'crystal-crown':
      return <MonarchEffect uid={uid} loopCls={loopCls} />;
    case 'frost-aurora':
      return <GlacierEffect uid={uid} loopCls={loopCls} />;
    case 'royal-laurel':
      return <ChampionEffect uid={uid} loopCls={loopCls} />;
    case 'cyber-prism':
      return <VanguardEffect uid={uid} loopCls={loopCls} />;
    case 'amethyst-geode':
      return <GeodeEffect uid={uid} loopCls={loopCls} />;
    // Elemental (10)
    case 'botanical-wreath':
      return <SylvanEffect uid={uid} loopCls={loopCls} />;
    case 'sakura-bloom':
      return <SakuraEffect uid={uid} loopCls={loopCls} />;
    case 'inferno-blaze':
      return <IgnisEffect uid={uid} loopCls={loopCls} />;
    case 'abyssal-tide':
      return <TideEffect uid={uid} loopCls={loopCls} />;
    case 'thunder-volt':
      return <VoltEffect uid={uid} loopCls={loopCls} />;
    case 'zephyr-gale':
      return <ZephyrEffect uid={uid} loopCls={loopCls} />;
    case 'terra-monolith':
      return <TerraEffect uid={uid} loopCls={loopCls} />;
    case 'magma-core':
      return <MagmaEffect uid={uid} loopCls={loopCls} />;
    case 'venom-acid':
      return <VenomEffect uid={uid} loopCls={loopCls} />;
    case 'blizzard-snow':
      return <BlizzardEffect uid={uid} loopCls={loopCls} />;
    // Bayangan (6)
    case 'umbra-void':
      return <UmbraEffect uid={uid} loopCls={loopCls} />;
    case 'nightmare-thorn':
      return <NightmareEffect uid={uid} loopCls={loopCls} />;
    case 'phantom-wisp':
      return <PhantomEffect uid={uid} loopCls={loopCls} />;
    case 'crimson-blood':
      return <CrimsonEffect uid={uid} loopCls={loopCls} />;
    case 'mirage-prism':
      return <MirageEffect uid={uid} loopCls={loopCls} />;
    case 'demon-abyss':
      return <DemonEffect uid={uid} loopCls={loopCls} />;
    // Energi (6)
    case 'plasma-arc':
      return <PlasmaEffect uid={uid} loopCls={loopCls} />;
    case 'sonic-pulse':
      return <PulseEffect uid={uid} loopCls={loopCls} />;
    case 'nuclear-reactor':
      return <ReactorEffect uid={uid} loopCls={loopCls} />;
    case 'vitalis-heal':
      return <VitalisEffect uid={uid} loopCls={loopCls} />;
    case 'gravity-well':
      return <GravityEffect uid={uid} loopCls={loopCls} />;
    case 'aether-levitate':
      return <AetherEffect uid={uid} loopCls={loopCls} />;
    // Kreatif (5)
    case 'neko-crystal':
      return <NekoEffect uid={uid} loopCls={loopCls} />;
    case 'angelic-wings':
      return <SeraphEffect uid={uid} loopCls={loopCls} />;
    case 'starlight-cloud':
      return <NimbusEffect uid={uid} loopCls={loopCls} />;
    case 'arcane-horns':
      return <ImpEffect uid={uid} loopCls={loopCls} />;
    case 'pixel-arcade':
      return <ArcadeEffect uid={uid} loopCls={loopCls} />;
  }
}

/**
 * OriasProfileEffect — 40 Grand, Multi-Stage Profile Visit / Entrance Transition Spectacles.
 * Can be used completely independently from Border & Banner (ideal for unlockable/redeemable skin shops).
 */
export function OriasProfileEffect({
  effect,
  playKey = 0,
  loop = false,
  className = '',
  testId = `orias-profile-effect-${effect}`,
}: OriasProfileEffectProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const aura = AURA_COLORS[effect];
  const loopCls = loop ? 'orias-pe-loop' : '';

  return (
    <div
      key={`${effect}-${playKey}`}
      data-testid={testId}
      data-effect={effect}
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 z-30 overflow-hidden ${className}`}
    >
      {/* Stage 1A: Dramatic Impact Flash Veil */}
      <div
        className={`absolute inset-0 orias-pe-flash ${loopCls}`}
        style={{
          background: `radial-gradient(circle at 55% 38%, ${aura.rim}88 0%, ${aura.glow}52 48%, transparent 82%)`,
        }}
      />

      {/* Stage 1B: Glowing 4-Edge Elemental Aura Frame Wrapping the Entire Profile */}
      <div
        className={`absolute inset-0 rounded-[inherit] orias-pe-frame ${loopCls}`}
        style={{
          boxShadow: `inset 0 0 0 4px ${aura.rim}, inset 0 0 42px 6px ${aura.glow}88`,
        }}
      />

      {/* Stage 2 & 3: Bespoke Hero Centerpiece + 24+ Layered Animated Particles */}
      <svg
        viewBox="0 0 1000 540"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="w-full h-full block"
      >
        {renderBespokeEffect(effect, uid, loopCls)}
      </svg>
    </div>
  );
}
