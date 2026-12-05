import { StarSpark, type IconGlyphFn } from './types';

/** 16 Sistem icons — Iconic Orias Broken-Line (Idle) -> Solid-Cutout + Bespoke Motion (Active) */
export const SISTEM_ICONS: Record<string, IconGlyphFn> = {
  code: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-slide-left" d="M8.2 7.2L3.4 12L8.2 16.8" stroke={`url(#${gradSolidId})`} strokeWidth={2.5} />
              <path className="orias-ico-slide-right" d="M15.8 7.2L20.6 12L15.8 16.8" stroke={`url(#${gradSolidId})`} strokeWidth={2.5} />
              <line className="orias-ico-line-draw" x1="13.6" y1="5.2" x2="10.4" y2="18.8" stroke={p.solidAccent} strokeWidth={2.3} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M8.2 7.4L3.8 12L8.2 16.6M15.8 7.4L20.2 12L15.8 16.6" stroke={p.stroke} strokeWidth={sw} />
              <line x1="13.6" y1="5.6" x2="10.4" y2="18.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  terminal: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M7.6 9.6L10.8 12.2L7.6 14.8" stroke="black" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3" y="4.2" width="18" height="15.6" rx="4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <line className="orias-ico-pop-badge" x1="12.6" y1="15.2" x2="16.8" y2="15.2" stroke={p.solidAccent} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.6 11.4V15.8C20.6 18 18.8 19.6 16.6 19.6H7.4C5.2 19.6 3.4 18 3.4 15.8V8.2C3.4 6 5.2 4.4 7.4 4.4H16.6C18.3 4.4 19.8 5.4 20.3 6.9" stroke={p.stroke} strokeWidth={sw} />
              <path d="M7.6 9.8L10.6 12.2L7.6 14.6" stroke={p.accent} strokeWidth={sw} />
              <line x1="12.6" y1="15" x2="16.6" y2="15" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  database: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-slide-up" d="M4.6 14.2V17.4C4.6 19 7.9 20.4 12 20.4C16.1 20.4 19.4 19 19.4 17.4V14.2C19.4 15.8 16.1 17.2 12 17.2C7.9 17.2 4.6 15.8 4.6 14.2Z" fill={`url(#${gradSolidId})`} opacity={0.78} />
              <path className="orias-ico-slide-up" style={{ animationDelay: '70ms' }} d="M4.6 9.6V12.6C4.6 14.2 7.9 15.6 12 15.6C16.1 15.6 19.4 14.2 19.4 12.6V9.6C19.4 11.2 16.1 12.6 12 12.6C7.9 12.6 4.6 11.2 4.6 9.6Z" fill={`url(#${gradSolidId})`} />
              <ellipse className="orias-ico-solid-in" cx="12" cy="6.6" rx="7.4" ry="2.9" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <ellipse cx="12" cy="6.6" rx="7.4" ry="2.8" stroke={p.accent} strokeWidth={sw} />
              <path d="M4.6 6.6V17.2C4.6 18.8 7.9 20 12 20C16.1 20 19.4 18.8 19.4 17.2V9.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M4.6 12C4.6 13.6 7.9 14.8 12 14.8C16.1 14.8 19.4 13.6 19.4 12" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  cloud: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-home-lift"
                d="M7 19.4H17.4C19.8 19.4 21.4 17.6 21.4 15.3C21.4 13.2 19.9 11.5 17.9 11.2C17.3 7.8 14.5 5.4 11 5.4C7.9 5.4 5.3 7.5 4.6 10.4C3.3 11 2.6 12.4 2.6 14C2.6 17 4.5 19.4 7 19.4Z"
                fill={`url(#${gradSolidId})`}
              />
              <StarSpark cx={17.8} cy={6.2} r={2.2} color={p.solidAccent} className="orias-ico-pop-badge" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M18.4 11.6C19.9 12.1 21 13.5 21 15.2C21 17.4 19.4 19 17.2 19H7.2C4.8 19 3 17 3 14.4C3 12.6 3.9 11 5.4 10.4C6.1 7.6 8.5 5.6 11.4 5.6C13.9 5.6 16.1 7.1 17.1 9.2" stroke={p.stroke} strokeWidth={sw} />
              <StarSpark cx={18.2} cy={6.2} r={1.8} color={p.accent} />
            </g>
          ),
        },

  settings: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="12" cy="12" r="3.4" fill="black" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-spin-snap">
              <path
                d="M10.4 3.2H13.6L14.2 5.4C14.8 5.6 15.4 5.9 16 6.2L18 5L20.2 7.2L19 9.2C19.3 9.8 19.6 10.4 19.8 11L22 11.6V14.8L19.8 15.4C19.6 16 19.3 16.6 19 17.2L20.2 19.2L18 21.4L16 20.2C15.4 20.5 14.8 20.8 14.2 21L13.6 23.2H10.4L9.8 21C9.2 20.8 8.6 20.5 8 20.2L6 21.4L3.8 19.2L5 17.2C4.7 16.6 4.4 16 4.2 15.4L2 14.8V11.6L4.2 11C4.4 10.4 4.7 9.8 5 9.2L3.8 7.2L6 5L8 6.2C8.6 5.9 9.2 5.6 9.8 5.4L10.4 3.2Z"
                transform="scale(0.88) translate(1.6 0.4)"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle cx="12" cy="12" r="2.1" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="12" cy="12" r="3" stroke={p.accent} strokeWidth={sw} />
              <path d="M19.4 14.2L20.8 13.4V10.6L19.4 9.8C19.1 9 18.7 8.3 18.2 7.7L18.8 6.2L16.8 4.4L15.4 5.2C14.7 4.8 13.9 4.5 13.1 4.4L12.6 3H10.2L9.7 4.4C8.9 4.6 8.2 4.9 7.6 5.4L6.2 4.6L4.4 6.6L5.2 8C4.8 8.7 4.5 9.5 4.4 10.3L3 10.8V13.2L4.4 13.7C4.6 14.5 4.9 15.2 5.4 15.8L4.6 17.2L6.6 19L8 18.2C8.7 18.6 9.5 18.9 10.3 19L10.8 20.4H13.2L13.7 19C14.5 18.8 15.2 18.5 15.8 18" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  laptop: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-home-lift" x="4.6" y="4.6" width="14.8" height="10.4" rx="2.6" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-solid-in" x="2.4" y="16.4" width="19.2" height="2.8" rx="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.2 11.4V15H4.8V7C4.8 5.7 5.8 4.8 7 4.8H17C18.1 4.8 19 5.6 19.2 6.7" stroke={p.stroke} strokeWidth={sw} />
              <line x1="2.8" y1="18.2" x2="21.2" y2="18.2" stroke={p.accent} strokeWidth={sw + 0.3} />
            </g>
          ),
        },

  smartphone: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="9.8" y1="5.8" x2="14.2" y2="5.8" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <rect x="6.4" y="2.8" width="11.2" height="18.4" rx="3.2" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="12" cy="17.8" r="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M17.2 9.4V18C17.2 19.6 15.9 20.8 14.4 20.8H9.6C8.1 20.8 6.8 19.6 6.8 18V6C6.8 4.4 8.1 3.2 9.6 3.2H14.4C15.7 3.2 16.8 4.1 17.1 5.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="10.2" y1="17.6" x2="13.8" y2="17.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  server: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-slide-down" x="3.2" y="4" width="17.6" height="6.8" rx="2.6" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-slide-up" x="3.2" y="13.2" width="17.6" height="6.8" rx="2.6" fill={`url(#${gradSolidId})`} opacity={0.84} />
              <circle className="orias-ico-pop-badge" cx="7.4" cy="7.4" r="1.35" fill={p.solidAccent} />
              <circle className="orias-ico-pop-badge" style={{ animationDelay: '90ms' }} cx="7.4" cy="16.6" r="1.35" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="3.6" y="4.4" width="16.8" height="6.2" rx="2.4" stroke={p.stroke} strokeWidth={sw} />
              <rect x="3.6" y="13.4" width="16.8" height="6.2" rx="2.4" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="7.4" cy="7.5" r="1.1" fill={p.accent} stroke="none" />
              <circle cx="7.4" cy="16.5" r="1.1" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  bug: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <path d="M9.4 4.4L10.6 6.8M14.6 4.4L13.4 6.8M4 10.6H6.8M17.2 10.6H20M4.4 15.6H6.8M17.2 15.6H19.6" stroke={p.solidAccent} strokeWidth={2.1} />
              <rect x="7" y="6.8" width="10" height="13.4" rx="5" fill={`url(#${gradSolidId})`} />
              <line x1="12" y1="9.6" x2="12" y2="19.8" stroke={p.solidAccent} strokeWidth={1.6} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="7.4" y="7" width="9.2" height="12.8" rx="4.6" stroke={p.stroke} strokeWidth={sw} />
              <path d="M9.6 4.4L10.6 6.8M14.4 4.4L13.4 6.8M4.2 11H7.2M16.8 11H19.8M4.6 15.8H7.2M16.8 15.8H19.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  command: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-spin-snap">
              <rect x="9" y="9" width="6" height="6" fill={p.solidAccent} />
              <path d="M9 9V6.5C9 5.1 7.9 4 6.5 4C5.1 4 4 5.1 4 6.5C4 7.9 5.1 9 6.5 9H9ZM15 9V6.5C15 5.1 16.1 4 17.5 4C18.9 4 20 5.1 20 6.5C20 7.9 18.9 9 17.5 9H15ZM9 15V17.5C9 18.9 7.9 20 6.5 20C5.1 20 4 18.9 4 17.5C4 16.1 5.1 15 6.5 15H9ZM15 15V17.5C15 18.9 16.1 20 17.5 20C18.9 20 20 18.9 20 17.5C20 16.1 18.9 15 17.5 15H15Z" stroke={`url(#${gradSolidId})`} strokeWidth={2.3} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="9" y="9" width="6" height="6" stroke={p.accent} strokeWidth={sw} />
              <path d="M9 9V6.5C9 5.1 7.9 4 6.5 4C5.1 4 4 5.1 4 6.5C4 7.9 5.1 9 6.5 9H9ZM15 9V6.5C15 5.1 16.1 4 17.5 4C18.9 4 20 5.1 20 6.5C20 7.9 18.9 9 17.5 9H15ZM9 15V17.5C9 18.9 7.9 20 6.5 20C5.1 20 4 18.9 4 17.5C4 16.1 5.1 15 6.5 15H9ZM15 15V17.5C15 18.9 16.1 20 17.5 20C18.9 20 20 18.9 20 17.5C20 16.1 18.9 15 17.5 15H15Z" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  pin: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-slide-down">
              <path d="M13.6 3.6L20.4 10.4L18.4 12.4L17 11.6L13.2 15.4L14 17.6L12.2 19.4L4.6 11.8L6.4 10L8.6 10.8L12.4 7L11.6 5.6L13.6 3.6Z" fill={`url(#${gradSolidId})`} />
              <line x1="8.4" y1="15.6" x2="4" y2="20" stroke={p.solidAccent} strokeWidth={2.5} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M13.8 4L20 10.2L18.2 12L16.8 11.2L13 15L13.8 17.2L12.2 18.8L5.2 11.8L6.8 10.2L9 11L12.8 7.2L12 5.8L13.8 4Z" stroke={p.stroke} strokeWidth={sw} />
              <line x1="8.6" y1="15.4" x2="4.2" y2="19.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  printer: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect x="6.6" y="3.4" width="10.8" height="4.8" rx="1.6" fill={`url(#${gradSolidId})`} opacity={0.78} />
              <rect className="orias-ico-solid-in" x="3.2" y="8" width="17.6" height="8.4" rx="3" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-slide-down" x="6.8" y="13.4" width="10.4" height="7" rx="1.6" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M6.8 8.2V4.8C6.8 4 7.4 3.4 8.2 3.4H15.8C16.6 3.4 17.2 4 17.2 4.8V8.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M6.4 16H5C4 16 3.4 15.2 3.4 14.2V10.4C3.4 9.2 4.4 8.2 5.6 8.2H18.4C19.6 8.2 20.6 9.2 20.6 10.4V14.2C20.6 15.2 20 16 19 16H17.6" stroke={p.stroke} strokeWidth={sw} />
              <rect x="7" y="13.4" width="10" height="6.8" rx="1.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  archive: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="9.6" y1="13.6" x2="14.4" y2="13.6" stroke="black" strokeWidth="2.1" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-slide-down" x="3" y="4" width="18" height="4.4" rx="1.8" fill={p.solidAccent} />
              <path className="orias-ico-solid-in" d="M4.6 9.4H19.4V17.4C19.4 19 18.1 20.2 16.5 20.2H7.5C5.9 20.2 4.6 19 4.6 17.4V9.4Z" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="3.4" y="4.2" width="17.2" height="4.2" rx="1.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M19 8.6V17.2C19 18.8 17.8 20 16.2 20H7.8C6.2 20 5 18.8 5 17.2V8.6" stroke={p.stroke} strokeWidth={sw} />
              <line x1="9.6" y1="13.4" x2="14.4" y2="13.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  wifi: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-wave-pulse" style={{ animationDelay: '140ms' }} d="M3.2 9.4C8.2 5 15.8 5 20.8 9.4" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <path className="orias-ico-wave-pulse" style={{ animationDelay: '70ms' }} d="M6.4 13.2C9.6 10.4 14.4 10.4 17.6 13.2" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <circle className="orias-ico-pop-badge" cx="12" cy="17.8" r="2.2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M3.4 9.6C8.2 5.2 15.8 5.2 20.6 9.6" stroke={p.stroke} strokeWidth={sw} />
              <path d="M6.6 13.4C9.6 10.6 14.4 10.6 17.4 13.4" stroke={p.accent} strokeWidth={sw} />
              <circle cx="12" cy="17.8" r="1.6" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  'wifi-off': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path d="M3.2 9.4C5.4 7.5 8 6.4 10.8 6.2M15.4 6.7C17.4 7.2 19.2 8.1 20.8 9.4M6.4 13.2C8.1 11.7 10.2 11 12.4 11.1" stroke={`url(#${gradSolidId})`} strokeWidth={2.3} />
              <circle cx="12" cy="17.8" r="2" fill={`url(#${gradSolidId})`} />
              <line className="orias-ico-line-draw" x1="4.2" y1="4.2" x2="19.8" y2="19.8" stroke={p.solidAccent} strokeWidth={2.4} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M3.6 9.6C5.6 7.8 8 6.8 10.5 6.5M15.6 7C17.4 7.5 19.1 8.4 20.4 9.6M6.8 13.4C8.4 12 10.4 11.4 12.4 11.5" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="17.8" r="1.4" fill={p.stroke} stroke="none" />
              <line x1="4.4" y1="4.4" x2="19.6" y2="19.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  battery: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <rect x="5.4" y="8.8" width="10.2" height="6.4" rx="1.6" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="2.8" y="6.6" width="15.8" height="10.8" rx="3.2" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <rect className="orias-ico-slide-right" x="5.8" y="9.2" width="9.4" height="5.6" rx="1.4" fill={p.solidAccent} />
              <rect x="19.6" y="9.8" width="2" height="4.4" rx="1" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M18.4 12.8V14.4C18.4 16 17.1 17.2 15.6 17.2H5.8C4.3 17.2 3 16 3 14.4V9.6C3 8 4.3 6.8 5.8 6.8H15.6C16.9 6.8 18 7.7 18.3 8.9" stroke={p.stroke} strokeWidth={sw} />
              <line x1="20.6" y1="10.2" x2="20.6" y2="13.8" stroke={p.accent} strokeWidth={sw + 0.3} />
              <line x1="6.8" y1="12" x2="13.2" y2="12" stroke={p.accent} strokeWidth={sw + 0.5} />
            </g>
          ),
        },

  /* ==================== 12. LOADER (Loading Orbit) ==================== */
  loader: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-spin-snap">
              <circle cx="12" cy="12" r="8.2" stroke={`url(#${gradSolidId})`} strokeWidth={2.5} strokeOpacity={0.28} />
              <path d="M12 3.8A8.2 8.2 0 0 1 20.2 12" stroke={`url(#${gradSolidId})`} strokeWidth={2.8} />
              <circle cx="20.2" cy="12" r="2.2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="12" cy="12" r="8" stroke={p.stroke} strokeWidth={sw} strokeOpacity={0.25} />
              <path d="M12 4A8 8 0 0 1 20 12" stroke={p.accent} strokeWidth={sw + 0.35} />
              <circle cx="19.6" cy="12" r="1.25" fill={p.accent} stroke="none" />
            </g>
          ),
        },


  /* ==================== 14. TABLE-GRID (Tabel Data) ==================== */
  'table-grid': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M3.2 9.4H20.8M3.2 14.6H20.8M9.4 9.4V20.4" stroke="black" strokeWidth="1.7" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.2" y="4" width="17.6" height="16" rx="3.8" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <rect className="orias-ico-slide-right" x="4.6" y="5.4" width="14.8" height="2.8" rx="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.4 11.4V16C20.4 18.1 18.7 19.8 16.6 19.8H7.4C5.3 19.8 3.6 18.1 3.6 16V8C3.6 5.9 5.3 4.2 7.4 4.2H16.6C18.2 4.2 19.6 5.2 20.1 6.7" stroke={p.stroke} strokeWidth={sw} />
              <path d="M3.8 9.4H20.2M3.8 14.6H20.2M9.6 9.4V19.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

};
