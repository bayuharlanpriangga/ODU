import {
  TAG_SIZE_SPECS,
  TagInlineContent,
  TagInteractiveShell,
  resolveTagPalette,
  useOriasSize,
  type OriasTagBaseProps,
} from './shared';

/**
 * OriasJellyTag — Juicy 3D Candy-Crystal Capsule with Glossy Top Highlight & Chunky Plinth
 */
export function OriasJellyTag({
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
      shape="jelly"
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
        className="relative inline-flex items-center p-[2px] rounded-full"
        style={{ background: palette.borderBg }}
      >
        <span
          className={`relative overflow-hidden inline-flex items-center rounded-full ${sz.height} ${sz.jellyPad} ${sz.text}`}
          style={{
            background: palette.fillBg,
            color: palette.text,
          }}
        >
          {/* Glossy Top Candy Specular Pill */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[2px] left-2.5 right-2.5 h-[36%] rounded-full"
            style={{
              background: palette.isDark
                ? 'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 100%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.12) 100%)',
            }}
          />
          {isInteractive && <span aria-hidden="true" className="orias-tag-sheen" />}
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
    </TagInteractiveShell>
  );
}
