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

export function ArcaneRuneSnow() {
  const [intensity, setIntensity] = useState<OriasBackgroundIntensity>('medium');
  const [surface, setSurface] = useState<OriasBackgroundSurface>('light');
  const [fullscreen, setFullscreen] = useState(false);

  const isTwilight = surface === 'twilight';
  const snippet = `import { OriasBackground } from '@bayuharlanpriangga/orias-ui';

export function RuneSnowBackdrop() {
  return (
    <OriasBackground
      variant="arcane-rune-snow"
      intensity="${intensity}"
      surface="${surface}"
      className="min-h-screen"
    >
      {/* Halaman bertema fantasi, metafisika, atau aplikasi kreatif */}
    </OriasBackground>
  );
}`;

  return (
    <div className="space-y-10" data-testid="backgrounds-subpage-arcane-rune-snow">
      {fullscreen && (
        <div className="fixed inset-0 z-50">
          <OriasBackground
            variant="arcane-rune-snow"
            intensity={intensity}
            surface={surface}
            className="w-full h-full flex items-center justify-center p-6"
          >
            <div className="text-center space-y-4 max-w-md">
              <h2 className={`font-display text-3xl font-bold ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
                Arcane Rune Snow
              </h2>
              <p className={`text-sm ${isTwilight ? 'text-[#C8D9F4]' : 'text-[#545A6E]'}`}>
                Simbol bintang, bulan sabit, dan glif astronomi yang turun pelan bagai salju cahaya.
              </p>
              <OriasButton variant="primary" size="md" iconId="close" onClick={() => setFullscreen(false)}>
                <span>Tutup Layar Penuh</span>
              </OriasButton>
            </div>
          </OriasBackground>
        </div>
      )}

      <OriasPlaygroundCard
        title="01. Arcane Rune Snow"
        description="Hujan salju cahaya berisi simbol astronomi & rune kristal (✦ ✧ ☾ ☉ ◈ ❖) yang berayun turun super pelan — penuh nuansa magis tanpa terasa ramai."
        testId="bg-arcane-rune-snow-playground"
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
          variant="arcane-rune-snow"
          intensity={intensity}
          surface={surface}
          className="rounded-[20px] border border-[#D4DBE6] min-h-[340px] flex items-center justify-center p-6 sm:p-10"
          testId="demo-bg-arcane-rune-snow"
        >
          <div className="text-center max-w-md space-y-3">
            <h3 className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${isTwilight ? 'text-white' : 'text-[#1A1429]'}`}>
              Salju Glif Astronomi
            </h3>
            <p className={`text-sm leading-relaxed ${isTwilight ? 'text-[#C8D9F4]' : 'text-[#545A6E]'}`}>
              Alternatif magis yang lembut untuk menggantikan hujan kode klise di halaman berkarakter.
            </p>
          </div>
        </OriasBackground>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Arcane Rune Snow
        </h2>
        <CodeBlock
          tabs={[
            {
              id: 'rune-snow',
              label: 'Arcane Rune Snow',
              title: 'OriasBackground — variant="arcane-rune-snow"',
              code: snippet,
            },
          ]}
        />
      </section>
    </div>
  );
}
