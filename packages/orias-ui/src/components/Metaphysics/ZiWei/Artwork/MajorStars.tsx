import type { OriasZiWeiStarId } from '../../../../lib/catalogs/Metaphysics/ziWei';
import type { ZiWeiArtRefs } from './shared';

/**
 * 14 Distinct Static 3D Plump Glossy Enamel Emblems for Zi Wei Dou Shu Major Stars (十四主星)
 * 6 Northern Dipper Stars + 8 Southern Dipper Stars — every silhouette is bespoke & unmistakable.
 */
export function renderZiWeiMajorStarMotif(id: OriasZiWeiStarId, r: ZiWeiArtRefs) {
  const { main, gold, pearl, p } = r;

  switch (id) {
    // 1. ZI WEI (紫微) — Imperial North Star Crown with Floating Polar Gem
    case 'zi-wei':
      return (
        <g>
          <path
            d="M 46 106 L 38 64 L 62 78 L 80 48 L 98 78 L 122 64 L 114 106 Z"
            fill={main}
            stroke={p.deep}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect x="46" y="102" width="68" height="14" rx="7" fill={gold} stroke={p.deep} strokeWidth="3" />
          <circle cx="80" cy="40" r="8" fill={gold} stroke={p.deep} strokeWidth="2.6" />
          <circle cx="80" cy="40" r="2.8" fill="#FFFFFF" />
          <circle cx="62" cy="92" r="4.5" fill={pearl} stroke={p.deep} strokeWidth="1.8" />
          <circle cx="80" cy="88" r="6" fill={gold} stroke={p.deep} strokeWidth="2" />
          <circle cx="98" cy="92" r="4.5" fill={pearl} stroke={p.deep} strokeWidth="1.8" />
        </g>
      );

    // 2. TIAN JI (天机) — Celestial Emerald Astrolabe Gear & Strategy Compass
    case 'tian-ji':
      return (
        <g>
          <circle cx="80" cy="80" r="34" fill={main} stroke={p.deep} strokeWidth="3.2" />
          <circle cx="80" cy="80" r="21" fill={pearl} stroke={p.deep} strokeWidth="2.6" />
          <g fill={gold} stroke={p.deep} strokeWidth="2.4" strokeLinejoin="round">
            <rect x="74" y="36" width="12" height="12" rx="3" />
            <rect x="74" y="112" width="12" height="12" rx="3" />
            <rect x="36" y="74" width="12" height="12" rx="3" />
            <rect x="112" y="74" width="12" height="12" rx="3" />
          </g>
          <polygon points="80,62 88,80 80,98 72,80" fill={gold} stroke={p.deep} strokeWidth="2.2" />
          <circle cx="80" cy="80" r="4.5" fill="#FFFFFF" stroke={p.deep} strokeWidth="1.6" />
        </g>
      );

    // 3. TAI YANG (太阳) — Radiant Sculpted 8-Ray Golden Sun Disc
    case 'tai-yang':
      return (
        <g>
          <g fill={gold} stroke={p.deep} strokeWidth="2.6" strokeLinejoin="round">
            <polygon points="80,32 87,48 73,48" />
            <polygon points="80,128 87,112 73,112" />
            <polygon points="32,80 48,73 48,87" />
            <polygon points="128,80 112,73 112,87" />
            <polygon points="46,46 60,52 52,60" />
            <polygon points="114,46 108,60 100,52" />
            <polygon points="46,114 52,100 60,108" />
            <polygon points="114,114 100,108 108,100" />
          </g>
          <circle cx="80" cy="80" r="28" fill={main} stroke={p.deep} strokeWidth="3.2" />
          <circle cx="80" cy="80" r="17" fill={gold} stroke={p.deep} strokeWidth="2.2" />
          <path d="M 68 72 A 14 14 0 0 1 84 65" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    // 4. WU QU (武曲) — Armored Treasury Coin & Crossed Crest
    case 'wu-qu':
      return (
        <g>
          <circle cx="80" cy="80" r="36" fill={main} stroke={p.deep} strokeWidth="3.2" />
          <circle cx="80" cy="80" r="27" fill={gold} stroke={p.deep} strokeWidth="2.6" />
          <rect x="67" y="67" width="26" height="26" rx="4" fill={pearl} stroke={p.deep} strokeWidth="2.8" />
          <path d="M 52 80 H 63 M 97 80 H 108 M 80 52 V 63 M 80 97 V 108" stroke={p.deep} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    // 5. TIAN TONG (天同) — Playful Harmony Jade Peach & Rippling Dew
    case 'tian-tong':
      return (
        <g>
          <path
            d="M 80 44 C 108 44 118 68 110 92 C 103 112 88 118 80 122 C 72 118 57 112 50 92 C 42 68 52 44 80 44 Z"
            fill={main}
            stroke={p.deep}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M 80 48 C 90 36 104 38 106 46 C 98 52 88 52 80 48 Z"
            fill={gold}
            stroke={p.deep}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M 62 72 C 62 60 70 55 78 54" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="80" cy="86" r="10" fill={pearl} stroke={p.deep} strokeWidth="2.2" />
        </g>
      );

    // 6. LIAN ZHEN (廉贞) — Crimson Lotus Flame Jewel
    case 'lian-zhen':
      return (
        <g>
          <path
            d="M 80 38 C 98 56 108 76 102 98 C 97 112 88 118 80 118 C 72 118 63 112 58 98 C 52 76 62 56 80 38 Z"
            fill={main}
            stroke={p.deep}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M 80 58 C 90 70 94 84 90 98 C 87 106 83 110 80 110 C 77 110 73 106 70 98 C 66 84 70 70 80 58 Z"
            fill={gold}
            stroke={p.deep}
            strokeWidth="2.4"
          />
          <polygon points="80,76 86,88 80,100 74,88" fill="#FFFFFF" stroke={p.deep} strokeWidth="1.8" />
        </g>
      );

    // 7. TIAN FU (天府) — Imperial Golden Vault Pavilion
    case 'tian-fu':
      return (
        <g>
          <path
            d="M 40 68 Q 80 38 120 68 Z"
            fill={gold}
            stroke={p.deep}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect x="48" y="68" width="64" height="40" rx="8" fill={main} stroke={p.deep} strokeWidth="3.2" />
          <rect x="42" y="106" width="76" height="10" rx="5" fill={gold} stroke={p.deep} strokeWidth="2.8" />
          <path d="M 70 108 V 86 A 10 10 0 0 1 90 86 V 108 Z" fill={pearl} stroke={p.deep} strokeWidth="2.6" />
          <circle cx="80" cy="54" r="5" fill="#FFFFFF" stroke={p.deep} strokeWidth="1.8" />
        </g>
      );

    // 8. TAI YIN (太阴) — Luminous Indigo Crescent Moon & Star Pearl
    case 'tai-yin':
      return (
        <g>
          <path
            d="M 96 42 A 38 38 0 1 0 96 118 A 28 28 0 1 1 96 42 Z"
            fill={main}
            stroke={p.deep}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="80" r="12" fill={gold} stroke={p.deep} strokeWidth="2.6" />
          <circle cx="97" cy="76" r="3.5" fill="#FFFFFF" />
        </g>
      );

    // 9. TAN LANG (贪狼) — Enchanted Faceted Crystal Gem & Starlight Ears
    case 'tan-lang':
      return (
        <g>
          <polygon
            points="80,36 116,66 102,116 58,116 44,66"
            fill={main}
            stroke={p.deep}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <polygon
            points="80,50 100,72 92,102 68,102 60,72"
            fill={pearl}
            stroke={p.deep}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="78" r="8" fill={gold} stroke={p.deep} strokeWidth="2.2" />
        </g>
      );

    // 10. JU MEN (巨门) — Grand Twin Oracle Pillars & Luminous Keyhole
    case 'ju-men':
      return (
        <g>
          <rect x="44" y="48" width="22" height="68" rx="6" fill={main} stroke={p.deep} strokeWidth="3.2" />
          <rect x="94" y="48" width="22" height="68" rx="6" fill={main} stroke={p.deep} strokeWidth="3.2" />
          <rect x="38" y="42" width="84" height="14" rx="6" fill={gold} stroke={p.deep} strokeWidth="3" />
          <circle cx="80" cy="80" r="10" fill={gold} stroke={p.deep} strokeWidth="2.6" />
          <path d="M 76 90 L 84 90 L 86 110 L 74 110 Z" fill={pearl} stroke={p.deep} strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );

    // 11. TIAN XIANG (天相) — Royal Chancellor Jade Stamp Seal
    case 'tian-xiang':
      return (
        <g>
          <path
            d="M 68 58 V 48 A 12 12 0 0 1 92 48 V 58"
            fill="none"
            stroke={gold}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 68 58 V 48 A 12 12 0 0 1 92 48 V 58"
            fill="none"
            stroke={p.deep}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <rect x="48" y="58" width="64" height="54" rx="12" fill={main} stroke={p.deep} strokeWidth="3.2" />
          <rect x="58" y="68" width="44" height="34" rx="7" fill={pearl} stroke={p.deep} strokeWidth="2.2" />
          <polygon points="80,74 88,85 80,96 72,85" fill={gold} stroke={p.deep} strokeWidth="2" />
        </g>
      );

    // 12. TIAN LIANG (天梁) — Sacred Jade Bridge & Protective Canopy Pillar
    case 'tian-liang':
      return (
        <g>
          <path
            d="M 38 66 C 52 44 108 44 122 66 Z"
            fill={main}
            stroke={p.deep}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect x="70" y="66" width="20" height="48" rx="6" fill={gold} stroke={p.deep} strokeWidth="3" />
          <rect x="48" y="106" width="64" height="12" rx="6" fill={main} stroke={p.deep} strokeWidth="2.8" />
          <circle cx="80" cy="54" r="5.5" fill="#FFFFFF" stroke={p.deep} strokeWidth="2" />
        </g>
      );

    // 13. QI SHA (七杀) — Crossed Twin Commander Blades & Star Crest
    case 'qi-sha':
      return (
        <g>
          <path
            d="M 48 112 L 106 44 L 114 52 L 56 120 Z"
            fill={main}
            stroke={p.deep}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M 112 112 L 54 44 L 46 52 L 104 120 Z"
            fill={pearl}
            stroke={p.deep}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon points="80,62 94,80 80,98 66,80" fill={gold} stroke={p.deep} strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="80" cy="80" r="4.5" fill="#FFFFFF" />
        </g>
      );

    // 14. PO JUN (破军) — Pioneering Wave Crest & Star Spearhead
    case 'po-jun':
    default:
      return (
        <g>
          <path
            d="M 40 94 C 52 56 76 42 108 48 C 94 56 88 66 94 76 C 102 82 114 78 120 88 C 110 112 64 118 40 94 Z"
            fill={main}
            stroke={p.deep}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <polygon
            points="80,38 92,66 80,76 68,66"
            fill={gold}
            stroke={p.deep}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="90" r="5" fill="#FFFFFF" stroke={p.deep} strokeWidth="1.8" />
        </g>
      );
  }
}
