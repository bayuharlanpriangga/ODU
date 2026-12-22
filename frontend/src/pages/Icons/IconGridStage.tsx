import { useEffect, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasSvgIcon,
  type IconStyleVariant,
  type OriasIconMeta,
} from '@orias/ui';

const PREVIEW_SIZES: readonly number[] = [20, 32, 44];

const VARIANT_OPTIONS: readonly { id: IconStyleVariant; label: string }[] = [
  { id: 'duotone-purple', label: 'Orias Clay' },
  { id: 'duotone-ice', label: 'Ice' },
  { id: 'citrine-accent', label: 'Citrine' },
  { id: 'mono', label: 'Mono' },
];

const TILE_BASE =
  'group relative overflow-hidden p-3.5 rounded-[16px] text-left transition-all duration-200 flex flex-col items-center justify-center gap-2.5 cursor-pointer';
const TILE_ACTIVE = 'orias-card-prism orias-card-prism-active -translate-y-0.5';
const TILE_IDLE =
  'bg-white border border-[#DCE5F5] shadow-[0_2.5px_0_rgba(212,219,230,0.68)] hover:-translate-y-0.5 hover:border-[#93D2FF] hover:shadow-[0_4px_0_rgba(147,210,255,0.6),0_12px_20px_-12px_rgba(82,39,204,0.2)] active:translate-y-0';

function buildIconSnippet(
  icon: OriasIconMeta,
  size: number,
  variant: IconStyleVariant
): string {
  const variantProp =
    variant !== 'duotone-purple' ? `\n        variant="${variant}"` : '';

  return `import { useState } from 'react';
import { OriasSvgIcon } from '@bayuharlanpriangga/orias-ui';

// ${icon.name} — Orias Tactile Clay 3D (${icon.motionNote})
export function ${icon.name}Button() {
  const [active, setActive] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setActive((v) => !v)}
      className="inline-flex items-center justify-center p-2 rounded-[12px] cursor-pointer"
    >
      <OriasSvgIcon
        id="${icon.id}"
        size={${size}}${variantProp}
        active={active}
      />
    </button>
  );
}`;
}

export interface IconGridStageProps {
  title: string;
  icons: readonly OriasIconMeta[];
  searchQuery?: string;
  onResetSearch?: () => void;
  testId: string;
}

export function IconGridStage({
  title,
  icons,
  searchQuery = '',
  onResetSearch,
  testId,
}: IconGridStageProps) {
  const [size, setSize] = useState<number>(32);
  const [variant, setVariant] = useState<IconStyleVariant>('duotone-purple');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [codeIconId, setCodeIconId] = useState<string>(icons[0]?.id ?? 'home');
  const [playKeys, setPlayKeys] = useState<Record<string, number>>({});

  useEffect(() => {
    if (icons.length > 0 && !icons.some((item) => item.id === codeIconId)) {
      setCodeIconId(icons[0].id);
    }
    if (activeId && !icons.some((item) => item.id === activeId)) {
      setActiveId(null);
    }
  }, [icons, codeIconId, activeId]);

  const codeIcon = icons.find((i) => i.id === codeIconId) ?? icons[0];

  const handleTileClick = (icon: OriasIconMeta) => {
    setCodeIconId(icon.id);
    setActiveId((prev) => (prev === icon.id ? null : icon.id));
    setPlayKeys((prev) => ({ ...prev, [icon.id]: (prev[icon.id] ?? 0) + 1 }));
  };

  return (
    <div className="space-y-8" data-testid={testId}>
      <OriasPlaygroundCard
        title={title}
        padding="lg"
        testId={`${testId}-card`}
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE5F5] px-1 py-0.5">
              {VARIANT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVariant(opt.id)}
                  className={`h-6 px-2.5 rounded-full text-[10.5px] font-bold transition-all cursor-pointer ${
                    variant === opt.id
                      ? 'bg-[#5227CC] text-white'
                      : 'text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE5F5] px-1 py-0.5">
              {PREVIEW_SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSize(sz)}
                  className={`h-6 px-2 rounded-full font-mono text-[10.5px] font-bold transition-all cursor-pointer ${
                    size === sz
                      ? 'bg-[#5227CC] text-white'
                      : 'text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {sz}px
                </button>
              ))}
            </div>
          </div>
        }
      >
        {icons.length === 0 ? (
          <div className="p-8 bg-white border border-[#DCE5F5] rounded-[16px] text-center space-y-3">
            <p className="text-sm font-semibold text-[#1A1429]">
              Tidak ditemukan ikon untuk &quot;{searchQuery}&quot;
            </p>
            {onResetSearch && (
              <OriasButton variant="primary" size="sm" onClick={onResetSearch}>
                <span>Reset Pencarian</span>
              </OriasButton>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            <div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
              data-testid={`${testId}-grid`}
            >
              {icons.map((icon) => {
                const isActive = activeId === icon.id;
                const playKey = playKeys[icon.id] ?? 0;

                return (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => handleTileClick(icon)}
                    data-testid={`icon-tile-${icon.id}`}
                    aria-pressed={isActive}
                    className={`${TILE_BASE} ${isActive ? TILE_ACTIVE : TILE_IDLE}`}
                  >
                    <div className="h-14 flex items-center justify-center">
                      <OriasSvgIcon
                        id={icon.id}
                        size={size}
                        variant={variant}
                        appearance="tactile-clay"
                        active={isActive}
                        playKey={playKey}
                      />
                    </div>
                    <p className="text-xs font-bold text-[#1A1429] truncate w-full text-center">
                      {icon.label}
                    </p>
                  </button>
                );
              })}
            </div>

            {codeIcon && (
              <div className="rounded-[18px] bg-white border border-[#DCE5F5] p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-16 h-16 rounded-[16px] orias-draft-grid bg-[#FAFBFD] border border-[#DCE5F5] flex items-center justify-center">
                        <OriasSvgIcon
                          id={codeIcon.id}
                          size={48}
                          variant={variant}
                          active={false}
                        />
                      </div>
                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#5227CC]">
                        Idle
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setPlayKeys((prev) => ({
                          ...prev,
                          [codeIcon.id]: (prev[codeIcon.id] ?? 0) + 1,
                        }))
                      }
                      title="Klik untuk memutar ulang animasi aktif"
                      className="flex flex-col items-center gap-1 cursor-pointer group"
                    >
                      <div className="w-16 h-16 rounded-[16px] orias-draft-grid bg-[#F4F9FF] border border-[#93D2FF] flex items-center justify-center group-hover:border-[#5227CC] transition-colors">
                        <OriasSvgIcon
                          id={codeIcon.id}
                          size={48}
                          variant={variant}
                          active
                          playKey={playKeys[codeIcon.id] ?? 0}
                        />
                      </div>
                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#0A66C2]">
                        Active
                      </span>
                    </button>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-extrabold text-[#1A1429] truncate">
                        {codeIcon.label}
                      </h3>
                      <span className="font-mono text-[10.5px] font-semibold text-[#5227CC] bg-[#F3EEFF] px-2 py-0.5 rounded-full shrink-0">
                        {codeIcon.id}
                      </span>
                    </div>
                    <p className="text-xs text-[#545A6E] mt-0.5">{codeIcon.usage}</p>
                    <p className="text-[11px] text-[#7A6A9E] mt-0.5">{codeIcon.motionNote}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </OriasPlaygroundCard>

      {codeIcon && (
        <section className="space-y-3" data-testid={`${testId}-code`}>
          <h2 className="font-display text-xl font-bold text-[#1A1429]">
            Spesifikasi Kode {codeIcon.label}
          </h2>
          <CodeBlock
            tabs={[
              {
                id: 'tactile-clay',
                label: 'Tactile Clay 3D',
                title: `${codeIcon.name}.tsx — Orias Tactile Clay 3D`,
                code: buildIconSnippet(codeIcon, size, variant),
              },
            ]}
          />
        </section>
      )}
    </div>
  );
}
