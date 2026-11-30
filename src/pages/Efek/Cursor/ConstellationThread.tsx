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
    id: 'constellation-thread',
    label: 'Constellation Thread',
    title: 'OriasCursorTrail — Style Constellation Thread (Benang Rasi Bintang)',
    code: `import { OriasCursorTrail } from '@bayuharlanpriangga/orias-ui';

export function AppWithConstellationCursor() {
  return <OriasCursorTrail variant="constellation-thread" intensity="medium" />;
}`,
  },
] as const;

export function ConstellationThread() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [darkStage, setDarkStage] = useState(false);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.cursorTrail === 'constellation-thread';

  return (
    <div className="space-y-10" data-testid="efek-cursor-constellation-thread">
      <OriasPlaygroundCard
        title="01. Constellation Thread (Benang Rasi Bintang Tipis)"
        description="Titik bintang mungil terhubung benang cahaya prisma super tipis yang hanya tertinggal di belakang lintasan gerak kursor lalu memudar bersih — ringan, tajam, dan magis!"
        testId="efek-cursor-constellation-thread-playground"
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
                  exp.setCursorTrail(isGlobalActive ? 'none' : 'constellation-thread');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          <OriasCursorTrail
            scope="container"
            variant="constellation-thread"
            intensity={intensity}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none transition-colors ${
              darkStage
                ? 'border-[#93D2FF]/65 bg-gradient-to-br from-[#17153A] via-[#121D38] to-[#1D153A] text-white'
                : 'border-[#C5D5F8] bg-gradient-to-br from-[#F4F9FF] via-[#FFFFFF] to-[#FBF5FF] text-[#1A1429]'
            }`}
            testId="demo-cursor-constellation-thread"
          >
            <span className="text-4xl text-[#7C5AF0]">✧</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Hubungkan Rasi Bintang di Sepanjang Gerak Kursor!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Garis rasi tipis & titik bintang kecil tertinggal bersih tanpa membebani pointer
            </p>
          </OriasCursorTrail>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Constellation Thread
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
