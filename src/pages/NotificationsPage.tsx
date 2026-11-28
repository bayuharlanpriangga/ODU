import { useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import {
  OriasBanner,
  OriasButton,
  OriasToastViewport,
  useOriasToasts,
  type NotificationTone,
} from '@orias/ui';

const TOAST_PRESETS: Record<NotificationTone, { title: string; message: string; label: string }> = {
  info: {
    label: 'Toast Info',
    title: 'Sinkronisasi Token Berjalan',
    message: 'Paket @orias/ui sedang memeriksa pembaruan komponen terbaru.',
  },
  success: {
    label: 'Toast Sukses',
    title: 'Perubahan Berhasil Disimpan',
    message: 'Gaya modal kristal dan notifikasi aktif di seluruh ruang kerja.',
  },
  warning: {
    label: 'Toast Peringatan',
    title: 'Kuota API Hampir Penuh',
    message: 'Pemakaian bulan ini mencapai 88%. Pertimbangkan peningkatan paket.',
  },
  danger: {
    label: 'Toast Bahaya',
    title: 'Koneksi Webhook Terputus',
    message: 'Pengiriman ulang otomatis gagal. Periksa kembali kunci integrasi.',
  },
};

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
    title: 'Pembaruan Sistem Desain Orias v1.4 Tersedia',
    message: 'Kini mencakup komponen Modal Kristal, Toast Prisma, Banner Status, dan Loading Aurora Layar.',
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

const NOTIFICATION_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Notifikasi',
    title: 'OriasNotification.css — Toast & Banner Kristal Orias',
    code: `/* Toast Mengambang memakai Bingkai Kristal 4 Warna Orias */
.orias-toast-card {
  border-radius: 16px;
  border: 1.5px solid transparent;
  background:
    linear-gradient(145deg, #FFFFFF 0%, #F7FAFF 62%, #FFFDF5 100%) padding-box,
    linear-gradient(110deg, #5227CC 0%, #49A6F2 46%, #93D2FF 74%, #FFD426 100%) border-box;
  box-shadow: 0 3px 0 rgba(147, 210, 255, 0.4), 0 18px 34px -16px rgba(82, 39, 204, 0.25);
}

/* Banner Status Kristal Bersih tanpa Garis Sisi */
.orias-banner-card {
  border-radius: 16px;
  border: 1.5px solid #7B57E8;
  padding: 14px 16px;
  background: linear-gradient(90deg, #F5F0FF 0%, #F4FAFF 54%, #FFFCE8 100%);
  box-shadow: 0 3px 0 rgba(147, 210, 255, 0.34), 0 12px 24px -16px rgba(82, 39, 204, 0.2);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Notifikasi',
    title: 'OriasNotification.css — Masuk Meluncur & Bilah Hitung Mundur',
    code: `@keyframes orias-toast-in {
  0% {
    opacity: 0;
    transform: translateX(26px) translateY(8px) scale(0.92);
    filter: blur(3px);
  }
  65% {
    opacity: 1;
    transform: translateX(-2px) translateY(0) scale(1.015);
    filter: blur(0);
  }
  100% {
    opacity: 1;
    transform: translateX(0) translateY(0) scale(1);
  }
}

@keyframes orias-toast-countdown {
  0%   { transform: scaleX(1); }
  100% { transform: scaleX(0); }
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Notifikasi',
    title: 'ExampleNotification.tsx — Toast & Banner React',
    code: `import { OriasBanner, OriasToastViewport, useOriasToasts } from '@orias/ui';

export function ExampleNotification({ toasts, onDismiss }) {
  return (
    <div className="space-y-4">
      <OriasBanner
        tone="success"
        title="Token Orias Aktif"
        message="Semua komponen siap digunakan lintas proyek."
      />
      <OriasToastViewport toasts={toasts} onDismiss={onDismiss} />
    </div>
  );
}`,
  },
] as const;

export function NotificationsPage() {
  const { toasts, push, dismiss: dismissToast, clearAll: clearAllToasts } = useOriasToasts();
  const [dismissedBanners, setDismissedBanners] = useState<Set<NotificationTone>>(new Set());

  const pushToast = (tone: NotificationTone, customTitle?: string, customMessage?: string) => {
    const preset = TOAST_PRESETS[tone];
    push({
      tone,
      title: customTitle ?? preset.title,
      message: customMessage ?? preset.message,
    });
  };

  const visibleBanners = INITIAL_BANNERS.filter((item) => !dismissedBanners.has(item.id));

  return (
    <div className="space-y-10 pb-12">
      {/* 01. Interactive Floating Toasts */}
      <section className="bg-white border border-[#D4DBE6] rounded-[16px] p-5 sm:p-6 space-y-5 shadow-[0_2px_0_rgba(212,219,230,0.55)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1429]">
              01. Toast Mengambang Interaktif
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Klik tombol di bawah untuk memunculkan toast di sudut kanan bawah dengan bilah hitung mundur otomatis.
            </p>
          </div>
          {toasts.length > 0 && (
            <OriasButton variant="outline" size="sm" onClick={clearAllToasts}>
              <span>Bersihkan ({toasts.length})</span>
            </OriasButton>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <OriasButton
            variant="ice"
            size="sm"
            iconId="info-prism"
            data-testid="trigger-toast-info"
            onClick={() => pushToast('info')}
          >
            <span>{TOAST_PRESETS.info.label}</span>
          </OriasButton>
          <OriasButton
            variant="primary"
            size="sm"
            iconId="check-bezel"
            data-testid="trigger-toast-success"
            onClick={() => pushToast('success')}
          >
            <span>{TOAST_PRESETS.success.label}</span>
          </OriasButton>
          <OriasButton
            variant="citrine"
            size="sm"
            iconId="alert-chamfer"
            data-testid="trigger-toast-warning"
            onClick={() => pushToast('warning')}
          >
            <span>{TOAST_PRESETS.warning.label}</span>
          </OriasButton>
          <OriasButton
            variant="outline"
            size="sm"
            iconId="alert-chamfer"
            data-testid="trigger-toast-danger"
            onClick={() => pushToast('danger')}
          >
            <span>{TOAST_PRESETS.danger.label}</span>
          </OriasButton>
        </div>

        <p className="text-xs text-[#545A6E] bg-[#F7F9FD] border border-[#E2E8F2] rounded-[12px] px-3.5 py-2.5">
          Maksimal 4 toast tampil bersamaan agar layar tetap lega. Setiap toast menutup otomatis dalam 4,5 detik atau lewat tombol tutup.
        </p>
      </section>

      {/* 02. Status & Announcement Banners */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1429]">
              02. Banner Status &amp; Pengumuman
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Ditempatkan di bagian atas halaman atau kontainer untuk menyampaikan status sistem secara jelas.
            </p>
          </div>
          {dismissedBanners.size > 0 && (
            <OriasButton
              variant="ice"
              size="sm"
              onClick={() => setDismissedBanners(new Set())}
            >
              <span>Tampilkan Semua Banner</span>
            </OriasButton>
          )}
        </div>

        <div className="space-y-3" data-testid="banner-showcase-list">
          {visibleBanners.map((banner) => (
            <OriasBanner
              key={banner.id}
              tone={banner.tone}
              title={banner.title}
              message={banner.message}
              actionLabel={banner.actionLabel}
              testId={`orias-banner-${banner.tone}`}
              onAction={
                banner.actionLabel
                  ? () =>
                      pushToast(
                        banner.tone,
                        `Aksi "${banner.actionLabel}"`,
                        `Dipicu langsung dari banner status ${banner.tone}.`
                      )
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
          ))}
        </div>
      </section>

      {/* 03. CodeBlock */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            03. Cuplikan Kode Notifikasi
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Salin gaya kristal, animasi toast, atau komponen siap pakai untuk seluruh web Orias.
          </p>
        </div>
        <CodeBlock tabs={NOTIFICATION_CODE_TABS} />
      </section>

      {/* Live Floating Toast Viewport */}
      <OriasToastViewport toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
