import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasEmptyState,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasEmptyIllustration,
} from '@orias/ui';

interface EmptyPreset {
  id: OriasEmptyIllustration;
  label: string;
  title: string;
  description: string;
  actionLabel: string;
  secondaryLabel?: string;
}

const EMPTY_PRESETS: readonly EmptyPreset[] = [
  {
    id: 'empty',
    label: 'Kosong',
    title: 'Belum Ada Proyek Tersimpan',
    description: 'Mulai buat ruang kerja pertamamu untuk menyusun komponen dan token desain Orias.',
    actionLabel: 'Buat Proyek Baru',
    secondaryLabel: 'Impor Template',
  },
  {
    id: 'search',
    label: 'Pencarian Nihil',
    title: 'Hasil Tidak Ditemukan',
    description: 'Coba ubah kata kunci pencarian atau atur ulang filter aktif agar semua item muncul kembali.',
    actionLabel: 'Reset Filter',
  },
  {
    id: 'inbox',
    label: 'Kotak Masuk',
    title: 'Semua Pesan Sudah Terbaca',
    description: 'Tidak ada notifikasi tertunda saat ini. Kamu siap melanjutkan pekerjaan dengan tenang.',
    actionLabel: 'Muat Ulang',
  },
  {
    id: 'offline',
    label: 'Offline',
    title: 'Koneksi Sedang Terputus',
    description: 'Periksa jaringan internetmu lalu coba hubungkan ulang untuk menyinkronkan perubahan terbaru.',
    actionLabel: 'Coba Lagi',
  },
  {
    id: 'error',
    label: 'Error',
    title: 'Terjadi Gangguan Sementara',
    description: 'Server sedang memulihkan koneksi. Data kamu tetap aman — silakan muat ulang beberapa saat lagi.',
    actionLabel: 'Muat Ulang Halaman',
    secondaryLabel: 'Laporkan Masalah',
  },
];

const EMPTY_CODE_TABS = [
  {
    id: 'basic',
    label: 'OriasEmptyState',
    title: 'OriasEmptyState.tsx — Diorama Snowglobe Kristal 3D + Portal Aksi Reaktif',
    code: `import { OriasEmptyState } from '@bayuharlanpriangga/orias-ui';

export function EmptyProjectsView({ onCreate }: { onCreate: () => void }) {
  return (
    <OriasEmptyState
      illustration="empty" // 'empty' | 'search' | 'inbox' | 'offline' | 'error' | ReactNode
      title="Belum Ada Proyek Tersimpan"
      description="Mulai buat ruang kerja pertamamu untuk menyusun komponen dan token desain."
      actionLabel="Buat Proyek Baru"
      onAction={onCreate}
      secondaryActionLabel="Impor Template"
    />
  );
}`,
  },
] as const;

export function EmptyState() {
  const [kind, setKind] = useState<OriasEmptyIllustration>('empty');
  const [lastClick, setLastClick] = useState<string | null>(null);

  const active = EMPTY_PRESETS.find((p) => p.id === kind) ?? EMPTY_PRESETS[0];

  return (
    <div className="space-y-10" data-testid="notifications-subpage-empty-state">
      <OriasPlaygroundCard
        title="01. Empty State"
        padding="lg"
        testId="notifications-empty-state-playground"
        headerAction={
          <OriasTabs<OriasEmptyIllustration>
            ariaLabel="Pilih variasi ilustrasi Empty State"
            value={kind}
            onChange={(next) => {
              setKind(next);
              setLastClick(null);
            }}
            size="xs"
            tabs={EMPTY_PRESETS.map((p) => ({ id: p.id, label: p.label }))}
          />
        }
        footer={
          lastClick ? (
            <span className="font-mono text-[11px] font-bold text-[#5227CC]">{lastClick}</span>
          ) : undefined
        }
      >
        <OriasEmptyState
          illustration={active.id}
          title={active.title}
          description={active.description}
          actionLabel={active.actionLabel}
          onAction={() => setLastClick(`Aksi utama "${active.actionLabel}" dijalankan`)}
          secondaryActionLabel={active.secondaryLabel}
          onSecondaryAction={
            active.secondaryLabel
              ? () => setLastClick(`Aksi sekunder "${active.secondaryLabel}" dijalankan`)
              : undefined
          }
          frameless
          testId="demo-empty-state"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Empty State
        </h2>
        <CodeBlock tabs={EMPTY_CODE_TABS} />
      </section>
    </div>
  );
}
