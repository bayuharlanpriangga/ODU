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
    title: 'OriasBanner.css — Crystal Herald Ticket, Sobekan Perforasi & Api Sihir',
    code: `/* Crystal Herald Ticket: Notch Setengah Lingkaran Transparan + Rim Prisma 3 Warna */
.orias-banner-ticket {
  border-radius: 18px;
  border: 1.75px solid transparent;
  background-image:
    radial-gradient(circle at var(--orias-mx) var(--orias-my), rgba(255,255,255,0.96), transparent 32%),
    var(--orias-banner-surface),
    var(--orias-banner-rim);
  background-origin: padding-box, padding-box, border-box;
  background-clip: padding-box, padding-box, border-box;
}

.orias-banner-ticket-notched {
  mask-image:
    radial-gradient(circle 7.5px at var(--orias-notch-x) 0, transparent 7px, #000 7.5px),
    radial-gradient(circle 7.5px at var(--orias-notch-x) 100%, transparent 7px, #000 7.5px);
  mask-composite: intersect;
}

/* Saat ditutup: kedua potongan tiket terpisah + clip-path sobekan bergerigi + Canvas 60fps api sihir */
.orias-banner-half-shadow {
  filter:
    drop-shadow(0 3.5px 0 var(--orias-banner-lip))
    drop-shadow(0 14px 24px var(--orias-banner-glow));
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
        title="01. Banner"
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
        <div className="space-y-3.5" data-testid="banner-showcase-list">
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
