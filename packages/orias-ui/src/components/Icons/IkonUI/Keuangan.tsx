import { StarSpark, type IconGlyphFn } from './types';

/** 18 Keuangan icons — Iconic Orias Broken-Line (Idle) -> Solid-Cutout + Bespoke Motion (Active) */
export const KEUANGAN_ICONS: Record<string, IconGlyphFn> = {
  wallet: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <rect x="13.9" y="11" width="7.6" height="5.4" rx="2.7" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-wallet-card" d="M5.6 8.2L15.4 4.8C16.8 4.35 18.2 5.1 18.6 6.45L19.1 8.4H5.6V8.2Z" fill={p.solidAccent} />
              <rect className="orias-ico-solid-in" x="3" y="7.6" width="17.8" height="12.8" rx="4.1" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <rect className="orias-ico-wallet-clasp" x="15.1" y="12" width="5.8" height="3.4" rx="1.7" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M6.4 7.6L14.5 5.1C15.7 4.7 17 5.4 17.3 6.6L17.6 7.6" stroke={p.accent} strokeWidth={sw} />
              <path d="M20.4 10.6C20.4 8.9 19 7.6 17.3 7.6H6.5C4.8 7.6 3.4 9 3.4 10.7V16.7C3.4 18.4 4.8 19.8 6.5 19.8H17.3C19 19.8 20.4 18.4 20.4 16.7V16.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M16.2 11.4H20.8V16H16.2C14.95 16 14 15.05 14 13.7C14 12.45 14.95 11.4 16.2 11.4Z" stroke={p.accent} strokeWidth={sw} />
              <circle cx="16.4" cy="13.7" r="0.95" fill={p.stroke} stroke="none" />
            </g>
          ),
        },

  coins: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <circle className="orias-ico-slide-down" style={{ animationDelay: '70ms' }} cx="15" cy="14.2" r="5.6" fill={p.solidAccent} />
              <circle className="orias-ico-solid-in" cx="9.4" cy="9.8" r="5.8" fill={`url(#${gradSolidId})`} />
              <StarSpark cx={9.4} cy={9.8} r={2.3} color={p.solidAccent} className="orias-ico-pop-badge" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M14.4 7.8A5.4 5.4 0 1 0 9.4 15.2" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="15" cy="14.4" r="5.2" stroke={p.accent} strokeWidth={sw} />
              <StarSpark cx={9.4} cy={9.8} r={1.8} color={p.accent} />
            </g>
          ),
        },

  billing: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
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
              <rect className="orias-ico-solid-in" x="4.4" y="3.2" width="15.2" height="17.6" rx="3.8" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="15.4" cy="16.4" r="2.2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.4 9.6V17.2C19.4 19 18 20.4 16.2 20.4H7.8C6 20.4 4.6 19 4.6 17.2V6.8C4.6 5 6 3.6 7.8 3.6H16.2C17.6 3.6 18.8 4.5 19.2 5.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8.2 9.4H15.8M8.2 13.2H13.2" stroke={p.accent} strokeWidth={sw} />
              <circle cx="15.4" cy="16.4" r="1.4" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  'credit-card': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <rect x="3" y="8.8" width="18" height="2.4" fill="black" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <rect x="3" y="5.4" width="18" height="13.2" rx="3.6" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <rect className="orias-ico-pop-badge" x="6" y="13.4" width="4.4" height="2.6" rx="1" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.6 12.2V15.2C20.6 17.1 19.1 18.6 17.2 18.6H6.8C4.9 18.6 3.4 17.1 3.4 15.2V8.8C3.4 6.9 4.9 5.4 6.8 5.4H17.2C18.8 5.4 20.1 6.4 20.5 7.9" stroke={p.stroke} strokeWidth={sw} />
              <line x1="3.6" y1="9.8" x2="20.4" y2="9.8" stroke={p.accent} strokeWidth={sw} />
              <line x1="6.8" y1="14.6" x2="10.6" y2="14.6" stroke={p.accent} strokeWidth={sw + 0.2} />
            </g>
          ),
        },

  receipt: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M8.2 9H15.8M8.2 12.6H13.6" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-slide-down">
              <path
                d="M5.2 5.4C5.2 4.1 6.3 3 7.6 3H16.4C17.7 3 18.8 4.1 18.8 5.4V20.6L16.2 18.8L14 20.6L12 18.8L10 20.6L7.8 18.8L5.2 20.6V5.4Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle cx="15.2" cy="15.8" r="1.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M18.6 9.8V20.2L16.2 18.6L14 20.2L12 18.6L10 20.2L7.8 18.6L5.4 20.2V5.6C5.4 4.3 6.5 3.4 7.8 3.4H16.2C17.4 3.4 18.4 4.3 18.6 5.5" stroke={p.stroke} strokeWidth={sw} />
              <path d="M8.6 9H15.4M8.6 12.8H13.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'chart-bar': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-bar-grow" style={{ animationDelay: '0ms' }} x="3.4" y="12.4" width="4.5" height="8.4" rx="2.25" fill={`url(#${gradSolidId})`} opacity={0.7} />
              <rect className="orias-ico-bar-grow" style={{ animationDelay: '75ms' }} x="9.75" y="8.2" width="4.5" height="12.6" rx="2.25" fill={`url(#${gradSolidId})`} opacity={0.88} />
              <rect className="orias-ico-bar-grow" style={{ animationDelay: '150ms' }} x="16.1" y="5" width="4.5" height="15.8" rx="2.25" fill={`url(#${gradSolidId})`} />
              <StarSpark cx={18.35} cy={2.6} r={2.1} color={p.solidAccent} className="orias-ico-pop-badge" style={{ animationDelay: '210ms' }} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="3.6" y="12.6" width="4.2" height="7.8" rx="2.1" stroke={p.stroke} strokeWidth={sw} />
              <rect x="9.9" y="8.4" width="4.2" height="12" rx="2.1" stroke={p.accent} strokeWidth={sw} />
              <path d="M16.2 8.2V6.9C16.2 5.75 17.15 4.8 18.3 4.8C19.45 4.8 20.4 5.75 20.4 6.9V18.3C20.4 19.45 19.45 20.4 18.3 20.4C17.15 20.4 16.2 19.45 16.2 18.3V11.6" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  'trending-up': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-line-draw" d="M3.6 17L9.4 11.2L13.2 14.8L20 7.4" stroke={`url(#${gradSolidId})`} strokeWidth={2.6} />
              <path className="orias-ico-launch-ne" d="M15 7H20.4V12.4" stroke={p.solidAccent} strokeWidth={2.5} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M3.8 17L9.4 11.4L13.2 15L19.6 7.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M15.2 7.4H20V12.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'trending-down': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-line-draw" d="M3.6 7L9.4 12.8L13.2 9.2L20 16.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.6} />
              <path className="orias-ico-slide-down" d="M15 17H20.4V11.6" stroke={p.solidAccent} strokeWidth={2.5} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M3.8 7L9.4 12.6L13.2 9L19.6 16.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M15.2 16.6H20V11.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'pie-chart': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-solid-in" d="M11.2 4.2A8.2 8.2 0 1 0 19.8 12.8H11.2V4.2Z" fill={`url(#${gradSolidId})`} />
              <path className="orias-ico-launch-ne" d="M13.4 3.4A7.6 7.6 0 0 1 20.6 10.6H13.4V3.4Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M11.2 4.4A8 8 0 1 0 19.6 12.8H11.2V4.4Z" stroke={p.stroke} strokeWidth={sw} />
              <path d="M13.8 3.6A7.2 7.2 0 0 1 20.4 10.2H13.8V3.6Z" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  percent: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <line className="orias-ico-line-draw" x1="18.6" y1="5.4" x2="5.4" y2="18.6" stroke={`url(#${gradSolidId})`} strokeWidth={2.6} />
              <circle className="orias-ico-pop-badge" cx="7.4" cy="7.4" r="3" fill={p.solidAccent} />
              <circle className="orias-ico-pop-badge" style={{ animationDelay: '100ms' }} cx="16.6" cy="16.6" r="3" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="7.4" cy="7.4" r="2.6" stroke={p.accent} strokeWidth={sw} />
              <circle cx="16.6" cy="16.6" r="2.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  'shopping-bag': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="9.2" cy="12" r="1.2" fill="black" />
              <circle cx="14.8" cy="12" r="1.2" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-home-lift" d="M8.6 8V6.8C8.6 4.9 10.1 3.4 12 3.4C13.9 3.4 15.4 4.9 15.4 6.8V8" stroke={p.solidAccent} strokeWidth={2.2} />
              <path className="orias-ico-solid-in" d="M5.2 8.2H18.8L19.8 17.6C20 19.4 18.6 20.8 16.8 20.8H7.2C5.4 20.8 4 19.4 4.2 17.6L5.2 8.2Z" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M8.8 8.2V6.8C8.8 5 10.2 3.6 12 3.6C13.8 3.6 15.2 5 15.2 6.8V8.2" stroke={p.accent} strokeWidth={sw} />
              <path d="M19.2 12.6L19.6 17.4C19.8 19 18.5 20.4 16.8 20.4H7.2C5.5 20.4 4.2 19 4.4 17.4L5.2 8.4H18.8" stroke={p.stroke} strokeWidth={sw} />
            </g>
          ),
        },

  cart: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-slide-right">
              <path d="M3.2 4.6H5.6L7.6 14.4C7.8 15.3 8.6 16 9.6 16H17.4C18.4 16 19.2 15.3 19.4 14.3L20.8 7.8H6.6" fill={`url(#${gradSolidId})`} stroke={`url(#${gradSolidId})`} strokeWidth={1.6} />
              <circle cx="9.6" cy="19.6" r="1.9" fill={p.solidAccent} />
              <circle cx="17.2" cy="19.6" r="1.9" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M3.4 4.8H5.8L7.8 14.2C8 15.1 8.8 15.8 9.7 15.8H17.2C18.1 15.8 18.9 15.1 19.1 14.2L20.4 8.2H9.6" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="9.8" cy="19.4" r="1.6" stroke={p.accent} strokeWidth={sw} />
              <circle cx="17" cy="19.4" r="1.6" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  store: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <rect x="9.6" y="14.2" width="4.8" height="6.8" rx="1.6" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-home-lift" d="M3.4 9.2L5 4.2H19L20.6 9.2C20.6 10.6 19.4 11.6 18 11.6C16.8 11.6 15.8 10.8 15.5 9.8C15.1 10.8 14.1 11.6 12.8 11.6H11.2C9.9 11.6 8.9 10.8 8.5 9.8C8.2 10.8 7.2 11.6 6 11.6C4.6 11.6 3.4 10.6 3.4 9.2Z" fill={p.solidAccent} />
              <path className="orias-ico-solid-in" d="M5 11.8H19V18.2C19 19.6 17.8 20.6 16.4 20.6H7.6C6.2 20.6 5 19.6 5 18.2V11.8Z" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M3.6 9.4L5.2 4.4H18.8L20.4 9.4C20.4 10.6 19.4 11.6 18.2 11.6H5.8C4.6 11.6 3.6 10.6 3.6 9.4Z" stroke={p.accent} strokeWidth={sw} />
              <path d="M18.8 11.8V18C18.8 19.3 17.7 20.4 16.4 20.4H7.6C6.3 20.4 5.2 19.3 5.2 18V11.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M9.8 20.2V15.4C9.8 14.6 10.4 14 11.2 14H12.8C13.6 14 14.2 14.6 14.2 15.4V20.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  tag: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="8.6" cy="8.6" r="1.8" fill="black" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <path
                d="M4.2 6.4C4.2 4.8 5.4 3.6 7 3.6H11.4C12.2 3.6 13 3.9 13.6 4.5L19.6 10.5C20.8 11.7 20.8 13.7 19.6 14.9L14.9 19.6C13.7 20.8 11.7 20.8 10.5 19.6L4.5 13.6C3.9 13 3.6 12.2 3.6 11.4V7C3.6 6.8 4.2 6.6 4.2 6.4Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle cx="8.6" cy="8.6" r="1.15" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M17.4 8.6L19.4 10.6C20.5 11.7 20.5 13.5 19.4 14.6L14.6 19.4C13.5 20.5 11.7 20.5 10.6 19.4L4.6 13.4C4 12.8 3.8 12.1 3.8 11.3V6.8C3.8 5.2 5.1 3.8 6.8 3.8H11.3C12.1 3.8 12.8 4.1 13.4 4.6L15.2 6.4" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="8.4" cy="8.4" r="1.5" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  package: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M4.2 8L12 12.4L19.8 8M12 12.4V20.8" stroke="black" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-slide-down">
              <path
                d="M12 2.8L19.8 7.2C20.3 7.5 20.6 8 20.6 8.6V15.4C20.6 16 20.3 16.5 19.8 16.8L12 21.2L4.2 16.8C3.7 16.5 3.4 16 3.4 15.4V8.6C3.4 8 3.7 7.5 4.2 7.2L12 2.8Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <path d="M8.2 5L15.8 9.4" stroke={p.solidAccent} strokeWidth={2.2} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.2 11.4V15.4C20.2 16 19.9 16.5 19.4 16.8L12 20.8L4.6 16.8C4.1 16.5 3.8 16 3.8 15.4V8.6C3.8 8 4.1 7.5 4.6 7.2L12 3.2L18.4 6.7" stroke={p.stroke} strokeWidth={sw} />
              <path d="M4.2 7.8L12 12.2L19.8 7.8M12 12.2V20.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  truck: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey} className="orias-ico-slide-right">
              <path d="M3 7.2C3 5.8 4.2 4.6 5.6 4.6H14.4V15.8H3V7.2Z" fill={`url(#${gradSolidId})`} />
              <path d="M14.4 8.4H18.2L21 11.6V15.8H14.4V8.4Z" fill={`url(#${gradSolidId})`} opacity={0.82} />
              <circle cx="7.4" cy="17.8" r="2.2" fill={p.solidAccent} />
              <circle cx="17.2" cy="17.8" r="2.2" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M14.4 16H3.6V7.2C3.6 5.9 4.6 4.8 6 4.8H14.4V16Z" stroke={p.stroke} strokeWidth={sw} />
              <path d="M14.6 8.6H18L20.4 11.6V16H14.6" stroke={p.accent} strokeWidth={sw} />
              <circle cx="7.4" cy="17.6" r="1.9" stroke={p.accent} strokeWidth={sw} />
              <circle cx="17" cy="17.6" r="1.9" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  ticket: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="14.2" y1="6.4" x2="14.2" y2="17.6" stroke="black" strokeWidth="1.6" strokeDasharray="2.2 2" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <path
                d="M3.2 8.2C3.2 6.8 4.4 5.6 5.8 5.6H18.2C19.6 5.6 20.8 6.8 20.8 8.2V9.8C19.6 9.8 18.6 10.8 18.6 12C18.6 13.2 19.6 14.2 20.8 14.2V15.8C20.8 17.2 19.6 18.4 18.2 18.4H5.8C4.4 18.4 3.2 17.2 3.2 15.8V14.2C4.4 14.2 5.4 13.2 5.4 12C5.4 10.8 4.4 9.8 3.2 9.8V8.2Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <StarSpark cx={9.4} cy={12} r={2.3} color={p.solidAccent} className="orias-ico-pop-badge" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M20.4 14.4V15.8C20.4 17 19.4 18 18.2 18H5.8C4.6 18 3.6 17 3.6 15.8V14.2C4.8 14.2 5.6 13.2 5.6 12C5.6 10.8 4.8 9.8 3.6 9.8V8.2C3.6 7 4.6 6 5.8 6H18.2C19.4 6 20.4 7 20.4 8.2V9.8C19.2 9.8 18.4 10.8 18.4 12" stroke={p.stroke} strokeWidth={sw} />
              <line x1="14.2" y1="6.8" x2="14.2" y2="17.2" stroke={p.accent} strokeWidth={sw} strokeDasharray="2 2.4" />
            </g>
          ),
        },

  'qr-code': ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <rect className="orias-ico-solid-in" x="3.4" y="3.4" width="6.8" height="6.8" rx="1.8" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-solid-in" style={{ animationDelay: '50ms' }} x="13.8" y="3.4" width="6.8" height="6.8" rx="1.8" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-solid-in" style={{ animationDelay: '100ms' }} x="3.4" y="13.8" width="6.8" height="6.8" rx="1.8" fill={`url(#${gradSolidId})`} />
              <rect className="orias-ico-pop-badge" x="13.8" y="13.8" width="3" height="3" rx="0.8" fill={p.solidAccent} />
              <rect className="orias-ico-pop-badge" style={{ animationDelay: '80ms' }} x="17.6" y="17.6" width="3" height="3" rx="0.8" fill={p.solidAccent} />
              <rect x="17.6" y="13.8" width="3" height="2.4" rx="0.6" fill={`url(#${gradSolidId})`} />
              <rect x="13.8" y="18.2" width="2.4" height="2.4" rx="0.6" fill={`url(#${gradSolidId})`} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <rect x="3.8" y="3.8" width="6" height="6" rx="1.4" stroke={p.stroke} strokeWidth={sw} />
              <rect x="14.2" y="3.8" width="6" height="6" rx="1.4" stroke={p.stroke} strokeWidth={sw} />
              <rect x="3.8" y="14.2" width="6" height="6" rx="1.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M14.2 14.2H16.6V16.6M17.8 20.2H20.2V17.8M14.2 20.2H15.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },
};
