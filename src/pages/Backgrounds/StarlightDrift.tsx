import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBackground,
  OriasButton,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasBackgroundIntensity,
  type OriasBackgroundSurface,
} from '@orias/ui';

export function StarlightDrift() {
  const [intensity, setIntensity] = useState<OriasBackgroundIntensity>('medium');
  const [surface, setSurface] = useState<OriasBackgroundSurface>('light');
  const [fullscreen, setFullscreen] = useState(false);

  const isTwilight = surface === 'twilight';
  const snippet = `import { OriasBackground } from '@bayuharlanpriangga/orias-ui';

export function FocusPageBackdrop() {
  return (
    <OriasBackground
      variant="starlight-drift"
      intensity="${intensity}"
      surface="${surface}"
      className="min-h-screen"
    >
      {/* Timer, Habit Tracker, atau ruang fokus */}
    </OriasBackground>
  );
}`;

  return (
    <div className="space-y-10" data-testid="backgrounds-subpage-starlight-drift">
      {fullscreen && (
        <div className="fixed inset-0 z-50">
          <OriasBackground
            variant="starlight-drift"
            intensity={intensity}
            surface={surface}
            className="w-full h-full flex items-center justify-center p-6"
          >
            <div className="text-center space-y-4 max-w-md">
              <h2 className={`font-display text-3xl font-bold ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
                Starlight Drift
              </h2>
              <p className={`text-sm ${isTwilight ? 'text-[#C8D9F4]' : 'text-[#545A6E]'}`}>
                Hamparan bintang 4-sudut dan butiran debu kristal yang melayang tenang.
              </p>
              <OriasButton variant="primary" size="md" iconId="close" onClick={() => setFullscreen(false)}>
                <span>Tutup Layar Penuh</span>
              </OriasButton>
            </div>
          </OriasBackground>
        </div>
      )}

      <OriasPlaygroundCard
        title="01. Starlight Drift"
        description="Partikel bintang 4-sudut & butiran cahaya 4 warna yang melayang pelan dengan ritme tenang — sangat cocok untuk web Timer, Pomodoro, dan Habit Tracker."
        testId="bg-starlight-drift-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<OriasBackgroundIntensity>
              ariaLabel="Intensitas background"
              value={intensity}
              onChange={(next) => setIntensity(next)}
              size="xs"
              tabs={[
                { id: 'subtle', label: 'Halus' },
                { id: 'medium', label: 'Sedang' },
                { id: 'vivid', label: 'Kuat' },
              ]}
            />
            <OriasTabs<OriasBackgroundSurface>
              ariaLabel="Permukaan background"
              value={surface}
              onChange={(next) => setSurface(next)}
              size="xs"
              tabs={[
                { id: 'light', label: 'Terang' },
                { id: 'twilight', label: 'Twilight' },
              ]}
            />
            <OriasButton variant="ice" size="sm" iconId="spark-prism" onClick={() => setFullscreen(true)}>
              <span>Layar Penuh</span>
            </OriasButton>
          </div>
        }
      >
        <OriasBackground
          variant="starlight-drift"
          intensity={intensity}
          surface={surface}
          className="rounded-[20px] border border-[#D4DBE6] min-h-[340px] flex items-center justify-center p-6 sm:p-10"
          testId="demo-bg-starlight-drift"
        >
          <div className="text-center max-w-md space-y-3">
            <h3 className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
              Debu Bintang Melayang
            </h3>
            <p className={`text-sm leading-relaxed ${isTwilight ? 'text-[#C8D9F4]' : 'text-[#545A6E]'}`}>
              Posisi bintang dibangkitkan secara deterministik (aman untuk SSR) dan beranimasi halus.
            </p>
          </div>
        </OriasBackground>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Starlight Drift
        </h2>
        <CodeBlock
          tabs={[
            {
              id: 'starlight',
              label: 'Starlight Drift',
              title: 'OriasBackground — variant="starlight-drift"',
              code: snippet,
            },
          ]}
        />
      </section>
    </div>
  );
}
