import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasToastViewport,
  useOriasToasts,
  type NotificationTone,
} from '@orias/ui';

const TOAST_PRESETS: Record<NotificationTone, { title: string; message: string; label: string }> = {
  info: {
    label: 'Toast Info',
    title: 'Sinkronisasi Token Berjalan',
    message: 'Paket @bayuharlanpriangga/orias-ui sedang memeriksa pembaruan komponen terbaru.',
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

const TOAST_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Toast',
    title: 'OriasNotification.css — Kartu Toast Kristal Orias',
    code: `/* Toast Mengambang memakai Bingkai Kristal 4 Warna Orias */
.orias-toast-card {
  border-radius: 16px;
  border: 1.5px solid transparent;
  background:
    linear-gradient(145deg, #FFFFFF 0%, #F7FAFF 62%, #FFFDF5 100%) padding-box,
    linear-gradient(110deg, #5227CC 0%, #49A6F2 46%, #93D2FF 74%, #FFD426 100%) border-box;
  box-shadow: 0 3px 0 rgba(147, 210, 255, 0.4), 0 18px 34px -16px rgba(82, 39, 204, 0.25);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Toast',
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
    label: 'Komponen Toast',
    title: 'OriasToastViewport.tsx — Hook useOriasToasts & Viewport',
    code: `import { OriasButton, OriasToastViewport, useOriasToasts } from '@bayuharlanpriangga/orias-ui';

export function ExampleToast() {
  const { toasts, push, dismiss } = useOriasToasts();

  return (
    <>
      <OriasButton
        variant="primary"
        onClick={() =>
          push({
            tone: 'success',
            title: 'Perubahan Berhasil Disimpan',
            message: 'Pengaturan ruang kerja sudah diterapkan.',
          })
        }
      >
        Tampilkan Toast
      </OriasButton>
      <OriasToastViewport toasts={toasts} onDismiss={dismiss} />
    </>
  );
}`,
  },
] as const;

export function Toast() {
  const { toasts, push, dismiss: dismissToast, clearAll: clearAllToasts } = useOriasToasts();

  const pushToast = (tone: NotificationTone) => {
    const preset = TOAST_PRESETS[tone];
    push({
      tone,
      title: preset.title,
      message: preset.message,
    });
  };

  return (
    <div className="space-y-10 pb-12" data-testid="notifications-subpage-toast">
      <OriasPlaygroundCard
        title="01. Toast Mengambang Interaktif"
        description="Klik tombol di bawah untuk memunculkan toast di sudut kanan bawah dengan bilah hitung mundur otomatis."
        testId="notifications-toast-playground"
        padding="lg"
        headerAction={
          toasts.length > 0 ? (
            <OriasButton variant="outline" size="sm" onClick={clearAllToasts}>
              <span>Bersihkan ({toasts.length})</span>
            </OriasButton>
          ) : undefined
        }
        footer={
          <span>
            Maksimal 4 toast tampil bersamaan agar layar tetap lega. Setiap toast menutup otomatis dalam 4,5 detik atau lewat tombol tutup.
          </span>
        }
      >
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
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Toast
        </h2>
        <CodeBlock tabs={TOAST_CODE_TABS} />
      </section>

      {/* Live Floating Toast Viewport */}
      <OriasToastViewport toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
