import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

export function CrimsonArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-crm-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="3.6" />
        </filter>
        <linearGradient id={`${uid}-crm-whip`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2A0308" />
          <stop offset="38%" stopColor="#991B1B" />
          <stop offset="76%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
        <linearGradient id={`${uid}-crm-dark`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#7F1D1D" />
          <stop offset="60%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#450A0A" />
        </linearGradient>
        <radialGradient id={`${uid}-crm-drop`} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FECACA" />
          <stop offset="38%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#3B040A" />
        </radialGradient>
      </defs>

      {/* Biological lub-dub arterial heartbeat glow pulse (NO uniform spinning!) */}
      <circle
        cx="74"
        cy="74"
        r="54.5"
        fill="none"
        stroke="#B91C1C"
        strokeWidth="11"
        opacity="0.68"
        filter={`url(#${uid}-crm-bloom)`}
        className={animated ? 'orias-energy-heartbeat' : undefined}
      />

      {/* Dramatic asymmetric diagonal liquid-blood whip-splash sweeping bottom-left -> top-right */}
      <g>
        {/* Main pressurized arterial splash wave arcing up the left & whipping past top-right */}
        <path
          d="M 88 126 C 46 135 10 105 9 64 C 8 36 28 14 58 11 C 79 9 102 15 121 26 C 129 22 136 16 141 10 C 136 24 128 34 119 41 C 102 25 81 19 59 22 C 34 26 19 46 21 71 C 23 99 48 121 78 122 C 83 122 86 124 88 126 Z"
          fill={`url(#${uid}-crm-whip)`}
        />
        {/* Counter-splash wave surging up lower-right flank */}
        <path
          d="M 122 52 C 138 72 136 104 114 121 C 103 129 88 133 74 132 C 88 126 104 118 114 104 C 124 89 126 70 122 52 Z"
          fill={`url(#${uid}-crm-dark)`}
        />
        {/* Crisp wet liquid specular highlight gliding along the whipped splash crest */}
        <path
          d="M 19 58 C 20 35 38 19 64 16 C 84 14 104 20 118 29"
          fill="none"
          stroke="#FECACA"
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M 24 98 C 36 116 56 126 78 126"
          fill="none"
          stroke="#FCA5A5"
          strokeWidth="1.7"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      {/* Deep coagulated arterial core rim & surging bloodline pulse */}
      <circle cx="74" cy="74" r="51.4" fill="none" stroke="#450A0A" strokeWidth="3.2" />
      <circle
        cx="74"
        cy="74"
        r="51.4"
        fill="none"
        stroke="#EF4444"
        strokeWidth="2.2"
        strokeDasharray="32 48 14 74"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream' : undefined}
      />

      {/* Mid-air flung liquid blood splatter droplets off the upper-right whip & lower-left splash */}
      <g className={animated ? 'orias-energy-heartbeat' : undefined}>
        <circle cx="136" cy="24" r="3.6" fill={`url(#${uid}-crm-drop)`} />
        <circle cx="143" cy="34" r="2.2" fill="#DC2626" />
        <circle cx="127" cy="11" r="2.4" fill="#EF4444" />
        <circle cx="11" cy="36" r="2.8" fill={`url(#${uid}-crm-drop)`} />
        <circle cx="6" cy="48" r="1.9" fill="#991B1B" />
        <circle cx="137" cy="96" r="2.5" fill={`url(#${uid}-crm-drop)`} />
      </g>

      {/* Heavy arterial blood threads stretching & dripping downward under gravity */}
      <path d="M 52 123 C 51 129 52 133 54 134 C 56 133 56 128 55 123 Z" fill="#7F1D1D" />
      <path d="M 74 125 C 73 132 73.5 137 76 138 C 78.5 137 78 131 77 125 Z" fill="#991B1B" />
      <path
        d="M 54 128 C 54 134 50.5 139 54 142.5 C 57.5 139 54 134 54 128 Z"
        fill={`url(#${uid}-crm-drop)`}
        className={animated ? 'orias-energy-drip-1' : undefined}
      />
      <path
        d="M 76 131 C 76 137.5 72 143.5 76 147 C 80 143.5 76 137.5 76 131 Z"
        fill={`url(#${uid}-crm-drop)`}
        className={animated ? 'orias-energy-drip-2' : undefined}
      />
      <path
        d="M 100 122 C 100 128 96.8 133 100 136 C 103.2 133 100 128 100 122 Z"
        fill={`url(#${uid}-crm-drop)`}
        className={animated ? 'orias-energy-drip-3' : undefined}
      />
    </>
  );
}
