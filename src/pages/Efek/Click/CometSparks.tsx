import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  ORIAS_CLICK_SOUND_CATALOG,
  OriasButton,
  OriasClickEffect,
  OriasPlaygroundCard,
  useOriasExperience,
  type OriasClickEffectIntensity,
  type OriasClickSoundStyle,
} from '@orias/ui';

const CODE_TABS = [
  {
    id: 'comet-sparks',
    label: 'Comet Sparks',
    title: 'OriasClickEffect — Style Comet Sparks + Suara Klik',
    code: `import { OriasClickEffect } from '@bayuharlanpriangga/orias-ui';

export function AppWithCometSparks() {
  return (
    <OriasClickEffect
      variant="comet-sparks"
      intensity="medium"
      sound="magic-spark"
    />
  );
}`,
  },
] as const;

export function CometSparks() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [sound, setSound] = useState<OriasClickSoundStyle>('magic-spark');
  const [darkStage, setDarkStage] = useState(false);
  const [count, setCount] = useState(0);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.clickEffect === 'comet-sparks';

  return (
    <div className="space-y-10" data-testid="efek-click-comet-sparks">
      <OriasPlaygroundCard
        title="01. Comet Sparks (Percikan Komet Berekor)"
        description="Sembilan komet mikro berputar melengkung cepat keluar dari titik klik sambil meninggalkan pita ekor cahaya 4 warna dan kepala bintang Citrine!"
        testId="efek-click-comet-sparks-playground"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['subtle', 'medium', 'vivid'] as const).map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setIntensity(lv)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    intensity === lv
                      ? 'bg-[#5227CC] text-white shadow-xs'
                      : 'bg-[#F4F6FB] text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {lv === 'subtle' ? 'Halus' : lv === 'medium' ? 'Sedang' : 'Meriah ✦'}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setDarkStage((d) => !d)}
                className="px-3 py-1 rounded-full text-xs font-bold bg-[#EEF5FF] text-[#0A549E] cursor-pointer"
              >
                Kanvas: {darkStage ? '☾ Gelap' : '☀ Terang'}
              </button>
            </div>

            {exp && (
              <OriasButton
                variant={isGlobalActive ? 'citrine' : 'primary'}
                size="sm"
                iconId="spark-prism"
                onClick={() => {
                  exp.setClickIntensity(intensity);
                  exp.setClickSound(isGlobalActive ? 'none' : sound);
                  exp.setClickEffect(isGlobalActive ? 'none' : 'comet-sparks');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E] mr-1">
              Suara Klik:
            </span>
            <button
              type="button"
              onClick={() => setSound('none')}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                sound === 'none' ? 'bg-[#1A1429] text-white' : 'bg-[#F4F6FB] text-[#545A6E]'
              }`}
            >
              Bisu
            </button>
            {ORIAS_CLICK_SOUND_CATALOG.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSound(s.id)}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                  sound === s.id ? 'bg-[#FFD426] text-[#1A1429]' : 'bg-[#F4F6FB] text-[#545A6E]'
                }`}
              >
                {s.glyph} {s.name}
              </button>
            ))}
          </div>

          <OriasClickEffect
            scope="container"
            variant="comet-sparks"
            intensity={intensity}
            sound={sound}
            onBurst={() => setCount((c) => c + 1)}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none cursor-pointer transition-colors ${
              darkStage
                ? 'border-[#FFD426]/70 bg-gradient-to-br from-[#1C1436] via-[#131936] to-[#1A1138] text-white'
                : 'border-[#FFD426] bg-gradient-to-br from-[#FFFDF2] via-[#FFFFFF] to-[#F3F5FF] text-[#1A1429]'
            }`}
            testId="demo-click-comet-sparks"
          >
            <span className="text-4xl text-[#5227CC]">☄</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Luncurkan Komet Mini di Sini!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Lintasan melengkung penuh energi seperti percikan tongkat sihir ({count}x luncuran)
            </p>
          </OriasClickEffect>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Comet Sparks
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
