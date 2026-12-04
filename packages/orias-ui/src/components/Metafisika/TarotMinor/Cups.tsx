export function CupsEmblem() {
  return (
    <g>
      {/* Floating Starlight Droplet */}
      <path d="M 0 -16 C 3 -12 3.5 -10 0 -8 C -3.5 -10 -3 -12 0 -16 Z" fill="#93D2FF" />
      {/* Chalice Bowl */}
      <path
        d="M -10 -7 H 10 C 10 2 5.5 6.5 0 6.5 C -5.5 6.5 -10 2 -10 -7 Z"
        fill="#93D2FF"
        stroke="#5227CC"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M -7 -5 H 7 C 6.5 -0.5 3.5 2.5 0 2.5 C -3.5 2.5 -6.5 -0.5 -7 -5 Z"
        fill="#E5F4FF"
      />
      {/* Stem & Base */}
      <rect x="-2" y="6.5" width="4" height="6.5" fill="#7C5AF0" />
      <path
        d="M -7.5 14.5 C -4 11.8 4 11.8 7.5 14.5 Z"
        fill="#FFD426"
        stroke="#5227CC"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-1.5" r="2" fill="#FFD426" />
    </g>
  );
}

export function CupsBackdrop() {
  return (
    <path
      d="M32 162 Q60 150 90 162 T148 162"
      stroke="#93D2FF"
      strokeWidth="1.5"
      strokeOpacity="0.65"
      fill="none"
    />
  );
}
