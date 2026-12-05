export type OriasLoginMascotId = 'spirit' | 'owl' | 'cat';
export type OriasLoginMascotVariant = 'trio' | OriasLoginMascotId;

export type OriasLoginMascotMood =
  | 'idle'
  | 'typing'
  | 'password'
  | 'peeking'
  | 'loading'
  | 'error'
  | 'success';

export type OriasLoginAuthMode = 'signin' | 'signup' | 'forgot';

export type OriasPortalSealStage =
  | 'dormant'
  | 'outer-locked'
  | 'inner-charging'
  | 'aligned';

export interface OriasPortalSealState {
  progress: number;
  stage: OriasPortalSealStage;
  emailValid: boolean;
  passwordReady: boolean;
  nameReady: boolean;
  label: string;
  keyDistancePx: number;
  keyRotationDeg: number;
}

export interface OriasMantraStrength {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  tone: 'empty' | 'weak' | 'fair' | 'strong' | 'radiant';
}

export interface OriasMascotGaze {
  x: number;
  y: number;
}

export interface OriasFlightPoint {
  x: number;
  y: number;
}

export interface OriasMascotEnergyProfile {
  primaryColor: string;
  secondaryColor: string;
  glowColor: string;
  particleKind: 'crystal' | 'crescent' | 'witch-star';
  arcLiftPx: number;
  summonLabel: string;
}

export const MASCOT_ENERGY_PROFILES: Record<
  OriasLoginMascotId,
  OriasMascotEnergyProfile
> = {
  spirit: {
    primaryColor: '#49A6F2',
    secondaryColor: '#93D2FF',
    glowColor: 'rgba(73, 166, 242, 0.55)',
    particleKind: 'crystal',
    arcLiftPx: 68,
    summonLabel: 'Lumi merapal kunci kristal! ✦',
  },
  owl: {
    primaryColor: '#5227CC',
    secondaryColor: '#FFD426',
    glowColor: 'rgba(124, 90, 240, 0.58)',
    particleKind: 'crescent',
    arcLiftPx: 92,
    summonLabel: 'Noctis memanggil kunci astral! ✦',
  },
  cat: {
    primaryColor: '#7C5AF0',
    secondaryColor: '#FF85B3',
    glowColor: 'rgba(255, 133, 179, 0.54)',
    particleKind: 'witch-star',
    arcLiftPx: 78,
    summonLabel: 'Mochi menyulap kunci sihir! ✦',
  },
};

/**
 * Advances a mascot's continuous flight progress `t` in [0, 1] smoothly toward `target` (0 or 1),
 * supporting instant mid-air reversal when the form transitions between empty and non-empty.
 */
export function stepMascotFlightProgress(
  current: number,
  velocity: number,
  target: 0 | 1,
  dtSec: number,
  flightDurationSec = 1.75
): { progress: number; velocity: number; moving: boolean } {
  const safeDt = Math.min(0.05, Math.max(0.001, dtSec));
  const diff = target - current;

  if (Math.abs(diff) < 0.002 && Math.abs(velocity) < 0.01) {
    return { progress: target, velocity: 0, moving: false };
  }

  const maxSpeed = 1 / Math.max(0.4, flightDurationSec);
  // Smooth steering acceleration so mid-air U-turns curve naturally instead of snapping
  const desiredVel = Math.sign(diff) * Math.min(maxSpeed, Math.abs(diff) * 4.2 + 0.14);
  const steerRate = 7.5;
  const nextVel = velocity + (desiredVel - velocity) * Math.min(1, steerRate * safeDt);
  const rawNext = current + nextVel * safeDt;

  if (target === 1 && rawNext >= 1) {
    return { progress: 1, velocity: 0, moving: false };
  }
  if (target === 0 && rawNext <= 0) {
    return { progress: 0, velocity: 0, moving: false };
  }

  return {
    progress: Math.max(0, Math.min(1, rawNext)),
    velocity: nextVel,
    moving: true,
  };
}

/**
 * Evaluates a graceful quadratic flight arc between the card seat and the 3D gate target.
 */
export function evaluateFlightArcPoint(
  start: OriasFlightPoint,
  end: OriasFlightPoint,
  t: number,
  arcLiftPx = 76
): OriasFlightPoint {
  const clamped = Math.max(0, Math.min(1, t));
  const inv = 1 - clamped;
  const ctrlX = (start.x + end.x) / 2;
  const ctrlY = Math.min(start.y, end.y) - arcLiftPx;

  return {
    x: inv * inv * start.x + 2 * inv * clamped * ctrlX + clamped * clamped * end.x,
    y: inv * inv * start.y + 2 * inv * clamped * ctrlY + clamped * clamped * end.y,
  };
}

const BASIC_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmailLike(value: string): boolean {
  return BASIC_EMAIL_RE.test(value.trim());
}

/**
 * Computes how close the floating Crystal Key is to unlocking the Gatehouse keyhole.
 * Progress moves smoothly from 0% (dormant) -> 50% (email valid) -> 100% (ready to unlock).
 */
export function computePortalSealProgress(input: {
  email: string;
  password: string;
  mode: OriasLoginAuthMode;
  fullName?: string;
}): OriasPortalSealState {
  const { email, password, mode, fullName = '' } = input;
  const trimmedEmail = email.trim();
  const emailValid = isValidEmailLike(trimmedEmail);
  const nameReady = mode !== 'signup' || fullName.trim().length >= 2;

  if (mode === 'forgot') {
    const progress = emailValid ? 100 : trimmedEmail.length > 0 ? 45 : 0;
    const stage: OriasPortalSealStage =
      progress === 100
        ? 'aligned'
        : progress > 0
          ? 'outer-locked'
          : 'dormant';
    return {
      progress,
      stage,
      emailValid,
      passwordReady: true,
      nameReady: true,
      label:
        stage === 'aligned'
          ? 'Alamat siap menerima tautan reset ✦'
          : stage === 'outer-locked'
            ? 'Mencari alamat akunmu...'
            : 'Gerbang Menunggu Email',
      keyDistancePx: Math.round((1 - progress / 100) * 34),
      keyRotationDeg: Math.round(-22 + (progress / 100) * 22),
    };
  }

  const minPwd = mode === 'signup' ? 8 : 4;
  const pwdLen = password.length;
  const passwordReady = pwdLen >= minPwd;

  let progress = 0;
  if (mode === 'signup') {
    if (nameReady) progress += 20;
    else if (fullName.trim().length > 0) progress += 10;

    if (emailValid) progress += 40;
    else if (trimmedEmail.length > 0) progress += 18;

    if (passwordReady) progress += 40;
    else if (pwdLen > 0) progress += Math.round((pwdLen / minPwd) * 32);
  } else {
    if (emailValid) progress += 50;
    else if (trimmedEmail.length > 0) progress += 24;

    if (passwordReady) progress += 50;
    else if (pwdLen > 0) progress += Math.round((pwdLen / minPwd) * 40);
  }

  const clamped = Math.min(100, Math.max(0, progress));
  const stage: OriasPortalSealStage =
    clamped === 0
      ? 'dormant'
      : clamped >= 100
        ? 'aligned'
        : clamped >= 50
          ? 'inner-charging'
          : 'outer-locked';

  const label =
    stage === 'aligned'
      ? 'Kunci Kristal Siap Diputar ✦'
      : stage === 'inner-charging'
        ? 'Email Terbaca · Tinggal Sandi!'
        : stage === 'outer-locked'
          ? 'Gerbang Mulai Berkilau...'
          : 'Gerbang Masih Terkunci';

  return {
    progress: clamped,
    stage,
    emailValid,
    passwordReady,
    nameReady,
    label,
    keyDistancePx: Math.round((1 - clamped / 100) * 34),
    keyRotationDeg: Math.round(-24 + (clamped / 100) * 24),
  };
}

export function deriveGreetingName(email: string, fullName?: string): string {
  const cleanName = (fullName ?? '').trim();
  if (cleanName) return cleanName;

  const cleanEmail = email.trim();
  const localPart = cleanEmail.includes('@')
    ? cleanEmail.split('@')[0]
    : cleanEmail;

  const formatted = localPart
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

  return formatted || 'Pengelana';
}

export function evaluateMantraStrength(password: string): OriasMantraStrength {
  if (!password) {
    return { score: 0, label: 'Belum diisi', tone: 'empty' };
  }

  let points = 0;
  if (password.length >= 8) points += 1;
  if (password.length >= 12) points += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) points += 1;
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) points += 1;

  if (points <= 1) {
    return { score: 1, label: 'Masih Lemah', tone: 'weak' };
  }
  if (points === 2) {
    return { score: 2, label: 'Cukup Aman', tone: 'fair' };
  }
  if (points === 3) {
    return { score: 3, label: 'Kuat Berkristal', tone: 'strong' };
  }
  return { score: 4, label: 'Sangat Kuat ✦', tone: 'radiant' };
}

export function computeMascotGaze(
  textLength: number,
  maxRefLength = 28
): OriasMascotGaze {
  const safeMax = Math.max(1, maxRefLength);
  const clamped = Math.min(safeMax, Math.max(0, textLength));
  const normalized = clamped / safeMax;
  const x = Number(((normalized * 2 - 1) * 0.92).toFixed(3));
  const y = Number((0.45 + Math.sin(normalized * Math.PI) * 0.25).toFixed(3));
  return { x, y };
}

export const MASCOT_META: Record<
  OriasLoginMascotId,
  {
    name: string;
    role: string;
    charmLabel: string;
    charmLine: string;
    boopLines: readonly string[];
  }
> = {
  spirit: {
    name: 'Lumi',
    role: 'Roh Kristal',
    charmLabel: 'Pecahan Prisma',
    charmLine: 'Lumi menyala warna pelangi kristal! ✨',
    boopLines: [
      'Hehe geli~ ✨',
      'Kuncinya makin berkilau!',
      'Awas kesetrum prisma biru!',
      'Boop lagi? Oke siap! ✦',
    ],
  },
  owl: {
    name: 'Noctis',
    role: 'Burung Hantu Astral',
    charmLabel: 'Lonceng Bulan',
    charmLine: 'Hoo-hoo! Bulan sabit berdering, gerbang siap!',
    boopLines: [
      'Hoo-hoo! Sandimu aman!',
      'Aku nggak ngintip kok, janji!',
      'Kunci gerbang sudah hampir pas!',
      'Bulu astralku jangan diacak~',
    ],
  },
  cat: {
    name: 'Mochi',
    role: 'Kucing Penyihir',
    charmLabel: 'Bintang Catnip',
    charmLine: 'Meow!! Bintang favoritku!! ✦🐾',
    boopLines: [
      'Meow~ ayo masuk gerbang!',
      'Jangan senggol topiku... eh boleh!',
      'Prrrt... kasih aku bintang dong!',
      'Kuncinya diputar dikit lagi, nyaa! ✦',
    ],
  },
};

export function getMascotBoopLine(
  mascotId: OriasLoginMascotId,
  tapCount: number
): string {
  const lines = MASCOT_META[mascotId].boopLines;
  const idx = Math.abs(tapCount) % lines.length;
  return lines[idx];
}
