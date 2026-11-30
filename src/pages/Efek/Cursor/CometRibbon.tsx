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
    id: 'comet-ribbon',
    label: 'Comet Ribbon',
    title: 'OriasCursorTrail — Style Comet Ribbon (Pita Ekor Komet 4 Warna)',
    code: `import { OriasCursorTrail } from '@bayuharlanpriangga/orias-ui';

export function AppWithCometCursor() {
  return <OriasCursorTrail variant="comet-ribbon" intensity="medium" />;
}`,
  },
] as const;

export function CometRibbon() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [darkStage, setDarkStage] = useState(false);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.cursorTrail === 'comet-ribbon';

  return (
    <div className="space-y-10" data-testid="efek-cursor-comet-ribbon">
      <OriasPlaygroundCard
        title="01. Comet Ribbon (Pita Ekor Komet 4 Warna)"
        description="Pita cahaya komet mulus bergradien Ungu Royal → Biru Ice → Kuning Citrine yang meluncur elastis di belakang kursor lengkap dengan kepala bintang kecil!"
        testId="efek-cursor-comet-ribbon-playground"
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
                  exp.setCursorTrail(isGlobalActive ? 'none' : 'comet-ribbon');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          <OriasCursorTrail
            scope="container"
            variant="comet-ribbon"
            intensity={intensity}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none transition-colors ${
              darkStage
                ? 'border-[#7C5AF0]/65 bg-gradient-to-br from-[#1C1438] via-[#151128] to-[#0F2140] text-white'
                : 'border-[#B8CEF2] bg-gradient-to-br from-[#FFFFFF] via-[#F9F7FF] to-[#EEF7FF] text-[#1A1429]'
            }`}
            testId="demo-cursor-comet-ribbon"
          >
            <span className="text-4xl text-[#5227CC]">☄</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Gerakkan Kursor Melingkar di Area Ini!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Pita komet 4 warna akan melukis lintasan gerak kursor secara mulus
            </p>
          </OriasCursorTrail>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Comet Ribbon
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
