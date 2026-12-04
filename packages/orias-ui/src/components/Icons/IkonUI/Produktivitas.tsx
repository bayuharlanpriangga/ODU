import { StarSpark, type IconGlyphFn } from './types';

/** 18 Produktivitas icons — Iconic Orias Broken-Line (Idle) -> Solid-Cutout + Bespoke Motion (Active) */
export const PRODUKTIVITAS_ICONS: Record<string, IconGlyphFn> = {
  'book-open': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="12" y1="6.6" x2="12" y2="20" stroke="black" strokeWidth="1.7" />
              <path d="M6.4 10H9.4M6.4 13.2H8.8" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-book-open"
                d="M3.2 6.8C3.2 5.6 4.2 4.7 5.4 4.8C7.9 5 10.2 5.9 12 7.4C13.8 5.9 16.1 5 18.6 4.8C19.8 4.7 20.8 5.6 20.8 6.8V17.4C20.8 18.5 19.9 19.3 18.8 19.4C16.2 19.6 13.9 20.3 12 21.4C10.1 20.3 7.8 19.6 5.2 19.4C4.1 19.3 3.2 18.5 3.2 17.4V6.8Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <path className="orias-ico-book-ribbon" d="M15.4 5V11.6L17 10.2L18.6 11.6V4.9" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M12 7.6C10.2 6.1 7.9 5.2 5.4 5C4.3 4.9 3.4 5.7 3.4 6.8V17.3C3.4 18.3 4.2 19.1 5.2 19.2C7.8 19.4 10.1 20 12 21C13.9 20 16.2 19.4 18.8 19.2C19.8 19.1 20.6 18.3 20.6 17.3V10.6" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12 7.6C13.8 6.1 16.1 5.2 18.6 5C19.6 4.9 20.4 5.5 20.6 6.5" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12" y1="7.8" x2="12" y2="20.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M15.4 5.6V11.2L16.9 9.9L18.4 11.2V5.3" stroke={p.accent} strokeWidth={1.6} />
            </g>
          ),
        },

  'graduation-cap': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-home-lift" d="M12 4L21.4 8.8L12 13.6L2.6 8.8L12 4Z" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-slide-down" d="M6.4 11.6V15.8C6.4 17.4 9 19 12 19C15 19 17.6 17.4 17.6 15.8V11.6L12 14.4L6.4 11.6Z" fill={`url(#${gradSolidId})`} opacity={0.82} />
              <path className="orias-ico-bell-swing" d="M19.8 10V15.8" stroke={p.solidAccent} strokeWidth={2.2} />
              <circle className="orias-ico-pop-badge" cx="19.8" cy="16.4" r="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M14.8 5.6L20.8 8.8L12 13.4L3.2 8.8L12 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M6.6 11.4V15.6C6.6 17.1 9.1 18.6 12 18.6C14.9 18.6 17.4 17.1 17.4 15.6V11.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="19.6" y1="9.8" x2="19.6" y2="15.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  target: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="12" cy="12" r="5.2" stroke="black" strokeWidth="1.9" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="12" cy="12" r="2.6" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="12" r="4.8" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="12" r="1.6" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  trophy: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-home-lift" d="M6.6 4H17.4V10.4C17.4 13.4 15 15.8 12 15.8C9 15.8 6.6 13.4 6.6 10.4V4Z" fill={`url(#${gradSolidId})`} />
              <path d="M6.6 5.6H4.2C3.6 5.6 3.2 6.2 3.3 6.8C3.6 9.3 5 11 6.8 11.4M17.4 5.6H19.8C20.4 5.6 20.8 6.2 20.7 6.8C20.4 9.3 19 11 17.2 11.4" stroke={p.solidAccent} strokeWidth={2} />
              <path d="M12 15.8V19.6M8.2 20H15.8" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <StarSpark cx={12} cy={9.4} r={2.3} color={p.solidAccent} className="orias-ico-pop-badge" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M17.2 7.2V10.4C17.2 13.3 14.9 15.6 12 15.6C9.1 15.6 6.8 13.3 6.8 10.4V4.2H17.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M6.6 5.8H4.2C4 8.6 5.1 10.6 6.8 11.2M17.4 5.8H19.8C20 8.6 18.9 10.6 17.2 11.2" stroke={p.accent} strokeWidth={sw} />
              <path d="M12 15.6V19.6M8.4 19.8H15.6" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  award: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <StarSpark cx={12} cy={9.2} r={2.8} color="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-slide-down" d="M8.6 13.4L7.4 20.8L12 18.4L16.6 20.8L15.4 13.4" fill={p.solidAccent} />
              <circle className="orias-ico-solid-in" cx="12" cy="9.2" r="6" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M17.4 7.2A5.8 5.8 0 1 1 13.8 3.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8.8 14.4L7.8 20.4L12 18.2L16.2 20.4L15.2 14.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  checklist: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M11.6 9.4H16.6M11.6 14.4H16.6" stroke="black" strokeWidth="1.9" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="4" y="3.4" width="16" height="17.2" rx="4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-shield-draw" d="M7.2 9.4L8.4 10.6L10.2 8.6" stroke={p.solidAccent} strokeWidth={1.8} />
              <path className="orias-ico-shield-draw" style={{ animationDelay: '160ms' }} d="M7.2 14.4L8.4 15.6L10.2 13.6" stroke={p.solidAccent} strokeWidth={1.8} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.6 9.8V16.8C19.6 18.8 18 20.4 16 20.4H8C6 20.4 4.4 18.8 4.4 16.8V7.2C4.4 5.2 6 3.6 8 3.6H16C17.5 3.6 18.8 4.5 19.3 5.9" stroke={p.stroke} strokeWidth={sw} />
              <path d="M7.4 9.6L8.6 10.8L10.4 8.8M7.4 14.6L8.6 15.8L10.4 13.8" stroke={p.accent} strokeWidth={1.65} />
              <path d="M12.4 9.6H16.4M12.4 14.6H16.4" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  calendar: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="3.4" y1="9.8" x2="20.6" y2="9.8" stroke="black" strokeWidth="1.6" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path d="M8 3.2V6.2M16 3.2V6.2" stroke={p.solidAccent} strokeWidth={2.3} />
              <rect className="orias-ico-solid-in" x="3.4" y="5.4" width="17.2" height="15.2" rx="4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="15" cy="14.6" r="2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.2 12.2V16.6C20.2 18.6 18.6 20.2 16.6 20.2H7.4C5.4 20.2 3.8 18.6 3.8 16.6V9.2C3.8 7.2 5.4 5.6 7.4 5.6H16.6C18.3 5.6 19.7 6.7 20.1 8.3" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8.2 3.6V6.4M15.8 3.6V6.4M4.2 10H19.8" stroke={p.accent} strokeWidth={sw} />
              <circle cx="15" cy="14.6" r="1.35" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  'calendar-check': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="3.4" y1="9.6" x2="20.6" y2="9.6" stroke="black" strokeWidth="1.5" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path d="M8 3.2V6.2M16 3.2V6.2" stroke={p.solidAccent} strokeWidth={2.3} />
              <rect className="orias-ico-solid-in" x="3.4" y="5.4" width="17.2" height="15.2" rx="4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-shield-draw" d="M8.8 14.8L11 17L15.4 12.6" stroke={p.solidAccent} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.2 12.2V16.6C20.2 18.6 18.6 20.2 16.6 20.2H7.4C5.4 20.2 3.8 18.6 3.8 16.6V9.2C3.8 7.2 5.4 5.6 7.4 5.6H16.6C18.3 5.6 19.7 6.7 20.1 8.3" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8.2 3.6V6.4M15.8 3.6V6.4M4.2 9.8H19.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M9 14.8L11.1 16.9L15.2 12.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  clock: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M12 7.4V12.2L15.4 14.2" stroke="black" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-tilt-rock" d="M12 7.4V12.2L15.4 14.2" stroke={p.solidAccent} strokeWidth={2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12 7.6V12.2L15.2 14.1" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  timer: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="12" y1="13.2" x2="15" y2="10.2" stroke="black" strokeWidth="2" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-slide-down" d="M9.4 3H14.6" stroke={p.solidAccent} strokeWidth={2.4} />
              <circle className="orias-ico-solid-in" cx="12" cy="13.2" r="7.8" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <line className="orias-ico-tilt-rock" x1="12" y1="13.2" x2="15.2" y2="10" stroke={p.solidAccent} strokeWidth={2.1} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M9.6 3.4H14.4M18.2 7.4L19.6 6" stroke={p.accent} strokeWidth={sw} />
              <path d="M19.2 10.6A7.6 7.6 0 1 1 15.2 6.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12" y1="13.2" x2="15.2" y2="10" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  rocket: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="14.4" cy="9.6" r="2" fill="black" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-launch-ne">
              <path d="M20.2 3.8C15.6 3.8 11.4 6.2 8.4 10.2L4.6 11.2L7.4 14L10 16.6L12.8 19.4L13.8 15.6C17.8 12.6 20.2 8.4 20.2 3.8Z" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path d="M4.2 19.8C4.4 17.6 5.6 16.4 7.8 16.2C7.6 18.4 6.4 19.6 4.2 19.8Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M14.2 15.2C17.8 12.2 20 8.2 20 4C15.8 4 11.8 6.2 8.8 9.8L5 10.8L13.2 19L14.2 15.2Z" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="14.4" cy="9.6" r="1.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M4.4 19.6C4.8 17.6 5.8 16.6 7.8 16.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  note: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M8 9.2H16M8 13H13.4" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M4.2 6.8C4.2 4.8 5.8 3.4 7.8 3.4H16.2C18.2 3.4 19.8 4.8 19.8 6.8V14.4L14.4 20.4H7.8C5.8 20.4 4.2 19 4.2 17V6.8Z" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-pop-badge" d="M14.4 20.4V15.8C14.4 15 15 14.4 15.8 14.4H19.8L14.4 20.4Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.6 10.2V14.4L14.4 20.2H7.8C5.9 20.2 4.4 18.8 4.4 17V6.8C4.4 5 5.9 3.6 7.8 3.6H16.2C17.8 3.6 19.2 4.7 19.5 6.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M14.2 20V15.4C14.2 14.7 14.8 14.2 15.5 14.2H19.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M8.2 9.4H15.4M8.2 13.2H12.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  flag: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <line x1="5.8" y1="3.8" x2="5.8" y2="20.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <path className="orias-ico-slide-right" d="M6.4 4.4H18.8C19.6 4.4 20.1 5.3 19.6 6L17.4 9.4L19.6 12.8C20.1 13.5 19.6 14.4 18.8 14.4H6.4V4.4Z" fill={`url(#${gradSolidId})`} />
              <circle className="orias-ico-pop-badge" cx="5.8" cy="3.8" r="1.7" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <line x1="5.8" y1="4" x2="5.8" y2="20.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M6 4.6H18.4L16.2 9.4L18.4 14.2H6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  lightbulb: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M12 3.8C8.6 3.8 5.8 6.5 5.8 9.9C5.8 12.2 7 14.1 8.8 15.2V16.8C8.8 17.6 9.4 18.2 10.2 18.2H13.8C14.6 18.2 15.2 17.6 15.2 16.8V15.2C17 14.1 18.2 12.2 18.2 9.9C18.2 6.5 15.4 3.8 12 3.8Z" fill={`url(#${gradSolidId})`} />
              <line x1="9.8" y1="20.6" x2="14.2" y2="20.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
              <StarSpark cx={12} cy={10} r={2.6} color={p.solidAccent} className="orias-ico-pop-badge" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M17.8 11.4C17.4 13.1 16.3 14.5 14.8 15.3V17C14.8 17.7 14.2 18.2 13.5 18.2H10.5C9.8 18.2 9.2 17.7 9.2 17V15.3C7.4 14.3 6.2 12.3 6.2 10C6.2 6.8 8.8 4.2 12 4.2C14.6 4.2 16.8 5.8 17.6 8.2" stroke={p.stroke} strokeWidth={sw} />
              <line x1="9.8" y1="20.6" x2="14.2" y2="20.6" stroke={p.accent} strokeWidth={sw} />
              <line x1="12" y1="9.4" x2="12" y2="12.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  puzzle: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <path
                d="M11.6 3.4C13 3.4 14 4.4 14 5.8H17C18.2 5.8 19.2 6.8 19.2 8V10.6C20.5 10.6 21.4 11.6 21.4 12.8C21.4 14 20.5 15 19.2 15V17.6C19.2 18.8 18.2 19.8 17 19.8H7C5.8 19.8 4.8 18.8 4.8 17.6V14.8C6 14.8 6.8 13.9 6.8 12.8C6.8 11.7 6 10.8 4.8 10.8V8C4.8 6.8 5.8 5.8 7 5.8H9.2C9.2 4.4 10.2 3.4 11.6 3.4Z"
                fill={`url(#${gradSolidId})`}
              />
              <circle cx="12.4" cy="12.6" r="2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19 15.2V17.4C19 18.6 18 19.6 16.8 19.6H7.2C6 19.6 5 18.6 5 17.4V14.8C6.2 14.8 7 13.9 7 12.8C7 11.7 6.2 10.8 5 10.8V8.2C5 7 6 6 7.2 6H9.6C9.6 4.7 10.6 3.8 11.8 3.8C13 3.8 14 4.7 14 6H16.8C18 6 19 7 19 8.2V10.6C20.2 10.6 21 11.5 21 12.8" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12.4" cy="12.8" r="1.4" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  hourglass: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <path d="M5.6 3.6H18.4M5.6 20.4H18.4" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <path d="M7.2 4.2H16.8V7.2C16.8 9.6 14.8 11.2 12 12C9.2 11.2 7.2 9.6 7.2 7.2V4.2Z" fill={`url(#${gradSolidId})`} />
              <path d="M7.2 19.8H16.8V16.8C16.8 14.4 14.8 12.8 12 12C9.2 12.8 7.2 14.4 7.2 16.8V19.8Z" fill={`url(#${gradSolidId})`} opacity={0.82} />
              <path className="orias-ico-slide-down" d="M9.2 18.6H14.8L12 15.2L9.2 18.6Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M5.8 3.8H18.2M5.8 20.2H18.2" stroke={p.accent} strokeWidth={sw} />
              <path d="M7.4 4.2V7C7.4 9.5 9.6 11.2 12 12C14.4 12.8 16.6 14.5 16.6 17V19.8M16.6 4.2V7C16.6 9.5 14.4 11.2 12 12C9.6 12.8 7.4 14.5 7.4 17V19.8" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  repeat: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-spin-snap">
              <path d="M4.2 11V9.2C4.2 7.1 5.9 5.4 8 5.4H18.4" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <path d="M16.4 3L19.8 5.4L16.4 7.8Z" fill={p.solidAccent} />
              <path d="M19.8 13V14.8C19.8 16.9 18.1 18.6 16 18.6H5.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <path d="M7.6 16.2L4.2 18.6L7.6 21Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M4.2 11.2V9.2C4.2 7.2 5.8 5.6 7.8 5.6H18.4M16 3.4L18.6 5.6L16 7.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M19.8 12.8V14.8C19.8 16.8 18.2 18.4 16.2 18.4H5.6M8 16.2L5.4 18.4L8 20.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  medal: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <StarSpark cx={12} cy={14.8} r={2.8} color="black" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-bell-swing">
              <path d="M7.2 3.2L10.2 9.4H13.8L16.8 3.2H7.2Z" fill={p.solidAccent} />
              <circle cx="12" cy="14.8" r="6" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M7.6 3.4L10.4 9.2M16.4 3.4L13.6 9.2" stroke={p.accent} strokeWidth={sw} />
              <path d="M17.4 12.6A5.8 5.8 0 1 1 14 9.4" stroke={p.stroke} strokeWidth={sw} />
              <StarSpark cx={12} cy={14.8} r={2} color={p.accent} />
            </g>
          ),
        },
};
