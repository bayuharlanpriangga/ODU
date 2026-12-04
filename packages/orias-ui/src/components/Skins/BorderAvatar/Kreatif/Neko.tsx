import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function NekoArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-neko`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#431BA8" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${uid}-ear-in`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFE4F1" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>

      {/* Playfully twitching left & right crystal cat ears */}
      <g className={animated ? 'orias-fx-ear-l' : undefined}>
        <path d="M 24 46 L 17 11 C 16.5 7.8 20.2 5.8 23.2 7.5 L 54 24 Z" fill={`url(#${uid}-neko)`} stroke="#1E1148" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 29 38 L 24.5 16 L 46 27 Z" fill={`url(#${uid}-ear-in)`} />
        <circle cx="19" cy="24" r="3" fill="none" stroke="#FFD426" strokeWidth="2.2" />
      </g>

      <g className={animated ? 'orias-fx-ear-r' : undefined}>
        <path d="M 124 46 L 131 11 C 131.5 7.8 127.8 5.8 124.8 7.5 L 94 24 Z" fill={`url(#${uid}-neko)`} stroke="#1E1148" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 119 38 L 123.5 16 L 102 27 Z" fill={`url(#${uid}-ear-in)`} />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-neko)`} width={8} />

      {/* Bold playful whiskers on both sides */}
      <g stroke="#1E1148" strokeWidth="2.6" strokeLinecap="round">
        <line x1="6" y1="68" x2="19" y2="71" />
        <line x1="5" y1="78" x2="19" y2="76" />
        <line x1="142" y1="68" x2="129" y2="71" />
        <line x1="143" y1="78" x2="129" y2="76" />
      </g>

      {/* Cute ice-blue collar bow & swinging pendulum golden jingle bell */}
      <path d="M 74 127 L 57 120 L 60 133 Z M 74 127 L 91 120 L 88 133 Z" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <circle cx="74" cy="133.5" r="7.5" fill="#FFD426" stroke="#1E1148" strokeWidth="1.8" />
        <circle cx="71.6" cy="131" r="2.2" fill="#FFFDF0" />
        <line x1="68" y1="134.8" x2="80" y2="134.8" stroke="#1E1148" strokeWidth="1.4" />
        <circle cx="74" cy="135.8" r="1.8" fill="#1E1148" />
      </g>

      <Star4 cx={74} cy={15} r={6.2} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={128} cy={46} r={4.2} fill="#F9A8D4" stroke="#1E1148" className={animated ? 'orias-fx-ember-2' : undefined} />
    </>
  );
}
