import { StarSpark, type IconGlyphFn } from './types';

/** 16 Sosial icons — Iconic Orias Broken-Line (Idle) -> Solid-Cutout + Bespoke Motion (Active) */
export const SOSIAL_ICONS: Record<string, IconGlyphFn> = {
  user: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <circle className="orias-ico-slide-down" cx="12" cy="7.6" r="4.1" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-slide-up" d="M4.4 19.6C4.4 16 7.8 13.6 12 13.6C16.2 13.6 19.6 16 19.6 19.6C19.6 20.4 18.9 21 18.1 21H5.9C5.1 21 4.4 20.4 4.4 19.6Z" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-pop-badge" d="M9.6 14.4L12 16.4L14.4 14.4" stroke={p.solidAccent} strokeWidth={2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M15.6 6.4A3.8 3.8 0 1 1 13.4 4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M4.8 19.8C5.2 16.4 8.2 14.2 12 14.2C15.8 14.2 18.8 16.4 19.2 19.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  users: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <circle className="orias-ico-pop-badge" cx="16.8" cy="8.4" r="2.8" fill={p.solidAccent} />
              <path className="orias-ico-slide-right" d="M16.2 13.4C18.8 13.6 20.8 15.4 20.8 18.2C20.8 19 20.2 19.6 19.4 19.6H16.6" fill={p.solidAccent} />
              <circle className="orias-ico-solid-in" cx="9.2" cy="7.8" r="3.8" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-slide-up" d="M3.2 19.4C3.2 16 5.9 13.8 9.2 13.8C12.5 13.8 15.2 16 15.2 19.4C15.2 20.2 14.6 20.8 13.8 20.8H4.6C3.8 20.8 3.2 20.2 3.2 19.4Z" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="9.2" cy="8" r="3.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M3.8 19.6C4.2 16.4 6.4 14.4 9.2 14.4C12 14.4 14.2 16.4 14.6 19.6" stroke={p.stroke} strokeWidth={sw} />
              <path d="M15.4 5.4C17.1 5.6 18.4 7 18.4 8.7C18.4 10.4 17.1 11.7 15.4 11.9" stroke={p.accent} strokeWidth={sw} />
              <path d="M16.8 14.6C18.8 15 20.2 16.7 20.4 19.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'user-plus': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="9.6" cy="7.8" r="3.8" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-slide-up" d="M3.4 19.4C3.4 16 6.2 13.8 9.6 13.8C13 13.8 15.8 16 15.8 19.4C15.8 20.2 15.2 20.8 14.4 20.8H4.8C4 20.8 3.4 20.2 3.4 19.4Z" fill={`url(#${gradSolidId})`} />
              <g className="orias-ico-pop-badge">
                <circle cx="18.2" cy="10.4" r="3.4" fill={p.solidAccent} />
                <path d="M18.2 8.8V12M16.6 10.4H19.8" stroke={p.solidStart} strokeWidth={1.7} />
              </g>
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="9.6" cy="8" r="3.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M4 19.6C4.4 16.4 6.7 14.4 9.6 14.4C12.5 14.4 14.8 16.4 15.2 19.6" stroke={p.stroke} strokeWidth={sw} />
              <path d="M18.2 8.2V13M15.8 10.6H20.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'user-check': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="9.6" cy="7.8" r="3.8" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-slide-up" d="M3.4 19.4C3.4 16 6.2 13.8 9.6 13.8C13 13.8 15.8 16 15.8 19.4C15.8 20.2 15.2 20.8 14.4 20.8H4.8C4 20.8 3.4 20.2 3.4 19.4Z" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-shield-draw" d="M15.6 11.4L17.4 13.2L20.8 9.4" stroke={p.solidAccent} strokeWidth={2.3} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="9.6" cy="8" r="3.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M4 19.6C4.4 16.4 6.7 14.4 9.6 14.4C12.5 14.4 14.8 16.4 15.2 19.6" stroke={p.stroke} strokeWidth={sw} />
              <path d="M15.8 11.4L17.5 13.1L20.6 9.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'message-circle': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle key={`d1-${animKey}`} className="orias-ico-chat-dot" style={{ animationDelay: '60ms' }} cx="8.5" cy="11.6" r="1.3" fill="black" />
              <circle key={`d2-${animKey}`} className="orias-ico-chat-dot" style={{ animationDelay: '140ms' }} cx="12" cy="11.6" r="1.3" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-solid-in"
                d="M12 3.4C7 3.4 3.2 7 3.2 11.6C3.2 13.7 4 15.6 5.4 17L4.2 20.2C4 20.8 4.6 21.3 5.2 21.1L8.9 19.6C9.9 19.9 10.9 20 12 20C17 20 20.8 16.4 20.8 11.6C20.8 7 17 3.4 12 3.4Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle className="orias-ico-chat-dot" style={{ animationDelay: '220ms' }} cx="15.5" cy="11.6" r="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.8C20.2 9.7 20.4 10.6 20.4 11.6C20.4 16.1 16.8 19.5 12 19.5C10.9 19.5 9.9 19.4 8.9 19.1L5.4 20.5C4.9 20.7 4.4 20.3 4.6 19.8L5.7 16.8C4.4 15.4 3.6 13.6 3.6 11.6C3.6 7.2 7.2 3.8 12 3.8C13.8 3.8 15.5 4.3 16.9 5.2" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="8.5" cy="11.6" r="1.15" fill={p.accent} stroke="none" />
              <circle cx="12" cy="11.6" r="1.15" fill={p.accent} stroke="none" />
              <circle cx="15.5" cy="11.6" r="1.15" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  mail: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M4.2 8.2L12 13.6L19.8 8.2" stroke="black" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-slide-up" x="6.4" y="4.2" width="11.2" height="6" rx="1.8" fill={p.solidAccent} />
              <rect className="orias-ico-solid-in" x="3" y="6.8" width="18" height="13.2" rx="3.8" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.6 11.2V16.2C20.6 18.1 19.1 19.6 17.2 19.6H6.8C4.9 19.6 3.4 18.1 3.4 16.2V8.8C3.4 6.9 4.9 5.4 6.8 5.4H17.2C18.7 5.4 20 6.3 20.4 7.7" stroke={p.stroke} strokeWidth={sw} />
              <path d="M5.4 8.2L12 12.8L18.6 8.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  bell: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M9.4 7.6C10.1 6.4 11 5.8 12.1 5.8" stroke="black" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <g className="orias-ico-bell-swing">
                <path
                  d="M12 3.2C8.3 3.2 5.7 6.1 5.7 9.8V13.4L4.1 15.9C3.6 16.7 4.15 17.8 5.1 17.8H18.9C19.85 17.8 20.4 16.7 19.9 15.9L18.3 13.4V9.8C18.3 6.1 15.7 3.2 12 3.2Z"
                  fill={`url(#${gradSolidId})`}
                  mask={`url(#${maskId})`}
                />
              </g>
              <path className="orias-ico-bell-clapper" d="M9.6 19.4C10.2 20.5 11.05 21.1 12 21.1C12.95 21.1 13.8 20.5 14.4 19.4" stroke={p.solidAccent} strokeWidth={2.25} />
              <circle className="orias-ico-pop-badge" cx="18.6" cy="5.8" r="2.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M17.8 11.2V13.6L19.4 16.1C19.8 16.8 19.3 17.6 18.5 17.6H5.5C4.7 17.6 4.2 16.8 4.6 16.1L6.2 13.6V9.8C6.2 6.4 8.6 3.8 12 3.8C13.8 3.8 15.4 4.6 16.5 5.9" stroke={p.stroke} strokeWidth={sw} />
              <path d="M9.6 19.8C10.2 20.6 11.05 21 12 21C12.95 21 13.8 20.6 14.4 19.8" stroke={p.accent} strokeWidth={sw} />
              <path d="M18.6 5.2C19.7 6.3 20.3 7.7 20.4 9.2" stroke={p.accent} strokeWidth={1.65} />
            </g>
          ),
        },

  phone: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-tilt-rock"
                d="M6.4 3.8H9.2C10 3.8 10.6 4.3 10.8 5.1L11.5 7.9C11.7 8.7 11.3 9.5 10.6 9.9L9.4 10.6C10.3 12.4 11.6 13.7 13.4 14.6L14.1 13.4C14.5 12.7 15.3 12.3 16.1 12.5L18.9 13.2C19.7 13.4 20.2 14 20.2 14.8V17.6C20.2 19.3 18.7 20.6 17 20.4C10.1 19.6 4.4 13.9 3.6 7C3.4 5.3 4.7 3.8 6.4 3.8Z"
                fill={`url(#${gradSolidId})`}
              />
              <path className="orias-ico-wave-pulse" d="M15.4 5.2C17.4 5.8 18.8 7.2 19.4 9.2" stroke={p.solidAccent} strokeWidth={2.1} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M10.4 7.6L9.4 10.2C10.4 12.2 11.8 13.6 13.8 14.6L16.4 13.6L19.6 14.6V17.6C19.6 19 18.3 20.1 16.9 19.9C10.4 19.1 4.9 13.6 4.1 7.1C3.9 5.7 5 4.4 6.4 4.4H9.4L10.4 7.6Z" stroke={p.stroke} strokeWidth={sw} />
              <path d="M15.2 5.4C17.1 5.9 18.4 7.2 18.9 9.1" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'at-sign': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-spin-snap" d="M16.2 12V13.2C16.2 14.8 17.3 16 18.6 16C20 16 20.8 14.5 20.8 12C20.8 7.1 16.9 3.2 12 3.2C7.1 3.2 3.2 7.1 3.2 12C3.2 16.9 7.1 20.8 12 20.8C13.8 20.8 15.5 20.2 16.8 19.2" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <circle className="orias-ico-pop-badge" cx="12" cy="12" r="3.8" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="12" cy="12" r="3.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M15.6 12V13.2C15.6 14.8 16.8 16 18.2 16C19.6 16 20.4 14.6 20.4 12C20.4 7.4 16.6 3.6 12 3.6C7.4 3.6 3.6 7.4 3.6 12C3.6 16.6 7.4 20.4 12 20.4C13.6 20.4 15.1 19.9 16.4 19.1" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  megaphone: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-tilt-rock" d="M16.4 4.8L8.2 8.6H5.2C4 8.6 3 9.6 3 10.8V13.2C3 14.4 4 15.4 5.2 15.4H6.2L7.4 19.6C7.6 20.3 8.3 20.8 9 20.8C10 20.8 10.7 19.9 10.4 18.9L9.4 15.4L16.4 19.2C17.2 19.6 18.2 19 18.2 18V6C18.2 5 17.2 4.4 16.4 4.8Z" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-wave-pulse" d="M20.4 9.6C21.2 10.8 21.2 13.2 20.4 14.4" stroke={p.solidAccent} strokeWidth={2.3} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M17.8 9.2V6.2C17.8 5.4 16.9 4.9 16.2 5.3L8.4 9H5.4C4.3 9 3.4 9.9 3.4 11V13C3.4 14.1 4.3 15 5.4 15H8.4L16.2 18.7C16.9 19.1 17.8 18.6 17.8 17.8V14.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M6.8 15.2L8.1 19.6" stroke={p.stroke} strokeWidth={sw} />
              <path d="M20.2 9.8C20.9 11 20.9 13 20.2 14.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  heart: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M7.6 8.2C7.1 8.8 6.8 9.6 6.9 10.5" stroke="black" strokeWidth="1.65" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-heart-beat">
              <path
                d="M12 20.4C11.7 20.4 11.4 20.3 11.1 20.1C6.2 16.9 3.2 13.4 3.2 9.2C3.2 6.1 5.5 3.8 8.4 3.8C10 3.8 11.3 4.5 12 5.6C12.7 4.5 14 3.8 15.6 3.8C18.5 3.8 20.8 6.1 20.8 9.2C20.8 13.4 17.8 16.9 12.9 20.1C12.6 20.3 12.3 20.4 12 20.4Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle className="orias-ico-pop-badge" cx="16.2" cy="7.6" r="1.25" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 11.6C18.7 14.8 15.8 17.6 12 20C6.8 16.7 3.6 13.3 3.6 9.3C3.6 6.4 5.8 4.2 8.5 4.2C10.1 4.2 11.3 4.9 12 6C12.7 4.9 13.9 4.2 15.5 4.2C17.8 4.2 19.7 5.7 20.2 7.9" stroke={p.stroke} strokeWidth={sw} />
              <path d="M7.3 8.4C6.9 9 6.8 9.8 7.1 10.6" stroke={p.accent} strokeWidth={1.65} />
            </g>
          ),
        },

  'thumbs-up': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect x="3.2" y="10.4" width="4.2" height="9.8" rx="1.8" fill={p.solidAccent} />
              <path className="orias-ico-tilt-rock" d="M8.8 10.4L12.1 4.2C12.6 3.3 13.9 3.3 14.4 4.2C14.7 4.8 14.7 5.6 14.5 6.3L13.6 9.4H18.4C19.8 9.4 20.8 10.7 20.5 12.1L19.3 17.9C19 19.2 17.8 20.2 16.4 20.2H8.8V10.4Z" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="3.6" y="10.6" width="4" height="9.2" rx="1.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M7.8 10.8L11.6 4.4C12.1 3.6 13.4 3.6 13.8 4.6C14 5.2 14 5.9 13.8 6.5L13 9.6H18.2C19.4 9.6 20.3 10.7 20 11.9L18.9 17.5C18.6 18.8 17.5 19.8 16.2 19.8H8" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  'thumbs-down': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect x="16.6" y="3.8" width="4.2" height="9.8" rx="1.8" fill={p.solidAccent} />
              <path className="orias-ico-slide-down" d="M15.2 13.6L11.9 19.8C11.4 20.7 10.1 20.7 9.6 19.8C9.3 19.2 9.3 18.4 9.5 17.7L10.4 14.6H5.6C4.2 14.6 3.2 13.3 3.5 11.9L4.7 6.1C5 4.8 6.2 3.8 7.6 3.8H15.2V13.6Z" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="16.4" y="4.2" width="4" height="9.2" rx="1.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M16.2 13.2L12.4 19.6C11.9 20.4 10.6 20.4 10.2 19.4C10 18.8 10 18.1 10.2 17.5L11 14.4H5.8C4.6 14.4 3.7 13.3 4 12.1L5.1 6.5C5.4 5.2 6.5 4.2 7.8 4.2H16" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  smile: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="9.2" cy="10.2" r="1.25" fill="black" />
              <circle cx="14.8" cy="10.2" r="1.25" fill="black" />
              <path d="M8.6 14.4C9.5 15.8 10.7 16.4 12 16.4C13.3 16.4 14.5 15.8 15.4 14.4" stroke="black" strokeWidth="1.9" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-line-draw" d="M8.6 14.4C9.5 15.8 10.7 16.4 12 16.4C13.3 16.4 14.5 15.8 15.4 14.4" stroke={p.solidAccent} strokeWidth={1.9} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="9.2" cy="10.2" r="1.1" fill={p.stroke} stroke="none" />
              <circle cx="14.8" cy="10.2" r="1.1" fill={p.stroke} stroke="none" />
              <path d="M8.8 14.4C9.6 15.7 10.7 16.3 12 16.3C13.3 16.3 14.4 15.7 15.2 14.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  gift: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="12" y1="8.4" x2="12" y2="20.6" stroke="black" strokeWidth="2.4" />
            </>
          ),
          content: (
            <g key={animKey}>
              <g className="orias-ico-home-lift">
                <path d="M12 7.6C12 5.4 10.6 3.8 8.9 3.8C7.6 3.8 6.8 4.7 6.8 5.8C6.8 7 8 7.6 12 7.6ZM12 7.6C12 5.4 13.4 3.8 15.1 3.8C16.4 3.8 17.2 4.7 17.2 5.8C17.2 7 16 7.6 12 7.6Z" stroke={p.solidAccent} strokeWidth={1.9} />
                <rect x="3.2" y="7.6" width="17.6" height="3.6" rx="1.6" fill={p.solidAccent} />
              </g>
              <path className="orias-ico-solid-in" d="M4.8 11.8H19.2V17.6C19.2 19.4 17.8 20.6 16 20.6H8C6.2 20.6 4.8 19.4 4.8 17.6V11.8Z" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="3.4" y="7.8" width="17.2" height="3.6" rx="1.4" stroke={p.accent} strokeWidth={sw} />
              <path d="M18.8 11.6V17.4C18.8 19 17.5 20.2 15.9 20.2H8.1C6.5 20.2 5.2 19 5.2 17.4V11.6" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12" y1="7.8" x2="12" y2="20.2" stroke={p.accent} strokeWidth={sw} />
              <path d="M12 7.6C12 5.6 10.7 4.2 9.1 4.2C7.9 4.2 7.2 5 7.2 6C7.2 7 8.3 7.6 12 7.6ZM12 7.6C12 5.6 13.3 4.2 14.9 4.2C16.1 4.2 16.8 5 16.8 6C16.8 7 15.7 7.6 12 7.6Z" stroke={p.accent} strokeWidth={1.65} />
            </g>
          ),
        },

  reply: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-slide-left">
              <path d="M9.4 5.4L3.6 10.6L9.4 15.8V12.4C14.2 12.4 17.8 14.1 20.4 18.6C19.8 12.2 15.8 8.4 9.4 8.4V5.4Z" fill={`url(#${gradSolidId})`} />
              <circle cx="18.8" cy="17.4" r="1.6" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M9.4 6L4.2 10.6L9.4 15.2" stroke={p.accent} strokeWidth={sw} />
              <path d="M4.6 10.6H13.2C17.1 10.6 19.8 13.2 20 17.8" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  /* ==================== 7. BADGE-USER (Avatar & Badge) ==================== */
  'badge-user': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="11.2" cy="10" r="2.6" fill="black" />
              <path d="M6.8 17.2C7.4 15.1 9.1 14 11.2 14C13.3 14 15 15.1 15.6 17.2" stroke="black" strokeWidth="1.9" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="11.2" cy="12.6" r="8.2" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <g className="orias-ico-pop-badge">
                <circle cx="18.2" cy="6.2" r="3.8" fill={p.solidAccent} />
                <StarSpark cx={18.2} cy={6.2} r={2.2} color={p.solidStart} />
              </g>
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.2 11.6A8 8 0 1 1 13.6 5" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="11.2" cy="10.2" r="2.4" stroke={p.accent} strokeWidth={sw} />
              <path d="M7.2 16.8C7.8 15 9.3 14 11.2 14C13.1 14 14.6 15 15.2 16.8" stroke={p.accent} strokeWidth={sw} />
              <StarSpark cx={18.4} cy={6} r={2.6} color={p.accent} />
            </g>
          ),
        },


  /* ==================== 16. PERSONA-MASKS (Tipologi — Dualitas Karakter / MBTI!) ==================== */
  'persona-masks': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="7.6" cy="9.4" r="1" fill="black" />
              <circle cx="11.4" cy="9.4" r="1" fill="black" />
              <path d="M7.8 12.6C8.6 13.4 10.4 13.4 11.2 12.6" stroke="black" strokeWidth="1.4" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              {/* Secondary persona mask peeking on right */}
              <path
                className="orias-ico-slide-right"
                d="M11.6 9.2C11.6 7.8 12.7 6.8 14.2 6.8H18.4C19.9 6.8 21 7.8 21 9.2V13.4C21 16.4 18.8 18.8 16.3 19.4C13.8 18.8 11.6 16.4 11.6 13.4V9.2Z"
                fill={p.solidAccent}
              />
              {/* Primary persona mask foreground */}
              <path
                className="orias-ico-solid-in"
                d="M3.2 6.8C3.2 5.4 4.3 4.4 5.8 4.4H13.2C14.7 4.4 15.8 5.4 15.8 6.8V11.2C15.8 14.8 13 17.4 9.5 18.2C6 17.4 3.2 14.8 3.2 11.2V6.8Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M15.4 9.6V11.2C15.4 14.5 12.8 17 9.5 17.8C6.2 17 3.6 14.5 3.6 11.2V6.8C3.6 5.6 4.6 4.6 5.8 4.6H13.2C14.2 4.6 15 5.2 15.3 6.1" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="7.4" cy="9.4" r="0.95" fill={p.accent} stroke="none" />
              <circle cx="11.4" cy="9.4" r="0.95" fill={p.accent} stroke="none" />
              <path d="M7.8 12.6C8.6 13.4 10.2 13.4 11 12.6" stroke={p.accent} strokeWidth={1.55} />
              <path d="M16.2 7.6H18.4C19.5 7.6 20.4 8.5 20.4 9.6V13.4C20.4 16.1 18.5 18.2 16.2 18.8C15.1 18.5 14.1 17.9 13.4 17.1" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },
};
