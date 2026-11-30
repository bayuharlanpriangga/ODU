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
    id: 'aurora-bloom',
    label: 'Aurora Bloom',
    title: 'OriasClickEffect — Style Aurora Bloom + Suara Klik',
    code: `import { OriasClickEffect } from '@bayuharlanpriangga/orias-ui';

export function AppWithAuroraBloom() {
  return (
    <OriasClickEffect
      variant="aurora-bloom"
      intensity="medium"
      sound="crystal-chime"
    />
  );
}`,
  },
] as const;

export function AuroraBloom() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [sound, setSound] = useState<OriasClickSoundStyle>('crystal-chime');
  const [darkStage, setDarkStage] = useState(false);
  const [count, setCount] = useState(0);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.clickEffect === 'aurora-bloom';

  return (
    <div className="space-y-10" data-testid="efek-click-aurora-bloom">
      <OriasPlaygroundCard
        title="01. Aurora Bloom (Mekar Aura Kunang-Kunang)"
        description="Letupan aura pastel lembut berwarna Ungu, Biru Ice, dan Citrine yang mekar menenangkan bersama 13 kunang-kunang cahaya yang berkelip mengambang."
        testId="efek-click-aurora-bloom-playground"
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
                  exp.setClickEffect(isGlobalActive ? 'none' : 'aurora-bloom');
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
            variant="aurora-bloom"
            intensity={intensity}
            sound={sound}
            onBurst={() => setCount((c) => c + 1)}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none cursor-pointer transition-colors ${
              darkStage
                ? 'border-[#93D2FF]/65 bg-gradient-to-br from-[#17153A] via-[#121D38] to-[#1D153A] text-white'
                : 'border-[#C5D5F8] bg-gradient-to-br from-[#F4F9FF] via-[#FFFFFF] to-[#FBF5FF] text-[#1A1429]'
            }`}
            testId="demo-click-aurora-bloom"
          >
            <span className="text-4xl text-[#7C5AF0]">✧</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Ketuk Lembut untuk Mekarkan Kunang-Kunang!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Cocok untuk suasana fokus, habit tracker, dan blog tenang ({count}x mekar)
            </p>
          </OriasClickEffect>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Aurora Bloom
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
