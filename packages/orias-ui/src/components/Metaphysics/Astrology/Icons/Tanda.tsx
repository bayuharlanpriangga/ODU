import type { ReactNode } from 'react';
import type { OriasAstrologySignId } from '../../../../lib/catalogs/Metaphysics/astrology';
import { MiniSpark, type AstrologyGlyphProps } from './shared';

export function renderSignGlyph(
  id: OriasAstrologySignId,
  { fill, spark, strokeWidth, active, showSpark, activeFill, activeFillOpacity }: AstrologyGlyphProps
): ReactNode {
  switch (id) {
    case 'aries':
      return (
        <>
          {active && (
            <path
              d="M12 19.6V10.6C12 6.8 9.6 4.8 7.4 4.8C5.4 4.8 4.2 6.4 4.6 8.4M12 10.6C12 6.8 14.4 4.8 16.6 4.8C18.6 4.8 19.8 6.4 19.4 8.4"
              stroke={fill}
              strokeWidth={strokeWidth + 3}
              strokeOpacity="0.48"
            />
          )}
          <path d="M12 19.6V10.6C12 6.8 9.6 4.8 7.4 4.8C5.4 4.8 4.2 6.4 4.6 8.4" />
          <path d="M12 10.6C12 6.8 14.4 4.8 16.6 4.8C18.6 4.8 19.8 6.4 19.4 8.4" />
          {showSpark && <MiniSpark cx={12} cy={4.4} color={spark} />}
        </>
      );

    case 'taurus':
      return (
        <>
          <circle cx="12" cy="14.6" r="4.6" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M6.2 5.2C6.8 8.4 9.1 10 12 10C14.9 10 17.2 8.4 17.8 5.2" />
          {showSpark && <MiniSpark cx={12} cy={5.4} color={spark} />}
        </>
      );

    case 'gemini':
      return (
        <>
          {active && (
            <rect x="9.2" y="6.8" width="5.6" height="10.4" fill={fill} fillOpacity="0.38" stroke="none" />
          )}
          <path d="M5.6 5.6C8.8 7.2 15.2 7.2 18.4 5.6" />
          <path d="M5.6 18.4C8.8 16.8 15.2 16.8 18.4 18.4" />
          <path d="M9.2 6.6V17.4M14.8 6.6V17.4" />
        </>
      );

    case 'cancer':
      return (
        <>
          <circle cx="7.8" cy="9" r="2.6" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M7.8 6.4C12.2 4.8 16.8 6.8 18.6 10.4" />
          <circle cx="16.2" cy="15" r="2.6" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M16.2 17.6C11.8 19.2 7.2 17.2 5.4 13.6" />
        </>
      );

    case 'leo':
      return (
        <>
          <circle cx="7.8" cy="15.2" r="2.7" fill={activeFill} fillOpacity={activeFillOpacity} />
          <path d="M9.7 13.3C8.5 9.6 10.2 5.4 13.8 5.4C17.2 5.4 18.2 9.2 16.1 13.2C14.7 15.8 15.4 18.6 17.8 18.6C18.8 18.6 19.5 18 19.9 17.2" />
          {showSpark && <MiniSpark cx={18.8} cy={5.4} color={spark} />}
        </>
      );

    case 'virgo':
      return (
        <>
          {active && (
            <path
              d="M5 6.8V16.6M5 9.2C5.8 6.6 8.8 6.6 9.2 9.4V16.6M9.2 9.4C10 6.6 13 6.6 13.4 9.4V15.4C13.4 17.4 14.8 18.6 16.4 18.4M13.4 10.4C15.8 8.6 18.8 9.8 18.2 12.8C17.6 15.6 14.4 17.8 11.4 19.4"
              stroke={fill}
              strokeWidth={strokeWidth + 2.8}
              strokeOpacity="0.48"
            />
          )}
          <path d="M5 6.8V16.6" />
          <path d="M5 9.2C5.8 6.6 8.8 6.6 9.2 9.4V16.6" />
          <path d="M9.2 9.4C10 6.6 13 6.6 13.4 9.4V15.4C13.4 17.4 14.8 18.6 16.4 18.4" />
          <path d="M13.4 10.4C15.8 8.6 18.8 9.8 18.2 12.8C17.6 15.6 14.4 17.8 11.4 19.4" />
        </>
      );

    case 'libra':
      return (
        <>
          {active && (
            <path d="M8.5 14.4A3.6 3.6 0 1 1 15.5 14.4Z" fill={fill} fillOpacity="0.45" stroke="none" />
          )}
          <path d="M4.8 14.4H8.5A3.6 3.6 0 1 1 15.5 14.4H19.2" />
          <path d="M4.8 18.2H19.2" />
          {showSpark && <MiniSpark cx={12} cy={5.8} color={spark} />}
        </>
      );

    case 'scorpio':
      return (
        <>
          {active && (
            <path
              d="M4.6 6.6V16.2M4.6 9C5.4 6.4 8.4 6.4 8.8 9.2V16.2M8.8 9.2C9.6 6.4 12.6 6.4 13 9.2V15.4C13 17.6 14.6 18.6 16.4 17.8L19.4 15.2"
              stroke={fill}
              strokeWidth={strokeWidth + 2.8}
              strokeOpacity="0.48"
            />
          )}
          <path d="M4.6 6.6V16.2" />
          <path d="M4.6 9C5.4 6.4 8.4 6.4 8.8 9.2V16.2" />
          <path d="M8.8 9.2C9.6 6.4 12.6 6.4 13 9.2V15.4C13 17.6 14.6 18.6 16.4 17.8L19.4 15.2" />
          <path d="M16.6 14.8H19.6V17.8" />
        </>
      );

    case 'sagittarius':
      return (
        <>
          {active && (
            <path
              d="M5.6 18.4L18.4 5.6M12.4 5.6H18.4V11.6M7.8 11.4L12.6 16.2"
              stroke={fill}
              strokeWidth={strokeWidth + 3}
              strokeOpacity="0.48"
            />
          )}
          <path d="M5.6 18.4L18.4 5.6M12.4 5.6H18.4V11.6" />
          <path d="M7.8 11.4L12.6 16.2" />
          {showSpark && <MiniSpark cx={6.4} cy={6.8} color={spark} />}
        </>
      );

    case 'capricorn':
      return (
        <>
          {active && (
            <path
              d="M4.8 7.2L8.8 16L12.4 7.8C13.8 10.8 14.4 14.6 16.2 15.8C18.2 17 20 15.2 19.2 13.2C18.4 11.4 15.8 12.2 14.8 15.2C14 17.4 12.4 19 10.4 19.2"
              stroke={fill}
              strokeWidth={strokeWidth + 2.8}
              strokeOpacity="0.48"
            />
          )}
          <path d="M4.8 7.2L8.8 16L12.4 7.8C13.8 10.8 14.4 14.6 16.2 15.8C18.2 17 20 15.2 19.2 13.2C18.4 11.4 15.8 12.2 14.8 15.2C14 17.4 12.4 19 10.4 19.2" />
        </>
      );

    case 'aquarius':
      return (
        <>
          {active && (
            <path
              d="M4.4 10.4L7.4 7.6L10.4 10.4L13.4 7.6L16.4 10.4L19.4 7.6M4.4 16.2L7.4 13.4L10.4 16.2L13.4 13.4L16.4 16.2L19.4 13.4"
              stroke={fill}
              strokeWidth={strokeWidth + 2.8}
              strokeOpacity="0.48"
            />
          )}
          <path d="M4.4 10.4L7.4 7.6L10.4 10.4L13.4 7.6L16.4 10.4L19.4 7.6" />
          <path d="M4.4 16.2L7.4 13.4L10.4 16.2L13.4 13.4L16.4 16.2L19.4 13.4" />
          {showSpark && <MiniSpark cx={12} cy={4.4} color={spark} />}
        </>
      );

    case 'pisces':
    default:
      return (
        <>
          {active && (
            <path
              d="M6.4 5.2C10.2 8.4 10.2 15.6 6.4 18.8M17.6 5.2C13.8 8.4 13.8 15.6 17.6 18.8M5.2 12H18.8"
              stroke={fill}
              strokeWidth={strokeWidth + 2.8}
              strokeOpacity="0.48"
            />
          )}
          <path d="M6.4 5.2C10.2 8.4 10.2 15.6 6.4 18.8" />
          <path d="M17.6 5.2C13.8 8.4 13.8 15.6 17.6 18.8" />
          <path d="M5.2 12H18.8" />
        </>
      );
  }
}
