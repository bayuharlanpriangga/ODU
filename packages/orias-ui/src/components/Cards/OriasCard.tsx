import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export interface OriasCardBaseProps {
  selected?: boolean;
  interactive?: boolean;
  sparkle?: boolean;
  /** Optional size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  className?: string;
  children: ReactNode;
}

export type OriasCardProps =
  | (OriasCardBaseProps & { as?: 'article' | 'div' } & HTMLAttributes<HTMLElement>)
  | (OriasCardBaseProps & { as: 'button' } & ButtonHTMLAttributes<HTMLButtonElement>);

function TwinCornerSparkle({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="orias-card-sparkle pointer-events-none absolute top-3 right-3 z-10 inline-flex items-start gap-0.5"
    >
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2L8 0.5Z"
          fill={active ? '#FFD426' : '#E5B800'}
        />
      </svg>
      <svg
        width="7"
        height="7"
        viewBox="0 0 16 16"
        fill="none"
        className="mt-2.5 -ml-0.5"
      >
        <path
          d="M8 1L9.7 6.3L15 8L9.7 9.7L8 15L6.3 9.7L1 8L6.3 6.3L8 1Z"
          fill={active ? '#5227CC' : '#49A6F2'}
        />
      </svg>
    </span>
  );
}

export function OriasCard(props: OriasCardProps) {
  const {
    as = 'article',
    selected = false,
    interactive = true,
    sparkle = true,
    size: rawSize,
    className = '',
    children,
    ...rest
  } = props;
  const resolvedSize = useOriasSize(rawSize);

  const baseClasses = `orias-card-prism ${
    interactive ? 'orias-card-prism-interactive' : ''
  } ${selected ? 'orias-card-prism-active' : ''} ${className}`;

  if (as === 'button') {
    const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button
        type={buttonProps.type ?? 'button'}
        data-orias-card="prism"
        data-size={resolvedSize}
        data-selected={selected ? 'true' : 'false'}
        className={`${baseClasses} text-left cursor-pointer`}
        {...buttonProps}
      >
        {sparkle && <TwinCornerSparkle active={selected} />}
        {children}
      </button>
    );
  }

  if (as === 'div') {
    const divProps = rest as HTMLAttributes<HTMLDivElement>;
    return (
      <div
        data-orias-card="prism"
        data-size={resolvedSize}
        data-selected={selected ? 'true' : 'false'}
        className={baseClasses}
        {...divProps}
      >
        {sparkle && <TwinCornerSparkle active={selected} />}
        {children}
      </div>
    );
  }

  const articleProps = rest as HTMLAttributes<HTMLElement>;
  return (
    <article
      data-orias-card="prism"
      data-size={resolvedSize}
      data-selected={selected ? 'true' : 'false'}
      className={baseClasses}
      {...articleProps}
    >
      {sparkle && <TwinCornerSparkle active={selected} />}
      {children}
    </article>
  );
}
