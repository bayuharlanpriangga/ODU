import {
  TAG_SIZE_SPECS,
  TagInlineContent,
  TagInteractiveShell,
  resolveTagPalette,
  useOriasSize,
  type OriasTagBaseProps,
} from './shared';

/**
 * OriasBookmarkTag — Grimoire Swallowtail Bookmark Tab with Prism Spine
 */
export function OriasBookmarkTag({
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
      shape="bookmark"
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
        className="relative inline-flex items-center p-[1.75px] rounded-l-[10px]"
        style={{
          background: palette.borderBg,
          clipPath: sz.bookmarkClip,
        }}
      >
        <span
          className={`relative overflow-hidden inline-flex items-center rounded-l-[8.5px] ${sz.height} ${sz.bookmarkPad} ${sz.text}`}
          style={{
            background: palette.fillBg,
            color: palette.text,
            clipPath: sz.bookmarkClip,
          }}
        >
          {/* Left Prism Grimoire Spine Strip */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 bottom-0 w-[3.5px]"
            style={{
              background: palette.isDark
                ? 'linear-gradient(180deg, #FFD426 0%, #93D2FF 100%)'
                : palette.borderBg,
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[42%]"
            style={{
              background: palette.isDark
                ? 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0) 100%)',
            }}
          />
          {isInteractive && <span aria-hidden="true" className="orias-tag-sheen" />}
          <span className="relative z-10 inline-flex items-center gap-[inherit] pl-0.5 min-w-0">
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
