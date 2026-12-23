import type { OriasBaziElement } from '../../../../lib/catalogs/Metaphysics/bazi';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import {
  BAZI_CARD_SHELL,
  BAZI_WU_XING_TONES,
  BaziHankoSeal,
  BaziSparkle,
  useBaziInspectProps,
} from './shared';

export type OriasBaziElementStatus = 'favorable' | 'unfavorable' | 'neutral';

export interface OriasBaziWuXingItem {
  element: OriasBaziElement;
  /** Percentage 0–100 */
  percent: number;
  /** Mapped Ten God group for this Day Master (e.g. `'Resource'`, `'Output'`) */
  tenGodGroup?: string;
  /** Useful / Unfavorable / Neutral indicator */
  status?: OriasBaziElementStatus;
  interpretation?: OriasInterpretationItem;
}

export interface OriasBaziWuXingCardProps {
  title?: string;
  /** 5 Wu Xing element entries (Wood, Fire, Earth, Metal, Water) */
  elements: readonly OriasBaziWuXingItem[];
  /** Optional Day Master element badge highlight */
  dayMasterElement?: OriasBaziElement;
  className?: string;
  testId?: string;
}

// Authentic clockwise Generating Cycle (相生) pentagon vertices: Wood → Fire → Earth → Metal → Water
const PENTAGON_NODES: readonly {
  element: OriasBaziElement;
  x: number;
  y: number;
}[] = [
  { element: 'fire', x: 170, y: 46 },
  { element: 'earth', x: 274, y: 120 },
  { element: 'metal', x: 234, y: 234 },
  { element: 'water', x: 106, y: 234 },
  { element: 'wood', x: 66, y: 120 },
];

const CONTROLLING_STAR_EDGES: readonly [number, number][] = [
  [0, 2], // Fire controls Metal
  [2, 4], // Metal controls Wood
  [4, 1], // Wood controls Earth
  [1, 3], // Earth controls Water
  [3, 0], // Water controls Fire
];

function WuXingStampTile({
  entry,
  isDominant,
  isDayMaster,
}: {
  entry: OriasBaziWuXingItem;
  isDominant: boolean;
  isDayMaster: boolean;
}) {
  const tone = BAZI_WU_XING_TONES[entry.element];
  const statusLabel =
    entry.status === 'favorable'
      ? 'Mendukung'
      : entry.status === 'unfavorable'
        ? 'Kurang Cocok'
        : 'Netral';

  const item: OriasInterpretationItem = entry.interpretation ?? {
    id: `bazi-wuxing-${entry.element}`,
    eyebrow: `Wu Xing · 五行 (${tone.hanzi})`,
    badge: `${entry.percent}% · ${statusLabel}`,
    title: `${tone.label} (${tone.hanzi})`,
    subtitle: [
      entry.tenGodGroup ? `Grup ${entry.tenGodGroup}` : null,
      isDayMaster ? 'Day Master Element' : null,
      isDominant ? 'Elemen Dominan' : null,
    ]
      .filter(Boolean)
      .join(' · ') || 'Keseimbangan Lima Elemen',
    tone: 'prism',
    icon: <BaziHankoSeal hanzi={tone.hanzi} element={entry.element} sizeClass="w-11 h-11 rounded-[12px] text-lg" />,
    keywords: [tone.label, `${entry.percent}%`, statusLabel],
    summary: `Elemen ${tone.label} (${tone.hanzi}) mencakup ${entry.percent}% kekuatan chart${entry.tenGodGroup ? ` dan berperan sebagai grup ${entry.tenGodGroup}` : ''}. Status keseimbangan: ${statusLabel}.`,
  };

  const { inspecting, props: inspectProps } = useBaziInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`bazi-wuxing-tile-${entry.element}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white px-3.5 py-2.5 flex items-center justify-between gap-3 transition-all duration-150 ${
        inspecting ? 'cursor-pointer' : ''
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: isDominant
                ? `linear-gradient(145deg, #FFFFFF 0%, ${tone.softBg} 100%)`
                : '#FFFFFF',
              borderColor: isDominant ? tone.stroke : '#E6DFFA',
              boxShadow: BAZI_CARD_SHELL.subCardShadow,
            }
      }
    >
      <div className="flex items-center gap-3 min-w-0">
        <BaziHankoSeal
          hanzi={tone.hanzi}
          element={entry.element}
          sizeClass="w-10 h-10 rounded-[12px] text-base"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              translate="no"
              className="notranslate font-display text-sm font-extrabold text-[#1A1429]"
            >
              {tone.label}
            </span>
            {isDayMaster && (
              <span className="rounded-full bg-[#5227CC] px-2 py-0.5 font-mono text-[9px] font-extrabold text-white">
                DM
              </span>
            )}
            {entry.tenGodGroup && (
              <span
                translate="no"
                className="notranslate rounded-full border border-[#E5DCFA] bg-[#F6F2FF] px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#5227CC]"
              >
                {entry.tenGodGroup}
              </span>
            )}
          </div>

          <div className="mt-1 flex items-center gap-1.5">
            {entry.status === 'favorable' ? (
              <span className="rounded-full border border-[#A7E6CE] bg-[#EFFDF7] px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#047857]">
                + Mendukung
              </span>
            ) : entry.status === 'unfavorable' ? (
              <span className="rounded-full border border-[#F7C2D2] bg-[#FFF2F6] px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#BE123C]">
                − Kurang Cocok
              </span>
            ) : (
              <span className="font-mono text-[9.5px] font-semibold text-[#7A819A]">
                Seimbang
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Tactile Proportional Radial Ring Readout (No long horizontal bars!) */}
      <div className="relative shrink-0 flex items-center justify-center w-12 h-12">
        <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="none" stroke="#EFEAF9" strokeWidth="4.5" />
          <circle
            cx="24"
            cy="24"
            r="19"
            fill="none"
            stroke={tone.stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={`${((Math.min(100, Math.max(0, entry.percent)) / 100) * 119.4).toFixed(1)} 119.4`}
            transform="rotate(-90 24 24)"
          />
        </svg>
        <span
          translate="no"
          className="notranslate absolute font-mono text-[11px] font-black tabular-nums text-[#1A1429]"
        >
          {entry.percent}%
        </span>
      </div>
    </div>
  );
}

/**
 * OriasBaziWuXingCard — Reinvented Five-Element Generating Cycle Pentagon & Radial Stamp System
 * Replaces generic horizontal bars with an interactive Wu Xing Generating (相生) & Controlling (相克)
 * pentagon cycle orb diagram paired with proportional radial-ring elemental stamp tiles.
 */
export function OriasBaziWuXingCard({
  title = 'Lima Elemen (Wu Xing · 五行)',
  elements,
  dayMasterElement,
  className = '',
  testId = 'orias-bazi-wuxing-card',
}: OriasBaziWuXingCardProps) {
  const byElement = new Map(elements.map((e) => [e.element, e]));
  const maxPct = Math.max(...elements.map((e) => e.percent), 1);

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
        className="relative rounded-[24px] p-5 sm:p-6 space-y-5 text-[#1A1429]"
        style={{ background: BAZI_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Bagua Octagon Halo & Elemental Corner Marks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 640 120"
            fill="none"
            className="absolute top-0 right-0 h-[100px] w-[320px] opacity-75"
          >
            {/* Subtle Bagua Trigram Accent Top-Right */}
            <g transform="translate(530 16)">
              <rect x="0" y="0" width="32" height="4" rx="2" fill="#C9B6FA" />
              <rect x="0" y="8" width="13" height="4" rx="2" fill="#93D2FF" />
              <rect x="19" y="8" width="13" height="4" rx="2" fill="#93D2FF" />
              <rect x="0" y="16" width="32" height="4" rx="2" fill="#E9CA68" />
            </g>
            <BaziSparkle cx={512} cy={24} r={4.4} />
          </svg>
        </div>

        {/* Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
          <span
            translate="no"
            className="notranslate rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]"
          >
            相生 Generating · 相克 Controlling
          </span>
        </div>

        {/* Two-Column Stage: Left = Sculpted Wu Xing Cycle Pentagon, Right = 5 Radial Stamp Tiles */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Wu Xing Pentagon Cycle Mandala */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-[22px] border-[1.5px] border-[#E7E0FA] bg-white/90 p-3 shadow-[0_3.5px_0_rgba(218,208,246,0.65)]">
            <svg
              viewBox="0 0 340 290"
              fill="none"
              className="w-full max-w-[330px] h-auto select-none"
              role="img"
              aria-label="Diagram siklus lima elemen Wu Xing"
            >
              {/* Outer Generating Cycle Ring (相生) */}
              <circle
                cx="170"
                cy="150"
                r="104"
                stroke="#D8CBFA"
                strokeWidth="2.4"
                strokeDasharray="6 6"
              />

              {/* Inner Controlling Cycle Star (相克) */}
              {CONTROLLING_STAR_EDGES.map(([a, b]) => (
                <line
                  key={`${a}-${b}`}
                  x1={PENTAGON_NODES[a].x}
                  y1={PENTAGON_NODES[a].y}
                  x2={PENTAGON_NODES[b].x}
                  y2={PENTAGON_NODES[b].y}
                  stroke="#E8E1FA"
                  strokeWidth="1.4"
                  strokeDasharray="3 5"
                />
              ))}

              {/* Center Wu Xing Seal */}
              <circle cx="170" cy="150" r="24" fill="#FAF8FF" stroke="#CFC0F8" strokeWidth="1.8" />
              <text
                x="170"
                y="155"
                textAnchor="middle"
                fill="#5227CC"
                fontSize="13"
                fontWeight="800"
                fontFamily="serif"
              >
                五行
              </text>

              {/* 5 Proportional 3D Elemental Orbs */}
              {PENTAGON_NODES.map((node) => {
                const entry = byElement.get(node.element);
                const pct = entry?.percent ?? 0;
                const tone = BAZI_WU_XING_TONES[node.element];
                const isDominant = pct > 0 && pct === maxPct;
                const r = Math.round(25 + (pct / Math.max(1, maxPct)) * 12);
                const circ = 2 * Math.PI * (r + 4.5);
                const dash = ((Math.min(100, pct) / 100) * circ).toFixed(1);

                return (
                  <g key={node.element}>
                    {/* 3D Bottom Cushion Shadow */}
                    <circle cx={node.x} cy={node.y + 4} r={r} fill={tone.stroke} opacity="0.22" />
                    {/* Outer Proportional Arc Ring */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={r + 4.5}
                      fill="none"
                      stroke="#F1ECFC"
                      strokeWidth="3.2"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={r + 4.5}
                      fill="none"
                      stroke={tone.stroke}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeDasharray={`${dash} ${circ.toFixed(1)}`}
                      transform={`rotate(-90 ${node.x} ${node.y})`}
                    />
                    {/* Glossy Orb Face */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={r}
                      fill={tone.softBg}
                      stroke={tone.stroke}
                      strokeWidth={isDominant ? '2.6' : '2'}
                    />
                    {/* White Jelly Specular Arc */}
                    <path
                      d={`M ${(node.x - r * 0.45).toFixed(1)} ${(node.y - r * 0.48).toFixed(1)} A ${(r * 0.7).toFixed(1)} ${(r * 0.7).toFixed(1)} 0 0 1 ${(node.x + r * 0.35).toFixed(1)} ${(node.y - r * 0.56).toFixed(1)}`}
                      stroke="#FFFFFF"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      opacity="0.9"
                    />
                    {/* Hanzi + Percentage */}
                    <text
                      x={node.x}
                      y={node.y - 1}
                      textAnchor="middle"
                      fill={tone.deep}
                      fontSize={isDominant ? '17' : '14'}
                      fontWeight="800"
                      fontFamily="serif"
                    >
                      {tone.hanzi}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 13}
                      textAnchor="middle"
                      fill={tone.stroke}
                      fontSize="10.5"
                      fontWeight="800"
                      fontFamily="monospace"
                    >
                      {pct}%
                    </text>

                    {/* Useful (+) or Caution (-) Floating Badge Pip */}
                    {entry?.status === 'favorable' && (
                      <g transform={`translate(${node.x + r - 4} ${node.y - r + 2})`}>
                        <circle cx="0" cy="0" r="8" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
                        <text x="0" y="3.5" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">
                          +
                        </text>
                      </g>
                    )}
                    {entry?.status === 'unfavorable' && (
                      <g transform={`translate(${node.x + r - 4} ${node.y - r + 2})`}>
                        <circle cx="0" cy="0" r="8" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2" />
                        <text x="0" y="3.5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">
                          −
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
            <p className="font-mono text-[10px] font-semibold text-[#7A819A] text-center">
              Ukuran bola mengikuti proporsi · + Mendukung · − Kurang Cocok
            </p>
          </div>

          {/* 5 Radial Stamp Tiles */}
          <div className="lg:col-span-7 space-y-2.5">
            {elements.map((entry) => (
              <WuXingStampTile
                key={entry.element}
                entry={entry}
                isDominant={entry.percent > 0 && entry.percent === maxPct}
                isDayMaster={dayMasterElement === entry.element}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
