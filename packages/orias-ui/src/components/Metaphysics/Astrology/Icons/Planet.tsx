import type { ReactNode } from 'react';
import type { OriasAstrologyPlanetId } from '../../../../lib/catalogs/Metaphysics/astrology';
import { MiniSpark, type AstrologyGlyphProps } from './shared';

export function renderPlanetGlyph(
  id: OriasAstrologyPlanetId,
  { stroke, fill, spark, strokeWidth, active, showSpark, activeFill, activeFillOpacity }: AstrologyGlyphProps
): ReactNode {
  switch (id) {
    case 'sun':
      return (
        <>
          <circle cx="12" cy="12" r="5.6" fill={activeFill} fillOpacity={activeFillOpacity} />
          <circle cx="12" cy="12" r="1.35" fill={stroke} stroke="none" />
          <path d="M12 2.8V4.4M12 19.6V21.2M2.8 12H4.4M19.6 12H21.2" />
          <path d="M5.6 5.6L6.7 6.7M17.3 17.3L18.4 18.4M18.4 5.6L17.3 6.7M6.7 17.3L5.6 18.4" strokeOpacity="0.65" />
        </>
      );

    case 'moon':
      return (
        <>
          <path
            d="M14.8 4.4A7.4 7.4 0 1 0 19.4 16.2A5.8 5.8 0 1 1 14.8 4.4Z"
            fill={activeFill}
            fillOpacity={activeFillOpacity}
          />
          {showSpark && <MiniSpark cx={17.2} cy={7.8} color={spark} />}
        </>
      );

    case 'mercury':
      return (
        <>
          <path d="M8.3 4.2C8.9 6.3 10.3 7 12 7C13.7 7 15.1 6.3 15.7 4.2" />
          <circle cx="12" cy="10.8" r="3.7" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M12 14.5V20.6M9 17.6H15" />
        </>
      );

    case 'venus':
      return (
        <>
          <circle cx="12" cy="9.4" r="4.6" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M12 14V20.6M8.8 17.4H15.2" />
        </>
      );

    case 'mars':
      return (
        <>
          <circle cx="10.1" cy="13.9" r="4.8" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M13.6 10.4L19 5M14.4 5H19V9.6" />
        </>
      );

    case 'jupiter':
      return (
        <>
          {active && (
            <path
              d="M6.4 7.4C7.8 5 11.4 5.2 11.4 8.4C11.4 11.4 8 13.4 6 14.4H17.8M14.6 5.2V19.6"
              stroke={fill}
              strokeWidth={strokeWidth + 3}
              strokeOpacity="0.45"
            />
          )}
          <path d="M6.4 7.4C7.8 5 11.4 5.2 11.4 8.4C11.4 11.4 8 13.4 6 14.4H17.8" />
          <path d="M14.6 5.2V19.6" />
          {showSpark && <MiniSpark cx={18.6} cy={6.4} color={spark} />}
        </>
      );

    case 'saturn':
      return (
        <>
          {active && (
            <path
              d="M8.4 4.4V17.4M5.8 7.4H11.4M8.4 12C10 9.6 14.4 9.6 15.2 12.6C15.8 14.8 13.8 17.2 15.8 19C16.8 19.8 18.2 19.4 18.8 18.5"
              stroke={fill}
              strokeWidth={strokeWidth + 3}
              strokeOpacity="0.45"
            />
          )}
          <path d="M8.4 4.4V17.4M5.8 7.4H11.4" />
          <path d="M8.4 12C10 9.6 14.4 9.6 15.2 12.6C15.8 14.8 13.8 17.2 15.8 19C16.8 19.8 18.2 19.4 18.8 18.5" />
          {showSpark && <MiniSpark cx={18.2} cy={6} color={spark} />}
        </>
      );

    case 'uranus':
      return (
        <>
          <circle cx="12" cy="17.2" r="2.6" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M12 14.6V5.8M6.6 10.2H17.4" />
          <path d="M7.2 5.2C6.2 7.2 6.2 13 7.2 14.8M16.8 5.2C17.8 7.2 17.8 13 16.8 14.8" />
          {showSpark && <MiniSpark cx={12} cy={3.4} color={spark} />}
        </>
      );

    case 'neptune':
      return (
        <>
          {active && (
            <path
              d="M12 4.6V20.2M8.6 16.6H15.4M6.4 6.8C6.4 11.4 8.8 13.4 12 13.4C15.2 13.4 17.6 11.4 17.6 6.8"
              stroke={fill}
              strokeWidth={strokeWidth + 3}
              strokeOpacity="0.45"
            />
          )}
          <path d="M12 4.6V20.2M8.6 16.6H15.4" />
          <path d="M6.4 6.8C6.4 11.4 8.8 13.4 12 13.4C15.2 13.4 17.6 11.4 17.6 6.8" />
          <path d="M10.4 6.2L12 4.4L13.6 6.2" />
        </>
      );

    case 'pluto':
      return (
        <>
          <circle cx="12" cy="6.8" r="2.5" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M7 9.8C7 12.9 9.2 14.8 12 14.8C14.8 14.8 17 12.9 17 9.8" />
          <path d="M12 14.8V20.4M8.8 17.6H15.2" />
        </>
      );

    case 'north-node':
      return (
        <>
          <path d="M7.6 15.2C5.6 11.4 7.2 5.8 12 5.8C16.8 5.8 18.4 11.4 16.4 15.2" />
          <circle cx="6.6" cy="17.2" r="2.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          <circle cx="17.4" cy="17.2" r="2.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          {showSpark && <MiniSpark cx={12} cy={3.4} color={spark} />}
        </>
      );

    case 'south-node':
      return (
        <>
          <path d="M7.6 8.8C5.6 12.6 7.2 18.2 12 18.2C16.8 18.2 18.4 12.6 16.4 8.8" />
          <circle cx="6.6" cy="6.8" r="2.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          <circle cx="17.4" cy="6.8" r="2.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          {showSpark && <MiniSpark cx={12} cy={20.6} color={spark} />}
        </>
      );

    case 'chiron':
      return (
        <>
          <circle cx="11" cy="16.8" r="3.3" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M11 13.5V4.6" />
          <path d="M16.2 5.4L11 9.6L16.4 13.4" />
          {showSpark && <MiniSpark cx={18.8} cy={5} color={spark} />}
        </>
      );

    case 'lilith':
      return (
        <>
          <path
            d="M14.4 4.4A4.6 4.6 0 1 0 14.4 13.2A3.4 3.4 0 1 1 14.4 4.4Z"
            fill={active ? fill : 'none'}
            fillOpacity={active ? 0.52 : undefined}
          />
          <path d="M12 13.4V20.5M8.8 17.2H15.2" />
          {showSpark && <MiniSpark cx={17.8} cy={6.8} color={spark} />}
        </>
      );

    case 'fortune':
      return (
        <>
          <circle cx="12" cy="12" r="7.2" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M7 7L17 17M17 7L7 17" />
        </>
      );
  }
}
