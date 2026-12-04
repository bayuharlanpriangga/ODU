import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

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
