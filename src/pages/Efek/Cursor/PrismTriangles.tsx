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
    id: 'prism-triangles',
    label: 'Prism Triangles',
    title: 'OriasCursorTrail — Style Prism Triangles (Serpihan Prisma Melayang)',
    code: `import { OriasCursorTrail } from '@bayuharlanpriangga/orias-ui';

export function AppWithPrismTrianglesCursor() {
  return <OriasCursorTrail variant="prism-triangles" intensity="medium" />;
}`,
  },
] as const;

export function PrismTriangles() {
  const [intensity, setIntensity] = useState<OriasClickEffectIntensity>('medium');
  const [darkStage, setDarkStage] = useState(false);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.cursorTrail === 'prism-triangles';

  return (
    <div className="space-y-10" data-testid="efek-cursor-prism-triangles">
      <OriasPlaygroundCard
        title="01. Prism Triangles (Serpihan Prisma Melayang)"
        description="Pecahan segitiga kristal geometris dengan tepi kilau putih yang berputar lembut dan menyebar ringan sepanjang lintasan kursor."
        testId="efek-cursor-prism-triangles-playground"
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
                  exp.setCursorTrail(isGlobalActive ? 'none' : 'prism-triangles');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          <OriasCursorTrail
            scope="container"
            variant="prism-triangles"
            intensity={intensity}
            className={`h-[280px] rounded-[22px] border-2 border-dashed flex flex-col items-center justify-center text-center px-6 select-none transition-colors ${
              darkStage
                ? 'border-[#93D2FF]/65 bg-gradient-to-br from-[#191538] via-[#131832] to-[#0D2446] text-white'
                : 'border-[#B5C6F0] bg-gradient-to-br from-[#F7F4FF] via-[#FFFFFF] to-[#EFF7FF] text-[#1A1429]'
            }`}
            testId="demo-cursor-prism-triangles"
          >
            <span className="text-4xl text-[#7C5AF0]">△</span>
            <p className="font-display text-lg font-extrabold mt-2">
              Goreskan Kursor untuk Jejak Prisma Kristal!
            </p>
            <p className={`text-xs mt-1 ${darkStage ? 'text-[#C6D3F5]' : 'text-[#545A6E]'}`}>
              Segitiga kristal geometris berputar ceria di sepanjang lintasan mouse
            </p>
          </OriasCursorTrail>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Prism Triangles
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
