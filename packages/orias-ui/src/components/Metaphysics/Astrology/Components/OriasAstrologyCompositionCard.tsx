import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import {
  ASTROLOGY_CARD_SHELL,
  AstrologySparkle,
  useAstrologyInspectProps,
} from './shared';

export interface OriasAstrologyElementCounts {
  fire: number;
  earth: number;
  air: number;
  water: number;
}

export interface OriasAstrologyModalityCounts {
  cardinal: number;
  fixed: number;
  mutable: number;
}

export interface OriasAstrologyCompositionCardProps {
  title?: string;
  elements: OriasAstrologyElementCounts;
  modalities: OriasAstrologyModalityCounts;
  className?: string;
  testId?: string;
}

const ELEMENT_META = [
  {
    key: 'fire' as const,
    label: 'Fire',
    fill: 'linear-gradient(180deg, #FB7185 0%, #E11D48 100%)',
    softBg: '#FFF3F6',
    border: '#F7C6D4',
    text: '#BE123C',
    glyph: '🜂',
    desc: 'Dorongan aksi, keberanian, spontanitas, dan percikan antusiasme kreatif.',
  },
  {
    key: 'earth' as const,
    label: 'Earth',
    fill: 'linear-gradient(180deg, #34D399 0%, #059669 100%)',
    softBg: '#F1FDF8',
    border: '#B4ECD6',
    text: '#047857',
    glyph: '🜃',
    desc: 'Kestabilan praktis, ketekunan eksekusi, dan kemampuan mewujudkan hasil nyata.',
  },
  {
    key: 'air' as const,
    label: 'Air',
    fill: 'linear-gradient(180deg, #60B8FA 0%, #2563EB 100%)',
    softBg: '#F1F8FF',
    border: '#BFE0FD',
    text: '#0A549E',
    glyph: '🜁',
    desc: 'Kecerdasan analitis, fleksibilitas gagasan, dan konektivitas komunikasi.',
  },
  {
    key: 'water' as const,
    label: 'Water',
    fill: 'linear-gradient(180deg, #A78BFA 0%, #5227CC 100%)',
    softBg: '#F6F2FF',
    border: '#D7C9FA',
    text: '#5227CC',
    glyph: '🜄',
    desc: 'Kedalaman empati, radar intuisi batin, dan kepekaan terhadap nuansa emosi.',
  },
] as const;

const MODALITY_META = [
  {
    key: 'cardinal' as const,
    label: 'Cardinal',
    hint: 'Inisiator',
    bar: 'linear-gradient(90deg, #5227CC 0%, #8B5CF6 100%)',
    desc: 'Energi pembuka arah baru, cepat memulai momentum, dan memimpin inisiatif.',
  },
  {
    key: 'fixed' as const,
    label: 'Fixed',
    hint: 'Stabil',
    bar: 'linear-gradient(90deg, #2563EB 0%, #49A6F2 100%)',
    desc: 'Daya tahan tinggi, konsisten menjaga fokus, dan kokoh mempertahankan nilai.',
  },
  {
    key: 'mutable' as const,
    label: 'Mutable',
    hint: 'Adaptif',
    bar: 'linear-gradient(90deg, #F59E0B 0%, #FFD426 100%)',
    desc: 'Keluwesan beradaptasi, lincah merespons perubahan, dan terbuka pada sintesis baru.',
  },
] as const;

function ElementVialTile({
  el,
  count,
  pct,
  sharePct,
  isDominant,
}: {
  el: (typeof ELEMENT_META)[number];
  count: number;
  pct: number;
  sharePct: number;
  isDominant: boolean;
}) {
  const item: OriasInterpretationItem = {
    id: `comp-elem-${el.key}`,
    eyebrow: 'Elemental Balance',
    badge: `${count} Planet · ${sharePct}%`,
    title: `${el.label} Element`,
    subtitle: isDominant ? 'Elemen Dominan pada Chart' : 'Distribusi Elemen Chart',
    tone: 'prism',
    icon: (
      <span className="font-mono text-lg font-black" style={{ color: el.text }}>
        {el.glyph}
      </span>
    ),
    keywords: [el.label, `${sharePct}%`, isDominant ? 'Dominan' : 'Pendukung'],
    summary: el.desc,
  };
  const { inspecting, props: inspectProps } = useAstrologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      className={`relative flex flex-col items-center rounded-[18px] border-[1.5px] bg-white px-2 pt-3 pb-3 text-center transition-all duration-150 ${
        inspecting ? 'cursor-pointer' : ''
      }`}
      style={
        inspecting
          ? undefined
          : {
              borderColor: isDominant ? el.border : '#E8E2FA',
              background: isDominant ? el.softBg : '#FFFFFF',
              boxShadow: ASTROLOGY_CARD_SHELL.subCardShadow,
            }
      }
    >
      {isDominant && !inspecting && (
        <span aria-hidden="true" className="pointer-events-none absolute -top-2 right-1.5">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <AstrologySparkle cx={8} cy={8} r={6} />
          </svg>
        </span>
      )}

      <span
        translate="no"
        className="notranslate font-mono text-[10px] font-extrabold uppercase tracking-wider"
        style={{ color: el.text }}
      >
        {el.label}
      </span>

      {/* Vertical Glossy Candy Vial Tube */}
      <div className="my-2.5 relative h-14 w-6 rounded-full bg-[#F3F0FC] border border-[#E2DAFA] p-[2.5px] flex items-end overflow-hidden shadow-[inset_0_1.5px_3px_rgba(82,39,204,0.1)]">
        <div
          className="relative w-full rounded-full transition-all duration-300"
          style={{
            height: `${count > 0 ? Math.max(22, pct) : 0}%`,
            background: el.fill,
          }}
        >
          {count > 0 && (
            <span
              aria-hidden="true"
              className="absolute top-1.5 bottom-1.5 left-[2.5px] w-[2.5px] rounded-full bg-white/55"
            />
          )}
        </div>
      </div>

      <span className="font-display text-lg font-extrabold tabular-nums text-[#1A1429] leading-none">
        {count}
      </span>
      <span className="mt-0.5 font-mono text-[9.5px] font-bold text-[#7A819A] tabular-nums">
        {sharePct}%
      </span>
    </div>
  );
}

function ModalityPillTile({
  mod,
  count,
  pct,
}: {
  mod: (typeof MODALITY_META)[number];
  count: number;
  pct: number;
}) {
  const item: OriasInterpretationItem = {
    id: `comp-mod-${mod.key}`,
    eyebrow: 'Modality Rhythm',
    badge: `${count} Planet · ${pct}%`,
    title: `${mod.label} Modality`,
    subtitle: `${mod.hint} · ${pct}% Komposisi`,
    tone: 'prism',
    keywords: [mod.label, mod.hint, `${pct}%`],
    summary: mod.desc,
  };
  const { inspecting, props: inspectProps } = useAstrologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      className={`rounded-[16px] border-[1.5px] border-[#E7E0FA] bg-white px-3 py-2.5 space-y-1.5 transition-all duration-150 ${
        inspecting ? 'cursor-pointer' : 'shadow-[0_3px_0_rgba(218,208,246,0.65)]'
      }`}
    >
      <div className="flex items-baseline justify-between gap-1">
        <span
          translate="no"
          className="notranslate font-display text-xs font-extrabold text-[#1A1429]"
        >
          {mod.label}
        </span>
        <span className="font-display text-base font-extrabold tabular-nums text-[#5227CC]">
          {count}
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-[#F2EEFC] overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${pct}%`, background: mod.bar }}
        />
      </div>
      <p className="font-mono text-[9.5px] font-semibold text-[#7A819A]">
        {mod.hint} · {pct}%
      </p>
    </div>
  );
}

/**
 * OriasAstrologyCompositionCard — Playful Elemental Vials & Modality Candy Blocks
 * Visualizes Fire/Earth/Air/Water balance as glossy 3D pastel vials with automatic Dominant
 * highlight, paired with 3 tactile Cardinal/Fixed/Mutable proportion cards.
 */
export function OriasAstrologyCompositionCard({
  title = 'Komposisi',
  elements,
  modalities,
  className = '',
  testId = 'orias-astrology-composition-card',
}: OriasAstrologyCompositionCardProps) {
  const elemTotal = Math.max(
    1,
    elements.fire + elements.earth + elements.air + elements.water,
  );
  const maxElem = Math.max(
    elements.fire,
    elements.earth,
    elements.air,
    elements.water,
  );
  const modTotal = Math.max(
    1,
    modalities.cardinal + modalities.fixed + modalities.mutable,
  );

  return (
    <article
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ASTROLOGY_CARD_SHELL.rim,
        boxShadow: ASTROLOGY_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] h-full p-5 sm:p-6 space-y-5 text-[#1A1429]"
        style={{ background: ASTROLOGY_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: 4 Elemental Alchemy Charms (Flame · Crystal Leaf · Wind Swirl · Water Drop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 420 260"
            fill="none"
            className="absolute inset-0 h-full w-full opacity-75"
            preserveAspectRatio="none"
          >
            {/* Top-left subtle rose Flame teardrop */}
            <path
              d="M 142 18 C 146 25 151 28 151 34 A 9 9 0 1 1 133 34 C 133 28 138 25 142 18 Z"
              fill="#FFE4EC"
              stroke="#F4729B"
              strokeWidth="1.25"
            />
            <path
              d="M 142 27 C 144 30 145.5 32 145.5 34 A 3.5 3.5 0 1 1 138.5 34 C 138.5 32 140 30 142 27 Z"
              fill="#FFF4F7"
            />

            {/* Top-center mint Earth crystal leaf */}
            <g transform="translate(182 14)">
              <path
                d="M 10 2 L 18 12 L 10 22 L 2 12 Z"
                fill="#E3FCEF"
                stroke="#34C08A"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <line x1="10" y1="5" x2="10" y2="19" stroke="#34C08A" strokeWidth="1" opacity="0.6" />
            </g>

            {/* Top-center-right sky Air wind swirl */}
            <g transform="translate(218 16)">
              <path
                d="M 2 10 H 18 C 22 10 22 4 18 4 C 15.5 4 14.5 6 15.5 7.5"
                stroke="#5AB2F8"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              <path
                d="M 5 15 H 22 C 25.5 15 25.5 20 22 20 C 20 20 19 18.4 20 17.2"
                stroke="#8AC9FA"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
            </g>

            {/* Bottom-right glossy lavender Water droplet */}
            <g transform="translate(384 220)">
              <path
                d="M 12 2 C 12 2 21 12.5 21 18.5 A 9 9 0 1 1 3 18.5 C 3 12.5 12 2 12 2 Z"
                fill="#EDE6FF"
                stroke="#8B6BF2"
                strokeWidth="1.25"
              />
              <path
                d="M 8.5 17 A 4 4 0 0 0 12 21"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>

            {/* Bottom-left subtle alchemical triangle watermark */}
            <polygon
              points="18,246 34,218 50,246"
              fill="#FFF8DF"
              stroke="#E6C24A"
              strokeWidth="1.2"
              strokeLinejoin="round"
              opacity="0.7"
            />
          </svg>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
          <span className="rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]">
            4 Elemen · 3 Modalitas
          </span>
        </div>

        {/* 4 Glossy 3D Elemental Potion Vials */}
        <div className="relative z-10 grid grid-cols-4 gap-3">
          {ELEMENT_META.map((el) => {
            const count = elements[el.key];
            const pct = Math.min(100, Math.round((count / Math.max(1, maxElem)) * 100));
            const sharePct = Math.round((count / elemTotal) * 100);
            const isDominant = count > 0 && count === maxElem;
            return (
              <ElementVialTile
                key={el.key}
                el={el}
                count={count}
                pct={pct}
                sharePct={sharePct}
                isDominant={isDominant}
              />
            );
          })}
        </div>

        {/* 3 Tactile 3D Modality Pill Blocks */}
        <div className="relative z-10 grid grid-cols-3 gap-3">
          {MODALITY_META.map((mod) => {
            const count = modalities[mod.key];
            const pct = Math.round((count / modTotal) * 100);
            return <ModalityPillTile key={mod.key} mod={mod} count={count} pct={pct} />;
          })}
        </div>
      </div>
    </article>
  );
}
