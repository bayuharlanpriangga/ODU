import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasQuotaCard,
} from '@orias/ui';

const QUOTA_CODE_TABS = [
  {
    id: 'usage',
    label: 'Pemakaian React',
    title: 'OriasQuotaCard.tsx — Kuota & Target dengan Threshold Otomatis',
    code: `import { OriasQuotaCard } from '@bayuharlanpriangga/orias-ui';

<OriasQuotaCard
  title="Permintaan API Bulanan"
  subtitle="Reset otomatis 1 Jan 2027"
  iconId="terminal"
  used={462000}
  limit={500000}
  usedLabel="462 rb"
  limitLabel="500 rb"
  unit="req"
  warningAt={75}
  criticalAt={90}
  actionLabel="Perluas Kuota"
  onAction={() => console.log('upgrade')}
/>`,
  },
  {
    id: 'threshold',
    label: 'Threshold Warna',
    title: 'Aura Otomatis: Aman (Emerald) → Mendekati Batas (Citrine) → Hampir Penuh (Rose)',
    code: `// < warningAt (75%)  -> status 'safe'     (Emerald)
// >= warningAt       -> status 'warning'  (Citrine)
// >= criticalAt (90) -> status 'critical' (Rose + Live Pulse)`,
  },
] as const;

export function Quota() {
  const [apiUsed, setApiUsed] = useState(462_000);
  const [loading, setLoading] = useState(false);

  const cycleApiUsage = () => {
    setApiUsed((prev) =>
      prev >= 450_000 ? 220_000 : prev >= 380_000 ? 462_000 : 405_000,
    );
  };

  return (
    <div className="space-y-10" data-testid="cards-dashboard-quota">
      <OriasPlaygroundCard
        title="01. Quota"
        padding="lg"
        testId="cards-quota-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasButton variant="ice" size="sm" onClick={cycleApiUsage}>
              Simulasi Beban API
            </OriasButton>
            <OriasButton
              variant={loading ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setLoading((v) => !v)}
            >
              {loading ? 'Tampilkan Data' : 'Uji Loading'}
            </OriasButton>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <OriasQuotaCard
            title="Penyimpanan Awan"
            subtitle="Paket Ametis Skala"
            iconId="cloud"
            used={42}
            limit={100}
            unit="GB"
            loading={loading}
            actionLabel="Kelola Berkas"
          />

          <OriasQuotaCard
            title="Anggota Ruang Kerja"
            subtitle="Lisensi kursi aktif"
            iconId="users"
            used={20}
            limit={25}
            unit="kursi"
            loading={loading}
            actionLabel="Undang Tim"
          />

          <OriasQuotaCard
            title="Permintaan API"
            subtitle="Reset 1 Jan 2027"
            iconId="terminal"
            used={apiUsed}
            limit={500_000}
            usedLabel={`${Math.round(apiUsed / 1000)} rb`}
            limitLabel="500 rb"
            unit="req"
            loading={loading}
            actionLabel="Upgrade Paket"
            onAction={cycleApiUsage}
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Quota
        </h2>
        <CodeBlock tabs={QUOTA_CODE_TABS} />
      </section>
    </div>
  );
}
