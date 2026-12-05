/* ---------------- ICONOGRAPHY KINETIC PROFILES ---------------- */

export type IconKineticType =
  | 'prism-snap'
  | 'vector-launch'
  | 'dial-sweep'
  | 'telemetry-surge'
  | 'seal-confirm';

export interface IconKineticProfile {
  type: IconKineticType;
  label: string;
  keyframe: string;
  durationMs: number;
  easing: string;
  description: string;
}

export const ICON_KINETIC_PROFILES: Record<IconKineticType, IconKineticProfile> = {
  'prism-snap': {
    type: 'prism-snap',
    label: 'Prism Snap',
    keyframe: 'orias-icon-prism-snap',
    durationMs: 420,
    easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
    description: 'Kunci rotasi kontra-sudut chamfer dengan cincin refraksi biru ice.',
  },
  'vector-launch': {
    type: 'vector-launch',
    label: 'Vector Launch',
    keyframe: 'orias-icon-vector-launch',
    durationMs: 400,
    easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
    description: 'Dorongan vektor diagonal cepat lalu kembali presisi ke titik asal.',
  },
  'dial-sweep': {
    type: 'dial-sweep',
    label: 'Dial Sweep',
    keyframe: 'orias-icon-dial-sweep',
    durationMs: 440,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    description: 'Ayunan mekanis ala kenop presisi horologi sebelum mengunci titik nol.',
  },
  'telemetry-surge': {
    type: 'telemetry-surge',
    label: 'Telemetry Surge',
    keyframe: 'orias-icon-telemetry-surge',
    durationMs: 420,
    easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
    description: 'Kompresi vertikal singkat diikuti lonjakan skala data yang stabil.',
  },
  'seal-confirm': {
    type: 'seal-confirm',
    label: 'Seal Confirm',
    keyframe: 'orias-icon-seal-confirm',
    durationMs: 460,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    description: 'Ketukan penguncian dua tahap dengan kilau reticle kuning sitrin.',
  },
};

const ICON_KINETIC_MAP: Record<string, IconKineticType> = {
  grid: 'prism-snap',
  layers: 'prism-snap',
  sidebar: 'prism-snap',
  command: 'prism-snap',
  'spark-prism': 'prism-snap',
  'palette-prism': 'prism-snap',
  'type-glyph': 'prism-snap',
  'form-input': 'prism-snap',
  menu: 'prism-snap',
  'arrow-chamfer': 'vector-launch',
  'plus-chamfer': 'vector-launch',
  copy: 'vector-launch',
  download: 'vector-launch',
  'cursor-click': 'vector-launch',
  play: 'vector-launch',
  'chevron-right': 'vector-launch',
  'chevron-left': 'vector-launch',
  'chevron-down': 'vector-launch',
  compass: 'dial-sweep',
  sliders: 'dial-sweep',
  search: 'dial-sweep',
  clock: 'dial-sweep',
  calendar: 'dial-sweep',
  reset: 'dial-sweep',
  swap: 'dial-sweep',
  'chart-bar': 'telemetry-surge',
  database: 'telemetry-surge',
  users: 'telemetry-surge',
  billing: 'telemetry-surge',
  terminal: 'telemetry-surge',
  'table-grid': 'telemetry-surge',
  sort: 'telemetry-surge',
  'check-bezel': 'seal-confirm',
  'alert-chamfer': 'seal-confirm',
  'info-prism': 'seal-confirm',
  bell: 'seal-confirm',
  shield: 'seal-confirm',
  lock: 'seal-confirm',
  'modal-prism': 'prism-snap',
  close: 'seal-confirm',
  home: 'prism-snap',
  flame: 'telemetry-surge',
  wallet: 'seal-confirm',
  'book-open': 'dial-sweep',
  'message-circle': 'vector-launch',
  heart: 'seal-confirm',
  crown: 'prism-snap',
};

export function getIconKineticProfile(iconId: string): IconKineticProfile {
  const type = ICON_KINETIC_MAP[iconId] ?? 'prism-snap';
  return ICON_KINETIC_PROFILES[type];
}
