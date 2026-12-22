import {
  useEffect,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { useOptionalOriasInterpretation } from '../../lib/context/OriasInterpretationContext';
import { Star4 } from '../Metaphysics/shared';

export interface OriasInterpretationButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Controlled active state when used standalone outside `OriasInterpretationProvider` */
  active?: boolean;
  /** Crystal ball rendered width/height in pixels (default `64`) */
  size?: number;
  ariaLabel?: string;
  testId?: string;
}

/** Backwards-compatible prop aliases */
export type OriasInterpretationCrystalBallProps = OriasInterpretationButtonProps;
export type OriasInterpretationLanternProps = OriasInterpretationButtonProps;

const ORB_CX = 50;
const ORB_CY = 45;
const ORB_R = 26.5;

function ScryingCrystalBall3D({
  size,
  active,
  uid,
}: {
  size: number;
  active: boolean;
  uid: string;
}) {
  const ringTickAngles = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <div
      className={`orias-interp-gyro-stage relative inline-flex items-center justify-center ${
        active ? 'orias-interp-orb-active' : ''
      }`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* True 3D CSS Multi-Axis Gyroscopic Energy Rings (Sovereign Armillary Field) */}
      <span
        className="orias-interp-gyro-a pointer-events-none absolute -inset-[10%] rounded-full"
        style={{
          border: active ? '2px solid rgba(255, 212, 38, 0.92)' : '1.5px solid rgba(124, 90, 240, 0.65)',
          boxShadow: active
            ? '0 0 14px rgba(255, 212, 38, 0.72), inset 0 0 8px rgba(73, 166, 242, 0.45)'
            : '0 0 10px rgba(124, 90, 240, 0.28)',
        }}
      >
        <span
          className="absolute -top-[3px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full"
          style={{
            background: '#FFD426',
            boxShadow: '0 0 8px #FFD426',
          }}
        />
        <span
          className="absolute -bottom-[2.5px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full"
          style={{
            background: '#93D2FF',
            boxShadow: '0 0 7px #49A6F2',
          }}
        />
      </span>

      <span
        className="orias-interp-gyro-b pointer-events-none absolute -inset-[14%] rounded-full"
        style={{
          border: active ? '1.8px dashed rgba(73, 166, 242, 0.95)' : '1.4px dashed rgba(73, 166, 242, 0.62)',
          boxShadow: active ? '0 0 12px rgba(73, 166, 242, 0.58)' : '0 0 8px rgba(73, 166, 242, 0.22)',
        }}
      >
        <span
          className="absolute top-1/2 -right-[3px] h-[6px] w-[6px] -translate-y-1/2 rounded-full"
          style={{
            background: '#FFFFFF',
            boxShadow: '0 0 9px #49A6F2',
          }}
        />
      </span>

      <span
        className="orias-interp-gyro-c pointer-events-none absolute -inset-[5%] rounded-full"
        style={{
          border: active ? '1.6px solid rgba(167, 139, 250, 0.88)' : '1.2px solid rgba(255, 212, 38, 0.52)',
          boxShadow: active ? '0 0 10px rgba(124, 90, 240, 0.52)' : 'none',
        }}
      >
        <span
          className="absolute top-1/2 -left-[2.5px] h-[5px] w-[5px] -translate-y-1/2 rounded-full"
          style={{
            background: '#FFD426',
            boxShadow: '0 0 7px #FFD426',
          }}
        />
      </span>

      {/* Layered SVG Artifact: Mandala Backdrop -> Back Energy Arcs -> 3D Orb -> Front Energy Arcs */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className="relative z-10 overflow-visible"
        style={{
          filter: active
            ? undefined
            : 'drop-shadow(0 6px 12px rgba(82, 39, 204, 0.22))',
        }}
      >
        <defs>
          <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="50%">
            <stop
              offset="0%"
              stopColor={active ? '#FFD426' : '#7C5AF0'}
              stopOpacity={active ? '0.68' : '0.32'}
            />
            <stop
              offset="48%"
              stopColor={active ? '#49A6F2' : '#93D2FF'}
              stopOpacity={active ? '0.36' : '0.18'}
            />
            <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`${uid}-orb-depth`} cx="36%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="28%" stopColor={active ? '#E8F7FF' : '#EFEAFF'} />
            <stop offset="62%" stopColor={active ? '#7E5AF2' : '#7D60E8'} />
            <stop offset="88%" stopColor={active ? '#3B1D9E' : '#3C1F94'} />
            <stop offset="100%" stopColor="#211056" />
          </radialGradient>

          <radialGradient id={`${uid}-mist-core`} cx="50%" cy="54%" r="52%">
            <stop offset="0%" stopColor={active ? '#FFF6B8' : '#E0F2FF'} stopOpacity="0.95" />
            <stop offset="45%" stopColor={active ? '#FFD426' : '#93D2FF'} stopOpacity={active ? '0.68' : '0.48'} />
            <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`${uid}-caustic`} x1="25%" y1="10%" x2="75%" y2="100%">
            <stop offset="0%" stopColor="#93D2FF" stopOpacity="0" />
            <stop offset="60%" stopColor="#93D2FF" stopOpacity="0.54" />
            <stop offset="100%" stopColor={active ? '#FFD426' : '#C4B5FD'} stopOpacity="0.90" />
          </linearGradient>

          <linearGradient id={`${uid}-metal`} x1="20%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#8464F2" />
            <stop offset="42%" stopColor="#5227CC" />
            <stop offset="78%" stopColor="#351888" />
            <stop offset="100%" stopColor="#1D0D4A" />
          </linearGradient>

          <linearGradient id={`${uid}-gold`} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#FFF3A8" />
            <stop offset="35%" stopColor="#FFD426" />
            <stop offset="72%" stopColor="#E09B00" />
            <stop offset="100%" stopColor="#9A6000" />
          </linearGradient>

          <linearGradient id={`${uid}-ribbon-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF5B8" />
            <stop offset="38%" stopColor="#FFD426" />
            <stop offset="72%" stopColor="#49A6F2" />
            <stop offset="100%" stopColor="#7C5AF0" />
          </linearGradient>

          <linearGradient id={`${uid}-ribbon-ice`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#93D2FF" />
            <stop offset="72%" stopColor="#5227CC" />
            <stop offset="100%" stopColor="#FFD426" />
          </linearGradient>

          <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1A1429" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1A1429" stopOpacity="0" />
          </radialGradient>

          <clipPath id={`${uid}-orb-clip`}>
            <circle cx={ORB_CX} cy={ORB_CY} r={ORB_R - 0.5} />
          </clipPath>
        </defs>

        {/* 1. Ambient Halo & Ground Contact Shadow */}
        <circle cx={ORB_CX} cy={ORB_CY} r={active ? 48 : 42} fill={`url(#${uid}-aura)`} />
        <ellipse cx="50" cy="89.5" rx="25" ry="5.5" fill={`url(#${uid}-shadow)`} />

        {/* 2. INTRICATE SACRED HEXAGRAM MANDALA SEAL */}
        <g className={active ? '' : 'orias-interp-mandala'}>
          <g className="orias-interp-orb-ring">
            <circle
              cx={ORB_CX}
              cy={ORB_CY}
              r={41}
              stroke={`url(#${uid}-ribbon-gold)`}
              strokeWidth={active ? 1.2 : 0.85}
              opacity={active ? 0.85 : 0.45}
            />
            <circle
              cx={ORB_CX}
              cy={ORB_CY}
              r={37.5}
              stroke="#7C5AF0"
              strokeWidth="0.7"
              strokeDasharray="1.8 3.2"
              opacity={active ? 0.78 : 0.42}
            />
            {ringTickAngles.map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const isCard = deg % 90 === 0;
              return (
                <line
                  key={deg}
                  x1={ORB_CX + Math.cos(rad) * (isCard ? 35 : 37)}
                  y1={ORB_CY + Math.sin(rad) * (isCard ? 35 : 37)}
                  x2={ORB_CX + Math.cos(rad) * (isCard ? 43.5 : 41.2)}
                  y2={ORB_CY + Math.sin(rad) * (isCard ? 43.5 : 41.2)}
                  stroke={isCard ? '#FFD426' : '#93D2FF'}
                  strokeWidth={isCard ? 1.4 : 0.8}
                  strokeLinecap="round"
                  opacity={active ? 0.95 : 0.62}
                />
              );
            })}
            <polygon
              points="50,6 83.8,64.5 16.2,64.5"
              stroke={`url(#${uid}-ribbon-gold)`}
              strokeWidth={active ? 0.95 : 0.65}
              fill="none"
              opacity={active ? 0.75 : 0.34}
            />
            <polygon
              points="50,84 83.8,25.5 16.2,25.5"
              stroke={`url(#${uid}-ribbon-ice)`}
              strokeWidth={active ? 0.95 : 0.65}
              fill="none"
              opacity={active ? 0.75 : 0.34}
            />
            <Star4
              cx={ORB_CX}
              cy={ORB_CY - 41}
              r={active ? 4.4 : 3}
              fill="#FFD426"
              stroke="#1A1429"
              strokeWidth={0.6}
            />
            <Star4
              cx={ORB_CX}
              cy={ORB_CY + 41}
              r={active ? 3.5 : 2.3}
              fill="#49A6F2"
              stroke="none"
            />
          </g>

          <g className="orias-interp-orb-ring-rev">
            <rect
              x={ORB_CX - 25}
              y={ORB_CY - 25}
              width="50"
              height="50"
              rx="3"
              stroke="#93D2FF"
              strokeWidth={active ? 0.9 : 0.6}
              fill="none"
              opacity={active ? 0.62 : 0.28}
            />
            <rect
              x={ORB_CX - 25}
              y={ORB_CY - 25}
              width="50"
              height="50"
              rx="3"
              transform={`rotate(45 ${ORB_CX} ${ORB_CY})`}
              stroke="#FFD426"
              strokeWidth={active ? 0.9 : 0.6}
              fill="none"
              opacity={active ? 0.62 : 0.28}
            />
          </g>
        </g>

        {/* 3. Sculpted Floating Crystal Ball + Rear/Front Split 3D Energy Ribbons */}
        <g className="orias-interp-orb-bob">
          {/* BACK HALF OF 3D TILTED ENERGY RIBBONS */}
          <g opacity={active ? 0.78 : 0.48}>
            <path
              d="M 10 45 A 40 13.5 0 0 1 90 45"
              transform={`rotate(-26 ${ORB_CX} ${ORB_CY})`}
              stroke={`url(#${uid}-ribbon-gold)`}
              strokeWidth={active ? 2.4 : 1.7}
              strokeDasharray="24 14 8 14"
              strokeLinecap="round"
              className="orias-interp-dash-cw"
            />
            <path
              d="M 12 45 A 38 11.5 0 0 1 88 45"
              transform={`rotate(30 ${ORB_CX} ${ORB_CY})`}
              stroke={`url(#${uid}-ribbon-ice)`}
              strokeWidth={active ? 2.2 : 1.5}
              strokeDasharray="18 12 6 12"
              strokeLinecap="round"
              className="orias-interp-dash-ccw"
            />
          </g>

          {/* 3D SCULPTED ORNATE BASE PEDESTAL */}
          <path
            d="M 24 85.5 C 24 81.5 34 79 50 79 C 66 79 76 81.5 76 85.5 C 76 89.2 66 91.2 50 91.2 C 34 91.2 24 89.2 24 85.5 Z"
            fill={`url(#${uid}-metal)`}
            stroke="#1A1429"
            strokeWidth="1.95"
          />
          <path
            d="M 26.5 84.4 C 31.5 87.2 68.5 87.2 73.5 84.4"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M 33 79.5 L 36.5 68.5 C 40 70.5 60 70.5 63.5 68.5 L 67 79.5 C 62 82.8 38 82.8 33 79.5 Z"
            fill={`url(#${uid}-metal)`}
            stroke="#1A1429"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M 41 72 L 39.2 79.8"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.28"
          />
          <ellipse
            cx="50"
            cy="69.5"
            rx="16.5"
            ry="4.2"
            fill={`url(#${uid}-gold)`}
            stroke="#1A1429"
            strokeWidth="1.75"
          />
          <path
            d="M 30 62 C 33 67.5 41 70 50 70 C 59 70 67 67.5 70 62"
            stroke="#9A6000"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />

          {/* 3D TRANSLUCENT SCRYING CRYSTAL SPHERE */}
          <circle cx={ORB_CX} cy={ORB_CY} r={ORB_R} fill={`url(#${uid}-orb-depth)`} />

          <g clipPath={`url(#${uid}-orb-clip)`}>
            <circle cx={ORB_CX} cy={ORB_CY + 4} r={22} fill={`url(#${uid}-mist-core)`} />

            <g className="orias-interp-orb-swirl-cw">
              <circle cx={ORB_CX} cy={ORB_CY} r={ORB_R} fill="none" />
              <path
                d="M 24 47 C 34 32 54 32 63 45 C 70 55 58 68 42 64 C 31 61 28 53 35 48"
                fill="none"
                stroke={active ? '#FFF5B8' : '#93D2FF'}
                strokeWidth={active ? 4.4 : 3.6}
                strokeLinecap="round"
                opacity={active ? 0.6 : 0.44}
              />
              <path
                d="M 32 58 C 40 68 62 67 71 53 C 75 45 69 34 59 30"
                fill="none"
                stroke={active ? '#FFD426' : '#C4B5FD'}
                strokeWidth={active ? 3.2 : 2.6}
                strokeLinecap="round"
                opacity={active ? 0.7 : 0.48}
              />
              <circle cx="37" cy="36" r="1.9" fill="#FFFFFF" opacity="0.88" />
              <circle cx="64" cy="54" r="1.7" fill="#FFD426" opacity="0.9" />
              <circle cx="46" cy="61" r="1.4" fill="#93D2FF" opacity="0.8" />
            </g>

            <g className="orias-interp-orb-swirl-ccw">
              <circle cx={ORB_CX} cy={ORB_CY} r={ORB_R} fill="none" />
              <circle
                cx={ORB_CX}
                cy={ORB_CY}
                r={15.5}
                stroke="#FFFFFF"
                strokeWidth="0.9"
                strokeDasharray="3 4"
                opacity="0.55"
                fill="none"
              />
              <path
                d="M 35 40 Q 50 56 65 38"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.52"
                fill="none"
              />
              <Star4 cx={39} cy={52} r={3.2} fill="#FFFFFF" stroke="none" />
              <Star4 cx={60} cy={41} r={3.8} fill="#FFD426" stroke="#1A1429" strokeWidth={0.4} />
              <circle cx="52" cy="59" r="1.5" fill="#FFF7C2" />
            </g>

            <g className={active ? 'orias-interp-flame' : undefined}>
              <circle
                cx={ORB_CX}
                cy={ORB_CY + 1}
                r={active ? 11.5 : 9}
                fill="#FFFFFF"
                fillOpacity={active ? 0.25 : 0.14}
              />
              <Star4
                cx={ORB_CX}
                cy={ORB_CY + 1}
                r={active ? 10.2 : 7.8}
                fill={active ? '#FFD426' : '#FFF7C2'}
                stroke={active ? '#B45309' : '#5227CC'}
                strokeWidth={0.85}
              />
              <circle cx={ORB_CX} cy={ORB_CY + 1} r={active ? 3.4 : 2.5} fill="#FFFFFF" />
            </g>

            <ellipse
              cx={ORB_CX + 2}
              cy={ORB_CY + 18.5}
              rx={17}
              ry={6.5}
              fill={`url(#${uid}-caustic)`}
              opacity={active ? 0.92 : 0.72}
            />
            <ellipse cx={ORB_CX} cy={69} rx={15} ry={4.2} fill="#1A1429" opacity="0.22" />
          </g>

          {/* FRONT 3D GLASS SPECULAR HIGHLIGHTS & CONTOUR */}
          <circle
            cx={ORB_CX}
            cy={ORB_CY}
            r={ORB_R - 1.2}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="M 29.8 40 C 31.4 30.8 38.4 24.4 47.4 22.8"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0.92"
          />
          <ellipse
            cx="34"
            cy="32"
            rx="4.8"
            ry="2.6"
            transform="rotate(-38 34 32)"
            fill="#FFFFFF"
            opacity="0.72"
          />
          <circle cx="29.4" cy="46.2" r="2.2" fill="#FFFFFF" opacity="0.88" />
          <path
            d="M 64.5 60.5 C 68.5 56.8 71 52 71.8 46.8"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.58"
          />
          <circle
            cx={ORB_CX}
            cy={ORB_CY}
            r={ORB_R}
            fill="none"
            stroke="#1A1429"
            strokeWidth="2.1"
          />

          {/* FRONT HALF OF 3D ENERGY RIBBONS */}
          <g>
            <path
              d="M 10 45 A 40 13.5 0 0 0 90 45"
              transform={`rotate(-26 ${ORB_CX} ${ORB_CY})`}
              stroke={active ? '#FFD426' : '#93D2FF'}
              strokeWidth={active ? 6.2 : 4.2}
              strokeDasharray="24 18 8 18"
              strokeLinecap="round"
              opacity={active ? 0.34 : 0.22}
              className="orias-interp-dash-cw"
            />
            <path
              d="M 10 45 A 40 13.5 0 0 0 90 45"
              transform={`rotate(-26 ${ORB_CX} ${ORB_CY})`}
              stroke={`url(#${uid}-ribbon-gold)`}
              strokeWidth={active ? 2.5 : 1.75}
              strokeDasharray="24 14 8 14"
              strokeLinecap="round"
              className="orias-interp-dash-cw"
            />
            <path
              d="M 12 45 A 38 11.5 0 0 0 88 45"
              transform={`rotate(30 ${ORB_CX} ${ORB_CY})`}
              stroke={`url(#${uid}-ribbon-ice)`}
              strokeWidth={active ? 2.3 : 1.55}
              strokeDasharray="18 12 6 12"
              strokeLinecap="round"
              opacity={active ? 0.96 : 0.82}
              className="orias-interp-dash-ccw"
            />
            <path
              d="M 14 45 A 36 8.5 0 0 0 86 45"
              transform={`rotate(2 ${ORB_CX} ${ORB_CY})`}
              stroke="#FFFFFF"
              strokeWidth={active ? 1.5 : 1.0}
              strokeDasharray="10 22 4 18"
              strokeLinecap="round"
              opacity={active ? 0.95 : 0.65}
              className="orias-interp-dash-fast"
            />
          </g>

          {/* FRONT 3D GOLDEN CRADLE CLAWS GRIPPING THE SPHERE */}
          <path
            d="M 33.5 69.5 C 25.5 66.2 22.5 58.2 24.2 52 C 26.8 57.5 31 61.5 36.8 64.2 Z"
            fill={`url(#${uid}-gold)`}
            stroke="#1A1429"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M 66.5 69.5 C 74.5 66.2 77.5 58.2 75.8 52 C 73.2 57.5 69 61.5 63.2 64.2 Z"
            fill={`url(#${uid}-gold)`}
            stroke="#1A1429"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M 41 69.2 C 45 73.2 55 73.2 59 69.2 L 56.5 75.8 C 53 77.8 47 77.8 43.5 75.8 Z"
            fill={`url(#${uid}-gold)`}
            stroke="#1A1429"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <Star4
            cx={50}
            cy={73.5}
            r={active ? 4.4 : 3.8}
            fill={active ? '#FFD426' : '#93D2FF'}
            stroke="#1A1429"
            strokeWidth={0.75}
          />

          <Star4 cx={15} cy={22} r={active ? 5.4 : 3.6} fill="#FFD426" stroke="#1A1429" strokeWidth={0.7} />
          <Star4 cx={86} cy={24} r={active ? 4.6 : 3.1} fill="#49A6F2" stroke="#1A1429" strokeWidth={0.65} />
          {active && (
            <>
              <Star4 cx={83} cy={67} r={3.6} fill="#FFD426" stroke="#1A1429" strokeWidth={0.55} />
              <Star4 cx={16} cy={66} r={3.2} fill="#93D2FF" stroke="#1A1429" strokeWidth={0.5} />
            </>
          )}
        </g>
      </svg>
    </div>
  );
}

/**
 * OriasInterpretationButton — Borderless 3D Scrying Crystal Ball Magic Button.
 * Designed with multi-axis 3D gyroscopic rings, sacred hexagram mandala seal, and
 * split-depth energy ribbons. Zero fixed positioning — place inline anywhere!
 * Automatically integrates with `OriasInterpretationProvider` when rendered inside one.
 */
export function OriasInterpretationButton({
  active: controlledActive,
  size = 64,
  ariaLabel,
  testId = 'orias-interpretation-button',
  className = '',
  onClick,
  ...rest
}: OriasInterpretationButtonProps) {
  const uid = useId().replace(/:/g, '');
  const ctx = useOptionalOriasInterpretation();
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const isActive = controlledActive !== undefined ? controlledActive : Boolean(ctx?.inspecting);

  useEffect(() => {
    if (!ctx) return;
    ctx.registerLanternEl(btnRef.current);
    return () => ctx.registerLanternEl(null);
  }, [ctx]);

  const handleClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (ctx && controlledActive === undefined) {
      ctx.toggleInspect();
    }
  };

  const resolvedAriaLabel =
    ariaLabel ??
    (isActive ? 'Matikan Bola Kristal Interpretasi' : 'Nyalakan Bola Kristal Interpretasi');

  return (
    <button
      ref={btnRef}
      type="button"
      data-testid={testId}
      data-crystal-ball-active={isActive ? 'true' : 'false'}
      aria-pressed={isActive}
      aria-label={resolvedAriaLabel}
      onClick={handleClick}
      style={{ width: size, height: size }}
      className={`group relative inline-flex shrink-0 items-center justify-center bg-transparent p-0 border-0 cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49A6F2] rounded-full ${className}`}
      {...rest}
    >
      <ScryingCrystalBall3D size={size} active={isActive} uid={uid} />
    </button>
  );
}

/** Backwards-compatible aliases */
export const OriasInterpretationCrystalBall = OriasInterpretationButton;
export const OriasInterpretationLantern = OriasInterpretationButton;
