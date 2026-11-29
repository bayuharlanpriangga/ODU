// ============================================================================
// Orias Time & Celestial Chrono-Dial Utilities (Pure Functions)
// Formatting, parsing, sky-phase resolver & polar clock-hand angle math.
// ============================================================================

export interface OriasTimeValue {
  /** 24-hour value [0..23] */
  hours: number;
  /** Minute value [0..59] */
  minutes: number;
}

export type OriasTimeFormat = '24h' | '12h';
export type OriasSkyPhaseId = 'fajar' | 'siang' | 'senja' | 'malam';

export interface OriasSkyPhaseMeta {
  id: OriasSkyPhaseId;
  label: string;
  subtitle: string;
  gradientCss: string;
  accentHex: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  isNight: boolean;
}

export const ORIAS_SKY_PHASES: Record<OriasSkyPhaseId, OriasSkyPhaseMeta> = {
  fajar: {
    id: 'fajar',
    label: 'Fajar',
    subtitle: 'Cahaya Pagi',
    gradientCss: 'linear-gradient(135deg, #FFF3D1 0%, #FFE5EC 52%, #E5F4FF 100%)',
    accentHex: '#D97706',
    badgeBg: '#FFF8E1',
    badgeBorder: '#F5C451',
    badgeText: '#92400E',
    isNight: false,
  },
  siang: {
    id: 'siang',
    label: 'Siang',
    subtitle: 'Langit Cerah',
    gradientCss: 'linear-gradient(135deg, #E5F4FF 0%, #F4F9FF 55%, #FFF8D4 100%)',
    accentHex: '#0A549E',
    badgeBg: '#E9F5FF',
    badgeBorder: '#93D2FF',
    badgeText: '#0A549E',
    isNight: false,
  },
  senja: {
    id: 'senja',
    label: 'Senja',
    subtitle: 'Lembayung Astral',
    gradientCss: 'linear-gradient(135deg, #F3EAFF 0%, #FFEAD6 55%, #FFF5C2 100%)',
    accentHex: '#7C5AF0',
    badgeBg: '#F4EEFF',
    badgeBorder: '#CBB8FA',
    badgeText: '#5227CC',
    isNight: false,
  },
  malam: {
    id: 'malam',
    label: 'Malam',
    subtitle: 'Langit Bintang',
    gradientCss: 'linear-gradient(135deg, #21104F 0%, #371B82 58%, #1A1429 100%)',
    accentHex: '#FFD426',
    badgeBg: '#EFEAFE',
    badgeBorder: '#B79CF8',
    badgeText: '#3B1899',
    isNight: true,
  },
};

export function clampTimeValue(hours: number, minutes: number): OriasTimeValue {
  const h = Number.isFinite(hours) ? ((Math.floor(hours) % 24) + 24) % 24 : 0;
  const m = Number.isFinite(minutes) ? ((Math.floor(minutes) % 60) + 60) % 60 : 0;
  return { hours: h, minutes: m };
}

/**
 * Parses `"HH:MM"` or `"H:MM"` string into a validated `OriasTimeValue`.
 */
export function parseOriasTime(input: string | null | undefined): OriasTimeValue | null {
  if (!input) return null;
  const match = input.trim().match(/^(\d{1,2})\s*[:.]\s*(\d{1,2})(?:\s*(am|pm))?$/i);
  if (!match) return null;

  let h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const meridiem = match[3]?.toLowerCase();

  if (m < 0 || m > 59) return null;

  if (meridiem) {
    if (h < 1 || h > 12) return null;
    if (meridiem === 'am') {
      h = h === 12 ? 0 : h;
    } else {
      h = h === 12 ? 12 : h + 12;
    }
  } else if (h < 0 || h > 23) {
    return null;
  }

  return { hours: h, minutes: m };
}

export function formatTime24(time: OriasTimeValue): string {
  const safe = clampTimeValue(time.hours, time.minutes);
  return `${String(safe.hours).padStart(2, '0')}:${String(safe.minutes).padStart(2, '0')}`;
}

export function formatOriasTime(
  time: OriasTimeValue | null,
  format: OriasTimeFormat = '24h'
): string {
  if (!time) return '';
  const safe = clampTimeValue(time.hours, time.minutes);
  const mm = String(safe.minutes).padStart(2, '0');
  if (format === '24h') {
    return `${String(safe.hours).padStart(2, '0')}:${mm}`;
  }
  const period = safe.hours >= 12 ? 'PM' : 'AM';
  const h12 = safe.hours % 12 === 0 ? 12 : safe.hours % 12;
  return `${String(h12).padStart(2, '0')}:${mm} ${period}`;
}

/**
 * Maps an hour [0..23] to its Orias celestial sky phase (Fajar / Siang / Senja / Malam).
 */
export function getCelestialSkyPhase(hours: number): OriasSkyPhaseMeta {
  const h = clampTimeValue(hours, 0).hours;
  if (h >= 5 && h <= 8) return ORIAS_SKY_PHASES.fajar;
  if (h >= 9 && h <= 14) return ORIAS_SKY_PHASES.siang;
  if (h >= 15 && h <= 18) return ORIAS_SKY_PHASES.senja;
  return ORIAS_SKY_PHASES.malam;
}

/**
 * Converts a clock hand value (0..11 hours or 0..59 minutes) to clockwise degrees where 12 o'clock = 0°.
 */
export function clockValueToDeg(value: number, totalSteps: 12 | 60): number {
  const norm = ((value % totalSteps) + totalSteps) % totalSteps;
  return (norm / totalSteps) * 360;
}

/**
 * Computes Cartesian coordinates from a clockwise angle (0° at 12 o'clock).
 */
export function clockDegToPoint(
  degClockwiseFromTop: number,
  cx: number,
  cy: number,
  radius: number
): { x: number; y: number } {
  const rad = ((degClockwiseFromTop - 90) * Math.PI) / 180;
  return {
    x: cx + Math.cos(rad) * radius,
    y: cy + Math.sin(rad) * radius,
  };
}

/**
 * Computes clockwise angle [0, 360) where 12 o'clock = 0° from pointer (dx, dy) relative to dial center.
 */
export function pointToClockDeg(dx: number, dy: number): number {
  const rad = Math.atan2(dy, dx);
  const deg = (rad * 180) / Math.PI + 90;
  return deg < 0 ? deg + 360 : deg % 360;
}

/**
 * Resolves hour from pointer offset relative to dial center.
 * In 24h mode, inner ring (distRatio < 0.72) selects 13–23 & 00, outer ring selects 1–12.
 */
export function pointerToClockHour(
  dx: number,
  dy: number,
  distRatio: number,
  format: OriasTimeFormat,
  currentPeriodIsPm = false
): number {
  const deg = pointToClockDeg(dx, dy);
  const step12 = Math.round(deg / 30) % 12; // 0 = 12 o'clock, 1..11

  if (format === '12h') {
    const h12 = step12 === 0 ? 12 : step12;
    if (currentPeriodIsPm) {
      return h12 === 12 ? 12 : h12 + 12;
    }
    return h12 === 12 ? 0 : h12;
  }

  // 24h dual-ring dial: outer = 1..12, inner = 13..23 & 00
  const isInner = distRatio < 0.72;
  if (isInner) {
    return step12 === 0 ? 0 : step12 + 12;
  }
  return step12 === 0 ? 12 : step12;
}

/**
 * Resolves minute [0..59] from pointer offset relative to dial center (optional step snap).
 */
export function pointerToClockMinute(dx: number, dy: number, minuteStep = 1): number {
  const deg = pointToClockDeg(dx, dy);
  const raw = Math.round(deg / 6) % 60;
  const safeStep = Math.max(1, Math.min(30, Math.floor(minuteStep)));
  if (safeStep === 1) return raw;
  return (Math.round(raw / safeStep) * safeStep) % 60;
}
