import type { IconGlyphFn } from './types';

/** 18 Aksi icons — Iconic Orias Broken-Line (Idle) -> Solid-Cutout + Bespoke Motion (Active) */
export const AKSI_ICONS: Record<string, IconGlyphFn> = {
  'plus-chamfer': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M12 7.8V16.2M7.8 12H16.2" stroke="black" strokeWidth="2.3" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.4" y="3.4" width="17.2" height="17.2" rx="5.4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-grid-diamond" d="M12 8V16M8 12H16" stroke={p.solidAccent} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.2 10.6V15.2C20.2 18 18 20.2 15.2 20.2H8.8C6 20.2 3.8 18 3.8 15.2V8.8C3.8 6 6 3.8 8.8 3.8H14.6" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12 8.2V15.8M8.2 12H15.8" stroke={p.accent} strokeWidth={sw + 0.1} />
            </g>
          ),
        },

  minus: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="7.8" y1="12" x2="16.2" y2="12" stroke="black" strokeWidth="2.3" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.4" y="3.4" width="17.2" height="17.2" rx="5.4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <line className="orias-ico-book-open" x1="8" y1="12" x2="16" y2="12" stroke={p.solidAccent} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.2 10.6V15.2C20.2 18 18 20.2 15.2 20.2H8.8C6 20.2 3.8 18 3.8 15.2V8.8C3.8 6 6 3.8 8.8 3.8H14.6" stroke={p.stroke} strokeWidth={sw} />
              <line x1="8.2" y1="12" x2="15.8" y2="12" stroke={p.accent} strokeWidth={sw + 0.1} />
            </g>
          ),
        },

  close: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M9 9L15 15M15 9L9 15" stroke="black" strokeWidth="2.2" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="9" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-grid-diamond" d="M9 9L15 15M15 9L9 15" stroke={p.solidAccent} strokeWidth={2.1} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 8.6A8.6 8.6 0 1 1 15.4 4.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M9.2 9.2L14.8 14.8M14.8 9.2L9.2 14.8" stroke={p.accent} strokeWidth={sw + 0.1} />
            </g>
          ),
        },

  check: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M7.8 12.2L10.8 15.2L16.6 9.2" stroke="black" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.4" y="3.4" width="17.2" height="17.2" rx="5.4" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path className="orias-ico-shield-draw" d="M7.8 12.2L10.8 15.2L16.6 9.2" stroke={p.solidAccent} strokeWidth={2.2} fill="none" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.2 10.6V15.2C20.2 18 18 20.2 15.2 20.2H8.8C6 20.2 3.8 18 3.8 15.2V8.8C3.8 6 6 3.8 8.8 3.8H14.6" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8.2 12.2L10.9 14.9L16.2 9.4" stroke={p.accent} strokeWidth={sw + 0.15} />
            </g>
          ),
        },

  edit: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="13.2" y1="6.4" x2="17.6" y2="10.8" stroke="black" strokeWidth="1.6" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-tilt-rock"
                d="M14.8 4.1C15.9 3 17.7 3 18.8 4.1L19.9 5.2C21 6.3 21 8.1 19.9 9.2L10.4 18.7L5.2 19.8L6.3 14.6L14.8 4.1Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <line className="orias-ico-line-draw" x1="12.6" y1="20.4" x2="20.4" y2="20.4" stroke={p.solidAccent} strokeWidth={2.3} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M16.2 4.3C17.2 3.3 18.8 3.3 19.8 4.3C20.8 5.3 20.8 6.9 19.8 7.9L10.4 17.3L5.6 18.5L6.8 13.7L13.5 7" stroke={p.stroke} strokeWidth={sw} />
              <line x1="13.8" y1="6.8" x2="17.4" y2="10.4" stroke={p.accent} strokeWidth={sw} />
              <line x1="12.4" y1="20" x2="20.2" y2="20" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  trash: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="10" y1="12.2" x2="10" y2="16.8" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="14" y1="12.2" x2="14" y2="16.8" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <g className="orias-ico-lid-open">
                <path d="M8.8 5.6V4.6C8.8 3.7 9.5 3 10.4 3H13.6C14.5 3 15.2 3.7 15.2 4.6V5.6" stroke={p.solidAccent} strokeWidth={2} />
                <rect x="4" y="5.6" width="16" height="2.6" rx="1.3" fill={p.solidAccent} />
              </g>
              <path
                className="orias-ico-solid-in"
                d="M5.6 9.4H18.4L17.6 18.2C17.4 19.8 16.1 21 14.5 21H9.5C7.9 21 6.6 19.8 6.4 18.2L5.6 9.4Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M4.6 6.8H19.4M9.2 6.6V4.8C9.2 4 9.8 3.4 10.6 3.4H13.4C14.2 3.4 14.8 4 14.8 4.8V6.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M18 9.6L17.4 17.8C17.3 19.3 16 20.5 14.5 20.5H9.5C8 20.5 6.7 19.3 6.6 17.8L6 7.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="10.2" y1="11.6" x2="10.2" y2="16.4" stroke={p.accent} strokeWidth={sw} />
              <line x1="13.8" y1="11.6" x2="13.8" y2="16.4" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  copy: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect x="3.4" y="3.4" width="11.8" height="11.8" rx="3.4" fill={p.solidAccent} />
              <rect className="orias-ico-launch-ne" x="8.6" y="8.6" width="12" height="12" rx="3.5" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20 13.2V16.6C20 18.5 18.5 20 16.6 20H11.6C9.7 20 8.2 18.5 8.2 16.6V11.6C8.2 9.7 9.7 8.2 11.6 8.2H16.6C17.9 8.2 19 8.9 19.6 10" stroke={p.stroke} strokeWidth={sw} />
              <path d="M5.8 15.2H5.2C4.1 15.2 3.4 14.4 3.4 13.3V5.4C3.4 4.3 4.2 3.5 5.3 3.5H13.2C14.3 3.5 15.1 4.2 15.1 5.3V5.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  download: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M3.6 14.4C3.6 13.7 4.2 13.2 4.9 13.2H7.2C7.8 13.2 8.2 13.6 8.4 14.1C8.8 15.4 10.2 16.3 12 16.3C13.8 16.3 15.2 15.4 15.6 14.1C15.8 13.6 16.2 13.2 16.8 13.2H19.1C19.8 13.2 20.4 13.7 20.4 14.4V17C20.4 19 18.8 20.6 16.8 20.6H7.2C5.2 20.6 3.6 19 3.6 17V14.4Z" fill={`url(#${gradSolidId})`} />
              <g className="orias-ico-slide-down">
                <line x1="12" y1="3.8" x2="12" y2="13.2" stroke={p.solidAccent} strokeWidth={2.4} />
                <path d="M8.4 10.1L12 13.7L15.6 10.1" stroke={p.solidAccent} strokeWidth={2.4} />
              </g>
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M4.2 14.2V16.6C4.2 18.4 5.6 19.8 7.4 19.8H16.6C18.4 19.8 19.8 18.4 19.8 16.6V14.2" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12" y1="4.2" x2="12" y2="14" stroke={p.accent} strokeWidth={sw} />
              <path d="M8.5 10.6L12 14.2L15.5 10.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  upload: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M3.6 14.4C3.6 13.7 4.2 13.2 4.9 13.2H19.1C19.8 13.2 20.4 13.7 20.4 14.4V17C20.4 19 18.8 20.6 16.8 20.6H7.2C5.2 20.6 3.6 19 3.6 17V14.4Z" fill={`url(#${gradSolidId})`} />
              <g className="orias-ico-slide-up">
                <line x1="12" y1="13" x2="12" y2="4" stroke={p.solidAccent} strokeWidth={2.4} />
                <path d="M8.4 7.4L12 3.8L15.6 7.4" stroke={p.solidAccent} strokeWidth={2.4} />
              </g>
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M4.2 14.2V16.6C4.2 18.4 5.6 19.8 7.4 19.8H16.6C18.4 19.8 19.8 18.4 19.8 16.6V14.2" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12" y1="14" x2="12" y2="4.4" stroke={p.accent} strokeWidth={sw} />
              <path d="M8.5 7.8L12 4.2L15.5 7.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  share: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path d="M8.6 10.8L15.4 7.2M8.6 13.2L15.4 16.8" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
              <circle className="orias-ico-solid-in" cx="6.2" cy="12" r="3" fill={`url(#${gradSolidId})`} />
              <circle className="orias-ico-pop-badge" cx="17.8" cy="6.2" r="3" fill={p.solidAccent} />
              <circle className="orias-ico-pop-badge" style={{ animationDelay: '90ms' }} cx="17.8" cy="17.8" r="3" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="6.2" cy="12" r="2.7" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="17.8" cy="6.2" r="2.7" stroke={p.accent} strokeWidth={sw} />
              <circle cx="17.8" cy="17.8" r="2.7" stroke={p.stroke} strokeWidth={sw} />
              <line x1="8.7" y1="10.7" x2="15.3" y2="7.4" stroke={p.accent} strokeWidth={sw} />
              <line x1="8.7" y1="13.3" x2="15.3" y2="16.6" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  send: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="10.2" y1="13.8" x2="18.6" y2="5.4" stroke="black" strokeWidth="1.9" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-launch-ne">
              <path
                d="M20.4 4.8L14.4 20.1C13.9 21.2 12.4 21.2 11.9 20L9.5 14.5L4 12.1C2.8 11.6 2.8 10.1 3.9 9.6L19.2 3.6C20.2 3.2 20.8 3.8 20.4 4.8Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle cx="17.4" cy="6.6" r="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M18.4 7.6L14 19.6C13.6 20.5 12.4 20.5 12 19.6L9.7 14.3L4.4 12C3.5 11.6 3.5 10.4 4.4 10L19.1 4.2C19.8 3.9 20.3 4.6 19.8 5.2" stroke={p.stroke} strokeWidth={sw} />
              <line x1="9.8" y1="14.2" x2="16.8" y2="7.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  search: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M8.2 8.8C8.8 7.8 9.9 7.2 11 7.2" stroke="black" strokeWidth="1.7" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <circle cx="10.8" cy="10.8" r="7" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <line x1="16.2" y1="16.2" x2="20.4" y2="20.4" stroke={p.solidAccent} strokeWidth={2.7} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M16.9 12.8A6.5 6.5 0 1 1 13.8 5" stroke={p.stroke} strokeWidth={sw} />
              <line x1="15.7" y1="15.7" x2="20.2" y2="20.2" stroke={p.accent} strokeWidth={sw + 0.3} />
              <path d="M8.4 8.6C9 7.8 10 7.4 11 7.4" stroke={p.accent} strokeWidth={1.55} />
            </g>
          ),
        },

  sliders: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <line x1="3.8" y1="6.8" x2="20.2" y2="6.8" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
              <line x1="3.8" y1="12" x2="20.2" y2="12" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
              <line x1="3.8" y1="17.2" x2="20.2" y2="17.2" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
              <circle className="orias-ico-slide-right" cx="9.2" cy="6.8" r="2.7" fill={p.solidAccent} />
              <circle className="orias-ico-slide-left" cx="15.2" cy="12" r="2.7" fill={`url(#${gradSolidId})`} />
              <circle className="orias-ico-slide-right" cx="10.2" cy="17.2" r="2.7" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <line x1="4" y1="7" x2="6.2" y2="7" stroke={p.stroke} strokeWidth={sw} />
              <line x1="11.2" y1="7" x2="20" y2="7" stroke={p.stroke} strokeWidth={sw} />
              <line x1="4" y1="12" x2="12.8" y2="12" stroke={p.stroke} strokeWidth={sw} />
              <line x1="17.8" y1="12" x2="20" y2="12" stroke={p.stroke} strokeWidth={sw} />
              <line x1="4" y1="17" x2="7.2" y2="17" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12.2" y1="17" x2="20" y2="17" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="8.7" cy="7" r="2.3" stroke={p.accent} strokeWidth={sw} />
              <circle cx="15.3" cy="12" r="2.3" stroke={p.accent} strokeWidth={sw} />
              <circle cx="9.7" cy="17" r="2.3" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  filter: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-slide-down"
                d="M3.8 5.2C3.8 4.2 4.6 3.5 5.6 3.5H18.4C19.4 3.5 20.2 4.2 20.2 5.2V6.4C20.2 7.2 19.9 8 19.3 8.6L14.5 13.4V18.8C14.5 19.7 13.5 20.3 12.7 19.8L10.3 18.4C9.8 18.1 9.5 17.5 9.5 16.9V13.4L4.7 8.6C4.1 8 3.8 7.2 3.8 6.4V5.2Z"
                fill={`url(#${gradSolidId})`}
              />
              <circle className="orias-ico-pop-badge" cx="17.6" cy="17.6" r="2.2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 6.8C19.7 7.5 19.4 8.1 18.9 8.6L14.4 13.1V18.6C14.4 19.3 13.6 19.8 12.9 19.4L10.4 18C9.9 17.7 9.6 17.2 9.6 16.6V13.1L5.1 8.6C4.5 8 4.2 7.2 4.2 6.4V5.4C4.2 4.5 4.9 3.8 5.8 3.8H18" stroke={p.stroke} strokeWidth={sw} />
              <line x1="8.4" y1="7.4" x2="15.6" y2="7.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  refresh: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-spin-snap">
              <path d="M19.6 12A7.6 7.6 0 1 1 16.8 6.1" stroke={`url(#${gradSolidId})`} strokeWidth={2.5} />
              <path d="M16.2 3.4L19.8 6.8L15.2 8.2L16.2 3.4Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.5 12.6A7.6 7.6 0 1 1 17.1 6.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M17.4 3.8V7.4H13.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  eye: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="12" cy="12" r="3.6" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-solid-in"
                d="M2.6 12C4.4 7.6 7.9 5.2 12 5.2C16.1 5.2 19.6 7.6 21.4 12C19.6 16.4 16.1 18.8 12 18.8C7.9 18.8 4.4 16.4 2.6 12Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle className="orias-ico-pop-badge" cx="12" cy="12" r="2.2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.6 13.6C18.8 16.8 15.6 18.6 12 18.6C8.1 18.6 4.7 16.2 3 12C4.7 7.8 8.1 5.4 12 5.4C15.1 5.4 17.9 6.8 19.8 9.4" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="12" r="2.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'eye-off': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="4.4" y1="4.4" x2="19.6" y2="19.6" stroke="black" strokeWidth="3.2" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-solid-in"
                d="M2.6 12C4.4 7.6 7.9 5.2 12 5.2C16.1 5.2 19.6 7.6 21.4 12C19.6 16.4 16.1 18.8 12 18.8C7.9 18.8 4.4 16.4 2.6 12Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <line className="orias-ico-line-draw" x1="4.2" y1="4.2" x2="19.8" y2="19.8" stroke={p.solidAccent} strokeWidth={2.3} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M10.4 5.6C10.9 5.5 11.5 5.4 12 5.4C15.9 5.4 19.3 7.8 21 12C20.4 13.5 19.5 14.8 18.4 15.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M14.2 18.3C13.5 18.5 12.8 18.6 12 18.6C8.1 18.6 4.7 16.2 3 12C3.8 10.1 5 8.5 6.5 7.4" stroke={p.stroke} strokeWidth={sw} />
              <line x1="4.2" y1="4.2" x2="19.8" y2="19.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'more-horizontal': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <circle className="orias-ico-chat-dot" style={{ animationDelay: '0ms' }} cx="6" cy="12" r="2.3" fill={`url(#${gradSolidId})`} />
              <circle className="orias-ico-chat-dot" style={{ animationDelay: '85ms' }} cx="12" cy="12" r="2.3" fill={p.solidAccent} />
              <circle className="orias-ico-chat-dot" style={{ animationDelay: '170ms' }} cx="18" cy="12" r="2.3" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <circle cx="6.2" cy="12" r="1.8" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="12" cy="12" r="1.8" stroke={p.accent} strokeWidth={sw} />
              <circle cx="17.8" cy="12" r="1.8" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  /* ==================== 5. CURSOR-CLICK (Tombol Interaktif) ==================== */
  'cursor-click': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-pop-badge" d="M5.4 4.2V6.6M3.4 8.6H5.8M8.8 5L10.4 3.4" stroke={p.solidAccent} strokeWidth={2.2} />
              <path
                className="orias-ico-launch-ne"
                d="M8.6 7.6L19.8 12.4C20.7 12.8 20.6 14.1 19.6 14.3L14.8 15.4L13.6 20.2C13.3 21.1 12 21.2 11.6 20.3L7.2 9.1C6.8 8.1 7.7 7.2 8.6 7.6Z"
                fill={`url(#${gradSolidId})`}
              />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M12.6 18.8L11.6 19.6L7.6 8.6L18.6 12.6L14.4 14.2L13.2 16.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M5.2 4V6.2M3.2 8.2H5.4M8.6 4.8L10.2 3.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },


  /* ==================== 10. FORM-INPUT (Formulir & Input) ==================== */
  'form-input': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="12.2" y1="13.4" x2="17.2" y2="13.4" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <line className="orias-ico-slide-right" x1="4" y1="5.4" x2="11.4" y2="5.4" stroke={p.solidAccent} strokeWidth={2.4} />
              <rect className="orias-ico-solid-in" x="2.8" y="8.4" width="18.4" height="10" rx="3.8" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <line className="orias-ico-bar-grow" x1="8.2" y1="10.8" x2="8.2" y2="16" stroke={p.solidAccent} strokeWidth={2.1} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <line x1="4.2" y1="5.6" x2="10.8" y2="5.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M20.8 13.8V14.8C20.8 16.8 19.2 18.4 17.2 18.4H6.8C4.8 18.4 3.2 16.8 3.2 14.8V12.2C3.2 10.2 4.8 8.6 6.8 8.6H17.2C18.8 8.6 20.2 9.6 20.6 11.1" stroke={p.stroke} strokeWidth={sw} />
              <line x1="8" y1="11.2" x2="8" y2="15.8" stroke={p.accent} strokeWidth={sw + 0.15} />
              <line x1="11.6" y1="13.5" x2="16.6" y2="13.5" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

};
