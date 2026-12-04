export interface AstrologyGlyphProps {
  stroke: string;
  fill: string;
  spark: string;
  strokeWidth: number;
  active: boolean;
  showSpark: boolean;
  activeFill: string;
  activeFillOpacity: number | undefined;
}

export function MiniSpark({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <path
      d={`M${cx} ${cy - 1.85}Q${cx} ${cy} ${cx + 1.85} ${cy}Q${cx} ${cy} ${cx} ${cy + 1.85}Q${cx} ${cy} ${cx - 1.85} ${cy}Q${cx} ${cy} ${cx} ${cy - 1.85}Z`}
      fill={color}
      stroke="none"
    />
  );
}
