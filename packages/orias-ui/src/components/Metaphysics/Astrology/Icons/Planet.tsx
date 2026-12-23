import type { ReactNode } from 'react';
import type { OriasAstrologyPlanetId } from '../../../../lib/catalogs/Metaphysics/astrology';
import {
  EnamelDisc,
  EnamelSpark,
  EnamelTube,
  type AstrologyGlyphProps,
} from './shared';

export function renderPlanetGlyph(
  id: OriasAstrologyPlanetId,
  { uid, theme, showSpark }: AstrologyGlyphProps,
): ReactNode {
  const body = `url(#eb-${uid})`;
  const rim = `url(#er-${uid})`;

  switch (id) {
    case 'sun':
      return (
        <>
          {/* 3D Extrude Shadows for Cardinal Pill Rays */}
          <g transform="translate(0 3.1)" opacity="0.28" stroke="none">
            <rect x="28.3" y="4.2" width="7.4" height="9.4" rx="3.7" fill={theme.shadow} />
            <rect x="28.3" y="50.4" width="7.4" height="9.4" rx="3.7" fill={theme.shadow} />
            <rect x="4.2" y="28.3" width="9.4" height="7.4" rx="3.7" fill={theme.shadow} />
            <rect x="50.4" y="28.3" width="9.4" height="7.4" rx="3.7" fill={theme.shadow} />
          </g>
          {/* 4 Plump Cardinal Pill Sunbeams */}
          <rect x="28.7" y="4.5" width="6.6" height="8.6" rx="3.3" fill={body} stroke={rim} strokeWidth="2.8" />
          <rect x="28.7" y="50.9" width="6.6" height="8.6" rx="3.3" fill={body} stroke={rim} strokeWidth="2.8" />
          <rect x="4.5" y="28.7" width="8.6" height="6.6" rx="3.3" fill={body} stroke={rim} strokeWidth="2.8" />
          <rect x="50.9" y="28.7" width="8.6" height="6.6" rx="3.3" fill={body} stroke={rim} strokeWidth="2.8" />
          {/* 4 Cute Diagonal Candy Beads */}
          <circle cx="13.8" cy="13.8" r="3.6" fill={body} stroke={rim} strokeWidth="2.6" />
          <circle cx="50.2" cy="13.8" r="3.6" fill={body} stroke={rim} strokeWidth="2.6" />
          <circle cx="13.8" cy="50.2" r="3.6" fill={body} stroke={rim} strokeWidth="2.6" />
          <circle cx="50.2" cy="50.2" r="3.6" fill={body} stroke={rim} strokeWidth="2.6" />
          {/* Plump Glossy Enamel Sun Disc with Jewel Core */}
          <EnamelDisc cx={32} cy={32} r={14.8} uid={uid} theme={theme} rimWidth={3.4} centerDot />
        </>
      );

    case 'moon': {
      const crescent =
        'M 39.5 10.5 A 20.5 20.5 0 1 0 51.8 43.4 A 16.4 16.4 0 1 1 39.5 10.5 Z';
      return (
        <>
          <path d={crescent} transform="translate(0 3.2)" fill={theme.shadow} opacity="0.28" stroke="none" />
          <path d={crescent} fill={body} stroke={rim} strokeWidth="3.4" strokeLinejoin="round" />
          {/* Curved Specular Jelly Gloss inside Crescent */}
          <path
            d="M 24.4 20.4 A 15 15 0 0 0 25.4 43.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          <circle cx="30" cy="48.2" r="1.8" fill="#FFFFFF" opacity="0.85" />
          {showSpark && <EnamelSpark cx={46.5} cy={20.5} r={6.2} color={theme.spark} />}
        </>
      );
    }

    case 'mercury':
      return (
        <>
          {/* Curved Messenger Horns */}
          <EnamelTube
            d="M 21 10.5 C 22.8 17.6 26.8 19.6 32 19.6 C 37.2 19.6 41.2 17.6 43 10.5"
            uid={uid}
            theme={theme}
            width={6.2}
            rimExtra={4.2}
          />
          {/* Lower Cross Stem */}
          <EnamelTube
            d="M 32 39.5 V 55.5 M 23.5 47.8 H 40.5"
            uid={uid}
            theme={theme}
            width={6.2}
            rimExtra={4.2}
          />
          {/* Glossy Central Enamel Orb */}
          <EnamelDisc cx={32} cy={29.4} r={10.2} uid={uid} theme={theme} rimWidth={3.2} />
          {showSpark && <EnamelSpark cx={49.5} cy={14.5} r={5} color={theme.spark} />}
        </>
      );

    case 'venus':
      return (
        <>
          {/* Lower Cross */}
          <EnamelTube
            d="M 32 37.8 V 56 M 22.5 47.4 H 41.5"
            uid={uid}
            theme={theme}
            width={6.8}
            rimExtra={4.4}
          />
          {/* Plump Glossy Rose-Enamel Mirror Disc */}
          <EnamelDisc cx={32} cy={24.5} r={13.2} uid={uid} theme={theme} rimWidth={3.4} />
          {/* Inner Soft Pearl Glint */}
          <circle cx="32" cy="24.5" r="4.8" fill="#FFFFFF" opacity="0.32" stroke="none" />
          {showSpark && <EnamelSpark cx={49} cy={13.5} r={5.4} color={theme.spark} />}
        </>
      );

    case 'mars':
      return (
        <>
          {/* Diagonal Spear Arrow */}
          <EnamelTube
            d="M 35.8 28.2 L 52 12 M 39.2 12 H 52 V 24.8"
            uid={uid}
            theme={theme}
            width={6.6}
            rimExtra={4.4}
          />
          {/* Plump Glossy Coral-Ruby Shield Orb */}
          <EnamelDisc cx={26.2} cy={37.8} r={13.4} uid={uid} theme={theme} rimWidth={3.4} />
          {showSpark && <EnamelSpark cx={15} cy={17} r={5} color={theme.spark} />}
        </>
      );

    case 'jupiter':
      return (
        <>
          {/* Royal Curved Sweep + Horizontal Bar */}
          <EnamelTube
            d="M 16 19.5 C 20 12.2 31.2 12.6 31.2 22.2 C 31.2 30.8 21.8 36.2 15.2 39.2 H 49"
            uid={uid}
            theme={theme}
            width={7.2}
            rimExtra={4.6}
          />
          {/* Tall Vertical Staff */}
          <EnamelTube
            d="M 39.5 13 V 53.5"
            uid={uid}
            theme={theme}
            width={7.2}
            rimExtra={4.6}
          />
          {showSpark && <EnamelSpark cx={51.5} cy={16.5} r={5.6} color={theme.spark} />}
        </>
      );

    case 'saturn':
      return (
        <>
          {/* Vertical Staff + Crossbar */}
          <EnamelTube
            d="M 22 10.5 V 47.5 M 14.5 19 H 29.8"
            uid={uid}
            theme={theme}
            width={6.8}
            rimExtra={4.4}
          />
          {/* Iconic Saturn Curved Tail */}
          <EnamelTube
            d="M 22 32.5 C 26.8 25.2 39.4 25.2 41.8 34 C 43.8 40.8 37.8 47.5 43.2 52.2 C 46 54.6 49.8 53.4 51.6 50.8"
            uid={uid}
            theme={theme}
            width={6.8}
            rimExtra={4.4}
          />
          {showSpark && <EnamelSpark cx={49.5} cy={15.5} r={5.6} color={theme.spark} />}
        </>
      );

    case 'uranus':
      return (
        <>
          {/* Side Antenna Arcs + Crossbar + Stem */}
          <EnamelTube
            d="M 32 39 V 14.5 M 16.5 26.8 H 47.5"
            uid={uid}
            theme={theme}
            width={6.2}
            rimExtra={4.2}
          />
          <EnamelTube
            d="M 18.2 13 C 15.2 19 15.2 34.8 18.2 40.5 M 45.8 13 C 48.8 19 48.8 34.8 45.8 40.5"
            uid={uid}
            theme={theme}
            width={6.2}
            rimExtra={4.2}
          />
          {/* Lower Enamel Sphere */}
          <EnamelDisc cx={32} cy={47.5} r={7.4} uid={uid} theme={theme} rimWidth={3.1} />
          {showSpark && <EnamelSpark cx={32} cy={8.2} r={5.2} color={theme.spark} />}
        </>
      );

    case 'neptune':
      return (
        <>
          {/* Central Trident Shaft + Crossbar */}
          <EnamelTube
            d="M 32 12 V 55 M 22.5 45 H 41.5"
            uid={uid}
            theme={theme}
            width={6.6}
            rimExtra={4.4}
          />
          {/* Curved Trident Prongs */}
          <EnamelTube
            d="M 16.2 17.8 C 16.2 30.8 23.2 36.2 32 36.2 C 40.8 36.2 47.8 30.8 47.8 17.8"
            uid={uid}
            theme={theme}
            width={6.6}
            rimExtra={4.4}
          />
          {/* Center Spear Tip */}
          <EnamelTube
            d="M 27.2 16.5 L 32 10.8 L 36.8 16.5"
            uid={uid}
            theme={theme}
            width={5.6}
            rimExtra={4}
            highlight={false}
          />
          {showSpark && <EnamelSpark cx={52} cy={45} r={4.8} color={theme.spark} />}
        </>
      );

    case 'pluto':
      return (
        <>
          {/* Chalice Cup + Lower Cross */}
          <EnamelTube
            d="M 18 26.5 C 18 35.6 24.2 40.8 32 40.8 C 39.8 40.8 46 35.6 46 26.5 M 32 40.8 V 55.5 M 23 48.2 H 41"
            uid={uid}
            theme={theme}
            width={6.4}
            rimExtra={4.2}
          />
          {/* Floating Glossy Enamel Orb Above Chalice */}
          <EnamelDisc cx={32} cy={17.5} r={7.6} uid={uid} theme={theme} rimWidth={3.1} />
          {showSpark && <EnamelSpark cx={50.5} cy={14.5} r={5.2} color={theme.spark} />}
        </>
      );

    case 'north-node':
      return (
        <>
          {/* Horseshoe Arch */}
          <EnamelTube
            d="M 19.5 42 C 13.8 31.2 18.2 15.2 32 15.2 C 45.8 15.2 50.2 31.2 44.5 42"
            uid={uid}
            theme={theme}
            width={7}
            rimExtra={4.4}
          />
          {/* Twin Glossy Enamel Pearls at Bottom */}
          <EnamelDisc cx={17.2} cy={46.5} r={6.8} uid={uid} theme={theme} rimWidth={3.1} />
          <EnamelDisc cx={46.8} cy={46.5} r={6.8} uid={uid} theme={theme} rimWidth={3.1} />
          {showSpark && <EnamelSpark cx={32} cy={8.2} r={5.4} color={theme.spark} />}
        </>
      );

    case 'south-node':
      return (
        <>
          {/* Inverted Horseshoe Arch */}
          <EnamelTube
            d="M 19.5 22 C 13.8 32.8 18.2 48.8 32 48.8 C 45.8 48.8 50.2 32.8 44.5 22"
            uid={uid}
            theme={theme}
            width={7}
            rimExtra={4.4}
          />
          {/* Twin Glossy Enamel Pearls at Top */}
          <EnamelDisc cx={17.2} cy={17.5} r={6.8} uid={uid} theme={theme} rimWidth={3.1} />
          <EnamelDisc cx={46.8} cy={17.5} r={6.8} uid={uid} theme={theme} rimWidth={3.1} />
          {showSpark && <EnamelSpark cx={32} cy={55.8} r={5.4} color={theme.spark} />}
        </>
      );

    case 'chiron':
      return (
        <>
          {/* Key Shaft & K-Teeth */}
          <EnamelTube
            d="M 28.5 37 V 11.5 M 44.5 13.5 L 28.5 25.5 L 45 36.2"
            uid={uid}
            theme={theme}
            width={6.6}
            rimExtra={4.4}
          />
          {/* Glossy Enamel Key Ring */}
          <EnamelDisc cx={28.5} cy={45.5} r={9.6} uid={uid} theme={theme} rimWidth={3.2} />
          <circle cx="28.5" cy="45.5" r="3.4" fill="#FFFFFF" opacity="0.35" stroke="none" />
          {showSpark && <EnamelSpark cx={50.5} cy={12} r={5.4} color={theme.spark} />}
        </>
      );

    case 'lilith': {
      const moon =
        'M 38.6 10.4 A 13.2 13.2 0 1 0 38.6 35.8 A 9.6 9.6 0 1 1 38.6 10.4 Z';
      return (
        <>
          {/* Lower Cross */}
          <EnamelTube
            d="M 32 36.5 V 55.5 M 22.8 46.8 H 41.2"
            uid={uid}
            theme={theme}
            width={6.4}
            rimExtra={4.2}
          />
          {/* Glossy Crimson-Plum Crescent */}
          <path d={moon} transform="translate(0 3)" fill={theme.shadow} opacity="0.28" stroke="none" />
          <path d={moon} fill={body} stroke={rim} strokeWidth="3.2" strokeLinejoin="round" />
          <path
            d="M 25.6 17.5 A 9.5 9.5 0 0 0 26.4 29.8"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.88"
          />
          {showSpark && <EnamelSpark cx={48} cy={17.5} r={5.4} color={theme.spark} />}
        </>
      );
    }

    case 'fortune':
      return (
        <>
          {/* Glossy Golden Coin Disc */}
          <EnamelDisc cx={32} cy={32} r={20.5} uid={uid} theme={theme} rimWidth={3.6} />
          {/* Carved Enamel Diagonal Cross inside Coin */}
          <path
            d="M 19.2 19.2 L 44.8 44.8 M 44.8 19.2 L 19.2 44.8"
            stroke={rim}
            strokeWidth="7.4"
            strokeLinecap="round"
          />
          <path
            d="M 19.2 19.2 L 44.8 44.8 M 44.8 19.2 L 19.2 44.8"
            stroke="#FFFBEB"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.92"
          />
          <circle cx="32" cy="32" r="3.4" fill="#FFFFFF" stroke={rim} strokeWidth="1.8" />
        </>
      );
  }
}
