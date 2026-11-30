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
    id: 'potion',
    label: 'Tabung Ramuan Cair',
    title: 'OriasTimer.tsx — Style Botol Ramuan Alkemis Bergelombang',
    code: `import { OriasTimer } from '@bayuharlanpriangga/orias-ui';

export function PotionHabitTimer() {
  return (
    <OriasTimer
      variant="potion"
      initialMode="pomodoro"
      title="Meracik Fokus Harian"
    />
  );
}`,
  },
] as const;

export function TabungRamuan() {
  const [size, setSize] = useState<OriasTimerSize>('md');

  return (
    <div className="space-y-10" data-testid="timer-subpage-potion">
      <OriasPlaygroundCard
        title="01. Tabung Ramuan Cair (Alchemist Potion Vial)"
        description="Botol alkemis kristal dengan tutup permata Citrine, dua lapisan gelombang cairan Ungu Royal & Biru Ice yang hidup saat timer berjalan, serta gelembung bintang naik!"
        testId="timer-potion-playground"
        headerAction={
          <OriasTabs<OriasTimerSize>
            ariaLabel="Ukuran tampilan Tabung Ramuan"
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
            variant="potion"
            initialMode="pomodoro"
            size={size}
            title="Ramuan Fokus Alkemis"
            testId="demo-timer-potion"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Tabung Ramuan
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
