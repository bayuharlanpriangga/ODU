import { useEffect, useId, useRef, useState } from 'react';
import {
  MASCOT_META,
  getMascotBoopLine,
  type OriasLoginMascotId,
  type OriasLoginMascotMood,
  type OriasLoginMascotVariant,
  type OriasMascotGaze,
} from '../../lib/utils/TemplatePages/loginPortal';

export interface OriasMascotBoopState {
  id: OriasLoginMascotId;
  line: string;
  nonce: number;
}

export interface OriasLoginMascotsProps {
  /** Which mascot(s) to display: `'trio'` (all 3 together, default) or a single mascot */
  variant?: OriasLoginMascotVariant;
  /** Live reactive mood driven by form interaction */
  mood?: OriasLoginMascotMood;
  /** Normalized pupil gaze offset `{ x: -1..1, y: -1..1 }` while typing */
  gaze?: OriasMascotGaze;
  /** Mascot IDs currently airborne or hovering at the 3D gate (hidden in seat while flying) */
  departedMascots?: readonly OriasLoginMascotId[];
  /** Optional externally managed active speech bubble so seated & flying mascots share one bubble */
  controlledBoop?: OriasMascotBoopState | null;
  /** Optional callback providing the DOM element of each mascot's seat for real 2D flight math */
  onRegisterSeatRef?: (id: OriasLoginMascotId, el: HTMLDivElement | null) => void;
  /** Callback fired when a user pets/clicks one of the mascots */
  onMascotBoop?: (mascotId: OriasLoginMascotId, count: number) => void;
  className?: string;
  testId?: string;
}

interface SingleMascotSvgProps {
  mood: OriasLoginMascotMood;
  gaze: OriasMascotGaze;
  booped: boolean;
  size: number;
}

function StarEye({ cx, cy, r = 7.5 }: { cx: number; cy: number; r?: number }) {
  const ir = r * 0.36;
  const d = `M ${cx} ${cy - r} L ${cx + ir} ${cy - ir} L ${cx + r} ${cy} L ${cx + ir} ${cy + ir} L ${cx} ${cy + r} L ${cx - ir} ${cy + ir} L ${cx - r} ${cy} L ${cx - ir} ${cy - ir} Z`;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 0.95} fill="#FFF5C2" opacity="0.65" />
      <path d={d} fill="#FFD426" stroke="#C99200" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx={cx - r * 0.2} cy={cy - r * 0.22} r={r * 0.18} fill="#FFFFFF" />
    </g>
  );
}

function MiniSparkleBurst({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <g className="orias-mascot-boop-sparks" aria-hidden="true">
      <path
        d="M18 22 L20 27 L25 29 L20 31 L18 36 L16 31 L11 29 L16 27 Z"
        fill="#FFD426"
      />
      <path
        d="M114 20 L115.6 24 L119.5 25.5 L115.6 27 L114 31 L112.4 27 L108.5 25.5 L112.4 24 Z"
        fill="#49A6F2"
      />
      <circle cx="24" cy="48" r="3" fill="#93D2FF" />
      <circle cx="108" cy="44" r="2.8" fill="#7C5AF0" />
    </g>
  );
}

/**
 * 1. LUMI — Roh Kristal (Crystal Spirit)
 * Translucent faceted diamond-teardrop sprite with floating golden crown star,
 * prism ear-sprouts, glowing cheeks, and a sparkly Amethyst star sleep-mask for password privacy!
 */
export function OriasCrystalSpiritMascot({
  mood,
  gaze,
  booped,
  size,
}: SingleMascotSvgProps) {
  const uid = useId();
  const px = mood === 'typing' ? gaze.x * 3.2 : 0;
  const py = mood === 'typing' ? gaze.y * 2.2 : 0;
  const isMaskOn = mood === 'password';
  const isPeeking = mood === 'peeking';
  const isSuccess = mood === 'success';
  const isError = mood === 'error';
  const isLoading = mood === 'loading';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 132 132"
      fill="none"
      aria-hidden="true"
      className="overflow-visible select-none"
    >
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.48" />
          <stop offset="65%" stopColor="#7C5AF0" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="22" y1="26" x2="106" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#E4F4FF" />
          <stop offset="78%" stopColor="#C8E6FF" />
          <stop offset="100%" stopColor="#DDD2FF" />
        </linearGradient>
        <linearGradient id={`${uid}-facet-l`} x1="28" y1="44" x2="66" y2="114" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`${uid}-facet-r`} x1="98" y1="42" x2="66" y2="114" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#93D2FF" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id={`${uid}-mask`} x1="34" y1="58" x2="98" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D44EA" />
          <stop offset="55%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>
      </defs>

      {/* Soft Pastel Crystal Aura */}
      <circle cx="66" cy="72" r="54" fill={`url(#${uid}-aura)`} />

      <g className={`orias-mascot-float-slow ${isSuccess ? 'orias-mascot-cheer' : ''}`}>
        {/* Floating Crown 4-Point Star */}
        <g className={isLoading ? 'orias-mascot-spin-fast' : 'orias-mascot-bob'} style={{ transformOrigin: '66px 15px' }}>
          <path
            d="M66 4 L69.2 12.2 L77.5 15.5 L69.2 18.8 L66 27 L62.8 18.8 L54.5 15.5 L62.8 12.2 Z"
            fill="#FFD426"
            stroke="#C99200"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="64.5" cy="13.8" r="1.7" fill="#FFFFFF" />
        </g>

        {/* Tiny Orbiting Crystal Shards */}
        <path
          d="M19 64 L23 58 L27 64 L23 70 Z"
          fill="#93D2FF"
          stroke="#2E1B66"
          strokeWidth="1.6"
          strokeLinejoin="round"
          className="orias-mascot-bob"
        />
        <path
          d="M106 52 L109.5 47 L113 52 L109.5 57 Z"
          fill="#FFD426"
          stroke="#2E1B66"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Cute Crystal Ear-Sprouts */}
        <path
          d="M42 42 L33 26 L53 34 Z"
          fill="#C7E7FF"
          stroke="#261754"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M90 42 L99 26 L79 34 Z"
          fill="#D7C7FF"
          stroke="#261754"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Main Faceted Plump Crystal-Drop Body */}
        <path
          d="M66 27 C86 27, 102 48, 103 73 C104 97, 89 114, 66 116 C43 114, 28 97, 29 73 C30 48, 46 27, 66 27 Z"
          fill={`url(#${uid}-body)`}
          stroke="#261754"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Inner Crystal Refraction Facets */}
        <path
          d="M66 28 L44 54 L32 76 L50 108 L66 114 Z"
          fill={`url(#${uid}-facet-l)`}
        />
        <path
          d="M66 28 L88 54 L100 76 L82 108 L66 114 Z"
          fill={`url(#${uid}-facet-r)`}
        />
        <path
          d="M66 29 L52 50 L66 44 L80 50 Z"
          fill="#FFFFFF"
          opacity="0.72"
        />

        {/* Glossy Specular Highlight */}
        <path
          d="M41 52 C43 44, 49 38, 55 36"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.92"
        />
        <circle cx="38" cy="60" r="2.2" fill="#FFFFFF" opacity="0.9" />

        {/* Rosy Blush Cheeks */}
        <ellipse cx="44" cy="82" rx="6.8" ry="4" fill="#FF9BC8" opacity="0.58" />
        <ellipse cx="88" cy="82" rx="6.8" ry="4" fill="#FF9BC8" opacity="0.58" />

        {/* Eyes */}
        {isSuccess ? (
          <>
            <StarEye cx={52} cy={70} r={7.5} />
            <StarEye cx={80} cy={70} r={7.5} />
          </>
        ) : booped ? (
          <>
            <path d="M45 71 Q52 63 59 71" stroke="#1A1429" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M73 71 Q80 63 87 71" stroke="#1A1429" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : isError ? (
          <>
            <path d="M46 66 L56 74 M56 66 L46 74" stroke="#1A1429" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M76 66 L86 74 M86 66 L76 74" stroke="#1A1429" strokeWidth="2.5" strokeLinecap="round" />
            {/* Sweat Drop */}
            <path
              d="M95 54 C99 60, 100 65, 95 66 C90 65, 91 60, 95 54 Z"
              fill="#49A6F2"
              stroke="#0A549E"
              strokeWidth="1.3"
            />
          </>
        ) : (
          <g className="orias-mascot-blink" style={{ transformOrigin: '66px 70px' }}>
            {/* Left Eye */}
            <g transform={`translate(${px}, ${py})`}>
              <ellipse cx="52" cy="70" rx="6.6" ry="7.6" fill="#1A1429" />
              <ellipse cx="52" cy="73.2" rx="4.2" ry="2.6" fill="#7C5AF0" opacity="0.72" />
              <circle cx="49.6" cy="67.2" r="2.4" fill="#FFFFFF" />
              <circle cx="54.2" cy="72.4" r="1.2" fill="#93D2FF" />
            </g>
            {/* Right Eye */}
            <g transform={`translate(${px}, ${py})`}>
              <ellipse cx="80" cy="70" rx="6.6" ry="7.6" fill="#1A1429" />
              <ellipse cx="80" cy="73.2" rx="4.2" ry="2.6" fill="#7C5AF0" opacity="0.72" />
              <circle cx="77.6" cy="67.2" r="2.4" fill="#FFFFFF" />
              <circle cx="82.2" cy="72.4" r="1.2" fill="#93D2FF" />
            </g>
          </g>
        )}

        {/* Mouth */}
        {isError ? (
          <path d="M60 85 Q63 81 66 85 Q69 89 72 85" stroke="#1A1429" strokeWidth="2.2" strokeLinecap="round" />
        ) : isSuccess ? (
          <path d="M58 82 Q66 93 74 82 Z" fill="#FF85B3" stroke="#1A1429" strokeWidth="2" strokeLinejoin="round" />
        ) : isPeeking ? (
          <path d="M61 84 Q66 88 71 83" stroke="#1A1429" strokeWidth="2.2" strokeLinecap="round" />
        ) : (
          <path d="M60 82 Q63 86 66 83 Q69 86 72 82" stroke="#1A1429" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        )}

        {/* Sparkly Amethyst Star Sleep-Mask (Slides down during password, tilts open during peeking!) */}
        <g
          className="orias-mascot-accessory"
          style={{
            transform: isMaskOn
              ? 'translateY(0px) rotate(0deg)'
              : isPeeking
                ? 'translate(4px, -11px) rotate(14deg)'
                : 'translateY(-36px) scale(0.86)',
            opacity: isMaskOn || isPeeking ? 1 : 0,
            transformOrigin: '66px 70px',
          }}
        >
          {/* Mask Strap */}
          <path d="M30 69 Q66 63 102 69" stroke="#3B1899" strokeWidth="2.5" strokeLinecap="round" />
          {/* Curved Sleep Mask */}
          <path
            d="M36 62 C44 57, 56 59, 66 64 C76 59, 88 57, 96 62 C98 71, 93 80, 81 80 C73 80, 69 75, 66 75 C63 75, 59 80, 51 80 C39 80, 34 71, 36 62 Z"
            fill={`url(#${uid}-mask)`}
            stroke="#1A1429"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Cute Golden Sleeping Star Emblems on Mask */}
          <path d="M47 69 Q52 73 57 69" stroke="#FFD426" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M75 69 Q80 73 85 69" stroke="#FFD426" strokeWidth="2.1" strokeLinecap="round" />
          <path
            d="M66 65.5 L67.2 68.4 L70 69.5 L67.2 70.6 L66 73.5 L64.8 70.6 L62 69.5 L64.8 68.4 Z"
            fill="#FFD426"
          />
        </g>

        {/* Little Floating Crystal Droplet Hands */}
        <ellipse
          cx="25"
          cy={isSuccess ? '76' : '89'}
          rx="7"
          ry="5.5"
          transform={isMaskOn ? 'translate(13, -15) rotate(-25 25 89)' : 'rotate(-16 25 89)'}
          fill="#E5F4FF"
          stroke="#261754"
          strokeWidth="2.1"
          className="orias-mascot-accessory"
        />
        <ellipse
          cx="107"
          cy={isSuccess ? '76' : '89'}
          rx="7"
          ry="5.5"
          transform={
            isMaskOn
              ? 'translate(-13, -15) rotate(25 107 89)'
              : isPeeking
                ? 'translate(-11, -24) rotate(28 107 89)'
                : 'rotate(16 107 89)'
          }
          fill="#EFEAFE"
          stroke="#261754"
          strokeWidth="2.1"
          className="orias-mascot-accessory"
        />
      </g>

      <MiniSparkleBurst active={booped || isSuccess} />
    </svg>
  );
}

/**
 * 2. NOCTIS — Burung Hantu Astral (Astral Owl)
 * Plump baby owl in Royal Amethyst & Putih Perak with Ice-Blue ear tufts,
 * golden crescent moon belly emblem, and articulated wings that flap over its eyes!
 */
export function OriasAstralOwlMascot({
  mood,
  gaze,
  booped,
  size,
}: SingleMascotSvgProps) {
  const uid = useId();
  const px = mood === 'typing' ? gaze.x * 3.8 : 0;
  const py = mood === 'typing' ? gaze.y * 2.4 : 0;
  const isCover = mood === 'password';
  const isPeeking = mood === 'peeking';
  const isSuccess = mood === 'success';
  const isError = mood === 'error';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 132 132"
      fill="none"
      aria-hidden="true"
      className="overflow-visible select-none"
    >
      <defs>
        <linearGradient id={`${uid}-plumage`} x1="66" y1="22" x2="66" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="56%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#3B1899" />
        </linearGradient>
        <linearGradient id={`${uid}-belly`} x1="66" y1="68" x2="66" y2="116" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E7F4FF" />
        </linearGradient>
        <linearGradient id={`${uid}-wing`} x1="20" y1="54" x2="48" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6B42E8" />
          <stop offset="58%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#93D2FF" />
        </linearGradient>
      </defs>

      <g className={isSuccess ? 'orias-mascot-cheer' : 'orias-mascot-breathe'}>
        {/* Tiny Floating Star Between Ear Tufts */}
        <path
          d="M66 9 L68.1 14.3 L73.5 16.5 L68.1 18.7 L66 24 L63.9 18.7 L58.5 16.5 L63.9 14.3 Z"
          fill="#FFD426"
          stroke="#C99200"
          strokeWidth="1.2"
          strokeLinejoin="round"
          className="orias-mascot-bob"
        />

        {/* Feathered Ear Tufts */}
        <path
          d="M36 42 C28 28, 30 18, 43 24 C48 26, 51 32, 53 36 Z"
          fill="#49A6F2"
          stroke="#1A1429"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M38 38 C34 30, 35 24, 42 27"
          stroke="#E5F4FF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M96 42 C104 28, 102 18, 89 24 C84 26, 81 32, 79 36 Z"
          fill="#49A6F2"
          stroke="#1A1429"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M94 38 C98 30, 97 24, 90 27"
          stroke="#E5F4FF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Plump Round Owl Body */}
        <path
          d="M66 28 C93 28, 109 49, 109 78 C109 103, 92 117, 66 117 C40 117, 23 103, 23 78 C23 49, 39 28, 66 28 Z"
          fill={`url(#${uid}-plumage)`}
          stroke="#1A1429"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Head Crown Forehead Accent Tuft */}
        <path
          d="M58 31 Q66 39 74 31"
          fill="#93D2FF"
          opacity="0.55"
        />

        {/* Snowy Belly Oval */}
        <ellipse
          cx="66"
          cy="94"
          rx="27"
          ry="21"
          fill={`url(#${uid}-belly)`}
          stroke="#D3E7FA"
          strokeWidth="1.4"
        />

        {/* Golden Crescent Moon Charm on Chest */}
        <path
          d="M70 84 A7.5 7.5 0 1 0 70 98 A5.6 5.6 0 1 1 70 84 Z"
          fill="#FFD426"
          stroke="#C99200"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="71.5" cy="91" r="1.5" fill="#49A6F2" />

        {/* Delicate Belly Feather Scallops */}
        <path d="M51 103 Q55 107 59 103" stroke="#93D2FF" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M62 106 Q66 110 70 106" stroke="#93D2FF" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M73 103 Q77 107 81 103" stroke="#93D2FF" strokeWidth="1.8" strokeLinecap="round" />

        {/* Twin Creamy Facial Discs */}
        <circle cx="49" cy="61" r="18" fill="#FFFFFF" stroke="#E0ECFA" strokeWidth="1.4" />
        <circle cx="83" cy="61" r="18" fill="#FFFFFF" stroke="#E0ECFA" strokeWidth="1.4" />
        <rect x="52" y="54" width="28" height="18" fill="#FFFFFF" />

        {/* Rosy Owl Cheeks */}
        <ellipse cx="36" cy="70" rx="5.5" ry="3.4" fill="#FF9BC8" opacity="0.55" />
        <ellipse cx="96" cy="70" rx="5.5" ry="3.4" fill="#FF9BC8" opacity="0.55" />

        {/* Big Expressive Owlet Eyes */}
        {isSuccess ? (
          <>
            <StarEye cx={49} cy={60} r={8.5} />
            <StarEye cx={83} cy={60} r={8.5} />
          </>
        ) : booped ? (
          <>
            <path d="M41 61 Q49 52 57 61" stroke="#1A1429" strokeWidth="3" strokeLinecap="round" />
            <path d="M75 61 Q83 52 91 61" stroke="#1A1429" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : isError ? (
          <>
            <path d="M42 55 L54 61 L42 66" stroke="#1A1429" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M90 55 L78 61 L90 66" stroke="#1A1429" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M101 44 C105 50, 106 55, 101 56 C96 55, 97 50, 101 44 Z"
              fill="#49A6F2"
              stroke="#0A549E"
              strokeWidth="1.3"
            />
          </>
        ) : (
          <g className="orias-mascot-blink" style={{ transformOrigin: '66px 60px' }}>
            {/* Left Eye */}
            <circle cx="49" cy="60" r="10.2" fill="#EFEAFE" stroke="#1A1429" strokeWidth="2" />
            <g transform={`translate(${px}, ${py})`}>
              <circle cx="49" cy="60" r="7.2" fill="#1A1429" />
              <circle cx="49" cy="62.5" r="4.2" fill="#49A6F2" opacity="0.55" />
              <circle cx="46.4" cy="57.2" r="2.7" fill="#FFFFFF" />
              <circle cx="51.8" cy="62.2" r="1.2" fill="#FFD426" />
            </g>
            {/* Right Eye */}
            <circle cx="83" cy="60" r="10.2" fill="#EFEAFE" stroke="#1A1429" strokeWidth="2" />
            <g transform={`translate(${px}, ${py})`}>
              <circle cx="83" cy="60" r="7.2" fill="#1A1429" />
              <circle cx="83" cy="62.5" r="4.2" fill="#49A6F2" opacity="0.55" />
              <circle cx="80.4" cy="57.2" r="2.7" fill="#FFFFFF" />
              <circle cx="85.8" cy="62.2" r="1.2" fill="#FFD426" />
            </g>
          </g>
        )}

        {/* Cute Golden Diamond Beak */}
        <path
          d="M66 64 L72.5 70.5 L66 77 L59.5 70.5 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M63.5 69.5 L66 67 L68.5 69.5" stroke="#FFF9D6" strokeWidth="1.6" strokeLinecap="round" />

        {/* Little Tucked Golden Owlet Claws Gripping the Card Rim */}
        <g>
          <ellipse cx="47" cy="116" rx="4.2" ry="5.5" fill="#FFD426" stroke="#1A1429" strokeWidth="2" />
          <ellipse cx="53.5" cy="117" rx="4.2" ry="5.5" fill="#FFD426" stroke="#1A1429" strokeWidth="2" />
          <ellipse cx="78.5" cy="117" rx="4.2" ry="5.5" fill="#FFD426" stroke="#1A1429" strokeWidth="2" />
          <ellipse cx="85" cy="116" rx="4.2" ry="5.5" fill="#FFD426" stroke="#1A1429" strokeWidth="2" />
        </g>

        {/* Left Articulated Wing (Covers left eye on password AND peeking!) */}
        <g
          className="orias-mascot-accessory"
          style={{
            transformOrigin: '27px 72px',
            transform: isCover
              ? 'translate(16px, -16px) rotate(-108deg)'
              : isPeeking
                ? 'translate(15px, -15px) rotate(-104deg)'
                : isSuccess
                  ? 'translate(-5px, -8px) rotate(36deg)'
                  : 'translate(0px, 0px) rotate(0deg)',
          }}
        >
          <path
            d="M27 62 C13 68, 12 91, 25 103 C33 108, 39 98, 37 84 C36 74, 32 65, 27 62 Z"
            fill={`url(#${uid}-wing)`}
            stroke="#1A1429"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M22 76 Q25 84 28 94" stroke="#E5F4FF" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        </g>

        {/* Right Articulated Wing (Covers right eye on password, lowers slyly on peeking!) */}
        <g
          className="orias-mascot-accessory"
          style={{
            transformOrigin: '105px 72px',
            transform: isCover
              ? 'translate(-16px, -16px) rotate(108deg)'
              : isPeeking
                ? 'translate(-4px, 6px) rotate(24deg)'
                : isSuccess
                  ? 'translate(5px, -8px) rotate(-36deg)'
                  : 'translate(0px, 0px) rotate(0deg)',
          }}
        >
          <path
            d="M105 62 C119 68, 120 91, 107 103 C99 108, 93 98, 95 84 C96 74, 100 65, 105 62 Z"
            fill={`url(#${uid}-wing)`}
            stroke="#1A1429"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M110 76 Q107 84 104 94" stroke="#E5F4FF" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        </g>
      </g>

      <MiniSparkleBurst active={booped || isSuccess} />
    </svg>
  );
}

/**
 * 3. MOCHI — Kucing Penyihir (Witch Cat)
 * Chubby silver-white kitty wearing a jaunty Royal Purple witch hat with Ice-Blue ribbon
 * & Citrine star buckle, wagging star-tipped tail, and pink toe-bean paws that cover its eyes!
 */
export function OriasWitchCatMascot({
  mood,
  gaze,
  booped,
  size,
}: SingleMascotSvgProps) {
  const uid = useId();
  const px = mood === 'typing' ? gaze.x * 3.4 : 0;
  const py = mood === 'typing' ? gaze.y * 2.2 : 0;
  const isCover = mood === 'password';
  const isPeeking = mood === 'peeking';
  const isSuccess = mood === 'success';
  const isError = mood === 'error';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 132 132"
      fill="none"
      aria-hidden="true"
      className="overflow-visible select-none"
    >
      <defs>
        <linearGradient id={`${uid}-fur`} x1="66" y1="42" x2="66" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="75%" stopColor="#F5F6FC" />
          <stop offset="100%" stopColor="#E4E9F7" />
        </linearGradient>
        <linearGradient id={`${uid}-hat`} x1="34" y1="8" x2="94" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="52%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#3B1899" />
        </linearGradient>
      </defs>

      <g className={isSuccess ? 'orias-mascot-cheer' : 'orias-mascot-breathe'}>
        {/* Curled Magical Wagging Tail */}
        <g className="orias-mascot-tail" style={{ transformOrigin: '96px 104px' }}>
          <path
            d="M94 104 C114 102, 121 84, 114 71 C110 64, 102 68, 106 75"
            stroke="#1A1429"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M94 104 C114 102, 121 84, 114 71 C110 64, 102 68, 106 75"
            stroke="#F4F5F8"
            strokeWidth="5.4"
            strokeLinecap="round"
          />
          {/* Little Citrine Spark on Tail Tip */}
          <path
            d="M115 61 L116.5 64.5 L120 66 L116.5 67.5 L115 71 L113.5 67.5 L110 66 L113.5 64.5 Z"
            fill="#FFD426"
          />
        </g>

        {/* Kitty Ears */}
        <path
          d="M36 59 L31 35 L55 47 Z"
          fill="#FFFFFF"
          stroke="#1A1429"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M38 54 L36 42 L48 49 Z" fill="#FFD1E6" />

        <path
          d="M96 59 L101 35 L77 47 Z"
          fill="#FFFFFF"
          stroke="#1A1429"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M94 54 L96 42 L84 49 Z" fill="#FFD1E6" />

        {/* Plump Round Kitty Head + Shoulders */}
        <path
          d="M66 44 C91 44, 105 61, 105 84 C105 106, 90 118, 66 118 C42 118, 27 106, 27 84 C27 61, 41 44, 66 44 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#1A1429"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Cute Amethyst Ribbon Collar + Golden Star Bell */}
        <path
          d="M46 105 Q66 113 86 105"
          stroke="#5227CC"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="66" cy="111" r="5" fill="#FFD426" stroke="#1A1429" strokeWidth="1.8" />
        <line x1="63.5" y1="111.5" x2="68.5" y2="111.5" stroke="#B38100" strokeWidth="1.2" strokeLinecap="round" />

        {/* Rosy Kitty Cheeks */}
        <ellipse cx="42" cy="88" rx="6.4" ry="3.8" fill="#FF9BC8" opacity="0.58" />
        <ellipse cx="90" cy="88" rx="6.4" ry="3.8" fill="#FF9BC8" opacity="0.58" />

        {/* Whiskers */}
        <g stroke="#1A1429" strokeWidth="1.7" strokeLinecap="round" opacity="0.72">
          <path d="M23 79 L35 81" />
          <path d="M22 86 L34 86" />
          <path d="M109 79 L97 81" />
          <path d="M110 86 L98 86" />
        </g>

        {/* Kitty Eyes */}
        {isSuccess ? (
          <>
            <StarEye cx={51} cy={77} r={7.4} />
            <StarEye cx={81} cy={77} r={7.4} />
          </>
        ) : booped ? (
          <>
            <path d="M44 78 Q51 70 58 78" stroke="#1A1429" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M74 78 Q81 70 88 78" stroke="#1A1429" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : isError ? (
          <>
            <circle cx="51" cy="77" r="6.2" stroke="#1A1429" strokeWidth="2.2" fill="#FFF8D4" />
            <circle cx="51" cy="77" r="2.1" fill="#1A1429" />
            <circle cx="81" cy="77" r="6.2" stroke="#1A1429" strokeWidth="2.2" fill="#FFF8D4" />
            <circle cx="81" cy="77" r="2.1" fill="#1A1429" />
          </>
        ) : (
          <g className="orias-mascot-blink" style={{ transformOrigin: '66px 77px' }}>
            {/* Left Eye */}
            <g transform={`translate(${px}, ${py})`}>
              <ellipse cx="51" cy="77" rx="6.4" ry="7.3" fill="#1A1429" />
              <ellipse cx="51" cy="80.2" rx="4" ry="2.5" fill="#49A6F2" opacity="0.78" />
              <circle cx="48.8" cy="74.3" r="2.3" fill="#FFFFFF" />
              <circle cx="53.4" cy="79.5" r="1.1" fill="#FFD426" />
            </g>
            {/* Right Eye */}
            <g transform={`translate(${px}, ${py})`}>
              <ellipse cx="81" cy="77" rx="6.4" ry="7.3" fill="#1A1429" />
              <ellipse cx="81" cy="80.2" rx="4" ry="2.5" fill="#49A6F2" opacity="0.78" />
              <circle cx="78.8" cy="74.3" r="2.3" fill="#FFFFFF" />
              <circle cx="83.4" cy="79.5" r="1.1" fill="#FFD426" />
            </g>
          </g>
        )}

        {/* Cute Pink Nose & :3 Cat Mouth */}
        <path
          d="M63.4 83.2 L68.6 83.2 L66 86.2 Z"
          fill="#FF85B3"
          stroke="#1A1429"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {isError ? (
          <circle cx="66" cy="91.5" r="3.2" fill="#FF85B3" stroke="#1A1429" strokeWidth="1.8" />
        ) : (
          <path
            d="M59 88.5 Q62.5 93 66 88.8 Q69.5 93 73 88.5"
            stroke="#1A1429"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Jaunty Royal Amethyst Witch Hat */}
        <g
          className="orias-mascot-accessory"
          style={{
            transformOrigin: '66px 46px',
            transform: isSuccess
              ? 'translateY(-6px) rotate(-10deg)'
              : isError
                ? 'rotate(9deg)'
                : booped
                  ? 'translateY(-4px) rotate(-7deg)'
                  : 'rotate(-5deg)',
          }}
        >
          {/* Wide Brim */}
          <ellipse
            cx="66"
            cy="47"
            rx="38"
            ry="9.5"
            fill="#3B1899"
            stroke="#1A1429"
            strokeWidth="2.4"
          />
          {/* Bent Whimsical Cone */}
          <path
            d="M42 46 C44 26, 56 12, 74 8 C70 18, 79 25, 89 45 Z"
            fill={`url(#${uid}-hat)`}
            stroke="#1A1429"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Ice-Blue Satin Ribbon Band */}
          <path
            d="M44 43 Q66 49 87 43 L85 37 Q66 43 46 37 Z"
            fill="#49A6F2"
            stroke="#1A1429"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Citrine Star Buckle */}
          <path
            d="M66 34.5 L68 39.2 L73 41 L68 42.8 L66 47.5 L64 42.8 L59 41 L64 39.2 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>

        {/* Cute Chubby Paws with Pink Toe-Beans (Rise up to cover eyes on password!) */}
        {/* Left Paw */}
        <g
          className="orias-mascot-accessory"
          style={{
            transformOrigin: '45px 112px',
            transform: isCover
              ? 'translate(4px, -33px) rotate(10deg)'
              : isPeeking
                ? 'translate(2px, -11px) rotate(-8deg)'
                : isSuccess
                  ? 'translate(-4px, -16px) rotate(-18deg)'
                  : 'translate(0px, 0px)',
          }}
        >
          <ellipse cx="45" cy="112" rx="11.5" ry="9.2" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2.3" />
          {/* Pink Toe Beans */}
          <ellipse cx="45" cy="113.5" rx="4.2" ry="3" fill="#FFB3D1" />
          <circle cx="39.5" cy="109" r="1.8" fill="#FFB3D1" />
          <circle cx="45" cy="107.4" r="1.9" fill="#FFB3D1" />
          <circle cx="50.5" cy="109" r="1.8" fill="#FFB3D1" />
        </g>

        {/* Right Paw */}
        <g
          className="orias-mascot-accessory"
          style={{
            transformOrigin: '87px 112px',
            transform: isCover
              ? 'translate(-4px, -33px) rotate(-10deg)'
              : isPeeking
                ? 'translate(-5px, -33px) rotate(-12deg)'
                : isSuccess
                  ? 'translate(4px, -16px) rotate(18deg)'
                  : 'translate(0px, 0px)',
          }}
        >
          <ellipse cx="87" cy="112" rx="11.5" ry="9.2" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2.3" />
          {/* Pink Toe Beans */}
          <ellipse cx="87" cy="113.5" rx="4.2" ry="3" fill="#FFB3D1" />
          <circle cx="81.5" cy="109" r="1.8" fill="#FFB3D1" />
          <circle cx="87" cy="107.4" r="1.9" fill="#FFB3D1" />
          <circle cx="92.5" cy="109" r="1.8" fill="#FFB3D1" />
        </g>
      </g>

      <MiniSparkleBurst active={booped || isSuccess} />
    </svg>
  );
}

const MOOD_DEFAULT_CAPTION: Partial<Record<OriasLoginMascotMood, string>> = {
  password: 'Psst... kami tutup mata kok! 🙈',
  peeking: 'Eh, ngintip dikit boleh ya~ 👀',
  loading: 'Memutar cincin portal...',
  error: 'Waduh! Mantranya selip nih! 💫',
  success: 'Yey! Selamat datang kembali! ✦',
};

export function OriasMascotSpeechBubble({
  speaker,
  text,
  testId,
  className = '',
}: {
  speaker?: string;
  text: string;
  testId?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid={testId}
      className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 z-40 whitespace-nowrap ${className}`}
    >
      <div className="orias-mascot-bubble-pop relative inline-flex items-center gap-1.5 rounded-full bg-white/98 border-[1.5px] border-[#93D2FF] px-3 py-1 shadow-[0_4px_0_rgba(147,210,255,0.45),0_10px_22px_-12px_rgba(82,39,204,0.35)]">
        {speaker && (
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
            {speaker}:
          </span>
        )}
        <span className="text-xs font-semibold text-[#1A1429]">{text}</span>
        <span
          aria-hidden="true"
          className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white border-r-[1.5px] border-b-[1.5px] border-[#93D2FF]"
        />
      </div>
    </div>
  );
}

/**
 * OriasLoginMascots — Interactive Living Mascot Trio (Lumi, Noctis & Mochi)
 * Perches playfully along the top edge of the login card. Tracks typing gaze,
 * covers eyes on password focus, peeks on password reveal, and reacts to boops!
 */
export function OriasLoginMascots({
  variant = 'trio',
  mood = 'idle',
  gaze = { x: 0, y: 0.45 },
  departedMascots = [],
  controlledBoop,
  onRegisterSeatRef,
  onMascotBoop,
  className = '',
  testId = 'orias-login-mascots',
}: OriasLoginMascotsProps) {
  const [boopCounts, setBoopCounts] = useState<Record<OriasLoginMascotId, number>>({
    spirit: 0,
    owl: 0,
    cat: 0,
  });
  const [internalBoop, setInternalBoop] = useState<OriasMascotBoopState | null>(null);
  const clearTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current);
      }
    };
  }, []);

  const isControlledBoop = controlledBoop !== undefined;
  const activeBoop = isControlledBoop ? controlledBoop : internalBoop;

  const handleBoop = (id: OriasLoginMascotId) => {
    const nextCount = boopCounts[id] + 1;
    setBoopCounts((prev) => ({ ...prev, [id]: nextCount }));
    if (!isControlledBoop) {
      const line = getMascotBoopLine(id, nextCount - 1);
      setInternalBoop({ id, line, nonce: nextCount });
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current);
      }
      clearTimerRef.current = window.setTimeout(() => {
        setInternalBoop(null);
      }, 2600);
    }
    onMascotBoop?.(id, nextCount);
  };

  const visibleList: OriasLoginMascotId[] =
    variant === 'trio' ? ['spirit', 'owl', 'cat'] : [variant];

  const groupSpeechText = !activeBoop ? MOOD_DEFAULT_CAPTION[mood] ?? null : null;

  return (
    <div
      data-testid={testId}
      data-mascot-mood={mood}
      className={`relative flex flex-col items-center select-none pt-10 ${className}`}
    >
      {/* Collective Mood Speech Bubble (only shown when no individual mascot is speaking) */}
      {groupSpeechText && (
        <OriasMascotSpeechBubble
          text={groupSpeechText}
          testId={`${testId}-bubble-group`}
          className="!top-0"
        />
      )}

      {/* Mascot Row — Perched Right on the Login Card Rim */}
      <div
        className={`relative flex items-end justify-center ${
          variant === 'trio' ? 'gap-0 sm:gap-1 -mb-6 z-20' : '-mb-5 z-20'
        }`}
      >
        {visibleList.map((id) => {
          const meta = MASCOT_META[id];
          const isDeparted = departedMascots.includes(id);
          const isBooped = !isDeparted && activeBoop?.id === id;
          const isCenterHero = variant === 'trio' && id === 'owl';
          const size = variant === 'trio' ? (isCenterHero ? 114 : 96) : 120;

          const seatClass =
            variant === 'trio'
              ? id === 'spirit'
                ? '-mr-2 sm:-mr-0.5 -rotate-3 hover:-rotate-1 translate-y-1'
                : id === 'cat'
                  ? '-ml-2 sm:-ml-0.5 rotate-3 hover:rotate-1 translate-y-1'
                  : 'z-10'
              : '';

          return (
            <div
              key={id}
              ref={(el) => onRegisterSeatRef?.(id, el)}
              className={`relative flex flex-col items-center ${seatClass}`}
            >
              {/* Per-Mascot Anchored Speech Bubble — Dead-Center Right Above This Mascot! */}
              {isBooped && activeBoop && (
                <OriasMascotSpeechBubble
                  key={`bubble-${id}-${activeBoop.nonce}`}
                  speaker={meta.name}
                  text={activeBoop.line}
                  testId={`${testId}-bubble-${id}`}
                />
              )}

              <button
                type="button"
                disabled={isDeparted}
                tabIndex={isDeparted ? -1 : 0}
                onClick={() => handleBoop(id)}
                title={`Sapa ${meta.name} (${meta.role})`}
                aria-label={`Sapa maskot ${meta.name}, ${meta.role}`}
                aria-hidden={isDeparted ? 'true' : undefined}
                data-testid={`${testId}-${id}`}
                data-departed={isDeparted ? 'true' : 'false'}
                className={`group relative inline-flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[#5227CC] focus-visible:outline-offset-2 rounded-2xl transition-transform duration-200 ${
                  isDeparted
                    ? 'opacity-0 pointer-events-none'
                    : 'opacity-100 cursor-pointer hover:-translate-y-1 active:scale-92'
                } ${isBooped ? 'orias-mascot-squish' : ''}`}
              >
                {id === 'spirit' && (
                  <OriasCrystalSpiritMascot
                    mood={mood}
                    gaze={gaze}
                    booped={isBooped}
                    size={size}
                  />
                )}
                {id === 'owl' && (
                  <OriasAstralOwlMascot
                    mood={mood}
                    gaze={gaze}
                    booped={isBooped}
                    size={size}
                  />
                )}
                {id === 'cat' && (
                  <OriasWitchCatMascot
                    mood={mood}
                    gaze={gaze}
                    booped={isBooped}
                    size={size}
                  />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
