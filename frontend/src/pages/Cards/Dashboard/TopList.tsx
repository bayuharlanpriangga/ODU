import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasBadge,
  OriasButton,
  OriasPlaygroundCard,
  OriasTopListCard,
  type OriasTopListItem,
} from '@orias/ui';

const TOP_PRODUCTS: readonly OriasTopListItem[] = [
  {
    id: 'p1',
    label: 'Paket Ametis Skala',
    subtitle: 'Langganan tahunan · 184 tim',
    value: 94.2,
    formattedValue: 'Rp 94,2 jt',
    delta: '+24%',
    deltaDirection: 'up',
    iconId: 'crown',
    tone: 'prism',
  },
  {
    id: 'p2',
    label: 'Paket Perak Dasar',
    subtitle: 'Langganan bulanan · 312 tim',
    value: 68.5,
    formattedValue: 'Rp 68,5 jt',
    delta: '+14%',
    deltaDirection: 'up',
    iconId: 'crystal',
    tone: 'ice',
  },
  {
    id: 'p3',
    label: 'Add-on Penyimpanan 1 TB',
    subtitle: 'Ekspansi kapasitas · 92 tim',
    value: 41.0,
    formattedValue: 'Rp 41,0 jt',
    delta: '+9%',
    deltaDirection: 'up',
    iconId: 'cloud',
    tone: 'citrine',
  },
  {
    id: 'p4',
    label: 'Paket Audit Keamanan',
    subtitle: 'Retensi log 3 tahun · 28 tim',
    value: 26.8,
    formattedValue: 'Rp 26,8 jt',
    delta: '-2%',
    deltaDirection: 'down',
    iconId: 'shield',
    tone: 'emerald',
  },
];

const TOP_CONTRIBUTORS: readonly OriasTopListItem[] = [
  {
    id: 'u1',
    label: 'Nadia Kusuma',
    subtitle: 'Enterprise Account Lead',
    value: 48,
    formattedValue: '48 deal',
    avatarName: 'Nadia Kusuma',
    tone: 'citrine',
  },
  {
    id: 'u2',
    label: 'Raka Pratama',
    subtitle: 'Growth Strategist',
    value: 39,
    formattedValue: '39 deal',
    avatarName: 'Raka Pratama',
    tone: 'ice',
  },
  {
    id: 'u3',
    label: 'Sinta Wijaya',
    subtitle: 'Solutions Partner',
    value: 31,
    formattedValue: '31 deal',
    avatarName: 'Sinta Wijaya',
    tone: 'prism',
  },
  {
    id: 'u4',
    label: 'Bima Mahendra',
    subtitle: 'Regional Manager',
    value: 22,
    formattedValue: '22 deal',
    avatarName: 'Bima Mahendra',
    tone: 'emerald',
  },
];

const TOPLIST_CODE_TABS = [
  {
    id: 'usage',
    label: 'Pemakaian React',
    title: 'OriasTopListCard.tsx — Leaderboard & Peringkat Item Teratas',
    code: `import { OriasTopListCard } from '@bayuharlanpriangga/orias-ui';

<OriasTopListCard
  eyebrow="Performa Produk"
  title="Produk Terlaris"
  subtitle="Kontribusi pendapatan 30 hari terakhir"
  items={[
    {
      id: 'p1',
      label: 'Paket Ametis Skala',
      subtitle: 'Langganan tahunan · 184 tim',
      value: 94.2,
      formattedValue: 'Rp 94,2 jt',
      delta: '+24%',
      deltaDirection: 'up',
      iconId: 'crown',
      tone: 'prism',
    },
  ]}
/>`,
  },
] as const;

export function TopList() {
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="space-y-10" data-testid="cards-dashboard-toplist">
      <OriasPlaygroundCard
        title="01. Top List"
        padding="lg"
        testId="cards-toplist-playground"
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
          <OriasTopListCard
            title="Produk Terlaris"
            subtitle="30 hari terakhir"
            iconId="trophy"
            loading={loading}
            items={TOP_PRODUCTS}
            onItemClick={(item, rank) => setSelected(`#${rank} ${item.label}`)}
            headerAction={
              <OriasBadge shape="sprout" tone="citrine" size="sm">
                Top 4
              </OriasBadge>
            }
          />

          <OriasTopListCard
            title="Kontributor Terbaik"
            subtitle="Kuartal IV"
            iconId="medal"
            loading={loading}
            items={TOP_CONTRIBUTORS}
            onItemClick={(item, rank) => setSelected(`#${rank} ${item.label}`)}
            headerAction={
              <OriasBadge shape="crown" tone="citrine" size="sm">
                Juara Q4
              </OriasBadge>
            }
          />
        </div>

        {selected && !loading && (
          <p className="mt-4 text-xs font-medium text-[#5227CC]">
            ✦ Item dipilih: <strong>{selected}</strong>
          </p>
        )}
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Top List
        </h2>
        <CodeBlock tabs={TOPLIST_CODE_TABS} />
      </section>
    </div>
  );
}
