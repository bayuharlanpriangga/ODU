import { Star4 } from '../shared';

export function WandsEmblem() {
  return (
    <g>
      {/* Magical Flame Tip */}
      <path
        d="M 0 -19 C 5 -13 6 -9 0 -6 C -6 -9 -5 -13 0 -19 Z"
        fill="#FFD426"
        stroke="#D97706"
        strokeWidth="1.1"
      />
      <path
        d="M 0 -15 C 2.3 -11.5 2.5 -9.2 0 -7.6 C -2.5 -9.2 -2.3 -11.5 0 -15 Z"
        fill="#FFFDF0"
      />
      {/* Royal Crystal Wand Shaft */}
      <rect
        x="-2.8"
        y="-6.5"
        width="5.6"
        height="22"
        rx="2.6"
        fill="#5227CC"
        stroke="#3B1899"
        strokeWidth="1.1"
      />
      {/* Sprouting Playful Crystal Leaves */}
      <path
        d="M 2.8 0 C 7 -3 9 -1 6 3 C 4 3 3 1.5 2.8 0 Z"
        fill="#49A6F2"
        stroke="#0A549E"
        strokeWidth="0.8"
      />
      <path
        d="M -2.8 6 C -7 3 -9 5 -6 9 C -4 9 -3 7.5 -2.8 6 Z"
        fill="#FFD426"
        stroke="#A67C00"
        strokeWidth="0.8"
      />
      <circle cx="0" cy="-4.5" r="1.8" fill="#93D2FF" />
    </g>
  );
}

export function WandsBackdrop() {
  return (
    <g opacity="0.55">
      <Star4 cx={36} cy={112} r={4.5} fill="#FFD426" stroke="none" />
      <Star4 cx={144} cy={112} r={4.5} fill="#FFD426" stroke="none" />
    </g>
  );
}
