import { useId } from 'react';
import {
  ORIAS_ZIWEI_MAJOR_STARS,
  getZiWeiSiHuaById,
  getZiWeiStarById,
  type OriasZiWeiArtworkId,
  type OriasZiWeiSiHuaData,
  type OriasZiWeiStarData,
} from '../../../lib/catalogs/Metaphysics/ziWei';
import { Star4 } from '../shared';
import { renderZiWeiMajorStarMotif } from './Artwork/MajorStars';
import { renderZiWeiSiHuaMotif } from './Artwork/SiHuaSeals';
import { ZiWeiCelestialMedalFrame } from './Artwork/shared';

export interface OriasZiWeiArtworkProps {
  /** Major Star ID (`'zi-wei'`..`'po-jun'`) or Si Hua ID (`'hua-lu'`..`'hua-ji'`) */
  id?: OriasZiWeiArtworkId | string;
  /** Optional direct star metadata object */
  star?: OriasZiWeiStarData;
  /** Optional direct Si Hua metadata object */
  siHua?: OriasZiWeiSiHuaData;
  /** Explicit pixel size (defaults to fluid `w-full h-full`) */
  size?: number;
  /** Show celestial medallion frame (default `true`) */
  showAura?: boolean;
  /** Show static starlight sparkles (default `true`) */
  showSparkles?: boolean;
  className?: string;
  testId?: string;
}

/**
 * OriasZiWeiArtwork — Precision Static 3D Imperial Celestial Emblems for Zi Wei Dou Shu
 * Covers all 14 Major Stars (十四主星) and 4 Si Hua Transformation Seals (四化).
 */
export function OriasZiWeiArtwork({
  id = 'zi-wei',
  star,
  siHua,
  size,
  showAura = true,
  showSparkles = true,
  className = '',
  testId,
}: OriasZiWeiArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const resolvedSiHua = siHua ?? (!star ? getZiWeiSiHuaById(id) : undefined);
  const resolvedStar =
    star ?? (!resolvedSiHua ? getZiWeiStarById(id) ?? ORIAS_ZIWEI_MAJOR_STARS[0] : undefined);

  const p = (resolvedSiHua ?? resolvedStar)!.palette;
  const label = resolvedSiHua
    ? `Segel Si Hua ${resolvedSiHua.name} (${resolvedSiHua.hanzi})`
    : `Bintang Zi Wei ${resolvedStar!.name} (${resolvedStar!.hanzi})`;
  const resolvedId = resolvedSiHua ? resolvedSiHua.id : resolvedStar!.id;

  const mainId = `orias-zw-main-${uid}`;
  const goldId = `orias-zw-gold-${uid}`;
  const pearlId = `orias-zw-pearl-${uid}`;

  const refs = {
    main: `url(#${mainId})`,
    gold: `url(#${goldId})`,
    pearl: `url(#${pearlId})`,
    p,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      role="img"
      aria-label={label}
      data-testid={testId ?? `orias-ziwei-artwork-${resolvedId}`}
      data-ziwei-id={resolvedId}
      className={`${size ? 'shrink-0' : 'w-full h-full'} select-none overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={mainId} x1="36" y1="30" x2="124" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="45%" stopColor={p.primary} />
          <stop offset="100%" stopColor={p.rich} />
        </linearGradient>
        <linearGradient id={goldId} x1="40" y1="32" x2="120" y2="126" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7C2" />
          <stop offset="50%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={pearlId} x1="40" y1="36" x2="120" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={p.softBg} />
        </linearGradient>
      </defs>

      {showAura && <ZiWeiCelestialMedalFrame p={p} isSiHua={Boolean(resolvedSiHua)} />}

      {resolvedSiHua
        ? renderZiWeiSiHuaMotif(resolvedSiHua, refs)
        : renderZiWeiMajorStarMotif(resolvedStar!.id, refs)}

      {showSparkles && (
        <g aria-hidden="true">
          <Star4 cx={24} cy={30} r={5.4} fill={p.spark} stroke={p.deep} />
          <Star4 cx={136} cy={34} r={4.2} fill={p.light} stroke={p.deep} />
          <Star4 cx={136} cy={128} r={4.8} fill={p.spark} stroke={p.deep} />
          <Star4 cx={26} cy={126} r={3.6} fill="#FFFFFF" stroke={p.deep} />
        </g>
      )}
    </svg>
  );
}
