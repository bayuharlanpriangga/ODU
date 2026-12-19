import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MASCOT_ENERGY_PROFILES,
  computeMascotGaze,
  computePortalSealProgress,
  deriveGreetingName,
  evaluateFlightArcPoint,
  evaluateMantraStrength,
  getMascotBoopLine,
  isValidEmailLike,
  stepMascotFlightProgress,
} from '../../../lib/utils/TemplatePages/loginPortal.ts';

test('computePortalSealProgress glides the floating crystal key closer as credentials fill', () => {
  const empty = computePortalSealProgress({
    email: '',
    password: '',
    mode: 'signin',
  });
  assert.equal(empty.progress, 0);
  assert.equal(empty.stage, 'dormant');
  assert.equal(empty.keyDistancePx, 34);

  const emailOnly = computePortalSealProgress({
    email: 'bayu@orias.id',
    password: '',
    mode: 'signin',
  });
  assert.equal(emailOnly.progress, 50);
  assert.equal(emailOnly.stage, 'inner-charging');
  assert.equal(emailOnly.emailValid, true);
  assert.ok(emailOnly.keyDistancePx < empty.keyDistancePx);

  const aligned = computePortalSealProgress({
    email: 'bayu@orias.id',
    password: 'mantra-rahasia',
    mode: 'signin',
  });
  assert.equal(aligned.progress, 100);
  assert.equal(aligned.stage, 'aligned');
  assert.equal(aligned.keyDistancePx, 0);
  assert.equal(aligned.keyRotationDeg, 0);
});

test('computePortalSealProgress supports signup and forgot modes', () => {
  const signupFull = computePortalSealProgress({
    email: 'lumi@orias.dev',
    password: 'StrongPassword123!',
    fullName: 'Lumi Prisma',
    mode: 'signup',
  });
  assert.equal(signupFull.progress, 100);
  assert.equal(signupFull.stage, 'aligned');

  const forgotValid = computePortalSealProgress({
    email: 'mochi@orias.id',
    password: '',
    mode: 'forgot',
  });
  assert.equal(forgotValid.progress, 100);
  assert.equal(forgotValid.stage, 'aligned');
});

test('deriveGreetingName formats clean names from email or full name', () => {
  assert.equal(deriveGreetingName(''), 'Pengelana');
  assert.equal(deriveGreetingName('bayu.harlan@orias.id'), 'Bayu Harlan');
  assert.equal(deriveGreetingName('bayu@orias.id', 'Bayu Orias'), 'Bayu Orias');
});

test('evaluateMantraStrength scores password strength from 0 to 4', () => {
  assert.equal(evaluateMantraStrength('').score, 0);
  assert.equal(evaluateMantraStrength('abc').score, 1);
  assert.equal(evaluateMantraStrength('mantra123').score, 2);
  assert.equal(evaluateMantraStrength('Mantra123').score, 3);
  assert.equal(evaluateMantraStrength('MantraKristal!2026').score, 4);
});

test('computeMascotGaze clamps pupil offsets cleanly', () => {
  const left = computeMascotGaze(0, 28);
  const mid = computeMascotGaze(14, 28);
  const right = computeMascotGaze(999, 28);

  assert.ok(left.x < 0);
  assert.equal(mid.x, 0);
  assert.ok(right.x > 0 && right.x <= 1);
});

test('isValidEmailLike and getMascotBoopLine behave predictably', () => {
  assert.equal(isValidEmailLike('mochi@orias.id'), true);
  assert.equal(isValidEmailLike('not-an-email'), false);

  const line0 = getMascotBoopLine('cat', 0);
  const line1 = getMascotBoopLine('cat', 1);
  assert.notEqual(line0, line1);
  assert.ok(line0.length > 0);
});

test('stepMascotFlightProgress supports unhurried flight and smooth mid-air U-turn reversals', () => {
  let progress = 0;
  let velocity = 0;

  // Fly outward for ~0.6s (should still be mid-air, not instant teleport!)
  for (let i = 0; i < 36; i += 1) {
    const next = stepMascotFlightProgress(progress, velocity, 1, 1 / 60, 1.75);
    progress = next.progress;
    velocity = next.velocity;
  }
  assert.ok(progress > 0.15 && progress < 0.75, `expected mid-air progress, got ${progress}`);

  // User clears the form mid-flight -> mascot reverses cleanly toward 0
  const midPeak = progress;
  for (let i = 0; i < 24; i += 1) {
    const next = stepMascotFlightProgress(progress, velocity, 0, 1 / 60, 1.75);
    progress = next.progress;
    velocity = next.velocity;
  }
  assert.ok(progress < midPeak, 'expected mascot to turn back toward seat');

  // User starts typing again mid-return -> mascot immediately turns back toward the gate!
  const midDip = progress;
  for (let i = 0; i < 30; i += 1) {
    const next = stepMascotFlightProgress(progress, velocity, 1, 1 / 60, 1.75);
    progress = next.progress;
    velocity = next.velocity;
  }
  assert.ok(progress > midDip, 'expected mascot to immediately turn back toward gate');
});

test('evaluateFlightArcPoint lifts gracefully above chord and every mascot has a distinct energy profile', () => {
  const start = { x: 100, y: 200 };
  const end = { x: 500, y: 200 };
  const mid = evaluateFlightArcPoint(start, end, 0.5, 80);
  assert.equal(mid.x, 300);
  assert.ok(mid.y < 200);

  const kinds = new Set(
    Object.values(MASCOT_ENERGY_PROFILES).map((p) => p.particleKind)
  );
  assert.equal(kinds.size, 3);
});
