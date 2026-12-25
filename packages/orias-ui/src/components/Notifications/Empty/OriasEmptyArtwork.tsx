import { useEffect, useId, useRef } from 'react';
import type { OriasEmptyIllustration } from './OriasEmptyState';

interface OriasEmptyArtworkProps {
  kind: OriasEmptyIllustration;
  size: number;
  boopTick: number;
  actionHovered: boolean;
  lookX: number;
  lookY: number;
}

/**
 * OriasEmptyArtwork — 5 Sculpted 3D Porcelain & Crystal Diorama Objects (Full-HD+++).
 * Zero black outlines (#1A1429): crafted exclusively with multi-stop 3D volumetric shading,
 * glass refraction, specular highlights, and Orias Purple–Silver–Ice–Citrine harmony.
 */
export function OriasEmptyArtwork({
  kind,
  size,
  boopTick,
  actionHovered,
  lookX,
  lookY,
}: OriasEmptyArtworkProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (boopTick <= 0) return;
    const svg = svgRef.current;
    if (!svg) return;
    svg.classList.remove('orias-empty-art-boop');
    void svg.getBoundingClientRect();
    svg.classList.add('orias-empty-art-boop');
  }, [boopTick]);

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`overflow-visible transition-transform duration-300 ${
        actionHovered ? '-translate-y-1.5 scale-[1.045]' : ''
      }`}
      style={{
        filter: 'drop-shadow(0 12px 18px rgba(82, 39, 204, 0.2))',
      }}
    >
      <defs>
        {/* Shared Sculpted 3D Porcelain, Crystal & Citrine Gradients */}
        <linearGradient id={`${uid}-violet-3d`} x1="18" y1="14" x2="104" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A98BFF" />
          <stop offset="48%" stopColor="#7246EE" />
          <stop offset="100%" stopColor="#4F24C4" />
        </linearGradient>
        <linearGradient id={`${uid}-porcelain-left`} x1="22" y1="42" x2="62" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#EEE8FF" />
          <stop offset="100%" stopColor="#D6C8FF" />
        </linearGradient>
        <linearGradient id={`${uid}-porcelain-right`} x1="60" y1="48" x2="100" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5FAFF" />
          <stop offset="52%" stopColor="#DCEEFF" />
          <stop offset="100%" stopColor="#BFD9FF" />
        </linearGradient>
        <linearGradient id={`${uid}-prism-rim`} x1="16" y1="16" x2="104" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="50%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <linearGradient id={`${uid}-citrine-3d`} x1="40" y1="16" x2="80" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7B8" />
          <stop offset="42%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#EA9E00" />
        </linearGradient>
        <radialGradient id={`${uid}-inner-glow`} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFF7C4" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#93D2FF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cloud-3d`} x1="28" y1="24" x2="92" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#F2F6FF" />
          <stop offset="100%" stopColor="#D8CEFF" />
        </linearGradient>
        <radialGradient id={`${uid}-orb-rose`} cx="36%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="32%" stopColor="#FFE8F1" />
          <stop offset="72%" stopColor="#F7BDD4" />
          <stop offset="100%" stopColor="#B896F8" />
        </radialGradient>
        <linearGradient id={`${uid}-wing-l`} x1="8" y1="30" x2="46" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#DDF1FF" />
          <stop offset="100%" stopColor="#9FD2FF" />
        </linearGradient>
        <linearGradient id={`${uid}-wing-r`} x1="112" y1="30" x2="74" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#EAE2FF" />
          <stop offset="100%" stopColor="#C1AEFF" />
        </linearGradient>
      </defs>

      {/* Soft Levitation Shadow Inside Dome */}
      <ellipse cx="60" cy="100" rx="28" ry="5.5" fill="#5227CC" fillOpacity="0.14" />

      {/* 1. EMPTY: Sculpted 3D Open Crystal Chest + Levitating Citrine Star */}
      {kind === 'empty' && (
        <g>
          {/* Radiant Inner Magic Beam Emerging From Open Chest */}
          <ellipse cx="60" cy="48" rx="26" ry="20" fill={`url(#${uid}-inner-glow)`} />

          {/* Hollow Illuminated Box Interior */}
          <path
            d="M32 54L60 40L88 54L60 68Z"
            fill="#F3EDFF"
            stroke="rgba(124, 90, 240, 0.32)"
            strokeWidth="1.2"
          />
          <path d="M40 54L60 44L80 54L60 64Z" fill="#FFF7D4" fillOpacity="0.85" />

          {/* Back Crystal Lid Flaps (Open Wide) */}
          <path
            d="M32 54L19 43L47 29L60 40Z"
            fill={`url(#${uid}-porcelain-left)`}
            stroke="rgba(124, 90, 240, 0.35)"
            strokeWidth="1.2"
            strokeLinejoin="round"
            className="orias-empty-lid-left"
          />
          <path
            d="M88 54L101 43L73 29L60 40Z"
            fill={`url(#${uid}-porcelain-right)`}
            stroke="rgba(73, 166, 242, 0.38)"
            strokeWidth="1.2"
            strokeLinejoin="round"
            className="orias-empty-lid-right"
          />

          {/* 3D Left Facet */}
          <path
            d="M32 54L60 68V94L32 80V54Z"
            fill={`url(#${uid}-porcelain-left)`}
            stroke="rgba(124, 90, 240, 0.34)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Specular Ridge on Left Facet */}
          <path d="M35 58L57 69" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.9" />

          {/* 3D Right Facet */}
          <path
            d="M88 54L60 68V94L88 80V54Z"
            fill={`url(#${uid}-porcelain-right)`}
            stroke="rgba(73, 166, 242, 0.38)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M85 58L63 69" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85" />

          {/* Front Glossy Prism Edge Divider */}
          <path d="M60 68V94" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.92" />
          <path
            d="M32 54L60 68L88 54"
            stroke={`url(#${uid}-prism-rim)`}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Levitating 3D Sculpted Citrine Star Rising Out of Chest */}
          <g className="orias-empty-star-bob">
            <circle cx="60" cy="30" r="14" fill="#FFD426" fillOpacity="0.22" />
            <path
              d="M60 15L64.1 25.1L74.5 29.5L64.1 33.9L60 44L55.9 33.9L45.5 29.5L55.9 25.1L60 15Z"
              fill={`url(#${uid}-citrine-3d)`}
              stroke="#FFFFFF"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <circle cx="58.5" cy="27.5" r="2.6" fill="#FFFFFF" fillOpacity="0.92" />
          </g>
        </g>
      )}

      {/* 2. SEARCH: Sculpted 3D Prism Magnifying Lens + Orbiting Mini Constellation */}
      {kind === 'search' && (
        <g
          style={{
            transform: `translate(${(lookX * 4.5).toFixed(1)}px, ${(lookY * 3.5).toFixed(1)}px) rotate(${(lookX * 5).toFixed(1)}deg)`,
            transformOrigin: '60px 56px',
            transition: 'transform 160ms ease-out',
          }}
        >
          {/* Sculpted 3D Violet-Silver Handle */}
          <path
            d="M75 70L95 90"
            stroke={`url(#${uid}-violet-3d)`}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M74 68.5L93 87.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeOpacity="0.58"
          />
          {/* Gold Collar Ring */}
          <path
            d="M72.5 67.5L78 73"
            stroke={`url(#${uid}-citrine-3d)`}
            strokeWidth="13"
            strokeLinecap="round"
          />

          {/* Outer Sculpted 3D Prism Bezel */}
          <circle
            cx="54"
            cy="50"
            r="27"
            fill="#FFFFFF"
            stroke={`url(#${uid}-prism-rim)`}
            strokeWidth="5.5"
          />
          {/* Inner Frosted Optical Glass Lens */}
          <circle cx="54" cy="50" r="22.5" fill={`url(#${uid}-porcelain-right)`} fillOpacity="0.72" />
          <circle
            cx="54"
            cy="50"
            r="22.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeOpacity="0.9"
          />

          {/* Mini Constellation Inside Optical Glass */}
          <path
            d="M42 54L51 44L63 48L57 60"
            stroke="#7C5AF0"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="2.5 2.5"
            strokeLinecap="round"
          />
          <circle cx="42" cy="54" r="2.3" fill="#49A6F2" />
          <circle cx="63" cy="48" r="2.2" fill="#7C5AF0" />
          <circle cx="57" cy="60" r="1.9" fill="#93D2FF" />
          {/* Bright Focal Star */}
          <path
            d="M51 37.5L52.8 42.2L57.5 44L52.8 45.8L51 50.5L49.2 45.8L44.5 44L49.2 42.2L51 37.5Z"
            fill={`url(#${uid}-citrine-3d)`}
          />

          {/* Curved Specular Lens Glint */}
          <path
            d="M38 41C41 34 49 31 57 32.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeOpacity="0.92"
          />
        </g>
      )}

      {/* 3. INBOX: Sculpted 3D Crystal Winged Envelope + Citrine Wax Star Seal */}
      {kind === 'inbox' && (
        <g>
          {/* Left Layered Crystal Feather Wing */}
          <g className="orias-empty-wing-left">
            <path
              d="M33 56C17 51 11 39 14 31C23 33 32 40 38 49Z"
              fill={`url(#${uid}-wing-l)`}
              stroke="rgba(73, 166, 242, 0.36)"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <path
              d="M32 63C19 61 14 53 16 47C23 48 30 52 35 58Z"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="rgba(124, 90, 240, 0.25)"
              strokeWidth="1"
            />
          </g>

          {/* Right Layered Crystal Feather Wing */}
          <g className="orias-empty-wing-right">
            <path
              d="M87 56C103 51 109 39 106 31C97 33 88 40 82 49Z"
              fill={`url(#${uid}-wing-r)`}
              stroke="rgba(124, 90, 240, 0.36)"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <path
              d="M88 63C101 61 106 53 104 47C97 48 90 52 85 58Z"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="rgba(73, 166, 242, 0.25)"
              strokeWidth="1"
            />
          </g>

          {/* 3D Porcelain-Crystal Envelope Body */}
          <rect
            x="31"
            y="42"
            width="58"
            height="42"
            rx="11"
            fill={`url(#${uid}-porcelain-left)`}
            stroke={`url(#${uid}-prism-rim)`}
            strokeWidth="1.8"
          />
          {/* Inner Envelope Depth V-Shadow */}
          <path
            d="M34 80L56 61H64L86 80"
            fill={`url(#${uid}-porcelain-right)`}
            fillOpacity="0.72"
          />
          {/* Top Folded Crystal Flap */}
          <path
            d="M33 45L60 66L87 45"
            fill="#FFFFFF"
            fillOpacity="0.82"
            stroke="rgba(124, 90, 240, 0.42)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Crisp Top Gloss Edge */}
          <path d="M38 45H82" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.95" />

          {/* Sculpted 3D Citrine Star Gem Seal */}
          <circle
            cx="60"
            cy="64"
            r="9.5"
            fill={`url(#${uid}-citrine-3d)`}
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <path
            d="M60 58.6L61.6 62.4L65.4 64L61.6 65.6L60 69.4L58.4 65.6L54.6 64L58.4 62.4L60 58.6Z"
            fill="#FFFFFF"
          />
        </g>
      )}

      {/* 4. OFFLINE: Plush 3D Porcelain Cloud + Glowing Crystal Signal Bolt */}
      {kind === 'offline' && (
        <g>
          {/* Back Plush Cloud Puff */}
          <circle cx="48" cy="49" r="19" fill={`url(#${uid}-cloud-3d)`} />
          <circle cx="71" cy="44" r="22" fill={`url(#${uid}-cloud-3d)`} />
          {/* Main Sculpted Pillow Cloud Silhouette */}
          <path
            d="M34 74H86C94.5 74 101 67.4 101 59.2C101 51.6 95.3 45.2 87.8 44.3C85.2 33.4 75.5 25.5 63.8 25.5C51.2 25.5 40.7 35 39.4 47.4C31.7 48.5 25.8 55 25.8 62.9C25.8 69.1 29.5 74 34 74Z"
            fill={`url(#${uid}-cloud-3d)`}
            stroke="rgba(124, 90, 240, 0.28)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Plush Top Specular Highlights */}
          <path
            d="M52 33C57 29.5 66 29 73 32.5"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeOpacity="0.95"
          />
          <path
            d="M36 69H83C89 69 93.5 65.5 95 60.5"
            stroke="#93D2FF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeOpacity="0.52"
          />
          {/* Serene Soft Violet Sleepy Eyes + Rosy Cheeks (Zero Black Lines!) */}
          <path d="M47 55Q50.5 58.2 54 55" stroke="#6E42EE" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M68 55Q71.5 58.2 75 55" stroke="#6E42EE" strokeWidth="2.1" strokeLinecap="round" />
          <ellipse cx="44" cy="59.5" rx="3.4" ry="1.8" fill="#F9A8D4" fillOpacity="0.55" />
          <ellipse cx="78" cy="59.5" rx="3.4" ry="1.8" fill="#F9A8D4" fillOpacity="0.55" />
          <path d="M58.5 60.5Q61 58.8 63.5 60.5" stroke="#8C62F2" strokeWidth="1.8" strokeLinecap="round" />

          {/* Glowing Disconnected Citrine Crystal Bolt */}
          <g className="orias-empty-bolt-pulse">
            <path
              d="M62 72L53.5 85.5H61.5L57.5 97.5L70.5 82.5H62.2L66.5 72Z"
              fill={`url(#${uid}-citrine-3d)`}
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>
        </g>
      )}

      {/* 5. ERROR: Luminous 3D Rose-Crystal Orb + Prism Fracture + Citrine Star Band-Aid */}
      {kind === 'error' && (
        <g>
          {/* Sculpted 3D Translucent Rose-Amethyst Orb */}
          <circle
            cx="60"
            cy="58"
            r="31"
            fill={`url(#${uid}-orb-rose)`}
            stroke={`url(#${uid}-prism-rim)`}
            strokeWidth="1.8"
          />
          {/* Glossy Top-Left Specular Crescent */}
          <path
            d="M41 42C45.5 34.5 55 31 64 32.5"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeOpacity="0.92"
          />
          <circle cx="38" cy="50" r="2.5" fill="#FFFFFF" fillOpacity="0.88" />

          {/* Luminous Prism Fracture Line (Glowing Rose-Violet, Zero Harsh Black) */}
          <path
            d="M60 30L54.5 47L65 56L55.5 72L62 86"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.65"
          />
          <path
            d="M60 30L54.5 47L65 56L55.5 72L62 86"
            stroke="#F43F5E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Playful Sculpted 3D Citrine Star Band-Aid */}
          <g transform="rotate(-17 60 56)">
            <rect
              x="44"
              y="49"
              width="32"
              height="14"
              rx="7"
              fill={`url(#${uid}-citrine-3d)`}
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
            <rect x="53" y="51.2" width="14" height="9.6" rx="3.2" fill="#FFF7D4" fillOpacity="0.82" />
            <circle cx="48.5" cy="54" r="1.1" fill="#FFFFFF" fillOpacity="0.9" />
            <circle cx="48.5" cy="58" r="1.1" fill="#FFFFFF" fillOpacity="0.9" />
            <circle cx="71.5" cy="54" r="1.1" fill="#FFFFFF" fillOpacity="0.9" />
            <circle cx="71.5" cy="58" r="1.1" fill="#FFFFFF" fillOpacity="0.9" />
            <path
              d="M60 52.4L61.1 55L63.6 56L61.1 57L60 59.6L58.9 57L56.4 56L58.9 55L60 52.4Z"
              fill="#7C5AF0"
            />
          </g>
        </g>
      )}
    </svg>
  );
}
