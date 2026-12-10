import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasTabs,
  OriasTimeline,
  type OriasTimelineItem,
  type OriasTimelineLayout,
} from '@orias/ui';

const SHIPMENT_TIMELINE: readonly OriasTimelineItem[] = [
  {
    id: 't1',
    timestamp: '10 Des · 09:15',
    title: 'Pesanan Grimoire Dikonfirmasi',
    description: 'Pembayaran diterima dan paket mulai diracik di ruang kurasi pusat Orias.',
    status: 'completed',
    tag: 'Selesai',
  },
  {
    id: 't2',
    timestamp: '10 Des · 14:40',
    title: 'Disegel & Diserahkan ke Kurir Kristal',
    description: 'Nomor resi ORIAS-9921-ID aktif dan paket berangkat menuju gerbang transit.',
    status: 'completed',
    tag: 'Dikirim',
  },
  {
    id: 't3',
    timestamp: '10 Des · 20:10',
    title: 'Sedang Dalam Perjalanan Menuju Alamatmu',
    description: 'Kurir berada di hub kecamatan dan dijadwalkan tiba sebelum pukul 22.00 WIB.',
    status: 'active',
    tag: 'Aktif',
    meta: 'Estimasi tiba: Hari ini · Hub Selatan',
  },
  {
    id: 't4',
    timestamp: 'Menunggu',
    title: 'Paket Diterima & Konfirmasi Selesai',
    description: 'Pindai segel paket atau konfirmasi penerimaan untuk mendapatkan poin pengalaman.',
    status: 'upcoming',
    tag: 'Berikutnya',
  },
];

const TIMELINE_CODE_TABS = [
  {
    id: 'timeline',
    label: 'OriasTimeline',
    title: 'OriasTimeline.tsx — Linimasa Pelacakan, Riwayat & Changelog',
    code: `import { OriasTimeline } from '@bayuharlanpriangga/orias-ui';

export function OrderTrackingTimeline() {
  return (
    <OriasTimeline
      layout="left"
      items={[
        {
          id: '1',
          timestamp: '10 Des · 09:15',
          title: 'Pesanan Dikonfirmasi',
          description: 'Pembayaran berhasil diverifikasi.',
          status: 'completed',
          tag: 'Selesai',
        },
        {
          id: '2',
          timestamp: '10 Des · 20:10',
          title: 'Sedang Dikirim Kurir',
          description: 'Paket menuju alamat tujuan.',
          status: 'active',
          tag: 'Aktif',
        },
      ]}
    />
  );
}`,
  },
] as const;

export function Timeline() {
  const [layout, setLayout] = useState<OriasTimelineLayout>('left');

  return (
    <div className="space-y-10" data-testid="cards-subpage-timeline">
      <OriasPlaygroundCard
        title="01. Timeline"
        padding="lg"
        testId="cards-timeline-playground"
        headerAction={
          <OriasTabs<OriasTimelineLayout>
            ariaLabel="Tata letak timeline"
            value={layout}
            onChange={setLayout}
            size="xs"
            tabs={[
              { id: 'left', label: 'Kiri' },
              { id: 'alternate', label: 'Zig-Zag' },
            ]}
          />
        }
      >
        <div className="w-full max-w-3xl mx-auto py-2">
          <OriasTimeline
            items={SHIPMENT_TIMELINE}
            layout={layout}
            testId="demo-timeline"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Timeline
        </h2>
        <CodeBlock tabs={[...TIMELINE_CODE_TABS]} />
      </section>
    </div>
  );
}
