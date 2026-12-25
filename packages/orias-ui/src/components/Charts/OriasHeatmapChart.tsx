import { useMemo, useState } from 'react';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { getOriasHeatmapCellStyle } from '../../lib/utils/Charts/stat';
import {
  OriasChartEmpty,
  OriasChartStage,
  OriasChartTelemetryRail,
} from './OriasChartPrimitives';

export interface OriasHeatmapChartProps {
  /** Variable labels for both rows and columns */
  variables: readonly string[];
  /** Symmetric correlation matrix with values in [-1, 1] */
  matrix: readonly (readonly number[])[];
  /** `'full'` (complete grid) or `'lower'` (SPSS/JASP lower-triangle without duplicates) */
  mode?: 'full' | 'lower';
  /** `'tiles'` (3D elevation-relief crystal monoliths) or `'gems'` (3D crystal spheres in carved wells) */
  cellShape?: 'tiles' | 'gems';
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

/**
 * OriasHeatmapChart — True 3D Elevation Relief Crystal Board (Physical 3D Height = |r|)
 * - In `tiles` mode, strong correlations physically rise tall (7px 3D extruded prism stack)
 *   above weak/recessed tiles, with a magnetic 3D proximity wave lifting row/column neighbors
 * - In `gems` mode, glossy 3D crystal orbs nestle inside recessed carved porcelain wells
 * - Zero harsh black borders, zero generic AI helper text; auto-surfaces strongest pairs
 */
export function OriasHeatmapChart({
  variables,
  matrix,
  mode = 'full',
  cellShape = 'tiles',
  ariaLabel = 'Matriks korelasi heatmap kristal Orias',
  className = '',
  testId = 'orias-heatmap-chart',
}: OriasHeatmapChartProps) {
  const [hovered, setHovered] = useState<{ row: number; col: number } | null>(null);

  const extremes = useMemo(() => {
    let bestPos: { a: string; b: string; r: number } | null = null;
    let bestNeg: { a: string; b: string; r: number } | null = null;
    for (let r = 0; r < variables.length; r++) {
      for (let c = 0; c < r; c++) {
        const val = matrix[r]?.[c];
        if (!Number.isFinite(val)) continue;
        if (val > 0 && (!bestPos || val > bestPos.r)) {
          bestPos = { a: variables[r], b: variables[c], r: val };
        }
        if (val < 0 && (!bestNeg || val < bestNeg.r)) {
          bestNeg = { a: variables[r], b: variables[c], r: val };
        }
      }
    }
    return { bestPos, bestNeg };
  }, [variables, matrix]);

  if (variables.length === 0 || matrix.length === 0) {
    return (
      <OriasChartEmpty
        testId={testId}
        title="Matriks Korelasi Kosong"
        message="Belum ada matriks korelasi untuk ditampilkan."
        className={className}
      />
    );
  }

  const activeVal =
    hovered !== null ? matrix[hovered.row]?.[hovered.col] ?? 0 : null;
  const activeStyle =
    activeVal !== null ? getOriasHeatmapCellStyle(activeVal) : null;

  const railItems =
    hovered !== null && activeVal !== null && activeStyle
      ? [
          {
            id: 'pair',
            label: 'Pasangan',
            value: `${variables[hovered.row]} × ${variables[hovered.col]}`,
            dotColor: '#7C5AF0',
            accentColor: '#5227CC',
          },
          {
            id: 'rval',
            label: 'r',
            value: activeVal >= 0 ? `+${activeVal.toFixed(2)}` : activeVal.toFixed(2),
            dotColor: activeVal >= 0 ? '#6E42EE' : '#49A6F2',
            accentColor: activeVal >= 0 ? '#5227CC' : '#0A549E',
          },
          {
            id: 'strength',
            label: 'Kekuatan',
            value:
              hovered.row === hovered.col
                ? 'Identitas Diagonal'
                : activeStyle.strengthLabel,
            dotColor: '#FFD426',
            accentColor: '#1A1429',
          },
        ]
      : [
          ...(extremes.bestPos
            ? [
                {
                  id: 'pos',
                  label: 'Terkuat +',
                  value: `${extremes.bestPos.a} × ${extremes.bestPos.b} (+${extremes.bestPos.r.toFixed(2)})`,
                  dotColor: '#6E42EE',
                  accentColor: '#5227CC',
                },
              ]
            : []),
          ...(extremes.bestNeg
            ? [
                {
                  id: 'neg',
                  label: 'Terkuat −',
                  value: `${extremes.bestNeg.a} × ${extremes.bestNeg.b} (${extremes.bestNeg.r.toFixed(2)})`,
                  dotColor: '#49A6F2',
                  accentColor: '#0A549E',
                },
              ]
            : []),
        ];

  return (
    <div data-testid={testId} className={`space-y-3.5 ${className}`}>
      {/* Unified Live Insight Telemetry Rail + Diverging Crystal Scale */}
      <OriasChartTelemetryRail
        items={railItems}
        trailing={
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono text-[11px] font-bold text-[#0A549E]">−1,0</span>
            <div
              aria-hidden="true"
              className="h-2.5 w-32 sm:w-40 rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.65)]"
              style={{
                background:
                  'linear-gradient(90deg, #0A549E 0%, #49A6F2 26%, #F7F8FC 50%, #8E70F5 74%, #5227CC 100%)',
                border: '1px solid rgba(182, 194, 226, 0.65)',
              }}
            />
            <span className="font-mono text-[11px] font-bold text-[#5227CC]">+1,0</span>
          </div>
        }
      />

      {/* Main 3D Elevation Relief Crystal Board */}
      <OriasChartStage compact>
        <OriasScrollArea
          orientation="horizontal"
          surface="inset"
          edgeInset={8}
          depKey={variables.length}
          viewportClassName="p-3 sm:p-4"
        >
          <div
            role="grid"
            aria-label={ariaLabel}
            className="inline-grid gap-2.5 min-w-[470px] w-full"
            style={{
              gridTemplateColumns: `minmax(102px, 1.15fr) repeat(${variables.length}, minmax(62px, 1fr))`,
            }}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Top-Left Corner Emblem */}
            <div className="flex items-end justify-end pr-2.5 pb-1.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7A849E]">
                Pearson r
              </span>
            </div>

            {/* Column Variable Headers */}
            {variables.map((v, colIdx) => {
              const isColActive = hovered?.col === colIdx;
              return (
                <div
                  key={`col-${v}`}
                  className={`flex items-end justify-center pb-1.5 text-center font-display text-[11px] sm:text-xs font-bold transition-colors ${
                    isColActive ? 'text-[#5227CC]' : 'text-[#1A1429]'
                  }`}
                >
                  {v}
                </div>
              );
            })}

            {/* Matrix Rows */}
            {variables.map((rowVar, rowIdx) => {
              const isRowActive = hovered?.row === rowIdx;
              return (
                <div key={`row-wrap-${rowVar}`} className="contents">
                  {/* Row Variable Label */}
                  <div
                    className={`flex items-center justify-end pr-2.5 text-right font-display text-[11px] sm:text-xs font-bold transition-colors ${
                      isRowActive ? 'text-[#5227CC]' : 'text-[#1A1429]'
                    }`}
                  >
                    {rowVar}
                  </div>

                  {/* 3D Elevation Relief Crystal Monolith Tiles / Recessed Carved Wells with Crystal Orbs */}
                  {variables.map((colVar, colIdx) => {
                    const isUpperHidden = mode === 'lower' && colIdx > rowIdx;
                    if (isUpperHidden) {
                      return (
                        <div
                          key={`${rowIdx}-${colIdx}`}
                          aria-hidden="true"
                          className="h-13 sm:h-15 rounded-[14px] bg-white/35 border border-[#E9EEF8]"
                        />
                      );
                    }

                    const raw = matrix[rowIdx]?.[colIdx] ?? 0;
                    const val = Math.max(-1, Math.min(1, raw));
                    const absVal = Math.abs(val);
                    const isDiag = rowIdx === colIdx;
                    const style = getOriasHeatmapCellStyle(val);
                    const isHoveredCell =
                      hovered?.row === rowIdx && hovered?.col === colIdx;
                    const isCrosshair =
                      hovered !== null &&
                      (hovered.row === rowIdx || hovered.col === colIdx);

                    // True 3D relief height scales directly with |r|!
                    const baseElevation = isDiag
                      ? 5
                      : absVal >= 0.75
                        ? 7
                        : absVal >= 0.45
                          ? 4.5
                          : absVal >= 0.2
                            ? 2.5
                            : 1;
                    const liveLift = isHoveredCell
                      ? baseElevation + 4.5
                      : isCrosshair
                        ? baseElevation + 1.5
                        : baseElevation;

                    // Extruded 3D side-wall color matching tile polarity
                    const wallColor = isDiag
                      ? '#D6A415'
                      : val >= 0.75
                        ? '#3B1899'
                        : val >= 0.45
                          ? '#6643D9'
                          : val >= 0.18
                            ? '#C1B0F5'
                            : val <= -0.75
                              ? '#073B70'
                              : val <= -0.45
                                ? '#2378C8'
                                : val <= -0.18
                                  ? '#8DC7F4'
                                  : '#D2DAEB';

                    const gemDiameter = Math.round(
                      Math.max(0.5, Math.min(1, 0.36 + absVal * 0.64)) * 46
                    );

                    return (
                      <button
                        key={`${rowIdx}-${colIdx}`}
                        type="button"
                        onMouseEnter={() => setHovered({ row: rowIdx, col: colIdx })}
                        onFocus={() => setHovered({ row: rowIdx, col: colIdx })}
                        aria-label={`Korelasi ${rowVar} dengan ${colVar}: ${val.toFixed(2)} (${style.strengthLabel})`}
                        className={`orias-heatmap-3d-tile relative h-13 sm:h-15 rounded-[14px] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7C5AF0] ${
                          cellShape === 'gems' ? 'orias-heatmap-3d-well' : ''
                        } ${
                          isHoveredCell
                            ? 'z-20'
                            : isCrosshair
                              ? 'z-10 opacity-100'
                              : hovered !== null
                                ? 'opacity-65'
                                : 'opacity-100'
                        }`}
                        style={
                          cellShape === 'tiles'
                            ? {
                                background: isDiag
                                  ? 'linear-gradient(145deg, #FFFCE4 0%, #FFE47A 100%)'
                                  : style.bg,
                                border: `1.4px solid ${
                                  isHoveredCell
                                    ? '#FFFFFF'
                                    : isDiag
                                      ? 'rgba(235, 192, 46, 0.7)'
                                      : 'rgba(255, 255, 255, 0.58)'
                                }`,
                                transform: `translateY(${-liveLift}px) scale(${isHoveredCell ? 1.07 : 1})`,
                                boxShadow: isHoveredCell
                                  ? `0 ${liveLift}px 0 -0.5px ${wallColor}, 0 0 0 2px #7C5AF0, 0 ${liveLift + 14}px 24px -8px rgba(82, 39, 204, 0.44), inset 0 2px 1px rgba(255,255,255,0.72)`
                                  : `0 ${liveLift}px 0 -0.5px ${wallColor}, 0 ${liveLift + 6}px 14px -8px rgba(82, 39, 204, ${0.14 + absVal * 0.2}), inset 0 2px 1px rgba(255,255,255,0.58)`,
                              }
                            : {
                                background: isCrosshair
                                  ? 'linear-gradient(180deg, rgba(242, 238, 255, 0.84) 0%, rgba(232, 245, 255, 0.84) 100%)'
                                  : 'linear-gradient(180deg, rgba(244, 246, 252, 0.82) 0%, rgba(255, 255, 255, 0.92) 100%)',
                                border: `1.25px solid ${
                                  isHoveredCell
                                    ? 'rgba(124, 90, 240, 0.6)'
                                    : 'rgba(216, 226, 246, 0.88)'
                                }`,
                              }
                        }
                      >
                        {cellShape === 'gems' ? (
                          <span
                            className="relative inline-flex items-center justify-center rounded-full font-mono text-[11px] font-bold tabular-nums transition-transform duration-200"
                            style={{
                              width: `${gemDiameter}px`,
                              height: `${gemDiameter}px`,
                              transform: isHoveredCell
                                ? 'translateY(-4px) scale(1.12)'
                                : isCrosshair
                                  ? 'translateY(-1.5px)'
                                  : 'none',
                              background: isDiag
                                ? 'radial-gradient(circle at 30% 24%, #FFFFFF 0%, #FFF3B0 30%, #FFD426 88%, #D99B00 100%)'
                                : val >= 0
                                  ? `radial-gradient(circle at 30% 24%, rgba(255,255,255,0.96) 0%, ${val >= 0.45 ? '#9B80FA' : '#EFEAFE'} 36%, ${val >= 0.75 ? '#5227CC' : '#C7B4FA'} 88%, ${val >= 0.75 ? '#35148C' : '#9F88F2'} 100%)`
                                  : `radial-gradient(circle at 30% 24%, rgba(255,255,255,0.96) 0%, ${val <= -0.45 ? '#74C0FF' : '#E5F4FF'} 36%, ${val <= -0.75 ? '#0A549E' : '#93D2FF'} 88%, ${val <= -0.75 ? '#063363' : '#58A8EB'} 100%)`,
                              color: isDiag ? '#7A5B00' : style.text,
                              border: '1.35px solid rgba(255,255,255,0.88)',
                              boxShadow: isHoveredCell
                                ? '0 10px 20px -4px rgba(82, 39, 204, 0.48), inset 0 -5px 9px rgba(26, 20, 41, 0.16)'
                                : '0 5px 12px -4px rgba(82, 39, 204, 0.28), inset 0 -3px 6px rgba(26, 20, 41, 0.12)',
                            }}
                          >
                            {val.toFixed(2)}
                          </span>
                        ) : (
                          <>
                            {/* Diagonal Refractive Crystal Gloss Across Tile */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-2 top-1 h-[3px] rounded-full bg-white/62"
                            />
                            <span
                              className="font-mono text-xs font-extrabold tabular-nums"
                              style={{ color: isDiag ? '#7A5B00' : style.text }}
                            >
                              {val.toFixed(2)}
                            </span>
                          </>
                        )}

                        {/* Citrine Corner Sparkle on Strong Non-Diagonal Correlations */}
                        {!isDiag && style.isStrong && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0.5 right-1 text-[10px] text-[#FFD426] drop-shadow-[0_1px_4px_rgba(82,39,204,0.55)]"
                          >
                            ✦
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </OriasScrollArea>
      </OriasChartStage>
    </div>
  );
}
