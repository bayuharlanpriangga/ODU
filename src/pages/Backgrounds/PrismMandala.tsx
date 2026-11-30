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

export function PrismMandala() {
  const [intensity, setIntensity] = useState<OriasBackgroundIntensity>('medium');
  const [surface, setSurface] = useState<OriasBackgroundSurface>('light');
  const [fullscreen, setFullscreen] = useState(false);

  const isTwilight = surface === 'twilight';
  const snippet = `import { OriasBackground } from '@bayuharlanpriangga/orias-ui';

export function MandalaSection() {
  return (
    <OriasBackground
      variant="prism-mandala"
      intensity="${intensity}"
      surface="${surface}"
      className="min-h-screen"
    >
      {/* Konten utama di depan kaleidoskop kristal */}
    </OriasBackground>
  );
}`;

  return (
    <div className="space-y-10" data-testid="backgrounds-subpage-prism-mandala">
      {fullscreen && (
        <div className="fixed inset-0 z-50">
          <OriasBackground
            variant="prism-mandala"
            intensity={intensity}
            surface={surface}
            className="w-full h-full flex items-center justify-center p-6"
          >
            <div className="text-center space-y-4 max-w-md">
              <h2 className={`font-display text-3xl font-bold ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
                Prism Mandala
              </h2>
              <p className={`text-sm ${isTwilight ? 'text-[#C8D9F4]' : 'text-[#545A6E]'}`}>
                Kaleidoskop bunga kristal simetris 12-kelopak yang mekar dan berputar pelan.
              </p>
              <OriasButton variant="primary" size="md" iconId="close" onClick={() => setFullscreen(false)}>
                <span>Tutup Layar Penuh</span>
              </OriasButton>
            </div>
          </OriasBackground>
        </div>
      )}

      <OriasPlaygroundCard
        title="01. Prism Mandala"
        description="Simetri kaleidoskop 12-kelopak bunga kristal dan filigri berlian Citrine yang berputar berlawanan arah sambil bernapas pelan — ikonik, sakral, dan tidak ada duanya."
        testId="bg-prism-mandala-playground"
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
          variant="prism-mandala"
          intensity={intensity}
          surface={surface}
          className="rounded-[20px] border border-[#D4DBE6] min-h-[340px] flex items-center justify-center p-6 sm:p-10"
          testId="demo-bg-prism-mandala"
        >
          <div className="text-center max-w-md space-y-3">
            <h3 className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
              Kaleidoskop Bunga Kristal
            </h3>
            <p className={`text-sm leading-relaxed ${isTwilight ? 'text-[#C8D9F4]' : 'text-[#545A6E]'}`}>
              Geometri presisi yang memancarkan ketenangan di belakang kartu, hero, atau halaman ritual.
            </p>
          </div>
        </OriasBackground>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Prism Mandala
        </h2>
        <CodeBlock
          tabs={[
            {
              id: 'mandala',
              label: 'Prism Mandala',
              title: 'OriasBackground — variant="prism-mandala"',
              code: snippet,
            },
          ]}
        />
      </section>
    </div>
  );
}
