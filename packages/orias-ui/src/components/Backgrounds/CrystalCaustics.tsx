import type { BackgroundLayerProps } from './shared';

const CAUSTIC_NODES = [
  { cx: 210, cy: 148, c: '#FFFFFF' },
  { cx: 468, cy: 262, c: '#FFD426' },
  { cx: 742, cy: 184, c: '#93D2FF' },
  { cx: 318, cy: 382, c: '#FFD426' },
  { cx: 634, cy: 368, c: '#FFFFFF' },
] as const;

export function CrystalCausticsBg({ uid, isTwilight, animated }: BackgroundLayerProps) {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: isTwilight
            ? 'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(73,166,242,0.28), rgba(82,39,204,0.24) 55%, transparent 82%)'
            : 'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(147,210,255,0.34), rgba(239,234,254,0.35) 55%, transparent 82%)',
        }}
      />
      <svg
        viewBox="0 0 1000 560"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] ${
          animated ? 'orias-bg-caustics-a' : ''
        }`}
      >
        <defs>
          <linearGradient id={`${uid}-caus-a`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#49A6F2" stopOpacity="0.65" />
            <stop offset="52%" stopColor="#93D2FF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#${uid}-caus-a)`} strokeWidth="2.4" strokeLinecap="round">
          <path d="M-20 120 Q 140 30, 260 150 T 520 110 T 790 170 T 1040 90" />
          <path d="M-30 270 Q 120 170, 290 280 T 590 230 T 860 310 T 1040 240" />
          <path d="M-20 430 Q 170 340, 340 440 T 660 390 T 910 470 T 1040 410" />
          <path d="M120 -20 Q 220 130, 140 280 T 210 580" />
          <path d="M440 -20 Q 340 160, 470 300 T 390 580" />
          <path d="M760 -20 Q 870 150, 740 320 T 840 580" />
        </g>
      </svg>
      <svg
        viewBox="0 0 1000 560"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] ${
          animated ? 'orias-bg-caustics-b' : ''
        }`}
      >
        <defs>
          <linearGradient id={`${uid}-caus-b`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD426" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#7C5AF0" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#49A6F2" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#${uid}-caus-b)`} strokeWidth="1.9" strokeLinecap="round">
          <path d="M-20 190 Q 180 280, 360 170 T 680 230 T 1040 160" />
          <path d="M-20 350 Q 160 440, 390 330 T 720 400 T 1040 340" />
          <path d="M260 -20 Q 180 170, 310 310 T 240 580" />
          <path d="M610 -20 Q 700 180, 560 340 T 650 580" />
        </g>
        {CAUSTIC_NODES.map((n, i) => (
          <circle key={i} cx={n.cx} cy={n.cy} r="5.5" fill={n.c} opacity="0.72" />
        ))}
      </svg>
    </>
  );
}
