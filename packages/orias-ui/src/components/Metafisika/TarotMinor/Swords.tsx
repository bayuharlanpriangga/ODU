export function SwordsEmblem() {
  return (
    <g>
      {/* Crystal Blade */}
      <path
        d="M 0 -17 L 4 -7 L 2.8 7 L -2.8 7 L -4 -7 Z"
        fill="#E5F4FF"
        stroke="#0A549E"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M 0 -17 L 0 7" stroke="#49A6F2" strokeWidth="1.1" />
      {/* Winged Crossguard */}
      <path
        d="M -10 7 C -5 4 5 4 10 7 C 5 10 -5 10 -10 7 Z"
        fill="#5227CC"
        stroke="#3B1899"
        strokeWidth="1"
      />
      {/* Handle & Citrine Pommel */}
      <rect x="-1.8" y="8" width="3.6" height="6.5" rx="1.2" fill="#7C5AF0" />
      <circle cx="0" cy="15.8" r="2.6" fill="#FFD426" stroke="#5227CC" strokeWidth="0.9" />
    </g>
  );
}

export function SwordsBackdrop() {
  return (
    <path
      d="M32 82 Q90 66 148 82 M32 146 Q90 162 148 146"
      stroke="#93D2FF"
      strokeWidth="1.2"
      strokeDasharray="4 4"
      strokeOpacity="0.6"
      fill="none"
    />
  );
}
