import type { CSSProperties } from 'react';

export type OriasSkeletonVariant = 'text' | 'rect' | 'circle' | 'pill' | 'card';
export type OriasSkeletonPreset = 'article' | 'product' | 'profile' | 'table-row' | 'metric';

export interface OriasSkeletonProps {
  /** Shape variant (default `'rect'`) */
  variant?: OriasSkeletonVariant;
  /** Number of stacked lines when `variant="text"` (default 1) */
  lines?: number;
  /** Custom width (CSS length or px number) */
  width?: number | string;
  /** Custom height (CSS length or px number) */
  height?: number | string;
  /** Enable sweeping Orias Prism starlight wave animation (default true) */
  animated?: boolean;
  /** Show subtle twinkling Citrine sparkle accent on circle/card blocks (default false) */
  sparkle?: boolean;
  className?: string;
  testId?: string;
}

export interface OriasSkeletonCardProps {
  /** Pre-composed Orias layout preset */
  preset?: OriasSkeletonPreset;
  /** Enable sweeping starlight shimmer (default true) */
  animated?: boolean;
  className?: string;
  testId?: string;
}

function toCssLength(value?: number | string): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === 'number' ? `${value}px` : value;
}

function SkeletonStar({ className = '' }: { className?: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`orias-bc-twinkle pointer-events-none ${className}`}
    >
      <path
        d="M8 0.8L9.85 6.15L15.2 8L9.85 9.85L8 15.2L6.15 9.85L0.8 8L6.15 6.15L8 0.8Z"
        fill="#FFD426"
        stroke="#5227CC"
        strokeWidth="0.65"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * OriasSkeleton — Luminous Pearlescent Starlight Loading Placeholder
 * Replaces dull gray boxes with a gentle iridescent Orias 4-color crystal wave.
 */
export function OriasSkeleton({
  variant = 'rect',
  lines = 1,
  width,
  height,
  animated = true,
  sparkle = false,
  className = '',
  testId = 'orias-skeleton',
}: OriasSkeletonProps) {
  const shimmerClass = animated ? 'orias-skeleton-prism' : 'bg-[#EDF1FA]';

  if (variant === 'text' && lines > 1) {
    return (
      <div
        role="status"
        aria-label="Memuat konten"
        data-testid={testId}
        className={`space-y-2.5 w-full ${className}`}
      >
        {Array.from({ length: lines }).map((_, idx) => {
          const isLast = idx === lines - 1;
          return (
            <span
              key={idx}
              className={`block h-3.5 rounded-full border border-white/80 ${shimmerClass}`}
              style={{
                width: isLast ? '68%' : toCssLength(width) ?? '100%',
                height: toCssLength(height),
              }}
            />
          );
        })}
      </div>
    );
  }

  const shapeClass =
    variant === 'circle'
      ? 'rounded-full'
      : variant === 'pill' || variant === 'text'
      ? 'rounded-full'
      : variant === 'card'
      ? 'rounded-[20px]'
      : 'rounded-[12px]';

  const defaultStyle: CSSProperties = {
    width:
      toCssLength(width) ??
      (variant === 'circle' ? '44px' : variant === 'pill' ? '96px' : '100%'),
    height:
      toCssLength(height) ??
      (variant === 'circle'
        ? '44px'
        : variant === 'text'
        ? '14px'
        : variant === 'pill'
        ? '28px'
        : variant === 'card'
        ? '148px'
        : '48px'),
  };

  return (
    <span
      role="status"
      aria-label="Memuat konten"
      data-testid={testId}
      style={defaultStyle}
      className={`relative inline-block overflow-hidden border border-[#E2E9F7] ${shapeClass} ${shimmerClass} ${className}`}
    >
      {sparkle && (
        <SkeletonStar className="absolute top-2.5 right-2.5 opacity-85" />
      )}
    </span>
  );
}

/**
 * OriasSkeletonCard — Ready-made Skeleton Composed Presets for Common App Layouts
 */
export function OriasSkeletonCard({
  preset = 'article',
  animated = true,
  className = '',
  testId = 'orias-skeleton-card',
}: OriasSkeletonCardProps) {
  if (preset === 'profile') {
    return (
      <div
        data-testid={testId}
        className={`rounded-[20px] border border-[#DDE5F4] bg-white/95 p-4 flex items-center gap-3.5 shadow-[0_8px_24px_-18px_rgba(82,39,204,0.2)] ${className}`}
      >
        <OriasSkeleton variant="circle" width={48} height={48} animated={animated} sparkle />
        <div className="flex-1 min-w-0 space-y-2">
          <OriasSkeleton variant="text" width="52%" height={14} animated={animated} />
          <OriasSkeleton variant="text" width="76%" height={11} animated={animated} />
        </div>
        <OriasSkeleton variant="pill" width={72} height={28} animated={animated} />
      </div>
    );
  }

  if (preset === 'metric') {
    return (
      <div
        data-testid={testId}
        className={`rounded-[20px] border border-[#DDE5F4] bg-white/95 p-4 space-y-3 shadow-[0_8px_24px_-18px_rgba(82,39,204,0.2)] ${className}`}
      >
        <div className="flex items-center justify-between gap-2">
          <OriasSkeleton variant="pill" width={88} height={20} animated={animated} />
          <OriasSkeleton variant="circle" width={28} height={28} animated={animated} />
        </div>
        <OriasSkeleton variant="rect" width="58%" height={30} animated={animated} />
        <OriasSkeleton variant="text" width="84%" height={11} animated={animated} />
      </div>
    );
  }

  if (preset === 'table-row') {
    return (
      <div
        data-testid={testId}
        className={`rounded-[16px] border border-[#E2E8F5] bg-white/95 px-4 py-3 flex items-center gap-4 ${className}`}
      >
        <OriasSkeleton variant="circle" width={34} height={34} animated={animated} />
        <div className="flex-1 grid grid-cols-3 gap-3 items-center">
          <OriasSkeleton variant="text" width="78%" height={12} animated={animated} />
          <OriasSkeleton variant="pill" width={74} height={22} animated={animated} />
          <OriasSkeleton variant="text" width="60%" height={12} animated={animated} />
        </div>
      </div>
    );
  }

  if (preset === 'product') {
    return (
      <div
        data-testid={testId}
        className={`rounded-[22px] border border-[#DDE5F4] bg-white/95 p-3.5 space-y-3.5 shadow-[0_10px_28px_-18px_rgba(82,39,204,0.22)] ${className}`}
      >
        <OriasSkeleton variant="card" height={152} animated={animated} sparkle />
        <div className="space-y-2 px-1">
          <div className="flex items-center justify-between gap-2">
            <OriasSkeleton variant="pill" width={68} height={20} animated={animated} />
            <OriasSkeleton variant="pill" width={46} height={20} animated={animated} />
          </div>
          <OriasSkeleton variant="text" width="86%" height={15} animated={animated} />
          <OriasSkeleton variant="text" width="54%" height={12} animated={animated} />
        </div>
        <div className="pt-1 flex items-center justify-between gap-3 px-1">
          <OriasSkeleton variant="rect" width={92} height={22} animated={animated} />
          <OriasSkeleton variant="pill" width={88} height={32} animated={animated} />
        </div>
      </div>
    );
  }

  // Default: 'article'
  return (
    <div
      data-testid={testId}
      className={`rounded-[22px] border border-[#DDE5F4] bg-white/95 p-5 space-y-4 shadow-[0_10px_28px_-18px_rgba(82,39,204,0.22)] ${className}`}
    >
      <div className="flex items-center gap-2">
        <OriasSkeleton variant="pill" width={96} height={22} animated={animated} />
        <OriasSkeleton variant="text" width={80} height={11} animated={animated} />
      </div>
      <OriasSkeleton variant="rect" width="78%" height={22} animated={animated} />
      <OriasSkeleton variant="text" lines={3} animated={animated} />
      <div className="pt-2 flex items-center gap-3">
        <OriasSkeleton variant="circle" width={30} height={30} animated={animated} />
        <OriasSkeleton variant="text" width={128} height={12} animated={animated} />
      </div>
    </div>
  );
}
