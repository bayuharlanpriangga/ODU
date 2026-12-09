import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBackground,
  OriasButton,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasBackgroundIntensity,
} from '@orias/ui';

export function CelestialRibbons() {
  const [intensity, setIntensity] = useState<OriasBackgroundIntensity>('medium');
  const [animated, setAnimated] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  const snippet = `import { OriasBackground } from '@bayuharlanpriangga/orias-ui';

export function MagicSilkHero() {
  return (
    <OriasBackground
      variant="celestial-ribbons"
      intensity="${intensity}"
      animated={${animated}}
      interactive
      className="min-h-screen"
    >
      {/* Sapu kursor atau jari untuk memetik pita sihir & klik/tap untuk kord prisma! */}
    </OriasBackground>
  );
}`;

  return (
    <div className="space-y-10" data-testid="backgrounds-subpage-celestial-ribbons">
      {fullscreen && (
        <div className="fixed inset-0 z-50">
          <OriasBackground
            variant="celestial-ribbons"
            intensity={intensity}
            animated={animated}
            className="w-full h-full flex items-center justify-center p-6 cursor-pointer"
          >
            <div className="text-center space-y-4 max-w-md pointer-events-auto">
              <h2 className="font-display text-3xl font-bold text-[#1A1429]">
                Celestial Ribbons
              </h2>
              <OriasButton
                variant="primary"
                size="md"
                iconId="close"
                onClick={(e) => {
                  e.stopPropagation();
                  setFullscreen(false);
                }}
              >
                <span>Tutup Layar Penuh</span>
              </OriasButton>
            </div>
          </OriasBackground>
        </div>
      )}

      <OriasPlaygroundCard
        title="01. Celestial Ribbons"
        padding="none"
        testId="bg-celestial-ribbons-playground"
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
            <OriasTabs<'animated' | 'static'>
              ariaLabel="Mode animasi background"
              value={animated ? 'animated' : 'static'}
              onChange={(next) => setAnimated(next === 'animated')}
              size="xs"
              tabs={[
                { id: 'animated', label: 'Beranimasi' },
                { id: 'static', label: 'Statis' },
              ]}
            />
            <OriasButton variant="ice" size="sm" iconId="spark-prism" onClick={() => setFullscreen(true)}>
              <span>Layar Penuh</span>
            </OriasButton>
          </div>
        }
      >
        <OriasBackground
          variant="celestial-ribbons"
          intensity={intensity}
          animated={animated}
          className="min-h-[340px] flex items-center justify-center p-6 sm:p-10 cursor-pointer"
          testId="demo-bg-celestial-ribbons"
        >
          <div className="text-center max-w-md space-y-2 pointer-events-none select-none">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1429]">
              Pita Sihir Harpa Langit
            </h3>
            <p className="text-xs sm:text-sm text-[#545A6E]">
              Geser kursor / jari untuk memetik pita, klik atau tap untuk kord cahaya
            </p>
          </div>
        </OriasBackground>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Celestial Ribbons
        </h2>
        <CodeBlock
          tabs={[
            {
              id: 'celestial-ribbons',
              label: 'Celestial Ribbons',
              title: 'OriasBackground — variant="celestial-ribbons"',
              code: snippet,
            },
          ]}
        />
      </section>
    </div>
  );
}
