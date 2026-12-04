import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicCloud,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** X · Wheel of Fortune — Blazing Cosmic Astrolabe & Four Winged Guardians */
export function WheelOfFortune() {
  const uid = useTarotUid('wheel');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-wheel`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="55%" stopColor="#FFE678" />
          <stop offset="100%" stopColor="#FF7A2F" />
        </radialGradient>
      </defs>

      {/* Four Corner Winged Celestial Clouds */}
      <MagicCloud x={38} y={52} scale={0.58} />
      <MagicCloud x={142} y={52} scale={0.58} />
      <MagicCloud x={38} y={176} scale={0.58} />
      <MagicCloud x={142} y={176} scale={0.58} />
      <Star4 cx={38} cy={46} r={5.5} fill="#49A6F2" stroke="#0A549E" />
      <Star4 cx={142} cy={46} r={5.5} fill="#FF7A2F" stroke="#9A3412" />
      <Star4 cx={38} cy={170} r={5.5} fill="#FFD426" stroke="#B45309" />
      <Star4 cx={142} cy={170} r={5.5} fill="#7C5AF0" stroke="#3B1899" />

      {/* Blazing Destiny Rays & Swirling Orbit Ribbon */}
      <MagicSwirlRibbon d="M26 110 C42 54 138 54 154 110" colorA="#49A6F2" colorB="#FFD426" width={3.6} opacity={0.72} />
      <ArcaneHaloRing cx={90} cy={110} r={58} color="#FFD426" accent="#49A6F2" opacity={0.75} />
      <CelestialRays cx={90} cy={110} inner={42} outer={68} count={16} colorA="#FFD426" colorB="#49A6F2" width={2} opacity={0.82} />

      {/* Cosmic Wheel */}
      <circle cx="90" cy="110" r="46" fill={`url(#${uid}-wheel)`} stroke="#5227CC" strokeWidth="2.5" />
      <circle cx="90" cy="110" r="35" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.6" />
      <circle cx="90" cy="110" r="24" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.5" />

      {/* Eight Destiny Spokes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const rad = (i * 45 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={90 + Math.cos(rad) * 10}
            y1={110 + Math.sin(rad) * 10}
            x2={90 + Math.cos(rad) * 44}
            y2={110 + Math.sin(rad) * 44}
            stroke={i % 2 === 0 ? '#5227CC' : '#EA580C'}
            strokeWidth={i % 2 === 0 ? 2.2 : 1.5}
          />
        );
      })}

      {/* Outer Rim Alchemical Jewels */}
      <circle cx="90" cy="69" r="3.8" fill="#FF5A1F" stroke="#7C2D12" strokeWidth="0.9" />
      <circle cx="131" cy="110" r="3.8" fill="#49A6F2" stroke="#0A549E" strokeWidth="0.9" />
      <circle cx="90" cy="151" r="3.8" fill="#10B981" stroke="#065F46" strokeWidth="0.9" />
      <circle cx="49" cy="110" r="3.8" fill="#7C5AF0" stroke="#3B1899" strokeWidth="0.9" />

      {/* Top Crowned Guardian */}
      <path d="M78 64 L84 48 H96 L102 64 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.4" />
      <Star4 cx={90} cy={43} r={6.5} fill="#FFD426" stroke="#B45309" />

      {/* Center Core */}
      <circle cx="90" cy="110" r="10.5" fill="#5227CC" stroke="#FFD426" strokeWidth="2.2" />
      <Star4 cx={90} cy={110} r={6.5} fill="#FFD426" stroke="none" />

      <SparkleField points={[[90, 26, 5], [90, 186, 5.5]]} />
    </g>
  );
}
