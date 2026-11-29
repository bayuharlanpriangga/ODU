import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBanner,
  OriasButton,
  OriasPlaygroundCard,
  type NotificationTone,
} from '@orias/ui';

const INITIAL_BANNERS: {
  id: NotificationTone;
  tone: NotificationTone;
  title: string;
  message: string;
  actionLabel?: string;
}[] = [
  {
    id: 'info',
    tone: 'info',
    title: 'Pembaruan Sistem Desain Orias Tersedia',
    message: 'Kini mencakup komponen Modal Kristal, Toast Prisma, Banner Status, dan Loading Aksi.',
    actionLabel: 'Lihat Ringkasan',
  },
  {
    id: 'success',
    tone: 'success',
    title: 'Semua Layanan Ekosistem Berjalan Optimal',
    message: '12 proyek web terhubung dengan token warna dan tipografi yang 100% konsisten.',
  },
  {
    id: 'warning',
    tone: 'warning',
    title: 'Jadwal Pemeliharaan Ringan Minggu Ini',
    message: 'Sinkronisasi aset CDN dijadwalkan pukul 02.00 WIB selama 10 menit tanpa gangguan akses baca.',
    actionLabel: 'Atur Pengingat',
  },
  {
    id: 'danger',
    tone: 'danger',
    title: 'Sertifikat Domain Kustom Perlu Diperbarui',
    message: 'Perbarui konfigurasi DNS dalam 48 jam agar akses HTTPS tetap aman tanpa peringatan peramban.',
    actionLabel: 'Periksa DNS',
  },
];

const BANNER_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Banner',
    title: 'OriasNotification.css — Banner Status Kristal Bersih',
    code: `/* Banner Status Kristal Bersih tanpa Garis Sisi */
.orias-banner-card {
  border-radius: 16px;
  border: 1.5px solid #7B57E8;
  padding: 14px 16px;
  background: linear-gradient(90deg, #F5F0FF 0%, #F4FAFF 54%, #FFFCE8 100%);
  box-shadow: 0 3px 0 rgba(147, 210, 255, 0.34), 0 12px 24px -16px rgba(82, 39, 204, 0.2);
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Banner',
    title: 'OriasBanner.tsx — Pemakaian Banner 4 Varian Status',
    code: `import { OriasBanner } from '@bayuharlanpriangga/orias-ui';

export function SystemBanner() {
  return (
    <OriasBanner
      tone="info"
      title="Pembaruan Sistem Desain Orias Tersedia"
      message="Kini mencakup komponen Modal Kristal, Banner Status, dan Loading Aksi."
      actionLabel="Lihat Ringkasan"
      onAction={() => console.log('Buka ringkasan')}
      onDismiss={() => console.log('Banner ditutup')}
    />
  );
}`,
  },
] as const;

export function Banner() {
  const [dismissedBanners, setDismissedBanners] = useState<Set<NotificationTone>>(new Set());
  const [lastAction, setLastAction] = useState<string | null>(null);

  const visibleBanners = INITIAL_BANNERS.filter((item) => !dismissedBanners.has(item.id));

  return (
    <div className="space-y-10 pb-12" data-testid="notifications-subpage-banner">
      <OriasPlaygroundCard
        title="01. Banner Status & Pengumuman"
        description="Ditempatkan di bagian atas halaman atau kontainer untuk menyampaikan status sistem secara jelas. Uji tombol aksi maupun tombol tutup pada tiap banner."
        testId="notifications-banner-playground"
        padding="lg"
        headerAction={
          dismissedBanners.size > 0 ? (
            <OriasButton
              variant="ice"
              size="sm"
              onClick={() => setDismissedBanners(new Set())}
            >
              <span>Tampilkan Semua Banner</span>
            </OriasButton>
          ) : undefined
        }
        footer={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              Tampil: <strong className="text-[#1A1429]">{visibleBanners.length}</strong> / {INITIAL_BANNERS.length} banner
            </span>
            {lastAction && (
              <span className="font-mono text-[#5227CC] font-semibold">
                {lastAction}
              </span>
            )}
          </div>
        }
      >
        <div className="space-y-3" data-testid="banner-showcase-list">
          {visibleBanners.length > 0 ? (
            visibleBanners.map((banner) => (
              <OriasBanner
                key={banner.id}
                tone={banner.tone}
                title={banner.title}
                message={banner.message}
                actionLabel={banner.actionLabel}
                testId={`orias-banner-${banner.tone}`}
                onAction={
                  banner.actionLabel
                    ? () => setLastAction(`Aksi "${banner.actionLabel}" (${banner.tone}) dipicu`)
                    : undefined
                }
                onDismiss={() =>
                  setDismissedBanners((prev) => {
                    const next = new Set(prev);
                    next.add(banner.id);
                    return next;
                  })
                }
              />
            ))
          ) : (
            <div className="rounded-[14px] bg-white/90 border border-dashed border-[#CBD4E1] p-6 text-center space-y-3">
              <p className="text-xs font-medium text-[#545A6E]">
                Semua banner telah ditutup. Klik tombol di bawah untuk memulihkan pratinjau.
              </p>
              <OriasButton
                variant="ice"
                size="sm"
                onClick={() => setDismissedBanners(new Set())}
              >
                <span>Tampilkan Semua Banner</span>
              </OriasButton>
            </div>
          )}
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Banner
        </h2>
        <CodeBlock tabs={BANNER_CODE_TABS} />
      </section>
    </div>
  );
}
