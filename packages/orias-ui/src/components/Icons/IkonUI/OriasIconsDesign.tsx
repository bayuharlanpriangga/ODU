import { StarSpark, type IconGlyphFn } from './types';

/**
 * 16 Bespoke Orias Design-System & Signature Domain Icons:
 * layout-template, type-glyph, shapes, wallpaper, cursor-click, cards-stack,
 * badge-user, tabs-prism, dropdown-prism, form-input, modal-prism, loader,
 * lucky-wheel, table-grid, magic-orb, persona-masks
 */
export const DESIGN_ICONS: Record<string, IconGlyphFn> = {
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

  /* ==================== 13. LUCKY-WHEEL (Undian — Roda Keberuntungan!) ==================== */
  'lucky-wheel': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M12 5V21M4.8 13H19.2M6.8 7.8L17.2 18.2M17.2 7.8L6.8 18.2" stroke="black" strokeWidth="1.45" />
            </>
          ),
          content: (
            <g key={animKey}>
              <circle className="orias-ico-spin-snap" cx="12" cy="13" r="8" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              {/* Golden prize pointer triangle at 12 o'clock */}
              <path className="orias-ico-slide-down" d="M9.6 2.6H14.4L12 6.8L9.6 2.6Z" fill={p.solidAccent} />
              <circle className="orias-ico-pop-badge" cx="12" cy="13" r="2.4" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.4 10.2A7.8 7.8 0 1 1 14.8 5.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12 5.4V20.6M4.4 13H19.6M7.2 8.2L16.8 17.8M16.8 8.2L7.2 17.8" stroke={p.stroke} strokeWidth={1.35} strokeOpacity={0.55} />
              <path d="M9.8 2.8H14.2L12 6.4L9.8 2.8Z" fill={p.accent} stroke="none" />
              <circle cx="12" cy="13" r="1.9" fill={p.accent} stroke="none" />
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

  /* ==================== 15. MAGIC-ORB (Metafisika — Bola / Lentera Sihir Bulat!) ==================== */
  'magic-orb': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M7.6 7.4C8.4 6.2 9.8 5.4 11.2 5.4" stroke="black" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              {/* Sculpted crystal sphere */}
              <circle className="orias-ico-solid-in" cx="12" cy="10.2" r="7.2" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              {/* Glowing 4-point arcane star core inside the orb */}
              <StarSpark cx={12} cy={10.2} r={3.4} color={p.solidAccent} className="orias-ico-spark-bloom" />
              {/* Pedestal base */}
              <path className="orias-ico-slide-up" d="M7.2 19.6C8.4 18.2 10.1 17.6 12 17.6C13.9 17.6 15.6 18.2 16.8 19.6H18.2C18.8 19.6 19.2 20.1 19.2 20.7C19.2 21.2 18.8 21.6 18.2 21.6H5.8C5.2 21.6 4.8 21.2 4.8 20.7C4.8 20.1 5.2 19.6 5.8 19.6H7.2Z" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M18.6 7.8A7 7 0 1 1 14.8 3.8" stroke={p.stroke} strokeWidth={sw} />
              <StarSpark cx={12} cy={10.2} r={2.8} color={p.accent} />
              <path d="M6.2 20.4H17.8M8.2 17.4L7 20.2M15.8 17.4L17 20.2" stroke={p.accent} strokeWidth={sw} />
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
