import type { OriasMbtiCode } from '../../catalogs/Typology/typology';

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
  /** Normalized multi-phase action timeline progress (0 = idle, 0..1 = active sequence) */
  actionProgress: number;
  /** Continuous integrated angle (deg) for rotating halos/astrolabes (zero phase jump on speed change) */
  haloAngle: number;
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
  /** Orias Porcelain Doll V2 Multi-Phase Choreography & VFX Channels */
  '--bone-body-sx': string;
  '--bone-body-sy': string;
  '--bone-levitate-y': string;
  '--bone-halo-rot': string;
  '--bone-halo-scale': string;
  '--bone-cloak-rot': string;
  '--bone-hand-l-x': string;
  '--bone-hand-l-y': string;
  '--bone-hand-l-rot': string;
  '--bone-hand-r-x': string;
  '--bone-hand-r-y': string;
  '--bone-hand-r-rot': string;
  '--bone-eye-focus': string;
  '--bone-smirk-op': string;
  '--bone-reticle-x': string;
  '--bone-reticle-y': string;
  '--bone-reticle-rot': string;
  '--bone-reticle-op': string;
  '--bone-hero-x': string;
  '--bone-hero-y': string;
  '--bone-hero-rot': string;
  '--bone-hero-sx': string;
  '--bone-hero-sy': string;
  '--bone-target-x': string;
  '--bone-target-y': string;
  '--bone-target-rot': string;
  '--bone-target-op': string;
  '--bone-shock-scale': string;
  '--bone-shock-op': string;
  '--bone-snap-scale': string;
  '--bone-snap-op': string;
  '--bone-flash-op': string;
  '--bone-core-scale': string;
}

/** Graceful duration of click/action flourish envelope in milliseconds */
export const MBTI_EMOTE_DURATION_MS = 2400;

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
    actionProgress: 0,
    haloAngle: 0,
    ptrX: 0,
    ptrY: 0,
    ptrVx: 0,
    ptrVy: 0,
  };
}

/** Smoothly trigger the signature character flourish without snapping any bone */
export function triggerRigAction(state: FluidRigState): void {
  state.actionTimer = MBTI_EMOTE_DURATION_MS / 1000;
  state.actionProgress = 0.001;
}

/**
 * Advances the continuous 60fps skeletal rig state.
 * Smoothly blends idle <-> hover <-> multi-phase action choreography with zero abrupt jumps.
 */
export function advanceRigState(state: FluidRigState, input: FluidRigInput): FluidRigState {
  const dt = Math.max(0.001, Math.min(0.05, input.dt));
  state.time += dt;

  // Silky exponential blend into/out of hover choreography (tau ~0.32s in, ~0.48s out)
  const hoverTarget = input.hovered ? 1 : 0;
  const hoverLambda = input.hovered ? 3.2 : 2.1;
  state.hoverEnergy = dampValue(state.hoverEnergy, hoverTarget, hoverLambda, dt);

  // Smooth action flourish swell, normalized 0..1 timeline & natural decay
  const durationSec = MBTI_EMOTE_DURATION_MS / 1000;
  if (state.actionTimer > 0) {
    state.actionTimer = Math.max(0, state.actionTimer - dt);
    state.actionProgress = Math.max(0, Math.min(1, 1 - state.actionTimer / durationSec));
  } else {
    state.actionProgress = 0;
  }
  const actionTarget = state.actionTimer > 0.45 ? 1 : 0;
  const actionLambda = actionTarget > state.actionEnergy ? 4.2 : 2.3;
  state.actionEnergy = dampValue(state.actionEnergy, actionTarget, actionLambda, dt);

  // Continuous cumulative halo spin (accelerates smoothly during hover & action charge)
  const haloSpeedDegPerSec = 14 + state.hoverEnergy * 24 + state.actionEnergy * 115;
  state.haloAngle = (state.haloAngle + haloSpeedDegPerSec * dt) % 360;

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

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function phase(p: number, start: number, end: number): number {
  if (p <= start) return 0;
  if (p >= end) return 1;
  return (p - start) / (end - start);
}

function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeInCubic(t: number): number {
  const c = clamp01(t);
  return c * c * c;
}

function bell(p: number, start: number, peak: number, end: number): number {
  if (p <= start || p >= end) return 0;
  if (p < peak) return smoothstep((p - start) / (peak - start));
  return 1 - smoothstep((p - peak) / (end - peak));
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

  // Orias Porcelain Doll V2 Multi-Phase Choreography Channels
  let bodySx = 1;
  let bodySy = 1;
  let levitateY = Math.sin(t * 1.65) * -3.2;
  let haloRot = state.haloAngle;
  let haloScale = 1 + state.hoverEnergy * 0.05;
  let cloakRot = Math.sin(t * 1.65 - 0.55) * 1.6 - px * 1.8;
  let handLX = 0;
  let handLY = Math.sin(t * 1.9 - 0.4) * -2.6;
  let handLRot = Math.sin(t * 1.9 - 0.5) * 3.5;
  let handRX = 0;
  let handRY = Math.sin(t * 1.9 + 0.6) * -3.0;
  let handRRot = Math.sin(t * 1.9 + 0.5) * -3.5;
  let eyeFocus = 0;
  let smirkOp = 0;
  let reticleX = px * 38;
  let reticleY = py * 28;
  let reticleRot = (t * 36) % 360;
  let reticleOp = 0;
  let heroX = 0;
  let heroY = Math.sin(t * 2.0) * -3.5;
  let heroRot = 0;
  let heroSx = 1;
  let heroSy = 1;
  let targetX = 0;
  let targetY = 0;
  let targetRot = 0;
  let targetOp = 1;
  let shockScale = 0.2;
  let shockOp = 0;
  let snapScale = 0.2;
  let snapOp = 0;
  let flashOp = 0;
  let coreScale = 1 + Math.sin(t * 2.2) * 0.06;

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
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      // Subtle analytical poise + cursor-responsive lean (keeps legacy bone tests silky smooth)
      torsoRot = px * 1.5 + calmBreath * 0.35 + waveMain * 1.4 * h;
      headRot = px * 3.0 + calmBreath * 0.45 + (1.8 + waveLag1 * 2.6) * h;
      eyeX = px * 2.4 + (inAction ? bell(p, 0.1, 0.35, 0.72) * 2.2 : h * 0.6);
      eyeY = py * 1.5 + (inAction ? bell(p, 0.28, 0.42, 0.72) * 1.2 : 0.4 * h);
      browY = -1.1 * h - (inAction ? bell(p, 0.06, 0.3, 0.76) * 2.0 : 0);
      armLRot = (waveLag1 * -2.6 - 1.0) * active + calmBreath * -0.5;
      armRRot = (-3.5 + waveLag2 * -4.2) * active + calmBreath * -0.6 + py * 1.8;

      // Base alive Porcelain Doll levitation & cloak follow-through
      levitateY = Math.sin(t * 1.65) * -4.0 - h * 3.2;
      cloakRot = Math.sin(t * 1.65 - 0.6) * 2.0 - px * 2.4 - waveMain * 1.5 * h;
      haloRot = state.haloAngle;
      haloScale = 1 + h * 0.06;
      coreScale = 1 + Math.sin(t * 2.3) * 0.07 + h * 0.08;

      // Cursor-locking holographic tactical reticle (appears on hover or action)
      reticleX = px * 38;
      reticleY = py * 28;
      reticleRot = (state.haloAngle * 1.6 + px * 28) % 360;
      reticleOp = Math.min(1, h * 0.92 + (inAction ? bell(p, 0.04, 0.25, 0.75) * 0.85 : 0));

      // Floating Porcelain Hands (hover conductor mode)
      handLX = -px * 2.5 + Math.sin(t * 1.7) * 1.6;
      handLY = Math.sin(t * 1.85 - 0.3) * -3.2 - h * 3.5;
      handLRot = Math.sin(t * 1.85 - 0.4) * 4.0 - h * 6;

      handRX = px * 9.0 + Math.cos(t * 1.8) * 2.0;
      handRY = Math.sin(t * 1.85 + 0.5) * -3.4 + py * 11 - h * 7.5;
      handRRot = Math.sin(t * 1.85 + 0.4) * -4.5 + px * 8 - h * 10;

      // Strategy Board & Crystal King idle/hover poise
      propX = px * 2.8 + Math.cos(t * 1.45) * 1.8;
      propY = Math.sin(t * 1.65 + 0.5) * -3.2 - h * 4.5;
      propRot = px * 2.2 + Math.sin(t * 1.5) * 1.2;

      heroX = px * 2.5 * h;
      heroY = Math.sin(t * 2.2) * -4.5 - h * 8.5;
      heroRot = Math.sin(t * 2.2 - 0.4) * 3.0 + px * 5.0 * h;
      glintX = px * 5.6 + Math.sin(t * 2.4) * 2.5 * h;
      glowScale = 1 + Math.sin(t * 2.0) * 0.06 + h * 0.14;

      if (inAction) {
        // -----------------------------------------------------------------
        // 4-PHASE "SKAKMAT" CHECKMATE CHOREOGRAPHY (p: 0.00 -> 1.00)
        // -----------------------------------------------------------------
        // Phase 1: Anticipation coil squash (0.00-0.16) -> Levitation rise (0.12-0.84)
        const coilSquash = bell(p, 0.0, 0.08, 0.17);
        const riseLift = bell(p, 0.11, 0.28, 0.86);
        const landSquash = bell(p, 0.8, 0.89, 0.99);

        bodySx = 1 + 0.075 * coilSquash - 0.03 * bell(p, 0.14, 0.24, 0.36) + 0.05 * landSquash;
        bodySy = 1 - 0.085 * coilSquash + 0.035 * bell(p, 0.14, 0.24, 0.36) - 0.055 * landSquash;
        levitateY += 6.0 * coilSquash - 10.0 * riseLift + 3.0 * landSquash;
        cloakRot += -5.5 * bell(p, 0.1, 0.26, 0.42) + 4.0 * bell(p, 0.34, 0.48, 0.72);

        // Eye ignition, astrolabe surge & core flare
        eyeFocus = bell(p, 0.06, 0.26, 0.76);
        smirkOp = bell(p, 0.36, 0.56, 0.88);
        haloScale += 0.18 * bell(p, 0.08, 0.3, 0.82);
        coreScale += 0.32 * bell(p, 0.08, 0.3, 0.65);
        glowScale += 0.34 * bell(p, 0.2, 0.38, 0.7);
        glintX += 9.5 * bell(p, 0.14, 0.28, 0.5);

        // Left hand draws in contemplatively then opens on triumph
        handLX += 7 * bell(p, 0.05, 0.24, 0.68);
        handLY += -14 * bell(p, 0.08, 0.26, 0.74);
        handLRot += -16 * bell(p, 0.08, 0.28, 0.74);

        // Right conducting hand: high charge (0.06-0.25) -> SNAP DOWN (0.25-0.36) -> commanding hold
        const handRaise = bell(p, 0.05, 0.24, 0.34);
        const handSlam = bell(p, 0.28, 0.36, 0.72);
        handRX += 8 * handRaise + 12 * handSlam;
        handRY += -32 * handRaise + 14 * handSlam;
        handRRot += -28 * handRaise + 22 * handSlam;

        // Telekinetic Snap Flash right at the conducting hand (0.25-0.44)
        const snapU = phase(p, 0.25, 0.45);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.98 : 0;
        snapScale = 0.25 + 1.45 * easeOutCubic(snapU);

        // Crystal King: High telekinetic ascent (0.06-0.26) -> SLAM to target square (0.26-0.36) -> hold -> smooth return (0.74-0.98)
        const kingAscent = easeOutCubic(phase(p, 0.06, 0.26));
        const kingDrop = easeInCubic(phase(p, 0.26, 0.36));
        const kingReturn = smoothstep(phase(p, 0.74, 0.98));

        if (p < 0.26) {
          heroY = -4.5 - 52 * kingAscent;
          heroX = 10 * kingAscent;
          heroRot = -16 * kingAscent;
          heroSx = 1 - 0.06 * kingAscent;
          heroSy = 1 + 0.12 * kingAscent;
        } else if (p < 0.36) {
          heroY = -56.5 + 61.5 * kingDrop;
          heroX = 10 + 16 * kingDrop;
          heroRot = -16 * (1 - kingDrop) + 5 * kingDrop;
          heroSx = 0.94 - 0.08 * Math.sin(kingDrop * Math.PI);
          heroSy = 1.12 + 0.18 * Math.sin(kingDrop * Math.PI);
        } else if (p < 0.74) {
          const squashImpact = bell(p, 0.35, 0.39, 0.52);
          const rebound = bell(p, 0.46, 0.54, 0.66);
          heroX = 26;
          heroY = 5 - 4 * rebound;
          heroRot = 5 * (1 - smoothstep(phase(p, 0.36, 0.52)));
          heroSx = 1 + 0.26 * squashImpact - 0.06 * rebound;
          heroSy = 1 - 0.24 * squashImpact + 0.08 * rebound;
        } else {
          heroX = 26 * (1 - kingReturn);
          heroY = 5 * (1 - kingReturn) + Math.sin(t * 2.2) * -4.5 * kingReturn - Math.sin(kingReturn * Math.PI) * 14;
          heroRot = -8 * Math.sin(kingReturn * Math.PI);
          heroSx = 1;
          heroSy = 1;
        }

        // Strategy Board Recoil + Citrine Flash on Impact (0.35-0.62)
        const boardRecoil = bell(p, 0.34, 0.39, 0.58);
        propY += 11.5 * boardRecoil;
        propRot += 4.5 * boardRecoil;
        flashOp = bell(p, 0.34, 0.39, 0.66);

        // Dual Isometric Shockwave Ring Expanding on Checkmate Slam (0.35-0.72)
        const shockU = phase(p, 0.35, 0.72);
        shockScale = 0.18 + 2.45 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.35) * 0.95 : 0;

        // Opposing Pawn Knockback Flight (0.36-0.78) + Shimmer Respawn (0.84-1.00)
        if (p >= 0.36 && p < 0.8) {
          const ku = phase(p, 0.36, 0.76);
          targetX = 50 * easeOutCubic(ku);
          targetY = -56 * Math.sin(ku * Math.PI * 0.82) + 48 * ku * ku;
          targetRot = 250 * ku;
          targetOp = ku < 0.68 ? 1 : 1 - smoothstep((ku - 0.68) / 0.32);
        } else if (p >= 0.8) {
          const ru = smoothstep(phase(p, 0.84, 1.0));
          targetX = 0;
          targetY = -14 * (1 - ru);
          targetRot = 0;
          targetOp = ru;
        }
      }
      break;
    }

    case 'INTP': {
      // INTP — Orias Porcelain Alchemist V2 ("Eksperimen" 4-Phase Alchemy Reaction)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.4 + calmBreath * 0.4 + waveMain * 1.8 * h;
      headRot = px * 3.4 + calmBreath * 0.5 + (-2.4 + waveLag1 * 3.4) * h;
      hairRot = -headRot * 0.45 + waveLag2 * 3.8 * h;
      hairX = -px * 1.2 + waveLag2 * 1.6 * h;
      eyeX = px * 2.4 + (inAction ? bell(p, 0.08, 0.32, 0.72) * 2.0 : h * 0.8);
      eyeY = py * 1.6 + (inAction ? bell(p, 0.28, 0.48, 0.78) * -1.4 : 0);
      browY = -1.2 * h - (inAction ? bell(p, 0.24, 0.42, 0.78) * 2.4 : 0);
      armLRot = (-2.4 + waveLag1 * -3.0) * active + calmBreath * -0.5;
      armRRot = (-5.2 + waveLag2 * -4.8) * active + calmBreath * -0.6 + py * 1.8;

      // Dreamy buoyant float & asymmetric cloak sway
      levitateY = Math.sin(t * 1.8) * -3.6 - h * 2.8;
      cloakRot = Math.sin(t * 1.8 - 0.5) * 2.2 - px * 2.2;
      haloRot = state.haloAngle * 0.85;
      haloScale = 1 + h * 0.06;
      coreScale = 1 + Math.sin(t * 2.5) * 0.08 + h * 0.1;

      // Atomic-Orbital Reticle on Hover
      reticleX = px * 36;
      reticleY = py * 28;
      reticleRot = (state.haloAngle * 2.1 - px * 22) % 360;
      reticleOp = Math.min(1, h * 0.9 + (inAction ? bell(p, 0.12, 0.42, 0.78) * 0.75 : 0));

      // Floating Porcelain Hands (Left holds hovering formula atom; Right swirls Erlenmeyer flask)
      handLX = -px * 3.0 + Math.sin(t * 1.9) * 2.0;
      handLY = Math.sin(t * 2.0 - 0.4) * -3.4 - h * 4.0;
      handLRot = Math.sin(t * 2.0) * 5.0 - h * 5;

      handRX = px * 6.5 + Math.cos(t * 2.2) * 2.4;
      handRY = Math.sin(t * 2.2 + 0.5) * -3.2 + py * 9 - h * 6.0;
      handRRot = Math.sin(t * 2.2) * 5.5 + px * 6;

      // Hero = Crystal Erlenmeyer Flask; Target = Cork Stopper; Shock/Snap = Plasma Star-Plume
      propX = px * 2.6 + Math.cos(t * 1.7) * 1.8;
      propY = Math.sin(t * 1.9) * -3.2 - h * 4.5;
      propRot = Math.sin(t * 1.8) * 3.2 + px * 4.5 * h;
      heroX = 0;
      heroY = Math.sin(t * 2.2) * -3.0 - h * 5.0;
      heroRot = Math.sin(t * 2.4) * 4.5 * (0.4 + h * 0.8);
      targetX = 0;
      targetY = 0;
      targetRot = 0;
      targetOp = 1;
      glintX = px * 5.2 + Math.sin(t * 2.5) * 3.0 * h;
      glowScale = 1 + Math.sin(t * 2.2) * 0.06 + h * 0.16;

      if (inAction) {
        // Phase 1: Rapid curious swirl & pressure build (0.00 -> 0.28)
        const charge = bell(p, 0.0, 0.22, 0.34);
        const swirl = Math.sin(p * Math.PI * 12) * bell(p, 0.02, 0.15, 0.29);
        const popJolt = bell(p, 0.27, 0.35, 0.56);
        const settleSquash = bell(p, 0.82, 0.9, 0.99);

        bodySx = 1 + 0.06 * charge + 0.08 * popJolt + 0.045 * settleSquash;
        bodySy = 1 - 0.065 * charge - 0.07 * popJolt + 0.05 * bell(p, 0.36, 0.48, 0.72) - 0.045 * settleSquash;
        levitateY += 4.5 * charge - 9.5 * bell(p, 0.28, 0.45, 0.82) + 2.5 * settleSquash;
        cloakRot += -6.5 * popJolt + 3.0 * swirl;

        // Swirl right hand & Erlenmeyer flask vigorously, then recoil on pop!
        handRX += swirl * 7.5 + 8.0 * popJolt;
        handRY += -14.0 * charge + 6.0 * popJolt - 8.0 * bell(p, 0.42, 0.58, 0.8);
        handRRot += swirl * 18.0 + 14.0 * popJolt;

        handLX += -8.0 * popJolt;
        handLY += -16.0 * bell(p, 0.26, 0.44, 0.78);
        handLRot += -18.0 * bell(p, 0.26, 0.44, 0.78);

        heroX += swirl * 5.5;
        heroY += -12.0 * charge + 8.0 * popJolt - 6.0 * bell(p, 0.44, 0.6, 0.82);
        heroRot += swirl * 16.0 - 10.0 * popJolt;
        heroSx = 1 + 0.12 * charge + 0.18 * bell(p, 0.26, 0.31, 0.42);
        heroSy = 1 - 0.08 * charge + 0.16 * bell(p, 0.27, 0.33, 0.45);

        // Phase 2: CORK POPS STRAIGHT UP SPINNING + PLASMA STAR-PLUME ERUPTS (0.27 -> 0.86)
        if (p >= 0.27 && p < 0.86) {
          const cu = phase(p, 0.27, 0.84);
          targetX = 28 * easeOutCubic(cu);
          targetY = -68 * Math.sin(cu * Math.PI * 0.92) + 12 * cu * cu;
          targetRot = 340 * cu;
          targetOp = cu < 0.78 ? 1 : 1 - smoothstep((cu - 0.78) / 0.22);
        } else if (p >= 0.86) {
          const ru = smoothstep(phase(p, 0.86, 1.0));
          targetX = 0;
          targetY = -16 * (1 - ru);
          targetRot = 0;
          targetOp = ru;
        }

        // Plasma Star-Plume & Rising Elixir Shockwave above Flask Neck (0.27 -> 0.78)
        const burstU = phase(p, 0.27, 0.68);
        snapOp = burstU > 0 && burstU < 1 ? Math.sin(burstU * Math.PI) * 0.98 : 0;
        snapScale = 0.25 + 1.35 * easeOutCubic(burstU);

        const shockU = phase(p, 0.29, 0.78);
        shockScale = 0.22 + 2.15 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.92 : 0;

        flashOp = bell(p, 0.24, 0.34, 0.72);
        eyeFocus = bell(p, 0.26, 0.46, 0.78);
        smirkOp = bell(p, 0.38, 0.58, 0.88);
        haloScale += 0.16 * bell(p, 0.24, 0.45, 0.8);
        coreScale += 0.35 * bell(p, 0.16, 0.36, 0.72);
        glowScale += 0.4 * bell(p, 0.22, 0.38, 0.74);
        glintX += 11.0 * bell(p, 0.22, 0.38, 0.65);
      }
      break;
    }

    case 'ENTJ': {
      // ENTJ — Orias Porcelain Commander V2 ("Komando" 4-Phase Sovereign Decree & Beacon Lock)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.2 + calmBreath * 0.3 + waveMain * 1.3 * h;
      headRot = px * 2.8 + calmBreath * 0.4 + (1.2 + waveLag1 * 2.2) * h;
      eyeX = px * 2.2 + (inAction ? bell(p, 0.14, 0.36, 0.74) * 1.6 : h * 0.5);
      eyeY = py * 1.4;
      browY = -1.0 * h - (inAction ? bell(p, 0.1, 0.34, 0.76) * 1.8 : 0);
      browRot = 1.4 * h + (inAction ? bell(p, 0.12, 0.35, 0.76) * 2.4 : 0);
      armLRot = (waveLag1 * -2.2 - 1.0) * active + calmBreath * -0.4;
      armRRot = (-5.5 + waveLag2 * -5.0) * active + calmBreath * -0.6 + py * 1.6;

      // Commanding Upright Hover + Golden Wing-Halo Expansion
      levitateY = Math.sin(t * 1.55) * -3.4 - h * 3.5;
      cloakRot = Math.sin(t * 1.55 - 0.55) * 1.6 - px * 2.0;
      haloRot = state.haloAngle * 0.75;
      haloScale = 1 + h * 0.08;
      coreScale = 1 + Math.sin(t * 2.0) * 0.06 + h * 0.12;

      // Imperial Command Compass Reticle on Hover
      reticleX = px * 38;
      reticleY = py * 26;
      reticleRot = (state.haloAngle * 1.4 + px * 24) % 360;
      reticleOp = Math.min(1, h * 0.92 + (inAction ? bell(p, 0.06, 0.32, 0.78) * 0.85 : 0));

      // Floating Porcelain Hands (Left commands tactical crest; Right wields Imperial Scepter)
      handLX = -px * 3.0 + Math.sin(t * 1.6) * 1.6;
      handLY = Math.sin(t * 1.75 - 0.3) * -2.8 - h * 4.5;
      handLRot = Math.sin(t * 1.75) * 3.5 - h * 8;

      handRX = px * 7.5 + Math.cos(t * 1.65) * 1.8;
      handRY = Math.sin(t * 1.75 + 0.4) * -3.0 + py * 10 - h * 7.0;
      handRRot = Math.sin(t * 1.75) * -3.5 + px * 7 - h * 8;

      // Hero = Imperial Command Scepter; Target = Trio of Tactical Citadel Beacons
      heroX = px * 3.0 * h;
      heroY = Math.sin(t * 1.75 + 0.4) * -3.0 - h * 7.5;
      heroRot = px * 4.5 * h + Math.sin(t * 1.75) * 2.2;
      targetX = 0;
      targetY = Math.sin(t * 2.0) * -2.5;
      targetRot = 0;
      targetOp = 0.78 + h * 0.22;
      glowScale = 1 + Math.sin(t * 1.9) * 0.06 + h * 0.18;
      glintX = px * 5.0;

      if (inAction) {
        // Phase 1: Sovereign Rise & Scepter Overhead Charge (0.00 -> 0.26)
        const coil = bell(p, 0.0, 0.07, 0.15);
        const rise = bell(p, 0.1, 0.26, 0.84);
        const slamSquash = bell(p, 0.34, 0.39, 0.52);
        const settle = bell(p, 0.82, 0.9, 0.99);

        bodySx = 1 + 0.07 * coil - 0.03 * bell(p, 0.12, 0.24, 0.34) + 0.075 * slamSquash + 0.04 * settle;
        bodySy = 1 - 0.075 * coil + 0.04 * bell(p, 0.12, 0.24, 0.34) - 0.07 * slamSquash - 0.045 * settle;
        levitateY += 5.0 * coil - 10.5 * rise + 4.0 * slamSquash + 2.5 * settle;
        cloakRot += -5.0 * bell(p, 0.1, 0.26, 0.38) + 6.0 * bell(p, 0.34, 0.45, 0.7);

        // Scepter lifts high (0.06-0.25) -> PLANTS STRAIGHT DOWN (0.25-0.36) -> commanding hold -> reset
        const staffRaise = easeOutCubic(phase(p, 0.05, 0.25));
        const staffPlant = easeInCubic(phase(p, 0.25, 0.36));
        const staffReset = smoothstep(phase(p, 0.76, 0.98));

        if (p < 0.25) {
          heroY = -3.0 - 38 * staffRaise;
          heroRot = -14 * staffRaise;
          handRY += -34 * staffRaise;
          handRRot += -22 * staffRaise;
        } else if (p < 0.36) {
          heroY = -41 + 51 * staffPlant;
          heroRot = -14 * (1 - staffPlant);
          handRY += -34 + 46 * staffPlant;
          handRRot += -22 + 30 * staffPlant;
        } else if (p < 0.76) {
          heroY = 10 - 3 * bell(p, 0.38, 0.48, 0.62);
          heroRot = 0;
          heroSx = 1 + 0.14 * slamSquash;
          heroSy = 1 - 0.12 * slamSquash;
          handRY += 12;
          handRRot += 8;
        } else {
          heroY = 10 * (1 - staffReset) + Math.sin(t * 1.75 + 0.4) * -3.0 * staffReset;
          handRY += 12 * (1 - staffReset);
          handRRot += 8 * (1 - staffReset);
        }

        // Left hand sweeps outward issuing the Sovereign Decree
        handLX += -10 * bell(p, 0.3, 0.48, 0.8);
        handLY += -20 * bell(p, 0.28, 0.46, 0.8);
        handLRot += -24 * bell(p, 0.28, 0.46, 0.8);

        // Phase 2: Golden Floor Command Shockwave + Scepter Tip Solar Flare (0.34 -> 0.76)
        const snapU = phase(p, 0.32, 0.56);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.98 : 0;
        snapScale = 0.28 + 1.55 * easeOutCubic(snapU);

        const shockU = phase(p, 0.34, 0.74);
        shockScale = 0.2 + 2.55 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.3) * 0.96 : 0;

        // Phase 3: Tactical Command Beacons SURGE UP & LOCK INTO FORMATION (0.36 -> 0.84)
        const beaconLift = bell(p, 0.34, 0.52, 0.86);
        targetY = -28 * beaconLift;
        targetRot = 180 * smoothstep(phase(p, 0.34, 0.58));
        targetOp = 0.82 + 0.18 * beaconLift;

        flashOp = bell(p, 0.33, 0.42, 0.72);
        eyeFocus = bell(p, 0.12, 0.36, 0.78);
        smirkOp = bell(p, 0.36, 0.56, 0.88);
        haloScale += 0.22 * bell(p, 0.1, 0.38, 0.82);
        coreScale += 0.34 * bell(p, 0.1, 0.38, 0.72);
        glowScale += 0.42 * bell(p, 0.18, 0.4, 0.74);
      }
      break;
    }

    case 'ENTP': {
      // ENTP — Orias Porcelain Trickster Debater V2 ("Eureka" 4-Phase Card-Spin & Lightning Bulb)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoX = px * 1.7 + waveMain * 1.5 * h;
      torsoRot = px * 1.8 + calmBreath * 0.45 + waveMain * 2.4 * h;
      headRot = px * 3.8 + calmBreath * 0.5 + (-1.8 + waveLag1 * 3.8) * h;
      hairRot = -headRot * 0.35 + waveLag2 * 3.0 * h;
      eyeX = px * 2.5 + (inAction ? bell(p, 0.12, 0.36, 0.74) * 1.8 : h * 0.8);
      eyeY = py * 1.5 + (inAction ? bell(p, 0.26, 0.48, 0.76) * -1.4 : 0);
      browY = (-1.2 + Math.sin(w - 0.3) * -1.0) * h - (inAction ? bell(p, 0.2, 0.44, 0.78) * 2.2 : 0);
      mouthSy = 1 + 0.06 * h;
      armRRot = (-4.0 + waveLag2 * 6.5) * active + calmBreath * 0.6 + py * 2.0;
      armLRot = (4.5 + waveLag1 * 4.8) * active + calmBreath * 0.5;

      // Bouncy energetic trickster hover + asymmetric coattail flutter
      levitateY = Math.sin(t * 2.2) * -4.2 - h * 3.6;
      cloakRot = Math.sin(t * 2.2 - 0.5) * 3.2 - px * 3.0;
      haloRot = state.haloAngle * 1.25;
      haloScale = 1 + h * 0.08;
      coreScale = 1 + Math.sin(t * 2.8) * 0.09 + h * 0.12;

      // Cheeky Diamond Debate Reticle chasing pointer
      reticleX = px * 42;
      reticleY = py * 30;
      reticleRot = (state.haloAngle * 2.2 + px * 36) % 360;
      reticleOp = Math.min(1, h * 0.92 + (inAction ? bell(p, 0.15, 0.42, 0.78) * 0.8 : 0));

      // Floating Porcelain Hands (Left cheeky snap/point; Right fans/flicks Prism Idea-Card)
      handLX = -px * 4.0 + Math.sin(t * 2.3) * 2.4;
      handLY = Math.sin(t * 2.3 - 0.3) * -3.6 - h * 5.0;
      handLRot = Math.sin(t * 2.3) * 6.0 - h * 8;

      handRX = px * 8.5 + Math.cos(t * 2.4) * 2.6;
      handRY = Math.sin(t * 2.4 + 0.4) * -3.8 + py * 11 - h * 6.5;
      handRRot = Math.sin(t * 2.4) * -6.5 + px * 9;

      // Hero = Holographic Prism Idea-Card; Target = Floating Eureka Lightning-Bulb
      heroX = px * 3.5 * h;
      heroY = Math.sin(t * 2.4 + 0.4) * -4.2 - h * 7.5;
      heroRot = Math.sin(t * 2.4) * 6.5 + px * 8 * h;
      targetX = Math.sin(t * 1.9) * 2.5;
      targetY = Math.cos(t * 2.1) * -3.5 - h * 5.0;
      targetRot = Math.sin(t * 2.0) * 5.0;
      targetOp = 0.85 + h * 0.15;
      glintX = px * 5.4 + Math.sin(t * 2.6) * 3.4 * h;
      glowScale = 1 + Math.sin(t * 2.4) * 0.07 + h * 0.18;

      if (inAction) {
        // Phase 1: Cheeky low squash wind-up (0.00 -> 0.22) -> Joyful airborne trickster hop (0.22 -> 0.82)
        const windup = bell(p, 0.0, 0.1, 0.22);
        const hop = bell(p, 0.2, 0.42, 0.82);
        const catchSquash = bell(p, 0.78, 0.86, 0.97);

        bodySx = 1 + 0.085 * windup - 0.04 * bell(p, 0.2, 0.32, 0.46) + 0.065 * catchSquash;
        bodySy = 1 - 0.095 * windup + 0.05 * bell(p, 0.2, 0.32, 0.46) - 0.065 * catchSquash;
        levitateY += 7.0 * windup - 12.0 * hop + Math.sin(p * Math.PI * 4) * -2.2 * hop + 3.5 * catchSquash;
        cloakRot += 7.0 * windup - 8.0 * bell(p, 0.22, 0.42, 0.68);

        // Right hand flicks card high -> catches cleanly on return!
        const flick = bell(p, 0.18, 0.3, 0.52);
        handRX += -6 * windup + 12 * flick;
        handRY += 12 * windup - 28 * flick + 8 * catchSquash;
        handRRot += 22 * windup - 34 * flick;

        // Left hand pops up pointing "Aha!" toward the Eureka Bulb
        handLX += -10 * bell(p, 0.24, 0.46, 0.8);
        handLY += -26 * bell(p, 0.24, 0.46, 0.8);
        handLRot += -26 * bell(p, 0.24, 0.46, 0.8);

        // Phase 2: PRISM IDEA-CARD LAUNCHES & SPINS 360 DEG IN MID-AIR (0.20 -> 0.84)
        const launchU = phase(p, 0.2, 0.84);
        if (launchU > 0 && launchU < 1) {
          const arc = Math.sin(launchU * Math.PI);
          heroY = -4.2 - 52 * arc;
          heroX = 12 * Math.sin(launchU * Math.PI * 2) * 0.5;
          heroRot = 360 * easeOutCubic(launchU);
          heroSx = 1 + 0.16 * arc;
          heroSy = 1 + 0.16 * arc;
        } else if (p >= 0.84) {
          heroSx = 1 + 0.14 * catchSquash;
          heroSy = 1 - 0.12 * catchSquash;
        }

        // Flick Snap Flash at Hand (0.20 -> 0.40)
        const snapU = phase(p, 0.2, 0.42);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.98 : 0;
        snapScale = 0.28 + 1.45 * easeOutCubic(snapU);

        // Phase 2/3: EUREKA LIGHTNING-BULB POPS HUGE & ELECTRIC SHOCKWAVE CRACKLES (0.28 -> 0.82)
        const bulbPop = bell(p, 0.26, 0.44, 0.84);
        targetY = -26 * bulbPop;
        targetRot = Math.sin(p * Math.PI * 10) * 9 * bell(p, 0.28, 0.45, 0.72);
        targetOp = 1;

        const shockU = phase(p, 0.28, 0.74);
        shockScale = 0.22 + 2.35 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.96 : 0;

        flashOp = bell(p, 0.26, 0.42, 0.76);
        eyeFocus = bell(p, 0.24, 0.46, 0.8);
        smirkOp = bell(p, 0.28, 0.52, 0.88);
        haloScale += 0.2 * bell(p, 0.2, 0.45, 0.82);
        coreScale += 0.34 * bell(p, 0.2, 0.42, 0.76);
        glowScale += 0.45 * bell(p, 0.24, 0.44, 0.78);
        glintX += 12.0 * bell(p, 0.2, 0.4, 0.68);
      }
      break;
    }

    // =========================================================================
    // DIPLOMATS (Hijau)
    // =========================================================================
    case 'INFJ': {
      // INFJ — Orias Porcelain Sage V2 ("Lentera" 4-Phase Sanctuary Light & Spirit-Leaf Dance)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.3 + calmBreath * 0.4 + waveMain * 1.6 * h;
      headRot = px * 3.0 + calmBreath * 0.45 + waveLag1 * 3.2 * h;
      hairRot = -headRot * 0.42 + waveLag2 * 3.2 * h;
      hairX = -px * 1.2 + waveLag2 * 1.8 * h;
      browY = -1.1 * h;
      happyOp = warmHappyCurve();
      armRRot = (2.2 + waveLag1 * 3.0) * active + calmBreath * 0.5;
      armLRot = (-5.5 + waveLag2 * -4.8) * active + calmBreath * -0.7 - py * 1.8;

      levitateY = Math.sin(t * 1.55) * -4.2 - h * 3.4;
      cloakRot = Math.sin(t * 1.55 - 0.6) * 2.2 - px * 2.2;
      haloRot = state.haloAngle * 0.7;
      haloScale = 1 + h * 0.06;
      coreScale = 1 + Math.sin(t * 2.0) * 0.08 + h * 0.1;

      reticleX = px * 36;
      reticleY = py * 26;
      reticleRot = (state.haloAngle * 1.2) % 360;
      reticleOp = Math.min(1, h * 0.88 + (inAction ? bell(p, 0.1, 0.42, 0.8) * 0.75 : 0));

      handLX = -px * 4.0 + Math.sin(t * 1.6) * 1.8;
      handLY = Math.sin(t * 1.7 - 0.3) * -3.4 - h * 5.0;
      handLRot = Math.sin(t * 1.7) * 4.0 - h * 8;

      handRX = px * 6.0 + Math.cos(t * 1.65) * 2.0;
      handRY = Math.sin(t * 1.7 + 0.4) * -3.2 + py * 9 - h * 6.5;
      handRRot = Math.sin(t * 1.7) * -4.5 + px * 6;

      // Hero = Crescent Crystal Lantern Staff; Target = Luminous Spirit-Leaf
      heroX = px * 2.5 * h;
      heroY = Math.sin(t * 1.7 + 0.4) * -3.4 - h * 6.0;
      heroRot = Math.sin(t * 1.6) * 2.4 + px * 3.5 * h;
      targetX = Math.sin(t * 1.8) * 4.0;
      targetY = Math.cos(t * 1.9) * -4.2 - h * 5.0;
      targetRot = Math.sin(t * 1.8) * 10;
      targetOp = 0.92;
      glowScale = 1 + Math.sin(t * 1.9) * 0.08 + h * 0.16;

      if (inAction) {
        const coil = bell(p, 0.0, 0.09, 0.18);
        const rise = bell(p, 0.12, 0.4, 0.86);
        const settle = bell(p, 0.82, 0.91, 0.99);

        bodySx = 1 + 0.06 * coil - 0.03 * bell(p, 0.16, 0.32, 0.5) + 0.045 * settle;
        bodySy = 1 - 0.065 * coil + 0.04 * bell(p, 0.16, 0.32, 0.5) - 0.045 * settle;
        levitateY += 4.5 * coil - 10.5 * rise + 2.5 * settle;
        cloakRot += -4.5 * bell(p, 0.14, 0.36, 0.68);

        // Raise Crescent Lantern Staff smoothly high -> radiate sanctuary halo!
        const lift = bell(p, 0.06, 0.34, 0.84);
        heroY += -24 * lift;
        heroRot += -10 * bell(p, 0.08, 0.28, 0.6);
        handRY += -22 * lift;
        handLY += -16 * bell(p, 0.16, 0.44, 0.82);
        handLX += -8 * bell(p, 0.16, 0.44, 0.82);

        // Spirit-Leaf dances in graceful figure-8 orbital flight!
        const du = phase(p, 0.18, 0.88);
        if (du > 0 && du < 1) {
          const env = Math.sin(du * Math.PI);
          targetX = Math.sin(du * Math.PI * 2) * 34 * env;
          targetY = -44 * env + Math.cos(du * Math.PI * 4) * 8 * env;
          targetRot = 360 * easeOutCubic(du);
        }

        const snapU = phase(p, 0.24, 0.58);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.96 : 0;
        snapScale = 0.28 + 1.45 * easeOutCubic(snapU);

        const shockU = phase(p, 0.26, 0.78);
        shockScale = 0.22 + 2.35 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.94 : 0;

        flashOp = bell(p, 0.22, 0.38, 0.76);
        smirkOp = bell(p, 0.32, 0.55, 0.88);
        haloScale += 0.2 * bell(p, 0.14, 0.4, 0.82);
        coreScale += 0.34 * bell(p, 0.18, 0.4, 0.78);
        glowScale += 0.42 * bell(p, 0.2, 0.4, 0.78);
      }
      break;
    }

    case 'INFP': {
      // INFP — Orias Porcelain Dreamer V2 ("Puisi" 4-Phase Poetry Bloom & Butterfly Soar)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.4 + calmBreath * 0.45 + waveMain * 1.8 * h;
      headRot = px * 3.2 + calmBreath * 0.5 + (1.6 + waveLag1 * 3.4) * h;
      hairRot = -headRot * 0.45 + waveLag2 * 3.6 * h;
      hairX = -px * 1.2 + waveLag2 * 1.8 * h;
      browY = -1.1 * h;
      happyOp = warmHappyCurve();
      armLRot = (2.8 + waveLag1 * 3.2) * active + calmBreath * 0.5;
      armRRot = (-5.2 + waveLag2 * -5.0) * active + calmBreath * -0.7 + py * 1.8;

      levitateY = Math.sin(t * 1.65) * -3.8 - h * 3.0;
      cloakRot = Math.sin(t * 1.65 - 0.55) * 2.4 - px * 2.4;
      haloRot = state.haloAngle * 0.8;
      haloScale = 1 + h * 0.06;
      coreScale = 1 + Math.sin(t * 2.1) * 0.08 + h * 0.1;

      reticleX = px * 36;
      reticleY = py * 28;
      reticleRot = (state.haloAngle * 1.4) % 360;
      reticleOp = Math.min(1, h * 0.88 + (inAction ? bell(p, 0.12, 0.44, 0.8) * 0.7 : 0));

      handLX = -px * 3.0 + Math.sin(t * 1.8) * 1.8;
      handLY = Math.sin(t * 1.85 - 0.3) * -3.0 - h * 4.5;
      handLRot = Math.sin(t * 1.85) * 4.5 - h * 6;

      handRX = px * 6.5 + Math.cos(t * 1.8) * 2.0;
      handRY = Math.sin(t * 1.85 + 0.4) * -3.2 + py * 9 - h * 5.5;
      handRRot = Math.sin(t * 1.85) * -4.5 + px * 6;

      // Hero = Open Glowing Poetry Book; Target = Luminous Crystal Butterfly
      heroX = px * 2.6 * h;
      heroY = Math.sin(t * 1.85) * -3.4 - h * 5.5;
      heroRot = Math.sin(t * 1.7) * 4.0 + px * 5.0 * h;
      targetX = Math.sin(t * 2.4) * 5.5;
      targetY = Math.cos(t * 2.6) * -5.0 - h * 6.0;
      targetRot = Math.sin(t * 3.2) * 12;
      targetOp = 0.96;
      glowScale = 1 + Math.sin(t * 2.0) * 0.08 + h * 0.16;

      if (inAction) {
        const coil = bell(p, 0.0, 0.09, 0.18);
        const floatUp = bell(p, 0.14, 0.42, 0.86);
        const settle = bell(p, 0.82, 0.9, 0.99);

        bodySx = 1 + 0.06 * coil - 0.03 * bell(p, 0.16, 0.34, 0.54) + 0.045 * settle;
        bodySy = 1 - 0.065 * coil + 0.04 * bell(p, 0.16, 0.34, 0.54) - 0.045 * settle;
        levitateY += 4.5 * coil - 9.5 * floatUp + 2.5 * settle;

        // Open Poetry Book lifts & blooms with golden page light!
        const bookBloom = bell(p, 0.08, 0.34, 0.82);
        heroY += -18 * bookBloom;
        heroRot += -12 * bell(p, 0.1, 0.32, 0.65);
        heroSx = 1 + 0.14 * bell(p, 0.2, 0.34, 0.6);
        heroSy = 1 + 0.08 * bell(p, 0.2, 0.34, 0.6);
        handRY += -18 * bookBloom;
        handLY += -16 * bell(p, 0.22, 0.48, 0.8);

        // Butterfly launches off the book pages in a soaring whimsical flutter loop!
        const bu = phase(p, 0.2, 0.9);
        if (bu > 0 && bu < 1) {
          const arc = Math.sin(bu * Math.PI);
          targetX = -32 * Math.sin(bu * Math.PI * 1.5) * arc + 14 * arc;
          targetY = -58 * arc + Math.sin(bu * Math.PI * 6) * 5 * arc;
          targetRot = Math.cos(bu * Math.PI * 4) * 26;
        }

        const snapU = phase(p, 0.22, 0.56);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.95 : 0;
        snapScale = 0.28 + 1.45 * easeOutCubic(snapU);

        const shockU = phase(p, 0.24, 0.76);
        shockScale = 0.22 + 2.2 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.3) * 0.92 : 0;

        flashOp = bell(p, 0.2, 0.36, 0.74);
        smirkOp = bell(p, 0.3, 0.56, 0.88);
        haloScale += 0.18 * bell(p, 0.14, 0.42, 0.82);
        coreScale += 0.32 * bell(p, 0.16, 0.4, 0.76);
      }
      break;
    }

    case 'ENFJ': {
      // ENFJ — Orias Porcelain Protagonist V2 ("Inspirasi" 4-Phase Light-Sword Nova & Harmony Stars)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.4 + calmBreath * 0.4 + waveMain * 1.8 * h;
      headRot = px * 3.2 + calmBreath * 0.45 + (-1.2 + waveLag1 * 3.0) * h;
      hairRot = -headRot * 0.4 + waveLag2 * 3.6 * h;
      hairX = -px * 1.3 + waveLag2 * 1.8 * h;
      happyOp = warmHappyCurve();
      mouthSy = 1 + 0.06 * h;
      armRRot = (-6.0 + waveLag2 * -5.4) * active + calmBreath * -0.7 + py * 1.8;
      armLRot = (5.4 + waveLag1 * 5.0) * active + calmBreath * 0.7 - py * 1.6;

      levitateY = Math.sin(t * 1.75) * -3.6 - h * 3.5;
      cloakRot = Math.sin(t * 1.75 - 0.5) * 2.4 - px * 2.4;
      haloRot = state.haloAngle * 0.9;
      haloScale = 1 + h * 0.08;
      coreScale = 1 + Math.sin(t * 2.2) * 0.08 + h * 0.12;

      reticleX = px * 38;
      reticleY = py * 28;
      reticleRot = (state.haloAngle * 1.5) % 360;
      reticleOp = Math.min(1, h * 0.9 + (inAction ? bell(p, 0.1, 0.38, 0.78) * 0.8 : 0));

      handLX = -px * 4.0 + Math.sin(t * 1.8) * 1.8;
      handLY = Math.sin(t * 1.8 - 0.3) * -3.2 - h * 5.5;
      handLRot = Math.sin(t * 1.8) * 4.5 - h * 10;

      handRX = px * 7.5 + Math.cos(t * 1.8) * 2.0;
      handRY = Math.sin(t * 1.8 + 0.4) * -3.4 + py * 10 - h * 7.0;
      handRRot = Math.sin(t * 1.8) * -5.0 + px * 7;

      // Hero = Radiant Crystal Light-Sword; Target = Trio of Golden Harmony Stars
      heroX = px * 3.0 * h;
      heroY = Math.sin(t * 1.8 + 0.4) * -3.4 - h * 6.5;
      heroRot = Math.sin(t * 1.8) * 4.0 + px * 5.0 * h;
      targetX = 0;
      targetY = Math.sin(t * 2.0) * -3.0;
      targetRot = Math.sin(t * 1.9) * 8;
      targetOp = 0.85 + h * 0.15;
      glowScale = 1 + Math.sin(t * 2.1) * 0.08 + h * 0.18;

      if (inAction) {
        const coil = bell(p, 0.0, 0.08, 0.17);
        const soar = bell(p, 0.12, 0.36, 0.84);
        const settle = bell(p, 0.8, 0.9, 0.99);

        bodySx = 1 + 0.075 * coil - 0.04 * bell(p, 0.14, 0.28, 0.42) + 0.055 * settle;
        bodySy = 1 - 0.08 * coil + 0.05 * bell(p, 0.14, 0.28, 0.42) - 0.055 * settle;
        levitateY += 5.5 * coil - 11.0 * soar + 3.0 * settle;
        cloakRot += -6.5 * bell(p, 0.14, 0.34, 0.64);

        // Light-Sword sweeps up high (0.06-0.28) -> radiant triumphant diagonal slash flourish (0.28-0.74)!
        const swordCharge = bell(p, 0.06, 0.24, 0.36);
        const swordFlourish = bell(p, 0.28, 0.44, 0.82);
        heroY += -30 * swordCharge - 18 * swordFlourish;
        heroRot += -36 * swordCharge + 28 * swordFlourish;
        heroSx = 1 + 0.12 * swordFlourish;
        heroSy = 1 + 0.12 * swordFlourish;
        handRY += -28 * swordCharge - 14 * swordFlourish;
        handRRot += -32 * swordCharge + 22 * swordFlourish;
        handLX += -10 * swordFlourish;
        handLY += -22 * swordFlourish;

        // Harmony Stars surge upward into a radiant constellation!
        targetY = -36 * bell(p, 0.28, 0.48, 0.86);
        targetRot = 180 * smoothstep(phase(p, 0.26, 0.64));

        const snapU = phase(p, 0.26, 0.56);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.98 : 0;
        snapScale = 0.28 + 1.6 * easeOutCubic(snapU);

        const shockU = phase(p, 0.28, 0.76);
        shockScale = 0.22 + 2.45 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.95 : 0;

        flashOp = bell(p, 0.26, 0.4, 0.74);
        smirkOp = bell(p, 0.3, 0.55, 0.88);
        haloScale += 0.22 * bell(p, 0.12, 0.4, 0.82);
        coreScale += 0.34 * bell(p, 0.16, 0.4, 0.76);
      }
      break;
    }

    case 'ENFP': {
      // ENFP — Orias Porcelain Campaigner V2 ("Konfeti" 4-Phase Spin-Hop & Confetti Star-Burst)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoX = px * 1.6 + waveMain * 1.6 * h;
      torsoY = calmBreath * -1.4 + (-1.6 + Math.sin(w * 2) * -1.6) * h;
      torsoRot = px * 1.8 + calmBreath * 0.5 + waveMain * 2.6 * h;
      headRot = px * 3.8 + calmBreath * 0.5 + waveLag1 * 4.0 * h;
      hairRot = -headRot * 0.5 + waveLag2 * 5.0 * h;
      hairX = -px * 1.5 + waveLag2 * 2.4 * h;
      happyOp = warmHappyCurve();
      mouthSy = 1 + 0.08 * h;
      armRRot = (-6.8 + waveLag2 * -6.4) * active + calmBreath * -0.8 + py * 2.0;
      armLRot = (6.0 + waveLag1 * 6.0) * active + calmBreath * 0.7 - py * 1.8;

      levitateY = Math.sin(t * 2.4) * -4.5 - h * 4.0;
      cloakRot = Math.sin(t * 2.4 - 0.5) * 3.2 - px * 3.0;
      haloRot = state.haloAngle * 1.35;
      haloScale = 1 + h * 0.08;
      coreScale = 1 + Math.sin(t * 2.8) * 0.1 + h * 0.14;

      reticleX = px * 42;
      reticleY = py * 30;
      reticleRot = (state.haloAngle * 2.4) % 360;
      reticleOp = Math.min(1, h * 0.92 + (inAction ? bell(p, 0.14, 0.44, 0.8) * 0.8 : 0));

      handLX = -px * 4.5 + Math.sin(t * 2.4) * 2.4;
      handLY = Math.sin(t * 2.4 - 0.3) * -4.0 - h * 6.0;
      handLRot = Math.sin(t * 2.4) * 6.5 - h * 10;

      handRX = px * 8.5 + Math.cos(t * 2.4) * 2.6;
      handRY = Math.sin(t * 2.4 + 0.4) * -4.2 + py * 11 - h * 7.5;
      handRRot = Math.sin(t * 2.4) * -7.0 + px * 9;

      // Hero = Confetti Star-Wand; Target = Explosive Confetti & Ribbon Cluster
      heroX = px * 3.5 * h;
      heroY = Math.sin(t * 2.4 + 0.4) * -4.4 - h * 7.5;
      heroRot = Math.sin(t * 2.4) * 8.5 + px * 9 * h;
      targetX = Math.sin(t * 2.2) * 3.0;
      targetY = Math.cos(t * 2.2) * -3.5 - h * 5.0;
      targetRot = Math.sin(t * 2.1) * 10;
      targetOp = 0.88 + h * 0.12;
      glowScale = 1 + Math.sin(t * 2.4) * 0.08 + h * 0.18;

      if (inAction) {
        // Deep playful squash -> JOYFUL BOUNCING HOP!
        const squash = bell(p, 0.0, 0.09, 0.2);
        const hop = bell(p, 0.18, 0.42, 0.8);
        const land = bell(p, 0.78, 0.88, 0.98);

        bodySx = 1 + 0.1 * squash - 0.05 * bell(p, 0.18, 0.32, 0.48) + 0.08 * land;
        bodySy = 1 - 0.11 * squash + 0.06 * bell(p, 0.18, 0.32, 0.48) - 0.08 * land;
        levitateY += 7.5 * squash - 12.5 * hop + Math.sin(p * Math.PI * 5) * -2.2 * hop + 4.0 * land;
        cloakRot += Math.sin(p * Math.PI * 4) * 6.0 * hop;

        // Star-Wand waves in an ecstatic big dazzling loop!
        const wu = phase(p, 0.16, 0.84);
        if (wu > 0 && wu < 1) {
          const env = Math.sin(wu * Math.PI);
          heroY += -34 * env;
          heroX += Math.sin(wu * Math.PI * 2) * 14 * env;
          heroRot += -42 * Math.sin(wu * Math.PI * 2) * env;
          handRY += -28 * env;
          handLY += -26 * env;
        }

        // Confetti & Ribbons shoot upward explosively and float down!
        const cu = phase(p, 0.24, 0.88);
        if (cu > 0 && cu < 1) {
          targetY = -48 * Math.sin(cu * Math.PI * 0.9) + 12 * cu * cu;
          targetRot = 220 * easeOutCubic(cu);
        }

        const snapU = phase(p, 0.22, 0.56);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.98 : 0;
        snapScale = 0.28 + 1.6 * easeOutCubic(snapU);

        const shockU = phase(p, 0.24, 0.76);
        shockScale = 0.22 + 2.4 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.96 : 0;

        flashOp = bell(p, 0.22, 0.38, 0.74);
        smirkOp = bell(p, 0.22, 0.5, 0.88);
        haloScale += 0.22 * bell(p, 0.18, 0.44, 0.82);
        coreScale += 0.36 * bell(p, 0.18, 0.42, 0.78);
      }
      break;
    }

    // =========================================================================
    // SENTINELS (Biru)
    // =========================================================================
    case 'ISTJ': {
      // ISTJ — Orias Porcelain Steward V2 ("Verifikasi" 4-Phase Holo-Audit & Golden Stamp Slam)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.1 + calmBreath * 0.28 + waveMain * 1.2 * h;
      headRot = px * 2.6 + calmBreath * 0.35 + (1.4 + waveLag1 * 2.4) * h;
      headY = py * 0.8 + (0.6 + Math.sin(w * 2 - 0.4) * 1.0) * h;
      eyeX = px * 2.2 + (inAction ? bell(p, 0.1, 0.36, 0.74) * 1.6 : h * 0.6);
      eyeY = py * 1.3 + 0.4 * h;
      armLRot = (-4.5 + waveLag1 * -3.0) * active + calmBreath * -0.4;
      armRRot = (4.5 + waveLag2 * 6.0) * active + calmBreath * 0.5 + py * 1.6;

      levitateY = Math.sin(t * 1.5) * -2.8 - h * 2.4;
      cloakRot = Math.sin(t * 1.5 - 0.5) * 1.2 - px * 1.6;
      haloRot = state.haloAngle * 0.65;
      haloScale = 1 + h * 0.05;
      coreScale = 1 + Math.sin(t * 2.0) * 0.05 + h * 0.08;

      reticleX = px * 36;
      reticleY = py * 26;
      reticleRot = (state.haloAngle * 1.2) % 360;
      reticleOp = Math.min(1, h * 0.92 + (inAction ? bell(p, 0.08, 0.34, 0.78) * 0.85 : 0));

      handLX = -px * 2.5 + Math.sin(t * 1.6) * 1.4;
      handLY = Math.sin(t * 1.6 - 0.3) * -2.4 - h * 3.5;
      handLRot = Math.sin(t * 1.6) * 3.0;

      handRX = px * 6.5 + Math.cos(t * 1.6) * 1.6;
      handRY = Math.sin(t * 1.6 + 0.4) * -2.6 + py * 8 - h * 5.0;
      handRRot = Math.sin(t * 1.6) * -3.5 + px * 6;

      // Hero = Holo-Audit Clipboard; Target = Golden Verified Seal Stamp (Slams down!)
      heroX = px * 2.2 * h;
      heroY = Math.sin(t * 1.6) * -2.6 - h * 4.0;
      heroRot = px * 3.0 * h;
      targetX = 0;
      targetY = Math.sin(t * 1.9) * -2.2;
      targetRot = 0;
      targetOp = 0.22 + h * 0.25;
      glintX = px * 4.8 + Math.sin(t * 2.2) * 2.5 * h;
      glowScale = 1 + Math.sin(t * 1.8) * 0.05 + h * 0.14;

      if (inAction) {
        const coil = bell(p, 0.0, 0.08, 0.16);
        const slamRecoil = bell(p, 0.33, 0.39, 0.54);
        const settle = bell(p, 0.82, 0.9, 0.99);

        bodySx = 1 + 0.055 * coil + 0.05 * slamRecoil + 0.035 * settle;
        bodySy = 1 - 0.06 * coil - 0.05 * slamRecoil - 0.035 * settle;
        levitateY += 4.0 * coil - 8.0 * bell(p, 0.1, 0.32, 0.82) + 2.5 * slamRecoil;

        // Right hand lifts Golden Stamp high (0.06-0.26) -> CRISP SLAM onto Clipboard (0.26-0.36)!
        const stampLift = easeOutCubic(phase(p, 0.06, 0.26));
        const stampSlam = easeInCubic(phase(p, 0.26, 0.35));
        if (p < 0.26) {
          handRY += -34 * stampLift;
          handRRot += -20 * stampLift;
          targetY = -42 * stampLift;
          targetOp = 0.4 + 0.6 * stampLift;
        } else if (p < 0.35) {
          handRY += -34 + 44 * stampSlam;
          handRRot += -20 + 24 * stampSlam;
          targetY = -42 + 44 * stampSlam;
          targetOp = 1;
        } else if (p < 0.78) {
          handRY += 10 * (1 - smoothstep(phase(p, 0.46, 0.72)));
          targetY = 2;
          targetOp = 1;
          heroY += 9 * slamRecoil;
          heroSx = 1 + 0.12 * slamRecoil;
          heroSy = 1 - 0.1 * slamRecoil;
        } else {
          const r = smoothstep(phase(p, 0.78, 1.0));
          targetOp = 1 - 0.78 * r;
          targetY = 2 * (1 - r);
        }

        const snapU = phase(p, 0.32, 0.54);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.96 : 0;
        snapScale = 0.25 + 1.45 * easeOutCubic(snapU);

        const shockU = phase(p, 0.33, 0.74);
        shockScale = 0.2 + 2.3 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.3) * 0.94 : 0;

        flashOp = bell(p, 0.32, 0.4, 0.72);
        eyeFocus = bell(p, 0.1, 0.36, 0.74);
        smirkOp = bell(p, 0.38, 0.58, 0.88);
        haloScale += 0.16 * bell(p, 0.14, 0.38, 0.8);
        coreScale += 0.28 * bell(p, 0.18, 0.38, 0.74);
        glintX += 11.0 * bell(p, 0.24, 0.4, 0.68);
      }
      break;
    }

    case 'ISFJ': {
      // ISFJ — Orias Porcelain Defender V2 ("Perisai" 4-Phase Crystal Heart-Shield & Sanctuary Dome)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.3 + calmBreath * 0.4 + waveMain * 1.7 * h;
      headRot = px * 3.0 + calmBreath * 0.45 + waveLag1 * 3.4 * h;
      hairRot = -headRot * 0.36 + waveLag2 * 2.8 * h;
      happyOp = warmHappyCurve();
      armLRot = (-4.0 + waveLag1 * -3.6) * active + calmBreath * -0.5;
      armRRot = (5.5 + waveLag2 * 5.2) * active + calmBreath * 0.6 - py * 1.6;

      levitateY = Math.sin(t * 1.6) * -3.4 - h * 2.8;
      cloakRot = Math.sin(t * 1.6 - 0.5) * 1.8 - px * 2.0;
      haloRot = state.haloAngle * 0.72;
      haloScale = 1 + h * 0.06;
      coreScale = 1 + Math.sin(t * 2.1) * 0.08 + h * 0.1;

      reticleX = px * 36;
      reticleY = py * 26;
      reticleRot = (state.haloAngle * 1.3) % 360;
      reticleOp = Math.min(1, h * 0.88 + (inAction ? bell(p, 0.12, 0.42, 0.8) * 0.75 : 0));

      handLX = -px * 3.0 + Math.sin(t * 1.7) * 1.6;
      handLY = Math.sin(t * 1.75 - 0.3) * -2.8 - h * 4.5;
      handLRot = Math.sin(t * 1.75) * 4.0 - h * 6;

      handRX = px * 6.0 + Math.cos(t * 1.75) * 1.8;
      handRY = Math.sin(t * 1.75 + 0.4) * -3.0 + py * 8 - h * 5.5;
      handRRot = Math.sin(t * 1.75) * -4.0 + px * 6;

      // Hero = Luminous Crystal Heart-Shield; Target = Orbiting Protective Ward Petals
      heroX = px * 2.6 * h;
      heroY = Math.sin(t * 1.75) * -3.0 - h * 5.0;
      heroRot = Math.sin(t * 1.7) * 3.0 + px * 4.0 * h;
      targetX = 0;
      targetY = Math.sin(t * 2.0) * -2.5;
      targetRot = (t * 24) % 360;
      targetOp = 0.75 + h * 0.25;
      glowScale = 1 + Math.sin(t * 1.9) * 0.07 + h * 0.18;

      if (inAction) {
        const tuck = bell(p, 0.0, 0.09, 0.18);
        const guard = bell(p, 0.14, 0.4, 0.84);
        const settle = bell(p, 0.82, 0.9, 0.99);

        bodySx = 1 + 0.065 * tuck - 0.025 * bell(p, 0.16, 0.34, 0.5) + 0.045 * settle;
        bodySy = 1 - 0.07 * tuck + 0.035 * bell(p, 0.16, 0.34, 0.5) - 0.045 * settle;
        levitateY += 4.5 * tuck - 9.0 * guard + 2.5 * settle;

        // Crystal Heart-Shield sweeps forward & swells into Radiant Sanctuary Barrier!
        heroX += -8 * bell(p, 0.16, 0.38, 0.8);
        heroY += -14 * guard;
        heroSx = 1 + 0.22 * bell(p, 0.22, 0.4, 0.78);
        heroSy = 1 + 0.22 * bell(p, 0.22, 0.4, 0.78);
        handRY += -14 * guard;
        handLY += -16 * guard;
        handLX += -8 * guard;

        targetY = -22 * bell(p, 0.24, 0.46, 0.84);
        targetRot = (t * 24 + 220 * easeOutCubic(phase(p, 0.2, 0.82))) % 360;

        const snapU = phase(p, 0.24, 0.58);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.96 : 0;
        snapScale = 0.28 + 1.55 * easeOutCubic(snapU);

        const shockU = phase(p, 0.24, 0.78);
        shockScale = 0.22 + 2.5 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.95 : 0;

        flashOp = bell(p, 0.22, 0.38, 0.76);
        smirkOp = bell(p, 0.3, 0.56, 0.88);
        haloScale += 0.2 * bell(p, 0.16, 0.42, 0.82);
        coreScale += 0.34 * bell(p, 0.16, 0.42, 0.78);
      }
      break;
    }

    case 'ESTJ': {
      // ESTJ — Orias Porcelain Executive V2 ("Keputusan" 4-Phase Gavel Strike & Golden Decree Seal)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.2 + calmBreath * 0.3 + waveMain * 1.4 * h;
      headRot = px * 2.6 + calmBreath * 0.35 + (1.2 + waveLag1 * 2.4) * h;
      headY = py * 0.8 + (0.6 + Math.sin(w * 2 - 0.3) * 1.0) * h;
      browY = -1.0 * h - (inAction ? bell(p, 0.1, 0.35, 0.76) * 1.6 : 0);
      browRot = 1.2 * h + (inAction ? bell(p, 0.12, 0.35, 0.76) * 2.0 : 0);
      armLRot = (2.4 + waveLag1 * 2.4) * active + calmBreath * 0.4;
      armRRot = (-5.5 + waveLag2 * -6.4) * active + calmBreath * -0.6 + py * 1.8;

      levitateY = Math.sin(t * 1.55) * -3.0 - h * 2.8;
      cloakRot = Math.sin(t * 1.55 - 0.5) * 1.4 - px * 1.8;
      haloRot = state.haloAngle * 0.75;
      haloScale = 1 + h * 0.07;
      coreScale = 1 + Math.sin(t * 2.0) * 0.06 + h * 0.1;

      reticleX = px * 38;
      reticleY = py * 26;
      reticleRot = (state.haloAngle * 1.4) % 360;
      reticleOp = Math.min(1, h * 0.92 + (inAction ? bell(p, 0.08, 0.35, 0.78) * 0.85 : 0));

      handLX = -px * 3.0 + Math.sin(t * 1.6) * 1.5;
      handLY = Math.sin(t * 1.7 - 0.3) * -2.6 - h * 4.0;
      handLRot = Math.sin(t * 1.7) * 3.5;

      handRX = px * 7.0 + Math.cos(t * 1.65) * 1.8;
      handRY = Math.sin(t * 1.7 + 0.4) * -2.8 + py * 9 - h * 6.0;
      handRRot = Math.sin(t * 1.7) * -4.0 + px * 7;

      // Hero = Executive Crystal Gavel; Target = Glowing Golden Decree Seal rising from Sounding Block
      heroX = px * 2.5 * h;
      heroY = Math.sin(t * 1.7) * -2.8 - h * 5.0;
      heroRot = Math.sin(t * 1.7) * 5.0 + px * 5.0 * h;
      targetX = 0;
      targetY = 0;
      targetRot = 0;
      targetOp = 0.25 + h * 0.25;
      glintX = px * 4.8;
      glowScale = 1 + Math.sin(t * 1.8) * 0.06 + h * 0.15;

      if (inAction) {
        const coil = bell(p, 0.0, 0.08, 0.16);
        const strikeImpact = bell(p, 0.33, 0.38, 0.54);
        const settle = bell(p, 0.82, 0.9, 0.99);

        bodySx = 1 + 0.065 * coil + 0.075 * strikeImpact + 0.04 * settle;
        bodySy = 1 - 0.07 * coil - 0.075 * strikeImpact - 0.04 * settle;
        levitateY += 4.5 * coil - 9.5 * bell(p, 0.1, 0.28, 0.82) + 4.0 * strikeImpact;

        // Executive Gavel swings high back (0.05-0.26) -> POWERFUL STRIKE DOWN (0.26-0.35)!
        const swingBack = easeOutCubic(phase(p, 0.05, 0.26));
        const swingDown = easeInCubic(phase(p, 0.26, 0.35));
        const gavelReset = smoothstep(phase(p, 0.74, 0.98));

        if (p < 0.26) {
          heroY = -2.8 - 28 * swingBack;
          heroRot = -54 * swingBack;
          handRY += -26 * swingBack;
          handRRot += -32 * swingBack;
        } else if (p < 0.35) {
          heroY = -30.8 + 44 * swingDown;
          heroRot = -54 + 86 * swingDown;
          handRY += -26 + 40 * swingDown;
          handRRot += -32 + 52 * swingDown;
        } else if (p < 0.74) {
          heroY = 13.2 - 5 * bell(p, 0.37, 0.46, 0.62);
          heroRot = 32 - 14 * smoothstep(phase(p, 0.35, 0.56));
          heroSx = 1 + 0.18 * strikeImpact;
          heroSy = 1 - 0.14 * strikeImpact;
          handRY += 14 * (1 - smoothstep(phase(p, 0.48, 0.72)));
        } else {
          heroY = 13.2 * (1 - gavelReset) + Math.sin(t * 1.7) * -2.8 * gavelReset;
          heroRot = 18 * (1 - gavelReset);
        }

        // Decree Seal launches upward & beams on gavel impact!
        const sealUp = bell(p, 0.33, 0.52, 0.88);
        targetY = -44 * easeOutCubic(phase(p, 0.33, 0.62)) * (1 - smoothstep(phase(p, 0.76, 0.96)));
        targetOp = 0.25 + 0.75 * sealUp;
        targetRot = 180 * smoothstep(phase(p, 0.33, 0.6));

        const snapU = phase(p, 0.32, 0.54);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.98 : 0;
        snapScale = 0.28 + 1.55 * easeOutCubic(snapU);

        const shockU = phase(p, 0.33, 0.74);
        shockScale = 0.2 + 2.5 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.3) * 0.96 : 0;

        flashOp = bell(p, 0.32, 0.4, 0.72);
        eyeFocus = bell(p, 0.14, 0.36, 0.76);
        smirkOp = bell(p, 0.36, 0.56, 0.88);
        haloScale += 0.2 * bell(p, 0.14, 0.38, 0.82);
        coreScale += 0.32 * bell(p, 0.16, 0.38, 0.76);
      }
      break;
    }

    case 'ESFJ': {
      // ESFJ — Orias Porcelain Consul V2 ("Harmoni" 4-Phase Star-Bouquet Blossom & Heart Lanterns)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.5 + calmBreath * 0.45 + waveMain * 2.0 * h;
      headRot = px * 3.4 + calmBreath * 0.5 + (-1.2 + waveLag1 * 3.6) * h;
      hairRot = -headRot * 0.38 + waveLag2 * 3.0 * h;
      happyOp = warmHappyCurve();
      mouthSy = 1 + 0.07 * h;
      armRRot = (-6.2 + waveLag2 * -6.8) * active + calmBreath * -0.7 + py * 1.8;
      armLRot = (4.4 + waveLag1 * 4.2) * active + calmBreath * 0.5;

      levitateY = Math.sin(t * 2.0) * -3.8 - h * 3.4;
      cloakRot = Math.sin(t * 2.0 - 0.5) * 2.4 - px * 2.4;
      haloRot = state.haloAngle * 1.0;
      haloScale = 1 + h * 0.08;
      coreScale = 1 + Math.sin(t * 2.3) * 0.09 + h * 0.12;

      reticleX = px * 38;
      reticleY = py * 28;
      reticleRot = (state.haloAngle * 1.6) % 360;
      reticleOp = Math.min(1, h * 0.9 + (inAction ? bell(p, 0.14, 0.44, 0.8) * 0.8 : 0));

      handLX = -px * 3.5 + Math.sin(t * 2.0) * 2.0;
      handLY = Math.sin(t * 2.0 - 0.3) * -3.4 - h * 5.0;
      handLRot = Math.sin(t * 2.0) * 5.0 - h * 8;

      handRX = px * 7.0 + Math.cos(t * 2.0) * 2.2;
      handRY = Math.sin(t * 2.0 + 0.4) * -3.6 + py * 10 - h * 6.5;
      handRRot = Math.sin(t * 2.0) * -5.5 + px * 8;

      // Hero = Star-Flower Bouquet; Target = Floating Community Heart-Star Lanterns
      heroX = px * 3.0 * h;
      heroY = Math.sin(t * 2.0 + 0.4) * -3.6 - h * 6.0;
      heroRot = Math.sin(t * 2.0) * 5.5 + px * 6.0 * h;
      targetX = Math.sin(t * 1.9) * 3.0;
      targetY = Math.cos(t * 2.0) * -3.2 - h * 4.0;
      targetRot = Math.sin(t * 1.8) * 8;
      targetOp = 0.84 + h * 0.16;
      glowScale = 1 + Math.sin(t * 2.1) * 0.08 + h * 0.18;

      if (inAction) {
        const bounce = bell(p, 0.0, 0.09, 0.19);
        const hop = bell(p, 0.16, 0.42, 0.82);
        const settle = bell(p, 0.8, 0.89, 0.99);

        bodySx = 1 + 0.08 * bounce - 0.035 * bell(p, 0.18, 0.34, 0.5) + 0.06 * settle;
        bodySy = 1 - 0.085 * bounce + 0.045 * bell(p, 0.18, 0.34, 0.5) - 0.06 * settle;
        levitateY += 6.0 * bounce - 10.5 * hop + 3.0 * settle;

        // Present Star-Flower Bouquet warmly upward -> blossom wave!
        const present = bell(p, 0.14, 0.38, 0.82);
        heroY += -22 * present;
        heroRot += -14 * present;
        heroSx = 1 + 0.16 * present;
        heroSy = 1 + 0.16 * present;
        handRY += -22 * present;
        handLY += -22 * present;
        handLX += -8 * present;

        // Floating Heart-Star Lanterns drift joyfully skyward!
        const lu = phase(p, 0.22, 0.88);
        if (lu > 0 && lu < 1) {
          targetY = -44 * Math.sin(lu * Math.PI);
          targetX = Math.sin(lu * Math.PI * 2) * 14;
          targetRot = Math.sin(lu * Math.PI * 3) * 18;
        }

        const snapU = phase(p, 0.22, 0.56);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.96 : 0;
        snapScale = 0.28 + 1.55 * easeOutCubic(snapU);

        const shockU = phase(p, 0.24, 0.76);
        shockScale = 0.22 + 2.4 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.95 : 0;

        flashOp = bell(p, 0.22, 0.38, 0.74);
        smirkOp = bell(p, 0.26, 0.54, 0.88);
        haloScale += 0.22 * bell(p, 0.16, 0.42, 0.82);
        coreScale += 0.34 * bell(p, 0.16, 0.42, 0.78);
      }
      break;
    }

    // =========================================================================
    // EXPLORERS (Kuning)
    // =========================================================================
    case 'ISTP': {
      // ISTP — Orias Porcelain Tinkerer V2 ("Mekanik" 4-Phase Wrench 360-Toss & Turbo Gear)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.4 + calmBreath * 0.35 + waveMain * 1.6 * h;
      headRot = px * 3.0 + calmBreath * 0.4 + (-1.8 + waveLag1 * 3.0) * h;
      browY = (-0.8 + Math.sin(w - 0.3) * -0.8) * h - (inAction ? bell(p, 0.14, 0.4, 0.76) * 1.4 : 0);
      armLRot = (2.0 + waveLag1 * 2.2) * active + calmBreath * 0.35;
      armRRot = (-4.8 + waveLag2 * -6.0) * active + calmBreath * -0.6 + py * 1.8;

      levitateY = Math.sin(t * 1.7) * -3.2 - h * 2.6;
      cloakRot = Math.sin(t * 1.7 - 0.5) * 1.8 - px * 2.0;
      haloRot = state.haloAngle * 1.1;
      haloScale = 1 + h * 0.06;
      coreScale = 1 + Math.sin(t * 2.4) * 0.06 + h * 0.1;

      reticleX = px * 38;
      reticleY = py * 28;
      reticleRot = (state.haloAngle * 2.0) % 360;
      reticleOp = Math.min(1, h * 0.92 + (inAction ? bell(p, 0.12, 0.42, 0.78) * 0.85 : 0));

      handLX = -px * 2.5 + Math.sin(t * 1.7) * 1.5;
      handLY = Math.sin(t * 1.75 - 0.3) * -2.6 - h * 3.5;
      handLRot = Math.sin(t * 1.75) * 3.5;

      handRX = px * 7.0 + Math.cos(t * 1.75) * 2.0;
      handRY = Math.sin(t * 1.75 + 0.4) * -3.0 + py * 9 - h * 5.5;
      handRRot = Math.sin(t * 1.75) * -4.5 + px * 7;

      // Hero = Heavy Steel-Gold Wrench (360-deg toss!); Target = Precision Clockwork Gear (turbo-spin!)
      heroX = px * 2.5 * h;
      heroY = Math.sin(t * 1.75) * -3.0 - h * 5.0;
      heroRot = Math.sin(t * 1.8) * 4.5 + px * 5.0 * h;
      targetX = 0;
      targetY = Math.sin(t * 1.9) * -2.5;
      targetRot = (t * 36) % 360;
      targetOp = 0.95;
      glintX = px * 5.2 + Math.sin(t * 2.4) * 3.0 * h;
      glowScale = 1 + Math.sin(t * 2.0) * 0.06 + h * 0.15;

      if (inAction) {
        const dip = bell(p, 0.0, 0.09, 0.2);
        const catchSquash = bell(p, 0.76, 0.84, 0.96);

        bodySx = 1 + 0.07 * dip + 0.06 * catchSquash;
        bodySy = 1 - 0.075 * dip - 0.06 * catchSquash;
        levitateY += 5.0 * dip - 9.0 * bell(p, 0.18, 0.44, 0.78) + 3.0 * catchSquash;

        // Heavy Wrench TOSSES UP & SPINS 360 DEG -> slick shoulder catch!
        const tu = phase(p, 0.16, 0.8);
        if (tu > 0 && tu < 1) {
          const arc = Math.sin(tu * Math.PI);
          heroY = -3.0 - 50 * arc;
          heroRot = 360 * easeOutCubic(tu);
          heroSx = 1 + 0.12 * arc;
          heroSy = 1 + 0.12 * arc;
          handRY += -24 * bell(p, 0.14, 0.26, 0.48) + 10 * catchSquash;
        } else if (p >= 0.8) {
          heroSx = 1 + 0.14 * catchSquash;
          heroSy = 1 - 0.1 * catchSquash;
        }

        // Precision Gear turbo-spins & shoots metallic sparks!
        targetRot = (t * 36 + 540 * easeOutCubic(phase(p, 0.18, 0.86))) % 360;
        targetY = -18 * bell(p, 0.2, 0.46, 0.84);

        const snapU = phase(p, 0.2, 0.5);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.96 : 0;
        snapScale = 0.26 + 1.5 * easeOutCubic(snapU);

        const shockU = phase(p, 0.24, 0.74);
        shockScale = 0.2 + 2.3 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.3) * 0.94 : 0;

        flashOp = bell(p, 0.22, 0.4, 0.72);
        eyeFocus = bell(p, 0.18, 0.44, 0.78);
        smirkOp = bell(p, 0.34, 0.58, 0.88);
        haloScale += 0.18 * bell(p, 0.18, 0.44, 0.82);
        coreScale += 0.32 * bell(p, 0.18, 0.44, 0.78);
        glintX += 13.0 * bell(p, 0.22, 0.42, 0.72);
      }
      break;
    }

    case 'ISFP': {
      // ISFP — Orias Porcelain Painter V2 ("Kanvas" 4-Phase Grand Brushstroke & Prism Paint Bloom)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoRot = px * 1.5 + calmBreath * 0.45 + waveMain * 2.0 * h;
      headRot = px * 3.2 + calmBreath * 0.45 + (1.4 + waveLag1 * 3.4) * h;
      hairRot = -headRot * 0.42 + waveLag2 * 3.4 * h;
      hairX = -px * 1.2 + waveLag2 * 1.8 * h;
      happyOp = warmHappyCurve();
      armLRot = (4.4 + waveLag1 * 4.0) * active + calmBreath * 0.5;
      armRRot = (-5.8 + waveLag2 * -6.6) * active + calmBreath * -0.7 + py * 2.0;

      levitateY = Math.sin(t * 1.8) * -3.8 - h * 3.2;
      cloakRot = Math.sin(t * 1.8 - 0.55) * 2.6 - px * 2.5;
      haloRot = state.haloAngle * 0.9;
      haloScale = 1 + h * 0.07;
      coreScale = 1 + Math.sin(t * 2.2) * 0.08 + h * 0.12;

      reticleX = px * 40;
      reticleY = py * 28;
      reticleRot = (state.haloAngle * 1.5) % 360;
      reticleOp = Math.min(1, h * 0.9 + (inAction ? bell(p, 0.12, 0.44, 0.8) * 0.75 : 0));

      handLX = -px * 3.5 + Math.sin(t * 1.85) * 1.8;
      handLY = Math.sin(t * 1.85 - 0.3) * -3.2 - h * 4.5;
      handLRot = Math.sin(t * 1.85) * 4.5 - h * 6;

      handRX = px * 7.5 + Math.cos(t * 1.9) * 2.2;
      handRY = Math.sin(t * 1.9 + 0.4) * -3.4 + py * 10 - h * 6.5;
      handRRot = Math.sin(t * 1.9) * -5.5 + px * 8;

      // Hero = Crystal Paintbrush (sweeps figure-8!); Target = Stained-Glass Paint Ribbon & Sparkles
      heroX = px * 3.2 * h;
      heroY = Math.sin(t * 1.9) * -3.4 - h * 6.0;
      heroRot = Math.sin(t * 1.9) * 7.0 + px * 7.0 * h;
      targetX = Math.sin(t * 1.8) * 2.5;
      targetY = Math.cos(t * 1.9) * -3.0 - h * 4.0;
      targetRot = Math.sin(t * 1.8) * 6;
      targetOp = 0.88 + h * 0.12;
      glowScale = 1 + Math.sin(t * 2.0) * 0.07 + h * 0.16;

      if (inAction) {
        const dip = bell(p, 0.0, 0.09, 0.18);
        const glide = bell(p, 0.14, 0.44, 0.84);
        const settle = bell(p, 0.82, 0.9, 0.99);

        bodySx = 1 + 0.065 * dip - 0.03 * bell(p, 0.16, 0.36, 0.56) + 0.045 * settle;
        bodySy = 1 - 0.07 * dip + 0.04 * bell(p, 0.16, 0.36, 0.56) - 0.045 * settle;
        levitateY += 5.0 * dip - 10.0 * glide + 2.5 * settle;

        // Paintbrush sweeps a grand artistic figure-8 stroke through the air!
        const bu = phase(p, 0.14, 0.84);
        if (bu > 0 && bu < 1) {
          const env = Math.sin(bu * Math.PI);
          heroX += Math.sin(bu * Math.PI * 2) * 26 * env;
          heroY += -28 * env + Math.cos(bu * Math.PI * 4) * 10 * env;
          heroRot += Math.cos(bu * Math.PI * 2) * 34 * env;
          handRX += Math.sin(bu * Math.PI * 2) * 18 * env;
          handRY += -24 * env;
          handLY += -16 * env;
        }

        // Paint Ribbon & Palette Bloom rises dramatically!
        targetY = -28 * bell(p, 0.22, 0.48, 0.86);
        targetRot = Math.sin(p * Math.PI * 2) * 18;

        const snapU = phase(p, 0.22, 0.56);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.96 : 0;
        snapScale = 0.28 + 1.55 * easeOutCubic(snapU);

        const shockU = phase(p, 0.24, 0.76);
        shockScale = 0.22 + 2.35 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.95 : 0;

        flashOp = bell(p, 0.22, 0.4, 0.74);
        smirkOp = bell(p, 0.28, 0.56, 0.88);
        haloScale += 0.2 * bell(p, 0.16, 0.44, 0.82);
        coreScale += 0.32 * bell(p, 0.16, 0.42, 0.76);
      }
      break;
    }

    case 'ESTP': {
      // ESTP — Orias Porcelain Daredevil V2 ("Swagger" 4-Phase Hover-Board 360 Kick-Flip & Lightning Boost)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoX = px * 1.6 + waveMain * 1.6 * h;
      torsoY = calmBreath * -1.4 + (-1.6 + Math.sin(w * 2) * -1.5) * h;
      torsoRot = px * 1.8 + calmBreath * 0.45 + waveMain * 2.6 * h;
      headRot = px * 3.8 + calmBreath * 0.5 + (-1.4 + waveLag1 * 3.8) * h;
      headY = py * 1.0 + (-0.8 + waveLag1 * 0.9) * h;
      browY = (-1.4 + Math.sin(w - 0.35) * -1.1) * h - (inAction ? bell(p, 0.18, 0.44, 0.78) * 2.0 : 0);
      mouthSy = 1 + 0.07 * h;
      armRRot = (-3.0 + waveLag2 * 7.2) * active + calmBreath * 0.6 + (py * 2.4 - px * 1.6);
      armLRot = (-6.0 + waveLag1 * -5.8) * active + calmBreath * -0.6 - py * 1.6;

      levitateY = Math.sin(t * 2.3) * -4.2 - h * 3.8;
      cloakRot = Math.sin(t * 2.3 - 0.5) * 3.0 - px * 3.0;
      haloRot = state.haloAngle * 1.4;
      haloScale = 1 + h * 0.08;
      coreScale = 1 + Math.sin(t * 2.8) * 0.1 + h * 0.14;

      reticleX = px * 42;
      reticleY = py * 30;
      reticleRot = (state.haloAngle * 2.4 + px * 34) % 360;
      reticleOp = Math.min(1, h * 0.92 + (inAction ? bell(p, 0.14, 0.42, 0.78) * 0.85 : 0));

      handLX = -px * 4.5 + Math.sin(t * 2.3) * 2.2;
      handLY = Math.sin(t * 2.3 - 0.3) * -3.6 - h * 5.0;
      handLRot = Math.sin(t * 2.3) * 6.0 - h * 10;

      handRX = px * 8.5 + Math.cos(t * 2.3) * 2.4;
      handRY = Math.sin(t * 2.3 + 0.4) * -3.8 + py * 11 - h * 6.5;
      handRRot = Math.sin(t * 2.3) * -6.5 + px * 9;

      // Hero = Graphic Hover-Skateboard (360-deg Kick-Flip!); Target = Lightning Kinetic Boost Rings
      heroX = px * 3.5 * h;
      heroY = Math.sin(t * 2.3) * -4.0 - h * 6.5;
      heroRot = Math.sin(t * 2.2) * 6.0 + px * 8.0 * h;
      targetX = 0;
      targetY = Math.sin(t * 2.4) * -3.0;
      targetRot = 0;
      targetOp = 0.65 + h * 0.35;
      glintX = px * 5.6 + Math.sin(t * 2.8) * 3.5 * h;
      glowScale = 1 + Math.sin(t * 2.4) * 0.08 + h * 0.18;

      if (inAction) {
        const crouch = bell(p, 0.0, 0.09, 0.2);
        const airHop = bell(p, 0.18, 0.44, 0.8);
        const land = bell(p, 0.78, 0.87, 0.98);

        bodySx = 1 + 0.095 * crouch - 0.045 * bell(p, 0.18, 0.32, 0.46) + 0.08 * land;
        bodySy = 1 - 0.105 * crouch + 0.055 * bell(p, 0.18, 0.32, 0.46) - 0.08 * land;
        levitateY += 7.5 * crouch - 12.0 * airHop + 4.0 * land;
        cloakRot += -8.0 * bell(p, 0.18, 0.4, 0.68);

        // Hover-Skateboard ROCKETS UP & DOES A FULL 360 KICK-FLIP!
        const fu = phase(p, 0.18, 0.82);
        if (fu > 0 && fu < 1) {
          const arc = Math.sin(fu * Math.PI);
          heroY = -4.0 - 52 * arc;
          heroRot = 360 * easeOutCubic(fu);
          heroSx = 1 + 0.15 * arc;
          heroSy = 1 + 0.15 * arc;
          handRY += -28 * arc;
          handLY += -22 * arc;
        } else if (p >= 0.82) {
          heroSx = 1 + 0.15 * land;
          heroSy = 1 - 0.12 * land;
        }

        targetY = -28 * bell(p, 0.2, 0.46, 0.82);
        targetOp = 1;

        const snapU = phase(p, 0.2, 0.48);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.98 : 0;
        snapScale = 0.28 + 1.6 * easeOutCubic(snapU);

        const shockU = phase(p, 0.22, 0.74);
        shockScale = 0.22 + 2.5 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.96 : 0;

        flashOp = bell(p, 0.22, 0.4, 0.74);
        eyeFocus = bell(p, 0.2, 0.44, 0.78);
        smirkOp = bell(p, 0.24, 0.52, 0.88);
        haloScale += 0.22 * bell(p, 0.18, 0.44, 0.82);
        coreScale += 0.36 * bell(p, 0.18, 0.42, 0.78);
        glintX += 14.0 * bell(p, 0.2, 0.4, 0.72);
      }
      break;
    }

    case 'ESFP': {
      // ESFP — Orias Porcelain Stage Star V2 ("Panggung" 4-Phase Encore Mic-Toss & Spotlight Notes)
      const p = state.actionProgress;
      const inAction = p > 0;
      const h = state.hoverEnergy;

      torsoX = px * 1.7 + waveMain * 1.8 * h;
      torsoY = calmBreath * -1.4 + (-1.8 + Math.sin(w * 2) * -1.8) * h;
      torsoRot = px * 1.9 + calmBreath * 0.5 + waveMain * 2.8 * h;
      headRot = px * 3.8 + calmBreath * 0.5 + waveLag1 * 4.0 * h;
      hairRot = -headRot * 0.45 + waveLag2 * 4.4 * h;
      hairX = -px * 1.4 + waveLag2 * 2.0 * h;
      browY = (-1.3 + Math.sin(w - 0.3) * -1.1) * h - (inAction ? bell(p, 0.2, 0.44, 0.78) * 1.8 : 0);
      mouthSy = 1 + 0.08 * h;
      armRRot = (-6.0 + waveLag2 * -6.8) * active + calmBreath * -0.7 + py * 2.0;
      armLRot = (6.4 + waveLag1 * 6.4) * active + calmBreath * 0.7 - py * 1.8;

      levitateY = Math.sin(t * 2.5) * -4.6 - h * 4.0;
      cloakRot = Math.sin(t * 2.5 - 0.5) * 3.4 - px * 3.0;
      haloRot = state.haloAngle * 1.45;
      haloScale = 1 + h * 0.09;
      coreScale = 1 + Math.sin(t * 3.0) * 0.1 + h * 0.14;

      reticleX = px * 42;
      reticleY = py * 30;
      reticleRot = (state.haloAngle * 2.5) % 360;
      reticleOp = Math.min(1, h * 0.92 + (inAction ? bell(p, 0.14, 0.44, 0.8) * 0.85 : 0));

      handLX = -px * 4.5 + Math.sin(t * 2.5) * 2.4;
      handLY = Math.sin(t * 2.5 - 0.3) * -4.0 - h * 6.0;
      handLRot = Math.sin(t * 2.5) * 7.0 - h * 10;

      handRX = px * 8.5 + Math.cos(t * 2.5) * 2.6;
      handRY = Math.sin(t * 2.5 + 0.4) * -4.2 + py * 11 - h * 7.5;
      handRRot = Math.sin(t * 2.5) * -7.5 + px * 9;

      // Hero = Crystal Stage Microphone (Encore Spin-Toss!); Target = Dancing Musical Notes Burst
      heroX = px * 3.5 * h;
      heroY = Math.sin(t * 2.5 + 0.4) * -4.2 - h * 7.0;
      heroRot = Math.sin(t * 2.5) * 8.0 + px * 8.0 * h;
      targetX = Math.sin(t * 2.4) * 4.0;
      targetY = Math.cos(t * 2.5) * -4.0 - h * 5.0;
      targetRot = Math.sin(t * 2.3) * 12;
      targetOp = 0.86 + h * 0.14;
      glintX = px * 5.6 + Math.sin(t * 2.8) * 3.6 * h;
      glowScale = 1 + Math.sin(t * 2.5) * 0.09 + h * 0.2;

      if (inAction) {
        const dip = bell(p, 0.0, 0.09, 0.19);
        const jump = bell(p, 0.17, 0.44, 0.8);
        const land = bell(p, 0.78, 0.88, 0.98);

        bodySx = 1 + 0.095 * dip - 0.045 * bell(p, 0.18, 0.32, 0.48) + 0.08 * land;
        bodySy = 1 - 0.105 * dip + 0.055 * bell(p, 0.18, 0.32, 0.48) - 0.08 * land;
        levitateY += 7.5 * dip - 12.5 * jump + Math.sin(p * Math.PI * 5) * -2.4 * jump + 4.0 * land;
        cloakRot += Math.sin(p * Math.PI * 4) * 6.5 * jump;

        // Stage Mic TOSSES UP & SPINS 360 DEG IN SPOTLIGHT!
        const mu = phase(p, 0.18, 0.82);
        if (mu > 0 && mu < 1) {
          const arc = Math.sin(mu * Math.PI);
          heroY = -4.2 - 50 * arc;
          heroRot = 360 * easeOutCubic(mu);
          handRY += -28 * arc;
          handLY += -28 * arc;
        }

        // Musical Notes explode joyfully upward!
        const nu = phase(p, 0.22, 0.88);
        if (nu > 0 && nu < 1) {
          targetY = -48 * Math.sin(nu * Math.PI);
          targetX = Math.sin(nu * Math.PI * 2) * 16;
          targetRot = Math.sin(nu * Math.PI * 4) * 22;
        }

        const snapU = phase(p, 0.22, 0.54);
        snapOp = snapU > 0 && snapU < 1 ? Math.sin(snapU * Math.PI) * 0.98 : 0;
        snapScale = 0.28 + 1.65 * easeOutCubic(snapU);

        const shockU = phase(p, 0.24, 0.76);
        shockScale = 0.22 + 2.5 * easeOutCubic(shockU);
        shockOp = shockU > 0 && shockU < 1 ? Math.pow(1 - shockU, 1.25) * 0.96 : 0;

        flashOp = bell(p, 0.22, 0.4, 0.76);
        eyeFocus = bell(p, 0.2, 0.46, 0.8);
        smirkOp = bell(p, 0.24, 0.52, 0.88);
        haloScale += 0.24 * bell(p, 0.18, 0.44, 0.82);
        coreScale += 0.36 * bell(p, 0.18, 0.42, 0.78);
        glintX += 14.0 * bell(p, 0.2, 0.42, 0.72);
      }
      break;
    }
  }

  const shadowSx = Math.max(0.65, 1 - Math.max(0, -torsoY - levitateY * 0.45) * 0.014);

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
    '--bone-body-sx': fmtNum(bodySx),
    '--bone-body-sy': fmtNum(bodySy),
    '--bone-levitate-y': fmt(levitateY, 'px'),
    '--bone-halo-rot': fmt(haloRot, 'deg'),
    '--bone-halo-scale': fmtNum(haloScale),
    '--bone-cloak-rot': fmt(cloakRot, 'deg'),
    '--bone-hand-l-x': fmt(handLX, 'px'),
    '--bone-hand-l-y': fmt(handLY, 'px'),
    '--bone-hand-l-rot': fmt(handLRot, 'deg'),
    '--bone-hand-r-x': fmt(handRX, 'px'),
    '--bone-hand-r-y': fmt(handRY, 'px'),
    '--bone-hand-r-rot': fmt(handRRot, 'deg'),
    '--bone-eye-focus': fmtNum(eyeFocus),
    '--bone-smirk-op': fmtNum(smirkOp),
    '--bone-reticle-x': fmt(reticleX, 'px'),
    '--bone-reticle-y': fmt(reticleY, 'px'),
    '--bone-reticle-rot': fmt(reticleRot, 'deg'),
    '--bone-reticle-op': fmtNum(reticleOp),
    '--bone-hero-x': fmt(heroX, 'px'),
    '--bone-hero-y': fmt(heroY, 'px'),
    '--bone-hero-rot': fmt(heroRot, 'deg'),
    '--bone-hero-sx': fmtNum(heroSx),
    '--bone-hero-sy': fmtNum(heroSy),
    '--bone-target-x': fmt(targetX, 'px'),
    '--bone-target-y': fmt(targetY, 'px'),
    '--bone-target-rot': fmt(targetRot, 'deg'),
    '--bone-target-op': fmtNum(targetOp),
    '--bone-shock-scale': fmtNum(shockScale),
    '--bone-shock-op': fmtNum(shockOp),
    '--bone-snap-scale': fmtNum(snapScale),
    '--bone-snap-op': fmtNum(snapOp),
    '--bone-flash-op': fmtNum(flashOp),
    '--bone-core-scale': fmtNum(coreScale),
  };
}
