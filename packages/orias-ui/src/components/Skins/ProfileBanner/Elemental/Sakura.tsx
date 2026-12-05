import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

function BannerSakura({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M 0 -3 C -7.5 -12 -9 -22 0 -26 C 9 -22 7.5 -12 0 -3 Z"
          fill="#FCE7F3"
          stroke="#9D174D"
          strokeWidth="1.9"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle r="5.5" fill="#FFD426" stroke="#9D174D" strokeWidth="1.6" />
    </g>
  );
}

export function SakuraBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dusk`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B1278" />
          <stop offset="42%" stopColor="#BE185D" />
          <stop offset="78%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <radialGradient id={`${uid}-moonglow`} cx="70%" cy="44%" r="36%">
          <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#BE185D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-dusk)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-moonglow)`} />

      {/* Warm luminous full dusk moon */}
      <circle cx="842" cy="134" r="78" fill="#FFFDF0" opacity="0.92" />

      {/* Distant misty hills + stylized shrine torii/pagoda silhouette */}
      <path d="M 0 320 L 0 242 Q 280 176 580 245 T 1200 206 L 1200 320 Z" fill="#500724" opacity="0.52" />
      <g fill="#3B0726" opacity="0.78">
        <path d="M 655 210 L 735 210 L 725 198 L 665 198 Z" />
        <rect x="676" y="210" width="8" height="44" />
        <rect x="706" y="210" width="8" height="44" />
        <rect x="668" y="220" width="54" height="6" />
      </g>
      <path d="M 0 320 L 0 278 Q 340 232 690 282 T 1200 252 L 1200 320 Z" fill="#3B0764" opacity="0.72" />

      {/* Dramatic gnarled sakura branches overhanging right & top-left */}
      <path d="M 1200 54 Q 1030 86 905 144 Q 825 178 730 166" fill="none" stroke="#3B0726" strokeWidth="11" strokeLinecap="round" />
      <path d="M 1035 90 Q 975 40 885 30" fill="none" stroke="#3B0726" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 0 42 Q 115 62 215 114" fill="none" stroke="#3B0726" strokeWidth="8.5" strokeLinecap="round" />

      {/* Lush 5-petal sakura blossom clusters */}
      <BannerSakura cx={1124} cy={74} scale={1.32} />
      <BannerSakura cx={1025} cy={96} scale={1.15} />
      <BannerSakura cx={936} cy={42} scale={1.0} />
      <BannerSakura cx={908} cy={146} scale={1.2} />
      <BannerSakura cx={822} cy={172} scale={0.9} />
      <BannerSakura cx={1162} cy={156} scale={0.95} />
      <BannerSakura cx={135} cy={72} scale={0.95} />
      <BannerSakura cx={210} cy={112} scale={0.78} />

      {/* 8 Live tumbling, falling sakura petals drifting across the banner */}
      {[
        [240, 72, 'orias-bn-petal-1'],
        [395, 118, 'orias-bn-petal-2'],
        [545, 58, 'orias-bn-petal-3'],
        [680, 140, 'orias-bn-petal-1'],
        [790, 76, 'orias-bn-petal-2'],
        [485, 185, 'orias-bn-petal-3'],
        [995, 175, 'orias-bn-petal-1'],
        [165, 155, 'orias-bn-petal-2'],
      ].map(([x, y, cls], idx) => (
        <path
          key={idx}
          d={`M ${x} ${y} C ${(x as number) - 10} ${(y as number) - 7} ${(x as number) - 13} ${(y as number) + 8} ${(x as number) - 2} ${(y as number) + 14} C ${(x as number) + 7} ${(y as number) + 12} ${(x as number) + 9} ${(y as number) + 4} ${x} ${y} Z`}
          fill={idx % 2 === 0 ? '#FBCFE8' : '#FCE7F3'}
          stroke="#9D174D"
          strokeWidth="1.5"
          className={animated ? (cls as string) : undefined}
        />
      ))}
    </>
  );
}
