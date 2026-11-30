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
    id: 'starlight-burst',
    label: 'Starlight Burst',
    title: 'OriasClickEffect — Style Starlight Burst + Suara Klik',
    code: `import { OriasClickEffect } from '@bayuharlanpriangga/orias-ui';

export function AppWithStarlightClick() {
  return (
    <OriasClickEffect
      variant="starlight-burst"
      intensity="medium"
      sound="crystal-chime"
      soundVolume={0.45}
    />
  );
}`,
  },
] as const;

export function StarlightBurst() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [sound, setSound] = useState<OriasClickSoundStyle>('crystal-chime');
  const [darkStage, setDarkStage] = useState(false);
  const [count, setCount] = useState(0);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.clickEffect === 'starlight-burst';

  return (
    <div className="space-y-10" data-testid="efek-click-starlight-burst">
      <OriasPlaygroundCard
        title="01. Starlight Burst (Ledakan Bintang 4-Sudut + Suara Klik)"
        description="Setiap klik meledakkan 12 bintang kristal 4-sudut warna Citrine, Biru Ice, dan Ungu Royal yang berputar memencar dengan cincin kejut emas & efek suara klik kristal opsional!"
        testId="efek-click-starlight-burst-playground"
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
                  exp.setClickEffect(isGlobalActive ? 'none' : 'starlight-burst');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          {/* Click Sound Quick Pills */}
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
            variant="starlight-burst"
            intensity={intensity}
            sound={sound}
            onBurst={() => setCount((c) => c + 1)}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none cursor-pointer transition-colors ${
              darkStage
                ? 'border-[#7C5AF0]/65 bg-gradient-to-br from-[#1C1438] via-[#151128] to-[#0F2140] text-white'
                : 'border-[#B8CEF2] bg-gradient-to-br from-[#FFFFFF] via-[#F9F7FF] to-[#EEF7FF] text-[#1A1429]'
            }`}
            testId="demo-click-starlight-burst"
          >
            <span className="text-4xl text-[#FFD426] drop-shadow-[0_2px_4px_rgba(26,20,41,0.35)]">
              ✦
            </span>
            <p className="font-display text-lg font-extrabold mt-2">
              Klik di Mana Saja di Area Ini!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Coba klik beruntun dengan cepat untuk hujan bintang & denting suara ({count}x ledakan)
            </p>
          </OriasClickEffect>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Starlight Burst
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
