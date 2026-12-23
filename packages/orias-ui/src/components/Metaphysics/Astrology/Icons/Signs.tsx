import type { ReactNode } from 'react';
import type { OriasAstrologySignId } from '../../../../lib/catalogs/Metaphysics/astrology';
import {
  EnamelDisc,
  EnamelSpark,
  EnamelTube,
  type AstrologyGlyphProps,
} from './shared';

export function renderSignGlyph(
  id: OriasAstrologySignId,
  { uid, theme, showSpark }: AstrologyGlyphProps,
): ReactNode {
  const body = `url(#eb-${uid})`;
  const rim = `url(#er-${uid})`;

  switch (id) {
    case 'aries':
      return (
        <>
          <EnamelTube
            d="M 32 53 V 28.5 C 32 17.8 25.4 12.2 19.2 12.2 C 13.6 12.2 10.2 16.8 11.4 22.4 M 32 28.5 C 32 17.8 38.6 12.2 44.8 12.2 C 50.4 12.2 53.8 16.8 52.6 22.4"
            uid={uid}
            theme={theme}
            width={7.4}
            rimExtra={4.6}
          />
          {showSpark && <EnamelSpark cx={32} cy={10.5} r={5.4} color={theme.spark} />}
        </>
      );

    case 'taurus':
      return (
        <>
          {/* Plump Crescent Horns */}
          <EnamelTube
            d="M 15.2 12.8 C 17 22 23.6 26.8 32 26.8 C 40.4 26.8 47 22 48.8 12.8"
            uid={uid}
            theme={theme}
            width={7}
            rimExtra={4.4}
          />
          {/* Glossy Jade Enamel Head Orb */}
          <EnamelDisc cx={32} cy={39.8} r={13} uid={uid} theme={theme} rimWidth={3.4} />
          {showSpark && <EnamelSpark cx={32} cy={13.5} r={5.4} color={theme.spark} />}
        </>
      );

    case 'gemini':
      return (
        <>
          {/* Twin Pillars */}
          <EnamelTube
            d="M 24 18 V 46 M 40 18 V 46"
            uid={uid}
            theme={theme}
            width={6.8}
            rimExtra={4.4}
          />
          {/* Top & Bottom Curved Caps */}
          <EnamelTube
            d="M 14 14 C 23 18.8 41 18.8 50 14 M 14 50 C 23 45.2 41 45.2 50 50"
            uid={uid}
            theme={theme}
            width={6.8}
            rimExtra={4.4}
          />
          {showSpark && <EnamelSpark cx={32} cy={32} r={4.8} color={theme.spark} />}
        </>
      );

    case 'cancer':
      return (
        <>
          {/* Upper & Lower Enamel Tails */}
          <EnamelTube
            d="M 20.5 16.5 C 33 11.8 46.2 17.5 51.2 27.6 M 43.5 47.5 C 31 52.2 17.8 46.5 12.8 36.4"
            uid={uid}
            theme={theme}
            width={6.8}
            rimExtra={4.4}
          />
          {/* Twin Glossy Amethyst Pearl Claws */}
          <EnamelDisc cx={19.8} cy={23.6} r={7.6} uid={uid} theme={theme} rimWidth={3.2} />
          <EnamelDisc cx={44.2} cy={40.4} r={7.6} uid={uid} theme={theme} rimWidth={3.2} />
        </>
      );

    case 'leo':
      return (
        <>
          {/* Sweeping Lion Mane & Curled Tail */}
          <EnamelTube
            d="M 25.5 35.5 C 22 25 27 13.5 37 13.5 C 46.4 13.5 49.4 24.4 43.5 35.5 C 39.6 42.8 41.6 50.5 48.2 50.5 C 51 50.5 53 48.8 54 46.6"
            uid={uid}
            theme={theme}
            width={7}
            rimExtra={4.4}
          />
          {/* Glossy Lion Head Orb */}
          <EnamelDisc cx={20.2} cy={41.2} r={8.2} uid={uid} theme={theme} rimWidth={3.2} />
          {showSpark && <EnamelSpark cx={51} cy={13.5} r={5.4} color={theme.spark} />}
        </>
      );

    case 'virgo':
      return (
        <>
          <EnamelTube
            d="M 12.5 17.5 V 45 M 12.5 24.2 C 15 17 23.2 17 24.4 24.8 V 45 M 24.4 24.8 C 26.8 17 35 17 36.2 24.8 V 41.5 C 36.2 47.4 40 50.8 44.5 50.2 M 36.2 27.6 C 43 22.6 51.4 26 49.8 34.4 C 48 42.4 39.2 48.6 31 53"
            uid={uid}
            theme={theme}
            width={6}
            rimExtra={4}
          />
          {showSpark && <EnamelSpark cx={52} cy={15} r={4.8} color={theme.spark} />}
        </>
      );

    case 'libra':
      return (
        <>
          {/* Glowing Rising Sun-Scale Dome */}
          <path
            d="M 21.5 37.5 A 10.5 10.5 0 1 1 42.5 37.5 Z"
            fill={body}
            opacity="0.45"
            stroke="none"
          />
          {/* Upper Scale Arch & Lower Balance Bar */}
          <EnamelTube
            d="M 11.5 38 H 22.2 A 10.2 10.2 0 1 1 41.8 38 H 52.5 M 11.5 49.5 H 52.5"
            uid={uid}
            theme={theme}
            width={6.8}
            rimExtra={4.4}
          />
          {showSpark && <EnamelSpark cx={32} cy={14.5} r={5.4} color={theme.spark} />}
        </>
      );

    case 'scorpio':
      return (
        <>
          <EnamelTube
            d="M 12.5 17.5 V 44 M 12.5 24.2 C 15.2 17 23.4 17 24.6 24.8 V 44 M 24.6 24.8 C 27.2 17 35.6 17 36.8 24.8 V 43.2 C 36.8 48.2 41 51.2 45.8 48.5 L 52 44.2 M 45 43 L 52.2 44.2 L 50.8 51.4"
            uid={uid}
            theme={theme}
            width={6.2}
            rimExtra={4.2}
          />
          {showSpark && <EnamelSpark cx={51} cy={15} r={5} color={theme.spark} />}
        </>
      );

    case 'sagittarius':
      return (
        <>
          {/* Archer Arrow Shaft, Head & Crossbar */}
          <EnamelTube
            d="M 13.5 50.5 L 50.5 13.5 M 31 13.5 H 50.5 V 33 M 19 30.5 L 33.5 45"
            uid={uid}
            theme={theme}
            width={7.2}
            rimExtra={4.6}
          />
          {showSpark && <EnamelSpark cx={16.5} cy={16.5} r={5.6} color={theme.spark} />}
        </>
      );

    case 'capricorn':
      return (
        <>
          {/* Sea-Goat Horn & Curled Loop Tail */}
          <EnamelTube
            d="M 12.5 17.5 L 22 41.5 L 32.2 17.5 C 34.4 25.5 34.4 39.2 41 44 C 46.8 48.2 52.4 43.6 51.6 37.8 C 50.8 32.6 45 31.8 42.6 36.4 C 39.6 42.2 38.2 48.6 33.4 53"
            uid={uid}
            theme={theme}
            width={6.4}
            rimExtra={4.2}
          />
          {showSpark && <EnamelSpark cx={49.5} cy={14.5} r={5} color={theme.spark} />}
        </>
      );

    case 'aquarius':
      return (
        <>
          {/* Twin Electric Water Waves */}
          <EnamelTube
            d="M 11 24.5 L 19.4 17.2 L 27.8 24.5 L 36.2 17.2 L 44.6 24.5 L 53 17.2 M 11 45.2 L 19.4 37.8 L 27.8 45.2 L 36.2 37.8 L 44.6 45.2 L 53 37.8"
            uid={uid}
            theme={theme}
            width={6.6}
            rimExtra={4.4}
          />
          {showSpark && <EnamelSpark cx={32} cy={31.2} r={5} color={theme.spark} />}
        </>
      );

    case 'pisces':
      return (
        <>
          {/* Twin Curved Fish Arcs + Binding Ribbon */}
          <EnamelTube
            d="M 15.8 13.2 C 25.2 22.8 25.2 41.2 15.8 50.8 M 48.2 13.2 C 38.8 22.8 38.8 41.2 48.2 50.8 M 13.5 32 H 50.5"
            uid={uid}
            theme={theme}
            width={7}
            rimExtra={4.4}
          />
          {/* Center Jewel Knot */}
          <circle cx="32" cy="32" r="4.2" fill={body} stroke={rim} strokeWidth="2.4" />
          <circle cx="30.8" cy="30.8" r="1.3" fill="#FFFFFF" stroke="none" />
          {showSpark && <EnamelSpark cx={32} cy={12} r={5} color={theme.spark} />}
        </>
      );
  }
}
