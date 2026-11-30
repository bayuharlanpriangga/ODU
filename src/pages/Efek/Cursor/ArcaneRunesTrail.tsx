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
    id: 'arcane-runes-trail',
    label: 'Arcane Runes Trail',
    title: 'OriasCursorTrail — Style Arcane Runes Trail (Jejak Simbol Rune)',
    code: `import { OriasCursorTrail } from '@bayuharlanpriangga/orias-ui';

export function AppWithArcaneRunesCursor() {
  return <OriasCursorTrail variant="arcane-runes-trail" intensity="medium" />;
}`,
  },
] as const;

export function ArcaneRunesTrail() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [darkStage, setDarkStage] = useState(false);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.cursorTrail === 'arcane-runes-trail';

  return (
    <div className="space-y-10" data-testid="efek-cursor-arcane-runes-trail">
      <OriasPlaygroundCard
        title="01. Arcane Runes Trail (Jejak Simbol Rune Melayang)"
        description="Simbol mistis bintang dan bulan (✦ ☾ ✧ ◈ ☉) tertinggal lembut di belakang gerakan kursor lalu melayang naik menghilang seperti tinta sihir!"
        testId="efek-cursor-arcane-runes-trail-playground"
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
                  exp.setCursorTrail(isGlobalActive ? 'none' : 'arcane-runes-trail');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          <OriasCursorTrail
            scope="container"
            variant="arcane-runes-trail"
            intensity={intensity}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none transition-colors ${
              darkStage
                ? 'border-[#FFD426]/65 bg-gradient-to-br from-[#21134A] via-[#171130] to-[#12203E] text-white'
                : 'border-[#C9B6FB] bg-gradient-to-br from-[#FBF8FF] via-[#FFFFFF] to-[#FFFDF0] text-[#1A1429]'
            }`}
            testId="demo-cursor-arcane-runes-trail"
          >
            <span className="text-4xl text-[#5227CC]">☾</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Lukis Mantra di Udara dengan Kursor!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Rune bercahaya muncul perlahan di sepanjang jejak pointer
            </p>
          </OriasCursorTrail>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Arcane Runes Trail
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
