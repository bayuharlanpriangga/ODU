import { useMemo, useState } from 'react';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasSearchBar } from '../../../Navigations/OriasSearchBar';
import { OriasTabs } from '../../../Tabs/OriasTabs';
import {
  BAZI_CARD_SHELL,
  BaziHankoSeal,
  BaziSparkle,
  useBaziInspectProps,
} from './shared';

export type OriasBaziShenShaTier = 'Inti' | 'Kunci' | 'Pendukung' | 'Referensi';
export type OriasBaziShenShaPolarity = 'Baik' | 'Netral' | 'Hati-hati';

export interface OriasBaziShenShaEntry {
  id: string;
  /** Hanzi title (e.g. `'天乙贵人'`, `'桃花'`) */
  hanzi: string;
  /** Short 2-char seal stamp (optional; defaults to first 2 chars of `hanzi`) */
  seal?: string;
  /** English/display star name (e.g. `'Heavenly Nobleman'`) */
  name: string;
  /** Pinyin romanization (e.g. `'Tian Yi Gui Ren'`) */
  pinyin?: string;
  /** Concise reading description */
  description: string;
  /** Pillar trigger note (e.g. `'Pilar: Hari, Jam · Batang Hari Ren (壬)'`) */
  source?: string;
  tier: OriasBaziShenShaTier;
  polarity: OriasBaziShenShaPolarity;
  interpretation?: OriasInterpretationItem;
}

export interface OriasBaziShenShaPanelProps {
  title?: string;
  stars: readonly OriasBaziShenShaEntry[];
  searchable?: boolean;
  filterable?: boolean;
  className?: string;
  testId?: string;
}

type TierFilter = 'all' | OriasBaziShenShaTier;

const POLARITY_CHIP: Record<
  OriasBaziShenShaPolarity,
  { bg: string; border: string; text: string }
> = {
  Baik: { bg: '#EFFDF7', border: '#A7E6CE', text: '#047857' },
  Netral: { bg: '#EFF8FF', border: '#B7DDFC', text: '#0A549E' },
  'Hati-hati': { bg: '#FFF2F6', border: '#F7C2D2', text: '#BE123C' },
};

function ShenShaStarTile({ star }: { star: OriasBaziShenShaEntry }) {
  const pol = POLARITY_CHIP[star.polarity];
  const sealText = star.seal ?? star.hanzi.slice(0, 2);

  const item: OriasInterpretationItem = star.interpretation ?? {
    id: `bazi-shensha-${star.id}`,
    eyebrow: `Shen Sha · ${star.tier} · ${star.polarity}`,
    badge: star.hanzi,
    title: `${star.name}${star.pinyin ? ` (${star.pinyin})` : ''}`,
    subtitle: star.source ?? `Bintang ${star.tier} · Sifat ${star.polarity}`,
    tone: 'prism',
    icon: (
      <BaziHankoSeal
        hanzi={sealText}
        crimson={star.tier === 'Inti'}
        sizeClass="w-12 h-12 rounded-[12px] text-sm"
      />
    ),
    keywords: [star.tier, star.polarity, star.hanzi],
    summary: star.description,
  };

  const { inspecting, props: inspectProps } = useBaziInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`bazi-shensha-${star.id}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white p-4 transition-all duration-150 space-y-2.5 ${
        inspecting
          ? 'cursor-pointer'
          : star.tier === 'Inti'
            ? 'border-[#D8C7FA]'
            : 'border-[#E6DFFA]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background:
                star.tier === 'Inti'
                  ? 'linear-gradient(155deg, #FFFFFF 0%, #F7F3FF 68%, #FFFDF4 100%)'
                  : 'linear-gradient(155deg, #FFFFFF 0%, #FAF9FF 100%)',
              boxShadow: BAZI_CARD_SHELL.subCardShadow,
            }
      }
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-3 min-w-0">
          <BaziHankoSeal
            hanzi={sealText}
            crimson={star.tier === 'Inti'}
            sizeClass="w-11 h-11 rounded-[12px] text-xs"
          />

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                translate="no"
                className="notranslate font-display text-sm font-extrabold text-[#1A1429]"
              >
                {star.name}
              </span>
              <span
                translate="no"
                className="notranslate font-mono text-[11px] font-bold text-[#6E678A]"
              >
                {star.hanzi}
              </span>
            </div>
            {star.pinyin && (
              <p
                translate="no"
                className="notranslate font-mono text-[10px] font-semibold text-[#8A84A3] mt-0.5"
              >
                {star.pinyin}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="rounded-full border border-[#E5DCFA] bg-[#F5F0FF] px-2 py-0.5 font-mono text-[9.5px] font-extrabold text-[#5227CC]">
            {star.tier}
          </span>
          <span
            className="rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-extrabold"
            style={{ background: pol.bg, borderColor: pol.border, color: pol.text }}
          >
            {star.polarity}
          </span>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#4C5268]">{star.description}</p>

      {star.source && (
        <p className="pt-2 border-t border-[#EFEAF9] font-mono text-[10px] font-semibold text-[#7A819A] truncate">
          {star.source}
        </p>
      )}
    </div>
  );
}

/**
 * OriasBaziShenShaPanel — Playful Celestial Destiny Lanterns & Stars Directory
 * Showcases BaZi Shen Sha stars with hanging Chinese paper lantern decorations,
 * OriasTabs (`track="none"`) tier filters, expandable OriasSearchBar, and Magic Inspection.
 */
export function OriasBaziShenShaPanel({
  title = 'Shen Sha (神煞)',
  stars,
  searchable = true,
  filterable = true,
  className = '',
  testId = 'orias-bazi-shensha-panel',
}: OriasBaziShenShaPanelProps) {
  const [tier, setTier] = useState<TierFilter>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const map: Record<OriasBaziShenShaTier, number> = {
      Inti: 0,
      Kunci: 0,
      Pendukung: 0,
      Referensi: 0,
    };
    for (const s of stars) map[s.tier] += 1;
    return map;
  }, [stars]);

  const visibleStars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stars.filter((s) => {
      if (tier !== 'all' && s.tier !== tier) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.hanzi.includes(q) ||
        (s.pinyin?.toLowerCase().includes(q) ?? false) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [stars, tier, query]);

  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: BAZI_CARD_SHELL.rim,
        boxShadow: BAZI_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-5 sm:p-6 space-y-4 text-[#1A1429]"
        style={{ background: BAZI_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Playful 3D Hanging Paper Lanterns & Peach Blossom Petals (桃花) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 680 100"
            fill="none"
            className="absolute top-0 left-0 h-[92px] w-full opacity-85 hidden lg:block"
            preserveAspectRatio="xMidYMin slice"
          >
            {/* Hanging Red-Gold Mini Paper Lantern */}
            <g transform="translate(206 0)">
              <line x1="16" y1="0" x2="16" y2="14" stroke="#D97706" strokeWidth="1.8" />
              <rect x="9" y="13" width="14" height="4" rx="2" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />
              <ellipse cx="16" cy="30" rx="14" ry="13" fill="#FFE4EC" stroke="#E11D48" strokeWidth="1.6" />
              <ellipse cx="16" cy="30" rx="6.5" ry="13" fill="none" stroke="#F4729B" strokeWidth="1.1" />
              <rect x="10" y="42" width="12" height="4" rx="2" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />
              <line x1="16" y1="46" x2="16" y2="56" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" />
            </g>

            {/* Cute 5-Petal Peach Blossom Flower (桃花) */}
            <g transform="translate(262 24)">
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="16"
                  cy="7"
                  rx="4.8"
                  ry="6.5"
                  transform={`rotate(${deg} 16 16)`}
                  fill="#FFEAF2"
                  stroke="#F4729B"
                  strokeWidth="1.25"
                />
              ))}
              <circle cx="16" cy="16" r="3.6" fill="#FFD426" stroke="#D97706" strokeWidth="1.1" />
            </g>

            <BaziSparkle cx={246} cy={18} r={4.2} />
            <BaziSparkle cx={304} cy={30} r={3.8} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        {/* Header + Controls */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            <span className="rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#5227CC]">
              {visibleStars.length} / {stars.length}
            </span>
          </div>

          {(filterable || searchable) && (
            <div className="flex flex-wrap items-center gap-2">
              {filterable && (
                <div className="overflow-x-auto orias-scroll-hidden">
                  <OriasTabs<TierFilter>
                    ariaLabel="Filter kategori Shen Sha"
                    value={tier}
                    onChange={(next) => setTier(next)}
                    track="none"
                    size="xs"
                    tabs={[
                      { id: 'all', label: `Semua (${stars.length})` },
                      { id: 'Inti', label: `Inti (${counts.Inti})` },
                      { id: 'Kunci', label: `Kunci (${counts.Kunci})` },
                      { id: 'Pendukung', label: `Pendukung (${counts.Pendukung})` },
                      { id: 'Referensi', label: `Referensi (${counts.Referensi})` },
                    ]}
                  />
                </div>
              )}

              {searchable && (
                <OriasSearchBar
                  value={query}
                  onChange={setQuery}
                  size="sm"
                  expandDirection="left"
                  expandedWidthClass="w-[196px] sm:w-[228px]"
                  placeholder="Cari bintang Shen Sha..."
                  ariaLabel="Filter Shen Sha"
                  openAriaLabel="Buka pencarian Shen Sha"
                  clearAriaLabel="Tutup pencarian Shen Sha"
                  testId={`${testId}-search`}
                />
              )}
            </div>
          )}
        </div>

        {visibleStars.length === 0 ? (
          <div className="relative z-10 rounded-[18px] border border-dashed border-[#D8CEFA] bg-white/80 py-8 px-4 text-center">
            <p className="text-xs font-semibold text-[#646B82]">
              Tidak ada bintang Shen Sha yang cocok dengan filter saat ini.
            </p>
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {visibleStars.map((star) => (
              <ShenShaStarTile key={star.id} star={star} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
