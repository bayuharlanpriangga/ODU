import type { ReactNode } from 'react';
import { SPIN_CENTER, Star4, ThickBezel, type FrameArtProps } from './shared';

export function SylvanArt({ uid, animated }: FrameArtProps): ReactNode {
  const leafAngles = [152, 130, 108, 86, 64, 44];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-vine`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="52%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-vine)`} outline="#064E3B" width={7.4} />

      {/* Flowing emerald-mint mana pulse along enchanted vine ring */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#A7F3D0"
        strokeWidth="2.6"
        strokeDasharray="32 68"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Lush double-sided enchanted emerald & ice leaves */}
      {[-1, 1].map((side) => (
        <g key={side} transform={side === -1 ? 'translate(148 0) scale(-1 1)' : undefined}>
          {leafAngles.map((deg, idx) => (
            <g key={deg} transform={`rotate(${deg} 74 74)`}>
              <path
                d="M 74 15 C 82 9 90 12 91 18.5 C 85 23 78.5 21 74 15 Z"
                fill={idx % 2 === 0 ? `url(#${uid}-leaf)` : '#67E8F9'}
                stroke="#064E3B"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <path d="M 75 16.5 L 86 17.2" stroke="#FFFFFF" strokeWidth="1" opacity="0.55" />
              {idx % 2 === 1 && (
                <circle
                  cx="84.5"
                  cy="24"
                  r="3.4"
                  fill="#FFD426"
                  stroke="#064E3B"
                  strokeWidth="1.1"
                  className={animated ? 'orias-avframe-twinkle' : undefined}
                />
              )}
            </g>
          ))}
        </g>
      ))}

      {/* Wandering glowing golden fireflies weaving through leaves */}
      <circle cx="18" cy="52" r="3.4" fill="#FFD426" stroke="#064E3B" strokeWidth="0.9" className={animated ? 'orias-fx-firefly-1' : undefined} />
      <circle cx="130" cy="48" r="3.6" fill="#FFF7B8" stroke="#064E3B" strokeWidth="0.9" className={animated ? 'orias-fx-firefly-2' : undefined} />
      <circle cx="24" cy="108" r="3.2" fill="#A7F3D0" stroke="#064E3B" strokeWidth="0.9" className={animated ? 'orias-fx-firefly-3' : undefined} />
      <circle cx="124" cy="102" r="3.2" fill="#FFD426" stroke="#064E3B" strokeWidth="0.9" className={animated ? 'orias-fx-firefly-1' : undefined} />

      {/* Rich bottom crystal-blossom bouquet */}
      <g>
        <circle cx="60" cy="129" r="6.8" fill="#E9E0FF" stroke="#1E1148" strokeWidth="1.45" />
        <circle cx="60" cy="129" r="2.6" fill="#FFD426" />
        <circle cx="88" cy="129" r="6.8" fill="#BAE6FD" stroke="#1E1148" strokeWidth="1.45" />
        <circle cx="88" cy="129" r="2.6" fill="#FFD426" />
        <circle cx="74" cy="132" r="8.2" fill="#FFFFFF" stroke="#1E1148" strokeWidth="1.6" />
        <circle cx="74" cy="132" r="3.4" fill="#FFD426" stroke="#1E1148" strokeWidth="0.9" />
      </g>

      <Star4 cx={74} cy={14.5} r={6.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

function SakuraFlower({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {petals.map((deg) => (
        <path
          key={deg}
          d="M 0 -2 C -4.5 -8 -5.5 -14 0 -16 C 5.5 -14 4.5 -8 0 -2 Z"
          fill="#FBCFE8"
          stroke="#831843"
          strokeWidth="1.35"
          strokeLinejoin="round"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="3.4" fill="#FFD426" stroke="#831843" strokeWidth="1.1" />
    </g>
  );
}

export function SakuraArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sakura`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="50%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-sakura)`} outline="#6B1040" width={7.6} />

      {/* Soft rose shimmer flowing around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FCE7F3"
        strokeWidth="2.6"
        strokeDasharray="34 74"
        strokeLinecap="round"
        opacity="0.88"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Emerald leaf sprigs behind blossoms */}
      <path d="M 30 22 C 20 13 12 20 19 30 Z" fill="#34D399" stroke="#064E3B" strokeWidth="1.35" />
      <path d="M 118 124 C 128 133 136 126 129 116 Z" fill="#34D399" stroke="#064E3B" strokeWidth="1.35" />
      <path d="M 116 26 C 126 18 132 25 123 33 Z" fill="#6EE7B7" stroke="#064E3B" strokeWidth="1.3" />

      {/* Sculpted 5-petal Sakura blossom clusters */}
      <SakuraFlower cx={29} cy={31} scale={0.95} />
      <SakuraFlower cx={48} cy={19} scale={0.68} />
      <SakuraFlower cx={118} cy={115} scale={0.95} />
      <SakuraFlower cx={99} cy={127} scale={0.68} />
      <SakuraFlower cx={123} cy={36} scale={0.65} />

      {/* Falling, tumbling cherry petals drifting across the border */}
      <path
        d="M 18 66 C 10 62 8 72 16 76 C 22 74 23 68 18 66 Z"
        fill="#F9A8D4"
        stroke="#831843"
        strokeWidth="1.25"
        className={animated ? 'orias-fx-petal-1' : undefined}
      />
      <path
        d="M 134 58 C 142 54 143 64 135 68 C 129 66 128 60 134 58 Z"
        fill="#FBCFE8"
        stroke="#831843"
        strokeWidth="1.25"
        className={animated ? 'orias-fx-petal-2' : undefined}
      />
      <path
        d="M 56 126 C 48 123 47 132 54 136 C 60 134 61 128 56 126 Z"
        fill="#FCE7F3"
        stroke="#831843"
        strokeWidth="1.2"
        className={animated ? 'orias-fx-petal-3' : undefined}
      />
      <path
        d="M 98 20 C 90 16 89 25 96 29 C 102 27 103 22 98 20 Z"
        fill="#F9A8D4"
        stroke="#831843"
        strokeWidth="1.2"
        className={animated ? 'orias-fx-petal-2' : undefined}
      />
      <Star4 cx={74} cy={14} r={5.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

export function IgnisArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ign-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${uid}-ign-flame`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <linearGradient id={`${uid}-ign-outer`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#7F1D1D" />
          <stop offset="35%" stopColor="#DC2626" />
          <stop offset="72%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#FDE047" />
        </linearGradient>
        <linearGradient id={`${uid}-ign-core`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="52%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#FEF9C3" />
        </linearGradient>
        <linearGradient id={`${uid}-ign-surge`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#DC2626" stopOpacity="0" />
          <stop offset="45%" stopColor="#F97316" stopOpacity="0.92" />
          <stop offset="85%" stopColor="#FEF08A" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Blazing upward furnace heat-haze bloom */}
      <path
        d="M 28 114 C 8 96 6 58 22 34 C 34 16 54 6 74 3 C 94 6 114 16 126 34 C 142 58 140 96 120 114 C 106 126 90 130 74 130 C 58 130 42 126 28 114 Z"
        fill="none"
        stroke={`url(#${uid}-ign-outer)`}
        strokeWidth="12"
        opacity="0.65"
        filter={`url(#${uid}-ign-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Tall asymmetric roaring bonfire silhouette (narrow base, sweeping wide flanks, towering fire crown) */}
      <g filter={`url(#${uid}-ign-flame)`}>
        {/* Left & right rising flame plumes hugging outside r=50 */}
        <path
          d="M 46 121 C 18 111 4 84 9 54 C 13 33 27 17 44 10 C 37 22 36 32 42 26 C 34 42 25 58 26 78 C 28 97 39 112 56 122 Z"
          fill={`url(#${uid}-ign-outer)`}
          opacity="0.95"
        />
        <path
          d="M 102 121 C 130 111 144 84 139 54 C 135 33 121 17 104 10 C 111 22 112 32 106 26 C 114 42 123 58 122 78 C 120 97 109 112 92 122 Z"
          fill={`url(#${uid}-ign-outer)`}
          opacity="0.95"
        />
        {/* Towering central flame crest */}
        <path
          d="M 48 27 C 52 14 62 6 74 1 C 82 6 88 12 93 18 C 96 13 99 10 101 12 C 102 18 101 23 99 28 C 89 23 81 22 74 22 C 66 22 57 23 48 27 Z"
          fill={`url(#${uid}-ign-outer)`}
          opacity="0.96"
        />
      </g>

      {/* Continuous staggered vertical fire surge tongues rising upward & dissolving (NO spinning, NO twitching!) */}
      <g className={animated ? 'orias-energy-fire-surge-1' : undefined} filter={`url(#${uid}-ign-flame)`}>
        <path
          d="M 22 92 C 11 72 14 44 30 22 C 25 40 24 62 28 84 Z M 126 92 C 137 72 134 44 118 22 C 123 40 124 62 120 84 Z M 60 24 C 65 11 71 4 74 1 C 77 4 83 11 88 24 Q 74 19 60 24 Z"
          fill={`url(#${uid}-ign-surge)`}
        />
      </g>
      <g className={animated ? 'orias-energy-fire-surge-2' : undefined} filter={`url(#${uid}-ign-flame)`}>
        <path
          d="M 16 74 C 12 52 24 30 42 14 C 34 32 27 50 25 70 Z M 132 74 C 136 52 124 30 106 14 C 114 32 121 50 123 70 Z M 65 22 C 69 12 73 7 76 4 C 79 9 82 14 84 22 Z"
          fill={`url(#${uid}-ign-surge)`}
        />
      </g>

      {/* Incandescent inner fire core rim & bright rising plasma-fire tongues */}
      <path
        d="M 27 88 C 19 72 20 50 32 34 C 28 52 27 68 31 84 Z"
        fill={`url(#${uid}-ign-core)`}
        opacity="0.92"
      />
      <path
        d="M 121 88 C 129 72 128 50 116 34 C 120 52 121 68 117 84 Z"
        fill={`url(#${uid}-ign-core)`}
        opacity="0.92"
      />
      <path
        d="M 64 23 C 68 14 72 9 74 6 C 76 9 80 14 84 23 Q 74 20 64 23 Z"
        fill="#FEF9C3"
        opacity="0.95"
      />

      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-ign-outer)`} strokeWidth="3.8" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#FEF9C3"
        strokeWidth="2.4"
        strokeDasharray="34 46 14 74"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />

      {/* Rising blazing sparks & embers */}
      <circle cx="18" cy="40" r="2.6" fill="#FEF08A" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="130" cy="42" r="2.8" fill="#FB923C" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="44" cy="18" r="2.2" fill="#FEF9C3" className={animated ? 'orias-energy-rise-3' : undefined} />
      <circle cx="104" cy="18" r="2.4" fill="#FACC15" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="74" cy="12" r="2.5" fill="#FFFFFF" className={animated ? 'orias-energy-rise-2' : undefined} />
    </>
  );
}

export function TideArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ocean`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="48%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-wave`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0369A1" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-ocean)`} outline="#0C2D57" width={7.8} />

      {/* Dual counter-flowing ocean water streams swirling around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="3"
        strokeDasharray="44 40 16 40"
        strokeLinecap="round"
        opacity="0.92"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="56.5"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.8"
        strokeDasharray="24 52"
        strokeLinecap="round"
        opacity="0.78"
        className={animated ? 'orias-fx-energy-flow-rev' : undefined}
      />

      {/* Surging & rolling left curling wave crest */}
      <g className={animated ? 'orias-fx-wave-l' : undefined}>
        <path
          d="M 48 129 C 22 121 7 95 11 66 C 14 48 25 41 32 49 C 25 53 22 64 26 76 C 32 95 45 112 64 121 Z"
          fill={`url(#${uid}-wave)`}
          stroke="#0C2D57"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M 17 65 C 17 56 22 50 28 50" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Surging & rolling right curling wave crest */}
      <g className={animated ? 'orias-fx-wave-r' : undefined}>
        <path
          d="M 100 129 C 126 121 141 95 137 66 C 134 48 123 41 116 49 C 123 53 126 64 122 76 C 116 95 103 112 84 121 Z"
          fill={`url(#${uid}-wave)`}
          stroke="#0C2D57"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M 131 65 C 131 56 126 50 120 50" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Rising & wobbling translucent ocean bubbles floating up from the waves */}
      <g className={animated ? 'orias-fx-bubble-1' : undefined}>
        <circle cx="20" cy="46" r="5" fill="#E0F2FE" stroke="#0C2D57" strokeWidth="1.3" />
        <circle cx="18.6" cy="44.6" r="1.5" fill="#FFFFFF" />
      </g>
      <g className={animated ? 'orias-fx-bubble-2' : undefined}>
        <circle cx="128" cy="46" r="4.6" fill="#BAE6FD" stroke="#0C2D57" strokeWidth="1.3" />
        <circle cx="126.8" cy="44.8" r="1.4" fill="#FFFFFF" />
      </g>
      <g className={animated ? 'orias-fx-bubble-3' : undefined}>
        <circle cx="34" cy="34" r="3.4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.1" />
      </g>
      <g className={animated ? 'orias-fx-bubble-1' : undefined}>
        <circle cx="116" cy="34" r="3.2" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.1" />
      </g>

      {/* Bottom golden scallop/shell crest */}
      <path d="M 60 126 Q 74 117 88 126 L 81 136 Q 74 139 67 136 Z" fill="#FFD426" stroke="#0C2D57" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="74" y1="122" x2="74" y2="136" stroke="#0C2D57" strokeWidth="1.2" />
      <line x1="67" y1="125" x2="71" y2="135" stroke="#0C2D57" strokeWidth="1.1" />
      <line x1="81" y1="125" x2="77" y2="135" stroke="#0C2D57" strokeWidth="1.1" />
    </>
  );
}

function buildLightningRingPath(baseR: number, jaggedness: number, segments: number, seed: number): string {
  const parts: string[] = [];
  for (let i = 0; i < segments; i += 1) {
    const theta = (i / segments) * Math.PI * 2;
    const jitter = Math.sin(i * 3.7 + seed) * Math.cos(i * 2.1 + seed * 1.3);
    const r = baseR + jitter * jaggedness;
    const x = (74 + Math.cos(theta) * r).toFixed(1);
    const y = (74 + Math.sin(theta) * r).toFixed(1);
    parts.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  return `${parts.join(' ')} Z`;
}

const VOLT_ARC_GOLD = buildLightningRingPath(56.5, 5.2, 48, 0.6);
const VOLT_ARC_CYAN = buildLightningRingPath(57.8, 5.6, 44, 2.4);

export function VoltArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-vlt-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${uid}-vlt-arc`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <linearGradient id={`${uid}-vlt-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="48%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#FACC15" />
        </linearGradient>
        <linearGradient id={`${uid}-vlt-core`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#08112E" />
          <stop offset="45%" stopColor="#1D4ED8" />
          <stop offset="82%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#FACC15" />
        </linearGradient>
      </defs>

      {/* High-voltage storm electromagnetic ionization halo */}
      <circle
        cx="74"
        cy="74"
        r="55.5"
        fill="none"
        stroke={`url(#${uid}-vlt-halo)`}
        strokeWidth="12"
        opacity="0.68"
        filter={`url(#${uid}-vlt-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Fractal jagged Tesla lightning wreath (electric gold + electric cyan crackling arcs) */}
      <g filter={`url(#${uid}-vlt-arc)`} className={animated ? 'orias-fx-zap-1' : undefined}>
        <path d={VOLT_ARC_GOLD} fill="none" stroke="#FACC15" strokeWidth="3.2" strokeLinejoin="miter" />
      </g>
      <path d={VOLT_ARC_GOLD} fill="none" stroke="#FEF9C3" strokeWidth="1.4" strokeLinejoin="miter" className={animated ? 'orias-fx-zap-1' : undefined} />

      <g filter={`url(#${uid}-vlt-arc)`} className={animated ? 'orias-fx-zap-2' : undefined}>
        <path d={VOLT_ARC_CYAN} fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinejoin="miter" />
      </g>
      <path d={VOLT_ARC_CYAN} fill="none" stroke="#E0F2FE" strokeWidth="1.3" strokeLinejoin="miter" className={animated ? 'orias-fx-zap-2' : undefined} />

      {/* 4 Grand forked high-voltage lightning bolts discharging sharply outward at all 4 diagonals */}
      <g className={animated ? 'orias-fx-zap-1' : undefined}>
        {/* Top-left forked thunderbolt */}
        <path
          d="M 41 34 L 27 25 L 31 19 L 11 8 M 27 25 L 15 31 L 7 28"
          fill="none"
          stroke="#FACC15"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 41 34 L 27 25 L 31 19 L 11 8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom-right forked thunderbolt */}
        <path
          d="M 107 114 L 121 123 L 117 129 L 137 140 M 121 123 L 133 117 L 141 120"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 107 114 L 121 123 L 117 129 L 137 140"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g className={animated ? 'orias-fx-zap-2' : undefined}>
        {/* Top-right forked thunderbolt */}
        <path
          d="M 107 34 L 121 25 L 117 19 L 137 8 M 121 25 L 133 31 L 141 28"
          fill="none"
          stroke="#FACC15"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 107 34 L 121 25 L 117 19 L 137 8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom-left forked thunderbolt */}
        <path
          d="M 41 114 L 27 123 L 31 129 L 11 140 M 27 123 L 15 117 L 7 120"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 41 114 L 27 123 L 31 129 L 11 140"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Storm-navy & electric-gold plasma core rim with high-speed overcharge currents */}
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-vlt-core)`} strokeWidth="4" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="2.6"
        strokeDasharray="26 40 10 52"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="55.4"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="1.9"
        strokeDasharray="18 48 8 64"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Crown blazing thunder-star spark & cardinal discharge sparks */}
      <Star4 cx={74} cy={13} r={7.5} fill="#FEF08A" stroke="#0284C7" strokeWidth={1.2} className={animated ? 'orias-fx-zap-1' : undefined} />
      <Star4 cx={74} cy={135} r={5.5} fill="#38BDF8" stroke="#08112E" strokeWidth={1} className={animated ? 'orias-fx-zap-2' : undefined} />
      <circle cx="13" cy="74" r="2.8" fill="#FEF08A" className={animated ? 'orias-fx-zap-2' : undefined} />
      <circle cx="135" cy="74" r="2.8" fill="#38BDF8" className={animated ? 'orias-fx-zap-1' : undefined} />
    </>
  );
}

export function ZephyrArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-zph-wind`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="38%" stopColor="#14B8A6" />
          <stop offset="72%" stopColor="#99F6E4" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`${uid}-zph-blade`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="55%" stopColor="#5EEAD4" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Fierce cyclone gale blades whipping left & right */}
      <g className={animated ? 'orias-fx-wave-l' : undefined}>
        <path
          d="M 48 131 C 18 122 3 92 8 60 C 12 40 26 28 38 36 C 24 44 20 62 25 80 C 31 100 45 115 64 123 Z"
          fill={`url(#${uid}-zph-blade)`}
          stroke="#064E3B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      <g className={animated ? 'orias-fx-wave-r' : undefined}>
        <path
          d="M 100 17 C 130 26 145 56 140 88 C 136 108 122 120 110 112 C 124 104 128 86 123 68 C 117 48 103 33 84 25 Z"
          fill={`url(#${uid}-zph-blade)`}
          stroke="#064E3B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Dead-center spinning hurricane wind currents & leaves */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64.5" fill="none" stroke="#99F6E4" strokeWidth="2.8" strokeDasharray="36 22 14 22" strokeLinecap="round" />
        <path d="M 74 6 Q 86 8 82 19 Q 72 18 74 6 Z" fill="#5EEAD4" stroke="#064E3B" strokeWidth="1.4" />
        <path d="M 74 142 Q 62 140 66 129 Q 76 130 74 142 Z" fill="#A7F3D0" stroke="#064E3B" strokeWidth="1.4" />
      </g>

      <ThickBezel outline="#064E3B" strokeUrl={`url(#${uid}-zph-wind)`} innerGleam="#FFFFFF" width={8} />

      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeDasharray="38 42"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />
    </>
  );
}

export function TerraArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ter-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
        <linearGradient id={`${uid}-ter-rock`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#57534E" />
          <stop offset="48%" stopColor="#292524" />
          <stop offset="100%" stopColor="#141110" />
        </linearGradient>
        <linearGradient id={`${uid}-ter-bronze`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#451A03" />
          <stop offset="55%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${uid}-ter-jade`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="45%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>
      </defs>

      {/* Deep underground emerald-amber geothermal aura bloom */}
      <polygon
        points="74,15 117,31 134,74 117,117 74,134 31,117 14,74 31,31"
        fill="none"
        stroke="#059669"
        strokeWidth="9"
        strokeLinejoin="bevel"
        opacity="0.52"
        filter={`url(#${uid}-ter-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Faceted octagonal emerald-amber tectonic leyline energy circuit (angular, NOT a smooth circle!) */}
      <polygon
        points="74,19 114,34 129,74 114,114 74,129 34,114 19,74 34,34"
        fill="none"
        stroke="#1C1917"
        strokeWidth="6.2"
        strokeLinejoin="bevel"
      />
      <polygon
        points="74,19 114,34 129,74 114,114 74,129 34,114 19,74 34,34"
        fill="none"
        stroke={`url(#${uid}-ter-bronze)`}
        strokeWidth="3.4"
        strokeLinejoin="bevel"
      />
      <polygon
        points="74,19 114,34 129,74 114,114 74,129 34,114 19,74 34,34"
        fill="none"
        stroke="#34D399"
        strokeWidth="2.2"
        strokeDasharray="28 36 12 42"
        strokeLinejoin="bevel"
        className={animated ? 'orias-energy-stream' : undefined}
      />

      {/* Heavy grounded basalt-slate canyon slabs cradling bottom & lower flanks */}
      <g>
        {/* Bottom-left stepped basalt monolith */}
        <polygon points="10,78 21,64 25,84 36,108 58,123 40,132 16,112" fill={`url(#${uid}-ter-rock)`} />
        <polygon points="10,78 21,64 23,80 16,102" fill="#78716C" opacity="0.45" />
        <path d="M 21 76 L 32 104 L 50 119" fill="none" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" />

        {/* Bottom-right stepped basalt monolith */}
        <polygon points="138,78 127,64 123,84 112,108 90,123 108,132 132,112" fill={`url(#${uid}-ter-rock)`} />
        <polygon points="138,78 127,64 125,80 132,102" fill="#B45309" opacity="0.4" />
        <path d="M 127 76 L 116 104 L 98 119" fill="none" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" />

        {/* Bottom central bedrock keystone + glowing emerald core */}
        <polygon points="54,122 74,126 94,122 86,139 74,144 62,139" fill={`url(#${uid}-ter-rock)`} />
        <polygon points="74,125 81,134 74,141 67,134" fill={`url(#${uid}-ter-jade)`} />
        <polygon points="74,128 77.5,134 74,138 70.5,134" fill="#ECFDF5" opacity="0.85" />
      </g>

      {/* 3 Independent anti-gravity levitating stone & jade crystal monolith clusters (vertical hover!) */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        {/* Towering top emerald-basalt monolith spire */}
        <polygon points="74,1 84,15 79,23 69,23 64,15" fill={`url(#${uid}-ter-jade)`} />
        <polygon points="74,1 79,15 74,23 69,15" fill="#A7F3D0" opacity="0.55" />
        <polygon points="58,10 64,19 56,22 51,15" fill={`url(#${uid}-ter-rock)`} />
        <polygon points="90,10 97,15 92,22 84,19" fill={`url(#${uid}-ter-rock)`} />
      </g>

      <g className={animated ? 'orias-energy-levitate-2' : undefined}>
        {/* Upper-left floating rock & amber crystal shard */}
        <polygon points="17,32 30,24 34,36 22,47 11,42" fill={`url(#${uid}-ter-rock)`} />
        <polygon points="20,34 29,29 31,37 22,42" fill={`url(#${uid}-ter-bronze)`} />
        <polygon points="7,54 15,49 17,59 9,62" fill="#10B981" />
      </g>

      <g className={animated ? 'orias-energy-levitate-3' : undefined}>
        {/* Upper-right floating rock & amber crystal shard */}
        <polygon points="131,32 118,24 114,36 126,47 137,42" fill={`url(#${uid}-ter-rock)`} />
        <polygon points="128,34 119,29 117,37 126,42" fill={`url(#${uid}-ter-bronze)`} />
        <polygon points="141,54 133,49 131,59 139,62" fill="#10B981" />
      </g>

      {/* Rising golden mineral dust & emerald leyline motes */}
      <circle cx="26" cy="54" r="2.2" fill="#6EE7B7" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="122" cy="52" r="2.4" fill="#FBBF24" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="48" cy="18" r="2" fill="#34D399" className={animated ? 'orias-energy-rise-3' : undefined} />
      <circle cx="100" cy="18" r="2" fill="#FDE68A" className={animated ? 'orias-energy-rise-1' : undefined} />
    </>
  );
}

export function MagmaArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-mag-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4.4" />
        </filter>
        <filter id={`${uid}-mag-geyser`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <linearGradient id={`${uid}-mag-lava`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#991B1B" />
          <stop offset="35%" stopColor="#EA580C" />
          <stop offset="72%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#FEF9C3" />
        </linearGradient>
        <linearGradient id={`${uid}-mag-crag`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B2520" />
          <stop offset="48%" stopColor="#18100E" />
          <stop offset="100%" stopColor="#090606" />
        </linearGradient>
        <linearGradient id={`${uid}-mag-glow-rim`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="50%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>
      </defs>

      {/* Massive volcanic furnace radiance pulsing behind the basalt caldera */}
      <circle
        cx="74"
        cy="74"
        r="57"
        fill="none"
        stroke="#EA580C"
        strokeWidth="15"
        opacity="0.72"
        filter={`url(#${uid}-mag-bloom)`}
        className={animated ? 'orias-energy-magma-pulse' : undefined}
      />

      {/* Erupting pressurized liquid lava geysers bursting from Top Caldera Crown & Flank Vents */}
      <g filter={`url(#${uid}-mag-geyser)`} className={animated ? 'orias-energy-magma-pulse' : undefined}>
        {/* Top erupting caldera magma geyser */}
        <path
          d="M 55 24 C 58 10 66 2 74 0.5 C 82 2 90 10 93 24 Q 74 18 55 24 Z"
          fill={`url(#${uid}-mag-lava)`}
        />
        {/* Left erupting molten flank surge */}
        <path
          d="M 24 54 C 9 58 2 66 1 74 C 2 82 9 90 24 94 Q 18 74 24 54 Z"
          fill={`url(#${uid}-mag-lava)`}
        />
        {/* Right erupting molten flank surge */}
        <path
          d="M 124 54 C 139 58 146 66 147 74 C 146 82 139 90 124 94 Q 130 74 124 54 Z"
          fill={`url(#${uid}-mag-lava)`}
        />
      </g>

      {/* Blinding incandescent molten core ring glowing between every volcanic peak */}
      <circle
        cx="74"
        cy="74"
        r="55.5"
        fill="none"
        stroke={`url(#${uid}-mag-glow-rim)`}
        strokeWidth="10.5"
        className={animated ? 'orias-energy-magma-pulse' : undefined}
      />

      {/* Monumental sculpted jagged volcanic obsidian crags towering outward to r=70 */}
      <g>
        {/* Top-Left colossal basalt shoulder spire */}
        <polygon
          points="15,52 9,34 26,20 42,6 57,15 58,25 41,34 26,53"
          fill={`url(#${uid}-mag-crag)`}
          stroke="#F97316"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M 24 27 L 40 24 L 46 31" fill="none" stroke="#FEF08A" strokeWidth="1.6" strokeLinecap="round" />

        {/* Top-Right colossal basalt shoulder spire */}
        <polygon
          points="133,52 139,34 122,20 106,6 91,15 90,25 107,34 122,53"
          fill={`url(#${uid}-mag-crag)`}
          stroke="#F97316"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M 124 27 L 108 24 L 102 31" fill="none" stroke="#FEF08A" strokeWidth="1.6" strokeLinecap="round" />

        {/* Bottom-Left heavy volcanic jaw crag */}
        <polygon
          points="15,96 8,113 24,129 44,141 62,135 61,123 41,113 26,94"
          fill={`url(#${uid}-mag-crag)`}
          stroke="#EA580C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M 25 121 L 41 124 L 49 118" fill="none" stroke="#FB923C" strokeWidth="1.5" strokeLinecap="round" />

        {/* Bottom-Right heavy volcanic jaw crag */}
        <polygon
          points="133,96 140,113 124,129 104,141 86,135 87,123 107,113 122,94"
          fill={`url(#${uid}-mag-crag)`}
          stroke="#EA580C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M 123 121 L 107 124 L 99 118" fill="none" stroke="#FB923C" strokeWidth="1.5" strokeLinecap="round" />

        {/* Bottom molten volcanic core obsidian anvil + glowing magma heart */}
        <polygon points="62,124 74,126 86,124 82,140 74,147 66,140" fill="#120B0A" stroke="#F97316" strokeWidth="1.2" />
        <polygon points="74,127 79,136 74,143 69,136" fill="#FEF08A" className={animated ? 'orias-energy-magma-pulse' : undefined} />
      </g>

      {/* Blinding white-hot lava core streams surging inside the caldera rim */}
      <path d="M 65 22 C 68 12 72 7 74 4.5 C 76 7 80 12 83 22 Z" fill="#FEF9C3" opacity="0.92" />
      <circle cx="74" cy="74" r="51.4" fill="none" stroke="#EA580C" strokeWidth="3" />
      <circle
        cx="74"
        cy="74"
        r="51.4"
        fill="none"
        stroke="#FEF9C3"
        strokeWidth="2.4"
        strokeDasharray="34 40 14 68"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="55.6"
        fill="none"
        stroke="#FACC15"
        strokeWidth="2"
        strokeDasharray="24 58 10 87"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Ejected molten volcanic lava droplets & blazing cinders rising */}
      <circle cx="20" cy="40" r="3" fill="#FEF08A" stroke="#7F1D1D" strokeWidth="0.9" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="128" cy="40" r="3.2" fill="#FB923C" stroke="#7F1D1D" strokeWidth="0.9" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="56" cy="12" r="2.4" fill="#FACC15" className={animated ? 'orias-energy-rise-3' : undefined} />
      <circle cx="92" cy="12" r="2.4" fill="#FEF9C3" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="14" cy="86" r="2.4" fill="#EF4444" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="134" cy="86" r="2.4" fill="#F97316" className={animated ? 'orias-energy-rise-3' : undefined} />
    </>
  );
}

export function VenomArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ven-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4.2" />
        </filter>
        <filter id={`${uid}-ven-glow`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <linearGradient id={`${uid}-ven-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#15803D" />
          <stop offset="52%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#7E22CE" />
        </linearGradient>
        <linearGradient id={`${uid}-ven-wave`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#071A0E" />
          <stop offset="38%" stopColor="#15803D" />
          <stop offset="76%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#BEF264" />
        </linearGradient>
        <linearGradient id={`${uid}-ven-fang`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#14532D" />
          <stop offset="55%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#ECFCCB" />
        </linearGradient>
        <radialGradient id={`${uid}-ven-orb`} cx="40%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="45%" stopColor="#9333EA" />
          <stop offset="100%" stopColor="#3B0764" />
        </radialGradient>
        <radialGradient id={`${uid}-ven-drop`} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ECFCCB" />
          <stop offset="42%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#14532D" />
        </radialGradient>
      </defs>

      {/* Deep radioactive toxic emerald-acid & royal purple mutagen halo bloom */}
      <circle
        cx="74"
        cy="74"
        r="56"
        fill="none"
        stroke={`url(#${uid}-ven-halo)`}
        strokeWidth="13"
        opacity="0.68"
        filter={`url(#${uid}-ven-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Grand sweeping dark-emerald to acid-green viper toxin waves flanking both sides */}
      <g filter={`url(#${uid}-ven-glow)`}>
        {/* Left surging corrosive venom plume */}
        <path
          d="M 48 124 C 16 116 2 88 7 55 C 11 32 27 16 48 10 C 37 22 33 34 38 30 C 27 46 21 64 24 85 C 27 104 39 117 56 125 Z"
          fill={`url(#${uid}-ven-wave)`}
        />
        {/* Right surging corrosive venom plume */}
        <path
          d="M 100 124 C 132 116 146 88 141 55 C 137 32 121 16 100 10 C 111 22 115 34 110 30 C 121 46 127 64 124 85 C 121 104 109 117 92 125 Z"
          fill={`url(#${uid}-ven-wave)`}
        />
      </g>

      {/* Dark toxic forest-obsidian liquid shell + heavy hanging acid tendrils along bottom */}
      <path
        d="M 74 17 C 106 17 131 41 132 73 C 133 93 124 109 112 119 C 113 128 109 134 105 133 C 101 132 103 124 101 122 C 95 125 91 127 89 128 C 90 137 86 144 82 143 C 78 142 79 132 77 128 C 74 129 70 129 66 128 C 65 138 61 146 57 145 C 53 144 54 133 53 126 C 47 124 43 121 39 119 C 37 127 33 132 30 130 C 27 128 30 119 29 114 C 19 103 16 89 16 73 C 17 41 42 17 74 17 Z M 74 23.5 A 50.5 50.5 0 1 0 74 124.5 A 50.5 50.5 0 1 0 74 23.5 Z"
        fill="#0B2214"
        fillRule="evenodd"
      />

      {/* Grand crowning twin bioluminescent venom-fang energy arcs & royal purple mutagen orb at top */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        <path d="M 48 27 C 46 14 54 5 64 2 C 58 11 58 18 63 23 Z" fill={`url(#${uid}-ven-fang)`} />
        <path d="M 100 27 C 102 14 94 5 84 2 C 90 11 90 18 85 23 Z" fill={`url(#${uid}-ven-fang)`} />
        <circle cx="74" cy="14" r="9.5" fill={`url(#${uid}-ven-orb)`} stroke="#A3E635" strokeWidth="1.9" />
        <circle cx="71.5" cy="11.5" r="2.5" fill="#F5D0FE" opacity="0.88" />
      </g>

      {/* Glowing toxic acid-green & royal purple mutagen streams surging around the core */}
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-ven-halo)`} strokeWidth="3.6" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#BEF264"
        strokeWidth="2.4"
        strokeDasharray="34 40 14 68"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="55.6"
        fill="none"
        stroke="#A855F7"
        strokeWidth="2"
        strokeDasharray="24 54 12 89"
        strokeLinecap="round"
        opacity="0.92"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Wet acid specular highlights along outer viper plumes */}
      <path d="M 17 56 C 18 40 26 28 38 20" fill="none" stroke="#ECFCCB" strokeWidth="1.7" strokeLinecap="round" opacity="0.78" />
      <path d="M 131 56 C 130 40 122 28 110 20" fill="none" stroke="#ECFCCB" strokeWidth="1.7" strokeLinecap="round" opacity="0.78" />

      {/* Heavy glowing acid-green droplets dripping downward under gravity */}
      <path
        d="M 57 134 C 57 139.5 53.5 144 57 147 C 60.5 144 57 139.5 57 134 Z"
        fill={`url(#${uid}-ven-drop)`}
        className={animated ? 'orias-energy-drip-1' : undefined}
      />
      <path
        d="M 82 132 C 82 138 78.2 143 82 146.5 C 85.8 143 82 138 82 132 Z"
        fill={`url(#${uid}-ven-drop)`}
        className={animated ? 'orias-energy-drip-2' : undefined}
      />
      <path
        d="M 105 123 C 105 128 101.8 132.5 105 135.5 C 108.2 132.5 105 128 105 123 Z"
        fill={`url(#${uid}-ven-drop)`}
        className={animated ? 'orias-energy-drip-3' : undefined}
      />

      {/* Rising toxic corrosive emerald-acid & purple mutagen bubbles */}
      <circle cx="14" cy="48" r="3.6" fill={`url(#${uid}-ven-drop)`} className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="134" cy="46" r="4" fill={`url(#${uid}-ven-orb)`} stroke="#A3E635" strokeWidth="0.9" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="22" cy="100" r="2.8" fill="#84CC16" className={animated ? 'orias-energy-rise-3' : undefined} />
      <circle cx="126" cy="98" r="3" fill="#C084FC" className={animated ? 'orias-energy-rise-1' : undefined} />
    </>
  );
}

export function BlizzardArt({ uid, animated }: FrameArtProps): ReactNode {
  // Pure coordinate snowflakes (NO conflicting CSS transform on translate groups!)
  const flakes = [
    { x: 20, y: 34, r: 8, cls: 'orias-fx-snow-1' },
    { x: 128, y: 36, r: 8, cls: 'orias-fx-snow-2' },
    { x: 16, y: 102, r: 7, cls: 'orias-fx-snow-3' },
    { x: 132, y: 100, r: 7.5, cls: 'orias-fx-snow-1' },
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-blz-ice`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0C4A6E" />
          <stop offset="35%" stopColor="#38BDF8" />
          <stop offset="70%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={`${uid}-blz-spike`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      {/* Massive razor-sharp frostbite icicle crown & crystalline ice spikes around rim */}
      <g>
        <polygon points="74,1 83,22 65,22" fill={`url(#${uid}-blz-spike)`} stroke="#0C4A6E" strokeWidth="1.7" strokeLinejoin="round" />
        <polygon points="55,6 66,24 51,26" fill="#E0F2FE" stroke="#0C4A6E" strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="93,6 97,26 82,24" fill="#E0F2FE" stroke="#0C4A6E" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Left & right frost crystal blades */}
        <polygon points="3,74 22,64 22,84" fill={`url(#${uid}-blz-spike)`} stroke="#0C4A6E" strokeWidth="1.7" strokeLinejoin="round" />
        <polygon points="145,74 126,64 126,84" fill={`url(#${uid}-blz-spike)`} stroke="#0C4A6E" strokeWidth="1.7" strokeLinejoin="round" />
        {/* Hanging icicle daggers at bottom */}
        <polygon points="74,146 82,124 66,124" fill={`url(#${uid}-blz-spike)`} stroke="#0C4A6E" strokeWidth="1.7" strokeLinejoin="round" />
        <polygon points="56,140 65,123 53,121" fill="#BAE6FD" stroke="#0C4A6E" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="92,140 95,121 83,123" fill="#BAE6FD" stroke="#0C4A6E" strokeWidth="1.4" strokeLinejoin="round" />
      </g>

      {/* Dead-center spinning snowdrift lace ring */}
      <g className={animated ? 'orias-avframe-spin' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="63" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" />
      </g>

      <ThickBezel outline="#0C4A6E" strokeUrl={`url(#${uid}-blz-ice)`} innerGleam="#FFFFFF" width={8.2} />

      {/* Howling arctic blizzard frost stream */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeDasharray="34 46"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />

      {/* Sculpted 6-point snowflakes positioned directly via coordinates (NEVER overridden!) */}
      {flakes.map((f, idx) => (
        <g key={idx} className={animated ? f.cls : undefined}>
          <line x1={f.x - f.r} y1={f.y} x2={f.x + f.r} y2={f.y} stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={f.x} y1={f.y - f.r} x2={f.x} y2={f.y + f.r} stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={f.x - f.r * 0.7} y1={f.y - f.r * 0.7} x2={f.x + f.r * 0.7} y2={f.y + f.r * 0.7} stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <line x1={f.x + f.r * 0.7} y1={f.y - f.r * 0.7} x2={f.x - f.r * 0.7} y2={f.y + f.r * 0.7} stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx={f.x} cy={f.y} r="2.2" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1" />
        </g>
      ))}
    </>
  );
}
