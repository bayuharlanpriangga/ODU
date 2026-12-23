export interface TypingInputSnapshot {
  /** Native InputEvent.inputType (e.g. 'insertText', 'insertCompositionText', 'deleteContentBackward') */
  inputType?: string | null;
  /** Native InputEvent.data */
  data?: string | null;
  /** Current value of the input/textarea after mutation */
  value?: string;
  /** Current caret selectionStart after mutation */
  selectionStart?: number | null;
  /** Previous known value of the element before this input event */
  prevValue?: string;
}

/**
 * Returns the last Unicode grapheme/code point of a string (safe for emojis & surrogate pairs).
 */
export function getLastCodePoint(text: string): string | null {
  if (!text) return null;
  const chars = Array.from(text);
  return chars.length > 0 ? chars[chars.length - 1] : null;
}

/**
 * Returns true if a KeyboardEvent.key represents a printable character or typing control key.
 * Mobile virtual keyboards often emit 'Unidentified' or 'Process' on keydown; those return false
 * so the native `input` event handles them cleanly without getting dropped.
 */
export function isSupportedKeyDownKey(key: string): boolean {
  if (!key) return false;
  if (key === 'Backspace' || key === 'Enter' || key === ' ') return true;
  if (key === 'Unidentified' || key === 'Process' || key === 'Dead') return false;
  return Array.from(key).length === 1;
}

/**
 * Resolves the character or control token ('Backspace' | 'Enter' | char) from a DOM `input` event.
 * Supports Android/iOS soft keyboards (IME `insertCompositionText`, swipe/autocomplete
 * `insertReplacementText`, emoji, deletion, and WebViews where `InputEvent.data` is null).
 */
export function resolveTypingCharFromInput(snap: TypingInputSnapshot): string | null {
  const inputType = snap.inputType ?? '';

  if (inputType.startsWith('format')) {
    return null;
  }

  if (inputType.startsWith('delete') || inputType === 'historyUndo') {
    return 'Backspace';
  }

  if (inputType === 'insertLineBreak' || inputType === 'insertParagraph') {
    return 'Enter';
  }

  const hasValues =
    typeof snap.value === 'string' && typeof snap.prevValue === 'string';

  // Ignore redundant no-op composition commit events where the value did not change
  if (
    hasValues &&
    snap.value === snap.prevValue &&
    (inputType === 'insertCompositionText' || inputType === 'insertFromComposition')
  ) {
    return null;
  }

  // On Android Gboard / Samsung Keyboard, pressing Backspace during IME composition
  // often fires `insertCompositionText` with a shorter string instead of `deleteContentBackward`.
  if (hasValues && snap.value!.length < snap.prevValue!.length) {
    return 'Backspace';
  }

  // Primary path: InputEvent.data (works for insertText, insertCompositionText, emoji, swipe, paste)
  if (typeof snap.data === 'string' && snap.data.length > 0) {
    if (snap.data === '\n' || snap.data === '\r') return 'Enter';
    return getLastCodePoint(snap.data);
  }

  // Fallback for mobile WebViews / autofill where InputEvent.data is null or empty
  if (typeof snap.value === 'string' && snap.value.length > 0) {
    if (hasValues && snap.value === snap.prevValue) {
      return null;
    }
    const caretPos =
      typeof snap.selectionStart === 'number' && snap.selectionStart > 0
        ? Math.min(snap.selectionStart, snap.value.length)
        : snap.value.length;
    const beforeCaret = snap.value.slice(0, caretPos);
    const lastChar = getLastCodePoint(beforeCaret);
    if (lastChar === '\n' || lastChar === '\r') return 'Enter';
    if (lastChar) return lastChar;
  }

  return null;
}

/**
 * Prevents double-firing when both `keydown` and `input` occur for the same desktop keystroke.
 */
export function shouldSkipKeyDownFallback(
  keydownTimestamp: number,
  lastInputTimestamp: number
): boolean {
  return lastInputTimestamp >= keydownTimestamp - 1;
}
