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
    id: 'orbit',
    label: 'Orbit Komet',
    title: 'OriasTimer.tsx — Style Cincin Orbit Komet 360°',
    code: `import { OriasTimer } from '@bayuharlanpriangga/orias-ui';

export function OrbitPomodoro() {
  return (
    <OriasTimer
      variant="orbit"
      initialMode="pomodoro"
      title="Menulis Jurnal Harian"
    />
  );
}`,
  },
] as const;

export function OrbitKomet() {
  const [size, setSize] = useState<OriasTimerSize>('md');

  return (
    <div className="space-y-10" data-testid="timer-subpage-orbit">
      <OriasPlaygroundCard
        title="01. Orbit Komet (Orbital Prism Ring)"
        description="Cincin progres prisma 4 warna yang dipimpin bintang komet Citrine mengorbit 360° di dalam lintasan konstelasi berputar, lengkap dengan label fase di pusat dial."
        testId="timer-orbit-playground"
        headerAction={
          <OriasTabs<OriasTimerSize>
            ariaLabel="Ukuran tampilan Orbit Komet"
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
            variant="orbit"
            initialMode="pomodoro"
            size={size}
            title="Habit Coding 25 Menit"
            testId="demo-timer-orbit"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Orbit Komet
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
