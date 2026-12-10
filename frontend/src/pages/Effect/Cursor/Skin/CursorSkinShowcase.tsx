import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  CURSOR_SKIN_MODULES,
  OriasButton,
  OriasCursorSkin,
  OriasPlaygroundCard,
  OriasSlider,
  OriasTabs,
  useOriasExperience,
  type OriasCursorSkinStyle,
} from '@orias/ui';

type CursorScalePreset = '0.85' | '1' | '1.2';

export interface CursorSkinShowcaseProps {
  variant: OriasCursorSkinStyle;
  title: string;
  tagline: string;
  description: string;
}

export function CursorSkinShowcase({
  variant,
  title,
  tagline,
  description,
}: CursorSkinShowcaseProps) {
  const [scalePreset, setScalePreset] = useState<CursorScalePreset>('1');
  const [darkStage, setDarkStage] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [dragLevel, setDragLevel] = useState(55);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.cursorSkin === variant;
  const numericScale = Number(scalePreset);
  const skinModule = CURSOR_SKIN_MODULES[variant];

  const codeSnippet = `import { OriasCursorSkin } from '@bayuharlanpriangga/orias-ui';

export function AppWithCursorSkin() {
  return <OriasCursorSkin variant="${variant}" scale={${scalePreset}} />;
}`;

  return (
    <div className="space-y-10" data-testid={`efek-cursor-skin-${variant}`}>
      <OriasPlaygroundCard
        title={title}
        padding="lg"
        testId={`efek-cursor-skin-${variant}-playground`}
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<CursorScalePreset>
              ariaLabel="Ukuran kursor"
              value={scalePreset}
              onChange={setScalePreset}
              size="xs"
              tabs={[
                { id: '0.85', label: 'SM' },
                { id: '1', label: 'MD' },
                { id: '1.2', label: 'LG' },
              ]}
            />
            <OriasButton
              variant="outline"
              size="sm"
              onClick={() => setDarkStage((d) => !d)}
              className="!h-8 !px-3"
            >
              <span>{darkStage ? '☾ Gelap' : '☀ Terang'}</span>
            </OriasButton>
            {exp && (
              <OriasButton
                variant={isGlobalActive ? 'citrine' : 'primary'}
                size="sm"
                iconId="wand"
                onClick={() => exp.setCursorSkin(isGlobalActive ? 'none' : variant)}
                className="!h-8 !px-3"
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦' : 'Pasang di Web'}</span>
              </OriasButton>
            )}
          </div>
        }
      >
        <div className="space-y-4">
          <OriasCursorSkin
            scope="container"
            variant={variant}
            scale={numericScale}
            enabled={!isGlobalActive}
            className={`min-h-[300px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 py-8 gap-4 select-none transition-colors ${
              darkStage
                ? 'border-[#7C5AF0]/65 bg-gradient-to-br from-[#1C1438] via-[#151128] to-[#0F2140] text-white'
                : 'border-[#B8CEF2] bg-gradient-to-br from-[#FFFFFF] via-[#F9F7FF] to-[#EEF7FF] text-[#1A1429]'
            }`}
            testId={`demo-cursor-skin-${variant}`}
          >
            {/* Specimen Preview */}
            <div
              className={`w-16 h-16 rounded-[18px] border flex items-center justify-center shadow-xs ${
                darkStage ? 'bg-white/10 border-white/20' : 'bg-white border-[#DFD6FC]'
              }`}
            >
              {skinModule.render({
                hovering: false,
                pressed: false,
                dragging: false,
                dragTilt: 0,
                clickBurst: 0,
                scale: 1.1,
              })}
            </div>

            <div className="space-y-1 max-w-md">
              <p className="font-display text-lg font-extrabold">{tagline}</p>
              <p className={`text-xs leading-relaxed ${darkStage ? 'text-[#CBD5E1]' : 'text-[#545A6E]'}`}>
                {description}
              </p>
            </div>

            {/* Interactive Hover/Click & Drag Targets */}
            <div className="w-full max-w-sm space-y-4 pt-1">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <OriasButton
                  variant="primary"
                  size="sm"
                  onClick={() => setClickCount((c) => c + 1)}
                >
                  <span>Uji Hover &amp; Klik {clickCount > 0 ? `· ${clickCount}x` : ''}</span>
                </OriasButton>
                <OriasButton
                  variant="outline"
                  size="sm"
                  onClick={() => setClickCount(0)}
                >
                  <span>Reset</span>
                </OriasButton>
              </div>

              <div className="rounded-[14px] border border-[#DCE5F7] bg-white/90 px-4 py-2.5 text-left">
                <OriasSlider
                  label="Seret untuk Uji Gaya Drag"
                  value={dragLevel}
                  min={0}
                  max={100}
                  size="sm"
                  tone="prism"
                  formatValue={(v) => `${v}%`}
                  onChange={setDragLevel}
                />
              </div>
            </div>
          </OriasCursorSkin>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode {title.replace(/^\d+\.\s*/, '')}
        </h2>
        <CodeBlock
          tabs={[
            {
              id: variant,
              label: title.replace(/^\d+\.\s*/, ''),
              title: `OriasCursorSkin — ${title.replace(/^\d+\.\s*/, '')}`,
              code: codeSnippet,
            },
          ]}
        />
      </section>
    </div>
  );
}
