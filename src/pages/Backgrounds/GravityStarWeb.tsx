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

export function GravityStarWeb() {
  const [intensity, setIntensity] = useState<OriasBackgroundIntensity>('medium');
  const [surface, setSurface] = useState<OriasBackgroundSurface>('light');
  const [fullscreen, setFullscreen] = useState(false);

  const isTwilight = surface === 'twilight';
  const snippet = `import { OriasBackground } from '@bayuharlanpriangga/orias-ui';

export function InteractiveHero() {
  return (
    <OriasBackground
      variant="gravity-star-web"
      intensity="${intensity}"
      surface="${surface}"
      interactive
      className="min-h-screen"
    >
      {/* Gerakkan kursor untuk menarik bintang & klik untuk riak cahaya! */}
    </OriasBackground>
  );
}`;

  return (
    <div className="space-y-10" data-testid="backgrounds-subpage-gravity-star-web">
      {fullscreen && (
        <div className="fixed inset-0 z-50">
          <OriasBackground
            variant="gravity-star-web"
            intensity={intensity}
            surface={surface}
            className="w-full h-full flex items-center justify-center p-6 cursor-pointer"
          >
            <div className="text-center space-y-4 max-w-md pointer-events-auto">
              <h2 className={`font-display text-3xl font-bold ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
                Gravity Star Web
              </h2>
              <p className={`text-sm ${isTwilight ? 'text-[#C8D9F4]' : 'text-[#545A6E]'}`}>
                Gerakkan kursor untuk menarik benang bintang &amp; klik di mana saja untuk melepaskan riak gelombang prisma!
              </p>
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
        title="01. Gravity Star Web (Interaktif Canvas)"
        description="Simulasi fisika jaring bintang 60fps: gerakkan kursor untuk menarik bintang dengan benang cahaya Biru Ice, dan klik area kanvas untuk memancarkan riak gelombang prisma yang mendorong bintang!"
        testId="bg-gravity-star-web-playground"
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
          variant="gravity-star-web"
          intensity={intensity}
          surface={surface}
          className="rounded-[20px] border border-[#D4DBE6] min-h-[340px] flex items-center justify-center p-6 sm:p-10 cursor-pointer"
          testId="demo-bg-gravity-star-web"
        >
          <div className="text-center max-w-md space-y-3 pointer-events-none select-none">
            <h3 className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
              Jaring Gravitasi Bintang
            </h3>
            <p className={`text-sm leading-relaxed ${isTwilight ? 'text-[#C8D9F4]' : 'text-[#545A6E]'}`}>
              Coba gerakkan kursor &amp; klik di mana saja pada kanvas ini untuk memicu riak cahaya prisma!
            </p>
          </div>
        </OriasBackground>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Gravity Star Web
        </h2>
        <CodeBlock
          tabs={[
            {
              id: 'gravity-web',
              label: 'Gravity Star Web',
              title: 'OriasBackground — variant="gravity-star-web"',
              code: snippet,
            },
          ]}
        />
      </section>
    </div>
  );
}
