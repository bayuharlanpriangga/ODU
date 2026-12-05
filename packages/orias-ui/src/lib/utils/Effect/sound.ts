/**
 * Zero-dependency Web Audio API synthesizer for playful magical Orias click & typing sounds.
 * Works completely offline with zero external audio files and gracefully no-ops in SSR/headless envs.
 */

export type OriasClickSoundStyle =
  | 'none'
  | 'crystal-chime'
  | 'bubble-pop'
  | 'magic-spark'
  | 'soft-tick';

export type OriasTypingSoundStyle =
  | 'none'
  | 'crystal-keys'
  | 'mechanical-soft'
  | 'harp-whisper';

export interface OriasSoundMeta<T extends string> {
  id: T;
  name: string;
  tagline: string;
  glyph: string;
  swatch: string;
}

export const ORIAS_CLICK_SOUND_CATALOG: readonly OriasSoundMeta<Exclude<OriasClickSoundStyle, 'none'>>[] = [
  {
    id: 'crystal-chime',
    name: 'Crystal Chime',
    tagline: 'Denting kristal jernih berkilau',
    glyph: '✦',
    swatch: '#FFD426',
  },
  {
    id: 'bubble-pop',
    name: 'Bubble Pop',
    tagline: 'Letupan gelembung kenyal lucu',
    glyph: '◎',
    swatch: '#49A6F2',
  },
  {
    id: 'magic-spark',
    name: 'Magic Spark',
    tagline: 'Kilau dua nada mantra peri',
    glyph: '✧',
    swatch: '#7C5AF0',
  },
  {
    id: 'soft-tick',
    name: 'Soft Tick',
    tagline: 'Klik kaca mekanis minimalis',
    glyph: '◈',
    swatch: '#5227CC',
  },
] as const;

export const ORIAS_TYPING_SOUND_CATALOG: readonly OriasSoundMeta<Exclude<OriasTypingSoundStyle, 'none'>>[] = [
  {
    id: 'crystal-keys',
    name: 'Crystal Keys',
    tagline: 'Tuts kristal musikal lembut',
    glyph: '✦',
    swatch: '#49A6F2',
  },
  {
    id: 'mechanical-soft',
    name: 'Mechanical Soft',
    tagline: 'Ketikan thock lembut creamy',
    glyph: '⌨',
    swatch: '#5227CC',
  },
  {
    id: 'harp-whisper',
    name: 'Harp Whisper',
    tagline: 'Petikan harpa bintang pentatonik',
    glyph: '♪',
    swatch: '#FFD426',
  },
] as const;

let sharedAudioCtx: AudioContext | null = null;
let harpNoteIdx = 0;
const PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5] as const;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function clampSoundVolume(volume: number): number {
  if (!Number.isFinite(volume)) return 0.45;
  return Math.min(1, Math.max(0, volume));
}

/**
 * Plays a synthesized Orias click sound immediately via Web Audio API.
 */
export function playOriasClickSound(
  style: OriasClickSoundStyle,
  volume = 0.45
): void {
  if (style === 'none') return;
  const vol = clampSoundVolume(volume);
  if (vol <= 0.005) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  if (style === 'crystal-chime') {
    // Bell-like crystalline harmonic ping
    [1174.66, 1760].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.04, now + 0.14);

      const peak = vol * (idx === 0 ? 0.28 : 0.12);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (idx === 0 ? 0.24 : 0.16));

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    });
    return;
  }

  if (style === 'bubble-pop') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(290, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.075);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol * 0.36, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
    return;
  }

  if (style === 'magic-spark') {
    const notes = [880, 1318.5, 1760];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.032;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(vol * 0.2, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.18);
    });
    return;
  }

  // soft-tick
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(640, now);
  osc.frequency.exponentialRampToValueAtTime(190, now + 0.035);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(vol * 0.26, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

/**
 * Plays a synthesized Orias typing keystroke sound with subtle pitch variation.
 */
export function playOriasTypingSound(
  style: OriasTypingSoundStyle,
  volume = 0.38
): void {
  if (style === 'none') return;
  const vol = clampSoundVolume(volume);
  if (vol <= 0.005) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  if (style === 'crystal-keys') {
    const base = 780 + Math.random() * 260;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.15, now + 0.055);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol * 0.22, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
    return;
  }

  if (style === 'mechanical-soft') {
    // Creamy low thock + subtle crisp click transient
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const startFreq = 260 + Math.random() * 55;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.042);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol * 0.34, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
    return;
  }

  // harp-whisper
  const freq = PENTATONIC_HZ[harpNoteIdx % PENTATONIC_HZ.length];
  harpNoteIdx += 1;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(vol * 0.2, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.22);
}
