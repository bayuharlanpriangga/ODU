import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasInputSize = 'sm' | 'md' | 'lg';
export type OriasInputStatus = 'default' | 'success' | 'error';

export interface OriasInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  /** Visual validation status. Automatically becomes `'error'` when `error` is set. */
  status?: OriasInputStatus;
  /** Optional custom leading icon or element inside the left barrel of the pencil */
  leadingIcon?: ReactNode;
  /** Built-in Orias animated icon ID shortcut rendered on the left (e.g. `'search'`, `'mail'`) */
  iconId?: string;
  /** Optional trailing element rendered on the right barrel before the ferrule */
  trailingElement?: ReactNode;
  /** Enable clicking the built-in pencil eraser (with crisp `×`) to wipe the input */
  clearable?: boolean;
  /** Optional callback triggered when the pencil eraser clear button is clicked */
  onClear?: () => void;
  /** Show the popping Citrine star sparkling at the sharpened pencil tip on focus (default `true`) */
  showFocusStar?: boolean;
  /** Size preset: 'sm' (default), 'md', 'lg', or 'auto' */
  size?: OriasGlobalSize;
  /** Native HTML `size` attribute (character width) */
  htmlSize?: number;
  containerClassName?: string;
}

export interface OriasTextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  /** Visual validation status. Automatically becomes `'error'` when `error` is set. */
  status?: OriasInputStatus;
  /** Show the popping Citrine corner star when focused (default `true`) */
  showFocusStar?: boolean;
  /** Size preset: 'sm' (default), 'md', 'lg', or 'auto' */
  size?: OriasGlobalSize;
  containerClassName?: string;
}

interface PencilSizeSpec {
  height: string;
  defaultW: number;
  defaultH: number;
  bulgeY: number;
  shadowBot: number;
  woodLen: number;
  ferruleW: number;
  eraserW: number;
  text: string;
  padLeft: string;
  padLeftWithIcon: string;
  padRight: string;
  padRightWithSlot: string;
  iconSize: number;
  iconLeft: string;
  trailingRight: string;
  eraserBtnWidth: number;
  eraserBtnHeight: number;
}

const PENCIL_SIZE_CONFIG: Record<OriasInputSize, PencilSizeSpec> = {
  sm: {
    height: 'h-10',
    defaultW: 260,
    defaultH: 40,
    bulgeY: 3.2,
    shadowBot: 2.4,
    woodLen: 27.5,
    ferruleW: 14.5,
    eraserW: 19.5,
    text: 'text-xs',
    padLeft: 'pl-[38px]',
    padLeftWithIcon: 'pl-[60px]',
    padRight: 'pr-[43px]',
    padRightWithSlot: 'pr-[68px]',
    iconSize: 14,
    iconLeft: 'left-[37px]',
    trailingRight: 'right-[42px]',
    eraserBtnWidth: 20,
    eraserBtnHeight: 26,
  },
  md: {
    height: 'h-[46px]',
    defaultW: 300,
    defaultH: 46,
    bulgeY: 3.6,
    shadowBot: 2.6,
    woodLen: 32,
    ferruleW: 16.5,
    eraserW: 22.5,
    text: 'text-sm',
    padLeft: 'pl-[44px]',
    padLeftWithIcon: 'pl-[68px]',
    padRight: 'pr-[48px]',
    padRightWithSlot: 'pr-[76px]',
    iconSize: 16,
    iconLeft: 'left-[42px]',
    trailingRight: 'right-[47px]',
    eraserBtnWidth: 23,
    eraserBtnHeight: 30,
  },
  lg: {
    height: 'h-[52px]',
    defaultW: 340,
    defaultH: 52,
    bulgeY: 4,
    shadowBot: 2.8,
    woodLen: 36.5,
    ferruleW: 18.5,
    eraserW: 25.5,
    text: 'text-base',
    padLeft: 'pl-[50px]',
    padLeftWithIcon: 'pl-[76px]',
    padRight: 'pr-[54px]',
    padRightWithSlot: 'pr-[84px]',
    iconSize: 18,
    iconLeft: 'left-[48px]',
    trailingRight: 'right-[53px]',
    eraserBtnWidth: 26,
    eraserBtnHeight: 34,
  },
};

const TEXTAREA_SIZE_CLASS: Record<OriasInputSize, string> = {
  sm: 'px-3 py-2 text-xs',
  md: 'px-3.5 py-2.5 text-sm',
  lg: 'px-4 py-3 text-base',
};

interface PencilGeometry {
  w: number;
  h: number;
  tipX: number;
  collarX: number;
  bodyTop: number;
  bodyBot: number;
  bodyH: number;
  midY: number;
  ferruleX: number;
  ferruleEndX: number;
  ferruleTop: number;
  ferruleBot: number;
  ferruleW: number;
  ferruleH: number;
  eraserEndX: number;
  eraserTop: number;
  eraserBot: number;
  woodPath: string;
  leadPath: string;
  leadHighlightPath: string;
  barrelPath: string;
  barrelScallopStrokePath: string;
  barrelTopHighlightPath: string;
  ferruleBodyPath: string;
  ferruleLeftBeadX: number;
  ferruleRightBeadX: number;
  ferruleGroove1X: number;
  ferruleGroove2X: number;
  eraserPath: string;
  eraserHighlightPath: string;
  plinthPath: string;
}

/**
 * Computes mathematically exact 1:1 horizontal pencil geometry for ANY pixel width & height:
 * - Left: Tapered conical shaved wood + pointed amethyst-graphite tip + iconic 3-scallop junction
 * - Center: Clean, uncluttered straight barrel (zero internal hatching/arsiran lines)
 * - Right: Physically protruding 3D crimped metallic ferrule collar (tonjolan pembatas) + plump rounded eraser
 */
function buildPencilGeometry(rawW: number, rawH: number, spec: PencilSizeSpec): PencilGeometry {
  const h = Math.max(36, rawH);
  const w = Math.max(120, rawW);

  const tipX = 2.5;
  const eraserEndX = w - 2.5;

  // Proportionally guard caps on ultra-narrow inputs so barrel never collapses
  const maxCapsBudget = Math.max(48, w * 0.44);
  const rawCaps = spec.woodLen + spec.ferruleW + spec.eraserW;
  const capScale = rawCaps > maxCapsBudget ? maxCapsBudget / rawCaps : 1;

  const woodLen = spec.woodLen * capScale;
  const ferruleW = spec.ferruleW * capScale;
  const eraserW = spec.eraserW * capScale;

  const bulgeY = spec.bulgeY;
  const shadowBot = spec.shadowBot;
  const bodyTop = bulgeY + 1.2;
  const bodyBot = h - bulgeY - shadowBot - 0.6;
  const bodyH = Math.max(20, bodyBot - bodyTop);
  const midY = (bodyTop + bodyBot) / 2;

  const collarX = tipX + woodLen;
  const ferruleEndX = eraserEndX - eraserW;
  const ferruleX = ferruleEndX - ferruleW;

  const ferruleTop = bodyTop - bulgeY;
  const ferruleBot = bodyBot + bulgeY;
  const ferruleH = ferruleBot - ferruleTop;

  const eraserTop = bodyTop + 1.1;
  const eraserBot = bodyBot - 1.1;
  const eraserH = Math.max(14, eraserBot - eraserTop);
  const eraserR = eraserH / 2;
  const eraserStraightEndX = Math.max(ferruleEndX + 2.5, eraserEndX - eraserR);
  const eraserRx = Math.max(4, eraserEndX - eraserStraightEndX);

  // Classic 3-arch scalloped wood-to-barrel junction (arches bulge toward sharpened tip)
  const y0 = bodyTop;
  const y1 = bodyTop + bodyH * 0.285;
  const y2 = bodyBot - bodyH * 0.285;
  const y3 = bodyBot;
  const outerBulge = Math.min(4.2, woodLen * 0.14);
  const midBulge = Math.min(5.3, woodLen * 0.175);
  const cuspShift = Math.min(1.5, woodLen * 0.05);

  const scallopTopToBot = [
    `Q ${(collarX - outerBulge).toFixed(2)} ${((y0 + y1) / 2).toFixed(2)}, ${(collarX + cuspShift).toFixed(2)} ${y1.toFixed(2)}`,
    `Q ${(collarX - midBulge).toFixed(2)} ${midY.toFixed(2)}, ${(collarX + cuspShift).toFixed(2)} ${y2.toFixed(2)}`,
    `Q ${(collarX - outerBulge).toFixed(2)} ${((y2 + y3) / 2).toFixed(2)}, ${collarX.toFixed(2)} ${y3.toFixed(2)}`,
  ].join(' ');

  // 1. Shaved wooden cone (tip -> top collar -> 3 scallops -> bottom collar -> tip)
  const tipArcY = 1.05;
  const woodPath = [
    `M ${(tipX + 0.5).toFixed(2)} ${(midY - tipArcY).toFixed(2)}`,
    `L ${collarX.toFixed(2)} ${y0.toFixed(2)}`,
    scallopTopToBot,
    `L ${(tipX + 0.5).toFixed(2)} ${(midY + tipArcY).toFixed(2)}`,
    `Q ${(tipX - 0.8).toFixed(2)} ${midY.toFixed(2)}, ${(tipX + 0.5).toFixed(2)} ${(midY - tipArcY).toFixed(2)}`,
    'Z',
  ].join(' ');

  // 2. Pointed amethyst-graphite lead tip (~34% of cone length with curved cone cross-section)
  const leadRatio = 0.34;
  const leadX = tipX + woodLen * leadRatio;
  const leadHalfH = (bodyH / 2) * leadRatio;
  const leadPath = [
    `M ${(tipX + 0.45).toFixed(2)} ${(midY - tipArcY).toFixed(2)}`,
    `L ${leadX.toFixed(2)} ${(midY - leadHalfH).toFixed(2)}`,
    `Q ${(leadX - 1.9).toFixed(2)} ${midY.toFixed(2)}, ${leadX.toFixed(2)} ${(midY + leadHalfH).toFixed(2)}`,
    `L ${(tipX + 0.45).toFixed(2)} ${(midY + tipArcY).toFixed(2)}`,
    `Q ${(tipX - 0.8).toFixed(2)} ${midY.toFixed(2)}, ${(tipX + 0.45).toFixed(2)} ${(midY - tipArcY).toFixed(2)}`,
    'Z',
  ].join(' ');

  const leadHighlightPath = [
    `M ${(tipX + 1.8).toFixed(2)} ${(midY - 1.1).toFixed(2)}`,
    `L ${(leadX - 1.2).toFixed(2)} ${(midY - leadHalfH + 1.5).toFixed(2)}`,
  ].join(' ');

  // 3. Clean straight barrel sharing the exact 3-scallop left junction (zero interior hatching)
  const barrelRightX = ferruleX + 1.6;
  const barrelPath = [
    `M ${collarX.toFixed(2)} ${y0.toFixed(2)}`,
    `L ${barrelRightX.toFixed(2)} ${y0.toFixed(2)}`,
    `L ${barrelRightX.toFixed(2)} ${y3.toFixed(2)}`,
    `L ${collarX.toFixed(2)} ${y3.toFixed(2)}`,
    // Reverse 3-scallop back up from y3 to y0
    `Q ${(collarX - outerBulge).toFixed(2)} ${((y2 + y3) / 2).toFixed(2)}, ${(collarX + cuspShift).toFixed(2)} ${y2.toFixed(2)}`,
    `Q ${(collarX - midBulge).toFixed(2)} ${midY.toFixed(2)}, ${(collarX + cuspShift).toFixed(2)} ${y1.toFixed(2)}`,
    `Q ${(collarX - outerBulge).toFixed(2)} ${((y0 + y1) / 2).toFixed(2)}, ${collarX.toFixed(2)} ${y0.toFixed(2)}`,
    'Z',
  ].join(' ');

  const barrelScallopStrokePath = `M ${collarX.toFixed(2)} ${y0.toFixed(2)} ${scallopTopToBot}`;

  const barrelTopHighlightPath = [
    `M ${(collarX + 2.5).toFixed(2)} ${(bodyTop + 1.6).toFixed(2)}`,
    `L ${(ferruleX - 2).toFixed(2)} ${(bodyTop + 1.6).toFixed(2)}`,
  ].join(' ');

  // 4. Protruding metallic ferrule collar (tonjolan pembatas penghapus, taller top & bottom!)
  const fR = Math.min(4.2, ferruleW * 0.26);
  const ferruleBodyPath = [
    `M ${(ferruleX + fR).toFixed(2)} ${ferruleTop.toFixed(2)}`,
    `L ${(ferruleEndX - fR).toFixed(2)} ${ferruleTop.toFixed(2)}`,
    `Q ${ferruleEndX.toFixed(2)} ${ferruleTop.toFixed(2)}, ${ferruleEndX.toFixed(2)} ${(ferruleTop + fR).toFixed(2)}`,
    `L ${ferruleEndX.toFixed(2)} ${(ferruleBot - fR).toFixed(2)}`,
    `Q ${ferruleEndX.toFixed(2)} ${ferruleBot.toFixed(2)}, ${(ferruleEndX - fR).toFixed(2)} ${ferruleBot.toFixed(2)}`,
    `L ${(ferruleX + fR).toFixed(2)} ${ferruleBot.toFixed(2)}`,
    `Q ${ferruleX.toFixed(2)} ${ferruleBot.toFixed(2)}, ${ferruleX.toFixed(2)} ${(ferruleBot - fR).toFixed(2)}`,
    `L ${ferruleX.toFixed(2)} ${(ferruleTop + fR).toFixed(2)}`,
    `Q ${ferruleX.toFixed(2)} ${ferruleTop.toFixed(2)}, ${(ferruleX + fR).toFixed(2)} ${ferruleTop.toFixed(2)}`,
    'Z',
  ].join(' ');

  const ferruleLeftBeadX = ferruleX + 2.2;
  const ferruleRightBeadX = ferruleEndX - 2.2;
  const ferruleGroove1X = ferruleX + ferruleW * 0.36;
  const ferruleGroove2X = ferruleX + ferruleW * 0.64;

  // 5. Plump rounded built-in eraser dome tucked neatly behind protruding ferrule
  const eraserLeftX = ferruleEndX - 1.8;
  const eraserPath = [
    `M ${eraserLeftX.toFixed(2)} ${eraserTop.toFixed(2)}`,
    `L ${eraserStraightEndX.toFixed(2)} ${eraserTop.toFixed(2)}`,
    `A ${eraserRx.toFixed(2)} ${eraserR.toFixed(2)} 0 0 1 ${eraserStraightEndX.toFixed(2)} ${eraserBot.toFixed(2)}`,
    `L ${eraserLeftX.toFixed(2)} ${eraserBot.toFixed(2)}`,
    'Z',
  ].join(' ');

  const eraserHighlightPath = [
    `M ${(ferruleEndX + 3.2).toFixed(2)} ${(eraserTop + 3.1).toFixed(2)}`,
    `L ${(eraserStraightEndX + 1.2).toFixed(2)} ${(eraserTop + 3.1).toFixed(2)}`,
    `Q ${(eraserEndX - 4.4).toFixed(2)} ${(eraserTop + 3.8).toFixed(2)}, ${(eraserEndX - 3.6).toFixed(2)} ${(midY - 3.2).toFixed(2)}`,
  ].join(' ');

  // 6. Unified subtle 3D underside plinth silhouette (offset down by shadowBot)
  const plinthEraserRy = eraserR + shadowBot - 0.4;
  const plinthPath = [
    `M ${(tipX + 1).toFixed(2)} ${(midY + 0.8).toFixed(2)}`,
    `L ${collarX.toFixed(2)} ${bodyBot.toFixed(2)}`,
    `L ${ferruleX.toFixed(2)} ${bodyBot.toFixed(2)}`,
    `L ${ferruleX.toFixed(2)} ${(ferruleBot - fR).toFixed(2)}`,
    `Q ${ferruleX.toFixed(2)} ${ferruleBot.toFixed(2)}, ${(ferruleX + fR).toFixed(2)} ${ferruleBot.toFixed(2)}`,
    `L ${(ferruleEndX - fR).toFixed(2)} ${ferruleBot.toFixed(2)}`,
    `Q ${ferruleEndX.toFixed(2)} ${ferruleBot.toFixed(2)}, ${ferruleEndX.toFixed(2)} ${(ferruleBot - fR).toFixed(2)}`,
    `L ${ferruleEndX.toFixed(2)} ${eraserBot.toFixed(2)}`,
    `L ${eraserStraightEndX.toFixed(2)} ${eraserBot.toFixed(2)}`,
    `A ${eraserRx.toFixed(2)} ${eraserR.toFixed(2)} 0 0 0 ${eraserEndX.toFixed(2)} ${midY.toFixed(2)}`,
    `L ${eraserEndX.toFixed(2)} ${(midY + 0.4).toFixed(2)}`,
    `A ${eraserRx.toFixed(2)} ${plinthEraserRy.toFixed(2)} 0 0 1 ${eraserStraightEndX.toFixed(2)} ${(eraserBot + shadowBot).toFixed(2)}`,
    `L ${ferruleEndX.toFixed(2)} ${(eraserBot + shadowBot).toFixed(2)}`,
    `L ${ferruleEndX.toFixed(2)} ${(ferruleBot + shadowBot - fR).toFixed(2)}`,
    `Q ${ferruleEndX.toFixed(2)} ${(ferruleBot + shadowBot).toFixed(2)}, ${(ferruleEndX - fR).toFixed(2)} ${(ferruleBot + shadowBot).toFixed(2)}`,
    `L ${(ferruleX + fR).toFixed(2)} ${(ferruleBot + shadowBot).toFixed(2)}`,
    `Q ${ferruleX.toFixed(2)} ${(ferruleBot + shadowBot).toFixed(2)}, ${ferruleX.toFixed(2)} ${(ferruleBot + shadowBot - fR).toFixed(2)}`,
    `L ${ferruleX.toFixed(2)} ${(bodyBot + shadowBot).toFixed(2)}`,
    `L ${collarX.toFixed(2)} ${(bodyBot + shadowBot).toFixed(2)}`,
    `L ${(tipX + 1).toFixed(2)} ${(midY + shadowBot * 0.72).toFixed(2)}`,
    'Z',
  ].join(' ');

  return {
    w,
    h,
    tipX,
    collarX,
    bodyTop,
    bodyBot,
    bodyH,
    midY,
    ferruleX,
    ferruleEndX,
    ferruleTop,
    ferruleBot,
    ferruleW,
    ferruleH,
    eraserEndX,
    eraserTop,
    eraserBot,
    woodPath,
    leadPath,
    leadHighlightPath,
    barrelPath,
    barrelScallopStrokePath,
    barrelTopHighlightPath,
    ferruleBodyPath,
    ferruleLeftBeadX,
    ferruleRightBeadX,
    ferruleGroove1X,
    ferruleGroove2X,
    eraserPath,
    eraserHighlightPath,
    plinthPath,
  };
}

function InputFocusStar({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#E5B800"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RequiredSpark({ size = 8 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1L9.9 6.1L15 8L9.9 9.9L8 15L6.1 9.9L1 8L6.1 6.1L8 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CrystalCheckIcon() {
  return (
    <span
      aria-hidden="true"
      className="w-5 h-5 rounded-full inline-flex items-center justify-center bg-gradient-to-br from-[#ECFDF5] via-[#E0F2FE] to-[#F3EEFF] border border-[#34D399]/45 text-[#059669] shadow-[0_1.5px_0_rgba(52,211,153,0.3),inset_0_1px_0_rgba(255,255,255,1)]"
    >
      <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
        <path
          d="M3.5 8.3L6.6 11.4L12.7 4.8"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function CrystalClearIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.2 4.2L11.8 11.8M11.8 4.2L4.2 11.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Full-HD 3D Sculpted Precision Pencil SVG Frame for OriasInput.
 * Clean, zero-hatching barrel interior with exact 3-scallop sharpened wood cone,
 * pointed amethyst-graphite tip, physically protruding metallic ferrule collar,
 * and glossy rounded built-in eraser cap.
 */
function SculptedPencilFrame({
  width,
  height,
  spec,
  status,
  focused,
  hovered,
  uid,
}: {
  width: number;
  height: number;
  spec: PencilSizeSpec;
  status: OriasInputStatus;
  focused: boolean;
  hovered: boolean;
  uid: string;
}) {
  const g = buildPencilGeometry(width, height, spec);
  const isError = status === 'error';
  const isSuccess = status === 'success';

  // Harmonious Orias 4-color palettes per interactive state (zero harsh solid black outlines!)
  const strokeStart = isError
    ? '#E11D48'
    : isSuccess
      ? '#6A3EE6'
      : focused
        ? '#6A3EE6'
        : hovered
          ? '#9E82F7'
          : '#C5B6F5';
  const strokeMid = isError
    ? '#FB7185'
    : isSuccess
      ? '#49A6F2'
      : focused
        ? '#49A6F2'
        : hovered
          ? '#7BC4FA'
          : '#B3D3F7';
  const strokeEnd = isError
    ? '#FFD426'
    : isSuccess
      ? '#34D399'
      : focused
        ? '#FFD426'
        : hovered
          ? '#F5D66D'
          : '#CFC3F5';

  const plinthColor = isError
    ? 'rgba(244, 114, 148, 0.42)'
    : isSuccess
      ? 'rgba(74, 212, 168, 0.36)'
      : focused
        ? 'rgba(130, 186, 250, 0.62)'
        : 'rgba(186, 174, 232, 0.48)';

  const leadTop = isError ? '#F43F5E' : isSuccess ? '#2563EB' : focused ? '#7E54F6' : '#6A44D8';
  const leadBot = isError ? '#9F1239' : isSuccess ? '#0F766E' : focused ? '#3C1D99' : '#3C2387';

  const ferruleBorder = isError
    ? '#E17393'
    : focused
      ? '#7C5CE6'
      : '#A698DE';

  const eraserTopColor = isError ? '#FFE4EA' : '#FFF3F8';
  const eraserMidColor = isError ? '#FECDD6' : '#FBD6E9';
  const eraserBotColor = isError ? '#F99DB0' : '#E2C3F4';
  const eraserStroke = isError ? '#E1577A' : focused ? '#C989CB' : '#D5A7D8';

  const strokeWidth = focused ? 1.75 : 1.45;

  return (
    <svg
      viewBox={`0 0 ${g.w} ${g.h}`}
      width={g.w}
      height={g.h}
      aria-hidden="true"
      className="orias-pencil-svg pointer-events-none absolute inset-0 w-full h-full overflow-visible"
    >
      <defs>
        {/* Outer Prismatic Gradient Outline */}
        <linearGradient id={`${uid}-stroke`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={strokeStart} />
          <stop offset="52%" stopColor={strokeMid} />
          <stop offset="100%" stopColor={strokeEnd} />
        </linearGradient>

        {/* Clean Luminous Porcelain Barrel Fill (Zero Interior Hatching!) */}
        <linearGradient id={`${uid}-barrel`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={isError ? '#FFF8F9' : '#FFFFFF'} />
          <stop offset="68%" stopColor={isError ? '#FFFFFF' : '#FDFCFF'} />
          <stop offset="100%" stopColor={isError ? '#FFF1F4' : isSuccess ? '#F3FBF8' : '#F4F1FF'} />
        </linearGradient>

        {/* Soft Shaved Pearl-Cream Wood Cone Gradient */}
        <linearGradient id={`${uid}-wood`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="48%" stopColor="#FDF4E7" />
          <stop offset="100%" stopColor="#E9DCF5" />
        </linearGradient>

        {/* Metallic Amethyst-Graphite Tip Gradient */}
        <linearGradient id={`${uid}-lead`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={leadTop} />
          <stop offset="100%" stopColor={leadBot} />
        </linearGradient>

        {/* 3D Cylindrical Metallic Ferrule Collar (Tonjolan Pembatas Penghapus) */}
        <linearGradient id={`${uid}-ferrule`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="18%" stopColor={focused ? '#FFF9DF' : '#F3EEFF'} />
          <stop offset="52%" stopColor={focused ? '#DCEBFF' : '#DFE7FC'} />
          <stop offset="84%" stopColor={focused ? '#C3B5F7' : '#C9BEF2'} />
          <stop offset="100%" stopColor={focused ? '#9D8AE6' : '#B5A8E6'} />
        </linearGradient>

        {/* Soft Pastel 3D Built-In Eraser Cap Gradient */}
        <linearGradient id={`${uid}-eraser`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={eraserTopColor} />
          <stop offset="50%" stopColor={eraserMidColor} />
          <stop offset="100%" stopColor={eraserBotColor} />
        </linearGradient>

        {/* Ambient Occlusion Shadow Cast by Protruding Ferrule onto Barrel & Eraser */}
        <linearGradient id={`${uid}-ao-left`} x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#6A3EE6" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#6A3EE6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-ao-right`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C44A8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#7C44A8" stopOpacity="0" />
        </linearGradient>

        {/* Barrel-Only ClipPath for Optical Focus Sheen */}
        <clipPath id={`${uid}-barrel-clip`}>
          <path d={g.barrelPath} />
        </clipPath>
      </defs>

      {/* 1. Tactile 3D Underside Plinth Rim */}
      <path d={g.plinthPath} fill={plinthColor} />

      {/* 2. Built-in Rounded Eraser Cap (Far Right, Slightly Inset Behind Ferrule) */}
      <path
        d={g.eraserPath}
        fill={`url(#${uid}-eraser)`}
        stroke={eraserStroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* Cast shadow from protruding ferrule onto eraser */}
      <rect
        x={g.ferruleEndX}
        y={g.eraserTop + 0.6}
        width={4.2}
        height={Math.max(1, g.eraserBot - g.eraserTop - 1.2)}
        fill={`url(#${uid}-ao-right)`}
      />
      {/* Glossy Top-Right Specular Highlight on Eraser */}
      <path
        d={g.eraserHighlightPath}
        fill="none"
        stroke="rgba(255, 255, 255, 0.85)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* 3. Sharpened Shaved Wood Cone (Left) */}
      <path
        d={g.woodPath}
        fill={`url(#${uid}-wood)`}
        stroke={`url(#${uid}-stroke)`}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />

      {/* 4. Pointed Amethyst-Graphite Lead Tip */}
      <path
        d={g.leadPath}
        fill={`url(#${uid}-lead)`}
        stroke={leadBot}
        strokeWidth="0.85"
        strokeLinejoin="round"
      />
      {/* Crisp Specular Glint on Lead Tip */}
      <path
        d={g.leadHighlightPath}
        fill="none"
        stroke="rgba(255, 255, 255, 0.78)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* 5. Clean Uncluttered Pencil Barrel (Zero Internal Hatching!) */}
      <path
        d={g.barrelPath}
        fill={`url(#${uid}-barrel)`}
        stroke={`url(#${uid}-stroke)`}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* Soft top edge rim gloss (strictly at the 1.5px top border, never interior hatching) */}
      <path
        d={g.barrelTopHighlightPath}
        fill="none"
        stroke="rgba(255, 255, 255, 0.94)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Crisp accent over the 3-scallop wood-to-barrel junction */}
      <path
        d={g.barrelScallopStrokePath}
        fill="none"
        stroke={`url(#${uid}-stroke)`}
        strokeWidth={focused ? 1.5 : 1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle cast shadow from protruding ferrule onto barrel's right end */}
      <rect
        x={g.ferruleX - 4.4}
        y={g.bodyTop + 0.8}
        width={4.4}
        height={Math.max(1, g.bodyH - 1.6)}
        fill={`url(#${uid}-ao-left)`}
      />

      {/* 6. Clipped Focus Glass Sheen Sweeping Strictly Inside the Barrel */}
      <g clipPath={`url(#${uid}-barrel-clip)`}>
        <rect
          x={-g.w * 0.45}
          y={g.bodyTop}
          width={g.w * 0.42}
          height={g.bodyH}
          className="orias-pencil-sheen-bar"
          fill="rgba(255, 255, 255, 0.72)"
        />
      </g>

      {/* 7. Physically Protruding 3D Metallic Ferrule Collar (Tonjolan Pembatas Penghapus) */}
      <g>
        <path
          d={g.ferruleBodyPath}
          fill={`url(#${uid}-ferrule)`}
          stroke={ferruleBorder}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        {/* Left & Right Raised Metallic Rim Flanges */}
        <line
          x1={g.ferruleLeftBeadX}
          y1={g.ferruleTop + 2.2}
          x2={g.ferruleLeftBeadX}
          y2={g.ferruleBot - 2.2}
          stroke="rgba(255, 255, 255, 0.92)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <line
          x1={g.ferruleRightBeadX}
          y1={g.ferruleTop + 2.2}
          x2={g.ferruleRightBeadX}
          y2={g.ferruleBot - 2.2}
          stroke="rgba(122, 96, 204, 0.28)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Twin Vertical Metallic Crimp Bands (Matching Classic Ferrule Ridges) */}
        <line
          x1={g.ferruleGroove1X}
          y1={g.ferruleTop + 2}
          x2={g.ferruleGroove1X}
          y2={g.ferruleBot - 2}
          stroke="rgba(106, 62, 230, 0.36)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <line
          x1={g.ferruleGroove1X + 1.3}
          y1={g.ferruleTop + 2.4}
          x2={g.ferruleGroove1X + 1.3}
          y2={g.ferruleBot - 2.4}
          stroke="rgba(255, 255, 255, 0.88)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <line
          x1={g.ferruleGroove2X}
          y1={g.ferruleTop + 2}
          x2={g.ferruleGroove2X}
          y2={g.ferruleBot - 2}
          stroke="rgba(106, 62, 230, 0.36)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <line
          x1={g.ferruleGroove2X + 1.3}
          y1={g.ferruleTop + 2.4}
          x2={g.ferruleGroove2X + 1.3}
          y2={g.ferruleBot - 2.4}
          stroke="rgba(255, 255, 255, 0.88)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Cylindrical Upper Specular Metallic Gleam */}
        <rect
          x={g.ferruleX + 2.2}
          y={g.ferruleTop + 2.2}
          width={Math.max(2, g.ferruleW - 4.4)}
          height={Math.max(2.6, g.ferruleH * 0.16)}
          rx="1.5"
          fill="rgba(255, 255, 255, 0.72)"
        />
      </g>
    </svg>
  );
}

/**
 * OriasInput — Full-HD 3D Sculpted Precision Pencil Form Input
 * Features a true horizontal wooden pencil silhouette with pointed amethyst-graphite
 * tip, classic 3-scallop wood-to-barrel junction, clean zero-hatching porcelain
 * writing barrel, physically protruding crimped metallic ferrule collar, and
 * interactive built-in rounded eraser cap (click eraser to wipe when `clearable`).
 */
export function OriasInput({
  id,
  label,
  helperText,
  error,
  status = 'default',
  leadingIcon,
  iconId,
  trailingElement,
  clearable = false,
  onClear,
  showFocusStar = true,
  size,
  htmlSize,
  required,
  disabled,
  readOnly,
  value,
  defaultValue,
  onChange,
  onFocus,
  onBlur,
  containerClassName = '',
  className = '',
  ...rest
}: OriasInputProps) {
  const resolvedSize = useOriasSize(size);
  const sz = PENCIL_SIZE_CONFIG[resolvedSize];
  const autoId = useId();
  const uid = `orias-pencil-${autoId.replace(/:/g, '')}`;
  const inputId = id ?? autoId;
  const descId = error || helperText ? `${inputId}-desc` : undefined;

  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const prevErrorRef = useRef<string | undefined>(error);

  const [boxSize, setBoxSize] = useState<{ w: number; h: number }>({
    w: sz.defaultW,
    h: sz.defaultH,
  });
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusBurst, setFocusBurst] = useState(0);
  const [typingTick, setTypingTick] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [isErasing, setIsErasing] = useState(false);
  const shakeTimerRef = useRef<number | null>(null);
  const eraseTimerRef = useRef<number | null>(null);
  const [uncontrolledHasValue, setUncontrolledHasValue] = useState(() =>
    defaultValue !== undefined && String(defaultValue).length > 0
  );

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
      if (eraseTimerRef.current !== null) {
        window.clearTimeout(eraseTimerRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const nextW = Math.round(rect.width);
      const nextH = Math.round(rect.height);
      if (nextW <= 0 || nextH <= 0) return;
      setBoxSize((prev) =>
        prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }
      );
    };

    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    return undefined;
  }, [sz.defaultW, sz.defaultH]);

  useEffect(() => {
    if (error && error !== prevErrorRef.current) {
      setIsShaking(false);
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
      const raf = window.requestAnimationFrame(() => {
        setIsShaking(true);
        shakeTimerRef.current = window.setTimeout(() => {
          setIsShaking(false);
          shakeTimerRef.current = null;
        }, 380);
      });
      prevErrorRef.current = error;
      return () => window.cancelAnimationFrame(raf);
    }
    prevErrorRef.current = error;
    return undefined;
  }, [error]);

  const resolvedStatus: OriasInputStatus = error ? 'error' : status;
  const isControlled = value !== undefined;
  const hasValue = isControlled ? String(value).length > 0 : uncontrolledHasValue;
  const showClear = clearable && hasValue && !disabled && !readOnly;
  const showSuccessIcon = resolvedStatus === 'success' && !trailingElement;
  const hasLeading = Boolean(leadingIcon || iconId);
  const hasTrailingInBarrel = Boolean(trailingElement || showSuccessIcon);

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    setFocused(true);
    setFocusBurst((n) => n + 1);
    onFocus?.(e);
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    setFocused(false);
    onBlur?.(e);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setUncontrolledHasValue(e.target.value.length > 0);
    }
    setTypingTick((n) => n + 1);
    onChange?.(e);
  };

  const handleClear = () => {
    if (disabled || readOnly) return;
    setIsErasing(true);
    if (eraseTimerRef.current !== null) {
      window.clearTimeout(eraseTimerRef.current);
    }
    eraseTimerRef.current = window.setTimeout(() => {
      setIsErasing(false);
      eraseTimerRef.current = null;
    }, 360);
    if (onClear) {
      onClear();
    } else if (inputRef.current) {
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
      )?.set;
      nativeSetter?.call(inputRef.current, '');
      inputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
      if (!isControlled) setUncontrolledHasValue(false);
    }
    inputRef.current?.focus();
  };

  const labelAlreadyHasAsterisk = Boolean(label && label.trimEnd().endsWith('*'));

  return (
    <div className={`orias-field-group space-y-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="orias-field-label inline-flex items-center gap-1 text-xs font-semibold text-[#1A1429]"
        >
          <span>{label}</span>
          {required && !labelAlreadyHasAsterisk && (
            <span className="orias-field-required" aria-hidden="true">
              <RequiredSpark size={8} />
            </span>
          )}
        </label>
      )}

      <div
        ref={wrapRef}
        data-focused={focused ? 'true' : 'false'}
        data-status={resolvedStatus}
        data-disabled={disabled ? 'true' : 'false'}
        onMouseEnter={() => {
          if (!disabled) setHovered(true);
        }}
        onMouseLeave={() => setHovered(false)}
        onClick={(e) => {
          if (disabled) return;
          if ((e.target as HTMLElement).closest('button')) return;
          inputRef.current?.focus();
        }}
        className={`orias-input-wrap orias-pencil-wrap relative w-full ${sz.height} ${
          disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-text'
        } ${isShaking ? 'orias-input-shake' : ''} ${
          isErasing ? 'orias-pencil-erasing' : ''
        }`}
      >
        {/* Full-HD 3D Sculpted Pencil Vector Silhouette */}
        <SculptedPencilFrame
          width={boxSize.w}
          height={boxSize.h}
          spec={sz}
          status={resolvedStatus}
          focused={focused}
          hovered={hovered}
          uid={uid}
        />

        {/* Leading Icon Positioned Cleanly Inside Left Pencil Barrel */}
        {hasLeading && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute ${sz.iconLeft} top-1/2 -translate-y-[53%] z-10 inline-flex items-center justify-center transition-transform duration-200 ${
              focused ? 'scale-105' : ''
            }`}
          >
            {leadingIcon ?? (
              <OriasAnimatedIcon
                iconId={iconId!}
                size={sz.iconSize}
                variant={focused ? 'duotone-purple' : 'duotone-ice'}
                burstKey={focusBurst}
                compact
              />
            )}
          </span>
        )}

        {/* Native Transparent Input Aligned Dead-Center Inside Clean Pencil Barrel */}
        <input
          ref={inputRef}
          id={inputId}
          size={htmlSize}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          value={value}
          defaultValue={defaultValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={descId}
          className={`orias-pencil-native-input relative z-[5] w-full h-full bg-transparent border-0 outline-none pb-[2px] ${
            sz.text
          } ${hasLeading ? sz.padLeftWithIcon : sz.padLeft} ${
            hasTrailingInBarrel ? sz.padRightWithSlot : sz.padRight
          } text-[#1A1429] placeholder:text-[#8E95AC] disabled:cursor-not-allowed ${className}`}
          {...rest}
        />

        {/* Trailing Element or Success Check Inside Right Barrel (Left of Protruding Ferrule) */}
        {hasTrailingInBarrel && (
          <div
            className={`absolute ${sz.trailingRight} top-1/2 -translate-y-[53%] z-10 inline-flex items-center gap-1`}
          >
            {trailingElement ?? (showSuccessIcon ? <CrystalCheckIcon /> : null)}
          </div>
        )}

        {/* Interactive Built-In Pencil Eraser Clear Trigger (Click Eraser Cap to Wipe!) */}
        {showClear && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Hapus isi kolom"
            title="Hapus isi kolom"
            style={{
              width: `${sz.eraserBtnWidth}px`,
              height: `${sz.eraserBtnHeight}px`,
            }}
            className="orias-pencil-eraser-btn absolute right-[3px] top-1/2 -translate-y-[53%] z-10 rounded-r-full inline-flex items-center justify-center cursor-pointer"
          >
            <CrystalClearIcon />
          </button>
        )}

        {/* Kinetic Typing Citrine Star Sparkling Right at the Sharpened Pencil Tip */}
        {showFocusStar && (
          <span
            aria-hidden="true"
            className="orias-input-focus-star orias-pencil-tip-star pointer-events-none absolute -left-1.5 top-1/2 -translate-y-[54%] z-10 inline-flex drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.58)]"
          >
            <span
              key={typingTick}
              className={typingTick > 0 ? 'orias-star-typing-twinkle' : 'inline-flex'}
            >
              <InputFocusStar size={12} />
            </span>
          </span>
        )}
      </div>

      {error ? (
        <p id={descId} role="alert" className="text-[11px] font-medium text-[#BE123C]">
          {error}
        </p>
      ) : helperText ? (
        <p id={descId} className="text-[11px] text-[#545A6E]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

/**
 * OriasTextarea — Reusable 3D Full-HD Sculpted Crystal Well Multi-Line Input
 * Shares the exact carved crystal well, elevated 4-color Orias Prism bevel,
 * optical focus sheen, and kinetic typing Citrine corner star with OriasInput.
 */
export function OriasTextarea({
  id,
  label,
  helperText,
  error,
  status = 'default',
  showFocusStar = true,
  size,
  required,
  onChange,
  containerClassName = '',
  className = '',
  rows = 3,
  ...rest
}: OriasTextareaProps) {
  const resolvedSize = useOriasSize(size);
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = error || helperText ? `${inputId}-desc` : undefined;

  const prevErrorRef = useRef<string | undefined>(error);
  const shakeTimerRef = useRef<number | null>(null);
  const [typingTick, setTypingTick] = useState(0);
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (error && error !== prevErrorRef.current) {
      setIsShaking(false);
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
      const raf = window.requestAnimationFrame(() => {
        setIsShaking(true);
        shakeTimerRef.current = window.setTimeout(() => {
          setIsShaking(false);
          shakeTimerRef.current = null;
        }, 380);
      });
      prevErrorRef.current = error;
      return () => window.cancelAnimationFrame(raf);
    }
    prevErrorRef.current = error;
    return undefined;
  }, [error]);

  const resolvedStatus: OriasInputStatus = error ? 'error' : status;
  const stateClass =
    resolvedStatus === 'error'
      ? 'orias-input-prism-error'
      : resolvedStatus === 'success'
        ? 'orias-input-prism-success'
        : '';

  const labelAlreadyHasAsterisk = Boolean(label && label.trimEnd().endsWith('*'));

  return (
    <div className={`orias-field-group space-y-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="orias-field-label inline-flex items-center gap-1 text-xs font-semibold text-[#1A1429]"
        >
          <span>{label}</span>
          {required && !labelAlreadyHasAsterisk && (
            <span className="orias-field-required" aria-hidden="true">
              <RequiredSpark size={8} />
            </span>
          )}
        </label>
      )}

      <div
        className={`orias-input-wrap relative ${isShaking ? 'orias-input-shake' : ''}`}
      >
        <textarea
          id={inputId}
          rows={rows}
          required={required}
          onChange={(e) => {
            setTypingTick((n) => n + 1);
            onChange?.(e);
          }}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={descId}
          className={`orias-input-prism w-full ${TEXTAREA_SIZE_CLASS[resolvedSize]} text-[#1A1429] placeholder:text-[#8E95AC] resize-none ${stateClass} ${className}`}
          {...rest}
        />

        <span aria-hidden="true" className="orias-input-sheen" />

        {showFocusStar && (
          <span
            aria-hidden="true"
            className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.52)]"
          >
            <span
              key={typingTick}
              className={typingTick > 0 ? 'orias-star-typing-twinkle' : 'inline-flex'}
            >
              <InputFocusStar size={12} />
            </span>
          </span>
        )}
      </div>

      {error ? (
        <p id={descId} role="alert" className="text-[11px] font-medium text-[#BE123C]">
          {error}
        </p>
      ) : helperText ? (
        <p id={descId} className="text-[11px] text-[#545A6E]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
