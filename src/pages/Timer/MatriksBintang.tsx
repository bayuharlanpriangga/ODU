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
    id: 'matrix',
    label: 'Matriks Bintang 5×7',
    title: 'OriasTimer.tsx — Style Starlight LED Dot Matrix',
    code: `import { OriasTimer } from '@bayuharlanpriangga/orias-ui';

export function StarlightMatrixTimer() {
  return (
    <OriasTimer
      variant="matrix"
      initialMode="stopwatch"
      title="Catat Durasi Latihan"
    />
  );
}`,
  },
] as const;

export function MatriksBintang() {
  const [size, setSize] = useState<OriasTimerSize>('md');

  return (
    <div className="space-y-10" data-testid="timer-subpage-matrix">
      <OriasPlaygroundCard
        title="01. Matriks Bintang (Starlight 5×7 LED)"
        description="Papan dot-matrix 5×7 retro-futuristik dengan titik cahaya kristal Biru Ice, Ungu Royal, dan Kuning Cerah yang menyala tajam untuk mode Pomodoro, Countdown, maupun Stopwatch."
        testId="timer-matrix-playground"
        headerAction={
          <OriasTabs<OriasTimerSize>
            ariaLabel="Ukuran tampilan Matriks Bintang"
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
            variant="matrix"
            initialMode="pomodoro"
            size={size}
            title="Sesi Latihan Konsistensi"
            testId="demo-timer-matrix"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Matriks Bintang
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
