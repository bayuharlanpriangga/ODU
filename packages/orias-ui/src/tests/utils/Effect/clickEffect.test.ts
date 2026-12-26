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
import {
  isSupportedKeyDownKey,
  resolveTypingCharFromInput,
  shouldSkipKeyDownFallback,
} from '../../../lib/utils/Effect/typing.ts';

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

test('ORIAS_BACKGROUND_CATALOG covers all 8 Orias cute static background styles', () => {
  assert.equal(ORIAS_BACKGROUND_CATALOG.length, 8);
  const ids = new Set(ORIAS_BACKGROUND_CATALOG.map((b) => b.id));
  assert.equal(ids.size, 8);
});

test('applyBackgroundChoice handles page-only vs global scope and override clearing', () => {
  let state = DEFAULT_ORIAS_EXPERIENCE_STATE;

  state = applyBackgroundChoice(
    state,
    { variant: 'starlight-mix', surface: 'light', intensity: 'medium', animated: false },
    'global',
    'home'
  );
  assert.equal(resolveEffectiveBackground(state, 'home').setting.variant, 'starlight-mix');
  assert.equal(resolveEffectiveBackground(state, 'timer').setting.variant, 'starlight-mix');
  assert.equal(resolveEffectiveBackground(state, 'timer').source, 'global');

  state = applyBackgroundChoice(
    state,
    { variant: 'sleepy-clouds', surface: 'twilight', intensity: 'vivid', animated: false },
    'page',
    'timer'
  );
  assert.equal(resolveEffectiveBackground(state, 'timer').setting.variant, 'sleepy-clouds');
  assert.equal(resolveEffectiveBackground(state, 'timer').source, 'page');
  assert.equal(resolveEffectiveBackground(state, 'home').setting.variant, 'starlight-mix');

  state = clearPageBackgroundOverride(state, 'timer');
  assert.equal(resolveEffectiveBackground(state, 'timer').setting.variant, 'starlight-mix');
  assert.equal(resolveEffectiveBackground(state, 'timer').source, 'global');
});

test('typing input resolver supports mobile virtual keyboards, Android IME composition, emojis, and keydown dedup', () => {
  // Android soft keyboard emits Unidentified/Process on keydown -> must be ignored so `input` handles it
  assert.equal(isSupportedKeyDownKey('Unidentified'), false);
  assert.equal(isSupportedKeyDownKey('Process'), false);
  assert.equal(isSupportedKeyDownKey('Shift'), false);
  assert.equal(isSupportedKeyDownKey('a'), true);
  assert.equal(isSupportedKeyDownKey('Backspace'), true);
  assert.equal(isSupportedKeyDownKey('Enter'), true);
  assert.equal(isSupportedKeyDownKey(' '), true);

  // Android Gboard IME composition typing ("h" -> "ha" -> "hal")
  assert.equal(
    resolveTypingCharFromInput({
      inputType: 'insertCompositionText',
      data: 'h',
      value: 'h',
      prevValue: '',
    }),
    'h'
  );
  assert.equal(
    resolveTypingCharFromInput({
      inputType: 'insertCompositionText',
      data: 'ha',
      value: 'ha',
      prevValue: 'h',
    }),
    'a'
  );

  // Android IME Backspace during composition (value shrinks)
  assert.equal(
    resolveTypingCharFromInput({
      inputType: 'insertCompositionText',
      data: 'h',
      value: 'h',
      prevValue: 'ha',
    }),
    'Backspace'
  );

  // No-op IME composition commit (value unchanged) must not double-trigger
  assert.equal(
    resolveTypingCharFromInput({
      inputType: 'insertCompositionText',
      data: 'halo',
      value: 'halo',
      prevValue: 'halo',
    }),
    null
  );

  // Standard mobile/desktop insertText, emoji surrogate pair, delete, Enter, and null-data WebView fallback
  assert.equal(
    resolveTypingCharFromInput({ inputType: 'insertText', data: 'k', value: 'k', prevValue: '' }),
    'k'
  );
  assert.equal(
    resolveTypingCharFromInput({ inputType: 'insertText', data: '✨', value: '✨', prevValue: '' }),
    '✨'
  );
  assert.equal(
    resolveTypingCharFromInput({ inputType: 'deleteContentBackward', data: null, value: '', prevValue: 'k' }),
    'Backspace'
  );
  assert.equal(
    resolveTypingCharFromInput({ inputType: 'insertLineBreak', data: null, value: 'a\n', prevValue: 'a' }),
    'Enter'
  );
  assert.equal(
    resolveTypingCharFromInput({ inputType: '', data: null, value: 'ab', selectionStart: 2, prevValue: 'a' }),
    'b'
  );

  // Dedup check: skip keydown fallback when `input` already handled this keystroke
  assert.equal(shouldSkipKeyDownFallback(100, 100.4), true);
  assert.equal(shouldSkipKeyDownFallback(100, 85), false);
});
