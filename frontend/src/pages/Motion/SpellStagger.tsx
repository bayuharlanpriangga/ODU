import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasSpellStagger,
  OriasSvgIcon,
  OriasTabs,
  type OriasStaggerPattern,
} from '@orias/ui';

const STAGGER_CODE_TABS = [
  {
    id: 'spell-stagger',
    label: 'OriasSpellStagger',
    title: 'OriasSpellStagger.tsx — Gelombang Stagger Radial & Mantra',
    code: `import { useState } from 'react';
import { OriasSpellStagger } from '@bayuharlanpriangga/orias-ui';

export function ConstellationGrid() {
  const [origin, setOrigin] = useState(4);
  const [replay, setReplay] = useState(0);

  return (
    <OriasSpellStagger
      columns={3}
      pattern="radial"
      originIndex={origin}
      replayKey={replay}
      className="grid grid-cols-3 gap-3"
    >
      {Array.from({ length: 9 }).map((_, idx) => (
        <button
          key={idx}
          onClick={() => {
            setOrigin(idx);
            setReplay((k) => k + 1);
          }}
          className="rounded-[18px] border border-[#DCE5F5] bg-white p-4"
        >
          Rune #{idx + 1}
        </button>
      ))}
    </OriasSpellStagger>
  );
}`,
  },
] as const;

const SPELL_TILES = [
  { id: 'astro', label: 'Astrology', icon: 'astrology' },
  { id: 'bazi', label: 'BaZi', icon: 'bazi' },
  { id: 'num', label: 'Numerology', icon: 'numerology' },
  { id: 'hd', label: 'Human Design', icon: 'human-design' },
  { id: 'prism', label: 'Inti Prisma', icon: 'spark-prism' },
  { id: 'zwds', label: 'Zi Wei', icon: 'zi-wei-dou-shu' },
  { id: 'tzolkin', label: 'Tzolkin', icon: 'tzolkin' },
  { id: 'wand', label: 'Atelier', icon: 'wand' },
  { id: 'crown', label: 'Skins', icon: 'crown' },
] as const;

export function SpellStagger() {
  const [pattern, setPattern] = useState<OriasStaggerPattern>('radial');
  const [originIndex, setOriginIndex] = useState(4);
  const [replayKey, setReplayKey] = useState(0);

  const triggerFrom = (idx: number) => {
    setOriginIndex(idx);
    setReplayKey((k) => k + 1);
  };

  return (
    <div className="space-y-10" data-testid="motion-subpage-spell-stagger">
      <OriasPlaygroundCard
        title="03. Spell Stagger"
        padding="lg"
        testId="motion-spell-stagger-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<OriasStaggerPattern>
              ariaLabel="Pola rambat stagger"
              track="none"
              size="xs"
              value={pattern}
              onChange={(next) => {
                setPattern(next);
                setReplayKey((k) => k + 1);
              }}
              tabs={[
                { id: 'radial', label: 'Radial' },
                { id: 'diagonal', label: 'Diagonal' },
                { id: 'wave', label: 'Gelombang' },
                { id: 'linear', label: 'Berurutan' },
              ]}
            />
            <OriasButton
              size="sm"
              variant="outline"
              iconId="reset"
              onClick={() => setReplayKey((k) => k + 1)}
            >
              Putar Ulang
            </OriasButton>
          </div>
        }
      >
        <div className="w-full max-w-xl mx-auto space-y-4 py-3">
          <p className="text-center text-xs text-[#64748B]">
            Klik kartu mana saja untuk menjadikannya titik pusat gelombang mantra baru.
          </p>

          <OriasSpellStagger
            columns={3}
            pattern={pattern}
            originIndex={originIndex}
            replayKey={replayKey}
            stepMs={72}
            className="grid grid-cols-3 gap-3.5"
          >
            {SPELL_TILES.map((tile, idx) => {
              const isOrigin = idx === originIndex;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => triggerFrom(idx)}
                  className={`w-full rounded-[20px] border-2 p-4 flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer ${
                    isOrigin
                      ? 'border-[#5227CC] bg-gradient-to-b from-[#F5F0FF] to-white shadow-[0_12px_28px_-16px_rgba(82,39,204,0.45)]'
                      : 'border-[#E2EAF7] bg-white hover:border-[#93D2FF]'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-[14px] flex items-center justify-center ${
                      isOrigin ? 'bg-[#EFE9FF]' : 'bg-[#F6F9FE]'
                    }`}
                  >
                    <OriasSvgIcon id={tile.icon} size={22} />
                  </div>
                  <span className="font-display text-xs font-extrabold text-[#1A1429]">
                    {tile.label}
                  </span>
                </button>
              );
            })}
          </OriasSpellStagger>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Spell Stagger
        </h2>
        <CodeBlock tabs={[...STAGGER_CODE_TABS]} />
      </section>
    </div>
  );
}
