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
    id: 'hourglass',
    label: 'Jam Pasir Kristal',
    title: 'OriasTimer.tsx — Style Jam Pasir (Countdown & Pomodoro)',
    code: `import { OriasTimer } from '@bayuharlanpriangga/orias-ui';

export function FocusHourglass() {
  return (
    <OriasTimer
      variant="hourglass"
      initialMode="pomodoro"
      size="md" // pakai "compact" untuk kartu Habit Tracker
      title="Sesi Deep Work"
      onComplete={({ phase, completedFocusSessions }) => {
        console.log('Selesai:', phase, completedFocusSessions);
      }}
    />
  );
}`,
  },
] as const;

export function JamPasir() {
  const [size, setSize] = useState<OriasTimerSize>('md');

  return (
    <div className="space-y-10" data-testid="timer-subpage-hourglass">
      <OriasPlaygroundCard
        title="01. Jam Pasir Kristal (Crystal Hourglass)"
        description="Pasir bintang Citrine–Amethyst mengalir turun dari kaca atas ke piramida bawah. Klik Reset atau Fase Berikutnya untuk melihat animasi balik 180° — coba preset 15 dtk untuk simulasi cepat!"
        testId="timer-hourglass-playground"
        headerAction={
          <OriasTabs<OriasTimerSize>
            ariaLabel="Ukuran tampilan Jam Pasir"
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
            variant="hourglass"
            initialMode="pomodoro"
            size={size}
            title="Fokus Membaca Buku"
            testId="demo-timer-hourglass"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Jam Pasir
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
