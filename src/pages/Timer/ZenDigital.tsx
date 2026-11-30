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
    id: 'zen',
    label: 'Zen Digital Minimalis',
    title: 'OriasTimer.tsx — Style Zen Digital Tanpa Distraksi',
    code: `import { OriasTimer } from '@bayuharlanpriangga/orias-ui';

export function ZenFocusDisplay() {
  return (
    <OriasTimer
      variant="zen"
      initialMode="pomodoro"
      size="lg"
      title="Mode Fokus Hening"
    />
  );
}`,
  },
] as const;

export function ZenDigital() {
  const [size, setSize] = useState<OriasTimerSize>('md');

  return (
    <div className="space-y-10" data-testid="timer-subpage-zen">
      <OriasPlaygroundCard
        title="01. Zen Digital Minimalis (Breathing Sanctuary)"
        description="Tipografi raksasa super bersih tanpa distraksi di atas aura 4 warna yang bernapas pelan bersama benang progres prisma — ideal untuk sesi deep work berdurasi panjang."
        testId="timer-zen-playground"
        headerAction={
          <OriasTabs<OriasTimerSize>
            ariaLabel="Ukuran tampilan Zen Digital"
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
            variant="zen"
            initialMode="pomodoro"
            size={size}
            title="Sesi Menulis Bebas Gangguan"
            testId="demo-timer-zen"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Zen Digital
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
