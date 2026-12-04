import { StarSpark, type IconGlyphFn } from './types';

/** 18 Navigasi icons — Iconic Orias Broken-Line (Idle) -> Solid-Cutout + Bespoke Motion (Active) */
export const NAVIGASI_ICONS: Record<string, IconGlyphFn> = {
  home: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M9.4 21V15.4C9.4 13.9 10.55 12.8 12 12.8C13.45 12.8 14.6 13.9 14.6 15.4V21" fill="black" />
              <circle cx="12" cy="9.2" r="1.3" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-home-lift"
                d="M4.2 10.4L10.35 4.5C11.3 3.6 12.7 3.6 13.65 4.5L19.8 10.4C20.5 11.08 20.85 11.98 20.85 12.95V17.4C20.85 19.35 19.3 20.8 17.35 20.8H6.65C4.7 20.8 3.15 19.35 3.15 17.4V12.95C3.15 11.98 3.5 11.08 4.2 10.4Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <path
                className="orias-ico-home-door"
                d="M10.4 16.3C10.4 15.4 11.1 14.7 12 14.7C12.9 14.7 13.6 15.4 13.6 16.3V20.8H10.4V16.3Z"
                fill={p.solidAccent}
              />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M3.2 10.9L10.45 4.45C11.35 3.65 12.65 3.65 13.55 4.45L20.8 10.9" stroke={p.stroke} strokeWidth={sw} />
              <path d="M4.7 13.5V17.2C4.7 19.1 6.1 20.5 8 20.5H16C17.9 20.5 19.3 19.1 19.3 17.2V11.9" stroke={p.stroke} strokeWidth={sw} />
              <path d="M9.6 20.4V15.5C9.6 14.1 10.65 13.1 12 13.1C13.35 13.1 14.4 14.1 14.4 15.5V20.4" stroke={p.accent} strokeWidth={sw} />
              <circle cx="12" cy="9.4" r="1" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  grid: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.2" y="3.2" width="7.6" height="7.6" rx="2.8" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-solid-in" style={{ animationDelay: '45ms' }} x="3.2" y="13.2" width="7.6" height="7.6" rx="3.8" fill={`url(#${gradSolidId})`} opacity={0.82} />
              <rect className="orias-ico-solid-in" style={{ animationDelay: '90ms' }} x="13.2" y="13.2" width="7.6" height="7.6" rx="2.8" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-grid-diamond" d="M17 2.8L21.2 7L17 11.2L12.8 7Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="3.4" y="3.4" width="7.2" height="7.2" rx="2.6" stroke={p.stroke} strokeWidth={sw} />
              <rect x="3.4" y="13.4" width="7.2" height="7.2" rx="3.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M13.4 16.4V15.8C13.4 14.45 14.45 13.4 15.8 13.4H18.2C19.55 13.4 20.6 14.45 20.6 15.8V18.2C20.6 19.55 19.55 20.6 18.2 20.6H16.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M17 3.1L20.8 6.9L17 10.7L13.2 6.9Z" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  compass: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M16.2 7.8L13.8 13.8L7.8 16.2L10.2 10.2L16.2 7.8Z" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-spin-snap" d="M15.8 8.2L13.4 13.4L8.2 15.8L10.6 10.6L15.8 8.2Z" fill={p.solidAccent} />
              <circle cx="12" cy="12" r="1.2" fill={p.solidStart} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.4A8.6 8.6 0 1 1 15.6 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M15.8 8.2L13.6 13.6L8.2 15.8L10.4 10.4L15.8 8.2Z" stroke={p.accent} strokeWidth={sw} />
              <circle cx="18.2" cy="5.8" r="1.1" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  sidebar: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="9.6" y1="4" x2="9.6" y2="20" stroke="black" strokeWidth="1.8" />
              <path d="M13 9.4H17.4M13 13.8H16.2" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3" y="4" width="18" height="16" rx="4.2" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <rect className="orias-ico-slide-right" x="4.6" y="6.8" width="3.2" height="10.4" rx="1.6" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.8 11.4V15.8C20.8 18 19 19.8 16.8 19.8H7.2C5 19.8 3.2 18 3.2 15.8V8.2C3.2 6 5 4.2 7.2 4.2H16.8C18.5 4.2 19.9 5.2 20.5 6.7" stroke={p.stroke} strokeWidth={sw} />
              <line x1="9.6" y1="4.4" x2="9.6" y2="19.6" stroke={p.accent} strokeWidth={sw} />
              <line x1="13" y1="9.6" x2="17.2" y2="9.6" stroke={p.accent} strokeWidth={sw} />
              <line x1="13" y1="13.8" x2="16" y2="13.8" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  menu: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-slide-right" x="3.4" y="5.2" width="17.2" height="3.2" rx="1.6" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-slide-right" style={{ animationDelay: '65ms' }} x="3.4" y="10.4" width="13.2" height="3.2" rx="1.6" fill={p.solidAccent} />
              <rect className="orias-ico-slide-right" style={{ animationDelay: '130ms' }} x="3.4" y="15.6" width="17.2" height="3.2" rx="1.6" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <line x1="4" y1="6.8" x2="20" y2="6.8" stroke={p.stroke} strokeWidth={sw + 0.15} />
              <line x1="4" y1="12" x2="15.6" y2="12" stroke={p.accent} strokeWidth={sw + 0.15} />
              <circle cx="19.2" cy="12" r="1.15" fill={p.accent} stroke="none" />
              <line x1="4" y1="17.2" x2="20" y2="17.2" stroke={p.stroke} strokeWidth={sw + 0.15} />
            </g>
          ),
        },

  layers: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-slide-down" d="M4.2 15.8L12 20L19.8 15.8" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
              <path className="orias-ico-solid-in" d="M4.2 12L12 16.2L19.8 12" stroke={p.solidAccent} strokeWidth={2.2} />
              <path className="orias-ico-slide-up" d="M12 3.2L20.4 7.7C20.9 8 20.9 8.7 20.4 9L12 13.5L3.6 9C3.1 8.7 3.1 8 3.6 7.7L12 3.2Z" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M14.8 4.9L20 7.7C20.5 8 20.5 8.7 20 9L12 13.3L4 9C3.5 8.7 3.5 8 4 7.7L12 3.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M4.3 13.1L12 17.2L19.7 13.1" stroke={p.accent} strokeWidth={sw} />
              <path d="M6.2 17.5L12 20.6L17.8 17.5" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  folder: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="7.4" y1="14.2" x2="14.2" y2="14.2" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-slide-up" d="M6.2 7.2H17.8C18.8 7.2 19.6 8 19.6 9V10.4H4.4V9C4.4 8 5.2 7.2 6.2 7.2Z" fill={p.solidAccent} />
              <path
                className="orias-ico-solid-in"
                d="M3.2 7.2C3.2 5.4 4.6 4.2 6.4 4.2H9.2C10.1 4.2 10.9 4.6 11.4 5.3L12.6 6.8H17.6C19.4 6.8 20.8 8.2 20.8 10V16.6C20.8 18.4 19.4 19.8 17.6 19.8H6.4C4.6 19.8 3.2 18.4 3.2 16.6V7.2Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.6 12.2V16.6C20.6 18.3 19.2 19.6 17.5 19.6H6.5C4.8 19.6 3.4 18.3 3.4 16.6V7.2C3.4 5.6 4.7 4.4 6.3 4.4H9.1C10 4.4 10.8 4.8 11.3 5.5L12.4 7H17.5C18.9 7 20.1 7.9 20.5 9.2" stroke={p.stroke} strokeWidth={sw} />
              <line x1="7.5" y1="14.2" x2="13.5" y2="14.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'folder-open': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path d="M4.2 7.2C4.2 5.6 5.4 4.4 7 4.4H9.6C10.4 4.4 11.2 4.8 11.7 5.4L12.8 6.8H17.2C18.6 6.8 19.8 8 19.8 9.4V10.6H4.2V7.2Z" fill={p.solidAccent} />
              <path
                className="orias-ico-book-open"
                d="M2.6 11.4C2.4 10.2 3.3 9.2 4.5 9.2H19.5C20.7 9.2 21.6 10.2 21.4 11.4L20.1 17.6C19.8 18.9 18.7 19.8 17.3 19.8H6.7C5.3 19.8 4.2 18.9 3.9 17.6L2.6 11.4Z"
                fill={`url(#${gradSolidId})`}
              />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M4.4 10V7.2C4.4 5.7 5.6 4.6 7.1 4.6H9.6C10.4 4.6 11.1 5 11.6 5.6L12.6 7H17.2C18.4 7 19.4 7.8 19.6 9" stroke={p.accent} strokeWidth={sw} />
              <path d="M20.8 13.6L19.9 17.6C19.6 18.8 18.5 19.6 17.3 19.6H6.7C5.5 19.6 4.4 18.8 4.1 17.6L3 12C2.8 10.8 3.6 9.8 4.8 9.8H19.2C20.2 9.8 21 10.5 21 11.4" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  bookmark: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <StarSpark cx={12} cy={10.2} r={2.8} color="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-slide-down"
                d="M5.6 6.2C5.6 4.4 7 3 8.8 3H15.2C17 3 18.4 4.4 18.4 6.2V19.6C18.4 20.6 17.3 21.2 16.5 20.6L12 17.4L7.5 20.6C6.7 21.2 5.6 20.6 5.6 19.6V6.2Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <StarSpark cx={12} cy={10.2} r={2.3} color={p.solidAccent} className="orias-ico-pop-badge" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M18.2 9.6V19.4C18.2 20.2 17.2 20.7 16.6 20.2L12 17L7.4 20.2C6.8 20.7 5.8 20.2 5.8 19.4V6.2C5.8 4.6 7.1 3.4 8.7 3.4H15.3C16.7 3.4 17.9 4.4 18.1 5.8" stroke={p.stroke} strokeWidth={sw} />
              <line x1="9.2" y1="8.2" x2="14.8" y2="8.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'map-pin': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="12" cy="10" r="3" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-slide-down"
                d="M12 2.8C7.8 2.8 4.5 6.1 4.5 10.2C4.5 15.1 9.5 19.5 11.2 20.9C11.7 21.3 12.3 21.3 12.8 20.9C14.5 19.5 19.5 15.1 19.5 10.2C19.5 6.1 16.2 2.8 12 2.8Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle className="orias-ico-pop-badge" cx="12" cy="10" r="2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.2 11.4C18.7 15.6 14.2 19.4 12.6 20.6C12.2 20.9 11.8 20.9 11.4 20.6C9.6 19.2 4.8 15 4.8 10.2C4.8 6.3 8 3.2 12 3.2C15 3.2 17.6 5 18.7 7.6" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="10" r="2.7" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  globe: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <ellipse cx="12" cy="12" rx="4" ry="8.8" stroke="black" strokeWidth="1.6" fill="none" />
              <line x1="3.4" y1="12" x2="20.6" y2="12" stroke="black" strokeWidth="1.6" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-spin-snap" cx="12" cy="12" r="8.8" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="18.2" cy="6.2" r="2.1" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.2 9.2A8.6 8.6 0 1 1 15.2 4" stroke={p.stroke} strokeWidth={sw} />
              <ellipse cx="12" cy="12" rx="3.8" ry="8.5" stroke={p.accent} strokeWidth={sw} />
              <line x1="3.8" y1="12" x2="20.2" y2="12" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  link: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-slide-right" d="M10.4 13.6L8.2 15.8C6.6 17.4 6.6 19.6 8.2 21.2C9.8 22.8 12 22.8 13.6 21.2L15.8 19" stroke={`url(#${gradSolidId})`} strokeWidth={2.5} transform="translate(-2.4 -2.4)" />
              <path className="orias-ico-slide-left" d="M13.6 10.4L15.8 8.2C17.4 6.6 17.4 4.4 15.8 2.8C14.2 1.2 12 1.2 10.4 2.8L8.2 5" stroke={`url(#${gradSolidId})`} strokeWidth={2.5} transform="translate(2.4 2.4)" />
              <line className="orias-ico-pop-badge" x1="9.2" y1="14.8" x2="14.8" y2="9.2" stroke={p.solidAccent} strokeWidth={2.4} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M10.5 15.4L8.6 17.3C7.2 18.7 4.9 18.7 3.5 17.3C2.1 15.9 2.1 13.6 3.5 12.2L6.4 9.3C7.6 8.1 9.5 8 10.8 8.9" stroke={p.stroke} strokeWidth={sw} />
              <path d="M13.5 8.6L15.4 6.7C16.8 5.3 19.1 5.3 20.5 6.7C21.9 8.1 21.9 10.4 20.5 11.8L17.6 14.7C16.4 15.9 14.5 16 13.2 15.1" stroke={p.stroke} strokeWidth={sw} />
              <line x1="9.5" y1="14.5" x2="14.5" y2="9.5" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'arrow-chamfer': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M13 3.2H20.8V11" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.4" y="3.4" width="17.2" height="17.2" rx="4.4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <g className="orias-ico-launch-ne">
                <path d="M13.8 4.4H19.6V10.2" stroke={p.solidAccent} strokeWidth={2.3} />
                <line x1="10.2" y1="13.8" x2="19.3" y2="4.7" stroke={p.solidAccent} strokeWidth={2.3} />
              </g>
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M12.2 4.2H7.8C5.6 4.2 4.2 5.6 4.2 7.8V16.2C4.2 18.4 5.6 19.8 7.8 19.8H16.2C18.4 19.8 19.8 18.4 19.8 16.2V11.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M14.2 4.4H19.6V9.8" stroke={p.accent} strokeWidth={sw} />
              <line x1="10.4" y1="13.6" x2="19.4" y2="4.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'arrow-up': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M12 16.4V7.8M8.4 11.2L12 7.6L15.6 11.2" stroke="black" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-slide-up" d="M12 16.4V7.8M8.4 11.2L12 7.6L15.6 11.2" stroke={p.solidAccent} strokeWidth={2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12 16V8.2M8.6 11.4L12 8L15.4 11.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'arrow-down': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M12 7.6V16.2M8.4 12.8L12 16.4L15.6 12.8" stroke="black" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-slide-down" d="M12 7.6V16.2M8.4 12.8L12 16.4L15.6 12.8" stroke={p.solidAccent} strokeWidth={2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12 8V15.8M8.6 12.6L12 16L15.4 12.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'arrow-left': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M16.4 12H7.8M11.2 8.4L7.6 12L11.2 15.6" stroke="black" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-slide-left" d="M16.4 12H7.8M11.2 8.4L7.6 12L11.2 15.6" stroke={p.solidAccent} strokeWidth={2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M16 12H8.2M11.4 8.6L8 12L11.4 15.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'arrow-right': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M7.6 12H16.2M12.8 8.4L16.4 12L12.8 15.6" stroke="black" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-slide-right" d="M7.6 12H16.2M12.8 8.4L16.4 12L12.8 15.6" stroke={p.solidAccent} strokeWidth={2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8 12H15.8M12.6 8.6L16 12L12.6 15.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'chevron-down': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M7.8 10.2L12 14.4L16.2 10.2" stroke="black" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.6" y="3.6" width="16.8" height="16.8" rx="5.4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-slide-down" d="M7.8 10.2L12 14.4L16.2 10.2" stroke={p.solidAccent} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20 10.2V15C20 17.8 17.8 20 15 20H9C6.2 20 4 17.8 4 15V9C4 6.2 6.2 4 9 4H14.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8.2 10.5L12 14.3L15.8 10.5" stroke={p.accent} strokeWidth={sw + 0.15} />
            </g>
          ),
        },

  /* ==================== 1. LAYOUT-TEMPLATE (Halaman Template) ==================== */
  'layout-template': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-slide-down" x="3.2" y="3.4" width="17.6" height="5" rx="2.2" fill={p.solidAccent} />
              <rect className="orias-ico-slide-right" x="3.2" y="10.2" width="6.2" height="10.4" rx="2.4" fill={`url(#${gradSolidId})`} opacity={0.82} />
              <rect className="orias-ico-slide-up" style={{ animationDelay: '70ms' }} x="11.2" y="10.2" width="9.6" height="10.4" rx="2.4" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.4 6.6V6C20.4 4.7 19.3 3.6 18 3.6H6C4.7 3.6 3.6 4.7 3.6 6V6.6C3.6 7.9 4.7 8.8 6 8.8H17.8" stroke={p.accent} strokeWidth={sw} />
              <rect x="3.6" y="10.8" width="5.8" height="9.4" rx="2.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M20.4 14.4V18C20.4 19.2 19.4 20.2 18.2 20.2H13.4C12.2 20.2 11.2 19.2 11.2 18V13C11.2 11.8 12.2 10.8 13.4 10.8H18.2" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },


  /* ==================== 8. TABS-PRISM (Tab Slingshot) ==================== */
  'tabs-prism': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="2.8" y="4.6" width="18.4" height="6.8" rx="3.4" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-slide-right" x="11.2" y="6" width="8.6" height="4" rx="2" fill={p.solidAccent} />
              <rect className="orias-ico-slide-up" x="3.4" y="13.4" width="17.2" height="6.4" rx="2.6" fill={`url(#${gradSolidId})`} opacity={0.78} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="3.2" y="4.8" width="17.6" height="6.2" rx="3.1" stroke={p.stroke} strokeWidth={sw} />
              <rect x="4.8" y="6.2" width="7.2" height="3.4" rx="1.7" fill={p.accent} stroke="none" />
              <path d="M20.4 16.2V17.4C20.4 18.8 19.2 19.8 17.8 19.8H6.2C4.8 19.8 3.6 18.8 3.6 17.4V15.4C3.6 14.2 4.6 13.4 5.8 13.4H16.8" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },


  /* ==================== 9. DROPDOWN-PRISM (Dropdown Pop) ==================== */
  'dropdown-prism': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M6.8 14.4H14.6M6.8 17.6H11.8" stroke="black" strokeWidth="1.7" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.2" y="3.4" width="17.6" height="5.8" rx="2.9" fill={p.solidAccent} />
              <path d="M15.4 5.6L17.1 7.2L18.8 5.6" stroke={p.solidStart} strokeWidth={1.8} />
              <rect
                className="orias-ico-slide-down"
                x="3.2"
                y="11"
                width="17.6"
                height="9.6"
                rx="3.4"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="3.4" y="3.6" width="17.2" height="5.6" rx="2.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M15.4 5.8L17.1 7.4L18.8 5.8" stroke={p.accent} strokeWidth={sw} />
              <path d="M20.6 14.6V17C20.6 18.9 19.1 20.4 17.2 20.4H6.8C4.9 20.4 3.4 18.9 3.4 17V14.4C3.4 12.6 4.9 11.2 6.8 11.2H17.2C18.5 11.2 19.6 11.9 20.2 13" stroke={p.stroke} strokeWidth={sw} />
              <path d="M6.8 14.6H13.6M6.8 17.6H11.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },


  /* ==================== 11. MODAL-PRISM (Modal & Dialog) ==================== */
  'modal-prism': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="3.4" y1="9.6" x2="20.6" y2="9.6" stroke="black" strokeWidth="1.6" />
              <line x1="7.4" y1="14.2" x2="13.4" y2="14.2" stroke="black" strokeWidth="1.9" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-home-lift">
              <rect x="3" y="4.2" width="18" height="15.6" rx="4.2" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <StarSpark cx={16.8} cy={14.2} r={2.4} color={p.solidAccent} className="orias-ico-pop-badge" />
              <circle cx="7" cy="7" r="1" fill={p.solidAccent} />
              <circle cx="10" cy="7" r="1" fill={p.solidAccent} opacity={0.7} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.6 11.6V15.6C20.6 17.8 18.8 19.6 16.6 19.6H7.4C5.2 19.6 3.4 17.8 3.4 15.6V8.4C3.4 6.2 5.2 4.4 7.4 4.4H16.6C18.3 4.4 19.8 5.4 20.3 7" stroke={p.stroke} strokeWidth={sw} />
              <line x1="3.8" y1="9.4" x2="20.2" y2="9.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="7.4" y1="14.2" x2="13.2" y2="14.2" stroke={p.accent} strokeWidth={sw} />
              <StarSpark cx={16.8} cy={14.2} r={2.1} color={p.accent} />
            </g>
          ),
        },

};
