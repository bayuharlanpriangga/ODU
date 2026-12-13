export type OriasPortalShape =
  | 'star-iris'
  | 'diamond-rift'
  | 'prism-curtain'
  | 'crystal-arc';

export type OriasStaggerPattern = 'radial' | 'diagonal' | 'wave' | 'linear';

export interface OriasMagneticTiltState {
  rotateX: number;
  rotateY: number;
  translateX: number;
  translateY: number;
  glareX: number;
  glareY: number;
  glareOpacity: number;
}

export interface OriasNumberToken {
  kind: 'digit' | 'static';
  char: string;
  digit?: number;
  key: string;
}

const ASTRAL_GLYPHS = ['✦', '✧', '◇', '◈', '⊹', '⋆', '✺', '❖'] as const;

/**
 * Resolves the closed (start) and open (end) CSS `clip-path` values for OriasPortalReveal.
 * Uses matching polygon vertex counts where needed so CSS interpolation stays silky-smooth at 60fps.
 */
export function resolvePortalClipPaths(shape: OriasPortalShape): {
  closed: string;
  open: string;
} {
  switch (shape) {
    case 'star-iris':
      // 8-vertex 4-point star expanding cleanly past the bounding box so corners are never clipped once open
      return {
        closed:
          'polygon(50% 48%, 51% 49%, 52% 50%, 51% 51%, 50% 52%, 49% 51%, 48% 50%, 49% 49%)',
        open:
          'polygon(50% -48%, 118% -18%, 148% 50%, 118% 118%, 50% 148%, -18% 118%, -48% 50%, -18% -18%)',
      };
    case 'diamond-rift':
      return {
        closed: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
        open: 'polygon(50% -60%, 160% 50%, 50% 160%, -60% 50%)',
      };
    case 'prism-curtain':
      return {
        closed: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)',
        open: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      };
    case 'crystal-arc':
      return {
        closed: 'circle(0% at 50% 52%)',
        open: 'circle(115% at 50% 52%)',
      };
  }
}

/**
 * Computes bounded stagger delay (ms) for an item in a grid/list based on distance
 * from `originIndex` using radial, diagonal, wave, or linear propagation.
 */
export function computeSpellStaggerDelay(
  index: number,
  columns: number,
  originIndex = 0,
  stepMs = 68,
  maxDelayMs = 640,
  pattern: OriasStaggerPattern = 'radial'
): number {
  if (index < 0 || stepMs <= 0) return 0;
  const safeCols = Math.max(1, Math.floor(columns));
  const safeOrigin = Math.max(0, Math.floor(originIndex));

  const row = Math.floor(index / safeCols);
  const col = index % safeCols;
  const oRow = Math.floor(safeOrigin / safeCols);
  const oCol = safeOrigin % safeCols;

  let distance = 0;
  switch (pattern) {
    case 'radial':
      distance = Math.hypot(row - oRow, col - oCol);
      break;
    case 'diagonal':
      distance = Math.abs(row - oRow) + Math.abs(col - oCol);
      break;
    case 'wave':
      distance = Math.abs(col - oCol) * 0.85 + Math.abs(row - oRow) * 0.45;
      break;
    case 'linear':
      distance = Math.abs(index - safeOrigin);
      break;
  }

  return Math.min(Math.round(distance * stepMs), maxDelayMs);
}

/**
 * Computes bounded 3D prism tilt, magnetic pull offset, and specular sheen coordinates
 * from normalized pointer coordinates in [-1, 1].
 */
export function computeMagneticPrismTilt(
  normX: number,
  normY: number,
  maxTiltDeg = 9,
  magneticPullPx = 6
): OriasMagneticTiltState {
  const cx = Math.max(-1, Math.min(1, Number.isFinite(normX) ? normX : 0));
  const cy = Math.max(-1, Math.min(1, Number.isFinite(normY) ? normY : 0));
  const intensity = Math.min(1, Math.hypot(cx, cy));

  return {
    rotateX: Number((-cy * maxTiltDeg).toFixed(3)),
    rotateY: Number((cx * maxTiltDeg).toFixed(3)),
    translateX: Number((cx * magneticPullPx).toFixed(2)),
    translateY: Number((cy * magneticPullPx).toFixed(2)),
    glareX: Number((50 + cx * 38).toFixed(2)),
    glareY: Number((50 + cy * 38).toFixed(2)),
    glareOpacity: Number((0.18 + intensity * 0.34).toFixed(3)),
  };
}

/**
 * Formats a numeric value and splits it into individual digit reels and static separators
 * for OriasAlchemicalNumber spring odometer rendering.
 */
export function tokenizeAlchemicalNumber(
  value: number,
  options: {
    decimals?: number;
    locale?: string;
    useGrouping?: boolean;
  } = {}
): OriasNumberToken[] {
  const { decimals = 0, locale = 'id-ID', useGrouping = true } = options;
  const safeVal = Number.isFinite(value) ? value : 0;
  const safeDecimals = Math.max(0, Math.min(6, Math.floor(decimals)));

  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: safeDecimals,
    maximumFractionDigits: safeDecimals,
    useGrouping,
  }).format(safeVal);

  const chars = Array.from(formatted);
  const total = chars.length;

  return chars.map((char, idx) => {
    const rightPos = total - idx;
    if (char >= '0' && char <= '9') {
      return {
        kind: 'digit',
        char,
        digit: Number(char),
        key: `d-r${rightPos}`,
      };
    }
    return {
      kind: 'static',
      char,
      key: `s-r${rightPos}-${char}`,
    };
  });
}

/**
 * Deterministically builds a single frame of OriasWhisperText "arcane-decode" mode,
 * cycling unresolved characters through Orias astral glyphs while locking resolved ones left-to-right.
 */
export function buildWhisperDecodeFrame(
  targetText: string,
  progress: number,
  frameStep = 0
): string {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  if (clamped >= 1) return targetText;

  const chars = Array.from(targetText);
  const len = chars.length;
  if (len === 0) return '';

  const lockedCount = Math.floor(clamped * len);
  const scrambleWindow = Math.max(2, Math.ceil(len * 0.24));

  return chars
    .map((ch, idx) => {
      if (/\s/.test(ch)) return ch;
      if (idx < lockedCount) return ch;
      if (idx < lockedCount + scrambleWindow) {
        const glyphIdx = Math.abs(idx * 7 + frameStep * 3) % ASTRAL_GLYPHS.length;
        return ASTRAL_GLYPHS[glyphIdx];
      }
      return '·';
    })
    .join('');
}
