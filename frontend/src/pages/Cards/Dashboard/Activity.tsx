import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasActivityCard,
  OriasButton,
  OriasPlaygroundCard,
  type OriasActivityItem,
} from '@orias/ui';

const TRANSACTION_FEED: readonly OriasActivityItem[] = [
  {
    id: 't1',
    title: 'Pembayaran Paket Ametis Skala',
    description: 'Faktur #INV-2026-0842 lunas melalui Virtual Account BCA',
    timestamp: '2 mnt lalu',
    iconId: 'wallet',
    tone: 'emerald',
    meta: '+Rp 890 rb',
    badge: 'Lunas',
    badgeTone: 'emerald',
  },
  {
    id: 't2',
    title: 'Webhook sinkronisasi terkirim',
    description: 'Event order.paid sukses terkirim ke endpoint produksi (200 OK)',
    timestamp: '14 mnt lalu',
    iconId: 'terminal',
    tone: 'ice',
    badge: '200 OK',
    badgeTone: 'ice',
  },
  {
    id: 't3',
    title: 'Peringatan kuota API 90%',
    description: 'Penggunaan bulan Desember mendekati batas 500.000 permintaan',
    timestamp: '48 mnt lalu',
    iconId: 'alert-chamfer',
    tone: 'citrine',
    badge: 'Perhatian',
    badgeTone: 'citrine',
  },
  {
    id: 't4',
    title: 'Permintaan pengembalian dana',
    description: 'Pesanan #ORD-9104 menunggu verifikasi admin keuangan',
    timestamp: '2 jam lalu',
    iconId: 'receipt',
    tone: 'rose',
    meta: '-Rp 290 rb',
    badge: 'Menunggu',
    badgeTone: 'rose',
  },
];

const TEAM_AUDIT_FEED: readonly OriasActivityItem[] = [
  {
    id: 'a1',
    title: 'Nadia Kusuma menerbitkan rilis v2.4',
    description: 'Deploy otomatis selesai ke lingkungan produksi tanpa gangguan',
    timestamp: 'Baru saja',
    actorName: 'Nadia Kusuma',
    tone: 'prism',
    badge: 'Produksi',
    badgeTone: 'prism',
  },
  {
    id: 'a2',
    title: 'Raka Pratama mengundang 3 anggota baru',
    description: 'Hak akses Editor diberikan pada ruang kerja Analitik',
    timestamp: '35 mnt lalu',
    actorName: 'Raka Pratama',
    tone: 'ice',
    badge: 'Akses Tim',
    badgeTone: 'ice',
  },
  {
    id: 'a3',
    title: 'Sinta Wijaya memperbarui kunci API',
    description: 'Rotasi token terjadwal telah aktif untuk layanan pembayaran',
    timestamp: '3 jam lalu',
    actorName: 'Sinta Wijaya',
    tone: 'emerald',
    badge: 'Keamanan',
    badgeTone: 'emerald',
  },
];

const ACTIVITY_CODE_TABS = [
  {
    id: 'usage',
    label: 'Pemakaian React',
    title: 'OriasActivityCard.tsx — Feed Aktivitas & Log Transaksi Compact',
    code: `import { OriasActivityCard } from '@bayuharlanpriangga/orias-ui';

<OriasActivityCard
  eyebrow="Riwayat Transaksi"
  title="Aktivitas Terbaru"
  liveLabel="Live"
  items={[
    {
      id: 't1',
      title: 'Pembayaran Paket Ametis Skala',
      description: 'Faktur #INV-2026-0842 lunas melalui Virtual Account BCA',
      timestamp: '2 mnt lalu',
      iconId: 'wallet',
      tone: 'emerald',
      meta: '+Rp 890 rb',
      badge: 'Lunas',
      badgeTone: 'emerald',
    },
  ]}
/>`,
  },
] as const;

export function Activity() {
  const [loading, setLoading] = useState(false);
  const [lastClicked, setLastClicked] = useState<string | null>(null);

  return (
    <div className="space-y-10" data-testid="cards-dashboard-activity">
      <OriasPlaygroundCard
        title="01. Activity"
        padding="lg"
        testId="cards-activity-playground"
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
          <OriasActivityCard
            title="Aktivitas Terbaru"
            liveLabel="Live"
            iconId="clock"
            loading={loading}
            items={TRANSACTION_FEED}
            onItemClick={(item) => setLastClicked(item.title)}
            footer={
              <>
                <span>4 kejadian terbaru</span>
                <OriasButton variant="outline" size="sm" iconId="arrow-right">
                  Lihat Semua
                </OriasButton>
              </>
            }
          />

          <OriasActivityCard
            title="Jejak Aktivitas Tim"
            iconId="users"
            badgeShape="shield"
            loading={loading}
            items={TEAM_AUDIT_FEED}
            onItemClick={(item) => setLastClicked(item.title)}
          />
        </div>

        {lastClicked && !loading && (
          <p className="mt-4 text-xs font-medium text-[#5227CC]">
            ✦ Aktivitas dibuka: <strong>{lastClicked}</strong>
          </p>
        )}
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Activity
        </h2>
        <CodeBlock tabs={ACTIVITY_CODE_TABS} />
      </section>
    </div>
  );
}
