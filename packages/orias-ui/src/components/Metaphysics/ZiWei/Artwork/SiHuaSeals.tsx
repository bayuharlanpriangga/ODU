import type { OriasZiWeiSiHuaData } from '../../../../lib/catalogs/Metaphysics/ziWei';
import type { ZiWeiArtRefs } from './shared';

/**
 * 4 Sculpted 3D Imperial Transformation Seals (四化: 禄 · 权 · 科 · 忌)
 */
export function renderZiWeiSiHuaMotif(seal: OriasZiWeiSiHuaData, r: ZiWeiArtRefs) {
  const { main, gold, p } = r;

  return (
    <g>
      {/* 3D Tactile Seal Base Lip */}
      <rect x="44" y="48" width="72" height="72" rx="18" fill={p.deep} opacity="0.24" />
      {/* Sculpted Glossy Seal Body */}
      <rect
        x="44"
        y="44"
        width="72"
        height="72"
        rx="18"
        fill={main}
        stroke={p.deep}
        strokeWidth="3.2"
      />
      {/* Inner Carved Frame */}
      <rect
        x="52"
        y="52"
        width="56"
        height="56"
        rx="12"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="2"
      />
      {/* Top Crown Jewel Pip */}
      <circle cx="80" cy="42" r="7" fill={gold} stroke={p.deep} strokeWidth="2.4" />
      <circle cx="80" cy="42" r="2.4" fill="#FFFFFF" />
      {/* Crisp Imperial Hanzi Stamp */}
      <text
        x="80"
        y="93"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="36"
        fontWeight="900"
        fontFamily="serif"
      >
        {seal.shortHanzi}
      </text>
    </g>
  );
}
