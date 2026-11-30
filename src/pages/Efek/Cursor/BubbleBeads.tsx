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
    id: 'bubble-beads',
    label: 'Bubble Beads',
    title: 'OriasCursorTrail — Style Bubble Beads (Gelembung Kristal Tertinggal)',
    code: `import { OriasCursorTrail } from '@bayuharlanpriangga/orias-ui';

export function AppWithBubbleCursor() {
  return <OriasCursorTrail variant="bubble-beads" intensity="medium" />;
}`,
  },
] as const;

export function BubbleBeads() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [darkStage, setDarkStage] = useState(false);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.cursorTrail === 'bubble-beads';

  return (
    <div className="space-y-10" data-testid="efek-cursor-bubble-beads">
      <OriasPlaygroundCard
        title="01. Bubble Beads (Gelembung Kristal Mengambang)"
        description="Gelembung kristal transparan dengan kilau putih yang hanya tertinggal saat kursor digerakkan, mengambang naik ringan lalu menghilang halus — tidak menggantung berat di pointer!"
        testId="efek-cursor-bubble-beads-playground"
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
                  exp.setCursorTrail(isGlobalActive ? 'none' : 'bubble-beads');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          <OriasCursorTrail
            scope="container"
            variant="bubble-beads"
            intensity={intensity}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none transition-colors ${
              darkStage
                ? 'border-[#49A6F2]/65 bg-gradient-to-br from-[#122244] via-[#151332] to-[#1D1540] text-white'
                : 'border-[#93D2FF] bg-gradient-to-br from-[#F2FAFF] via-[#FFFFFF] to-[#F5F2FF] text-[#1A1429]'
            }`}
            testId="demo-cursor-bubble-beads"
          >
            <span className="text-4xl text-[#49A6F2]">○</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Geser Kursor untuk Meniup Gelembung Kristal!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Gelembung ringan tertinggal di belakang gerak mouse & hilang saat berhenti
            </p>
          </OriasCursorTrail>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Bubble Beads
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
