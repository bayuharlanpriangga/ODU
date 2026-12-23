import { useId, useMemo, useState } from 'react';
import {
  getZiWeiStarById,
  type OriasZiWeiSiHuaId,
} from '../../../../lib/catalogs/Metaphysics/ziWei';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { OriasZiWeiArtwork } from '../OriasZiWeiArtwork';
import {
  ZIWEI_CARD_SHELL,
  ZiWeiSparkle,
  resolveSiHuaTone,
  useZiWeiInspectProps,
} from './shared';

export interface OriasZiWeiDaXianEntry {
  id: string;
  /** Age range label (e.g. `'Usia 15–24'`) */
  ageLabel: string;
  /** Hanzi Stem-Branch (e.g. `'丙戌'`, `'丁亥'`) */
  stemBranchHanzi: string;
  /** Palace name for this 10-year luck cycle (e.g. `'Siblings'`) */
  palaceTitle: string;
  /** Major star names (or empty for `'Kosong'`) */
  stars: readonly string[];
  /** 12 Life Stage label (e.g. `'胎 · Tai'`) */
  lifeStage: string;
  /** Optional Si Hua active in this decade */
  siHua?: OriasZiWeiSiHuaId | string;
  /** Marks the currently active decade */
  isCurrent?: boolean;
  interpretation?: OriasInterpretationItem;
}

export interface OriasZiWeiDaXianBoardProps {
  title?: string;
  /** Direction & current age summary */
  subtitle?: string;
  /** Floating cloud badge label on top-right (e.g. `'Mulai Usia 5'`) */
  startAgeBadge?: string;
  /** Current subject age for progress bar & center dial readout (e.g. `21`) */
  currentAge?: number;
  /** Rotation direction around the 12-sector astrolabe dial (`'cw'` = 顺行, `'ccw'` = 逆行) */
  direction?: 'cw' | 'ccw';
  decades: readonly OriasZiWeiDaXianEntry[];
  className?: string;
  testId?: string;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildAnnularSectorPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngle: number,
  endAngle: number,
): string {
  const p1 = polarToCartesian(cx, cy, outerR, startAngle);
  const p2 = polarToCartesian(cx, cy, outerR, endAngle);
  const p3 = polarToCartesian(cx, cy, innerR, endAngle);
  const p4 = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

function parseAgeRangeNumbers(label: string): { start: number; end: number } | null {
  const m = label.match(/(\d+)\s*[–-]\s*(\d+)/);
  if (!m) return null;
  return { start: Number(m[1]), end: Number(m[2]) };
}

function buildDecadeInterpretation(decade: OriasZiWeiDaXianEntry): OriasInterpretationItem {
  const firstStar = decade.stars[0] ? getZiWeiStarById(decade.stars[0]) : undefined;
  return (
    decade.interpretation ?? {
      id: `ziwei-daxian-${decade.id}`,
      eyebrow: `Da Xian (大限) · ${decade.stemBranchHanzi}`,
      badge: decade.ageLabel,
      title: `${decade.ageLabel} — ${decade.palaceTitle}`,
      subtitle:
        decade.stars.length > 0
          ? `Bintang: ${decade.stars.join(', ')} · ${decade.lifeStage}`
          : `Istana Kosong · ${decade.lifeStage}`,
      tone: 'prism',
      icon: firstStar ? (
        <OriasZiWeiArtwork id={firstStar.id} size={56} showAura={false} showSparkles={false} />
      ) : undefined,
      keywords: [
        decade.ageLabel,
        decade.palaceTitle,
        decade.stemBranchHanzi,
        ...(decade.isCurrent ? ['Siklus Aktif'] : []),
      ],
      summary: `Siklus 10 tahunan ${decade.ageLabel} melintasi istana ${decade.palaceTitle} (${decade.stemBranchHanzi}) pada tahap ${decade.lifeStage}.`,
    }
  );
}

/**
 * OriasZiWeiDaXianBoard — Concept A: Imperial 12-Sector Astrolabe Fate Dial (大限星盘)
 * Replaces the flat 4×3 box list with an interactive 12-sector celestial dial showing
 * literal clockwise (顺行) / counter-clockwise (逆行) fortune rotation, golden age needle,
 * Si Hua rim gems, and a generous Spotlight panel with zero text truncation.
 */
export function OriasZiWeiDaXianBoard({
  title = 'Da Xian (大限) · Roda Astrolab 10 Tahunan',
  subtitle,
  startAgeBadge,
  currentAge,
  direction = 'ccw',
  decades,
  className = '',
  testId = 'orias-ziwei-da-xian',
}: OriasZiWeiDaXianBoardProps) {
  const uid = useId().replace(/:/g, '');
  const activeDecade = useMemo(
    () => decades.find((d) => d.isCurrent) ?? decades[0],
    [decades],
  );
  const [selectedId, setSelectedId] = useState<string>(activeDecade?.id ?? '');

  const selectedDecade =
    decades.find((d) => d.id === selectedId) ?? activeDecade ?? decades[0];
  const selectedIndex = Math.max(
    0,
    decades.findIndex((d) => d.id === selectedDecade?.id),
  );

  const spotlightItem = selectedDecade
    ? buildDecadeInterpretation(selectedDecade)
    : undefined;
  const { inspecting, props: spotlightInspectProps } =
    useZiWeiInspectProps(spotlightItem);

  const cx = 190;
  const cy = 190;
  const outerR = 166;
  const innerR = 82;
  const sectorSpan = 360 / Math.max(1, decades.length);

  // Compute exact mid-angle of each decade following CW (顺行) or CCW (逆行) progression from 12 o'clock
  const sectorGeoms = useMemo(() => {
    return decades.map((decade, idx) => {
      const centerAngle =
        direction === 'cw'
          ? (idx * sectorSpan) % 360
          : (360 - idx * sectorSpan) % 360;
      const startAngle = centerAngle - sectorSpan / 2 + 1.4;
      const endAngle = centerAngle + sectorSpan / 2 - 1.4;
      const path = buildAnnularSectorPath(cx, cy, innerR, outerR, startAngle, endAngle);
      const textPt = polarToCartesian(cx, cy, 126, centerAngle);
      const hanziPt = polarToCartesian(cx, cy, 102, centerAngle);
      const gemPt = polarToCartesian(cx, cy, outerR - 8, centerAngle);
      const shortAge = decade.ageLabel.replace(/^Usia\s*/i, '');
      return {
        decade,
        idx,
        centerAngle,
        path,
        textPt,
        hanziPt,
        gemPt,
        shortAge,
      };
    });
  }, [decades, direction, sectorSpan]);

  const activeGeom = sectorGeoms.find((g) => g.decade.isCurrent) ?? sectorGeoms[0];
  const needleTip = activeGeom
    ? polarToCartesian(cx, cy, innerR - 8, activeGeom.centerAngle)
    : { x: cx, y: cy - 64 };

  const selectedStars = selectedDecade?.stars ?? [];
  const primaryStar = selectedStars[0] ? getZiWeiStarById(selectedStars[0]) : undefined;
  const selectedSiHua = selectedDecade?.siHua
    ? resolveSiHuaTone(selectedDecade.siHua)
    : null;

  const parsedRange = selectedDecade
    ? parseAgeRangeNumbers(selectedDecade.ageLabel)
    : null;
  const progressYear =
    selectedDecade?.isCurrent &&
    currentAge !== undefined &&
    parsedRange &&
    currentAge >= parsedRange.start &&
    currentAge <= parsedRange.end
      ? currentAge - parsedRange.start + 1
      : null;

  const prismGradId = `orias-zw-dial-prism-${uid}`;
  const activeFillId = `orias-zw-dial-active-${uid}`;

  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ZIWEI_CARD_SHELL.rim,
        boxShadow: ZIWEI_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-5 sm:p-6 space-y-5 text-[#1A1429]"
        style={{ background: ZIWEI_CARD_SHELL.surface }}
      >
        {/* Header Row */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            {subtitle && (
              <p className="text-xs font-semibold text-[#646B82]">{subtitle}</p>
            )}
          </div>

          {startAgeBadge && (
            <div className="shrink-0">
              <OriasBadge tone="prism" size="sm" sparkle>
                <span translate="no" className="notranslate">
                  {startAgeBadge}
                </span>
              </OriasBadge>
            </div>
          )}
        </div>

        {/* Main Split: 12-Sector Astrolabe Dial (Left) + Decade Spotlight Panel (Right) */}
        <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-5 items-center">
          {/* LEFT: IMPERIAL 12-SECTOR ASTROLABE DIAL */}
          <div className="xl:col-span-6 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[390px] aspect-square flex items-center justify-center">
              <svg
                viewBox="0 0 380 380"
                fill="none"
                role="img"
                aria-label="Roda Astrolab 12 Dekade Da Xian"
                className="w-full h-full select-none overflow-visible"
              >
                <defs>
                  <linearGradient id={prismGradId} x1="24" y1="24" x2="356" y2="356" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6A3EE6" />
                    <stop offset="52%" stopColor="#49A6F2" />
                    <stop offset="100%" stopColor="#FFD426" />
                  </linearGradient>
                  <linearGradient id={activeFillId} x1="60" y1="40" x2="320" y2="320" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#EDE5FF" />
                    <stop offset="55%" stopColor="#E4F2FF" />
                    <stop offset="100%" stopColor="#FFF7D6" />
                  </linearGradient>
                </defs>

                {/* Sculpted Outer Celestial Dial Bezel + Soft Shadow Lip */}
                <circle cx={cx} cy={cy + 5} r="176" fill="#D4C7F8" opacity="0.45" />
                <circle cx={cx} cy={cy} r="176" fill="#FFFFFF" stroke={`url(#${prismGradId})`} strokeWidth="2.8" />
                <circle cx={cx} cy={cy} r="170" fill="none" stroke="#EFEAF9" strokeWidth="1.2" strokeDasharray="3 5" />

                {/* 12 Interactive Decade Sectors */}
                {sectorGeoms.map(({ decade, path, textPt, hanziPt, gemPt, shortAge }) => {
                  const isSel = decade.id === selectedDecade?.id;
                  const isCur = Boolean(decade.isCurrent);
                  const siHuaTone = decade.siHua ? resolveSiHuaTone(decade.siHua) : null;

                  const fill = isSel
                    ? `url(#${activeFillId})`
                    : isCur
                      ? '#F5F0FF'
                      : '#FAF9FF';
                  const stroke = isSel
                    ? '#5227CC'
                    : isCur
                      ? '#8B5CF6'
                      : '#E4DCFA';

                  return (
                    <g
                      key={decade.id}
                      data-testid={`ziwei-dial-sector-${decade.id}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedId(decade.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(decade.id);
                        }
                      }}
                      className="cursor-pointer transition-opacity hover:opacity-95 focus:outline-none"
                    >
                      <path
                        d={path}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isSel ? 2.4 : isCur ? 1.8 : 1.25}
                        strokeLinejoin="round"
                      />

                      {/* Age Range Label */}
                      <text
                        x={textPt.x}
                        y={textPt.y + 3.5}
                        textAnchor="middle"
                        fill={isSel || isCur ? '#5227CC' : '#1A1429'}
                        fontSize={isSel ? '10.5' : '9.8'}
                        fontWeight="800"
                        fontFamily="monospace"
                      >
                        {shortAge}
                      </text>

                      {/* Stem-Branch Hanzi */}
                      <text
                        x={hanziPt.x}
                        y={hanziPt.y + 3.5}
                        textAnchor="middle"
                        fill={isSel ? '#6D3AE6' : '#7A819A'}
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        {decade.stemBranchHanzi}
                      </text>

                      {/* Si Hua Rim Gem Pip */}
                      {siHuaTone && (
                        <circle
                          cx={gemPt.x}
                          cy={gemPt.y}
                          r="4.2"
                          fill={siHuaTone.bg}
                          stroke={siHuaTone.color}
                          strokeWidth="1.8"
                        />
                      )}

                      {/* Active Decade Star Marker */}
                      {isCur && (
                        <ZiWeiSparkle
                          cx={polarToCartesian(cx, cy, outerR + 4, activeGeom?.centerAngle ?? 0).x}
                          cy={polarToCartesian(cx, cy, outerR + 4, activeGeom?.centerAngle ?? 0).y}
                          r={6}
                        />
                      )}
                    </g>
                  );
                })}

                {/* Inner Orbital Direction Ring & Rotation Arrow */}
                <circle cx={cx} cy={cy} r="75" fill="#FFFFFF" stroke="#E5DCFA" strokeWidth="1.5" />
                <path
                  d={
                    direction === 'ccw'
                      ? 'M 218 128 A 66 66 0 0 0 162 128'
                      : 'M 162 128 A 66 66 0 0 1 218 128'
                  }
                  stroke="#D99B00"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                <polygon
                  points={
                    direction === 'ccw'
                      ? '160,128 168,123 166,133'
                      : '220,128 212,123 214,133'
                  }
                  fill="#D99B00"
                />

                {/* Golden Compass Needle Pointing to the Active Current Decade */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={needleTip.x}
                  y2={needleTip.y}
                  stroke="#FFD426"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  opacity="0.9"
                />
                <circle cx={needleTip.x} cy={needleTip.y} r="4.5" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" />

                {/* Center Imperial Hub */}
                <circle cx={cx} cy={cy + 2.5} r="54" fill="#D5C8FA" opacity="0.45" />
                <circle cx={cx} cy={cy} r="54" fill="#FAF8FF" stroke={`url(#${prismGradId})`} strokeWidth="2.2" />
                <text
                  x={cx}
                  y={cy - 14}
                  textAnchor="middle"
                  fill="#6E678A"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="monospace"
                >
                  大限 · {direction === 'ccw' ? '逆行 ↺' : '顺行 ↻'}
                </text>
                <text
                  x={cx}
                  y={cy + 9}
                  textAnchor="middle"
                  fill="#5227CC"
                  fontSize="19"
                  fontWeight="900"
                >
                  {currentAge !== undefined ? `Usia ${currentAge}` : activeDecade?.stemBranchHanzi ?? '大限'}
                </text>
                <text
                  x={cx}
                  y={cy + 26}
                  textAnchor="middle"
                  fill="#5A627A"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {activeDecade?.ageLabel ?? ''}
                </text>
              </svg>
            </div>
          </div>

          {/* RIGHT: ACTIVE / SELECTED DECADE IMPERIAL SPOTLIGHT PANEL */}
          {selectedDecade && (
            <div className="xl:col-span-6">
              <div
                {...spotlightInspectProps}
                data-testid="ziwei-daxian-spotlight"
                className={`relative rounded-[22px] transition-all duration-150 ${
                  inspecting ? 'cursor-pointer bg-white' : 'p-[2px]'
                }`}
                style={
                  inspecting
                    ? undefined
                    : {
                        background: selectedDecade.isCurrent
                          ? ZIWEI_CARD_SHELL.rim
                          : ZIWEI_CARD_SHELL.softRim,
                        boxShadow: selectedDecade.isCurrent
                          ? ZIWEI_CARD_SHELL.heroShadow
                          : ZIWEI_CARD_SHELL.innerShadow,
                      }
                }
              >
                {!inspecting && (
                  <div className="absolute -top-3.5 right-4 z-20">
                    <OriasBadge
                      tone={selectedDecade.isCurrent ? 'citrine' : 'prism'}
                      size="sm"
                      sparkle
                    >
                      {selectedDecade.isCurrent ? 'Aktif Sekarang' : `Babak ${selectedIndex + 1} / ${decades.length}`}
                    </OriasBadge>
                  </div>
                )}

                <div
                  className="relative rounded-[20px] p-5 sm:p-6 space-y-4 text-[#1A1429]"
                  style={{
                    background:
                      'linear-gradient(155deg, #FFFFFF 0%, #FAF7FF 52%, #F3F9FF 88%, #FFFDF5 100%)',
                  }}
                >
                  {/* Top Row: Large Star Artwork + Full Non-Truncated Palace Title */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="shrink-0 flex items-center justify-center">
                      {primaryStar ? (
                        <OriasZiWeiArtwork
                          id={primaryStar.id}
                          size={78}
                          showAura
                          showSparkles
                        />
                      ) : (
                        <div className="flex h-[74px] w-[74px] items-center justify-center rounded-full border-2 border-dashed border-[#D5C6FA] bg-[#F7F4FF] font-display text-xl font-extrabold text-[#7C5AF0]">
                          {selectedDecade.stemBranchHanzi}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          translate="no"
                          className="notranslate rounded-full bg-[#5227CC] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white"
                        >
                          {selectedDecade.ageLabel}
                        </span>
                        <span
                          translate="no"
                          className="notranslate rounded-full border border-[#DFD4FC] bg-[#F5F1FF] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#5227CC]"
                        >
                          {selectedDecade.stemBranchHanzi}
                        </span>
                      </div>

                      <h4 className="font-display text-xl sm:text-2xl font-extrabold text-[#1A1429] leading-snug">
                        {selectedDecade.palaceTitle}
                      </h4>

                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        {selectedStars.length > 0 ? (
                          selectedStars.map((starName) => (
                            <span
                              key={starName}
                              translate="no"
                              className="notranslate rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 text-xs font-bold text-[#4C1D95]"
                            >
                              ★ {starName}
                            </span>
                          ))
                        ) : (
                          <span className="rounded-full border border-dashed border-[#DFD5FA] bg-white px-2.5 py-0.5 text-xs italic font-semibold text-[#8A82A8]">
                            Istana Kosong (Resonansi Seberang)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Active Decade Progress Gauge (Only shown when viewing current age decade) */}
                  {progressYear !== null && (
                    <div className="rounded-[14px] border border-[#E6DFFA] bg-white/90 px-3.5 py-2.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-[#5227CC]">
                          Perjalanan Babak Aktif (Usia {currentAge})
                        </span>
                        <span translate="no" className="notranslate font-mono text-[#6E678A]">
                          Tahun ke-{progressYear} / 10
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-[#EFEAF9] overflow-hidden p-[2px]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, progressYear * 10)}%`,
                            background: ZIWEI_CARD_SHELL.rim,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Life Stage & Si Hua 2-Column Detail Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <div className="rounded-[15px] border border-[#E6DFFA] bg-white px-3.5 py-2.5">
                      <span className="block font-mono text-[9.5px] font-extrabold uppercase tracking-wider text-[#6E678A]">
                        12 Life Stage (长生十二神)
                      </span>
                      <p
                        translate="no"
                        className="notranslate mt-0.5 font-display text-sm font-extrabold text-[#1A1429]"
                      >
                        {selectedDecade.lifeStage}
                      </p>
                    </div>

                    <div
                      className="rounded-[15px] border px-3.5 py-2.5"
                      style={
                        selectedSiHua
                          ? {
                              backgroundColor: selectedSiHua.bg,
                              borderColor: selectedSiHua.border,
                            }
                          : {
                              backgroundColor: '#FFFFFF',
                              borderColor: '#E6DFFA',
                            }
                      }
                    >
                      <span
                        className="block font-mono text-[9.5px] font-extrabold uppercase tracking-wider"
                        style={{ color: selectedSiHua?.color ?? '#6E678A' }}
                      >
                        Transformasi Si Hua (四化)
                      </span>
                      <p
                        translate="no"
                        className="notranslate mt-0.5 font-display text-sm font-extrabold"
                        style={{ color: selectedSiHua?.color ?? '#7A819A' }}
                      >
                        {selectedSiHua
                          ? `${selectedSiHua.label} · ${selectedSiHua.hanzi}`
                          : 'Stabil · Tanpa Si Hua'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
