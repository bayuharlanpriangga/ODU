import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasTabs,
  OriasTimer,
  type OriasTimerSize,
} from '@orias/ui';

const CODE_TABS = [
  {
    id: 'flip',
    label: 'Flip Clock 3D',
    title: 'OriasTimer.tsx — Style Flip Clock Split-Flap 3D',
    code: `import { OriasTimer } from '@bayuharlanpriangga/orias-ui';

export function StudyFlipClock() {
  return (
    <OriasTimer
      variant="flip"
      initialMode="pomodoro"
      size="md"
      title="Belajar Algoritma"
    />
  );
}`,
  },
] as const;

export function FlipClock() {
  const [size, setSize] = useState<OriasTimerSize>('md');

  return (
    <div className="space-y-10" data-testid="timer-subpage-flip">
      <OriasPlaygroundCard
        title="01. Flip Clock 3D (Split-Flap Kristal)"
        description="Kartu angka mekanis ala jam meja retro dengan pin engsel Citrine dan lipatan 3D lembut setiap detik berganti — favorit untuk mode belajar dan Pomodoro."
        testId="timer-flip-playground"
        headerAction={
          <OriasTabs<OriasTimerSize>
            ariaLabel="Ukuran tampilan Flip Clock"
            value={size}
            onChange={(next) => setSize(next)}
            size="xs"
            tabs={[
              { id: 'compact', label: 'Habit (Ringkas)' },
              { id: 'md', label: 'Standar' },
              { id: 'lg', label: 'Besar' },
            ]}
          />
        }
      >
        <div className="max-w-[540px] mx-auto">
          <OriasTimer
            variant="flip"
            initialMode="pomodoro"
            size={size}
            title="Sesi Belajar Malam"
            testId="demo-timer-flip"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Flip Clock 3D
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
