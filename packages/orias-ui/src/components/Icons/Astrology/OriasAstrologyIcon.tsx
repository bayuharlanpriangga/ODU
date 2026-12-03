import {
  getAstrologyIconById,
  getAstrologyKineticProfile,
  ORIAS_ASTROLOGY_PLANETS,
  type OriasAstrologyIconId,
} from '../../../tokens/astrologyIcons';
import type { IconKineticProfile } from '../../../tokens/designTokens';
import { OriasIconBurstStage } from '../IkonUI/OriasIcon';

export interface OriasAstrologyIconProps {
  /** Astrology icon ID (planet/point or zodiac sign) */
  id: OriasAstrologyIconId;
  /** Icon pixel size (default 24) */
  size?: number;
  /** Stroke thickness (default 1.75) */
  strokeWidth?: number;
  /** Override stroke color (defaults to planet or zodiac element color) */
  color?: string;
  /** Fill enclosed shapes cleanly only when active (default false = pure clean linework) */
  active?: boolean;
  /** Show delicate Orias 4-point sparkle accent (default true) */
  showSpark?: boolean;
  className?: string;
  'aria-hidden'?: boolean;
}

export interface OriasAnimatedAstrologyIconProps extends OriasAstrologyIconProps {
  /** Incrementing key to replay unified Orias kinetic click-burst animation */
  burstKey?: number;
  speedMultiplier?: 1 | 2;
  profile?: IconKineticProfile;
  compact?: boolean;
}

function MiniSpark({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <path
      d={`M${cx} ${cy - 1.85}Q${cx} ${cy} ${cx + 1.85} ${cy}Q${cx} ${cy} ${cx} ${cy + 1.85}Q${cx} ${cy} ${cx - 1.85} ${cy}Q${cx} ${cy} ${cx} ${cy - 1.85}Z`}
      fill={color}
      stroke="none"
    />
  );
}

/**
 * OriasAstrologyIcon — Pure Clean Magical-Playful Orias Line Icons for Astrology
 * - Default (`active={false}`): Crisp, airy rounded line art with zero noisy background blotches.
 * - Active (`active={true}`): Cleanly fills enclosed orbs/shapes inside their exact borders
 *   (or softly illuminates open line glyphs) using the planet or zodiac element color.
 */
export function OriasAstrologyIcon({
  id,
  size = 24,
  strokeWidth = 1.75,
  color,
  active = false,
  showSpark = true,
  className = '',
  'aria-hidden': ariaHidden = true,
}: OriasAstrologyIconProps) {
  const meta = getAstrologyIconById(id) ?? ORIAS_ASTROLOGY_PLANETS[0];
  const stroke = color ?? meta.palette.stroke;
  const fill = meta.palette.fill;
  const spark = meta.palette.spark;

  const activeFill = active ? fill : 'none';
  const activeFillOpacity = active ? 0.42 : undefined;

  const renderGlyph = () => {
    switch (id) {
      // ===================== PLANETS & CELESTIAL POINTS =====================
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

      // ===================== 12 ZODIAC SIGNS (ELEMENT-COLORED) =====================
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
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={ariaHidden}
      data-orias-astrology-icon={id}
      data-orias-active={active ? 'true' : 'false'}
      className={`shrink-0 ${className}`}
    >
      {renderGlyph()}
    </svg>
  );
}

/**
 * OriasAnimatedAstrologyIcon — Uses the EXACT SAME Orias Kinetic Burst Engine
 * (Astral Halo Ring + 4-Starlight Orbit Burst + Kinetic Keyframe Profile) as OriasAnimatedIcon.
 */
export function OriasAnimatedAstrologyIcon({
  id,
  size = 24,
  strokeWidth = 1.75,
  color,
  active = false,
  showSpark = true,
  burstKey = 0,
  speedMultiplier = 1,
  profile,
  compact = false,
  className = '',
}: OriasAnimatedAstrologyIconProps) {
  const activeProfile = profile ?? getAstrologyKineticProfile(id);

  return (
    <OriasIconBurstStage
      size={size}
      burstKey={burstKey}
      speedMultiplier={speedMultiplier}
      profile={activeProfile}
      compact={compact}
    >
      <OriasAstrologyIcon
        id={id}
        size={size}
        strokeWidth={strokeWidth}
        color={color}
        active={active}
        showSpark={showSpark}
        className={className}
      />
    </OriasIconBurstStage>
  );
}
