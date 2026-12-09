import {
  TAG_SIZE_SPECS,
  TagInlineContent,
  TagInteractiveShell,
  resolveTagPalette,
  useOriasSize,
  type OriasTagBaseProps,
} from './shared';

/**
 * OriasStampTag — Collectible Perforated Magic Postage Stamp with Dashed Inner Frame
 */
export function OriasStampTag({
  children,
  variant = 'prism',
  status = 'default',
  size: rawSize,
  iconId,
  dot = false,
  sparkle = false,
  selected = false,
  onClick,
  removable = false,
  onRemove,
  className = '',
  testId = 'orias-tag',
}: OriasTagBaseProps) {
  const size = useOriasSize(rawSize);
  const sz = TAG_SIZE_SPECS[size];
  const palette = resolveTagPalette(variant, status, selected);
  const isInteractive = Boolean(onClick);

  return (
    <TagInteractiveShell
      shape="stamp"
      palette={palette}
      sz={sz}
      selected={selected}
      sparkle={sparkle}
      onClick={onClick}
      removable={removable}
      className={className}
      testId={testId}
    >
      <span
        className="relative inline-flex items-center p-[1.75px] rounded-[9px]"
        style={{ background: palette.borderBg }}
      >
        <span
          className={`relative overflow-hidden inline-flex items-center rounded-[7.5px] ${sz.height} ${sz.stampPad} ${sz.text}`}
          style={{
            background: palette.fillBg,
            color: palette.text,
          }}
        >
          {/* Inner Perforated Stamp Dashed Frame */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[2.5px] rounded-[5.5px] border border-dashed"
            style={{ borderColor: palette.dashColor }}
          />
          {/* Left & Right Tiny Postal Punch Semi-Notches */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[4px] top-1/2 -translate-y-1/2 w-[7px] h-[7px] rounded-full bg-white"
            style={{ boxShadow: `inset -1px 0 0 ${palette.eyeletRing}` }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[4px] top-1/2 -translate-y-1/2 w-[7px] h-[7px] rounded-full bg-white"
            style={{ boxShadow: `inset 1px 0 0 ${palette.eyeletRing}` }}
          />
          {isInteractive && <span aria-hidden="true" className="orias-tag-sheen" />}
          <span className="relative z-10 inline-flex items-center gap-[inherit] px-0.5 min-w-0">
            <TagInlineContent
              dot={dot}
              iconId={iconId}
              removable={removable}
              onRemove={onRemove}
              sz={sz}
              palette={palette}
              testId={testId}
            >
              {children}
            </TagInlineContent>
          </span>
        </span>
      </span>
    </TagInteractiveShell>
  );
}
