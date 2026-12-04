export function Star4({
  cx,
  cy,
  r = 6,
  fill = '#FFD426',
  stroke = '#5227CC',
  strokeWidth = 0.7,
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  const ir = r * 0.34;
  const d = `M ${cx} ${cy - r} L ${cx + ir} ${cy - ir} L ${cx + r} ${cy} L ${cx + ir} ${cy + ir} L ${cx} ${cy + r} L ${cx - ir} ${cy + ir} L ${cx - r} ${cy} L ${cx - ir} ${cy - ir} Z`;
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke === 'none' ? 0 : strokeWidth}
      strokeLinejoin="round"
    />
  );
}
