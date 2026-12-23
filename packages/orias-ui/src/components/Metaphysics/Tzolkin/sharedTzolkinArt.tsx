export interface TzolkinGradRefs {
  main: string;
  gold: string;
  pearl: string;
  deep: string;
}

/**
 * Crisp Static 3D Mayan Enamel Starlight Gem (Zero blinking animations)
 */
export function TzolkinGemSpark({
  cx,
  cy,
  r = 6,
  fill = '#FFD426',
  stroke = '#B45309',
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const k = r * 0.3;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + k * 0.5} ${cy - k * 0.5} ${cx + r} ${cy}`,
    `Q ${cx + k * 0.5} ${cy + k * 0.5} ${cx} ${cy + r}`,
    `Q ${cx - k * 0.5} ${cy + k * 0.5} ${cx - r} ${cy}`,
    `Q ${cx - k * 0.5} ${cy - k * 0.5} ${cx} ${cy - r} Z`,
  ].join(' ');
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
  );
}

/**
 * Precision Carved Mayan Sun-Stone Medallion Rim (Static 3D Enamel)
 */
export function MayanEnamelRing({
  cx = 100,
  cy = 100,
  radius = 84,
  primary,
  deep,
  softBg,
  spark,
}: {
  cx?: number;
  cy?: number;
  radius?: number;
  primary: string;
  deep: string;
  softBg: string;
  spark: string;
}) {
  const inner = radius - 12;
  const ticks = Array.from({ length: 16 }, (_, idx) => {
    const rad = (idx * 22.5 * Math.PI) / 180;
    const isCardinal = idx % 4 === 0;
    const rDot = radius - 6;
    return {
      idx,
      isCardinal,
      x: cx + Math.cos(rad) * rDot,
      y: cy + Math.sin(rad) * rDot,
    };
  });

  return (
    <g>
      {/* 3D Bottom Extrude Plinth Lip */}
      <circle cx={cx} cy={cy + 6} r={radius} fill={deep} opacity="0.32" />
      {/* Outer Chunky Beveled Rim */}
      <circle cx={cx} cy={cy} r={radius} fill={softBg} stroke={deep} strokeWidth="3.5" />
      {/* Colored Enamel Channel Band */}
      <circle
        cx={cx}
        cy={cy}
        r={radius - 6}
        fill="none"
        stroke={primary}
        strokeWidth="8.5"
        opacity="0.22"
      />
      {/* Top-left Glossy Rim Specular Arc */}
      <path
        d={`M ${(cx - radius * 0.72).toFixed(1)} ${(cy - radius * 0.56).toFixed(1)} A ${(radius - 2).toFixed(1)} ${(radius - 2).toFixed(1)} 0 0 1 ${(cx + radius * 0.56).toFixed(1)} ${(cy - radius * 0.72).toFixed(1)}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Inner Bevel Ring */}
      <circle cx={cx} cy={cy} r={inner} fill="none" stroke={primary} strokeWidth="2.4" opacity="0.72" />
      {/* 16 Precision Mayan Rim Studs (4 Cardinal Gold Diamonds + 12 Pearls) */}
      {ticks.map((t) =>
        t.isCardinal ? (
          <path
            key={t.idx}
            d={`M ${t.x.toFixed(1)} ${(t.y - 4.4).toFixed(1)} L ${(t.x + 4.4).toFixed(1)} ${t.y.toFixed(1)} L ${t.x.toFixed(1)} ${(t.y + 4.4).toFixed(1)} L ${(t.x - 4.4).toFixed(1)} ${t.y.toFixed(1)} Z`}
            fill={spark}
            stroke={deep}
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        ) : (
          <circle
            key={t.idx}
            cx={t.x.toFixed(1)}
            cy={t.y.toFixed(1)}
            r="2.1"
            fill={primary}
            opacity="0.55"
          />
        ),
      )}
    </g>
  );
}
