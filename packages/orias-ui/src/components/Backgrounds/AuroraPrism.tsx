import type { BackgroundLayerProps } from './shared';

export function AuroraPrismBg({ uid, animated }: BackgroundLayerProps) {
  return (
    <>
      <div
        className={`absolute -top-24 -left-16 w-[68%] h-[68%] rounded-full blur-3xl ${
          animated ? 'orias-bg-aurora-a' : ''
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 45% 45%, rgba(124,90,240,0.42), rgba(73,166,242,0.22) 52%, transparent 74%)',
        }}
      />
      <div
        className={`absolute -top-12 -right-20 w-[64%] h-[66%] rounded-full blur-3xl ${
          animated ? 'orias-bg-aurora-b' : ''
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 55% 45%, rgba(73,166,242,0.44), rgba(147,210,255,0.26) 50%, transparent 74%)',
        }}
      />
      <div
        className={`absolute -bottom-24 left-[22%] w-[60%] h-[58%] rounded-full blur-3xl ${
          animated ? 'orias-bg-aurora-a' : ''
        }`}
        style={{
          animationDelay: '-3.4s',
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(255,212,38,0.34), rgba(124,90,240,0.18) 56%, transparent 76%)',
        }}
      />
      <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-55">
        <defs>
          <linearGradient id={`${uid}-aur-line`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5227CC" stopOpacity="0" />
            <stop offset="28%" stopColor="#7C5AF0" stopOpacity="0.65" />
            <stop offset="56%" stopColor="#49A6F2" stopOpacity="0.7" />
            <stop offset="82%" stopColor="#FFD426" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFD426" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-40 240 C 240 120, 480 340, 780 190 C 960 100, 1100 220, 1240 150"
          fill="none"
          stroke={`url(#${uid}-aur-line)`}
          strokeWidth="3"
        />
        <path
          d="M-40 370 C 280 260, 560 440, 880 280 C 1030 205, 1140 300, 1240 250"
          fill="none"
          stroke={`url(#${uid}-aur-line)`}
          strokeWidth="2"
          opacity="0.7"
        />
      </svg>
    </>
  );
}
