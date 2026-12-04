import { StarSpark, type IconGlyphFn } from './types';

/** 14 Media icons — Iconic Orias Broken-Line (Idle) -> Solid-Cutout + Bespoke Motion (Active) */
export const MEDIA_ICONS: Record<string, IconGlyphFn> = {
  image: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M5.4 17.6L10 12.6L13.4 15.8L16.2 13.2L19.6 17.6" stroke="black" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.2" y="4" width="17.6" height="16" rx="4.2" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-slide-up" cx="8.6" cy="8.8" r="1.9" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.4 11.4V15.8C20.4 18 18.6 19.8 16.4 19.8H7.6C5.4 19.8 3.6 18 3.6 15.8V8.2C3.6 6 5.4 4.2 7.6 4.2H16.4C18.2 4.2 19.7 5.3 20.2 7" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="8.6" cy="9" r="1.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M5.4 18L10.2 13L13.4 16L16.4 13.2L19.4 17" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  video: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="2.8" y="6" width="13.2" height="12" rx="3.6" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-slide-right" d="M16.8 10.2L20.4 7.8C21 7.4 21.6 7.8 21.6 8.5V15.5C21.6 16.2 21 16.6 20.4 16.2L16.8 13.8V10.2Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M15.8 10.8V14.4C15.8 16.3 14.3 17.8 12.4 17.8H6.4C4.5 17.8 3 16.3 3 14.4V9.6C3 7.7 4.5 6.2 6.4 6.2H12.4C13.9 6.2 15.1 7.1 15.6 8.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M16 10.2L20.4 7.6V16.4L16 13.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  music: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-home-lift">
              <path d="M9.6 16.6V6.2L19.4 4.2V14.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <circle cx="7.4" cy="17.2" r="3.1" fill={`url(#${gradSolidId})`} />
              <circle className="orias-ico-pop-badge" cx="17.2" cy="15.2" r="3.1" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M9.8 16.8V6.2L19.2 4.2V14.8" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="7.4" cy="17.2" r="2.6" stroke={p.accent} strokeWidth={sw} />
              <circle cx="16.8" cy="15.2" r="2.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  play: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-slide-right">
              <path d="M6.6 5.2C6.6 3.8 8.1 3 9.3 3.7L19.6 10.5C20.7 11.2 20.7 12.8 19.6 13.5L9.3 20.3C8.1 21 6.6 20.2 6.6 18.8V5.2Z" fill={`url(#${gradSolidId})`} />
              <circle cx="10.4" cy="12" r="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M16.8 14.6L9.4 19.4C8.2 20.2 6.8 19.3 6.8 17.9V6.1C6.8 4.7 8.2 3.8 9.4 4.6L19.2 10.9C20.1 11.5 20.1 12.5 19.2 13.1" stroke={p.stroke} strokeWidth={sw} />
              <line x1="10.2" y1="9.6" x2="10.2" y2="14.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  pause: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-bar-grow" x="5.4" y="4" width="5" height="16" rx="2.4" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-bar-grow" style={{ animationDelay: '90ms' }} x="13.6" y="4" width="5" height="16" rx="2.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="5.6" y="4.4" width="4.6" height="15.2" rx="2.2" stroke={p.stroke} strokeWidth={sw} />
              <rect x="13.8" y="4.4" width="4.6" height="15.2" rx="2.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  mic: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-home-lift" x="8.2" y="3" width="7.6" height="11.6" rx="3.8" fill={`url(#${gradSolidId})`} />
              <path d="M5.4 11.4C5.4 15 8.3 17.8 12 17.8C15.7 17.8 18.6 15 18.6 11.4M12 17.8V21M8.8 21H15.2" stroke={p.solidAccent} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="8.6" y="3.4" width="6.8" height="11" rx="3.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M5.6 11.6C5.6 15.1 8.5 17.8 12 17.8C15.5 17.8 18.4 15.1 18.4 11.6M12 17.8V20.8M9 20.8H15" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  volume: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M11.6 5.2L7.2 8.8H4.6C3.7 8.8 3 9.5 3 10.4V13.6C3 14.5 3.7 15.2 4.6 15.2H7.2L11.6 18.8C12.4 19.4 13.6 18.8 13.6 17.8V6.2C13.6 5.2 12.4 4.6 11.6 5.2Z" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-wave-pulse" d="M16.4 9.2C17.6 10.6 17.6 13.4 16.4 14.8" stroke={p.solidAccent} strokeWidth={2.2} />
              <path className="orias-ico-wave-pulse" style={{ animationDelay: '90ms' }} d="M19.2 6.8C21.4 9.6 21.4 14.4 19.2 17.2" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M13.2 8.6V6.2C13.2 5.4 12.3 5 11.7 5.5L7.4 9H4.8C4 9 3.4 9.6 3.4 10.4V13.6C3.4 14.4 4 15 4.8 15H7.4L11.7 18.5C12.3 19 13.2 18.6 13.2 17.8V14.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M16.2 9.4C17.3 10.7 17.3 13.3 16.2 14.6M19 7C21 9.6 21 14.4 19 17" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'volume-mute': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M11.6 5.2L7.2 8.8H4.6C3.7 8.8 3 9.5 3 10.4V13.6C3 14.5 3.7 15.2 4.6 15.2H7.2L11.6 18.8C12.4 19.4 13.6 18.8 13.6 17.8V6.2C13.6 5.2 12.4 4.6 11.6 5.2Z" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-grid-diamond" d="M16.2 9.4L21 14.2M21 9.4L16.2 14.2" stroke={p.solidAccent} strokeWidth={2.3} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M13.2 8.6V6.2C13.2 5.4 12.3 5 11.7 5.5L7.4 9H4.8C4 9 3.4 9.6 3.4 10.4V13.6C3.4 14.4 4 15 4.8 15H7.4L11.7 18.5C12.3 19 13.2 18.6 13.2 17.8V14.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M16.4 9.6L20.6 13.8M20.6 9.6L16.4 13.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  camera: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="12" cy="13" r="3.6" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-solid-in"
                d="M7.8 6.8L9 4.8C9.4 4.1 10.1 3.8 10.9 3.8H13.1C13.9 3.8 14.6 4.1 15 4.8L16.2 6.8H17.6C19.4 6.8 20.8 8.2 20.8 10V16.8C20.8 18.6 19.4 20 17.6 20H6.4C4.6 20 3.2 18.6 3.2 16.8V10C3.2 8.2 4.6 6.8 6.4 6.8H7.8Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle className="orias-ico-pop-badge" cx="12" cy="13" r="2.1" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.4 12.6V16.6C20.4 18.4 19 19.8 17.2 19.8H6.8C5 19.8 3.6 18.4 3.6 16.6V10.2C3.6 8.4 5 7 6.8 7H8.2L9.4 4.8C9.8 4.2 10.4 3.8 11.1 3.8H12.9C13.6 3.8 14.2 4.2 14.6 4.8L15.8 7H17.2C18.6 7 19.8 7.9 20.2 9.2" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="13.2" r="3.1" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  headphones: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path d="M4.2 13.6V11.8C4.2 7.4 7.7 3.8 12 3.8C16.3 3.8 19.8 7.4 19.8 11.8V13.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <rect className="orias-ico-slide-right" x="3" y="12.2" width="4.4" height="7.6" rx="2.2" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-slide-left" x="16.6" y="12.2" width="4.4" height="7.6" rx="2.2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M4.4 13.8V11.8C4.4 7.5 7.8 4 12 4C16.2 4 19.6 7.5 19.6 11.8V13.8" stroke={p.stroke} strokeWidth={sw} />
              <rect x="3.4" y="12.6" width="3.8" height="6.8" rx="1.9" stroke={p.accent} strokeWidth={sw} />
              <rect x="16.8" y="12.6" width="3.8" height="6.8" rx="1.9" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'file-text': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M8 12.2H16M8 15.8H13.4" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M5 6.4C5 4.6 6.4 3.2 8.2 3.2H13.4L19 8.8V17.6C19 19.4 17.6 20.8 15.8 20.8H8.2C6.4 20.8 5 19.4 5 17.6V6.4Z" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-pop-badge" d="M13.4 3.2V7.2C13.4 8.1 14.1 8.8 15 8.8H19L13.4 3.2Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M18.8 11.4V17.4C18.8 19.1 17.5 20.4 15.8 20.4H8.2C6.5 20.4 5.2 19.1 5.2 17.4V6.6C5.2 4.9 6.5 3.6 8.2 3.6H13.2L18.8 9" stroke={p.stroke} strokeWidth={sw} />
              <path d="M13.2 3.8V8.8H18.4" stroke={p.accent} strokeWidth={sw} />
              <path d="M8.6 13H15.4M8.6 16.4H13" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  palette: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="8" cy="10.4" r="1.35" fill="black" />
              <circle cx="11.6" cy="7.4" r="1.35" fill="black" />
              <circle cx="15.8" cy="9.4" r="1.35" fill="black" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <path
                d="M12 3.2C7 3.2 3.2 7.1 3.2 12C3.2 16.9 7.1 20.8 12 20.8C13.4 20.8 14.4 19.8 14.4 18.6C14.4 18 14.2 17.5 13.8 17.1C13.5 16.7 13.3 16.3 13.3 15.8C13.3 14.8 14.1 14 15.1 14H17C19.2 14 20.8 12.2 20.8 10C20.8 6.1 16.9 3.2 12 3.2Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle className="orias-ico-pop-badge" cx="15.8" cy="9.4" r="1.35" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 11.4C19.2 12.9 18 13.8 16.4 13.8H14.8C13.8 13.8 13 14.6 13 15.6C13 16.1 13.2 16.6 13.5 17C13.9 17.4 14.1 17.9 14.1 18.5C14.1 19.6 13.2 20.4 12 20.4C7.4 20.4 3.6 16.6 3.6 12C3.6 7.4 7.4 3.6 12 3.6C16.1 3.6 19.6 6.1 20.3 9.4" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="8" cy="10.4" r="1.15" fill={p.accent} stroke="none" />
              <circle cx="11.6" cy="7.6" r="1.15" fill={p.accent} stroke="none" />
              <circle cx="15.6" cy="9.4" r="1.15" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  paperclip: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-slide-down">
              <path d="M19.4 10.6L11.2 18.8C9.2 20.8 6 20.8 4 18.8C2 16.8 2 13.6 4 11.6L12.6 3C14 1.6 16.2 1.6 17.6 3C19 4.4 19 6.6 17.6 8L9.6 16C8.8 16.8 7.6 16.8 6.8 16C6 15.2 6 14 6.8 13.2L13.8 6.2" stroke={`url(#${gradSolidId})`} strokeWidth={2.35} />
              <circle className="orias-ico-pop-badge" cx="14.2" cy="5.8" r="1.6" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M18.8 10.8L11.2 18.4C9.4 20.2 6.4 20.2 4.6 18.4C2.8 16.6 2.8 13.6 4.6 11.8L12.6 3.8C13.9 2.5 16 2.5 17.3 3.8C18.6 5.1 18.6 7.2 17.3 8.5L9.8 16C9.1 16.7 8 16.7 7.3 16C6.6 15.3 6.6 14.2 7.3 13.5L13.6 7.2" stroke={p.stroke} strokeWidth={sw} />
              <line x1="9.6" y1="11.2" x2="13.6" y2="7.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  scissors: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <circle cx="6.4" cy="6.8" r="3" fill={`url(#${gradSolidId})`} />
              <circle cx="6.4" cy="17.2" r="3" fill={p.solidAccent} />
              <path d="M8.8 8.4L19.6 16.8M8.8 15.6L19.6 7.2" stroke={`url(#${gradSolidId})`} strokeWidth={2.3} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="6.6" cy="7" r="2.6" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="6.6" cy="17" r="2.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M8.8 8.6L19.4 16.6M8.8 15.4L19.4 7.4" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  /* ==================== 2. TYPE-GLYPH (Tipografi) ==================== */
  'type-glyph': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-book-open" x="3.4" y="4" width="17.2" height="3.8" rx="1.9" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-slide-down" x="10.1" y="7.4" width="3.8" height="12.6" rx="1.9" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-pop-badge" x="7.8" y="17.6" width="8.4" height="2.8" rx="1.4" fill={p.solidAccent} />
              <StarSpark cx={19.4} cy={17.6} r={2.2} color={p.solidAccent} className="orias-ico-pop-badge" style={{ animationDelay: '100ms' }} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M4.6 7.4V5.8C4.6 4.9 5.3 4.2 6.2 4.2H17.8C18.7 4.2 19.4 4.9 19.4 5.8V7.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12" y1="4.4" x2="12" y2="19.6" stroke={p.accent} strokeWidth={sw + 0.1} />
              <line x1="8.6" y1="19.8" x2="15.4" y2="19.8" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="19" cy="18.2" r="1.1" fill={p.accent} stroke="none" />
            </g>
          ),
        },


  /* ==================== 3. SHAPES (Ikon / Geometri) ==================== */
  shapes: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-home-lift" d="M7.6 3.4L11.8 10.6H3.4L7.6 3.4Z" fill={`url(#${gradSolidId})`} />
              <circle className="orias-ico-solid-in" style={{ animationDelay: '50ms' }} cx="16.8" cy="7.4" r="3.8" fill={`url(#${gradSolidId})`} opacity={0.82} />
              <rect className="orias-ico-solid-in" style={{ animationDelay: '90ms' }} x="3.8" y="13.2" width="7.4" height="7.4" rx="2.4" fill={`url(#${gradSolidId})`} opacity={0.88} />
              <StarSpark cx={16.8} cy={16.8} r={4.2} color={p.solidAccent} className="orias-ico-spark-bloom" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M7.6 3.8L11.4 10.4H3.8L7.6 3.8Z" stroke={p.stroke} strokeWidth={sw} />
              <path d="M20.2 6.2A3.6 3.6 0 1 1 17.6 3.8" stroke={p.accent} strokeWidth={sw} />
              <rect x="4" y="13.4" width="7" height="7" rx="2.2" stroke={p.stroke} strokeWidth={sw} />
              <StarSpark cx={16.8} cy={16.8} r={3.2} color={p.accent} />
            </g>
          ),
        },


  /* ==================== 4. WALLPAPER (Background Kanvas) ==================== */
  wallpaper: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M3.6 15.2C6.8 12.6 10.2 12.6 12.8 14.4C15.4 16.2 18.2 15.8 20.4 13.8" stroke="black" strokeWidth="1.9" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="2.8" y="4" width="18.4" height="16" rx="4.4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <StarSpark cx={8.2} cy={8.6} r={2.4} color={p.solidAccent} className="orias-ico-spark-bloom" />
              <circle className="orias-ico-pop-badge" style={{ animationDelay: '90ms' }} cx="15.8" cy="8.2" r="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.8 11.4V15.6C20.8 17.9 19 19.6 16.8 19.6H7.2C5 19.6 3.2 17.9 3.2 15.6V8.4C3.2 6.1 5 4.4 7.2 4.4H16.8C18.5 4.4 20 5.4 20.5 7" stroke={p.stroke} strokeWidth={sw} />
              <path d="M4.2 15.4C7.2 12.8 10.2 12.8 12.8 14.6C15.4 16.3 17.9 15.9 20 14" stroke={p.accent} strokeWidth={sw} />
              <StarSpark cx={8.4} cy={8.8} r={2.1} color={p.accent} />
            </g>
          ),
        },


  /* ==================== 6. CARDS-STACK (Kartu Bertumpuk) ==================== */
  'cards-stack': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M7.4 13.4H14.6M7.4 16.4H11.8" stroke="black" strokeWidth="1.7" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              {/* Back card fanning out diagonally like a crisp deck */}
              <rect
                className="orias-ico-wallet-card"
                x="6.2"
                y="3.8"
                width="14.2"
                height="11.2"
                rx="3.2"
                fill={p.solidAccent}
              />
              <rect
                className="orias-ico-solid-in"
                x="3.4"
                y="8.4"
                width="15.2"
                height="11.8"
                rx="3.6"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M7 8.4V6.6C7 5.2 8.1 4 9.6 4H17.8C19.3 4 20.4 5.2 20.4 6.6V13.2C20.4 14.5 19.5 15.6 18.2 15.8" stroke={p.accent} strokeWidth={sw} />
              <path d="M18.4 12.8V16.8C18.4 18.5 17 19.8 15.4 19.8H6.6C5 19.8 3.6 18.5 3.6 16.8V11.6C3.6 10 5 8.6 6.6 8.6H15.4C16.7 8.6 17.8 9.4 18.2 10.6" stroke={p.stroke} strokeWidth={sw} />
              <line x1="7.2" y1="14.4" x2="13.4" y2="14.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

};
