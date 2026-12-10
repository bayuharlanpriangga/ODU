import type { ReactNode } from 'react';

export interface CursorSkinRenderProps {
  /** True when hovering a clickable button, link, tab, or interactive control */
  hovering: boolean;
  /** True while pointer button is pressed */
  pressed: boolean;
  /** True when actively dragging across the page (slider, kanban, swipe, text select) */
  dragging: boolean;
  /** Dynamic tilt angle (-22..22 deg) following drag motion */
  dragTilt: number;
  /** Increments on every click to fire each skin's signature click burst */
  clickBurst: number;
  /** Visual scale multiplier (`0.85..1.25`, default `1`) */
  scale: number;
}

export interface CursorSkinStyleModule {
  /** Pixel offset from SVG top-left to the exact pointer click hotspot */
  hotspotX: number;
  hotspotY: number;
  /** Base SVG box size in px */
  size: number;
  render: (props: CursorSkinRenderProps) => ReactNode;
}
