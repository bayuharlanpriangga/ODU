import { useState, type ReactNode } from 'react';
import { OriasAvatarFrame } from '../Skins/AvatarBorder/OriasAvatarFrame';
import type { OriasAvatarFrameId } from '../../lib/catalogs/Skins/avatarFrames';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type OriasAvatarShape = 'circle' | 'squircle';
export type OriasAvatarStatus = 'online' | 'busy' | 'away' | 'offline';

export interface OriasAvatarProps {
  /** Optional image URL */
  src?: string;
  /** Accessible alt text (falls back to `name`) */
  alt?: string;
  /** Person or workspace name (auto-generates crisp 2-letter initials when no image) */
  name?: string;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasAvatarSize | 'auto';
  /** Circle or playful Orias crystal squircle (default `'circle'`) */
  shape?: OriasAvatarShape;
  /** Optional live presence dot */
  status?: OriasAvatarStatus;
  /** Wrap avatar in the iconic 4-color Orias Prism halo ring (default false) */
  ring?: boolean;
  /** Optional decorative Orias SVG avatar border/frame asset (e.g. `'crystal-crown'`, `'neko-crystal'`) */
  frame?: OriasAvatarFrameId | 'none';
  /** Animate the decorative avatar frame (default true) */
  frameAnimated?: boolean;
  /** Show a tiny twinkling Citrine star crest on the top-right corner (default false) */
  sparkle?: boolean;
  /** Optional click handler */
  onClick?: () => void;
  className?: string;
  testId?: string;
}

export interface OriasAvatarGroupItem {
  id: string;
  name: string;
  src?: string;
  status?: OriasAvatarStatus;
  ring?: boolean;
  frame?: OriasAvatarFrameId | 'none';
}

export interface OriasAvatarGroupProps {
  items: readonly OriasAvatarGroupItem[];
  /** Maximum avatars shown before displaying a `+N` overflow badge (default 4) */
  max?: number;
  size?: OriasAvatarSize;
  shape?: OriasAvatarShape;
  className?: string;
  testId?: string;
}

const SIZE_SPEC: Record<
  OriasAvatarSize,
  { box: string; text: string; dot: string; star: number; overlap: string }
> = {
  xs: { box: 'w-7 h-7', text: 'text-[10px]', dot: 'w-2 h-2', star: 9, overlap: '-ml-2' },
  sm: { box: 'w-9 h-9', text: 'text-xs', dot: 'w-2.5 h-2.5', star: 11, overlap: '-ml-2.5' },
  md: { box: 'w-11 h-11', text: 'text-sm', dot: 'w-3 h-3', star: 12, overlap: '-ml-3' },
  lg: { box: 'w-14 h-14', text: 'text-base', dot: 'w-3.5 h-3.5', star: 14, overlap: '-ml-3.5' },
  xl: { box: 'w-20 h-20', text: 'text-xl', dot: 'w-4 h-4', star: 16, overlap: '-ml-4' },
  '2xl': { box: 'w-24 h-24', text: 'text-2xl', dot: 'w-4 h-4', star: 18, overlap: '-ml-5' },
};

const STATUS_DOT_COLOR: Record<OriasAvatarStatus, string> = {
  online: 'bg-[#10B981]',
  busy: 'bg-[#E53E6A]',
  away: 'bg-[#F59E0B]',
  offline: 'bg-[#94A3B8]',
};

const ORIAS_INITIAL_GRADIENTS = [
  'from-[#EFEAFE] via-[#DDD2FE] to-[#C8B7FF] text-[#431BA8]',
  'from-[#E6F4FF] via-[#C6E6FF] to-[#93D2FF] text-[#0A549E]',
  'from-[#FFF8D6] via-[#FFEC99] to-[#FFE066] text-[#7A5300]',
  'from-[#F2EEFF] via-[#E3F3FF] to-[#FFF6CE] text-[#5227CC]',
] as const;

export function getAvatarInitials(name?: string): string {
  if (!name?.trim()) return '✦';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function hashNameIndex(name?: string): number {
  if (!name) return 0;
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) sum += name.charCodeAt(i);
  return sum % ORIAS_INITIAL_GRADIENTS.length;
}

/**
 * OriasAvatar — Magical & Playful Profile Avatar with Prism Halo Ring,
 * Crystal Squircle Option, Presence Dot, Star Crest, and Automatic Initials Fallback.
 */
export function OriasAvatar({
  src,
  alt,
  name,
  size: rawSize,
  shape = 'circle',
  status,
  ring = false,
  frame,
  frameAnimated = true,
  sparkle = false,
  onClick,
  className = '',
  testId = 'orias-avatar',
}: OriasAvatarProps) {
  const isCustomAvatarSize =
    rawSize === 'xs' || rawSize === 'xl' || rawSize === '2xl';
  const baseSize = useOriasSize(
    isCustomAvatarSize ? undefined : (rawSize as OriasGlobalSize | undefined)
  );
  const size: OriasAvatarSize = isCustomAvatarSize ? rawSize : baseSize;
  const [imgError, setImgError] = useState(false);
  const spec = SIZE_SPEC[size];
  const hasFrame = Boolean(frame && frame !== 'none');
  const effectiveRing = ring && !hasFrame;
  const radius = shape === 'squircle' && !hasFrame ? 'rounded-[30%]' : 'rounded-full';
  const showImage = Boolean(src && !imgError);
  const initials = getAvatarInitials(name);
  const gradClass = ORIAS_INITIAL_GRADIENTS[hashNameIndex(name)];

  const Wrapper = onClick ? 'button' : 'span';

  const coreBadge: ReactNode = (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${spec.box} ${radius} ${
        effectiveRing
          ? 'p-[2.5px] bg-gradient-to-tr from-[#5227CC] via-[#49A6F2] to-[#FFD426] shadow-[0_6px_14px_-8px_rgba(82,39,204,0.45)]'
          : hasFrame
            ? 'bg-white shadow-[0_6px_16px_-8px_rgba(82,39,204,0.32)]'
            : 'border border-[#D4DBE6] bg-white shadow-[0_3px_10px_-6px_rgba(26,20,41,0.18)]'
      }`}
    >
      <span
        className={`w-full h-full overflow-hidden inline-flex items-center justify-center font-display font-extrabold tracking-tight ${radius} ${
          effectiveRing ? 'ring-[2px] ring-white' : ''
        } ${showImage ? 'bg-white' : `bg-gradient-to-br ${gradClass}`}`}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt ?? name ?? 'Avatar'}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className={spec.text}>{initials}</span>
        )}
      </span>

      {/* Optional Decorative Orias SVG Avatar Border */}
      {hasFrame && frame && frame !== 'none' && (
        <OriasAvatarFrame
          frame={frame}
          animated={frameAnimated}
          className="pointer-events-none select-none absolute -inset-[24%] w-[148%] h-[148%] z-10 overflow-visible"
          testId={`${testId}-frame`}
        />
      )}

      {/* Optional Live Presence Dot */}
      {status && (
        <span
          aria-label={`Status: ${status}`}
          className={`absolute -bottom-0.5 -right-0.5 z-20 rounded-full ring-2 ring-white ${spec.dot} ${STATUS_DOT_COLOR[status]}`}
        />
      )}

      {/* Optional Twinkling Citrine Star Crest (suppressed if custom frame already decorates the rim) */}
      {sparkle && !hasFrame && (
        <svg
          width={spec.star}
          height={spec.star}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="absolute -top-1 -right-1 z-20 drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.55)]"
        >
          <path
            d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      data-testid={testId}
      className={`inline-flex items-center justify-center transition-transform duration-200 ${
        onClick
          ? 'cursor-pointer hover:-translate-y-0.5 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] rounded-full'
          : ''
      } ${className}`}
    >
      {coreBadge}
    </Wrapper>
  );
}

/**
 * OriasAvatarGroup — Stacked Overlapping Avatars with Playful Fan-Out Hover & `+N` Overflow Badge
 */
export function OriasAvatarGroup({
  items,
  max = 4,
  size = 'md',
  shape = 'circle',
  className = '',
  testId = 'orias-avatar-group',
}: OriasAvatarGroupProps) {
  const visible = items.slice(0, Math.max(1, max));
  const overflow = Math.max(0, items.length - visible.length);
  const spec = SIZE_SPEC[size];
  const radius = shape === 'squircle' ? 'rounded-[30%]' : 'rounded-full';

  return (
    <div
      data-testid={testId}
      className={`orias-avatar-group inline-flex items-center ${className}`}
    >
      {visible.map((item) => (
        <div
          key={item.id}
          title={item.name}
          className={`orias-avatar-stack-item transition-[margin,transform] duration-200 hover:z-10 hover:-translate-y-1 ${spec.overlap}`}
        >
          <OriasAvatar
            src={item.src}
            name={item.name}
            status={item.status}
            ring={item.ring}
            frame={item.frame}
            size={size}
            shape={shape}
            className="ring-2 ring-white rounded-full"
          />
        </div>
      ))}

      {overflow > 0 && (
        <span
          data-testid={`${testId}-overflow`}
          className={`orias-avatar-stack-item inline-flex items-center justify-center font-mono font-extrabold text-white ring-2 ring-white bg-gradient-to-br from-[#5227CC] to-[#49A6F2] shadow-xs transition-[margin] duration-200 ${spec.box} ${spec.text} ${radius} ${spec.overlap}`}
        >
          +{overflow}
        </span>
      )}
    </div>
  );
}
