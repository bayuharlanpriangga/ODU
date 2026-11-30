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
    id: 'wedge',
    label: 'Irisan Waktu (Time Timer)',
    title: 'OriasTimer.tsx — Style Irisan Waktu Visual Pie',
    code: `import { OriasTimer } from '@bayuharlanpriangga/orias-ui';

export function VisualWedgeTimer() {
  return (
    <OriasTimer
      variant="wedge"
      initialMode="countdown"
      initialDurationSeconds={25 * 60}
      title="Sprint Desain UI"
    />
  );
}`,
  },
] as const;

export function IrisanWaktu() {
  const [size, setSize] = useState<OriasTimerSize>('md');

  return (
    <div className="space-y-10" data-testid="timer-subpage-wedge">
      <OriasPlaygroundCard
        title="01. Irisan Waktu (Astral Time Timer)"
        description="Dial jam produktivitas dengan 60 tanda menit, sektor irisan gradien prisma yang perlahan menyusut, dan jarum bintang Citrine — sisa waktu langsung terlihat dalam sekejap mata."
        testId="timer-wedge-playground"
        headerAction={
          <OriasTabs<OriasTimerSize>
            ariaLabel="Ukuran tampilan Irisan Waktu"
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
            variant="wedge"
            initialMode="countdown"
            initialDurationSeconds={25 * 60}
            size={size}
            title="Time-Blocking Sprint"
            testId="demo-timer-wedge"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Irisan Waktu
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
