import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ORIAS_EXPERIENCE_STATE,
  ORIAS_CLICK_EFFECT_CATALOG,
  ORIAS_CURSOR_TRAIL_CATALOG,
  ORIAS_TYPING_EFFECT_CATALOG,
  applyBackgroundChoice,
  clearPageBackgroundOverride,
  resolveClickEffectScale,
  resolveEffectiveBackground,
} from '../../../lib/utils/Effect/clickEffect.ts';
import { ORIAS_BACKGROUND_CATALOG } from '../../../lib/utils/Backgrounds/background.ts';
import {
  ORIAS_CLICK_SOUND_CATALOG,
  ORIAS_TYPING_SOUND_CATALOG,
  clampSoundVolume,
} from '../../../lib/utils/Effect/sound.ts';

test('ORIAS effect catalogs define complete unique click, cursor, typing, and sound styles', () => {
  assert.equal(ORIAS_CLICK_EFFECT_CATALOG.length, 6);
  assert.equal(new Set(ORIAS_CLICK_EFFECT_CATALOG.map((c) => c.id)).size, 6);

  assert.equal(ORIAS_CURSOR_TRAIL_CATALOG.length, 6);
  assert.equal(new Set(ORIAS_CURSOR_TRAIL_CATALOG.map((c) => c.id)).size, 6);

  assert.equal(ORIAS_TYPING_EFFECT_CATALOG.length, 4);
  assert.equal(new Set(ORIAS_TYPING_EFFECT_CATALOG.map((c) => c.id)).size, 4);

  assert.equal(ORIAS_CLICK_SOUND_CATALOG.length, 4);
  assert.equal(ORIAS_TYPING_SOUND_CATALOG.length, 3);

  assert.equal(clampSoundVolume(-1), 0);
  assert.equal(clampSoundVolume(2.5), 1);
  assert.equal(clampSoundVolume(0.6), 0.6);

  const subtle = resolveClickEffectScale('subtle');
  const medium = resolveClickEffectScale('medium');
  const vivid = resolveClickEffectScale('vivid');
  assert.ok(subtle.countMultiplier < medium.countMultiplier);
  assert.ok(medium.countMultiplier < vivid.countMultiplier);
});

test('ORIAS_BACKGROUND_CATALOG covers all 12 Orias background styles', () => {
  assert.equal(ORIAS_BACKGROUND_CATALOG.length, 12);
  const ids = new Set(ORIAS_BACKGROUND_CATALOG.map((b) => b.id));
  assert.equal(ids.size, 12);
});

test('applyBackgroundChoice handles page-only vs global scope and override clearing', () => {
  let state = DEFAULT_ORIAS_EXPERIENCE_STATE;

  state = applyBackgroundChoice(
    state,
    { variant: 'aurora-prism', surface: 'light', intensity: 'medium', animated: true },
    'global',
    'home'
  );
  assert.equal(resolveEffectiveBackground(state, 'home').setting.variant, 'aurora-prism');
  assert.equal(resolveEffectiveBackground(state, 'timer').setting.variant, 'aurora-prism');
  assert.equal(resolveEffectiveBackground(state, 'timer').source, 'global');

  state = applyBackgroundChoice(
    state,
    { variant: 'firefly-cloudscape', surface: 'twilight', intensity: 'vivid', animated: true },
    'page',
    'timer'
  );
  assert.equal(resolveEffectiveBackground(state, 'timer').setting.variant, 'firefly-cloudscape');
  assert.equal(resolveEffectiveBackground(state, 'timer').source, 'page');
  assert.equal(resolveEffectiveBackground(state, 'home').setting.variant, 'aurora-prism');

  state = clearPageBackgroundOverride(state, 'timer');
  assert.equal(resolveEffectiveBackground(state, 'timer').setting.variant, 'aurora-prism');
  assert.equal(resolveEffectiveBackground(state, 'timer').source, 'global');
});
