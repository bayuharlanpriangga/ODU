import {
  TAG_SIZE_SPECS,
  TagInlineContent,
  TagInteractiveShell,
  resolveTagPalette,
  useOriasSize,
  type OriasTagBaseProps,
} from './shared';

/**
 * OriasCharmTag — Enchanted Pointed Hang-Tag with Sculpted Eyelet Rivet & 3D Crystal Plinth
 */
export function OriasCharmTag({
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

  const charmEyelet = (
    <span
      aria-hidden="true"
      className={`relative shrink-0 inline-flex items-center justify-center rounded-full ${sz.eyelet}`}
      style={{
        backgroundColor: dot ? palette.dot : palette.eyeletHoleBg,
        border: `1.5px solid ${dot ? (palette.isDark ? '#FFF7C2' : '#FFFFFF') : palette.eyeletRing}`,
        boxShadow: dot
          ? `0 0 0 1.5px ${palette.dot}44, inset 0 1px 1px rgba(255,255,255,0.65)`
          : palette.isDark
          ? '0 0 6px rgba(255,212,38,0.65)'
          : 'inset 0 1px 2px rgba(26,20,41,0.18)',
      }}
    >
      {(dot || palette.isDark) && (
        <span className="w-[3px] h-[3px] rounded-full bg-white/85 -translate-x-[0.5px] -translate-y-[0.5px]" />
      )}
    </span>
  );

  return (
    <TagInteractiveShell
      shape="charm"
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
        className="relative inline-flex items-center p-[1.75px]"
        style={{
          background: palette.borderBg,
          clipPath: sz.charmClip,
        }}
      >
        <span
          className={`relative overflow-hidden inline-flex items-center ${sz.height} ${sz.charmPad} ${sz.text}`}
          style={{
            background: palette.fillBg,
            color: palette.text,
            clipPath: sz.charmClip,
          }}
        >
          {/* Glossy Top Crystal Specular */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[44%]"
            style={{
              background: palette.isDark
                ? 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 100%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0) 100%)',
            }}
          />
          {isInteractive && <span aria-hidden="true" className="orias-tag-sheen" />}
          <TagInlineContent
            leading={charmEyelet}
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
