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

export function MeteorShower() {
  const [intensity, setIntensity] = useState<OriasBackgroundIntensity>('medium');
  const [surface, setSurface] = useState<OriasBackgroundSurface>('twilight');
  const [fullscreen, setFullscreen] = useState(false);

  const isTwilight = surface === 'twilight';
  const snippet = `import { OriasBackground } from '@bayuharlanpriangga/orias-ui';

export function LaunchHero() {
  return (
    <OriasBackground
      variant="meteor-shower"
      intensity="${intensity}"
      surface="${surface}"
      className="min-h-screen"
    >
      {/* Hero peluncuran produk atau halaman event */}
    </OriasBackground>
  );
}`;

  return (
    <div className="space-y-10" data-testid="backgrounds-subpage-meteor-shower">
      {fullscreen && (
        <div className="fixed inset-0 z-50">
          <OriasBackground
            variant="meteor-shower"
            intensity={intensity}
            surface={surface}
            className="w-full h-full flex items-center justify-center p-6"
          >
            <div className="text-center space-y-4 max-w-md">
              <h2 className={`font-display text-3xl font-bold ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
                Meteor Shower
              </h2>
              <OriasButton variant="primary" size="md" iconId="close" onClick={() => setFullscreen(false)}>
                <span>Tutup Layar Penuh</span>
              </OriasButton>
            </div>
          </OriasBackground>
        </div>
      )}

      <OriasPlaygroundCard
        title="01. Meteor Shower"
        testId="bg-meteor-shower-playground"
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
          variant="meteor-shower"
          intensity={intensity}
          surface={surface}
          className="rounded-[20px] border border-[#D4DBE6] min-h-[340px] flex items-center justify-center p-6 sm:p-10"
          testId="demo-bg-meteor-shower"
        >
          <div className="text-center max-w-md space-y-3">
            <h3 className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
              Hujan Komet Kristal
            </h3>
          </div>
        </OriasBackground>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Meteor Shower
        </h2>
        <CodeBlock
          tabs={[
            {
              id: 'meteor',
              label: 'Meteor Shower',
              title: 'OriasBackground — variant="meteor-shower"',
              code: snippet,
            },
          ]}
        />
      </section>
    </div>
  );
}
