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
    id: 'prism-ripple',
    label: 'Prism Ripple',
    title: 'OriasClickEffect — Style Prism Ripple + Suara Klik',
    code: `import { OriasClickEffect } from '@bayuharlanpriangga/orias-ui';

export function AppWithPrismRipple() {
  return (
    <OriasClickEffect
      variant="prism-ripple"
      intensity="medium"
      sound="bubble-pop"
    />
  );
}`,
  },
] as const;

export function PrismRipple() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [sound, setSound] = useState<OriasClickSoundStyle>('bubble-pop');
  const [darkStage, setDarkStage] = useState(false);
  const [count, setCount] = useState(0);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.clickEffect === 'prism-ripple';

  return (
    <div className="space-y-10" data-testid="efek-click-prism-ripple">
      <OriasPlaygroundCard
        title="01. Prism Ripple (Riak Gelombang Prisma)"
        description="Empat cincin gelombang kristal berlapis warna Ungu Royal, Biru Ice, dan Citrine memekar lembut lengkap dengan kilau lengkung cahaya dan percikan tetes kristal."
        testId="efek-click-prism-ripple-playground"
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
                  exp.setClickEffect(isGlobalActive ? 'none' : 'prism-ripple');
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
            variant="prism-ripple"
            intensity={intensity}
            sound={sound}
            onBurst={() => setCount((c) => c + 1)}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none cursor-pointer transition-colors ${
              darkStage
                ? 'border-[#49A6F2]/65 bg-gradient-to-br from-[#122244] via-[#151332] to-[#1D1540] text-white'
                : 'border-[#93D2FF] bg-gradient-to-br from-[#F2FAFF] via-[#FFFFFF] to-[#F5F2FF] text-[#1A1429]'
            }`}
            testId="demo-click-prism-ripple"
          >
            <span className="text-4xl text-[#49A6F2]">◎</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Sentuh Permukaan Air Kristal Ini!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Riak prisma berlapis membesar halus di titik klik ({count}x riak)
            </p>
          </OriasClickEffect>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Prism Ripple
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
