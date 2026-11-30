import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasButton,
  OriasCursorTrail,
  OriasPlaygroundCard,
  useOriasExperience,
  type OriasClickEffectIntensity,
} from '@orias/ui';

const CODE_TABS = [
  {
    id: 'stardust-sprinkle',
    label: 'Stardust Sprinkle',
    title: 'OriasCursorTrail — Style Stardust Sprinkle (Taburan Debu Bintang)',
    code: `import { OriasCursorTrail } from '@bayuharlanpriangga/orias-ui';

export function AppWithStardustCursor() {
  return <OriasCursorTrail variant="stardust-sprinkle" intensity="medium" />;
}`,
  },
] as const;

export function StardustSprinkle() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [darkStage, setDarkStage] = useState(false);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.cursorTrail === 'stardust-sprinkle';

  return (
    <div className="space-y-10" data-testid="efek-cursor-stardust-sprinkle">
      <OriasPlaygroundCard
        title="01. Stardust Sprinkle (Taburan Debu Bintang)"
        description="Bintang 4-sudut mungil berkilauan yang berjatuhan ringan dan memudar seperti debu tongkat peri sepanjang jejak kursor."
        testId="efek-cursor-stardust-sprinkle-playground"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['subtle', 'medium', 'vivid'] as const).map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setIntensity(lv)}
                  className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                    intensity === lv
                      ? 'bg-[#5227CC] text-white'
                      : 'bg-[#F4F6FB] text-[#545A6E]'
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
                iconId="wand"
                onClick={() => {
                  exp.setCursorIntensity(intensity);
                  exp.setCursorTrail(isGlobalActive ? 'none' : 'stardust-sprinkle');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          <OriasCursorTrail
            scope="container"
            variant="stardust-sprinkle"
            intensity={intensity}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none transition-colors ${
              darkStage
                ? 'border-[#FFD426]/65 bg-gradient-to-br from-[#201348] via-[#15122C] to-[#102242] text-white'
                : 'border-[#FFD426] bg-gradient-to-br from-[#FFFDF2] via-[#FFFFFF] to-[#F5F2FF] text-[#1A1429]'
            }`}
            testId="demo-cursor-stardust-sprinkle"
          >
            <span className="text-4xl text-[#FFD426] drop-shadow-[0_1px_2px_#1A1429]">✦</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Ayunkan Kursor seperti Tongkat Sihir!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Debu bintang emas & biru es akan berjatuhan lembut mengikuti pointer
            </p>
          </OriasCursorTrail>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Stardust Sprinkle
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
