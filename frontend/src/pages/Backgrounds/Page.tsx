import { useState } from 'react';
import {
  ORIAS_BACKGROUND_CATALOG,
  OriasBackground,
  OriasButton,
  OriasMagicTabs,
  OriasPlaygroundCard,
  OriasTabPanel,
  OriasTabs,
  type OriasBackgroundIntensity,
  type OriasBackgroundStyle,
} from '@orias/ui';
import { CodeBlock } from '../../components/CodeBlock';

const BACKGROUND_STYLE_TABS: readonly {
  id: OriasBackgroundStyle;
  label: string;
}[] = ORIAS_BACKGROUND_CATALOG.map((item) => ({
  id: item.id,
  label: item.name,
}));

export function BackgroundsPage() {
  const [activeStyle, setActiveStyle] =
    useState<OriasBackgroundStyle>('starlight-mix');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [intensity, setIntensity] = useState<OriasBackgroundIntensity>('medium');
  const [fullscreen, setFullscreen] = useState(false);

  const activeIdx = Math.max(
    0,
    ORIAS_BACKGROUND_CATALOG.findIndex((item) => item.id === activeStyle)
  );
  const activeMeta = ORIAS_BACKGROUND_CATALOG[activeIdx] ?? ORIAS_BACKGROUND_CATALOG[0];
  const numberedTitle = `${String(activeIdx + 1).padStart(2, '0')}. ${activeMeta.name}`;

  const snippet = `import { OriasBackground } from '@bayuharlanpriangga/orias-ui';

export function CutePageSection() {
  return (
    <OriasBackground
      variant="${activeMeta.id}"
      intensity="${intensity}"
      className="min-h-screen"
    >
      {/* Konten halamanmu di sini */}
    </OriasBackground>
  );
}`;

  return (
    <div className="space-y-6" data-testid="backgrounds-page-root">
      {fullscreen && (
        <div className="fixed inset-0 z-50">
          <OriasBackground
            variant={activeMeta.id}
            intensity={intensity}
            className="w-full h-full flex items-center justify-center p-6"
          >
            <div className="text-center space-y-4 max-w-md rounded-[24px] bg-white/86 backdrop-blur-md border border-[#E2DAF8] px-7 py-6 shadow-[0_20px_48px_-16px_rgba(82,39,204,0.22)]">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A1429]">
                {activeMeta.name}
              </h2>
              <p className="text-sm text-[#585F76] leading-relaxed">
                {activeMeta.description}
              </p>
              <div className="pt-1 flex justify-center">
                <OriasButton
                  variant="primary"
                  size="md"
                  iconId="close"
                  onClick={() => setFullscreen(false)}
                >
                  <span>Tutup Layar Penuh</span>
                </OriasButton>
              </div>
            </div>
          </OriasBackground>
        </div>
      )}

      {/* Standalone Page-Level Magic Wand Category Tabs (8 Cute Static Wallpapers) */}
      <div
        data-testid="backgrounds-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={BACKGROUND_STYLE_TABS}
          value={activeStyle}
          defaultTabId="starlight-mix"
          ariaLabel="Sub-halaman style Background Orias"
          wandAriaLabelOpen="Sembunyikan tab style background"
          wandAriaLabelClosed="Tampilkan 8 wallpaper lucu Orias dengan tongkat sihir"
          wandTestId="backgrounds-magic-wand"
          tabsTestId="backgrounds-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveStyle(next);
          }}
        />
      </div>

      {/* Dedicated Cute Wallpaper Showcase View */}
      <OriasTabPanel panelKey={activeStyle} direction={direction}>
        <div
          className="space-y-10"
          data-testid={`backgrounds-subpage-${activeMeta.id}`}
        >
          <OriasPlaygroundCard
            title={numberedTitle}
            padding="none"
            testId={`bg-${activeMeta.id}-playground`}
            headerAction={
              <div className="flex flex-wrap items-center gap-2">
                <OriasTabs<OriasBackgroundIntensity>
                  ariaLabel="Intensitas pola background"
                  value={intensity}
                  onChange={(next) => setIntensity(next)}
                  size="xs"
                  tabs={[
                    { id: 'subtle', label: 'Halus' },
                    { id: 'medium', label: 'Sedang' },
                    { id: 'vivid', label: 'Kuat' },
                  ]}
                />
                <OriasButton
                  variant="ice"
                  size="sm"
                  iconId="spark-prism"
                  onClick={() => setFullscreen(true)}
                >
                  <span>Layar Penuh</span>
                </OriasButton>
              </div>
            }
          >
            <OriasBackground
              variant={activeMeta.id}
              intensity={intensity}
              className="aspect-[16/9] w-full min-h-[300px] max-h-[540px]"
              testId={`demo-bg-${activeMeta.id}`}
            />
          </OriasPlaygroundCard>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#1A1429]">
              Spesifikasi Kode {activeMeta.name}
            </h2>
            <CodeBlock
              tabs={[
                {
                  id: activeMeta.id,
                  label: activeMeta.name,
                  title: `OriasBackground — variant="${activeMeta.id}"`,
                  code: snippet,
                },
              ]}
            />
          </section>
        </div>
      </OriasTabPanel>
    </div>
  );
}
