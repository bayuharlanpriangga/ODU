import { useMemo, useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasAstrologyIcon,
  OriasAstrologySynastryChart,
  OriasPlaygroundCard,
  OriasScrollArea,
  computeSynastryAspects,
  getAstrologyIconById,
  type OriasSynastryPerson,
  type OriasSynastrySelection,
} from '@orias/ui';

const PERSON_BAYU: OriasSynastryPerson = {
  name: 'Bayu',
  subtitle: 'Leo Rising · Matahari Pisces · Bulan Libra',
  ascendant: 132.4,
  midheaven: 38.2,
  placements: [
    { id: 'sun', longitude: 344.6 },
    { id: 'moon', longitude: 196.2 },
    { id: 'mercury', longitude: 332.8, retrograde: true },
    { id: 'venus', longitude: 14.5 },
    { id: 'mars', longitude: 112.4 },
    { id: 'jupiter', longitude: 224.8 },
    { id: 'saturn', longitude: 311.5 },
    { id: 'uranus', longitude: 48.2 },
    { id: 'neptune', longitude: 356.1 },
    { id: 'pluto', longitude: 298.4, retrograde: true },
    { id: 'north-node', longitude: 22.7 },
    { id: 'chiron', longitude: 18.2 },
    { id: 'lilith', longitude: 148.9 },
    { id: 'fortune', longitude: 280.8 },
  ],
};

const PERSON_WILLY: OriasSynastryPerson = {
  name: 'Willy',
  subtitle: 'Libra Rising · Matahari Gemini · Venus Aquarius',
  ascendant: 188.5,
  midheaven: 102.0,
  placements: [
    { id: 'sun', longitude: 74.2 },
    { id: 'moon', longitude: 194.8 },
    { id: 'mercury', longitude: 82.6 },
    { id: 'venus', longitude: 314.5 },
    { id: 'mars', longitude: 158.3 },
    { id: 'jupiter', longitude: 274.1 },
    { id: 'saturn', longitude: 16.4, retrograde: true },
    { id: 'uranus', longitude: 38.9 },
    { id: 'neptune', longitude: 352.4 },
    { id: 'pluto', longitude: 301.2 },
    { id: 'north-node', longitude: 126.5 },
    { id: 'chiron', longitude: 11.4 },
    { id: 'lilith', longitude: 236.2 },
    { id: 'fortune', longitude: 309.1 },
  ],
};

const SYNASTRY_CODE_TABS = [
  {
    id: 'component',
    label: 'Komponen Synastry Chart',
    title: 'SynastryWheelCard.tsx — Pemakaian OriasAstrologySynastryChart',
    code: `import { OriasAstrologySynastryChart } from '@bayuharlanpriangga/orias-ui';

export function SynastryWheelCard() {
  return (
    <OriasAstrologySynastryChart
      personA={{
        name: 'Bayu',
        ascendant: 132.4,
        midheaven: 38.2,
        placements: [
          { id: 'sun', longitude: 344.6 },
          { id: 'moon', longitude: 196.2 },
          { id: 'venus', longitude: 14.5 },
        ],
      }}
      personB={{
        name: 'Willy',
        ascendant: 188.5,
        midheaven: 102.0,
        placements: [
          { id: 'sun', longitude: 74.2 },
          { id: 'moon', longitude: 194.8 },
          { id: 'venus', longitude: 314.5 },
        ],
      }}
    />
  );
}`,
  },
  {
    id: 'utils',
    label: 'Kalkulasi Aspek Lintas & House Overlay',
    title: 'synastryMath.ts — Aspek A ↔ B & House Overlay',
    code: `import {
  buildEqualHouseCusps,
  computeSynastryAspects,
  computeSynastryHouseOverlays,
} from '@bayuharlanpriangga/orias-ui';

const crossAspects = computeSynastryAspects(bayuPlacements, willyPlacements);
const overlays = computeSynastryHouseOverlays(
  willyPlacements,
  buildEqualHouseCusps(132.4)
);`,
  },
] as const;

export function Synastry() {
  const [swapped, setSwapped] = useState(false);
  const [selection, setSelection] = useState<OriasSynastrySelection | null>(null);

  const innerPerson = swapped ? PERSON_WILLY : PERSON_BAYU;
  const outerPerson = swapped ? PERSON_BAYU : PERSON_WILLY;

  const topAspects = useMemo(
    () => computeSynastryAspects(innerPerson.placements, outerPerson.placements, 0.85).slice(0, 12),
    [innerPerson.placements, outerPerson.placements]
  );

  return (
    <div className="space-y-10 pb-12" data-testid="charts-subpage-astrology-synastry">
      <OriasPlaygroundCard
        title="01. Synastry Chart"
        testId="charts-astrology-synastry-playground"
        padding="lg"
        footer="Klik planet di orbit dalam (Amethyst) atau orbit luar (Ruby-Rose) untuk menyorot aspek lintas A ↔ B dan melihat House Overlay."
      >
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-7 flex justify-center">
            <OriasAstrologySynastryChart
              personA={PERSON_BAYU}
              personB={PERSON_WILLY}
              swapped={swapped}
              onSwapChange={setSwapped}
              selection={selection}
              onSelectionChange={setSelection}
              size={500}
              testId="demo-synastry-chart"
              className="w-full"
            />
          </div>

          <div className="xl:col-span-5 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E8EEF7]">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E11D48]">
                  ASPEK LINTAS TERKUAT
                </p>
                <p className="text-xs font-bold text-[#1A1429] mt-0.5">
                  {innerPerson.name} · {outerPerson.name}
                </p>
              </div>
              {selection && (
                <button
                  type="button"
                  onClick={() => setSelection(null)}
                  className="font-mono text-[11px] font-semibold text-[#5227CC] hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <OriasScrollArea
              surface="inset"
              edgeInset={6}
              depKey={topAspects.length}
              viewportClassName="space-y-1.5 max-h-[500px]"
            >
              {topAspects.map((asp) => {
                const metaA = getAstrologyIconById(asp.fromA);
                const metaB = getAstrologyIconById(asp.toB);
                const isSelected =
                  (selection?.owner === 'inner' && selection.planetId === asp.fromA) ||
                  (selection?.owner === 'outer' && selection.planetId === asp.toB);

                return (
                  <button
                    key={asp.id}
                    type="button"
                    onClick={() => setSelection({ owner: 'inner', planetId: asp.fromA })}
                    className={`w-full px-3 py-2 rounded-[12px] border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFF5F8] border-[#E11D48] shadow-[0_2px_8px_rgba(225,29,72,0.12)]'
                        : 'bg-[#FAFBFD] border-[#E4EAF4] hover:border-[#93D2FF] hover:bg-white'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#5227CC]">
                        <OriasAstrologyIcon id={asp.fromA} size={17} showSpark={false} />
                        <span className="truncate">{metaA?.label ?? asp.fromA}</span>
                      </span>
                      <span
                        className="font-mono text-xs font-extrabold px-1.5 py-0.5 rounded-md bg-white border border-[#E2E8F0]"
                        style={{ color: asp.color }}
                      >
                        {asp.symbol}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#E11D48]">
                        <OriasAstrologyIcon id={asp.toB} size={17} showSpark={false} />
                        <span className="truncate">{metaB?.label ?? asp.toB}</span>
                      </span>
                    </span>
                    <span className="font-mono text-[10.5px] font-bold text-[#545A6E] shrink-0">
                      {asp.orb}°
                    </span>
                  </button>
                );
              })}
            </OriasScrollArea>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Synastry Chart
        </h2>
        <CodeBlock tabs={SYNASTRY_CODE_TABS} />
      </section>
    </div>
  );
}
