import { useId, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  buildSmoothAreaPath,
  formatChartCompactValue,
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
 * OriasSparkline — Living Photon-Comet Crystal Wire Sparkline (Full-HD+++)
 * - Continuous luminous white-gold photon pulse gliding smoothly along the curve
 * - Interactive cursor scrubber with micro-beam, 3D pearl node, and floating crystal readout
 */
export function OriasSparkline({
  data,
  tone = 'amethyst',
  width = 122,
  height = 38,
  showArea = true,
  ariaLabel = 'Tren data ringkas',
  className = '',
}: OriasSparklineProps) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const style = getOriasSeriesStyle(0, tone);

  const { linePath, areaPath, points } = useMemo(() => {
    const clean = data.filter((v) => Number.isFinite(v));
    if (clean.length === 0) {
      return { linePath: '', areaPath: '', points: [] as { x: number; y: number; val: number }[] };
    }
    const padX = 5;
    const padY = 6;
    const innerW = Math.max(10, width - padX * 2);
    const innerH = Math.max(8, height - padY * 2);
    const min = Math.min(...clean);
    const max = Math.max(...clean);
    const span = max - min || 1;

    const pts = clean.map((val, idx) => ({
      x: clean.length === 1 ? width / 2 : padX + (idx / (clean.length - 1)) * innerW,
      y: padY + (1 - (val - min) / span) * innerH,
      val,
    }));

    const paths = buildSmoothAreaPath(pts, height - 2);
    return {
      ...paths,
      points: pts,
    };
  }, [data, width, height]);

  if (!linePath || points.length === 0) return null;

  const handleMouseMove = (e: MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg || points.length === 0) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    let nearest = 0;
    let bestDist = Infinity;
    for (let i = 0; i < points.length; i++) {
      const d = Math.abs(points[i].x - relX);
      if (d < bestDist) {
        bestDist = d;
        nearest = i;
      }
    }
    setHoverIdx(nearest);
  };

  const activePoint =
    hoverIdx !== null && points[hoverIdx] ? points[hoverIdx] : points[points.length - 1];
  const isScrubbing = hoverIdx !== null && Boolean(points[hoverIdx]);

  return (
    <span
      className={`relative inline-flex items-center shrink-0 select-none ${className}`}
      onMouseLeave={() => setHoverIdx(null)}
    >
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        className="block shrink-0 overflow-visible cursor-crosshair"
      >
        <defs>
          <linearGradient id={`orias-spark-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={style.fillStart} stopOpacity="0.4" />
            <stop offset="100%" stopColor={style.fillEnd} stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id={`orias-spark-photon-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="45%" stopColor="#FFD426" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        {showArea && <path d={areaPath} fill={`url(#orias-spark-${uid})`} />}

        {/* Ambient Luminous Under-Glow */}
        <path
          d={linePath}
          fill="none"
          stroke={style.fillStart}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.24"
        />

        {/* Crisp Main Crystal Curve */}
        <path
          d={linePath}
          fill="none"
          stroke={style.stroke}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Living Gliding Photon Comet Pulse */}
        <path
          d={linePath}
          pathLength={100}
          fill="none"
          stroke={`url(#orias-spark-photon-${uid})`}
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="orias-spark-photon pointer-events-none"
        />

        {/* Scrubber Vertical Micro-Beam */}
        {isScrubbing && (
          <line
            x1={activePoint.x}
            y1={2}
            x2={activePoint.x}
            y2={height - 2}
            stroke={style.fillStart}
            strokeWidth="1.3"
            strokeOpacity="0.75"
            strokeDasharray="2 2"
          />
        )}

        {/* Active / Breathing Live Endpoint Crystal Pearl */}
        <circle
          cx={activePoint.x}
          cy={activePoint.y}
          r={isScrubbing ? 7.5 : 6.6}
          fill={style.fillStart}
          fillOpacity="0.28"
          className="orias-chart-node-pulse"
          style={{ transformOrigin: `${activePoint.x}px ${activePoint.y}px` }}
        />
        <circle
          cx={activePoint.x}
          cy={activePoint.y}
          r={isScrubbing ? 4 : 3.4}
          fill={style.stroke}
          stroke="#FFFFFF"
          strokeWidth="1.9"
        />
        <circle
          cx={activePoint.x - 1}
          cy={activePoint.y - 1}
          r="1"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
      </svg>

      {/* Compact Floating Crystal Value Readout on Scrub */}
      {isScrubbing && (
        <span
          aria-hidden="true"
          className="orias-chart-tooltip pointer-events-none absolute -top-7 z-30 -translate-x-1/2 px-2 py-0.5 font-mono text-[10px] font-bold text-[#1A1429] tabular-nums whitespace-nowrap"
          style={{
            left: `${Math.max(14, Math.min(86, (activePoint.x / width) * 100))}%`,
            borderRadius: '9px',
          }}
        >
          {formatChartCompactValue(activePoint.val, { compact: false })}
        </span>
      )}
    </span>
  );
}
