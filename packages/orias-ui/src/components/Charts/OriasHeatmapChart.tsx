import { useState } from 'react';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { getOriasHeatmapCellStyle } from '../../lib/utils/Charts/stat';

export interface OriasHeatmapChartProps {
  /** Variable labels for both rows and columns */
  variables: readonly string[];
  /** Symmetric correlation matrix with values in [-1, 1] */
  matrix: readonly (readonly number[])[];
  /** `'full'` (complete grid) or `'lower'` (SPSS/JASP lower-triangle without duplicates) */
  mode?: 'full' | 'lower';
  /** `'tiles'` (beveled 3D crystal tiles) or `'gems'` (proportional crystal orbs) */
  cellShape?: 'tiles' | 'gems';
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

/**
 * OriasHeatmapChart — Crystal Rune Correlation Matrix (-1.0 to +1.0)
 * Diverging Orias 4-color crystal palette (Biru Ice negative <-> Putih Perak neutral
 * <-> Ungu Royal positive) with sparkling Citrine corner glints on strong correlations!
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

  if (variables.length === 0 || matrix.length === 0) {
    return (
      <div
        data-testid={testId}
        className={`rounded-[16px] border border-dashed border-[#CBD5E1] bg-[#F8FAFF] p-8 text-center text-sm text-[#545A6E] ${className}`}
      >
        Belum ada matriks korelasi untuk ditampilkan.
      </div>
    );
  }

  const activeVal =
    hovered !== null ? matrix[hovered.row]?.[hovered.col] ?? 0 : null;
  const activeStyle =
    activeVal !== null ? getOriasHeatmapCellStyle(activeVal) : null;

  return (
    <div data-testid={testId} className={`space-y-4 ${className}`}>
      {/* Diverging 4-Color Orias Correlation Scale Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[11px] font-bold text-[#0A549E]">−1,0</span>
          <div
            aria-hidden="true"
            className="h-2.5 w-36 sm:w-44 rounded-full border border-[#D4DBE6]"
            style={{
              background:
                'linear-gradient(90deg, #0A549E 0%, #49A6F2 26%, #F7F8FC 50%, #8E70F5 74%, #5227CC 100%)',
            }}
          />
          <span className="font-mono text-[11px] font-bold text-[#5227CC]">+1,0</span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#545A6E]">
          <span className="text-[#E5B800]">✦</span>
          <span>Korelasi kuat (|r| ≥ 0,75)</span>
        </span>
      </div>

      {/* Main Matrix Stage */}
      <OriasScrollArea
        orientation="horizontal"
        surface="inset"
        edgeInset={10}
        depKey={variables.length}
        className="rounded-[18px] border border-[#DCE6F7] bg-gradient-to-br from-[#FFFFFF] via-[#FAF9FF] to-[#F4F8FF]"
        viewportClassName="p-4 sm:p-5"
      >
        <div
          role="grid"
          aria-label={ariaLabel}
          className="inline-grid gap-1.5 sm:gap-2 min-w-[440px] w-full"
          style={{
            gridTemplateColumns: `minmax(96px, 1.15fr) repeat(${variables.length}, minmax(58px, 1fr))`,
          }}
          onMouseLeave={() => setHovered(null)}
        >
          {/* Top-Left Corner Emblem */}
          <div className="flex items-end justify-end pr-2 pb-1.5">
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

                {/* Cells */}
                {variables.map((colVar, colIdx) => {
                  const isUpperHidden = mode === 'lower' && colIdx > rowIdx;
                  if (isUpperHidden) {
                    return (
                      <div
                        key={`${rowIdx}-${colIdx}`}
                        aria-hidden="true"
                        className="h-12 sm:h-14 rounded-[12px] border border-dashed border-[#E8EDF7] bg-white/35"
                      />
                    );
                  }

                  const raw = matrix[rowIdx]?.[colIdx] ?? 0;
                  const val = Math.max(-1, Math.min(1, raw));
                  const isDiag = rowIdx === colIdx;
                  const style = getOriasHeatmapCellStyle(val);
                  const isHoveredCell =
                    hovered?.row === rowIdx && hovered?.col === colIdx;
                  const isCrosshair =
                    hovered !== null &&
                    (hovered.row === rowIdx || hovered.col === colIdx);

                  const gemScale = Math.max(0.46, Math.min(1, 0.35 + Math.abs(val) * 0.65));

                  return (
                    <button
                      key={`${rowIdx}-${colIdx}`}
                      type="button"
                      onMouseEnter={() => setHovered({ row: rowIdx, col: colIdx })}
                      onFocus={() => setHovered({ row: rowIdx, col: colIdx })}
                      aria-label={`Korelasi ${rowVar} dengan ${colVar}: ${val.toFixed(2)} (${style.strengthLabel})`}
                      className={`relative h-12 sm:h-14 rounded-[13px] flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5227CC] ${
                        isHoveredCell
                          ? 'scale-108 z-20 shadow-[0_10px_22px_-8px_rgba(82,39,204,0.45)]'
                          : isCrosshair
                            ? 'opacity-100'
                            : hovered !== null
                              ? 'opacity-72'
                              : 'opacity-100'
                      }`}
                      style={
                        cellShape === 'tiles'
                          ? {
                              background: isDiag
                                ? 'linear-gradient(145deg, #FFF8D4 0%, #FFE47A 100%)'
                                : style.bg,
                              border: `1.5px solid ${
                                isHoveredCell
                                  ? '#1A1429'
                                  : isDiag
                                    ? '#E5B800'
                                    : style.border
                              }`,
                            }
                          : {
                              backgroundColor: '#FFFFFF',
                              border: `1px solid ${isHoveredCell ? '#5227CC' : '#E6ECF7'}`,
                            }
                      }
                    >
                      {cellShape === 'gems' ? (
                        <span
                          className="inline-flex items-center justify-center rounded-full font-mono text-[11px] font-bold tabular-nums shadow-xs transition-transform"
                          style={{
                            width: `${Math.round(gemScale * 44)}px`,
                            height: `${Math.round(gemScale * 44)}px`,
                            background: isDiag
                              ? 'linear-gradient(145deg, #FFF8D4 0%, #FFD426 100%)'
                              : style.bg,
                            color: isDiag ? '#7A5B00' : style.text,
                            border: `1.5px solid ${isDiag ? '#E5B800' : style.border}`,
                          }}
                        >
                          {val.toFixed(2)}
                        </span>
                      ) : (
                        <>
                          {/* Top Crystal Tile Bevel Highlight */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-2 top-1 h-[2px] rounded-full bg-white/45"
                          />
                          <span
                            className="font-mono text-xs font-bold tabular-nums"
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
                          className="pointer-events-none absolute top-0.5 right-1 text-[9px] text-[#FFD426] drop-shadow-[0_1px_2px_rgba(26,20,41,0.4)]"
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

      {/* Live Pairwise Correlation Inspector Bar */}
      <div
        role="status"
        aria-live="polite"
        className="rounded-[14px] border border-[#DCE6F7] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
      >
        {hovered !== null && activeVal !== null && activeStyle ? (
          <>
            <span className="font-semibold text-[#1A1429]">
              <strong className="text-[#5227CC]">{variables[hovered.row]}</strong>
              {' × '}
              <strong className="text-[#0A549E]">{variables[hovered.col]}</strong>
            </span>
            <span className="inline-flex items-center gap-2 font-mono font-bold tabular-nums">
              <span className="text-[#1A1429]">r = {activeVal.toFixed(2)}</span>
              <span className="text-[#545A6E] font-sans font-semibold">
                · {hovered.row === hovered.col ? 'Identitas Diagonal' : activeStyle.strengthLabel}
              </span>
            </span>
          </>
        ) : (
          <span className="text-[#545A6E]">
            Arahkan kursor ke ubin mana saja untuk memeriksa koefisien korelasi Pearson antar variabel.
          </span>
        )}
      </div>
    </div>
  );
}
