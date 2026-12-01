import type { OriasMbtiCode } from './typologyCatalog';

export interface RigSpringResult {
  value: number;
  velocity: number;
}

export interface FluidRigState {
  /** Continuous animation clock in seconds */
  time: number;
  /** Smooth hover/engagement energy (0 = calm idle, 1 = full fluid choreography) */
  hoverEnergy: number;
  /** Smooth click/action flourish energy (0..1 bell-like boost) */
  actionEnergy: number;
  /** Remaining action boost timer in seconds */
  actionTimer: number;
  /** Smoothed normalized pointer X (-1..1) */
  ptrX: number;
  /** Smoothed normalized pointer Y (-1..1) */
  ptrY: number;
  /** Pointer X spring velocity */
  ptrVx: number;
  /** Pointer Y spring velocity */
  ptrVy: number;
}

export interface FluidRigInput {
  /** Whether pointer is currently hovering/engaged over the stage */
  hovered: boolean;
  /** Target normalized pointer X (-1..1) */
  targetX: number;
  /** Target normalized pointer Y (-1..1) */
  targetY: number;
  /** Elapsed frame time in seconds */
  dt: number;
}

export interface FluidRigCssVars {
  '--bone-torso-x': string;
  '--bone-torso-y': string;
  '--bone-torso-rot': string;
  '--bone-head-x': string;
  '--bone-head-y': string;
  '--bone-head-rot': string;
  '--bone-hair-rot': string;
  '--bone-hair-x': string;
  '--bone-eye-x': string;
  '--bone-eye-y': string;
  '--bone-blink-y': string;
  '--bone-brow-y': string;
  '--bone-brow-rot': string;
  '--bone-mouth-sy': string;
  '--bone-happy-op': string;
  '--bone-open-op': string;
  '--bone-arm-r-rot': string;
  '--bone-arm-r-y': string;
  '--bone-arm-l-rot': string;
  '--bone-arm-l-y': string;
  '--bone-prop-x': string;
  '--bone-prop-y': string;
  '--bone-prop-rot': string;
  '--bone-sub-x': string;
  '--bone-sub-y': string;
  '--bone-sub-rot': string;
  '--bone-sub-scale': string;
  '--bone-glint-x': string;
  '--bone-glow-scale': string;
  '--bone-shadow-sx': string;
}

/** Graceful duration of click/action flourish envelope in milliseconds */
export const MBTI_EMOTE_DURATION_MS = 2200;

export const MBTI_EMOTE_LABELS: Record<OriasMbtiCode, string> = {
  // Analysts (Ungu)
  INTJ: 'Skakmat',
  INTP: 'Eksperimen',
  ENTJ: 'Komando',
  ENTP: 'Eureka',
  // Diplomats (Hijau)
  INFJ: 'Lentera',
  INFP: 'Puisi',
  ENFJ: 'Inspirasi',
  ENFP: 'Konfeti',
  // Sentinels (Biru)
  ISTJ: 'Verifikasi',
  ISFJ: 'Perisai',
  ESTJ: 'Keputusan',
  ESFJ: 'Harmoni',
  // Explorers (Kuning)
  ISTP: 'Mekanik',
  ISFP: 'Kanvas',
  ESTP: 'Swagger',
  ESFP: 'Panggung',
};

/**
 * Critically-damped spring integrator for velvety pointer gaze tracking.
 * Clamps dt to 0.05s so background tab switches never destabilize velocity.
 */
export function stepRigSpring(
  current: number,
  target: number,
  velocity: number,
  stiffness = 58,
  damping = 14,
  dt = 1 / 60
): RigSpringResult {
  const safeDt = Math.max(0.001, Math.min(0.05, dt));
  const force = (target - current) * stiffness;
  const nextVel = (velocity + force * safeDt) * Math.exp(-damping * safeDt);
  const nextVal = current + nextVel * safeDt;
  return { value: nextVal, velocity: nextVel };
}

/** Frame-rate independent exponential smoothing (zero overshoot, silky blend) */
export function dampValue(current: number, target: number, lambda: number, dt: number): number {
  const safeDt = Math.max(0.001, Math.min(0.05, dt));
  return current + (target - current) * (1 - Math.exp(-lambda * safeDt));
}

export function createRigState(): FluidRigState {
  return {
    time: 0,
    hoverEnergy: 0,
    actionEnergy: 0,
    actionTimer: 0,
    ptrX: 0,
    ptrY: 0,
    ptrVx: 0,
    ptrVy: 0,
  };
}

/** Smoothly trigger the signature character flourish without snapping any bone */
export function triggerRigAction(state: FluidRigState): void {
  state.actionTimer = MBTI_EMOTE_DURATION_MS / 1000;
}

/**
 * Advances the continuous 60fps skeletal rig state.
 * Smoothly blends idle <-> hover <-> action flourish with zero abrupt jumps.
 */
export function advanceRigState(state: FluidRigState, input: FluidRigInput): FluidRigState {
  const dt = Math.max(0.001, Math.min(0.05, input.dt));
  state.time += dt;

  // Silky exponential blend into/out of hover choreography (tau ~0.32s in, ~0.48s out)
  const hoverTarget = input.hovered ? 1 : 0;
  const hoverLambda = input.hovered ? 3.2 : 2.1;
  state.hoverEnergy = dampValue(state.hoverEnergy, hoverTarget, hoverLambda, dt);

  // Smooth action flourish swell & natural decay
  if (state.actionTimer > 0) {
    state.actionTimer = Math.max(0, state.actionTimer - dt);
  }
  const actionTarget = state.actionTimer > 0.45 ? 1 : 0;
  const actionLambda = actionTarget > state.actionEnergy ? 4.2 : 2.3;
  state.actionEnergy = dampValue(state.actionEnergy, actionTarget, actionLambda, dt);

  // Velvety pointer gaze tracking (slow, calm, zero twitch)
  const clampedTx = Math.max(-1, Math.min(1, input.targetX));
  const clampedTy = Math.max(-1, Math.min(1, input.targetY));
  const sx = stepRigSpring(state.ptrX, clampedTx, state.ptrVx, 56, 14.5, dt);
  const sy = stepRigSpring(state.ptrY, clampedTy, state.ptrVy, 56, 14.5, dt);
  state.ptrX = sx.value;
  state.ptrVx = sx.velocity;
  state.ptrY = sy.value;
  state.ptrVy = sy.velocity;

  return state;
}

/**
 * Organic cosine eyelid blink curve (every 4.6s, smooth ~180ms close-and-open).
 */
export function computeBlinkScaleY(timeSec: number, period = 4.6): number {
  const phase = timeSec % period;
  const blinkStart = period - 0.22;
  if (phase < blinkStart) return 1;
  const u = (phase - blinkStart) / 0.22; // 0..1
  const dip = Math.sin(u * Math.PI); // 0 -> 1 -> 0 smoothly
  return Math.max(0.08, 1 - 0.92 * dip * dip);
}

function fmt(n: number, unit: string): string {
  const rounded = Number(n.toFixed(2)) || 0;
  return `${rounded}${unit}`;
}

function fmtNum(n: number): string {
  return `${Number(n.toFixed(3)) || 0}`;
}

/**
 * Evaluates silky, phase-lagged harmonic skeletal bone transforms (16Personalities-grade
 * continuous overlapping action & follow-through) for all 16 MBTI characters.
 */
export function evaluateFluidRigVars(
  type: OriasMbtiCode,
  state: Readonly<FluidRigState>
): FluidRigCssVars {
  const t = state.time;
  const px = Math.max(-1, Math.min(1, state.ptrX));
  const py = Math.max(-1, Math.min(1, state.ptrY));

  // Combined smooth motion energy: calm baseline idle -> active hover (1.0) -> action peak (1.38)
  const active = Math.min(1.38, state.hoverEnergy + state.actionEnergy * 0.95);
  const calmBreath = Math.sin(t * 1.45);
  const w = t * 2.15; // Slow, graceful ~2.9s choreography loop (never jerky!)

  // Phase-lagged harmonic waves (Disney overlapping action & follow-through)
  const waveMain = Math.sin(w);
  const waveLag1 = Math.sin(w - 0.42); // Head trails torso
  const waveLag2 = Math.sin(w - 0.78); // Arms & secondary hair trail head
  const waveLag3 = Math.sin(w - 1.15); // Floating props & accents trail arms
  const waveCos = Math.cos(w - 0.55);

  // Subtle calm breathing baseline (always alive even before hover)
  let torsoX = px * 1.4 + waveMain * 1.1 * active;
  let torsoY = calmBreath * -1.4 + Math.sin(w * 2) * -1.1 * active;
  let torsoRot = px * 1.6 + calmBreath * 0.45 + waveMain * 2.1 * active;

  let headX = px * 1.8 + waveLag1 * 1.2 * active;
  let headY = py * 1.1 + calmBreath * -0.5 + waveLag1 * 0.9 * active;
  let headRot = px * 3.8 + calmBreath * 0.6 + waveLag1 * 4.2 * active;

  let hairRot = -headRot * 0.32 + waveLag2 * 2.6 * active;
  let hairX = -px * 1.1 + waveLag2 * 1.5 * active;

  let eyeX = px * 2.3;
  let eyeY = py * 1.5;
  const blinkY = computeBlinkScaleY(t);

  let browY = -0.7 * active + Math.sin(w - 0.25) * -0.9 * active;
  let browRot = 0;
  let mouthSy = 1 + 0.04 * active;
  let happyOp = 0;

  let armRRot = 0;
  let armRY = 0;
  let armLRot = 0;
  let armLY = 0;

  let propX = 0;
  let propY = Math.sin(t * 1.7) * -2.2;
  let propRot = 0;

  let subX = 0;
  let subY = 0;
  let subRot = 0;
  let subScale = 1;

  let glintX = px * 5.2;
  let glowScale = 1 + Math.sin(t * 1.8) * 0.04;

  const warmHappyCurve = () => {
    const warmPeak = Math.max(0, Math.sin(w - 0.4)) * state.hoverEnergy * 0.65;
    return Math.min(
      1,
      Math.max(0, state.actionEnergy * 1.25 + (warmPeak > 0.48 ? (warmPeak - 0.48) * 3.5 : 0))
    );
  };

  // Bespoke 60fps fluid choreography per MBTI archetype (slow, graceful arcs, zero twitch!)
  switch (type) {
    // =========================================================================
    // ANALYSTS (Ungu)
    // =========================================================================
    case 'INTJ': {
      torsoRot = px * 1.4 + calmBreath * 0.35 + waveMain * 1.8 * active;
      headRot = px * 3.2 + (2.6 + waveLag1 * 3.6) * active;
      eyeX = px * 2.1 + (0.9 + waveLag1 * 0.7) * active;
      eyeY = py * 1.3 + 0.6 * active;
      browY = -1.2 * active - state.actionEnergy * 1.0;

      armLRot = (waveLag1 * -3.6 - 1.2) * active + calmBreath * -0.6;
      armLY = waveLag1 * -1.2 * active;
      armRRot = (-4.5 + waveLag2 * -5.8) * active + calmBreath * -0.8 + py * 2.2;
      armRY = (-2.2 + waveLag2 * -2.0) * active;

      propX = px * 2.6 + waveCos * 2.2 * active;
      propY = Math.sin(t * 1.65) * -2.6 + (-6.5 + waveLag3 * -4.5) * active;
      propRot = waveLag3 * 3.2 * active;

      const kingLift = Math.max(0, 0.5 + 0.5 * Math.sin(w - 0.6)) * active;
      subX = (Math.sin(w - 0.85) * 6.5 + state.actionEnergy * 7.5) * Math.min(1, active);
      subY = -12.5 * kingLift - state.actionEnergy * 7.5;
      subRot = Math.cos(w - 0.85) * 4.5 * active;
      subScale = 1 + 0.1 * kingLift + state.actionEnergy * 0.06;
      break;
    }

    case 'INTP': {
      // Curious scientist: gentle chin-tilt, swirling Erlenmeyer flask lift, trailing ponytail & rising bubbles
      torsoRot = px * 1.5 + calmBreath * 0.4 + waveMain * 2.2 * active;
      headRot = px * 3.8 + (-3.2 + waveLag1 * 4.6) * active;
      hairRot = -headRot * 0.55 + waveLag2 * 5.4 * active;
      hairX = -px * 1.4 + waveLag2 * 2.2 * active;
      eyeX = px * 2.1 + (1.2 + waveLag1 * 0.8) * active;
      browY = -1.2 * active - state.actionEnergy * 1.1;

      armLRot = (-2.8 + waveLag1 * -3.8) * active + calmBreath * -0.6;
      armLY = waveLag1 * -1.4 * active;
      armRRot = (-6.5 + waveLag2 * -6.4) * active + calmBreath * -0.8 + py * 2.2;
      armRY = (-3.2 + waveLag2 * -2.6) * active;

      subY = Math.sin(t * 2.2) * -3.2 + (-8.5 + waveLag3 * -4.5 - state.actionEnergy * 6.5) * active;
      subX = Math.sin(w - 0.9) * 3.8 * active;
      subScale = 1 + 0.14 * active + 0.14 * state.actionEnergy;
      glowScale = 1 + 0.06 * Math.sin(t * 2.0) + 0.24 * active + 0.16 * state.actionEnergy;
      glintX = px * 4.8 + (Math.sin(w - 0.5) * 6.2 + state.actionEnergy * 3.8) * active;
      break;
    }

    case 'ENTJ': {
      // Commander: upright poise, decisive crystal baton raise & commanding aura pulse
      torsoRot = px * 1.3 + calmBreath * 0.35 + waveMain * 1.9 * active;
      headRot = px * 3.0 + (1.5 + waveLag1 * 3.4) * active;
      browY = -1.1 * active - state.actionEnergy * 0.9;
      browRot = 1.4 * active;

      armLRot = (waveLag1 * -2.6 - 1.4) * active + calmBreath * -0.4;
      armRRot = (-7.5 + waveLag2 * -7.2) * active + calmBreath * -0.8 + py * 2.0;
      armRY = (-3.5 + waveLag2 * -2.8) * active;

      propX = px * 2.4 + waveCos * 2.8 * active;
      propY = Math.sin(t * 1.75) * -2.4 + (-8.0 + waveLag3 * -4.2 - state.actionEnergy * 5.0) * active;
      propRot = waveLag3 * 8.0 * active;
      glowScale = 1 + 0.05 * Math.sin(t * 1.9) + 0.24 * active + 0.18 * state.actionEnergy;
      break;
    }

    case 'ENTP': {
      // Debater: animated witty groove, expressive pointing right hand, prism card tilt & glowing eureka orb
      torsoX = px * 1.7 + waveMain * 1.6 * active;
      torsoRot = px * 1.9 + calmBreath * 0.5 + waveMain * 2.9 * active;
      headRot = px * 4.0 + (-2.0 + waveLag1 * 5.0) * active;
      hairRot = -headRot * 0.36 + waveLag2 * 3.2 * active;
      browY = (-1.4 + Math.sin(w - 0.3) * -1.4 - state.actionEnergy * 1.2) * active;
      mouthSy = 1 + 0.08 * active + 0.06 * state.actionEnergy;

      armRRot = (-5.0 + waveLag2 * 8.8) * active + calmBreath * 0.8 + py * 2.8;
      armRY = waveLag2 * -2.0 * active;
      armLRot = (5.5 + waveLag1 * 5.8) * active + calmBreath * 0.6;
      armLY = (-2.6 + waveLag1 * -2.2) * active;

      propX = px * 2.8 + Math.sin(w - 0.7) * 4.5 * active;
      propY = Math.sin(t * 1.85) * -2.6 + (-9.5 + waveLag3 * -4.8 - state.actionEnergy * 7.0) * active;
      propRot = Math.sin(w - 1.0) * 10 * active;
      subY = Math.sin(t * 2.1) * -2.4 + (-6.5 - state.actionEnergy * 6.0) * active;
      subScale = 1 + 0.16 * active + 0.18 * state.actionEnergy;
      glintX = px * 5.0 + (Math.sin(w - 0.45) * 6.8 + state.actionEnergy * 4.0) * active;
      break;
    }

    // =========================================================================
    // DIPLOMATS (Hijau)
    // =========================================================================
    case 'INFJ': {
      torsoRot = px * 1.5 + calmBreath * 0.5 + waveMain * 2.4 * active;
      headRot = px * 3.5 + waveLag1 * 5.2 * active;
      hairRot = -headRot * 0.42 + waveLag2 * 3.8 * active;
      hairX = -px * 1.4 + waveLag2 * 2.4 * active;
      browY = -1.3 * active;
      happyOp = warmHappyCurve();

      armRRot = (2.8 + waveLag1 * 3.6) * active + calmBreath * 0.6;
      armRY = (-4.5 + waveLag1 * -3.8) * active;
      glowScale = 1 + 0.05 * Math.sin(t * 1.9) + 0.24 * active + 0.16 * state.actionEnergy;

      armLRot = (-7.5 + waveLag2 * -6.5) * active + calmBreath * -0.9 - py * 2.2;
      armLY = waveLag2 * -1.8 * active;

      propX = px * 3.2 + Math.sin(w - 0.7) * 5.5 * active;
      propY = Math.sin(t * 1.8) * -2.8 + (-10.5 + Math.cos(w * 2 - 0.8) * 3.8 - state.actionEnergy * 6.5) * active;
      propRot = Math.sin(w - 1.05) * 14 * active;
      break;
    }

    case 'INFP': {
      // Dreamy Mediator: gentle sway, cradling glowing poetry journal, reaching toward fluttering butterfly
      torsoRot = px * 1.5 + calmBreath * 0.55 + waveMain * 2.5 * active;
      headRot = px * 3.6 + (2.0 + waveLag1 * 5.0) * active;
      hairRot = -headRot * 0.46 + waveLag2 * 4.2 * active;
      hairX = -px * 1.4 + waveLag2 * 2.4 * active;
      browY = -1.2 * active;
      happyOp = warmHappyCurve();

      armLRot = (3.2 + waveLag1 * 3.8) * active + calmBreath * 0.5;
      armLY = (-2.6 + waveLag1 * -2.2) * active;
      armRRot = (-6.5 + waveLag2 * -6.4) * active + calmBreath * -0.8 + py * 2.0;
      armRY = (-2.4 + waveLag2 * -2.0) * active;

      // Butterfly gentle figure-8 flutter
      propX = px * 3.4 + Math.sin(w - 0.6) * 6.5 * active;
      propY = Math.sin(t * 1.9) * -3.0 + (-10.5 + Math.cos(w * 2 - 0.7) * 4.2 - state.actionEnergy * 7.0) * active;
      propRot = Math.sin(w - 0.9) * 15 * active;
      subY = Math.sin(t * 1.7) * -2.2 + (-8.0 + waveLag3 * -4.0 - state.actionEnergy * 5.5) * active;
      subRot = waveLag3 * 12 * active;
      glowScale = 1 + 0.05 * Math.sin(t * 1.8) + 0.24 * active + 0.16 * state.actionEnergy;
      break;
    }

    case 'ENFJ': {
      // Heroic Protagonist: radiant light-sword raise, billowing capelet, welcoming left arm & harmony stars
      torsoRot = px * 1.6 + calmBreath * 0.45 + waveMain * 2.3 * active;
      headRot = px * 3.5 + (-1.5 + waveLag1 * 4.4) * active;
      hairRot = -headRot * 0.44 + waveLag2 * 4.4 * active;
      hairX = -px * 1.5 + waveLag2 * 2.4 * active;
      happyOp = warmHappyCurve();
      mouthSy = 1 + 0.08 * active + 0.06 * state.actionEnergy;

      armRRot = (-7.8 + waveLag2 * -6.8) * active + calmBreath * -0.8 + py * 2.2;
      armRY = (-4.0 + waveLag2 * -3.2) * active;
      armLRot = (6.8 + waveLag1 * 6.2) * active + calmBreath * 0.8 - py * 2.0;
      armLY = (-2.2 + waveLag1 * -1.8) * active;

      propX = px * 2.8 + Math.sin(w - 0.8) * 5.2 * active;
      propY = Math.sin(t * 1.85) * -2.6 + (-9.5 + waveLag3 * -4.5 - state.actionEnergy * 6.5) * active;
      propRot = waveLag3 * 16 * active;
      glowScale = 1 + 0.06 * Math.sin(t * 2.0) + 0.28 * active + 0.2 * state.actionEnergy;
      break;
    }

    case 'ENFP': {
      // Enthusiastic Campaigner: buoyant rhythm, swishing twintails, waving confetti star wand & joyful sparkle
      torsoX = px * 1.8 + waveMain * 1.8 * active;
      torsoY = calmBreath * -1.6 + (-2.0 + Math.sin(w * 2) * -2.0) * active;
      torsoRot = px * 2.0 + calmBreath * 0.6 + waveMain * 3.2 * active;
      headRot = px * 4.2 + waveLag1 * 5.4 * active;
      hairRot = -headRot * 0.55 + waveLag2 * 6.2 * active;
      hairX = -px * 1.6 + waveLag2 * 2.8 * active;
      happyOp = warmHappyCurve();
      mouthSy = 1 + 0.1 * active + 0.08 * state.actionEnergy;

      armRRot = (-8.5 + waveLag2 * -8.2) * active + calmBreath * -0.9 + py * 2.4;
      armRY = (-3.6 + waveLag2 * -2.8) * active;
      armLRot = (7.2 + waveLag1 * 7.4) * active + calmBreath * 0.8 - py * 2.2;
      armLY = (-2.4 + waveLag1 * -2.0) * active;

      propX = px * 3.0 + Math.sin(w - 0.7) * 5.8 * active;
      propY = Math.sin(t * 2.0) * -2.8 + (-10.0 + waveLag3 * -4.8 - state.actionEnergy * 7.0) * active;
      propRot = Math.sin(w - 1.0) * 16 * active;
      subX = -Math.sin(w - 0.85) * 4.5 * active;
      subY = Math.sin(t * 1.9) * -2.4 + (-8.0 + Math.cos(w * 2) * 3.2 - state.actionEnergy * 6.0) * active;
      subRot = waveLag3 * -14 * active;
      glowScale = 1 + 0.06 * Math.sin(t * 2.1) + 0.26 * active + 0.18 * state.actionEnergy;
      break;
    }

    // =========================================================================
    // SENTINELS (Biru)
    // =========================================================================
    case 'ISTJ': {
      torsoRot = px * 1.2 + calmBreath * 0.3 + waveMain * 1.5 * active;
      headRot = px * 2.8 + (1.8 + waveLag1 * 3.2) * active;
      headY = py * 0.9 + (0.8 + Math.sin(w * 2 - 0.4) * 1.3) * active;
      eyeX = px * 1.9 + (0.9 + waveLag1 * 0.9) * active;
      eyeY = py * 1.2 + 0.5 * active;

      armLRot = (-5.5 + waveLag1 * -3.6) * active + calmBreath * -0.5;
      armLY = (-2.8 + waveLag1 * -2.2) * active;
      armRRot = (5.5 + waveLag2 * 7.8) * active + calmBreath * 0.7 + py * 2.0;
      armRY = Math.cos(w - 0.7) * -1.8 * active;

      subScale = 1 + 0.16 * active + 0.18 * state.actionEnergy + Math.sin(w - 0.9) * 0.06 * active;
      subRot = (waveLag3 * 12 + state.actionEnergy * 14) * active;
      glintX = px * 4.5 + (Math.sin(w - 0.5) * 6.5 + state.actionEnergy * 4.5) * active;
      break;
    }

    case 'ISFJ': {
      // Warm Defender: cradling luminous Crystal Heart-Shield, reassuring right-hand welcome, serene smile
      torsoRot = px * 1.4 + calmBreath * 0.45 + waveMain * 2.1 * active;
      headRot = px * 3.4 + waveLag1 * 4.6 * active;
      hairRot = -headRot * 0.36 + waveLag2 * 3.0 * active;
      happyOp = warmHappyCurve();

      armLRot = (-4.5 + waveLag1 * -4.2) * active + calmBreath * -0.6;
      armLY = (-3.2 + waveLag1 * -2.6) * active;
      armRRot = (6.8 + waveLag2 * 6.5) * active + calmBreath * 0.8 - py * 2.0;
      armRY = (-2.0 + waveLag2 * -1.6) * active;

      subY = Math.sin(t * 1.8) * -2.4 + (-8.5 + waveLag3 * -4.2 - state.actionEnergy * 6.0) * active;
      subScale = 1 + 0.14 * active + 0.16 * state.actionEnergy;
      glowScale = 1 + 0.05 * Math.sin(t * 1.8) + 0.26 * active + 0.18 * state.actionEnergy;
      break;
    }

    case 'ESTJ': {
      // Decisive Executive: firm gavel swing arc, approving nod, charter grip & golden seal pulse
      torsoRot = px * 1.3 + calmBreath * 0.32 + waveMain * 1.8 * active;
      headRot = px * 2.8 + (1.4 + waveLag1 * 3.2) * active;
      headY = py * 0.9 + (0.7 + Math.sin(w * 2 - 0.3) * 1.2) * active;
      browY = -1.0 * active - state.actionEnergy * 0.8;

      armLRot = (2.8 + waveLag1 * 2.8) * active + calmBreath * 0.4;
      armLY = (-1.8 + waveLag1 * -1.4) * active;
      armRRot = (-6.5 + waveLag2 * -8.2) * active + calmBreath * -0.7 + py * 2.2;
      armRY = (-3.2 + waveLag2 * -2.4) * active;

      propY = Math.sin(t * 1.75) * -2.2 + (-7.5 + waveLag3 * -3.8 - state.actionEnergy * 6.0) * active;
      propRot = waveLag3 * 10 * active;
      glintX = px * 4.6 + (Math.sin(w - 0.5) * 6.4 + state.actionEnergy * 4.2) * active;
      break;
    }

    case 'ESFJ': {
      // Cheerful Consul: warm friendly wave with right hand, presenting glowing bouquet with left, joyful smile
      torsoRot = px * 1.6 + calmBreath * 0.5 + waveMain * 2.5 * active;
      headRot = px * 3.8 + (-1.5 + waveLag1 * 4.8) * active;
      hairRot = -headRot * 0.38 + waveLag2 * 3.4 * active;
      happyOp = warmHappyCurve();
      mouthSy = 1 + 0.08 * active + 0.06 * state.actionEnergy;

      armRRot = (-7.5 + waveLag2 * -8.6) * active + calmBreath * -0.9 + py * 2.2;
      armRY = (-3.2 + waveLag2 * -2.4) * active;
      armLRot = (5.0 + waveLag1 * 4.8) * active + calmBreath * 0.6;
      armLY = (-3.0 + waveLag1 * -2.4) * active;

      propX = px * 2.6 + Math.sin(w - 0.7) * 4.4 * active;
      propY = Math.sin(t * 1.85) * -2.6 + (-9.5 + waveLag3 * -4.4 - state.actionEnergy * 6.5) * active;
      propRot = Math.sin(w - 0.95) * 12 * active;
      glowScale = 1 + 0.05 * Math.sin(t * 1.9) + 0.24 * active + 0.16 * state.actionEnergy;
      break;
    }

    // =========================================================================
    // EXPLORERS (Kuning)
    // =========================================================================
    case 'ISTP': {
      // Cool Virtuoso: laid-back stance, smooth steel wrench shoulder-rock, forehead goggle glint & turning gear
      torsoRot = px * 1.5 + calmBreath * 0.4 + waveMain * 2.1 * active;
      headRot = px * 3.4 + (-2.2 + waveLag1 * 4.0) * active;
      browY = (-0.9 + Math.sin(w - 0.3) * -1.0 - state.actionEnergy * 0.9) * active;

      armLRot = (2.4 + waveLag1 * 2.6) * active + calmBreath * 0.4;
      armRRot = (-5.5 + waveLag2 * -7.8) * active + calmBreath * -0.7 + py * 2.2;
      armRY = (-2.6 + waveLag2 * -2.0) * active;

      propX = px * 2.2 + waveCos * 2.4 * active;
      propY = Math.sin(t * 1.7) * -2.4 + (-6.5 + waveLag3 * -3.5) * active;
      propRot = (t * 22 + state.actionEnergy * 32) % 360;
      glintX = px * 5.0 + (Math.sin(w - 0.45) * 6.6 + state.actionEnergy * 4.0) * active;
      break;
    }

    case 'ISFP': {
      // Free-spirited Adventurer: graceful painter's brush glide, tilted palette, flowing brushstroke ribbon
      torsoRot = px * 1.6 + calmBreath * 0.5 + waveMain * 2.5 * active;
      headRot = px * 3.6 + (1.8 + waveLag1 * 4.8) * active;
      hairRot = -headRot * 0.44 + waveLag2 * 4.0 * active;
      hairX = -px * 1.3 + waveLag2 * 2.2 * active;
      happyOp = warmHappyCurve();

      armLRot = (5.2 + waveLag1 * 4.8) * active + calmBreath * 0.6;
      armLY = (-2.8 + waveLag1 * -2.4) * active;
      armRRot = (-6.8 + waveLag2 * -8.4) * active + calmBreath * -0.8 + py * 2.4;
      armRY = (-3.2 + waveLag2 * -2.6) * active;

      propX = px * 3.0 + Math.sin(w - 0.7) * 5.2 * active;
      propY = Math.sin(t * 1.85) * -2.6 + (-9.0 + Math.cos(w * 2 - 0.8) * 3.8 - state.actionEnergy * 6.0) * active;
      propRot = Math.sin(w - 0.95) * 10 * active;
      subY = Math.sin(t * 2.0) * -2.5 + (-7.5 - state.actionEnergy * 6.5) * active;
      subScale = 1 + 0.14 * active + 0.16 * state.actionEnergy;
      break;
    }

    case 'ESTP': {
      torsoX = px * 1.8 + waveMain * 1.8 * active;
      torsoY = calmBreath * -1.5 + (-1.8 + Math.sin(w * 2) * -1.8) * active;
      torsoRot = px * 2.0 + calmBreath * 0.55 + waveMain * 3.2 * active;

      headRot = px * 4.2 + (-1.5 + waveLag1 * 5.2) * active;
      headY = py * 1.2 + (-1.0 + waveLag1 * 1.1) * active;
      browY = (-1.6 + Math.sin(w - 0.35) * -1.5 - state.actionEnergy * 1.4) * active;
      mouthSy = 1 + 0.08 * active + 0.06 * state.actionEnergy;

      armRRot = (-3.5 + waveLag2 * 9.5) * active + calmBreath * 0.8 + (py * 3.2 - px * 2.0);
      armRY = waveLag2 * -1.6 * active;
      armLRot = (-7.5 + waveLag1 * -7.2) * active + calmBreath * -0.8 - py * 2.0;
      armLY = (-4.0 + waveLag1 * -3.5) * active;

      glintX = px * 5.5 + (Math.sin(w - 0.45) * 7.5 + state.actionEnergy * 4.2) * active;
      break;
    }

    case 'ESFP': {
      // Stage Entertainer: rhythmic spotlight bounce, singing mic sway, celebratory wave, star-shades glint & dancing notes
      torsoX = px * 1.9 + waveMain * 2.0 * active;
      torsoY = calmBreath * -1.6 + (-2.0 + Math.sin(w * 2) * -2.0) * active;
      torsoRot = px * 2.1 + calmBreath * 0.6 + waveMain * 3.4 * active;
      headRot = px * 4.2 + waveLag1 * 5.4 * active;
      hairRot = -headRot * 0.5 + waveLag2 * 5.4 * active;
      hairX = -px * 1.5 + waveLag2 * 2.6 * active;
      browY = (-1.5 + Math.sin(w - 0.3) * -1.4 - state.actionEnergy * 1.2) * active;
      mouthSy = 1 + 0.1 * active + 0.08 * state.actionEnergy;

      armRRot = (-7.2 + waveLag2 * -8.4) * active + calmBreath * -0.8 + py * 2.4;
      armRY = (-3.5 + waveLag2 * -2.8) * active;
      armLRot = (7.8 + waveLag1 * 7.8) * active + calmBreath * 0.9 - py * 2.2;
      armLY = (-3.0 + waveLag1 * -2.4) * active;

      propX = px * 3.0 + Math.sin(w - 0.7) * 5.8 * active;
      propY = Math.sin(t * 2.0) * -2.8 + (-10.0 + Math.cos(w * 2 - 0.7) * 3.8 - state.actionEnergy * 7.0) * active;
      propRot = Math.sin(w - 0.95) * 14 * active;
      subY = Math.sin(t * 2.1) * -2.6 + (-8.0 - state.actionEnergy * 6.5) * active;
      subScale = 1 + 0.16 * active + 0.18 * state.actionEnergy;
      glintX = px * 5.6 + (Math.sin(w - 0.45) * 7.6 + state.actionEnergy * 4.4) * active;
      glowScale = 1 + 0.06 * Math.sin(t * 2.1) + 0.28 * active + 0.2 * state.actionEnergy;
      break;
    }
  }

  const shadowSx = 1 - Math.max(0, -torsoY) * 0.012;

  return {
    '--bone-torso-x': fmt(torsoX, 'px'),
    '--bone-torso-y': fmt(torsoY, 'px'),
    '--bone-torso-rot': fmt(torsoRot, 'deg'),
    '--bone-head-x': fmt(headX, 'px'),
    '--bone-head-y': fmt(headY, 'px'),
    '--bone-head-rot': fmt(headRot, 'deg'),
    '--bone-hair-rot': fmt(hairRot, 'deg'),
    '--bone-hair-x': fmt(hairX, 'px'),
    '--bone-eye-x': fmt(eyeX, 'px'),
    '--bone-eye-y': fmt(eyeY, 'px'),
    '--bone-blink-y': fmtNum(blinkY),
    '--bone-brow-y': fmt(browY, 'px'),
    '--bone-brow-rot': fmt(browRot, 'deg'),
    '--bone-mouth-sy': fmtNum(mouthSy),
    '--bone-happy-op': fmtNum(happyOp),
    '--bone-open-op': fmtNum(1 - happyOp),
    '--bone-arm-r-rot': fmt(armRRot, 'deg'),
    '--bone-arm-r-y': fmt(armRY, 'px'),
    '--bone-arm-l-rot': fmt(armLRot, 'deg'),
    '--bone-arm-l-y': fmt(armLY, 'px'),
    '--bone-prop-x': fmt(propX, 'px'),
    '--bone-prop-y': fmt(propY, 'px'),
    '--bone-prop-rot': fmt(propRot, 'deg'),
    '--bone-sub-x': fmt(subX, 'px'),
    '--bone-sub-y': fmt(subY, 'px'),
    '--bone-sub-rot': fmt(subRot, 'deg'),
    '--bone-sub-scale': fmtNum(subScale),
    '--bone-glint-x': fmt(glintX, 'px'),
    '--bone-glow-scale': fmtNum(glowScale),
    '--bone-shadow-sx': fmtNum(shadowSx),
  };
}
