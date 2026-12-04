import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function BlizzardBanner({ uid, animated }: BannerArtProps): ReactNode {
  const flakes = [
    { x: 180, y: 90, r: 22 },
    { x: 430, y: 180, r: 16 },
    { x: 690, y: 86, r: 24 },
    { x: 920, y: 155, r: 30 },
    { x: 1090, y: 88, r: 18 },
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-blz-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E3A5F" />
          <stop offset="52%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#F0F9FF" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-blz-bg)`} />
      {/* Rolling snowdrifts */}
      <path d="M0 245 Q300 180 620 235 T1200 215 L1200 320 L0 320 Z" fill="#E0F2FE" opacity="0.75" />
      <path d="M0 278 Q380 230 780 275 T1200 258 L1200 320 L0 320 Z" fill="#FFFFFF" opacity="0.9" />
      {/* Sculpted geometric snowflakes (outer translate + inner twinkle) */}
      {flakes.map((f, idx) => (
        <g key={idx} transform={`translate(${f.x} ${f.y})`}>
          <g className={animated ? (idx % 2 === 0 ? 'orias-avframe-twinkle' : 'orias-avframe-twinkle-alt') : undefined}>
            <line x1={-f.r} y1="0" x2={f.r} y2="0" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1={-f.r} x2="0" y2={f.r} stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
            <line x1={-f.r * 0.7} y1={-f.r * 0.7} x2={f.r * 0.7} y2={f.r * 0.7} stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
            <line x1={f.r * 0.7} y1={-f.r * 0.7} x2={-f.r * 0.7} y2={f.r * 0.7} stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
            <circle r="4.8" fill="#FFFFFF" />
          </g>
        </g>
      ))}
    </>
  );
}
