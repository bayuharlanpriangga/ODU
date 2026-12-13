import { useMemo, useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  HD_CONNECTION_DYNAMIC_META,
  OriasBadge,
  OriasHumanDesignSynastryChart,
  OriasPlaygroundCard,
  computeHumanDesignSynastry,
  type OriasHdSelection,
  type OriasHdSynastryPerson,
} from '@orias/ui';

const PERSON_BAYU: OriasHdSynastryPerson = {
  name: 'Bayu',
  subtitle: 'Manifesting Generator 3/5',
  designActivations: [
    { planet: 'sun', gate: 34, line: 5 },
    { planet: 'earth', gate: 20, line: 5 },
    { planet: 'north-node', gate: 10, line: 2 },
    { planet: 'south-node', gate: 15, line: 2 },
    { planet: 'moon', gate: 40, line: 4 },
    { planet: 'mercury', gate: 57, line: 3 },
    { planet: 'venus', gate: 6, line: 1 },
    { planet: 'mars', gate: 42, line: 6 },
    { planet: 'jupiter', gate: 1, line: 2 },
    { planet: 'saturn', gate: 53, line: 4 },
    { planet: 'uranus', gate: 64, line: 5 },
    { planet: 'neptune', gate: 41, line: 1 },
    { planet: 'pluto', gate: 38, line: 3 },
  ],
  personalityActivations: [
    { planet: 'sun', gate: 34, line: 3 },
    { planet: 'earth', gate: 37, line: 3 },
    { planet: 'north-node', gate: 8, line: 6 },
    { planet: 'south-node', gate: 14, line: 6 },
    { planet: 'moon', gate: 59, line: 2 },
    { planet: 'mercury', gate: 23, line: 5 },
    { planet: 'venus', gate: 25, line: 4 },
    { planet: 'mars', gate: 3, line: 1 },
    { planet: 'jupiter', gate: 24, line: 3 },
    { planet: 'saturn', gate: 50, line: 2 },
    { planet: 'uranus', gate: 19, line: 6 },
    { planet: 'neptune', gate: 60, line: 4 },
    { planet: 'pluto', gate: 58, line: 2 },
  ],
};

const PERSON_WILLY: OriasHdSynastryPerson = {
  name: 'Willy',
  subtitle: 'Splenic Projector 4/6',
  designActivations: [
    { planet: 'sun', gate: 48, line: 6 },
    { planet: 'earth', gate: 16, line: 6 },
    { planet: 'north-node', gate: 7, line: 3 },
    { planet: 'south-node', gate: 13, line: 3 },
    { planet: 'moon', gate: 43, line: 2 },
    { planet: 'mercury', gate: 23, line: 5 },
    { planet: 'venus', gate: 11, line: 4 },
    { planet: 'mars', gate: 57, line: 1 },
    { planet: 'jupiter', gate: 33, line: 6 },
    { planet: 'saturn', gate: 18, line: 2 },
    { planet: 'uranus', gate: 62, line: 4 },
    { planet: 'neptune', gate: 64, line: 1 },
    { planet: 'pluto', gate: 32, line: 5 },
  ],
  personalityActivations: [
    { planet: 'sun', gate: 31, line: 4 },
    { planet: 'earth', gate: 41, line: 4 },
    { planet: 'north-node', gate: 56, line: 1 },
    { planet: 'south-node', gate: 60, line: 1 },
    { planet: 'moon', gate: 10, line: 3 },
    { planet: 'mercury', gate: 17, line: 6 },
    { planet: 'venus', gate: 1, line: 2 },
    { planet: 'mars', gate: 26, line: 5 },
    { planet: 'jupiter', gate: 48, line: 4 },
    { planet: 'saturn', gate: 22, line: 3 },
    { planet: 'uranus', gate: 47, line: 2 },
    { planet: 'neptune', gate: 25, line: 6 },
    { planet: 'pluto', gate: 52, line: 1 },
  ],
};

const HD_SYNASTRY_CODE_TABS = [
  {
    id: 'component',
    label: 'OriasHumanDesignSynastryChart',
    title: 'ConnectionBodyGraph.tsx — Komponen Khusus Human Design Synastry',
    code: `import { OriasHumanDesignSynastryChart } from '@bayuharlanpriangga/orias-ui';

// Terpisah total dari OriasHumanDesignChart (single natal)
// agar BodyGraph tunggal tetap murni tanpa UI synastry.
export function ConnectionBodyGraph() {
  return (
    <OriasHumanDesignSynastryChart
      personA={{
        name: 'Bayu',
        designActivations: bayuDesign,
        personalityActivations: bayuPersonality,
      }}
      personB={{
        name: 'Willy',
        designActivations: willyDesign,
        personalityActivations: willyPersonality,
      }}
    />
  );
}`,
  },
  {
    id: 'engine',
    label: 'Engine Connection',
    title: 'humanDesignSynastry.ts — Deteksi Electromagnetic & Tema Koneksi',
    code: `import { computeHumanDesignSynastry } from '@bayuharlanpriangga/orias-ui';

const conn = computeHumanDesignSynastry(bayu, willy);

console.log(conn.theme.ratio);                 // '8-1' | '9-0' | '7-2' | ...
console.log(conn.electromagneticChannels);     // Kanal percikan A + B
console.log(conn.companionshipChannels);       // Kanal penuh dimiliki bersama
console.log(conn.dominanceChannels);           // Kanal dominansi satu pihak
console.log(conn.compromiseChannels);          // Kanal kompromi`,
  },
] as const;

export function Synastry() {
  const [selection, setSelection] = useState<OriasHdSelection>(null);

  const computed = useMemo(
    () => computeHumanDesignSynastry(PERSON_BAYU, PERSON_WILLY),
    []
  );

  return (
    <div className="space-y-10 pb-12" data-testid="charts-subpage-hd-synastry">
      <OriasPlaygroundCard
        title="01. Synastry Human Design"
        testId="charts-hd-synastry-playground"
        padding="lg"
        footer="Klik pusat energi, kanal, atau gate untuk menyorot dinamika koneksi. Bintang Citrine menandai kanal Electromagnetic hasil penyatuan gate kedua pihak."
      >
        <div className="space-y-6">
          <OriasHumanDesignSynastryChart
            personA={PERSON_BAYU}
            personB={PERSON_WILLY}
            selection={selection}
            onSelectionChange={setSelection}
            testId="demo-hd-synastry-chart"
          />

          {/* Compact Interactive Connection Channel Directory */}
          <div className="max-w-[828px] mx-auto pt-4 border-t border-[#E8EEF7] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                  DINAMIKA KANAL KONEKSI
                </p>
                <p className="text-xs font-bold text-[#1A1429] mt-0.5">
                  {computed.theme.ratio} · {computed.theme.label} — {computed.theme.description}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {computed.connectionChannels.map((item) => {
                const dyn = HD_CONNECTION_DYNAMIC_META[item.dynamic];
                const isSelected =
                  selection?.kind === 'channel' && selection.channelId === item.channel.id;
                return (
                  <button
                    key={item.channel.id}
                    type="button"
                    onClick={() =>
                      setSelection(
                        isSelected ? null : { kind: 'channel', channelId: item.channel.id }
                      )
                    }
                    className={`p-2.5 rounded-[14px] border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-[#FFFDF2] border-[#FFD426] shadow-[0_3px_10px_-6px_rgba(229,184,0,0.45)]'
                        : 'bg-[#FAFBFD] border-[#E4EAF4] hover:border-[#93D2FF] hover:bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-extrabold text-[#1A1429]">
                        {item.channel.id}
                      </p>
                      <p className="text-[11px] font-semibold text-[#545A6E] truncate">
                        {item.channel.labelId}
                      </p>
                    </div>
                    <OriasBadge shape="cloud" tone={dyn.badgeTone} size="sm">
                      {dyn.label}
                    </OriasBadge>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Synastry Human Design
        </h2>
        <CodeBlock tabs={HD_SYNASTRY_CODE_TABS} />
      </section>
    </div>
  );
}
