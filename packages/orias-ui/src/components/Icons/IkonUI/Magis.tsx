import { StarSpark, type IconGlyphFn } from './types';

/** 12 Magis icons — Iconic Orias Broken-Line (Idle) -> Solid-Cutout + Bespoke Motion (Active) */
export const MAGIS_ICONS: Record<string, IconGlyphFn> = {
  'spark-prism': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M11 8.4Q11.35 11.65 14.6 12Q11.35 12.35 11 15.6Q10.65 12.35 7.4 12Q10.65 11.65 11 8.4Z" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-spark-bloom"
                d="M11 2.4Q12.1 10.9 19.8 12Q12.1 13.1 11 21.6Q9.9 13.1 2.2 12Q9.9 10.9 11 2.4Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <StarSpark cx={18.8} cy={5.2} r={2.8} color={p.solidAccent} className="orias-ico-pop-badge" />
              <StarSpark cx={18.4} cy={18.6} r={1.8} color={p.solidAccent} className="orias-ico-pop-badge" style={{ animationDelay: '160ms' }} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M11 2.8Q11.9 10.1 18.2 11.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M19.4 12Q12 13 11 21.2Q10 13 2.6 12Q9.4 11.1 10.7 4.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M11 8.8L13.4 12L11 15.2L8.6 12Z" stroke={p.accent} strokeWidth={1.6} />
              <StarSpark cx={19} cy={5.2} r={2.2} color={p.accent} />
            </g>
          ),
        },

  'ai-bot': ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="9.2" cy="13.4" r="1.45" fill="black" />
              <circle cx="14.8" cy="13.4" r="1.45" fill="black" />
              <path d="M9.8 17H14.2" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
            </>
          ),
          content: (
            <g key={animKey}>
              <line x1="12" y1="4.8" x2="12" y2="8" stroke={`url(#${gradSolidId})`} strokeWidth={2.2} />
              <circle className="orias-ico-pop-badge" cx="12" cy="4.2" r="1.8" fill={p.solidAccent} />
              <rect className="orias-ico-solid-in" x="4" y="7.8" width="16" height="12.4" rx="4.6" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <circle className="orias-ico-pop-badge" cx="9.2" cy="13.4" r="1" fill={p.solidAccent} />
              <circle className="orias-ico-pop-badge" style={{ animationDelay: '70ms' }} cx="14.8" cy="13.4" r="1" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <line x1="12" y1="5.2" x2="12" y2="8" stroke={p.accent} strokeWidth={sw} />
              <circle cx="12" cy="4.2" r="1.3" stroke={p.accent} strokeWidth={1.6} />
              <path d="M19.8 12.2V15.4C19.8 18 17.8 20 15.2 20H8.8C6.2 20 4.2 18 4.2 15.4V12.6C4.2 10 6.2 8 8.8 8H15.2C16.9 8 18.4 8.9 19.2 10.2" stroke={p.stroke} strokeWidth={sw} />
              <circle cx="9.2" cy="13.4" r="1.15" fill={p.accent} stroke="none" />
              <circle cx="14.8" cy="13.4" r="1.15" fill={p.accent} stroke="none" />
              <line x1="9.8" y1="16.8" x2="14.2" y2="16.8" stroke={p.stroke} strokeWidth={1.55} />
            </g>
          ),
        },

  wand: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-tilt-rock" d="M4.2 19.8L14.4 9.6" stroke={`url(#${gradSolidId})`} strokeWidth={3.1} />
              <StarSpark cx={16.8} cy={7.2} r={4.4} color={p.solidAccent} className="orias-ico-spark-bloom" />
              <StarSpark cx={8.2} cy={6.2} r={1.8} color={`url(#${gradSolidId})`} className="orias-ico-pop-badge" />
              <StarSpark cx={19.4} cy={14.8} r={1.8} color={p.solidAccent} className="orias-ico-pop-badge" style={{ animationDelay: '120ms' }} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <line x1="4.2" y1="19.8" x2="13.8" y2="10.2" stroke={p.stroke} strokeWidth={sw + 0.2} />
              <path d="M16.6 3.6Q17.1 6.7 20.2 7.2Q17.1 7.7 16.6 10.8Q16.1 7.7 13 7.2Q16.1 6.7 16.6 3.6Z" stroke={p.accent} strokeWidth={1.6} />
              <StarSpark cx={8.2} cy={6.4} r={1.8} color={p.accent} />
            </g>
          ),
        },

  brain: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <line x1="12" y1="4.4" x2="12" y2="19.6" stroke="black" strokeWidth="1.8" />
              <path d="M7.6 10.2C8.8 10.2 9.4 11 9.4 12M16.4 13.6C15.2 13.6 14.6 12.8 14.6 11.8" stroke="black" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-solid-in"
                d="M9.4 4.2C7.4 4.2 5.8 5.6 5.6 7.4C4.2 8 3.2 9.4 3.2 11.1C3.2 12.5 3.9 13.7 5 14.4C5 16.9 7 19.2 9.6 19.2H14.4C17 19.2 19 16.9 19 14.4C20.1 13.7 20.8 12.5 20.8 11.1C20.8 9.4 19.8 8 18.4 7.4C18.2 5.6 16.6 4.2 14.6 4.2H9.4Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle className="orias-ico-pop-badge" cx="12" cy="11.6" r="1.9" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M12 5.4V18.8M9.5 4.4C7.5 4.4 6 5.8 5.8 7.6C4.4 8.2 3.5 9.5 3.5 11.1C3.5 12.5 4.2 13.6 5.3 14.3C5.3 16.8 7.2 19 9.7 19H12" stroke={p.stroke} strokeWidth={sw} />
              <path d="M14.5 4.4C16.5 4.4 18 5.8 18.2 7.6C19.6 8.2 20.5 9.5 20.5 11.1C20.5 12.5 19.8 13.6 18.7 14.3C18.7 16.4 17.3 18.3 15.2 18.8" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  key: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <circle cx="8.2" cy="12" r="2" fill="black" />
            </>
          ),
          content: (
            <g key={animKey} className="orias-ico-tilt-rock">
              <circle cx="8.2" cy="12" r="5" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <path d="M12.6 12H20.4M17.2 12V15.4M20.2 12V14.8" stroke={p.solidAccent} strokeWidth={2.4} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M12.4 13.8A4.8 4.8 0 1 1 11.4 8.4" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12.8 12H20.4M17.2 12V15.2M20.2 12V14.6" stroke={p.accent} strokeWidth={sw} />
              <circle cx="8.2" cy="12" r="1.1" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  crystal: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M12 3.2V20.8M6.6 9.6H17.4" stroke="black" strokeWidth="1.5" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path className="orias-ico-home-lift" d="M12 2.6L18.4 9.6L12 21.4L5.6 9.6L12 2.6Z" fill={`url(#${gradSolidId})`} mask={`url(#${maskId})`} />
              <StarSpark cx={18.6} cy={5.2} r={2.3} color={p.solidAccent} className="orias-ico-pop-badge" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M16.4 13.2L12 20.8L5.8 9.8L12 3L18.2 9.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M6.4 9.8H17.6M12 3.4V20.4" stroke={p.accent} strokeWidth={1.55} />
            </g>
          ),
        },

  crown: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M12 11.2L13.8 13.5L12 15.8L10.2 13.5Z" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-crown-settle"
                d="M4.8 18.8L3.4 9.2C3.3 8.3 4.3 7.7 5 8.3L8.8 11.4L11.2 6.8C11.55 6.1 12.45 6.1 12.8 6.8L15.2 11.4L19 8.3C19.7 7.7 20.7 8.3 20.6 9.2L19.2 18.8C19 19.8 18.1 20.5 17.1 20.5H6.9C5.9 20.5 5 19.8 4.8 18.8Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <circle className="orias-ico-jewel-pop" style={{ animationDelay: '60ms' }} cx="4.1" cy="6.2" r="1.25" fill={p.solidAccent} />
              <circle className="orias-ico-jewel-pop" style={{ animationDelay: '120ms' }} cx="12" cy="4" r="1.5" fill={p.solidAccent} />
              <circle className="orias-ico-jewel-pop" style={{ animationDelay: '180ms' }} cx="19.9" cy="6.2" r="1.25" fill={p.solidAccent} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.8 12.4L19 18.4C18.8 19.4 18 20.1 17 20.1H7C6 20.1 5.2 19.4 5 18.4L3.8 9.2L8.9 12.2L12 6.8L15.1 12.2L20.2 9.2" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12 12.4L13.8 14.8L12 17.2L10.2 14.8Z" stroke={p.accent} strokeWidth={1.6} />
              <circle cx="12" cy="4.2" r="1.1" fill={p.accent} stroke="none" />
            </g>
          ),
        },

  flame: ({ p, sw, gradSolidId, maskId, showSolid, animKey }) =>
    showSolid
      ? {
          maskCutouts: (
            <>
              <rect x="0" y="0" width="24" height="24" fill="white" />
              <path d="M12.2 11.8C14.5 13.8 15.3 15.9 14.5 18C13.8 19.5 10.6 19.5 9.9 18C9 16.2 9.9 13.8 12.2 11.8Z" fill="black" />
            </>
          ),
          content: (
            <g key={animKey}>
              <path
                className="orias-ico-flame-ignite"
                d="M12.6 2.5C12.6 7.2 18.8 9.2 18.8 14.5C18.8 18.4 15.8 21.3 12 21.3C8.2 21.3 5.2 18.4 5.2 14.5C5.2 10.8 7.8 8 9.4 5.9C9.4 8.5 11.2 9.4 11.2 9.4C11.2 6.8 12.6 4.4 12.6 2.5Z"
                fill={`url(#${gradSolidId})`}
                mask={`url(#${maskId})`}
              />
              <path
                className="orias-ico-flame-core"
                d="M12.1 13.7C13.4 15 13.9 16.3 13.4 17.5C13 18.4 11.2 18.4 10.8 17.5C10.3 16.3 10.8 15 12.1 13.7Z"
                fill={p.solidAccent}
              />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M16.8 10.2C17.9 11.4 18.5 12.8 18.5 14.4C18.5 18.1 15.6 21 12 21C8.4 21 5.5 18.1 5.5 14.4C5.5 10.9 8 8.2 9.5 6.2C9.5 8.7 11.2 9.5 11.2 9.5C11.2 7 12.6 4.7 12.6 2.8C12.6 5.2 14.2 6.8 15.6 8.3" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12.1 13.2C13.7 14.6 14.2 16.2 13.6 17.6C13.1 18.6 11.1 18.6 10.6 17.6C10 16.2 10.6 14.6 12.1 13.2Z" stroke={p.accent} strokeWidth={1.7} />
            </g>
          ),
        },

  bolt: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-slide-down" d="M13.6 2.4L4.8 13.4H11.6L10.4 21.6L19.2 10.6H12.4L13.6 2.4Z" fill={`url(#${gradSolidId})`} />
              <StarSpark cx={18.8} cy={5.2} r={2.1} color={p.solidAccent} className="orias-ico-pop-badge" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M13.2 2.8L5.2 13.2H11.6L10.8 21.2L18.8 10.8H14.8" stroke={p.stroke} strokeWidth={sw} />
              <line x1="12.2" y1="10.8" x2="13.2" y2="6.2" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  moon: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <path className="orias-ico-tilt-rock" d="M19.8 14.6A8 8 0 0 1 9.4 4.2A8.4 8.4 0 1 0 19.8 14.6Z" fill={`url(#${gradSolidId})`} />
              <StarSpark cx={17.8} cy={6.4} r={2.5} color={p.solidAccent} className="orias-ico-pop-badge" />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M19.4 14.6A7.8 7.8 0 0 1 9.4 4.6A8.1 8.1 0 1 0 18.6 16.4" stroke={p.stroke} strokeWidth={sw} />
              <StarSpark cx={17.6} cy={6.6} r={2.1} color={p.accent} />
            </g>
          ),
        },

  sun: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <circle className="orias-ico-solid-in" cx="12" cy="12" r="5" fill={`url(#${gradSolidId})`} />
              <g className="orias-ico-spin-snap">
                <path d="M12 2.6V4.8M12 19.2V21.4M2.6 12H4.8M19.2 12H21.4M5.4 5.4L7 7M17 17L18.6 18.6M18.6 5.4L17 7M7 17L5.4 18.6" stroke={p.solidAccent} strokeWidth={2.2} />
              </g>
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M16.2 10.6A4.5 4.5 0 1 1 13.6 7.8" stroke={p.stroke} strokeWidth={sw} />
              <path d="M12 3V4.8M12 19.2V21M3 12H4.8M19.2 12H21M5.6 5.6L7 7M17 17L18.4 18.4M18.4 5.6L17 7M7 17L5.6 18.4" stroke={p.accent} strokeWidth={sw} />
            </g>
          ),
        },

  stars: ({ p, sw, gradSolidId, showSolid, animKey }) =>
    showSolid
      ? {
          content: (
            <g key={animKey}>
              <StarSpark cx={9.4} cy={13.2} r={6.4} color={`url(#${gradSolidId})`} className="orias-ico-spark-bloom" />
              <StarSpark cx={17.6} cy={7} r={3.6} color={p.solidAccent} className="orias-ico-pop-badge" style={{ animationDelay: '80ms' }} />
              <StarSpark cx={17.4} cy={17.6} r={2.4} color={p.solidAccent} className="orias-ico-pop-badge" style={{ animationDelay: '160ms' }} />
            </g>
          ),
        }
      : {
          content: (
            <g key={animKey}>
              <path d="M9.4 7.4Q10 12.6 15.2 13.2Q10 13.8 9.4 19Q8.8 13.8 3.6 13.2Q8.8 12.6 9.4 7.4Z" stroke={p.stroke} strokeWidth={sw} />
              <path d="M17.4 4.2Q17.8 6.8 20.4 7.2Q17.8 7.6 17.4 10.2Q17 7.6 14.4 7.2Q17 6.8 17.4 4.2Z" stroke={p.accent} strokeWidth={1.55} />
              <StarSpark cx={17.4} cy={17.6} r={1.8} color={p.accent} />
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

};
