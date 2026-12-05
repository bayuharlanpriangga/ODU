import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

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
