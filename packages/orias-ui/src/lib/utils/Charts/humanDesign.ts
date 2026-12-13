// ============================================================================
// Orias Human Design BodyGraph Engine (Pure Utilities & Canonical Geometry)
// 9 Energy Centers, 36 Channels, 64 I-Ching Gates, Dual Personality/Design
// Activations, Graph Connectivity (Type, Authority, Definition, Profile).
// ============================================================================

export type OriasHdCenterId =
  | 'head'
  | 'ajna'
  | 'throat'
  | 'g'
  | 'heart'
  | 'spleen'
  | 'sacral'
  | 'solar-plexus'
  | 'root';

export type OriasHdPlanetId =
  | 'sun'
  | 'earth'
  | 'north-node'
  | 'south-node'
  | 'moon'
  | 'mercury'
  | 'venus'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'
  | 'pluto';

export type OriasHdActivationSide = 'design' | 'personality' | 'both';

export type OriasHdType =
  | 'Generator'
  | 'Manifesting Generator'
  | 'Projector'
  | 'Manifestor'
  | 'Reflector';

export type OriasHdAuthority =
  | 'Emotional'
  | 'Sacral'
  | 'Splenic'
  | 'Ego'
  | 'Self-Projected'
  | 'Mental'
  | 'Lunar';

export type OriasHdDefinition =
  | 'No Definition'
  | 'Single Definition'
  | 'Split Definition'
  | 'Triple Split'
  | 'Quadruple Split';

export type OriasHdArrowDir = 'left' | 'right';

export interface OriasHdVariables {
  digestion: OriasHdArrowDir;
  environment: OriasHdArrowDir;
  perspective: OriasHdArrowDir;
  motivation: OriasHdArrowDir;
}

export interface OriasHdActivation {
  planet: OriasHdPlanetId;
  /** I-Ching Gate number 1..64 */
  gate: number;
  /** Hexagram Line 1..6 */
  line: number;
  /** Optional planetary fixing arrow */
  fixing?: 'exalted' | 'detriment';
}

export interface OriasHdCenterMeta {
  id: OriasHdCenterId;
  name: string;
  labelId: string;
  theme: string;
  isMotor: boolean;
  shape: 'triangle-up' | 'triangle-down' | 'square' | 'diamond' | 'triangle-right' | 'triangle-left' | 'heart-triangle';
  cx: number;
  cy: number;
  /** Luminous Orias-harmonized crystal fill gradient stops when defined */
  fillStart: string;
  fillEnd: string;
  stroke: string;
  badgeBg: string;
  badgeText: string;
  gates: readonly number[];
}

export interface OriasHdChannelMeta {
  id: string;
  gates: readonly [number, number];
  centers: readonly [OriasHdCenterId, OriasHdCenterId];
  name: string;
  labelId: string;
  circuit: 'Individual' | 'Collective' | 'Tribal' | 'Integration';
}

export interface OriasHdGatePosition {
  gate: number;
  center: OriasHdCenterId;
  /** Gate label coordinates inside the center on the 480x660 SVG canvas */
  x: number;
  y: number;
  /** Anchor point where the channel line meets the center boundary */
  anchorX: number;
  anchorY: number;
}

export interface OriasHdPlanetMeta {
  id: OriasHdPlanetId;
  label: string;
  symbol: string;
}

export interface OriasHdComputedChart {
  type: OriasHdType;
  strategy: string;
  notSelfTheme: string;
  signature: string;
  authority: OriasHdAuthority;
  authorityLabel: string;
  definition: OriasHdDefinition;
  profile: string;
  definedCenters: Set<OriasHdCenterId>;
  activeGates: Map<number, OriasHdActivationSide>;
  gateSources: Map<number, { design: OriasHdActivation[]; personality: OriasHdActivation[] }>;
  definedChannels: OriasHdChannelMeta[];
  incarnationCrossGates: readonly [number, number, number, number];
}

export const ORIAS_HD_PLANETS: readonly OriasHdPlanetMeta[] = [
  { id: 'sun', label: 'Matahari', symbol: '☉' },
  { id: 'earth', label: 'Bumi', symbol: '⊕' },
  { id: 'north-node', label: 'North Node', symbol: '☊' },
  { id: 'south-node', label: 'South Node', symbol: '☋' },
  { id: 'moon', label: 'Bulan', symbol: '☽' },
  { id: 'mercury', label: 'Merkurius', symbol: '☿' },
  { id: 'venus', label: 'Venus', symbol: '♀' },
  { id: 'mars', label: 'Mars', symbol: '♂' },
  { id: 'jupiter', label: 'Yupiter', symbol: '♃' },
  { id: 'saturn', label: 'Saturnus', symbol: '♄' },
  { id: 'uranus', label: 'Uranus', symbol: '♅' },
  { id: 'neptune', label: 'Neptunus', symbol: '♆' },
  { id: 'pluto', label: 'Pluto', symbol: '♇' },
] as const;

export const ORIAS_HD_CENTERS: readonly OriasHdCenterMeta[] = [
  {
    id: 'head',
    name: 'Head',
    labelId: 'Mahkota (Head)',
    theme: 'Inspirasi, pertanyaan mental & tekanan untuk memahami',
    isMotor: false,
    shape: 'triangle-up',
    cx: 240,
    cy: 72,
    fillStart: '#FFF9D6',
    fillEnd: '#FFE066',
    stroke: '#C99700',
    badgeBg: '#FFFBE0',
    badgeText: '#8A6700',
    gates: [64, 61, 63],
  },
  {
    id: 'ajna',
    name: 'Ajna',
    labelId: 'Ajna',
    theme: 'Konseptualisasi, pola pikir & kepastian mental',
    isMotor: false,
    shape: 'triangle-down',
    cx: 240,
    cy: 152,
    fillStart: '#E0FBF2',
    fillEnd: '#86E8C8',
    stroke: '#0F8A72',
    badgeBg: '#ECFDF5',
    badgeText: '#065F46',
    gates: [47, 24, 4, 17, 43, 11],
  },
  {
    id: 'throat',
    name: 'Throat',
    labelId: 'Tenggorokan (Throat)',
    theme: 'Komunikasi, ekspresi diri & gerbang manifestasi',
    isMotor: false,
    shape: 'square',
    cx: 240,
    cy: 265,
    fillStart: '#E8F6FF',
    fillEnd: '#A6DBFF',
    stroke: '#1E7FD9',
    badgeBg: '#EBF7FF',
    badgeText: '#0A549E',
    gates: [62, 23, 56, 16, 20, 35, 12, 45, 31, 8, 33],
  },
  {
    id: 'g',
    name: 'G Center',
    labelId: 'Pusat G (Identitas)',
    theme: 'Arah hidup, identitas diri & magnet cinta',
    isMotor: false,
    shape: 'diamond',
    cx: 240,
    cy: 378,
    fillStart: '#FFF6CC',
    fillEnd: '#FFD84D',
    stroke: '#C49000',
    badgeBg: '#FEFCE8',
    badgeText: '#854D0E',
    gates: [1, 7, 10, 13, 25, 15, 2, 46],
  },
  {
    id: 'heart',
    name: 'Heart / Ego',
    labelId: 'Jantung / Ego',
    theme: 'Daya kehendak, komitmen & nilai material',
    isMotor: true,
    shape: 'heart-triangle',
    cx: 332,
    cy: 423,
    fillStart: '#FFE8EE',
    fillEnd: '#FFB3C6',
    stroke: '#D13B66',
    badgeBg: '#FFF1F5',
    badgeText: '#9F1239',
    gates: [21, 51, 26, 40],
  },
  {
    id: 'spleen',
    name: 'Spleen',
    labelId: 'Limpa (Spleen)',
    theme: 'Intuisi seketika, naluri bertahan hidup & kesehatan',
    isMotor: false,
    shape: 'triangle-right',
    cx: 74,
    cy: 502,
    fillStart: '#F2EEFF',
    fillEnd: '#CFC0FF',
    stroke: '#6D44EA',
    badgeBg: '#F5F3FF',
    badgeText: '#5227CC',
    gates: [48, 57, 44, 50, 32, 28, 18],
  },
  {
    id: 'sacral',
    name: 'Sacral',
    labelId: 'Sakral (Sacral)',
    theme: 'Energi daya hidup, respons perut & daya kerja berkelanjutan',
    isMotor: true,
    shape: 'square',
    cx: 240,
    cy: 504,
    fillStart: '#FFE9E6',
    fillEnd: '#FFB4A8',
    stroke: '#D94B43',
    badgeBg: '#FFF2F0',
    badgeText: '#B42318',
    gates: [5, 14, 29, 34, 27, 59, 42, 3, 9],
  },
  {
    id: 'solar-plexus',
    name: 'Solar Plexus',
    labelId: 'Pleksus Surya (Emosi)',
    theme: 'Gelombang emosi, gairah, kepekaan & kejernihan rasa',
    isMotor: true,
    shape: 'triangle-left',
    cx: 406,
    cy: 502,
    fillStart: '#FFF2E0',
    fillEnd: '#FFCA85',
    stroke: '#D97724',
    badgeBg: '#FFF7ED',
    badgeText: '#9A3412',
    gates: [36, 22, 37, 6, 49, 55, 30],
  },
  {
    id: 'root',
    name: 'Root',
    labelId: 'Akar (Root)',
    theme: 'Tekanan adrenalin, momentum gerak & landasan fisik',
    isMotor: true,
    shape: 'square',
    cx: 240,
    cy: 616,
    fillStart: '#ECE8FF',
    fillEnd: '#C1B3FF',
    stroke: '#5227CC',
    badgeBg: '#F5F3FF',
    badgeText: '#5227CC',
    gates: [53, 60, 52, 54, 38, 58, 19, 39, 41],
  },
] as const;

/** Exact polygon vertices for each of the 9 Centers on the 480x680 canvas (single source of truth) */
export const ORIAS_HD_CENTER_POLYGONS: Record<
  OriasHdCenterId,
  readonly (readonly [number, number])[]
> = {
  head: [
    [240, 22],
    [290, 98],
    [190, 98],
  ],
  ajna: [
    [190, 124],
    [290, 124],
    [240, 202],
  ],
  throat: [
    [196, 224],
    [284, 224],
    [284, 306],
    [196, 306],
  ],
  g: [
    [240, 324],
    [294, 378],
    [240, 432],
    [186, 378],
  ],
  heart: [
    [332, 380],
    [382, 454],
    [290, 434],
  ],
  spleen: [
    [42, 444],
    [136, 502],
    [42, 560],
  ],
  sacral: [
    [196, 464],
    [284, 464],
    [284, 544],
    [196, 544],
  ],
  'solar-plexus': [
    [438, 444],
    [438, 560],
    [344, 502],
  ],
  root: [
    [196, 576],
    [284, 576],
    [284, 656],
    [196, 656],
  ],
} as const;

export const ORIAS_HD_CENTER_BY_ID: Record<OriasHdCenterId, OriasHdCenterMeta> =
  Object.fromEntries(ORIAS_HD_CENTERS.map((c) => [c.id, c])) as Record<
    OriasHdCenterId,
    OriasHdCenterMeta
  >;

/** All 36 Canonical Human Design Channels */
export const ORIAS_HD_CHANNELS: readonly OriasHdChannelMeta[] = [
  // Head - Ajna (3)
  { id: '64-47', gates: [64, 47], centers: ['head', 'ajna'], name: 'Abstraction', labelId: 'Abstraksi', circuit: 'Collective' },
  { id: '61-24', gates: [61, 24], centers: ['head', 'ajna'], name: 'Awareness', labelId: 'Kesadaran', circuit: 'Individual' },
  { id: '63-4', gates: [63, 4], centers: ['head', 'ajna'], name: 'Logic', labelId: 'Logika', circuit: 'Collective' },

  // Ajna - Throat (3)
  { id: '17-62', gates: [17, 62], centers: ['ajna', 'throat'], name: 'Acceptance', labelId: 'Penerimaan', circuit: 'Collective' },
  { id: '43-23', gates: [43, 23], centers: ['ajna', 'throat'], name: 'Structuring', labelId: 'Penataan', circuit: 'Individual' },
  { id: '11-56', gates: [11, 56], centers: ['ajna', 'throat'], name: 'Curiosity', labelId: 'Keingintahuan', circuit: 'Collective' },

  // Throat - G (3)
  { id: '31-7', gates: [31, 7], centers: ['throat', 'g'], name: 'The Alpha', labelId: 'Kepemimpinan', circuit: 'Collective' },
  { id: '8-1', gates: [8, 1], centers: ['throat', 'g'], name: 'Inspiration', labelId: 'Inspirasi', circuit: 'Individual' },
  { id: '33-13', gates: [33, 13], centers: ['throat', 'g'], name: 'The Prodigal', labelId: 'Saksi Sejarah', circuit: 'Collective' },

  // Throat - Spleen (2)
  { id: '16-48', gates: [16, 48], centers: ['throat', 'spleen'], name: 'The Wavelength', labelId: 'Bakat & Keahlian', circuit: 'Collective' },
  { id: '20-57', gates: [20, 57], centers: ['throat', 'spleen'], name: 'The Brainwave', labelId: 'Intuisi Seketika', circuit: 'Integration' },

  // Integration Circuit remaining 5 channels (Throat-G, Throat-Sacral, G-Spleen, G-Sacral, Spleen-Sacral)
  { id: '20-10', gates: [20, 10], centers: ['throat', 'g'], name: 'Awakening', labelId: 'Kebangkitan', circuit: 'Integration' },
  { id: '20-34', gates: [20, 34], centers: ['throat', 'sacral'], name: 'Charisma', labelId: 'Karisma', circuit: 'Integration' },
  { id: '10-57', gates: [10, 57], centers: ['g', 'spleen'], name: 'Perfected Form', labelId: 'Bentuk Sempurna', circuit: 'Integration' },
  { id: '10-34', gates: [10, 34], centers: ['g', 'sacral'], name: 'Exploration', labelId: 'Eksplorasi', circuit: 'Integration' },
  { id: '57-34', gates: [57, 34], centers: ['spleen', 'sacral'], name: 'Power', labelId: 'Arketipe Daya', circuit: 'Integration' },

  // Throat - Heart (1)
  { id: '45-21', gates: [45, 21], centers: ['throat', 'heart'], name: 'Money Line', labelId: 'Otoritas Material', circuit: 'Tribal' },

  // Throat - Solar Plexus (2)
  { id: '35-36', gates: [35, 36], centers: ['throat', 'solar-plexus'], name: 'Transitoriness', labelId: 'Petualangan', circuit: 'Collective' },
  { id: '12-22', gates: [12, 22], centers: ['throat', 'solar-plexus'], name: 'Openness', labelId: 'Keterbukaan', circuit: 'Individual' },

  // G - Heart (1)
  { id: '25-51', gates: [25, 51], centers: ['g', 'heart'], name: 'Initiation', labelId: 'Inisiasi', circuit: 'Individual' },

  // G - Sacral (3)
  { id: '15-5', gates: [15, 5], centers: ['g', 'sacral'], name: 'Rhythm', labelId: 'Ritme', circuit: 'Collective' },
  { id: '2-14', gates: [2, 14], centers: ['g', 'sacral'], name: 'The Beat', labelId: 'Denyut Arah', circuit: 'Individual' },
  { id: '46-29', gates: [46, 29], centers: ['g', 'sacral'], name: 'Discovery', labelId: 'Penemuan', circuit: 'Collective' },

  // Heart - Spleen (1)
  { id: '26-44', gates: [26, 44], centers: ['heart', 'spleen'], name: 'Surrender', labelId: 'Pemancar', circuit: 'Tribal' },

  // Heart - Solar Plexus (1)
  { id: '40-37', gates: [40, 37], centers: ['heart', 'solar-plexus'], name: 'Community', labelId: 'Komunitas', circuit: 'Tribal' },

  // Spleen - Sacral (1)
  { id: '50-27', gates: [50, 27], centers: ['spleen', 'sacral'], name: 'Preservation', labelId: 'Pengasuhan', circuit: 'Tribal' },

  // Sacral - Solar Plexus (1)
  { id: '59-6', gates: [59, 6], centers: ['sacral', 'solar-plexus'], name: 'Intimacy', labelId: 'Keintiman', circuit: 'Tribal' },

  // Spleen - Root (3)
  { id: '32-54', gates: [32, 54], centers: ['spleen', 'root'], name: 'Transformation', labelId: 'Transformasi', circuit: 'Tribal' },
  { id: '28-38', gates: [28, 38], centers: ['spleen', 'root'], name: 'Struggle', labelId: 'Perjuangan', circuit: 'Individual' },
  { id: '18-58', gates: [18, 58], centers: ['spleen', 'root'], name: 'Judgment', labelId: 'Penyempurnaan', circuit: 'Collective' },

  // Sacral - Root (3)
  { id: '42-53', gates: [42, 53], centers: ['sacral', 'root'], name: 'Maturation', labelId: 'Pematangan', circuit: 'Collective' },
  { id: '3-60', gates: [3, 60], centers: ['sacral', 'root'], name: 'Mutation', labelId: 'Mutasi', circuit: 'Individual' },
  { id: '9-52', gates: [9, 52], centers: ['sacral', 'root'], name: 'Concentration', labelId: 'Konsentrasi', circuit: 'Collective' },

  // Solar Plexus - Root (3)
  { id: '49-19', gates: [49, 19], centers: ['solar-plexus', 'root'], name: 'Synthesis', labelId: 'Sintesis', circuit: 'Tribal' },
  { id: '55-39', gates: [55, 39], centers: ['solar-plexus', 'root'], name: 'Emoting', labelId: 'Semangat Emosi', circuit: 'Individual' },
  { id: '30-41', gates: [30, 41], centers: ['solar-plexus', 'root'], name: 'Recognition', labelId: 'Imajinasi', circuit: 'Collective' },
] as const;

/** Exact canonical coordinates for all 64 Gates on the 480x680 BodyGraph canvas — mathematically inset from all borders */
export const ORIAS_HD_GATE_POSITIONS: readonly OriasHdGatePosition[] = [
  // HEAD (triangle up: apex (240,22), base y=98, x=190..290)
  { gate: 64, center: 'head', x: 220, y: 86, anchorX: 220, anchorY: 94 },
  { gate: 61, center: 'head', x: 240, y: 86, anchorX: 240, anchorY: 94 },
  { gate: 63, center: 'head', x: 260, y: 86, anchorX: 260, anchorY: 94 },

  // AJNA (triangle down: top y=124, x=190..290, apex (240,202))
  { gate: 47, center: 'ajna', x: 220, y: 136, anchorX: 220, anchorY: 128 },
  { gate: 24, center: 'ajna', x: 240, y: 136, anchorX: 240, anchorY: 128 },
  { gate: 4, center: 'ajna', x: 260, y: 136, anchorX: 260, anchorY: 128 },
  { gate: 17, center: 'ajna', x: 227, y: 158, anchorX: 220, anchorY: 165 },
  { gate: 43, center: 'ajna', x: 240, y: 179, anchorX: 240, anchorY: 190 },
  { gate: 11, center: 'ajna', x: 253, y: 158, anchorX: 260, anchorY: 165 },

  // THROAT (square: x=196..284, y=224..306)
  { gate: 62, center: 'throat', x: 220, y: 235, anchorX: 220, anchorY: 228 },
  { gate: 23, center: 'throat', x: 240, y: 235, anchorX: 240, anchorY: 228 },
  { gate: 56, center: 'throat', x: 260, y: 235, anchorX: 260, anchorY: 228 },
  { gate: 16, center: 'throat', x: 208, y: 256, anchorX: 200, anchorY: 256 },
  { gate: 20, center: 'throat', x: 208, y: 274, anchorX: 200, anchorY: 274 },
  { gate: 35, center: 'throat', x: 272, y: 249, anchorX: 280, anchorY: 249 },
  { gate: 12, center: 'throat', x: 272, y: 265, anchorX: 280, anchorY: 265 },
  { gate: 45, center: 'throat', x: 272, y: 281, anchorX: 280, anchorY: 281 },
  { gate: 31, center: 'throat', x: 220, y: 295, anchorX: 220, anchorY: 302 },
  { gate: 8, center: 'throat', x: 240, y: 295, anchorX: 240, anchorY: 302 },
  { gate: 33, center: 'throat', x: 260, y: 295, anchorX: 260, anchorY: 302 },

  // G CENTER (diamond: top (240,324), right (294,378), bottom (240,432), left (186,378))
  { gate: 1, center: 'g', x: 240, y: 340, anchorX: 240, anchorY: 332 },
  { gate: 7, center: 'g', x: 223, y: 358, anchorX: 220, anchorY: 348 },
  { gate: 13, center: 'g', x: 257, y: 358, anchorX: 260, anchorY: 348 },
  { gate: 10, center: 'g', x: 204, y: 378, anchorX: 194, anchorY: 378 },
  { gate: 25, center: 'g', x: 276, y: 378, anchorX: 286, anchorY: 378 },
  { gate: 15, center: 'g', x: 223, y: 398, anchorX: 220, anchorY: 408 },
  { gate: 2, center: 'g', x: 240, y: 416, anchorX: 240, anchorY: 424 },
  { gate: 46, center: 'g', x: 257, y: 398, anchorX: 260, anchorY: 408 },

  // HEART / EGO (triangle: top (332,380), right (382,454), left (290,434))
  { gate: 21, center: 'heart', x: 332, y: 403, anchorX: 332, anchorY: 392 },
  { gate: 51, center: 'heart', x: 312, y: 423, anchorX: 306, anchorY: 422 },
  { gate: 26, center: 'heart', x: 332, y: 428, anchorX: 324, anchorY: 434 },
  { gate: 40, center: 'heart', x: 356, y: 436, anchorX: 362, anchorY: 444 },

  // SPLEEN (triangle pointing right: top-left (42,444), tip (136,502), bot-left (42,560))
  { gate: 48, center: 'spleen', x: 56, y: 466, anchorX: 60, anchorY: 460 },
  { gate: 57, center: 'spleen', x: 74, y: 477, anchorX: 78, anchorY: 472 },
  { gate: 44, center: 'spleen', x: 92, y: 488, anchorX: 96, anchorY: 484 },
  { gate: 50, center: 'spleen', x: 112, y: 502, anchorX: 124, anchorY: 502 },
  { gate: 32, center: 'spleen', x: 92, y: 516, anchorX: 96, anchorY: 520 },
  { gate: 28, center: 'spleen', x: 74, y: 527, anchorX: 78, anchorY: 532 },
  { gate: 18, center: 'spleen', x: 56, y: 538, anchorX: 60, anchorY: 544 },

  // SACRAL (square: x=196..284, y=464..544)
  { gate: 5, center: 'sacral', x: 220, y: 476, anchorX: 220, anchorY: 468 },
  { gate: 14, center: 'sacral', x: 240, y: 476, anchorX: 240, anchorY: 468 },
  { gate: 29, center: 'sacral', x: 260, y: 476, anchorX: 260, anchorY: 468 },
  { gate: 34, center: 'sacral', x: 208, y: 495, anchorX: 200, anchorY: 492 },
  { gate: 27, center: 'sacral', x: 208, y: 513, anchorX: 200, anchorY: 510 },
  { gate: 59, center: 'sacral', x: 272, y: 502, anchorX: 280, anchorY: 502 },
  { gate: 42, center: 'sacral', x: 220, y: 532, anchorX: 220, anchorY: 540 },
  { gate: 3, center: 'sacral', x: 240, y: 532, anchorX: 240, anchorY: 540 },
  { gate: 9, center: 'sacral', x: 260, y: 532, anchorX: 260, anchorY: 540 },

  // SOLAR PLEXUS (triangle pointing left: top-right (438,444), tip (344,502), bot-right (438,560))
  { gate: 36, center: 'solar-plexus', x: 424, y: 466, anchorX: 420, anchorY: 460 },
  { gate: 22, center: 'solar-plexus', x: 406, y: 477, anchorX: 402, anchorY: 472 },
  { gate: 37, center: 'solar-plexus', x: 388, y: 488, anchorX: 384, anchorY: 484 },
  { gate: 6, center: 'solar-plexus', x: 368, y: 502, anchorX: 356, anchorY: 502 },
  { gate: 49, center: 'solar-plexus', x: 388, y: 516, anchorX: 384, anchorY: 520 },
  { gate: 55, center: 'solar-plexus', x: 406, y: 527, anchorX: 402, anchorY: 532 },
  { gate: 30, center: 'solar-plexus', x: 424, y: 538, anchorX: 420, anchorY: 544 },

  // ROOT (square: x=196..284, y=576..656)
  { gate: 53, center: 'root', x: 220, y: 588, anchorX: 220, anchorY: 580 },
  { gate: 60, center: 'root', x: 240, y: 588, anchorX: 240, anchorY: 580 },
  { gate: 52, center: 'root', x: 260, y: 588, anchorX: 260, anchorY: 580 },
  { gate: 54, center: 'root', x: 208, y: 606, anchorX: 200, anchorY: 606 },
  { gate: 38, center: 'root', x: 208, y: 623, anchorX: 200, anchorY: 623 },
  { gate: 58, center: 'root', x: 208, y: 640, anchorX: 200, anchorY: 640 },
  { gate: 19, center: 'root', x: 272, y: 606, anchorX: 280, anchorY: 606 },
  { gate: 39, center: 'root', x: 272, y: 623, anchorX: 280, anchorY: 623 },
  { gate: 41, center: 'root', x: 272, y: 640, anchorX: 280, anchorY: 640 },
] as const;

export const ORIAS_HD_GATE_BY_NUMBER: Record<number, OriasHdGatePosition> =
  Object.fromEntries(ORIAS_HD_GATE_POSITIONS.map((g) => [g.gate, g])) as Record<
    number,
    OriasHdGatePosition
  >;

/** Central junction point of the Integration Circuit (20-10-34-57) */
export const INTEGRATION_JUNCTION = { x: 154, y: 382 } as const;

/**
 * Computes clean SVG polyline coordinates for the two halves of a channel
 * (halfA from gateA -> midpoint, halfB from gateB -> midpoint), plus full path.
 * Special geometric routing is applied for sweeping outer channels and the Integration hub.
 */
export function buildChannelHalves(channel: OriasHdChannelMeta): {
  fullPath: string;
  halfAPath: string;
  halfBPath: string;
  midX: number;
  midY: number;
} {
  const [gA, gB] = channel.gates;
  const pA = ORIAS_HD_GATE_BY_NUMBER[gA];
  const pB = ORIAS_HD_GATE_BY_NUMBER[gB];

  // Integration hub channels route cleanly through INTEGRATION_JUNCTION
  if (channel.circuit === 'Integration') {
    const jx = INTEGRATION_JUNCTION.x;
    const jy = INTEGRATION_JUNCTION.y;
    const halfAPath = `M ${pA.anchorX} ${pA.anchorY} L ${jx} ${jy}`;
    const halfBPath = `M ${pB.anchorX} ${pB.anchorY} L ${jx} ${jy}`;
    const fullPath = `M ${pA.anchorX} ${pA.anchorY} L ${jx} ${jy} L ${pB.anchorX} ${pB.anchorY}`;
    return { fullPath, halfAPath, halfBPath, midX: jx, midY: jy };
  }

  // Crisp straight architectural conduit between centers
  const midX = Number(((pA.anchorX + pB.anchorX) / 2).toFixed(1));
  const midY = Number(((pA.anchorY + pB.anchorY) / 2).toFixed(1));
  return {
    fullPath: `M ${pA.anchorX} ${pA.anchorY} L ${pB.anchorX} ${pB.anchorY}`,
    halfAPath: `M ${pA.anchorX} ${pA.anchorY} L ${midX} ${midY}`,
    halfBPath: `M ${pB.anchorX} ${pB.anchorY} L ${midX} ${midY}`,
    midX,
    midY,
  };
}

const TYPE_META: Record<
  OriasHdType,
  { strategy: string; notSelfTheme: string; signature: string }
> = {
  Generator: {
    strategy: 'Menunggu untuk Merespons',
    notSelfTheme: 'Frustrasi',
    signature: 'Kepuasan',
  },
  'Manifesting Generator': {
    strategy: 'Merespons lalu Memberi Tahu',
    notSelfTheme: 'Frustrasi & Kemarahan',
    signature: 'Kepuasan & Kedamaian',
  },
  Projector: {
    strategy: 'Menunggu Undangan',
    notSelfTheme: 'Kepahitan',
    signature: 'Keberhasilan',
  },
  Manifestor: {
    strategy: 'Memberi Tahu Sebelum Bertindak',
    notSelfTheme: 'Kemarahan',
    signature: 'Kedamaian',
  },
  Reflector: {
    strategy: 'Menunggu Siklus Bulan (28 Hari)',
    notSelfTheme: 'Kekecewaan',
    signature: 'Kejutan Indah',
  },
};

const AUTHORITY_LABELS: Record<OriasHdAuthority, string> = {
  Emotional: 'Emosional (Pleksus Surya)',
  Sacral: 'Sakral (Respons Perut)',
  Splenic: 'Limpa (Intuisi Seketika)',
  Ego: 'Ego / Jantung (Daya Kehendak)',
  'Self-Projected': 'Proyeksi Diri (Pusat G)',
  Mental: 'Mental (Otoritas Lingkungan)',
  Lunar: 'Lunar (Siklus Bulan)',
};

function hasMotorToThroatConnection(
  definedCenters: Set<OriasHdCenterId>,
  adj: Map<OriasHdCenterId, Set<OriasHdCenterId>>
): boolean {
  if (!definedCenters.has('throat')) return false;
  const motors: OriasHdCenterId[] = ['sacral', 'heart', 'solar-plexus', 'root'];
  const visited = new Set<OriasHdCenterId>(['throat']);
  const queue: OriasHdCenterId[] = ['throat'];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (motors.includes(curr)) return true;
    const neighbors = adj.get(curr);
    if (!neighbors) continue;
    for (const n of neighbors) {
      if (!visited.has(n)) {
        visited.add(n);
        queue.push(n);
      }
    }
  }
  return false;
}

function countConnectedComponents(
  definedCenters: Set<OriasHdCenterId>,
  adj: Map<OriasHdCenterId, Set<OriasHdCenterId>>
): number {
  const visited = new Set<OriasHdCenterId>();
  let count = 0;

  for (const center of definedCenters) {
    if (visited.has(center)) continue;
    count += 1;
    const queue: OriasHdCenterId[] = [center];
    visited.add(center);
    while (queue.length > 0) {
      const curr = queue.shift()!;
      const neighbors = adj.get(curr);
      if (!neighbors) continue;
      for (const n of neighbors) {
        if (!visited.has(n)) {
          visited.add(n);
          queue.push(n);
        }
      }
    }
  }
  return count;
}

/**
 * Pure Human Design BodyGraph computation engine.
 * Derives active gates, defined channels, defined centers, Type, Strategy,
 * Inner Authority, Definition split, Profile, and Incarnation Cross gates.
 */
export function computeHumanDesignChart(
  designActivations: readonly OriasHdActivation[],
  personalityActivations: readonly OriasHdActivation[]
): OriasHdComputedChart {
  const activeGates = new Map<number, OriasHdActivationSide>();
  const gateSources = new Map<
    number,
    { design: OriasHdActivation[]; personality: OriasHdActivation[] }
  >();

  const register = (act: OriasHdActivation, side: 'design' | 'personality') => {
    const gate = Math.max(1, Math.min(64, Math.round(act.gate)));
    const prev = activeGates.get(gate);
    if (!prev) {
      activeGates.set(gate, side);
    } else if (prev !== side) {
      activeGates.set(gate, 'both');
    }

    const bucket = gateSources.get(gate) ?? { design: [], personality: [] };
    bucket[side].push(act);
    gateSources.set(gate, bucket);
  };

  for (const act of designActivations) register(act, 'design');
  for (const act of personalityActivations) register(act, 'personality');

  // Defined channels & centers
  const definedChannels: OriasHdChannelMeta[] = [];
  const definedCenters = new Set<OriasHdCenterId>();
  const adj = new Map<OriasHdCenterId, Set<OriasHdCenterId>>();

  for (const ch of ORIAS_HD_CHANNELS) {
    const [g1, g2] = ch.gates;
    if (activeGates.has(g1) && activeGates.has(g2)) {
      definedChannels.push(ch);
      const [c1, c2] = ch.centers;
      definedCenters.add(c1);
      definedCenters.add(c2);
      if (!adj.has(c1)) adj.set(c1, new Set());
      if (!adj.has(c2)) adj.set(c2, new Set());
      adj.get(c1)!.add(c2);
      adj.get(c2)!.add(c1);
    }
  }

  // Energy Type
  let type: OriasHdType;
  const motorToThroat = hasMotorToThroatConnection(definedCenters, adj);
  if (definedCenters.size === 0) {
    type = 'Reflector';
  } else if (definedCenters.has('sacral')) {
    type = motorToThroat ? 'Manifesting Generator' : 'Generator';
  } else {
    type = motorToThroat ? 'Manifestor' : 'Projector';
  }

  // Inner Authority (canonical hierarchy)
  let authority: OriasHdAuthority;
  if (definedCenters.has('solar-plexus')) authority = 'Emotional';
  else if (definedCenters.has('sacral')) authority = 'Sacral';
  else if (definedCenters.has('spleen')) authority = 'Splenic';
  else if (definedCenters.has('heart')) authority = 'Ego';
  else if (definedCenters.has('g')) authority = 'Self-Projected';
  else if (definedCenters.has('ajna') || definedCenters.has('head')) authority = 'Mental';
  else authority = 'Lunar';

  // Definition split
  const components = countConnectedComponents(definedCenters, adj);
  const definition: OriasHdDefinition =
    components === 0
      ? 'No Definition'
      : components === 1
      ? 'Single Definition'
      : components === 2
      ? 'Split Definition'
      : components === 3
      ? 'Triple Split'
      : 'Quadruple Split';

  // Profile (Personality Sun Line / Design Sun Line)
  const pSun = personalityActivations.find((a) => a.planet === 'sun');
  const pEarth = personalityActivations.find((a) => a.planet === 'earth');
  const dSun = designActivations.find((a) => a.planet === 'sun');
  const dEarth = designActivations.find((a) => a.planet === 'earth');

  const profile = `${pSun?.line ?? 1}/${dSun?.line ?? 3}`;
  const incarnationCrossGates: readonly [number, number, number, number] = [
    pSun?.gate ?? 1,
    pEarth?.gate ?? 2,
    dSun?.gate ?? 7,
    dEarth?.gate ?? 13,
  ];

  const meta = TYPE_META[type];

  return {
    type,
    strategy: meta.strategy,
    notSelfTheme: meta.notSelfTheme,
    signature: meta.signature,
    authority,
    authorityLabel: AUTHORITY_LABELS[authority],
    definition,
    profile,
    definedCenters,
    activeGates,
    gateSources,
    definedChannels,
    incarnationCrossGates,
  };
}

// ============================================================================
// Human Design Synastry (Composite / Connection BodyGraph) Engine
// ============================================================================

export type OriasHdGateOwner = 'a' | 'b' | 'both' | 'none';

export type OriasHdConnectionDynamic =
  | 'electromagnetic'
  | 'companionship'
  | 'dominance'
  | 'compromise';

export interface OriasHdSynastryPerson {
  /** Display name (e.g., "Bayu", "Willy") */
  name: string;
  /** Optional subtitle */
  subtitle?: string;
  /** 13 Unconscious / Body activations (Design) */
  designActivations: readonly OriasHdActivation[];
  /** 13 Conscious / Mind activations (Personality) */
  personalityActivations: readonly OriasHdActivation[];
}

export interface OriasHdConnectionChannel {
  channel: OriasHdChannelMeta;
  dynamic: OriasHdConnectionDynamic;
  gateAOwner: OriasHdGateOwner;
  gateBOwner: OriasHdGateOwner;
  /** Which person owns the full channel in dominance/compromise dynamics */
  dominantOwner?: 'a' | 'b';
}

export interface OriasHdConnectionTheme {
  definedCount: number;
  openCount: number;
  ratio: string;
  label: string;
  description: string;
}

export interface OriasHdComputedSynastry {
  chartA: OriasHdComputedChart;
  chartB: OriasHdComputedChart;
  combinedDefinedCenters: Set<OriasHdCenterId>;
  /** Maps every gate 1..64 to 'a' | 'b' | 'both' | 'none' */
  gateOwners: Map<number, OriasHdGateOwner>;
  /** All channels active in the combined Connection BodyGraph with their official dynamic */
  connectionChannels: OriasHdConnectionChannel[];
  electromagneticChannels: OriasHdConnectionChannel[];
  companionshipChannels: OriasHdConnectionChannel[];
  dominanceChannels: OriasHdConnectionChannel[];
  compromiseChannels: OriasHdConnectionChannel[];
  theme: OriasHdConnectionTheme;
}

export const HD_CONNECTION_DYNAMIC_META: Record<
  OriasHdConnectionDynamic,
  { label: string; badgeTone: 'citrine' | 'emerald' | 'amethyst' | 'rose'; summary: string }
> = {
  electromagnetic: {
    label: 'Electromagnetic',
    badgeTone: 'citrine',
    summary: 'Masing-masing membawa 1 gate dan saling melengkapi menciptakan percikan energi baru.',
  },
  companionship: {
    label: 'Companionship',
    badgeTone: 'emerald',
    summary: 'Keduanya memiliki kanal penuh yang sama — mudah sepemahaman dan nyaman bersama.',
  },
  dominance: {
    label: 'Dominance',
    badgeTone: 'amethyst',
    summary: 'Salah satu memiliki kanal penuh sementara pasangan terbuka — dinamika belajar & pengaruh.',
  },
  compromise: {
    label: 'Compromise',
    badgeTone: 'rose',
    summary: 'Salah satu memiliki kanal penuh sementara pasangan memegang 1 gate — perlu ruang kompromi.',
  },
};

function resolveConnectionTheme(definedCount: number): OriasHdConnectionTheme {
  const openCount = Math.max(0, 9 - definedCount);
  const ratio = `${definedCount}-${openCount}`;
  switch (ratio) {
    case '9-0':
      return {
        definedCount,
        openCount,
        ratio,
        label: 'Nowhere to Go',
        description: 'Seluruh 9 pusat aktif bersama — koneksi intens, mandiri, dan sangat fokus ke dalam.',
      };
    case '8-1':
      return {
        definedCount,
        openCount,
        ratio,
        label: 'Have Some Fun',
        description: 'Koneksi solid dengan 1 pusat terbuka sebagai jendela eksplorasi bersama.',
      };
    case '7-2':
      return {
        definedCount,
        openCount,
        ratio,
        label: 'Work to Do',
        description: 'Keseimbangan dinamis antara kestabilan bersama dan 2 ruang pertumbuhan.',
      };
    case '6-3':
      return {
        definedCount,
        openCount,
        ratio,
        label: 'Better to Be Free',
        description: 'Ruang kebebasan luas — sangat sehat bila masing-masing tetap punya aktivitas mandiri.',
      };
    case '5-4':
      return {
        definedCount,
        openCount,
        ratio,
        label: 'Plenty of Room',
        description: 'Koneksi ringan dan fleksibel dengan ruang napas individu yang lega.',
      };
    default:
      return {
        definedCount,
        openCount,
        ratio,
        label: 'Ruang Terbuka',
        description: 'Banyak pusat terbuka yang memberi fleksibilitas tinggi terhadap lingkungan.',
      };
  }
}

/**
 * Computes a complete Human Design Connection / Synastry BodyGraph between Person A & Person B.
 * Classifies every combined channel into Electromagnetic, Companionship, Dominance, or Compromise
 * and derives the composite Connection Theme (9-0, 8-1, 7-2, 6-3, 5-4).
 */
export function computeHumanDesignSynastry(
  personA: OriasHdSynastryPerson,
  personB: OriasHdSynastryPerson
): OriasHdComputedSynastry {
  const chartA = computeHumanDesignChart(personA.designActivations, personA.personalityActivations);
  const chartB = computeHumanDesignChart(personB.designActivations, personB.personalityActivations);

  const gateOwners = new Map<number, OriasHdGateOwner>();
  for (let g = 1; g <= 64; g += 1) {
    const hasA = chartA.activeGates.has(g);
    const hasB = chartB.activeGates.has(g);
    gateOwners.set(g, hasA && hasB ? 'both' : hasA ? 'a' : hasB ? 'b' : 'none');
  }

  const connectionChannels: OriasHdConnectionChannel[] = [];
  const electromagneticChannels: OriasHdConnectionChannel[] = [];
  const companionshipChannels: OriasHdConnectionChannel[] = [];
  const dominanceChannels: OriasHdConnectionChannel[] = [];
  const compromiseChannels: OriasHdConnectionChannel[] = [];
  const combinedDefinedCenters = new Set<OriasHdCenterId>();

  for (const ch of ORIAS_HD_CHANNELS) {
    const [g1, g2] = ch.gates;
    const a1 = chartA.activeGates.has(g1);
    const a2 = chartA.activeGates.has(g2);
    const b1 = chartB.activeGates.has(g1);
    const b2 = chartB.activeGates.has(g2);

    const aFull = a1 && a2;
    const bFull = b1 && b2;
    const combinedFull = (a1 || b1) && (a2 || b2);
    if (!combinedFull) continue;

    combinedDefinedCenters.add(ch.centers[0]);
    combinedDefinedCenters.add(ch.centers[1]);

    let dynamic: OriasHdConnectionDynamic;
    let dominantOwner: 'a' | 'b' | undefined;

    if (aFull && bFull) {
      dynamic = 'companionship';
    } else if (aFull && !bFull) {
      dominantOwner = 'a';
      dynamic = b1 || b2 ? 'compromise' : 'dominance';
    } else if (bFull && !aFull) {
      dominantOwner = 'b';
      dynamic = a1 || a2 ? 'compromise' : 'dominance';
    } else {
      dynamic = 'electromagnetic';
    }

    const entry: OriasHdConnectionChannel = {
      channel: ch,
      dynamic,
      gateAOwner: gateOwners.get(g1) ?? 'none',
      gateBOwner: gateOwners.get(g2) ?? 'none',
      dominantOwner,
    };

    connectionChannels.push(entry);
    if (dynamic === 'electromagnetic') electromagneticChannels.push(entry);
    else if (dynamic === 'companionship') companionshipChannels.push(entry);
    else if (dynamic === 'dominance') dominanceChannels.push(entry);
    else compromiseChannels.push(entry);
  }

  return {
    chartA,
    chartB,
    combinedDefinedCenters,
    gateOwners,
    connectionChannels,
    electromagneticChannels,
    companionshipChannels,
    dominanceChannels,
    compromiseChannels,
    theme: resolveConnectionTheme(combinedDefinedCenters.size),
  };
}
