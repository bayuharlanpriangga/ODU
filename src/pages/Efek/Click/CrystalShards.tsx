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
    id: 'crystal-shards',
    label: 'Crystal Shards',
    title: 'OriasClickEffect — Style Crystal Shards + Suara Klik',
    code: `import { OriasClickEffect } from '@bayuharlanpriangga/orias-ui';

export function AppWithCrystalShards() {
  return (
    <OriasClickEffect
      variant="crystal-shards"
      intensity="medium"
      sound="soft-tick"
    />
  );
}`,
  },
] as const;

export function CrystalShards() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [sound, setSound] = useState<OriasClickSoundStyle>('soft-tick');
  const [darkStage, setDarkStage] = useState(false);
  const [count, setCount] = useState(0);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.clickEffect === 'crystal-shards';

  return (
    <div className="space-y-10" data-testid="efek-click-crystal-shards">
      <OriasPlaygroundCard
        title="01. Crystal Shards (Serpihan Berlian Gravitasi)"
        description="Belasan pecahan berlian kristal berfaset melesat ke udara dengan pantulan kilau putih, berputar dinamis, lalu jatuh melengkung mengikuti fisika gravitasi playful!"
        testId="efek-click-crystal-shards-playground"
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
                  exp.setClickEffect(isGlobalActive ? 'none' : 'crystal-shards');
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
            variant="crystal-shards"
            intensity={intensity}
            sound={sound}
            onBurst={() => setCount((c) => c + 1)}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none cursor-pointer transition-colors ${
              darkStage
                ? 'border-[#93D2FF]/65 bg-gradient-to-br from-[#191538] via-[#131832] to-[#0D2446] text-white'
                : 'border-[#B5C6F0] bg-gradient-to-br from-[#F7F4FF] via-[#FFFFFF] to-[#EFF7FF] text-[#1A1429]'
            }`}
            testId="demo-click-crystal-shards"
          >
            <span className="text-4xl text-[#7C5AF0]">◆</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Ketuk untuk Memecah Permata Kristal!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Pecahan berlian memantul ke atas lalu jatuh melengkung ({count}x pecahan)
            </p>
          </OriasClickEffect>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Crystal Shards
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
