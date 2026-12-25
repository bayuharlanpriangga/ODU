import { useEffect, useRef, type CSSProperties } from 'react';
import { StarFourIcon } from '../../Cards/Dashboard/shared';
import type { OriasPersonalityAnswerStyle } from '../../../lib/utils/TemplatePages/personalityTest';

export interface OriasPersonalityRelicTurntableProps {
  value: OriasPersonalityAnswerStyle;
  onChange: (next: OriasPersonalityAnswerStyle) => void;
  testId?: string;
}

const RELIC_ITEMS: readonly {
  id: OriasPersonalityAnswerStyle;
  label: string;
}[] = [
  { id: 'crystal-scale', label: 'Neraca Kristal' },
  { id: 'astral-compass', label: 'Kompas Astral' },
  { id: 'elixir-meter', label: 'Ramuan Sihir' },
];

/* ============================================================================
 * 3D SCULPTED MINIATURE ARTIFACTS — 1:1 Twins of the Upgraded Main Instruments
 * ============================================================================ */

/** Exact 3D Miniature Replica of the Enchanted Neraca Kristal */
function Mini3DNeraca({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 84 66"
      fill="none"
      aria-hidden="true"
      className="w-full h-full overflow-visible drop-shadow-[0_8px_14px_rgba(82,39,204,0.28)]"
    >
      <defs>
        <linearGradient id="m3d-neraca-beam" x1="12" y1="22" x2="72" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49A6F2" />
          <stop offset="48%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#6A3EE6" />
        </linearGradient>
        <linearGradient id="m3d-neraca-pillar" x1="36" y1="16" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#C8BAFA" />
          <stop offset="100%" stopColor="#6A3EE6" />
        </linearGradient>
        <linearGradient id="m3d-neraca-base" x1="22" y1="50" x2="62" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F0FF" />
          <stop offset="50%" stopColor="#D6CBFC" />
          <stop offset="100%" stopColor="#9D87F2" />
        </linearGradient>
        <linearGradient id="m3d-neraca-ice" x1="10" y1="30" x2="26" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EBF7FF" />
          <stop offset="55%" stopColor="#7BC3FA" />
          <stop offset="100%" stopColor="#2E8EE6" />
        </linearGradient>
        <linearGradient id="m3d-neraca-ame" x1="58" y1="26" x2="74" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3ECFF" />
          <stop offset="55%" stopColor="#9B7DF7" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
      </defs>

      {/* Ornate Pedestal Base (3D Beveled Silver-Lavender) */}
      <ellipse cx="42" cy="58" rx="19" ry="4.5" fill="#7C5AF0" opacity="0.18" />
      <path
        d="M25 56 C27 50.5, 57 50.5, 59 56 C59 58.2, 51.5 59.5, 42 59.5 C32.5 59.5, 25 58.2, 25 56 Z"
        fill="url(#m3d-neraca-base)"
        stroke="#7C5AF0"
        strokeWidth="1.2"
      />
      <path d="M31 53.6 C36 52.2, 48 52.2, 53 53.6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

      {/* Central Sculpted Crystal Column */}
      <path
        d="M39.2 19 L44.8 19 L46 52 L38 52 Z"
        fill="url(#m3d-neraca-pillar)"
        stroke="#7C5AF0"
        strokeWidth="1.1"
      />
      <path d="M40.6 22 L40.2 49" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.88" />

      {/* Gently Tilted 3D Balance Beam & Twin Chained Crystal Pans */}
      <g
        style={{
          transformOrigin: '42px 21px',
          transform: active ? 'rotate(6deg)' : 'rotate(-4deg)',
          transition: 'transform 500ms cubic-bezier(0.34, 1.4, 0.64, 1)',
        }}
      >
        {/* Left Pan (Ice Crystal Saucer + Mini Ice Gem) */}
        <g style={{ transformOrigin: '17px 21px', transform: active ? 'rotate(-6deg)' : 'rotate(4deg)' }}>
          <line x1="17" y1="21" x2="10.5" y2="37" stroke="#A795F2" strokeWidth="1.1" />
          <line x1="17" y1="21" x2="23.5" y2="37" stroke="#A795F2" strokeWidth="1.1" />
          {/* Stacked Ice Crystal Shard inside Pan */}
          <polygon points="17,27 21.5,33 19.5,38 14.5,38 12.5,33" fill="url(#m3d-neraca-ice)" stroke="#49A6F2" strokeWidth="0.9" />
          <polygon points="17,27 21.5,33 17,34 12.5,33" fill="#FFFFFF" opacity="0.7" />
          {/* Curved Translucent Saucer */}
          <path
            d="M7.5 37 Q17 45 26.5 37 Z"
            fill="url(#m3d-neraca-ice)"
            stroke="#5BAEF4"
            strokeWidth="1.1"
          />
          <path d="M11 38.6 Q17 41.2 23 38.6" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
        </g>

        {/* Right Pan (Amethyst Crystal Saucer + Mini Amethyst Gem) */}
        <g style={{ transformOrigin: '67px 21px', transform: active ? 'rotate(-6deg)' : 'rotate(4deg)' }}>
          <line x1="67" y1="21" x2="60.5" y2="37" stroke="#A795F2" strokeWidth="1.1" />
          <line x1="67" y1="21" x2="73.5" y2="37" stroke="#A795F2" strokeWidth="1.1" />
          {/* Stacked Amethyst Gem inside Pan */}
          <polygon points="67,25.5 72,32.5 69.8,38 64.2,38 62,32.5" fill="url(#m3d-neraca-ame)" stroke="#6A3EE6" strokeWidth="0.9" />
          <polygon points="67,25.5 72,32.5 67,33.5 62,32.5" fill="#FFFFFF" opacity="0.68" />
          {/* Curved Translucent Saucer */}
          <path
            d="M57.5 37 Q67 45 76.5 37 Z"
            fill="url(#m3d-neraca-ame)"
            stroke="#7C5AF0"
            strokeWidth="1.1"
          />
          <path d="M61 38.6 Q67 41.2 73 38.6" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
        </g>

        {/* Sculpted Arched Prism Beam */}
        <path
          d="M14 21 Q42 15.5 70 21 Q42 24.5 14 21 Z"
          fill="url(#m3d-neraca-beam)"
          stroke="#6A3EE6"
          strokeWidth="1.1"
        />
        <path d="M22 19.5 Q42 17.2 62 19.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
        <circle cx="17" cy="21" r="2.2" fill="#FFF4B8" stroke="#D99B00" strokeWidth="0.9" />
        <circle cx="67" cy="21" r="2.2" fill="#FFF4B8" stroke="#D99B00" strokeWidth="0.9" />
      </g>

      {/* Center Sun-Star Fulcrum Medallion */}
      <circle cx="42" cy="20" r="6" fill="#FFFFFF" stroke="#D99B00" strokeWidth="1.3" />
      <circle cx="42" cy="20" r="4.2" fill="#FFD426" />
      <path d="M42 16.5 L43 19 L45.5 20 L43 21 L42 23.5 L41 21 L38.5 20 L41 19 Z" fill="#6A3EE6" />
    </svg>
  );
}

/** Exact 3D Miniature Replica of the Enchanted Kompas Astral */
function Mini3DKompas({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 84 66"
      fill="none"
      aria-hidden="true"
      className="w-full h-full overflow-visible drop-shadow-[0_8px_14px_rgba(82,39,204,0.28)]"
    >
      <defs>
        <linearGradient id="m3d-kompas-arc" x1="12" y1="48" x2="72" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49A6F2" />
          <stop offset="50%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#6A3EE6" />
        </linearGradient>
        <radialGradient id="m3d-kompas-face" cx="50%" cy="68%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F2EEFF" />
          <stop offset="100%" stopColor="#D7CFFC" />
        </radialGradient>
        <linearGradient id="m3d-kompas-needle" x1="42" y1="16" x2="42" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF4B8" />
          <stop offset="48%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D99B00" />
        </linearGradient>
      </defs>

      {/* Soft 3D Astrolabe Dome Backdrop */}
      <path
        d="M12 50 A30 30 0 0 1 72 50 Z"
        fill="url(#m3d-kompas-face)"
        stroke="#C5B6FA"
        strokeWidth="1.2"
      />
      {/* Delicate Inner Dotted Orbit */}
      <path
        d="M21 50 A21 21 0 0 1 63 50"
        stroke="#A996F6"
        strokeWidth="1.1"
        strokeDasharray="2.5 3.5"
      />

      {/* Luminous Outer Prism Arc */}
      <path
        d="M12 50 A30 30 0 0 1 72 50"
        stroke="url(#m3d-kompas-arc)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M15 48 A27 27 0 0 1 69 48"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* 5 Mini Jewel Star Nodes Along the Arc */}
      {[
        { x: 14, y: 40, fill: '#7BC3FA', rim: '#49A6F2' },
        { x: 24, y: 26, fill: '#B6DFFF', rim: '#49A6F2' },
        { x: 42, y: 20, fill: '#FFD426', rim: '#D99B00' },
        { x: 60, y: 26, fill: '#C8B8FC', rim: '#6A3EE6' },
        { x: 70, y: 40, fill: '#8B6CF2', rim: '#5227CC' },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="3.6" fill={n.fill} stroke={n.rim} strokeWidth="1" />
          <circle cx={n.x - 1} cy={n.y - 1} r="1" fill="#FFFFFF" opacity="0.9" />
        </g>
      ))}

      {/* Sculpted 3D Compass Needle */}
      <g
        style={{
          transformOrigin: '42px 50px',
          transform: active ? 'rotate(24deg)' : 'rotate(-16deg)',
          transition: 'transform 520ms cubic-bezier(0.34, 1.45, 0.64, 1)',
        }}
      >
        <path
          d="M42 22 L46.2 48 L42 54 L37.8 48 Z"
          fill="url(#m3d-kompas-needle)"
          stroke="#C88D00"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d="M42 23.5 L42 49 L38.6 47.6 Z" fill="#FFFFFF" opacity="0.62" />
      </g>

      {/* Ornate Silver-Amethyst Base Chord & Center Hub Crest */}
      <rect x="11" y="48.5" width="62" height="5" rx="2.5" fill="#F5F0FF" stroke="#B7A4F8" strokeWidth="1.1" />
      <circle cx="42" cy="50" r="7.5" fill="#FFFFFF" stroke="#7C5AF0" strokeWidth="1.4" />
      <circle cx="42" cy="50" r="4.6" fill="#6A3EE6" />
      <path d="M42 47 L42.9 49.1 L45 50 L42.9 50.9 L42 53 L41.1 50.9 L39 50 L41.1 49.1 Z" fill="#FFD426" />
    </svg>
  );
}

/** Exact 3D Miniature Replica of the Enchanted Ramuan Sihir Conduit */
function Mini3DRamuan({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 84 66"
      fill="none"
      aria-hidden="true"
      className="w-full h-full overflow-visible drop-shadow-[0_8px_14px_rgba(82,39,204,0.28)]"
    >
      <defs>
        <linearGradient id="m3d-ramuan-ice" x1="12" y1="30" x2="40" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#268AE0" />
          <stop offset="55%" stopColor="#5BB6F7" />
          <stop offset="100%" stopColor="#BEE4FF" />
        </linearGradient>
        <linearGradient id="m3d-ramuan-ame" x1="44" y1="30" x2="72" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4B5FC" />
          <stop offset="55%" stopColor="#7C5AF0" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
        <linearGradient id="m3d-ramuan-gold" x1="34" y1="22" x2="50" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF3A8" />
          <stop offset="50%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D69A00" />
        </linearGradient>
      </defs>

      {/* Soft Shadow Beneath Vessel */}
      <ellipse cx="42" cy="56" rx="26" ry="4" fill="#7C5AF0" opacity="0.16" />

      {/* Blown-Glass Left Bulb & Right Bulb */}
      <circle cx="15" cy="34" r="11" fill="#F2F9FF" stroke="#85C7FA" strokeWidth="1.4" />
      <circle cx="69" cy="34" r="11" fill="#F5F0FF" stroke="#A78BFA" strokeWidth="1.4" />

      {/* Horizontal Glass Bridge Chamber */}
      <rect x="18" y="25.5" width="48" height="17" rx="8.5" fill="#FBF9FF" stroke="#C5B6FA" strokeWidth="1.3" />

      {/* Glowing Liquid Inside Left (Ice) & Right (Amethyst) Chambers */}
      <path
        d="M8.5 35.5 C12 32.5, 22 33, 38 34.5 L38 40 C26 41.5, 13 43, 8.5 35.5 Z"
        fill="url(#m3d-ramuan-ice)"
        opacity={active ? 0.92 : 0.72}
      />
      <path
        d="M46 34.5 C60 32.5, 70 31.5, 76 35.5 C72 42.5, 58 41.5, 46 40 Z"
        fill="url(#m3d-ramuan-ame)"
        opacity={active ? 0.96 : 0.78}
      />

      {/* Tiny Effervescent Bubbles Inside Glass */}
      <circle cx="15" cy="36" r="1.8" fill="#FFFFFF" opacity="0.88" />
      <circle cx="24" cy="36.5" r="1.3" fill="#FFD426" opacity="0.9" />
      <circle cx="62" cy="36" r="1.8" fill="#FFFFFF" opacity="0.88" />
      <circle cx="70" cy="34.5" r="1.4" fill="#FFD426" opacity="0.9" />

      {/* Glossy Glass Specular Highlight Streaks */}
      <path d="M10.5 28.5 C12 25.5, 16 24.5, 19 25.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.92" />
      <path d="M25 28.5 H59" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      <path d="M65 25.5 C68 24.5, 72 25.5, 73.5 28.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.92" />

      {/* Ornate Metallic Gold Collar Rings */}
      <rect x="23" y="24.5" width="3.2" height="19" rx="1.6" fill="url(#m3d-ramuan-gold)" stroke="#C88D00" strokeWidth="0.7" />
      <rect x="57.8" y="24.5" width="3.2" height="19" rx="1.6" fill="url(#m3d-ramuan-gold)" stroke="#C88D00" strokeWidth="0.7" />

      {/* Central Citrine Alchemy Core Valve */}
      <circle cx="42" cy="34" r="9.5" fill="#FFFFFF" stroke="#C5B6FA" strokeWidth="1.4" />
      <circle cx="42" cy="34" r="6.8" fill="url(#m3d-ramuan-gold)" stroke="#C88D00" strokeWidth="1" />
      <path d="M42 29.6 L43.2 32.8 L46.4 34 L43.2 35.2 L42 38.4 L40.8 35.2 L37.6 34 L40.8 32.8 Z" fill="#5227CC" />

      {/* Tiny Floating Vial Drops Beneath (hinting at the 7 mini potion vials!) */}
      <circle cx="29" cy="50" r="2.2" fill="#7BC3FA" opacity="0.85" />
      <circle cx="42" cy="51.5" r="2.6" fill="#FFD426" opacity="0.95" />
      <circle cx="55" cy="50" r="2.2" fill="#8B6CF2" opacity="0.85" />
    </svg>
  );
}

function RelicSculpture({
  id,
  active,
}: {
  id: OriasPersonalityAnswerStyle;
  active: boolean;
}) {
  if (id === 'astral-compass') return <Mini3DKompas active={active} />;
  if (id === 'elixir-meter') return <Mini3DRamuan active={active} />;
  return <Mini3DNeraca active={active} />;
}

/**
 * OriasPersonalityRelicTurntable — RPG Character-Select 3D Rotating Relic Carousel
 * Selected 3D artifact stands large & sharp in front; the other 2 orbit smoothly behind in 3D perspective.
 * Clicking any back relic smoothly spins the entire 3D turntable to bring it forward; clicking the front relic cycles next.
 */
export function OriasPersonalityRelicTurntable({
  value,
  onChange,
  testId = 'orias-relic-turntable',
}: OriasPersonalityRelicTurntableProps) {
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIdx = Math.max(
    0,
    RELIC_ITEMS.findIndex((item) => item.id === value)
  );

  // Continuous spring-interpolated carousel rotation angle (in radians)
  const angleRef = useRef(-activeIdx * ((Math.PI * 2) / 3));
  const targetAngleRef = useRef(-activeIdx * ((Math.PI * 2) / 3));

  useEffect(() => {
    const desiredBase = -activeIdx * ((Math.PI * 2) / 3);
    const cur = angleRef.current;
    // Shortest angular rotation path so spinning always feels snappy & natural!
    let delta = (desiredBase - cur) % (Math.PI * 2);
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    targetAngleRef.current = cur + delta;
  }, [activeIdx]);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const tick = (nowMs: number) => {
      const t = nowMs * 0.001;
      if (reducedMotion) {
        angleRef.current = targetAngleRef.current;
      } else {
        angleRef.current += (targetAngleRef.current - angleRef.current) * 0.14;
      }

      const orbitRx = 56;
      const orbitRy = 15;

      for (let i = 0; i < RELIC_ITEMS.length; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;

        // Place items at 0deg, 120deg, 240deg; front = cos(theta) === +1!
        const theta = angleRef.current + i * ((Math.PI * 2) / 3);
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta); // +1 front, -0.5 back
        const depthNorm = (cosT + 1) / 2; // 0.25 back .. 1.0 front

        const x = sinT * orbitRx;
        const bobY = reducedMotion ? 0 : Math.sin(t * 2.4 + i * 2.1) * (1.5 + depthNorm * 2.5);
        // Front sits lower/closer, back relics float gracefully higher behind it (RPG character select!)
        const y = (1 - depthNorm) * -17 + cosT * orbitRy * 0.22 + bobY;
        const scale = 0.62 + depthNorm * 0.48; // ~0.74 back .. 1.10 front
        const opacity = 0.56 + depthNorm * 0.44;
        const zIndex = Math.round(10 + depthNorm * 20);

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.filter = depthNorm < 0.55 ? 'saturate(0.84) brightness(1.03)' : 'none';
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleSelect = (idx: number) => {
    if (idx === activeIdx) {
      // Clicking the front active relic smoothly spins to the next style!
      const nextIdx = (activeIdx + 1) % RELIC_ITEMS.length;
      onChange(RELIC_ITEMS[nextIdx].id);
      return;
    }
    onChange(RELIC_ITEMS[idx].id);
  };

  return (
    <div
      role="group"
      aria-label="Pilih gaya instrumen tes"
      data-testid={testId}
      className="relative w-[190px] sm:w-[210px] h-[86px] flex items-center justify-center select-none"
    >
      {/* Subtle Glowing 3D Elliptic Orbit Stage Ring Underneath the Turntable */}
      <svg
        viewBox="0 0 200 54"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[178px] h-[44px] overflow-visible"
      >
        <defs>
          <linearGradient id="orias-turntable-ring" x1="16" y1="28" x2="184" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6A3EE6" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#49A6F2" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#FFD426" stopOpacity="0.72" />
          </linearGradient>
          <radialGradient id="orias-turntable-glow" cx="50%" cy="62%" r="50%">
            <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#49A6F2" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="100" cy="30" rx="82" ry="18" fill="url(#orias-turntable-glow)" />
        <ellipse
          cx="100"
          cy="28"
          rx="74"
          ry="15"
          stroke="url(#orias-turntable-ring)"
          strokeWidth="1.6"
          strokeDasharray="6 6"
        />
        {/* Radiant Spotlight Cushion Under the Front Selected Relic */}
        <ellipse cx="100" cy="38" rx="30" ry="7" fill="#FFD426" opacity="0.22" />
        <ellipse cx="100" cy="38" rx="20" ry="4.5" fill="#6A3EE6" opacity="0.18" />
      </svg>

      {/* 3 Orbiting 3D Sculpted Miniature Artifacts */}
      {RELIC_ITEMS.map((item, idx) => {
        const isActive = idx === activeIdx;
        return (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            title={item.label}
            aria-label={item.label}
            aria-pressed={isActive}
            data-testid={`${testId}-style-${item.id}`}
            onClick={() => handleSelect(idx)}
            style={
              {
                left: '50%',
                top: '54%',
                willChange: 'transform, opacity',
              } as CSSProperties
            }
            className="group absolute w-[74px] h-[58px] p-0 bg-transparent border-0 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3EE6]/60 rounded-2xl"
          >
            {/* Front Selected Relic Soft Prism Halo & Twinkling Star */}
            {isActive && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-full blur-md bg-gradient-to-tr from-[#6A3EE6]/22 via-[#49A6F2]/18 to-[#FFD426]/26"
                />
                <span
                  aria-hidden="true"
                  className="orias-scrying-sparkle pointer-events-none absolute -top-2 right-0 z-20"
                >
                  <StarFourIcon size={12} fill="#FFD426" stroke="#D99B00" />
                </span>
              </>
            )}

            <span className="relative z-10 w-full h-full transition-transform duration-200 group-hover:scale-110">
              <RelicSculpture id={item.id} active={isActive} />
            </span>
          </button>
        );
      })}
    </div>
  );
}
