import test from 'node:test';
import assert from 'node:assert/strict';
import { ORIAS_MBTI_VECTOR_CODES } from '../../../lib/utils/Typology/mbtiArt';
import {
  MBTI_EMOTE_LABELS,
  advanceRigState,
  computeBlinkScaleY,
  createRigState,
  evaluateFluidRigVars,
  stepRigSpring,
  triggerRigAction,
} from '../../../lib/physics/Typology/mbtiRig';

function parseDeg(v: string): number {
  return Number(v.replace('deg', ''));
}

test('stepRigSpring moves smoothly toward target and converges', () => {
  let value = 0;
  let velocity = 0;
  for (let i = 0; i < 180; i++) {
    const next = stepRigSpring(value, 1, velocity, 58, 14, 1 / 60);
    value = next.value;
    velocity = next.velocity;
  }
  assert.ok(Math.abs(value - 1) < 0.01);
  assert.ok(Math.abs(velocity) < 0.02);
});

test('hoverEnergy smoothly ramps up on hover and smoothly settles on leave without snapping', () => {
  const state = createRigState();

  let prevHover = state.hoverEnergy;
  for (let i = 0; i < 30; i++) {
    advanceRigState(state, { hovered: true, targetX: 0.4, targetY: -0.2, dt: 1 / 60 });
    assert.ok(state.hoverEnergy > prevHover, 'hoverEnergy should increase smoothly');
    assert.ok(state.hoverEnergy - prevHover < 0.08, 'frame-to-frame step must stay gentle');
    prevHover = state.hoverEnergy;
  }
  assert.ok(state.hoverEnergy > 0.72);

  for (let i = 0; i < 90; i++) {
    const before = state.hoverEnergy;
    advanceRigState(state, { hovered: false, targetX: 0, targetY: 0, dt: 1 / 60 });
    assert.ok(state.hoverEnergy <= before, 'hoverEnergy should decrease monotonically');
    assert.ok(before - state.hoverEnergy < 0.06, 'settle must never snap abruptly');
  }
  assert.ok(state.hoverEnergy < 0.08);
});

test('frame-to-frame bone angles stay silky continuous across all 16 MBTI characters', () => {
  for (const type of ORIAS_MBTI_VECTOR_CODES) {
    const state = createRigState();
    let prev = evaluateFluidRigVars(type, state);

    for (let frame = 0; frame < 240; frame++) {
      if (frame === 40) triggerRigAction(state);
      const hovered = frame >= 15 && frame <= 180;
      advanceRigState(state, {
        hovered,
        targetX: hovered ? Math.sin(frame / 30) * 0.7 : 0,
        targetY: hovered ? Math.cos(frame / 35) * 0.5 : 0,
        dt: 1 / 60,
      });

      const curr = evaluateFluidRigVars(type, state);
      const dArmR = Math.abs(parseDeg(curr['--bone-arm-r-rot']) - parseDeg(prev['--bone-arm-r-rot']));
      const dArmL = Math.abs(parseDeg(curr['--bone-arm-l-rot']) - parseDeg(prev['--bone-arm-l-rot']));
      const dHead = Math.abs(parseDeg(curr['--bone-head-rot']) - parseDeg(prev['--bone-head-rot']));

      assert.ok(dArmR < 1.5, `${type} right arm jumped ${dArmR}deg on frame ${frame}`);
      assert.ok(dArmL < 1.5, `${type} left arm jumped ${dArmL}deg on frame ${frame}`);
      assert.ok(dHead < 1.2, `${type} head jumped ${dHead}deg on frame ${frame}`);
      prev = curr;
    }
  }
});

test('computeBlinkScaleY stays open normally and dips smoothly near period end', () => {
  assert.equal(computeBlinkScaleY(1.2, 4.6), 1);
  const midBlink = computeBlinkScaleY(4.49, 4.6);
  assert.ok(midBlink >= 0.08 && midBlink < 0.25);
  assert.ok(computeBlinkScaleY(4.6, 4.6) > 0.99);
});

test('every one of the 16 MBTI characters has a unique Indonesian action label and warm happy-eye types crossfade smoothly', () => {
  const labels = new Set(ORIAS_MBTI_VECTOR_CODES.map((c) => MBTI_EMOTE_LABELS[c]));
  assert.equal(labels.size, 16, 'All 16 MBTI types should have unique action labels');

  for (const warmType of ['INFJ', 'INFP', 'ENFJ', 'ENFP', 'ISFJ', 'ESFJ', 'ISFP'] as const) {
    const state = createRigState();
    triggerRigAction(state);
    for (let i = 0; i < 45; i++) {
      advanceRigState(state, { hovered: true, targetX: 0, targetY: 0, dt: 1 / 60 });
    }
    const vars = evaluateFluidRigVars(warmType, state);
    assert.ok(Number(vars['--bone-happy-op']) > 0.75, `${warmType} should crossfade to warm crescents`);
  }
});

test('INTJ 4-phase Skakmat choreography runs ascent -> slam -> shockwave & knockback -> clean reset', () => {
  const state = createRigState();
  triggerRigAction(state);

  let minKingY = 0;
  let maxShockOp = 0;
  let maxEnemyX = 0;
  let maxSnapOp = 0;

  for (let frame = 0; frame < 160; frame++) {
    advanceRigState(state, { hovered: true, targetX: 0.2, targetY: -0.1, dt: 1 / 60 });
    const vars = evaluateFluidRigVars('INTJ', state);
    const kingY = Number(vars['--bone-hero-y'].replace('px', ''));
    const shockOp = Number(vars['--bone-shock-op']);
    const enemyX = Number(vars['--bone-target-x'].replace('px', ''));
    const snapOp = Number(vars['--bone-snap-op']);

    if (kingY < minKingY) minKingY = kingY;
    if (shockOp > maxShockOp) maxShockOp = shockOp;
    if (enemyX > maxEnemyX) maxEnemyX = enemyX;
    if (snapOp > maxSnapOp) maxSnapOp = snapOp;
  }

  assert.ok(minKingY < -40, `Crystal King should ascend high during charge, got minY=${minKingY}`);
  assert.ok(maxSnapOp > 0.8, `Finger-snap burst should fire before slam, got maxSnapOp=${maxSnapOp}`);
  assert.ok(maxShockOp > 0.7, `Checkmate slam should emit shockwave, got maxShockOp=${maxShockOp}`);
  assert.ok(maxEnemyX > 45, `Opposing pawn should be knocked off board, got maxEnemyX=${maxEnemyX}`);

  const settled = evaluateFluidRigVars('INTJ', state);
  assert.equal(settled['--bone-target-op'], '1', 'Opposing pawn should respawn cleanly after sequence');
  assert.equal(settled['--bone-shock-op'], '0', 'Shockwave should settle cleanly to 0');
});

test('All 16 MBTI Porcelain Doll characters run bespoke multi-phase V2 choreography and reset cleanly', () => {
  for (const type of ORIAS_MBTI_VECTOR_CODES) {
    const state = createRigState();
    triggerRigAction(state);

    let maxShock = 0;
    let maxSnap = 0;
    let maxFlash = 0;
    let maxSmirk = 0;

    for (let frame = 0; frame < 160; frame++) {
      advanceRigState(state, { hovered: true, targetX: 0.25, targetY: -0.15, dt: 1 / 60 });
      const vars = evaluateFluidRigVars(type, state);
      maxShock = Math.max(maxShock, Number(vars['--bone-shock-op']));
      maxSnap = Math.max(maxSnap, Number(vars['--bone-snap-op']));
      maxFlash = Math.max(maxFlash, Number(vars['--bone-flash-op']));
      maxSmirk = Math.max(maxSmirk, Number(vars['--bone-smirk-op']));
    }

    assert.ok(maxShock > 0.7, `${type} should trigger climax shockwave VFX, got ${maxShock}`);
    assert.ok(maxSnap > 0.7, `${type} should trigger snap/burst VFX, got ${maxSnap}`);
    assert.ok(maxFlash > 0.7, `${type} should trigger impact/climax flash, got ${maxFlash}`);
    assert.ok(maxSmirk > 0.7, `${type} should transition to triumphant expression, got ${maxSmirk}`);

    const settled = evaluateFluidRigVars(type, state);
    assert.equal(settled['--bone-shock-op'], '0', `${type} shockwave must reset cleanly`);
    assert.equal(settled['--bone-snap-op'], '0', `${type} snap VFX must reset cleanly`);
  }
});
