import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasButton,
  OriasChecklistCard,
  OriasPlaygroundCard,
  type OriasChecklistItem,
} from '@orias/ui';

const INITIAL_STEPS: OriasChecklistItem[] = [
  {
    id: 'step-profile',
    label: 'Lengkapi identitas ruang kerja',
    description: 'Unggah logo, zona waktu, dan mata uang utama laporan.',
    completed: true,
    metaBadge: '1 mnt',
  },
  {
    id: 'step-domain',
    label: 'Hubungkan domain & webhook produksi',
    description: 'Verifikasi DNS agar notifikasi transaksi berjalan real-time.',
    completed: true,
    metaBadge: '2 mnt',
  },
  {
    id: 'step-team',
    label: 'Undang anggota tim inti',
    description: 'Tambahkan peran Admin, Analis, atau Keuangan sesuai kebutuhan.',
    completed: false,
    metaBadge: '2 mnt',
    actionLabel: 'Undang',
  },
  {
    id: 'step-billing',
    label: 'Aktifkan metode pembayaran otomatis',
    description: 'Hindari jeda layanan saat kuota bulanan diperbarui.',
    completed: false,
    metaBadge: 'Wajib',
    actionLabel: 'Atur',
  },
];

const CHECKLIST_CODE_TABS = [
  {
    id: 'usage',
    label: 'Pemakaian React',
    title: 'OriasChecklistCard.tsx — Panduan Onboarding & Setup Ruang Kerja',
    code: `import { OriasChecklistCard } from '@bayuharlanpriangga/orias-ui';

<OriasChecklistCard
  eyebrow="Panduan Mulai Cepat"
  title="Persiapan Ruang Kerja"
  subtitle="Selesaikan 4 langkah awal untuk membuka semua analitik"
  items={steps}
  onToggleItem={(id, next) => toggleStep(id, next)}
  onItemAction={(item) => console.log('buka aksi', item.id)}
/>`,
  },
] as const;

export function Checklist() {
  const [steps, setSteps] = useState<OriasChecklistItem[]>(INITIAL_STEPS);
  const [loading, setLoading] = useState(false);

  const toggleStep = (id: string, nextCompleted: boolean) => {
    setSteps((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: nextCompleted } : item,
      ),
    );
  };

  const resetSteps = () => {
    setSteps(INITIAL_STEPS);
  };

  return (
    <div className="space-y-10" data-testid="cards-dashboard-checklist">
      <OriasPlaygroundCard
        title="01. Checklist"
        padding="lg"
        testId="cards-checklist-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasButton variant="ice" size="sm" onClick={resetSteps}>
              Reset Langkah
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
        <div className="max-w-2xl mx-auto">
          <OriasChecklistCard
            title="Persiapan Ruang Kerja"
            loading={loading}
            items={steps}
            onToggleItem={toggleStep}
            onItemAction={(item) => toggleStep(item.id, true)}
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Checklist
        </h2>
        <CodeBlock tabs={CHECKLIST_CODE_TABS} />
      </section>
    </div>
  );
}
