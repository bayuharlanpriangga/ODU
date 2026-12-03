export { Star4 } from '../BorderAvatar/shared';

export interface EffectArtProps {
  uid: string;
  loopCls: string;
}

/** 24 well-distributed deterministic particle anchors covering the entire 1000x540 viewport */
export const RICH_PARTICLES = [
  { x: 55, y: 65, d: 0.0, s: 1.05 },
  { x: 135, y: 120, d: 0.08, s: 0.9 },
  { x: 215, y: 55, d: 0.16, s: 1.2 },
  { x: 295, y: 155, d: 0.05, s: 0.85 },
  { x: 375, y: 78, d: 0.22, s: 1.1 },
  { x: 455, y: 140, d: 0.11, s: 0.95 },
  { x: 540, y: 60, d: 0.19, s: 1.25 },
  { x: 625, y: 135, d: 0.07, s: 0.9 },
  { x: 705, y: 72, d: 0.25, s: 1.15 },
  { x: 785, y: 148, d: 0.13, s: 0.95 },
  { x: 865, y: 62, d: 0.04, s: 1.2 },
  { x: 945, y: 125, d: 0.2, s: 1.0 },
  { x: 95, y: 270, d: 0.14, s: 1.1 },
  { x: 185, y: 340, d: 0.28, s: 0.9 },
  { x: 275, y: 255, d: 0.09, s: 1.15 },
  { x: 365, y: 360, d: 0.24, s: 0.95 },
  { x: 465, y: 295, d: 0.15, s: 1.2 },
  { x: 565, y: 375, d: 0.06, s: 0.9 },
  { x: 655, y: 265, d: 0.21, s: 1.15 },
  { x: 745, y: 350, d: 0.12, s: 1.0 },
  { x: 835, y: 280, d: 0.27, s: 1.15 },
  { x: 925, y: 365, d: 0.1, s: 0.95 },
  { x: 145, y: 460, d: 0.18, s: 1.05 },
  { x: 825, y: 455, d: 0.23, s: 1.1 },
] as const;
