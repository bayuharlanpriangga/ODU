/** Clean inline SVG portrait data URL so previews work offline with zero external image deps */
export const ORIAS_SAMPLE_PORTRAIT =
  `data:image/svg+xml;utf8,` +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#EDE7FF"/>
          <stop offset="55%" stop-color="#DFF1FF"/>
          <stop offset="100%" stop-color="#FFF7D1"/>
        </linearGradient>
        <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#431BA8"/>
          <stop offset="100%" stop-color="#221445"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#bg)"/>
      <circle cx="60" cy="112" r="36" fill="#5227CC"/>
      <path d="M40 94 Q60 105 80 94 L84 120 L36 120 Z" fill="#93D2FF"/>
      <circle cx="60" cy="56" r="28" fill="url(#hair)"/>
      <circle cx="60" cy="60" r="21" fill="#FFF1E6"/>
      <path d="M38 56 Q44 32 62 34 Q82 34 83 58 Q74 44 60 46 Q46 47 38 56 Z" fill="url(#hair)"/>
      <circle cx="52" cy="61" r="2.7" fill="#1A1429"/>
      <circle cx="68" cy="61" r="2.7" fill="#1A1429"/>
      <circle cx="53" cy="60" r="0.9" fill="#FFFFFF"/>
      <circle cx="69" cy="60" r="0.9" fill="#FFFFFF"/>
      <ellipse cx="46.5" cy="66" rx="3.4" ry="1.8" fill="#FDA4AF" opacity="0.7"/>
      <ellipse cx="73.5" cy="66" rx="3.4" ry="1.8" fill="#FDA4AF" opacity="0.7"/>
      <path d="M55 70 Q60 74.5 65 70" fill="none" stroke="#1A1429" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M60 27 L62 32 L67 34 L62 36 L60 41 L58 36 L53 34 L58 32 Z" fill="#FFD426"/>
    </svg>`
  );
