import { useId, useMemo } from 'react';
import {
  buildSmoothAreaPath,
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';

export interface OriasSparklineProps {
  data: readonly number[];
  tone?: OriasChartTone;
  width?: number;
  height?: number;
  showArea?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * OriasSparkline — Compact Inline Crystal Trend Curve
 * Designed for KPI stat grids, dense tables, and dashboard summary strips.
 */
export function OriasSparkline({
  data,
  tone = 'amethyst',
  width = 112,
  height = 34,
  showArea = true,
  ariaLabel = 'Tren data ringkas',
  className = '',
}: OriasSparklineProps) {
  const uid = useId().replace(/:/g, '');
  const style = getOriasSeriesStyle(0, tone);

  const { linePath, areaPath, lastPoint } = useMemo(() => {
    const clean = data.filter((v) => Number.isFinite(v));
    if (clean.length === 0) {
      return { linePath: '', areaPath: '', lastPoint: null };
    }
    const padX = 4;
    const padY = 5;
    const innerW = Math.max(10, width - padX * 2);
    const innerH = Math.max(8, height - padY * 2);
    const min = Math.min(...clean);
    const max = Math.max(...clean);
    const span = max - min || 1;

    const pts = clean.map((val, idx) => ({
      x: clean.length === 1 ? width / 2 : padX + (idx / (clean.length - 1)) * innerW,
      y: padY + (1 - (val - min) / span) * innerH,
    }));

    const paths = buildSmoothAreaPath(pts, height - 2);
    return {
      ...paths,
      lastPoint: pts[pts.length - 1] ?? null,
    };
  }, [data, width, height]);

  if (!linePath) return null;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={ariaLabel}
      className={`block shrink-0 overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={`orias-spark-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={style.fillStart} stopOpacity="0.34" />
          <stop offset="100%" stopColor={style.fillEnd} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {showArea && <path d={areaPath} fill={`url(#orias-spark-${uid})`} />}
      <path
        d={linePath}
        fill="none"
        stroke={style.stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {lastPoint && (
        <circle
          cx={lastPoint.x}
          cy={lastPoint.y}
          r="3.2"
          fill="#FFFFFF"
          stroke={style.stroke}
          strokeWidth="2"
        />
      )}
    </svg>
  );
}
