import type {
  OriasAstrologyElement,
  OriasAstrologyIconId,
} from '../../../../lib/catalogs/Metaphysics/astrology';

export interface EnamelTheme {
  light: string;
  mid: string;
  deep: string;
  rimTop: string;
  rimBot: string;
  shadow: string;
  spark: string;
  glow: string;
}

export interface AstrologyGlyphProps {
  uid: string;
  theme: EnamelTheme;
  active: boolean;
  showSpark: boolean;
}

const ELEMENT_ENAMEL: Record<OriasAstrologyElement, EnamelTheme> = {
  api: {
    light: '#FFF3E0',
    mid: '#FF9A5C',
    deep: '#E84A27',
    rimTop: '#C93818',
    rimBot: '#7F1D1D',
    shadow: '#9A2410',
    spark: '#FFD426',
    glow: '#FF9A5C',
  },
  bumi: {
    light: '#E6FFF6',
    mid: '#5BE3B6',
    deep: '#109C7B',
    rimTop: '#0B7A62',
    rimBot: '#064E3B',
    shadow: '#065F46',
    spark: '#FFD426',
    glow: '#5BE3B6',
  },
  udara: {
    light: '#EDF8FF',
    mid: '#76C7FF',
    deep: '#2478E0',
    rimTop: '#155BB5',
    rimBot: '#0B3578',
    shadow: '#0C4A9E',
    spark: '#FFD426',
    glow: '#76C7FF',
  },
  air: {
    light: '#F4EEFF',
    mid: '#A88BFF',
    deep: '#6032DF',
    rimTop: '#4A1FB8',
    rimBot: '#2D0E7A',
    shadow: '#3B1696',
    spark: '#7DD3FC',
    glow: '#A88BFF',
  },
};

const PLANET_ENAMEL: Record<string, EnamelTheme> = {
  sun: {
    light: '#FFFBEB',
    mid: '#FFE05A',
    deep: '#F59E0B',
    rimTop: '#D97706',
    rimBot: '#92300C',
    shadow: '#9A3412',
    spark: '#FFD426',
    glow: '#FFE05A',
  },
  moon: {
    light: '#F0F9FF',
    mid: '#8DD4FF',
    deep: '#2B7AE4',
    rimTop: '#165BB8',
    rimBot: '#0B3678',
    shadow: '#0D4394',
    spark: '#FFD426',
    glow: '#8DD4FF',
  },
  mercury: {
    light: '#ECFEFF',
    mid: '#67DEFA',
    deep: '#0E8BD1',
    rimTop: '#0A67A3',
    rimBot: '#073E6B',
    shadow: '#085185',
    spark: '#FFD426',
    glow: '#67DEFA',
  },
  venus: {
    light: '#FFF0F7',
    mid: '#FF8FC4',
    deep: '#DB2777',
    rimTop: '#B5175E',
    rimBot: '#700C3A',
    shadow: '#831843',
    spark: '#FFD426',
    glow: '#FF8FC4',
  },
  mars: {
    light: '#FFF1EB',
    mid: '#FF835E',
    deep: '#DC3522',
    rimTop: '#B82214',
    rimBot: '#731108',
    shadow: '#8A1C12',
    spark: '#FFD426',
    glow: '#FF835E',
  },
  jupiter: {
    light: '#F5F0FF',
    mid: '#B08BFF',
    deep: '#6333E5',
    rimTop: '#4C20BF',
    rimBot: '#2D0E7C',
    shadow: '#3B1696',
    spark: '#FFD426',
    glow: '#B08BFF',
  },
  saturn: {
    light: '#EEF2FF',
    mid: '#8FA4FF',
    deep: '#4338CA',
    rimTop: '#3328A8',
    rimBot: '#1E166E',
    shadow: '#271E82',
    spark: '#FFD426',
    glow: '#8FA4FF',
  },
  uranus: {
    light: '#EAFFFD',
    mid: '#5CE3E8',
    deep: '#0D949E',
    rimTop: '#0A7078',
    rimBot: '#07454D',
    shadow: '#085860',
    spark: '#FFD426',
    glow: '#5CE3E8',
  },
  neptune: {
    light: '#EFF6FF',
    mid: '#79B6FF',
    deep: '#3B48DE',
    rimTop: '#2932B5',
    rimBot: '#191D73',
    shadow: '#21278A',
    spark: '#7DD3FC',
    glow: '#79B6FF',
  },
  pluto: {
    light: '#FAF0FF',
    mid: '#D38CFF',
    deep: '#7E22CE',
    rimTop: '#6116A6',
    rimBot: '#3A0A66',
    shadow: '#4A1082',
    spark: '#FFD426',
    glow: '#D38CFF',
  },
  'north-node': {
    light: '#FFF7ED',
    mid: '#FFC26E',
    deep: '#EA6B1C',
    rimTop: '#C24D0E',
    rimBot: '#7C2D08',
    shadow: '#9A390C',
    spark: '#FFD426',
    glow: '#FFC26E',
  },
  'south-node': {
    light: '#F3F0FF',
    mid: '#A9A2FF',
    deep: '#5B4CE0',
    rimTop: '#4335B8',
    rimBot: '#281E78',
    shadow: '#332794',
    spark: '#93D2FF',
    glow: '#A9A2FF',
  },
  chiron: {
    light: '#ECFDF5',
    mid: '#5CE6B0',
    deep: '#0C946B',
    rimTop: '#087051',
    rimBot: '#054533',
    shadow: '#065A42',
    spark: '#FFD426',
    glow: '#5CE6B0',
  },
  lilith: {
    light: '#FFF0F5',
    mid: '#E879B9',
    deep: '#9D176E',
    rimTop: '#7B1056',
    rimBot: '#4A0833',
    shadow: '#5E0C42',
    spark: '#FFD426',
    glow: '#E879B9',
  },
  fortune: {
    light: '#FFFBEB',
    mid: '#FCD34D',
    deep: '#D97706',
    rimTop: '#B45309',
    rimBot: '#78350F',
    shadow: '#92400E',
    spark: '#FFFBEB',
    glow: '#FCD34D',
  },
};

export function resolveEnamelTheme(
  id: OriasAstrologyIconId,
  element?: OriasAstrologyElement,
): EnamelTheme {
  if (element && ELEMENT_ENAMEL[element]) {
    return ELEMENT_ENAMEL[element];
  }
  return PLANET_ENAMEL[id] ?? ELEMENT_ENAMEL.air;
}

export function EnamelDefs({ uid, theme }: { uid: string; theme: EnamelTheme }) {
  return (
    <defs>
      <linearGradient id={`eb-${uid}`} x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={theme.light} />
        <stop offset="44%" stopColor={theme.mid} />
        <stop offset="100%" stopColor={theme.deep} />
      </linearGradient>
      <linearGradient id={`er-${uid}`} x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={theme.rimTop} />
        <stop offset="100%" stopColor={theme.rimBot} />
      </linearGradient>
      <radialGradient id={`eg-${uid}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={theme.glow} stopOpacity="0.34" />
        <stop offset="100%" stopColor={theme.glow} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/**
 * 4-Pass HD 64x64 Plump Glossy Enamel Tube
 * Renders any SVG path as a chunky rounded 3D enameled charm stroke:
 * 1) 3D drop extrude shadow  2) Beveled enamel outline  3) Candy gradient core  4) White jelly gloss
 */
export function EnamelTube({
  d,
  uid,
  theme,
  width = 7.4,
  rimExtra = 4.6,
  highlight = true,
}: {
  d: string;
  uid: string;
  theme: EnamelTheme;
  width?: number;
  rimExtra?: number;
  highlight?: boolean;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d={d}
        transform="translate(0 3.1)"
        stroke={theme.shadow}
        strokeWidth={width + rimExtra}
        opacity="0.28"
      />
      <path d={d} stroke={`url(#er-${uid})`} strokeWidth={width + rimExtra} />
      <path d={d} stroke={`url(#eb-${uid})`} strokeWidth={width} />
      {highlight && (
        <path
          d={d}
          transform="translate(-0.85 -1.1)"
          stroke="#FFFFFF"
          strokeWidth={Math.max(1.5, width * 0.27)}
          opacity="0.72"
        />
      )}
    </g>
  );
}

/**
 * HD 64x64 Plump Glossy Enamel Sphere / Disc
 */
export function EnamelDisc({
  cx,
  cy,
  r,
  uid,
  theme,
  rimWidth = 3.2,
  centerDot = false,
}: {
  cx: number;
  cy: number;
  r: number;
  uid: string;
  theme: EnamelTheme;
  rimWidth?: number;
  centerDot?: boolean;
}) {
  const gx = cx - r * 0.52;
  const gy = cy - r * 0.44;
  const gx2 = cx + r * 0.24;
  const gy2 = cy - r * 0.68;
  return (
    <g>
      <circle cx={cx} cy={cy + 3.1} r={r + rimWidth * 0.42} fill={theme.shadow} opacity="0.28" stroke="none" />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={`url(#eb-${uid})`}
        stroke={`url(#er-${uid})`}
        strokeWidth={rimWidth}
      />
      <path
        d={`M ${gx.toFixed(1)} ${gy.toFixed(1)} A ${(r * 0.72).toFixed(1)} ${(r * 0.72).toFixed(1)} 0 0 1 ${gx2.toFixed(1)} ${gy2.toFixed(1)}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={Math.max(2, r * 0.22)}
        strokeLinecap="round"
        opacity="0.9"
      />
      {centerDot && (
        <>
          <circle cx={cx} cy={cy} r={Math.max(2.6, r * 0.31)} fill={`url(#er-${uid})`} stroke="none" />
          <circle
            cx={cx - r * 0.1}
            cy={cy - r * 0.1}
            r={Math.max(1, r * 0.1)}
            fill="#FFFFFF"
            stroke="none"
          />
        </>
      )}
    </g>
  );
}

export function EnamelSpark({
  cx,
  cy,
  r = 5.4,
  color = '#FFD426',
  rim = '#B45309',
}: {
  cx: number;
  cy: number;
  r?: number;
  color?: string;
  rim?: string;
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
      fill={color}
      stroke={rim}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  );
}
