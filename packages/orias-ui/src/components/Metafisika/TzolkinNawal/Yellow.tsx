import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';

export function renderYellowNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette
) {
  switch (nawal.id) {
    case 'yellow-seed': // 04 · Kan — Sprouting Golden Crystal Seed & Radiant Aura
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="96" r="44" fill={p.midTint} fillOpacity="0.6" stroke="none" />
          <path d="M90 56 C112 72 118 106 90 134 C62 106 68 72 90 56 Z" fill="#FFD426" />
          <path d="M90 56 V134" stroke={p.deep} strokeWidth="1.6" />
          <path d="M90 58 C84 44 70 38 62 46 C66 56 78 60 90 58 Z" fill="#FFFFFF" stroke={p.primary} />
          <path d="M90 58 C96 44 110 38 118 46 C114 56 102 60 90 58 Z" fill="#FFFFFF" stroke={p.primary} />
          <Star4 cx={90} cy={96} r={8} fill="#FFFFFF" stroke={p.primary} />
          <Star4 cx={48} cy={78} r={5.5} fill={p.spark} />
          <Star4 cx={132} cy={78} r={5.5} fill={p.spark} />
        </g>
      );

    case 'yellow-star': // 08 · Lamat — Grand 8-Point Golden Harmonic Crystal Star
      return (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="90" r="46" fill={p.midTint} fillOpacity="0.65" stroke={p.primary} strokeDasharray="4 6" />
          <g transform="translate(90 90) rotate(45)">
            <Star4 cx={0} cy={0} r={34} fill="#FFFFFF" stroke={p.primary} />
          </g>
          <Star4 cx={90} cy={90} r={44} fill="#FFD426" stroke={p.deep} />
          <circle cx="90" cy="90" r="10" fill="#FFFFFF" stroke={p.spark} strokeWidth="2" />
          <circle cx="52" cy="52" r="5" fill={p.spark} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="128" cy="52" r="5" fill={p.spark} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="52" cy="128" r="5" fill={p.spark} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="128" cy="128" r="5" fill={p.spark} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      );

    case 'yellow-human': // 12 · Eb — Radiant Golden Chalice-Crown of Free Will & Wisdom
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="76" r="30" fill="#FFD426" fillOpacity="0.45" stroke={p.primary} strokeDasharray="4 4" />
          <circle cx="90" cy="68" r="16" fill="#FFD426" />
          <path d="M58 140 C58 112 72 98 90 98 C108 98 122 112 122 140 Z" fill="#FFFFFF" />
          <path d="M72 98 L90 120 L108 98" fill={p.midTint} />
          <Star4 cx={90} cy={68} r={7.5} fill="#FFFFFF" stroke={p.spark} />
          <Star4 cx={48} cy={66} r={5.5} fill={p.spark} />
          <Star4 cx={132} cy={66} r={5.5} fill={p.spark} />
        </g>
      );

    case 'yellow-warrior': // 16 · Cib — Golden Solar Shield & Radiant Courage Staff
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="48" y1="138" x2="132" y2="52" stroke={p.deep} strokeWidth="3.5" />
          <Star4 cx={134} cy={50} r={8} fill="#FFD426" stroke={p.deep} />
          <path d="M58 64 H122 V102 C122 122 106 136 90 144 C74 136 58 122 58 102 Z" fill="#FFD426" />
          <path
            d="M68 74 H112 V100 C112 114 101 124 90 130 C79 124 68 114 68 100 Z"
            fill="#FFFFFF"
            stroke={p.primary}
            strokeWidth="1.6"
          />
          <Star4 cx={90} cy={98} r={10} fill={p.spark} stroke={p.deep} />
        </g>
      );

    case 'yellow-sun': // 20 · Ahau — Jubilant Golden Solar Face & Radiant Crystal Rays
    default:
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={90 + Math.cos(rad) * 34}
                y1={90 + Math.sin(rad) * 34}
                x2={90 + Math.cos(rad) * (i % 2 === 0 ? 52 : 44)}
                y2={90 + Math.sin(rad) * (i % 2 === 0 ? 52 : 44)}
                stroke={i % 2 === 0 ? '#E5B800' : p.spark}
                strokeWidth={i % 2 === 0 ? 3 : 2}
              />
            );
          })}
          <circle cx="90" cy="90" r="30" fill="#FFD426" />
          <circle cx="90" cy="90" r="22" fill="#FFFBE3" stroke={p.primary} strokeWidth="1.4" />
          <circle cx="81" cy="86" r="2.8" fill={p.deep} stroke="none" />
          <circle cx="99" cy="86" r="2.8" fill={p.deep} stroke="none" />
          <path d="M81 97 Q90 105 99 97" fill="none" stroke={p.deep} strokeWidth="2.2" />
        </g>
      );
  }
}
