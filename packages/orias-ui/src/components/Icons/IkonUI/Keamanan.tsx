import type { IconGlyphFn } from './types';

/** 14 Keamanan icons — Iconic Orias Broken-Line (Idle) -> Solid-Cutout + Bespoke Motion (Active) */
export const KEAMANAN_ICONS: Record<string, IconGlyphFn> = {
  shield: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path key={`chk-${animKey}`} className="orias-ico-shield-draw" d="M8.6 12.1L11.1 14.5L15.8 9.5" stroke="black" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-solid-in"
                d="M12 2.8L19.4 5.7C20 5.95 20.4 6.5 20.4 7.15V11.8C20.4 16.5 17.1 19.9 12.6 21.25C12.2 21.38 11.8 21.38 11.4 21.25C6.9 19.9 3.6 16.5 3.6 11.8V7.15C3.6 6.5 4 5.95 4.6 5.7L12 2.8Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <path className="orias-ico-shield-draw" d="M8.6 12.1L11.1 14.5L15.8 9.5" stroke={p.solidAccent} strokeWidth={2.1} fill="none" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.4 9.5V11.8C19.4 16.1 16.3 19.4 12 20.8C7.7 19.4 4.6 16.1 4.6 11.8V6.1L12 3.2L17.6 5.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M9 12L11.2 14.2L15.4 9.7" stroke={p.accent} strokeWidth={sw + 0.15} />
            </g>
          ),
        },

  'shield-alert': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="12" y1="8.2" x2="12" y2="12.8" stroke="black" strokeWidth="2.1" strokeLinecap="round" />
              <circle cx="12" cy="15.8" r="1.2" fill="black" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <path
                d="M12 2.8L19.4 5.7C20 5.95 20.4 6.5 20.4 7.15V11.8C20.4 16.5 17.1 19.9 12.6 21.25C12.2 21.38 11.8 21.38 11.4 21.25C6.9 19.9 3.6 16.5 3.6 11.8V7.15C3.6 6.5 4 5.95 4.6 5.7L12 2.8Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <line x1="12" y1="8.2" x2="12" y2="12.6" stroke={p.solidAccent} strokeWidth={2.1} />
              <circle cx="12" cy="15.8" r="1.2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.4 9.5V11.8C19.4 16.1 16.3 19.4 12 20.8C7.7 19.4 4.6 16.1 4.6 11.8V6.1L12 3.2L17.6 5.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12" y1="8.4" x2="12" y2="12.6" stroke={p.accent} strokeWidth={sw} />
              <circle cx="12" cy="15.6" r="1.1" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  lock: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="12" cy="14.4" r="1.6" fill="black" />
              <line x1="12" y1="15.2" x2="12" y2="17.4" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-lock-snap" d="M8 10.6V7.6C8 5.4 9.8 3.6 12 3.6C14.2 3.6 16 5.4 16 7.6V10.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.3} />
              <rect className="orias-ico-solid-in" x="4.6" y="10" width="14.8" height="10.8" rx="3.6" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="12" cy="14.4" r="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M8.2 10.2V7.6C8.2 5.5 9.9 3.8 12 3.8C14.1 3.8 15.8 5.5 15.8 7.6V10.2" stroke={p.accent} strokeWidth={sw} />
              <path d="M19.2 13.6V17C19.2 19 17.6 20.4 15.6 20.4H8.4C6.4 20.4 4.8 19 4.8 17V13.6C4.8 11.6 6.4 10.2 8.4 10.2H15.6C17.1 10.2 18.4 11 18.9 12.2" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="15.2" r="1.35" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  unlock: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="12" cy="14.4" r="1.6" fill="black" />
              <line x1="12" y1="15.2" x2="12" y2="17.4" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-unlock-pop" d="M8 10.6V7.4C8 5.2 9.8 3.4 12 3.4C13.9 3.4 15.5 4.7 15.9 6.5" stroke={p.solidAccent} strokeWidth={2.3} />
              <rect className="orias-ico-solid-in" x="4.6" y="10" width="14.8" height="10.8" rx="3.6" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="12" cy="14.4" r="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M8.2 10.2V7.6C8.2 5.5 9.9 3.8 12 3.8C13.7 3.8 15.2 5 15.7 6.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M19.2 13.6V17C19.2 19 17.6 20.4 15.6 20.4H8.4C6.4 20.4 4.8 19 4.8 17V13.6C4.8 11.6 6.4 10.2 8.4 10.2H15.6C17.1 10.2 18.4 11 18.9 12.2" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="15.2" r="1.35" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  fingerprint: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-line-draw" d="M5.6 10.2A6.6 6.6 0 0 1 18.4 10.2V14.4" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
              <path className="orias-ico-line-draw" style={{ animationDelay: '70ms' }} d="M8.4 10.8A3.6 3.6 0 0 1 15.6 10.8V15.4C15.6 17.4 14.4 19 12.6 19.6" stroke={p.solidAccent} strokeWidth={2.2} />
              <path className="orias-ico-line-draw" style={{ animationDelay: '130ms' }} d="M12 10.8V16.4M8.4 14.2C8.4 16.4 9.4 18.4 11.2 19.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M5.8 10.4A6.4 6.4 0 0 1 18.2 10.4V14.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8.6 11A3.4 3.4 0 0 1 15.4 11V15.2C15.4 17.2 14.2 18.8 12.6 19.4" stroke={p.accent} strokeWidth={sw} />
              <path d="M12 11.2V16.2M8.6 14.4C8.6 16.4 9.6 18.2 11 19.4" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  'check-bezel': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M8.4 12.2L11 14.8L16 9.4" stroke="black" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-shield-draw" d="M8.4 12.2L11 14.8L16 9.4" stroke={p.solidAccent} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8.6 12.2L11 14.6L15.8 9.6" stroke={p.accent} strokeWidth={sw + 0.15} />
            </g>
          ),
        },

  'alert-chamfer': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="12" y1="9.2" x2="12" y2="13.6" stroke="black" strokeWidth="2.1" strokeLinecap="round" />
              <circle cx="12" cy="16.6" r="1.2" fill="black" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-home-lift">
              <path
                d="M10.1 4.4C10.9 3 13.1 3 13.9 4.4L20.8 16.8C21.6 18.2 20.6 20 19 20H5C3.4 20 2.4 18.2 3.2 16.8L10.1 4.4Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <line x1="12" y1="9.2" x2="12" y2="13.4" stroke={p.solidAccent} strokeWidth={2.1} />
              <circle cx="12" cy="16.6" r="1.2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M18.6 13.4L20.4 16.8C21.1 18.1 20.2 19.6 18.8 19.6H5.2C3.8 19.6 2.9 18.1 3.6 16.8L10.4 4.8C11.1 3.5 12.9 3.5 13.6 4.8L16.4 9.6" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12" y1="9.6" x2="12" y2="13.4" stroke={p.accent} strokeWidth={sw} />
              <circle cx="12" cy="16.4" r="1.1" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  'info-prism': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="12" cy="8.2" r="1.25" fill="black" />
              <line x1="12" y1="11.4" x2="12" y2="16.4" stroke="black" strokeWidth="2.1" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="12" cy="8.2" r="1.2" fill={p.solidAccent} />
              <line className="orias-ico-slide-up" x1="12" y1="11.6" x2="12" y2="16.4" stroke={p.solidAccent} strokeWidth={2.1} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="8.2" r="1.1" fill={p.accent} stroke="none" />
              <line x1="12" y1="11.4" x2="12" y2="16.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'help-circle': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M9.6 9.4C9.8 8.1 10.8 7.4 12.1 7.4C13.5 7.4 14.6 8.3 14.6 9.5C14.6 10.6 13.7 11.2 12.7 11.7C12.2 12 12 12.4 12 13.2" stroke="black" strokeWidth="2" strokeLinecap="round" fill="none" />
              <circle cx="12" cy="16.4" r="1.2" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="12" cy="16.4" r="1.25" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M9.8 9.4C10 8.2 10.9 7.6 12.1 7.6C13.4 7.6 14.4 8.4 14.4 9.5C14.4 10.5 13.5 11.1 12.6 11.6C12.2 11.9 12 12.3 12 13.1" stroke={p.accent} strokeWidth={sw} />
              <circle cx="12" cy="16.2" r="1.1" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  ban: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="6.4" y1="6.4" x2="17.6" y2="17.6" stroke="black" strokeWidth="2.6" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <line className="orias-ico-line-draw" x1="6.8" y1="6.8" x2="17.2" y2="17.2" stroke={p.solidAccent} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="12" cy="12" r="8.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="6.2" y1="6.2" x2="17.8" y2="17.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  power: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M7.2 6.2A7.8 7.8 0 1 0 16.8 6.2" stroke={`url(#${gradSolidId})`} strokeWidth={2.6} />
              <line className="orias-ico-slide-down" x1="12" y1="3.4" x2="12" y2="11.8" stroke={p.solidAccent} strokeWidth={2.6} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M7.4 6.4A7.6 7.6 0 1 0 16.6 6.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12" y1="3.6" x2="12" y2="11.6" stroke={p.accent} strokeWidth={sw + 0.2} />
            </g>
          ),
        },

  'log-in': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M12.6 4H17.2C19.2 4 20.6 5.4 20.6 7.4V16.6C20.6 18.6 19.2 20 17.2 20H12.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <g className="orias-ico-slide-right">
                <line x1="3.6" y1="12" x2="14.6" y2="12" stroke={p.solidAccent} strokeWidth={2.4} />
                <path d="M11 8.4L14.8 12L11 15.6" stroke={p.solidAccent} strokeWidth={2.4} />
              </g>
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M12.8 4.2H17C18.8 4.2 20.2 5.6 20.2 7.4V16.6C20.2 18.4 18.8 19.8 17 19.8H12.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M3.8 12H14.4M11 8.6L14.4 12L11 15.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'log-out': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M11.4 4H6.8C4.8 4 3.4 5.4 3.4 7.4V16.6C3.4 18.6 4.8 20 6.8 20H11.4" stroke={`url(#${gradSolidId})`} strokeWidth={2.4} />
              <g className="orias-ico-slide-right">
                <line x1="9.4" y1="12" x2="20.4" y2="12" stroke={p.solidAccent} strokeWidth={2.4} />
                <path d="M16.8 8.4L20.6 12L16.8 15.6" stroke={p.solidAccent} strokeWidth={2.4} />
              </g>
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M11.2 4.2H7C5.2 4.2 3.8 5.6 3.8 7.4V16.6C3.8 18.4 5.2 19.8 7 19.8H11.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M9.6 12H20.2M16.8 8.6L20.2 12L16.8 15.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  scan: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M4.2 8.4V6.6C4.2 5.2 5.2 4.2 6.6 4.2H8.4M15.6 4.2H17.4C18.8 4.2 19.8 5.2 19.8 6.6V8.4M19.8 15.6V17.4C19.8 18.8 18.8 19.8 17.4 19.8H15.6M8.4 19.8H6.6C5.2 19.8 4.2 18.8 4.2 17.4V15.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.5} />
              <line className="orias-ico-slide-down" x1="5.6" y1="12" x2="18.4" y2="12" stroke={p.solidAccent} strokeWidth={2.4} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M4.2 8.4V6.6C4.2 5.3 5.3 4.2 6.6 4.2H8.4M15.6 4.2H17.4C18.7 4.2 19.8 5.3 19.8 6.6V8.4M19.8 15.6V17.4C19.8 18.7 18.7 19.8 17.4 19.8H15.6M8.4 19.8H6.6C5.3 19.8 4.2 18.7 4.2 17.4V15.6" stroke={p.stroke} strokeWidth={sw} />
              <line x1="6.4" y1="12" x2="17.6" y2="12" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },
};
