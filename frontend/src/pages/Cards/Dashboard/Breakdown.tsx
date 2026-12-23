import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasBadge,
  OriasBreakdownCard,
  OriasButton,
  OriasPlaygroundCard,
  type OriasBreakdownSegment,
} from '@orias/ui';

const TRAFFIC_SEGMENTS: readonly OriasBreakdownSegment[] = [
  { id: 'organic', label: 'Pencarian Organik', value: 21400, formattedValue: '21,4 rb', tone: 'prism' },
  { id: 'direct', label: 'Akses Langsung', value: 13800, formattedValue: '13,8 rb', tone: 'ice' },
  { id: 'social', label: 'Media Sosial', value: 8900, formattedValue: '8,9 rb', tone: 'citrine' },
  { id: 'referral', label: 'Rujukan Mitra', value: 4820, formattedValue: '4,8 rb', tone: 'emerald' },
];

const BUDGET_SEGMENTS: readonly OriasBreakdownSegment[] = [
  { id: 'ops', label: 'Operasional', value: 52, formattedValue: 'Rp 52 jt', tone: 'prism' },
  { id: 'infra', label: 'Infrastruktur Cloud', value: 31, formattedValue: 'Rp 31 jt', tone: 'ice' },
  { id: 'growth', label: 'Akuisisi & Iklan', value: 24, formattedValue: 'Rp 24 jt', tone: 'citrine' },
  { id: 'reserve', label: 'Dana Cadangan', value: 13, formattedValue: 'Rp 13 jt', tone: 'emerald' },
];

const BREAKDOWN_CODE_TABS = [
  {
    id: 'usage',
    label: 'Pemakaian React',
    title: 'OriasBreakdownCard.tsx — Bar Proporsi Tersegmentasi & Legend Interaktif',
    code: `import { OriasBreakdownCard } from '@bayuharlanpriangga/orias-ui';

<OriasBreakdownCard
  eyebrow="Kanal Akuisisi"
  title="Sumber Lalu Lintas"
  totalLabel="48.920 sesi"
  caption="30 hari terakhir · arahkan kursor ke segmen"
  segments={[
    { id: 'organic', label: 'Pencarian Organik', value: 21400, formattedValue: '21,4 rb', tone: 'prism' },
    { id: 'direct', label: 'Akses Langsung', value: 13800, formattedValue: '13,8 rb', tone: 'ice' },
    { id: 'social', label: 'Media Sosial', value: 8900, formattedValue: '8,9 rb', tone: 'citrine' },
    { id: 'referral', label: 'Rujukan Mitra', value: 4820, formattedValue: '4,8 rb', tone: 'emerald' },
  ]}
/>`,
  },
] as const;

export function Breakdown() {
  const [loading, setLoading] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div className="space-y-10" data-testid="cards-dashboard-breakdown">
      <OriasPlaygroundCard
        title="01. Breakdown"
        padding="lg"
        testId="cards-breakdown-playground"
        headerAction={
          <OriasButton
            variant={loading ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setLoading((v) => !v)}
          >
            {loading ? 'Tampilkan Data' : 'Uji Loading'}
          </OriasButton>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <OriasBreakdownCard
            title="Sumber Lalu Lintas"
            totalLabel="48.920 sesi"
            caption="30 hari terakhir"
            iconId="globe"
            loading={loading}
            segments={TRAFFIC_SEGMENTS}
            onSegmentClick={(seg) => setPicked(seg.label)}
            headerAction={
              <OriasBadge shape="cloud" tone="ice" size="sm">
                30 Hari
              </OriasBadge>
            }
          />

          <OriasBreakdownCard
            title="Distribusi Anggaran"
            totalLabel="Rp 120 jt"
            caption="Realisasi kuartal IV"
            iconId="pie-chart"
            loading={loading}
            segments={BUDGET_SEGMENTS}
            onSegmentClick={(seg) => setPicked(seg.label)}
          />
        </div>

        {picked && !loading && (
          <p className="mt-4 text-xs font-medium text-[#5227CC]">
            ✦ Segmen dipilih: <strong>{picked}</strong>
          </p>
        )}
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Breakdown
        </h2>
        <CodeBlock tabs={BREAKDOWN_CODE_TABS} />
      </section>
    </div>
  );
}
