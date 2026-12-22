import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasButton,
  OriasInterpretationButton,
  OriasPlaygroundCard,
} from '@orias/ui';

const INTERPRETATION_BUTTON_CODE_TABS = [
  {
    id: 'standalone',
    label: 'Standalone Toggle',
    title: 'InterpretationTrigger.tsx — OriasInterpretationButton',
    code: `import { useState } from 'react';
import { OriasInterpretationButton } from '@bayuharlanpriangga/orias-ui';

export function InterpretationTrigger() {
  const [active, setActive] = useState(false);

  return (
    <OriasInterpretationButton
      active={active}
      size={64}
      onClick={() => setActive((prev) => !prev)}
    />
  );
}`,
  },
  {
    id: 'provider',
    label: 'Dengan Provider',
    title: 'WithProvider.tsx — Terhubung Otomatis ke OriasInterpretationProvider',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
} from '@bayuharlanpriangga/orias-ui';

export function ChartHeader() {
  return (
    <OriasInterpretationProvider items={items}>
      {/* Otomatis toggle inspect mode & jadi titik asal sambaran petir */}
      <OriasInterpretationButton size={64} />
    </OriasInterpretationProvider>
  );
}`,
  },
] as const;

const SIZE_PRESETS = [
  { id: 'sm', label: '52px', size: 52 },
  { id: 'md', label: '64px', size: 64 },
  { id: 'lg', label: '84px', size: 84 },
] as const;

export function Interpretation() {
  const [active, setActive] = useState(false);
  const [size, setSize] = useState<number>(64);

  return (
    <div className="space-y-10 pb-12" data-testid="buttons-magic-interpretation">
      <OriasPlaygroundCard
        title="01. Interpretation Button"
        testId="interpretation-button-playground"
        padding="lg"
        overflowVisible
        toolbar={
          <div className="flex flex-wrap items-center justify-end gap-2 w-full">
            {SIZE_PRESETS.map((preset) => (
              <OriasButton
                key={preset.id}
                variant={size === preset.size ? 'ice' : 'outline'}
                size="sm"
                onClick={() => setSize(preset.size)}
              >
                <span>{preset.label}</span>
              </OriasButton>
            ))}
            <OriasButton
              variant={active ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActive((prev) => !prev)}
            >
              <span>{active ? 'State: Active' : 'State: Idle'}</span>
            </OriasButton>
          </div>
        }
        footer={
          active
            ? 'State Aktif — cincin gyroscopic 3D, pita energi depan/belakang, dan mandala hexagram berakselerasi.'
            : 'Klik Bola Kristal 3D atau tombol State untuk melihat perbedaan mode idle dan aktif.'
        }
      >
        <div className="flex flex-wrap items-center justify-center gap-12 py-8">
          <OriasInterpretationButton
            active={active}
            size={size}
            onClick={() => setActive((prev) => !prev)}
            testId="demo-magic-interpretation-button"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Interpretation Button
        </h2>
        <CodeBlock tabs={INTERPRETATION_BUTTON_CODE_TABS} />
      </section>
    </div>
  );
}
