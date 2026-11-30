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
    id: 'candle',
    label: 'Lilin Sihir',
    title: 'OriasTimer.tsx — Style Lilin Sihir Meleleh',
    code: `import { OriasTimer } from '@bayuharlanpriangga/orias-ui';

export function CozyCandleTimer() {
  return (
    <OriasTimer
      variant="candle"
      initialMode="countdown"
      initialDurationSeconds={15 * 60}
      title="Meditasi & Refleksi Malam"
    />
  );
}`,
  },
] as const;

export function LilinSihir() {
  const [size, setSize] = useState<OriasTimerSize>('md');

  return (
    <div className="space-y-10" data-testid="timer-subpage-candle">
      <OriasPlaygroundCard
        title="01. Lilin Sihir (Arcane Melting Candle)"
        description="Lilin kristal di atas piringan emas Citrine yang perlahan meleleh memendek seiring waktu berjalan, lengkap dengan api menari lembut dan asap tipis saat dijeda."
        testId="timer-candle-playground"
        headerAction={
          <OriasTabs<OriasTimerSize>
            ariaLabel="Ukuran tampilan Lilin Sihir"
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
            variant="candle"
            initialMode="countdown"
            initialDurationSeconds={15 * 60}
            size={size}
            title="Ritual Tenang Sebelum Tidur"
            testId="demo-timer-candle"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Lilin Sihir
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
