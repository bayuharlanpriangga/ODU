import { type ReactNode } from 'react';

export type OriasPlaygroundStageTone = 'silver' | 'ice' | 'ink';

export interface OriasPlaygroundCardProps {
  /** Optional mono eyebrow label above the title */
  eyebrow?: string;
  /** Section / playground heading */
  title?: ReactNode;
  /** Short plain-language description beneath the title */
  description?: ReactNode;
  /** Right-aligned header control or status slot (e.g. tabs, counter, replay button) */
  headerAction?: ReactNode;
  /** Optional full-width toolbar row inside the header beneath title/description */
  toolbar?: ReactNode;
  /** Stage background surface palette */
  stageTone?: OriasPlaygroundStageTone;
  /** Show the signature Orias architectural drafting grid in the stage (default true) */
  grid?: boolean;
  /** Inner stage padding preset */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Allow popovers / overflow inside the card without clipping (default false) */
  overflowVisible?: boolean;
  /** Optional footer bar below the drafting grid stage */
  footer?: ReactNode;
  /** Heading level used when title is provided (default 'h2') */
  headingAs?: 'h2' | 'h3';
  /** Extra classes on the outer crystal shell */
  className?: string;
  /** Extra classes on the white header rail */
  headerClassName?: string;
  /** Extra classes on the grid stage body */
  bodyClassName?: string;
  /** Optional section id for anchor navigation */
  id?: string;
  /** Optional data-testid attribute */
  testId?: string;
  /** Playground content rendered inside the Orias drafting grid stage */
  children: ReactNode;
}

const PADDING_MAP: Record<NonNullable<OriasPlaygroundCardProps['padding']>, string> = {
  none: '',
  sm: 'p-4 sm:p-5',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export function OriasPlaygroundCard({
  eyebrow,
  title,
  description,
  headerAction,
  toolbar,
  stageTone = 'silver',
  grid = true,
  padding = 'md',
  overflowVisible = false,
  footer,
  headingAs = 'h2',
  className = '',
  headerClassName = '',
  bodyClassName = '',
  id,
  testId,
  children,
}: OriasPlaygroundCardProps) {
  const hasHeader = Boolean(eyebrow || title || description || headerAction || toolbar);
  const HeadingTag = headingAs;

  const stageSurfaceClass =
    stageTone === 'ice'
      ? grid
        ? 'orias-playground-stage-ice'
        : 'bg-[#E5F4FF]'
      : stageTone === 'ink'
      ? grid
        ? 'orias-playground-stage-ink'
        : 'bg-[#1A1429]'
      : grid
      ? 'orias-playground-stage'
      : 'bg-[#F4F5F8]';

  return (
    <section
      id={id}
      data-testid={testId}
      data-orias-playground="true"
      data-stage-tone={stageTone}
      data-stage-grid={grid ? 'true' : 'false'}
      className={`orias-playground-card flex flex-col ${
        overflowVisible ? 'overflow-visible' : 'overflow-hidden'
      } ${className}`}
    >
      {hasHeader && (
        <div
          className={`px-5 sm:px-6 py-4 bg-white/95 border-b border-[#E5EAF3] ${
            overflowVisible ? 'rounded-t-[16px]' : ''
          } ${headerClassName}`}
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="w-full md:min-w-0 md:flex-1">
              {eyebrow && (
                <p className="font-mono text-[11px] font-semibold text-[#5227CC] mb-0.5">
                  {eyebrow}
                </p>
              )}
              {title && (
                <HeadingTag
                  className={`font-display ${
                    headingAs === 'h3' ? 'text-base' : 'text-base sm:text-lg'
                  } font-bold text-[#1A1429]`}
                >
                  {title}
                </HeadingTag>
              )}
              {description && (
                <p className="text-xs text-[#545A6E] mt-0.5 leading-relaxed">
                  {description}
                </p>
              )}
            </div>

            {headerAction && (
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto md:justify-end md:shrink-0 max-w-full">
                {headerAction}
              </div>
            )}
          </div>

          {toolbar && (
            <div className="mt-3 pt-3 border-t border-[#EEF2F8] flex flex-wrap items-center gap-2.5">
              {toolbar}
            </div>
          )}
        </div>
      )}

      <div
        className={`flex-1 ${stageSurfaceClass} ${PADDING_MAP[padding]} ${
          overflowVisible && !footer ? 'rounded-b-[16px]' : ''
        } ${bodyClassName}`}
      >
        {children}
      </div>

      {footer && (
        <div
          className={`px-5 sm:px-6 py-3 bg-white/92 border-t border-[#E5EAF3] text-xs text-[#545A6E] ${
            overflowVisible ? 'rounded-b-[16px]' : ''
          }`}
        >
          {footer}
        </div>
      )}
    </section>
  );
}
