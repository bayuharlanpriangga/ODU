import type { CSSProperties, ReactNode } from 'react';
import { OriasNameSkin } from '../NameSkin/OriasNameSkin';
import type { OriasAvatarFrameId } from '../../../lib/catalogs/Skins/avatarFrames';
import type { BubbleThemeSpec } from './shared';
// Astral (8)
import { OrbitBubbleArt, OrbitBubbleSpec } from './Astral/Orbit';
import { AstrolabeBubbleArt, AstrolabeBubbleSpec } from './Astral/Astrolabe';
import { GrimoireBubbleArt, GrimoireBubbleSpec } from './Astral/Grimoire';
import { SolsticeBubbleArt, SolsticeBubbleSpec } from './Astral/Solstice';
import { EclipseBubbleArt, EclipseBubbleSpec } from './Astral/Eclipse';
import { YinYangBubbleArt, YinYangBubbleSpec } from './Astral/YinYang';
import { ChronoBubbleArt, ChronoBubbleSpec } from './Astral/Chrono';
import { CosmicBubbleArt, CosmicBubbleSpec } from './Astral/Cosmic';
// Kristal (5)
import { MonarchBubbleArt, MonarchBubbleSpec } from './Crystal/Monarch';
import { GlacierBubbleArt, GlacierBubbleSpec } from './Crystal/Glacier';
import { ChampionBubbleArt, ChampionBubbleSpec } from './Crystal/Champion';
import { VanguardBubbleArt, VanguardBubbleSpec } from './Crystal/Vanguard';
import { GeodeBubbleArt, GeodeBubbleSpec } from './Crystal/Geode';
// Elemental (10)
import { SylvanBubbleArt, SylvanBubbleSpec } from './Elemental/Sylvan';
import { SakuraBubbleArt, SakuraBubbleSpec } from './Elemental/Sakura';
import { IgnisBubbleArt, IgnisBubbleSpec } from './Elemental/Ignis';
import { TideBubbleArt, TideBubbleSpec } from './Elemental/Tide';
import { VoltBubbleArt, VoltBubbleSpec } from './Elemental/Volt';
import { ZephyrBubbleArt, ZephyrBubbleSpec } from './Elemental/Zephyr';
import { TerraBubbleArt, TerraBubbleSpec } from './Elemental/Terra';
import { MagmaBubbleArt, MagmaBubbleSpec } from './Elemental/Magma';
import { VenomBubbleArt, VenomBubbleSpec } from './Elemental/Venom';
import { BlizzardBubbleArt, BlizzardBubbleSpec } from './Elemental/Blizzard';
// Bayangan (6)
import { UmbraBubbleArt, UmbraBubbleSpec } from './Shadow/Umbra';
import { NightmareBubbleArt, NightmareBubbleSpec } from './Shadow/Nightmare';
import { PhantomBubbleArt, PhantomBubbleSpec } from './Shadow/Phantom';
import { CrimsonBubbleArt, CrimsonBubbleSpec } from './Shadow/Crimson';
import { MirageBubbleArt, MirageBubbleSpec } from './Shadow/Mirage';
import { DemonBubbleArt, DemonBubbleSpec } from './Shadow/Demon';
// Energi (6)
import { PlasmaBubbleArt, PlasmaBubbleSpec } from './Energy/Plasma';
import { PulseBubbleArt, PulseBubbleSpec } from './Energy/Pulse';
import { ReactorBubbleArt, ReactorBubbleSpec } from './Energy/Reactor';
import { VitalisBubbleArt, VitalisBubbleSpec } from './Energy/Vitalis';
import { GravityBubbleArt, GravityBubbleSpec } from './Energy/Gravity';
import { AetherBubbleArt, AetherBubbleSpec } from './Energy/Aether';
// Kreatif (5)
import { NekoBubbleArt, NekoBubbleSpec } from './Creative/Neko';
import { SeraphBubbleArt, SeraphBubbleSpec } from './Creative/Seraph';
import { NimbusBubbleArt, NimbusBubbleSpec } from './Creative/Nimbus';
import { ImpBubbleArt, ImpBubbleSpec } from './Creative/Imp';
import { ArcadeBubbleArt, ArcadeBubbleSpec } from './Creative/Arcade';

export type OriasChatBubbleSkinId = OriasAvatarFrameId;

export interface OriasChatBubbleSkinProps {
  /** Theme skin matching the Orias Border & Banner themes (`'none'` renders clean default Orias bubble) */
  skin?: OriasChatBubbleSkinId | 'none';
  /** Message alignment (`'left'` incoming, `'right'` outgoing) */
  align?: 'left' | 'right';
  /** Optional sender display name above the message */
  sender?: string;
  /** Apply the matching OriasNameSkin nameplate to the sender label (default true) */
  styledSender?: boolean;
  /** Optional compact timestamp below the bubble */
  timestamp?: string;
  /** Enable grand 60fps sheen, aura pulse, particles & ambient ornament animations (default true) */
  animated?: boolean;
  children: ReactNode;
  className?: string;
  testId?: string;
}

const BUBBLE_SPECS: Record<OriasChatBubbleSkinId, BubbleThemeSpec> = {
  // Astral (8)
  'prism-orbit': OrbitBubbleSpec,
  'celestial-astrolabe': AstrolabeBubbleSpec,
  'arcane-rune': GrimoireBubbleSpec,
  'citrine-sunburst': SolsticeBubbleSpec,
  'eclipse-halo': EclipseBubbleSpec,
  'yin-yang': YinYangBubbleSpec,
  'chrono-hour': ChronoBubbleSpec,
  'cosmic-nebula': CosmicBubbleSpec,
  // Kristal (5)
  'crystal-crown': MonarchBubbleSpec,
  'frost-aurora': GlacierBubbleSpec,
  'royal-laurel': ChampionBubbleSpec,
  'cyber-prism': VanguardBubbleSpec,
  'amethyst-geode': GeodeBubbleSpec,
  // Elemental (10)
  'botanical-wreath': SylvanBubbleSpec,
  'sakura-bloom': SakuraBubbleSpec,
  'inferno-blaze': IgnisBubbleSpec,
  'abyssal-tide': TideBubbleSpec,
  'thunder-volt': VoltBubbleSpec,
  'zephyr-gale': ZephyrBubbleSpec,
  'terra-monolith': TerraBubbleSpec,
  'magma-core': MagmaBubbleSpec,
  'venom-acid': VenomBubbleSpec,
  'blizzard-snow': BlizzardBubbleSpec,
  // Bayangan (6)
  'umbra-void': UmbraBubbleSpec,
  'nightmare-thorn': NightmareBubbleSpec,
  'phantom-wisp': PhantomBubbleSpec,
  'crimson-blood': CrimsonBubbleSpec,
  'mirage-prism': MirageBubbleSpec,
  'demon-abyss': DemonBubbleSpec,
  // Energi (6)
  'plasma-arc': PlasmaBubbleSpec,
  'sonic-pulse': PulseBubbleSpec,
  'nuclear-reactor': ReactorBubbleSpec,
  'vitalis-heal': VitalisBubbleSpec,
  'gravity-well': GravityBubbleSpec,
  'aether-levitate': AetherBubbleSpec,
  // Kreatif (5)
  'neko-crystal': NekoBubbleSpec,
  'angelic-wings': SeraphBubbleSpec,
  'starlight-cloud': NimbusBubbleSpec,
  'arcane-horns': ImpBubbleSpec,
  'pixel-arcade': ArcadeBubbleSpec,
};

function BubbleGrandFrameArt({
  skin,
  animated,
}: {
  skin: OriasChatBubbleSkinId;
  animated: boolean;
}) {
  switch (skin) {
    // Astral (8)
    case 'prism-orbit':
      return <OrbitBubbleArt animated={animated} />;
    case 'celestial-astrolabe':
      return <AstrolabeBubbleArt animated={animated} />;
    case 'arcane-rune':
      return <GrimoireBubbleArt animated={animated} />;
    case 'citrine-sunburst':
      return <SolsticeBubbleArt animated={animated} />;
    case 'eclipse-halo':
      return <EclipseBubbleArt animated={animated} />;
    case 'yin-yang':
      return <YinYangBubbleArt animated={animated} />;
    case 'chrono-hour':
      return <ChronoBubbleArt animated={animated} />;
    case 'cosmic-nebula':
      return <CosmicBubbleArt animated={animated} />;
    // Kristal (5)
    case 'crystal-crown':
      return <MonarchBubbleArt animated={animated} />;
    case 'frost-aurora':
      return <GlacierBubbleArt animated={animated} />;
    case 'royal-laurel':
      return <ChampionBubbleArt animated={animated} />;
    case 'cyber-prism':
      return <VanguardBubbleArt animated={animated} />;
    case 'amethyst-geode':
      return <GeodeBubbleArt animated={animated} />;
    // Elemental (10)
    case 'botanical-wreath':
      return <SylvanBubbleArt animated={animated} />;
    case 'sakura-bloom':
      return <SakuraBubbleArt animated={animated} />;
    case 'inferno-blaze':
      return <IgnisBubbleArt animated={animated} />;
    case 'abyssal-tide':
      return <TideBubbleArt animated={animated} />;
    case 'thunder-volt':
      return <VoltBubbleArt animated={animated} />;
    case 'zephyr-gale':
      return <ZephyrBubbleArt animated={animated} />;
    case 'terra-monolith':
      return <TerraBubbleArt animated={animated} />;
    case 'magma-core':
      return <MagmaBubbleArt animated={animated} />;
    case 'venom-acid':
      return <VenomBubbleArt animated={animated} />;
    case 'blizzard-snow':
      return <BlizzardBubbleArt animated={animated} />;
    // Bayangan (6)
    case 'umbra-void':
      return <UmbraBubbleArt animated={animated} />;
    case 'nightmare-thorn':
      return <NightmareBubbleArt animated={animated} />;
    case 'phantom-wisp':
      return <PhantomBubbleArt animated={animated} />;
    case 'crimson-blood':
      return <CrimsonBubbleArt animated={animated} />;
    case 'mirage-prism':
      return <MirageBubbleArt animated={animated} />;
    case 'demon-abyss':
      return <DemonBubbleArt animated={animated} />;
    // Energi (6)
    case 'plasma-arc':
      return <PlasmaBubbleArt animated={animated} />;
    case 'sonic-pulse':
      return <PulseBubbleArt animated={animated} />;
    case 'nuclear-reactor':
      return <ReactorBubbleArt animated={animated} />;
    case 'vitalis-heal':
      return <VitalisBubbleArt animated={animated} />;
    case 'gravity-well':
      return <GravityBubbleArt animated={animated} />;
    case 'aether-levitate':
      return <AetherBubbleArt animated={animated} />;
    // Kreatif (5)
    case 'neko-crystal':
      return <NekoBubbleArt animated={animated} />;
    case 'angelic-wings':
      return <SeraphBubbleArt animated={animated} />;
    case 'starlight-cloud':
      return <NimbusBubbleArt animated={animated} />;
    case 'arcane-horns':
      return <ImpBubbleArt animated={animated} />;
    case 'pixel-arcade':
      return <ArcadeBubbleArt animated={animated} />;
  }
}

/**
 * Rich thematic ambient effects flowing inside the bubble behind the message text.
 */
function BubbleInternalFx({
  skin,
  spec,
  radiusClass,
  animated,
}: {
  skin: OriasChatBubbleSkinId;
  spec: BubbleThemeSpec;
  radiusClass: string;
  animated: boolean;
}) {
  return (
    <>
      {/* Inner ornate architectural hairline frame */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[4px] ${radiusClass}`}
        style={{
          border: spec.dashedInner
            ? `1px dashed ${spec.innerBorder}`
            : `1px solid ${spec.innerBorder}`,
        }}
      />

      {/* Sweeping diagonal crystal light sheen */}
      {animated && (
        <span
          aria-hidden="true"
          className="orias-bubble-sheen pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
          style={{
            background: `linear-gradient(90deg, transparent, ${spec.sheenColor}, transparent)`,
          }}
        />
      )}

      {/* Surging animated dual ocean wave layers for Tide */}
      {skin === 'abyssal-tide' && (
        <>
          <svg
            viewBox="0 0 220 26"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-0 left-0 w-[118%] h-5 opacity-40 z-10 ${
              animated ? 'orias-skin-wave' : ''
            }`}
          >
            <path
              d="M0 12C28 2 56 22 88 11C120 2 152 22 184 11C200 6 212 9 220 12V26H0V12Z"
              fill="#38BDF8"
            />
          </svg>
          <svg
            viewBox="0 0 220 22"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-0 left-0 w-[118%] h-3.5 opacity-35 z-10 ${
              animated ? 'orias-skin-wave' : ''
            }`}
            style={{ animationDelay: '-1.8s' }}
          >
            <path
              d="M0 10C30 18 62 2 96 10C130 18 164 2 198 10C208 13 215 12 220 10V22H0V10Z"
              fill="#5EEAD4"
            />
          </svg>
        </>
      )}

      {/* Flowing aurora borealis ribbon for Frost Aurora */}
      {skin === 'frost-aurora' && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-5 opacity-45 z-10 ${
            animated ? 'orias-skin-wave' : ''
          }`}
          style={{
            background:
              'linear-gradient(90deg, rgba(56,189,248,0.45), rgba(45,212,191,0.42), rgba(129,140,248,0.45), rgba(56,189,248,0.45))',
            filter: 'blur(5px)',
          }}
        />
      )}

      {/* Holographic scanline sweep for Cyber Prism & Pixel Arcade */}
      {(skin === 'cyber-prism' || skin === 'pixel-arcade') && animated && (
        <span
          aria-hidden="true"
          className="orias-skin-scanline pointer-events-none absolute inset-x-0 top-0 h-4 z-10"
          style={{
            background:
              skin === 'cyber-prism'
                ? 'linear-gradient(180deg, transparent, rgba(34,211,238,0.42), transparent)'
                : 'linear-gradient(180deg, transparent, rgba(236,72,153,0.34), transparent)',
          }}
        />
      )}

      {/* Rising blazing fire embers for Inferno Blaze */}
      {skin === 'inferno-blaze' && animated && (
        <>
          <span aria-hidden="true" className="orias-bubble-ember pointer-events-none absolute bottom-1.5 left-[18%] w-1.5 h-1.5 rounded-full bg-[#FEF08A] z-10" />
          <span aria-hidden="true" className="orias-bubble-ember pointer-events-none absolute bottom-2 left-[46%] w-1.5 h-1.5 rounded-full bg-[#FB923C] z-10" style={{ animationDelay: '650ms' }} />
          <span aria-hidden="true" className="orias-bubble-ember pointer-events-none absolute bottom-1.5 right-[28%] w-2 h-2 rounded-full bg-[#FDE047] z-10" style={{ animationDelay: '1300ms' }} />
          <span aria-hidden="true" className="orias-bubble-ember pointer-events-none absolute bottom-2 right-[12%] w-1 h-1 rounded-full bg-[#F97316] z-10" style={{ animationDelay: '1800ms' }} />
        </>
      )}

      {/* Fluttering falling petals for Sakura Bloom */}
      {skin === 'sakura-bloom' && animated && (
        <>
          <span aria-hidden="true" className="orias-skin-petal pointer-events-none absolute top-0 left-[22%] w-2.5 h-1.5 rounded-full bg-[#F472B6]/80 z-10" />
          <span aria-hidden="true" className="orias-skin-petal pointer-events-none absolute top-0 left-[58%] w-2 h-1.5 rounded-full bg-[#F9A8D4]/90 z-10" style={{ animationDelay: '1100ms' }} />
          <span aria-hidden="true" className="orias-skin-petal pointer-events-none absolute top-0 right-[18%] w-2 h-2 rounded-full bg-[#F472B6]/70 z-10" style={{ animationDelay: '2200ms' }} />
        </>
      )}

      {/* Rising bioluminescent bubbles / forest fireflies */}
      {(skin === 'abyssal-tide' || skin === 'botanical-wreath' || skin === 'arcane-rune') && animated && (
        <>
          <span
            aria-hidden="true"
            className="orias-bubble-ember pointer-events-none absolute bottom-2 left-[24%] w-1.5 h-1.5 rounded-full z-10"
            style={{ backgroundColor: spec.sparkA, boxShadow: `0 0 8px ${spec.sparkA}` }}
          />
          <span
            aria-hidden="true"
            className="orias-bubble-ember pointer-events-none absolute bottom-2 right-[22%] w-1.5 h-1.5 rounded-full z-10"
            style={{ backgroundColor: spec.sparkB, boxShadow: `0 0 8px ${spec.sparkB}`, animationDelay: '1150ms' }}
          />
        </>
      )}

      {/* Ambient twinkling starlight motes on every themed bubble */}
      {animated && (
        <>
          <span
            aria-hidden="true"
            className="orias-skin-twinkle pointer-events-none absolute top-2 left-3 w-1.5 h-1.5 rounded-full z-10"
            style={{ backgroundColor: spec.sparkA, boxShadow: `0 0 8px ${spec.sparkA}` }}
          />
          <span
            aria-hidden="true"
            className="orias-skin-twinkle pointer-events-none absolute top-2.5 right-5 w-1.5 h-1.5 rounded-full z-10"
            style={{ backgroundColor: spec.sparkB, boxShadow: `0 0 8px ${spec.sparkB}`, animationDelay: '850ms' }}
          />
          <span
            aria-hidden="true"
            className="orias-skin-twinkle pointer-events-none absolute bottom-2.5 right-3 w-1 h-1 rounded-full z-10"
            style={{ backgroundColor: spec.sparkA, boxShadow: `0 0 6px ${spec.sparkA}`, animationDelay: '1650ms' }}
          />
        </>
      )}
    </>
  );
}

/**
 * OriasChatBubbleSkin — 20 Grand Handcrafted Magical Chat Message Bubble Frames.
 * Multi-layered pulsing aura, flowing dual-rim metallic/prism border, internal animated FX,
 * and architectural multi-corner SVG ornaments synced 1:1 with all 20 Orias skin themes.
 */
export function OriasChatBubbleSkin({
  skin = 'prism-orbit',
  align = 'left',
  sender,
  styledSender = true,
  timestamp,
  animated = true,
  children,
  className = '',
  testId = 'orias-chat-bubble-skin',
}: OriasChatBubbleSkinProps) {
  const isRight = align === 'right';

  if (!skin || skin === 'none') {
    return (
      <div
        data-testid={testId}
        data-skin="none"
        className={`inline-flex flex-col max-w-full ${isRight ? 'items-end' : 'items-start'} ${className}`}
      >
        {sender && (
          <span className="font-display text-xs font-extrabold text-[#1A1429] mb-1 px-1">
            {sender}
          </span>
        )}
        <div
          className={`px-4 py-2.5 text-[13px] leading-relaxed ${
            isRight
              ? 'rounded-[20px] rounded-br-[6px] bg-[#5227CC] text-white'
              : 'rounded-[20px] rounded-bl-[6px] bg-[#F6F8FD] border border-[#DCE5F5] text-[#1A1429]'
          }`}
        >
          {children}
        </div>
        {timestamp && (
          <span className="font-mono text-[10px] font-medium text-[#94A3B8] mt-1 px-1">
            {timestamp}
          </span>
        )}
      </div>
    );
  }

  const spec = BUBBLE_SPECS[skin];
  const radiusClass = spec.pixel
    ? isRight
      ? 'rounded-[9px] rounded-br-[2px]'
      : 'rounded-[9px] rounded-bl-[2px]'
    : isRight
      ? 'rounded-[22px] rounded-br-[6px]'
      : 'rounded-[22px] rounded-bl-[6px]';

  const bubbleStyle: CSSProperties = {
    border: '2px solid transparent',
    backgroundImage: `${spec.surfaceBg}, ${spec.rimGradient}`,
    backgroundOrigin: 'border-box',
    backgroundClip: 'padding-box, border-box',
    color: spec.text,
    boxShadow: spec.shadow,
    isolation: spec.invertText ? 'isolate' : undefined,
  };

  return (
    <div
      data-testid={testId}
      data-skin={skin}
      className={`inline-flex flex-col max-w-full ${isRight ? 'items-end' : 'items-start'} ${className}`}
    >
      {sender && (
        <div className="mb-2 px-1">
          {styledSender ? (
            <OriasNameSkin skin={skin} size="sm" animated={animated} showOrnament={false}>
              {sender}
            </OriasNameSkin>
          ) : (
            <span className="font-display text-xs font-extrabold text-[#1A1429]">
              {sender}
            </span>
          )}
        </div>
      )}

      <div
        className={`relative inline-block max-w-full mt-2 ${
          skin === 'angelic-wings' ? 'mx-4' : 'mx-1'
        }`}
      >
        {/* Layer 1: Radiant Outer Pulsing Aura Glow */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1.5 blur-md ${radiusClass} ${
            animated ? 'orias-skin-aura-pulse' : 'opacity-65'
          }`}
          style={{ background: spec.auraGradient }}
        />

        {/* Layer 2: Multi-Corner Architectural Theme Ornaments */}
        <BubbleGrandFrameArt skin={skin} animated={animated} />

        {/* Layer 3: Sculpted Dual-Rim Glowing Bubble Body */}
        <div
          className={`relative z-10 px-4.5 py-3.5 text-[13px] leading-relaxed overflow-hidden ${radiusClass} ${
            spec.pixel ? 'font-mono text-[12px]' : ''
          } ${animated && !spec.invertText ? 'orias-skin-border-flow' : ''}`}
          style={bubbleStyle}
        >
          <BubbleInternalFx
            skin={skin}
            spec={spec}
            radiusClass={radiusClass}
            animated={animated}
          />

          <div
            className="relative z-20 break-words font-medium"
            style={
              spec.invertText
                ? { color: '#FFFFFF', mixBlendMode: 'difference' }
                : undefined
            }
          >
            {children}
          </div>
        </div>
      </div>

      {timestamp && (
        <span
          className="font-mono text-[10px] font-semibold mt-1.5 px-1.5"
          style={{ color: spec.dark ? '#64748B' : spec.metaText }}
        >
          {timestamp}
        </span>
      )}
    </div>
  );
}
