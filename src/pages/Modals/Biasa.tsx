import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasButton,
  OriasDropDown,
  OriasInput,
  OriasModal,
  OriasPlaygroundCard,
} from '@orias/ui';

interface BiasaModalProps {
  onOpenExport: () => void;
}

const MODAL_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Modal',
    title: 'OriasModal.css — Bingkai Kristal 4 Warna & Latar Frosted',
    code: `/* Permukaan Dialog Kristal Orias (Sudut Bulat + Gradien 4 Warna) */
.orias-modal-prism {
  border-radius: 22px;
  border: 1.5px solid transparent;
  background:
    linear-gradient(150deg, #FFFFFF 0%, #F8FAFF 62%, #FFFDF5 100%) padding-box,
    linear-gradient(115deg, #5227CC 0%, #49A6F2 42%, #93D2FF 72%, #FFD426 100%) border-box;
  box-shadow:
    0 6px 0 0 rgba(147, 210, 255, 0.34),
    0 28px 60px -18px rgba(26, 20, 41, 0.34),
    0 12px 30px -14px rgba(82, 39, 204, 0.24);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Modal',
    title: 'OriasModal.css — Pop-In Pegas Magis & Bintang Sudut',
    code: `/* Muncul Melambung Lembut dari Pusat Layar */
@keyframes orias-modal-pop {
  0% {
    opacity: 0;
    transform: translateY(18px) scale(0.93);
    filter: blur(4px);
  }
  65% {
    opacity: 1;
    transform: translateY(-2px) scale(1.012);
    filter: blur(0);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

.orias-modal-prism {
  animation: orias-modal-pop 340ms cubic-bezier(0.22, 1.3, 0.36, 1) both;
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Modal',
    title: 'ExampleModal.tsx — Pemakaian OriasModal React',
    code: `import { useState } from 'react';
import { OriasButton, OriasModal } from '@bayuharlanpriangga/orias-ui';

export function ExampleModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OriasButton variant="primary" onClick={() => setOpen(true)}>
        Buka Dialog Orias
      </OriasButton>

      <OriasModal
        open={open}
        onClose={() => setOpen(false)}
        size="md"
        eyebrow="Ruang Kerja Baru"
        title="Buat Proyek Ekosistem"
        footer={
          <div className="ml-auto flex items-center gap-2.5">
            <OriasButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              Batal
            </OriasButton>
            <OriasButton variant="primary" size="sm" onClick={() => setOpen(false)}>
              Simpan Proyek
            </OriasButton>
          </div>
        }
      >
        <p className="text-sm text-[#545A6E]">
          Konfigurasi proyek otomatis mewarisi token warna, tipografi, dan gerak Orias.
        </p>
      </OriasModal>
    </>
  );
}`,
  },
] as const;

const TIER_OPTIONS = [
  { value: 'studio', label: 'Orias Studio · SaaS Utama' },
  { value: 'analytics', label: 'Orias Pulse · Analitik' },
  { value: 'commerce', label: 'Orias Store · Niaga' },
] as const;

export function Biasa({ onOpenExport }: BiasaModalProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [projectName, setProjectName] = useState('Orias Billing Console');
  const [projectTier, setProjectTier] = useState('studio');
  const [lastSavedNote, setLastSavedNote] = useState<string | null>(null);
  const [lastConfirmNote, setLastConfirmNote] = useState<string | null>(null);

  const handleSaveForm = () => {
    const label = TIER_OPTIONS.find((item) => item.value === projectTier)?.label ?? projectTier;
    setLastSavedNote(`"${projectName.trim() || 'Proyek Tanpa Nama'}" tersimpan di ${label}.`);
    setFormOpen(false);
  };

  const handleConfirmAction = () => {
    setLastConfirmNote('Sinkronisasi token ke 12 proyek ekosistem berhasil dijadwalkan.');
    setConfirmOpen(false);
  };

  return (
    <div className="space-y-10 pb-12" data-testid="modals-subpage-biasa">
      {/* 01. Interactive Dialog & Modal Triggers */}
      <OriasPlaygroundCard
        eyebrow="MODAL BIASA · 3 SKALA UKURAN"
        title="01. Variasi Dialog & Modal Interaktif"
        description="Klik masing-masing kartu di bawah untuk menguji langsung animasi pop-in, tombol tutup, klik area luar, dan tombol Escape."
        testId="modals-biasa-playground"
        padding="lg"
        footer="Semua variasi dialog memakai OriasModal dengan penutupan Escape, klik backdrop, dan bingkai prisma 4 warna."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Form Dialog */}
          <div className="bg-white border border-[#D4DBE6] rounded-[16px] p-5 flex flex-col justify-between gap-4 shadow-[0_2px_0_rgba(212,219,230,0.55)]">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-[11px] bg-[#EFEAFE] inline-flex items-center justify-center">
                  <OriasAnimatedIcon iconId="modal-prism" size={18} variant="duotone-purple" compact />
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#5227CC]">size=&quot;md&quot;</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#1A1429]">
                Dialog Formulir
              </h3>
              <p className="text-xs text-[#545A6E] leading-relaxed">
                Untuk input ringkas, pemilihan kategori, dan aksi simpan tanpa meninggalkan halaman aktif.
              </p>
              {lastSavedNote && (
                <p className="text-[11px] font-medium text-[#5227CC] bg-[#F5F0FF] rounded-[10px] px-3 py-2 border border-[#DCD2FA]">
                  {lastSavedNote}
                </p>
              )}
            </div>
            <OriasButton
              variant="primary"
              size="sm"
              iconId="plus-chamfer"
              data-testid="open-form-modal"
              onClick={() => setFormOpen(true)}
            >
              <span>Buka Dialog Formulir</span>
            </OriasButton>
          </div>

          {/* Card 2: Confirmation Dialog */}
          <div className="bg-white border border-[#D4DBE6] rounded-[16px] p-5 flex flex-col justify-between gap-4 shadow-[0_2px_0_rgba(212,219,230,0.55)]">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-[11px] bg-[#FFF5C2] inline-flex items-center justify-center">
                  <OriasAnimatedIcon iconId="alert-chamfer" size={18} variant="citrine-accent" compact />
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#8F6E00]">size=&quot;sm&quot;</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#1A1429]">
                Dialog Konfirmasi
              </h3>
              <p className="text-xs text-[#545A6E] leading-relaxed">
                Dialog ringkas berfokus tinggi sebelum mempublikasikan perubahan ke seluruh proyek SaaS.
              </p>
              {lastConfirmNote && (
                <p className="text-[11px] font-medium text-[#0A549E] bg-[#E5F4FF] rounded-[10px] px-3 py-2 border border-[#BCE2FF]">
                  {lastConfirmNote}
                </p>
              )}
            </div>
            <OriasButton
              variant="citrine"
              size="sm"
              iconId="check-bezel"
              data-testid="open-confirm-modal"
              onClick={() => setConfirmOpen(true)}
            >
              <span>Buka Dialog Konfirmasi</span>
            </OriasButton>
          </div>

          {/* Card 3: Wide Token Export Modal */}
          <div className="bg-white border border-[#D4DBE6] rounded-[16px] p-5 flex flex-col justify-between gap-4 shadow-[0_2px_0_rgba(212,219,230,0.55)]">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-[11px] bg-[#E5F4FF] inline-flex items-center justify-center">
                  <OriasAnimatedIcon iconId="download" size={18} variant="duotone-ice" compact />
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#0A549E]">size=&quot;lg&quot;</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#1A1429]">
                Modal Ekspor Token
              </h3>
              <p className="text-xs text-[#545A6E] leading-relaxed">
                Modal lebar dengan tab format CSS/Tailwind/JSON dan pratinjau kode terang Putih Perak–Ice.
              </p>
            </div>
            <OriasButton
              variant="ice"
              size="sm"
              iconId="spark-magic"
              data-testid="open-export-modal-from-page"
              onClick={onOpenExport}
            >
              <span>Buka Modal Ekspor Token</span>
            </OriasButton>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Anatomy & Scale Specs */}
      <section className="bg-white border border-[#D4DBE6] rounded-[16px] p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-base font-bold text-[#1A1429]">
            02. Skala Ukuran &amp; Aturan Konsistensi
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Semua dialog memakai satu komponen <span className="font-mono text-[#5227CC]">OriasModal</span> agar radius, garis gradien, dan ritme pegas identik di seluruh proyek.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {[
            {
              size: 'sm · max-w-md (448px)',
              role: 'Konfirmasi & Peringatan',
              detail: 'Satu keputusan utama dengan 2 tombol aksi sejajar.',
            },
            {
              size: 'md · max-w-lg (512px)',
              role: 'Dialog Formulir Standar',
              detail: '2–5 kolom input, dropdown Orias, dan validasi cepat.',
            },
            {
              size: 'lg · max-w-2xl (672px)',
              role: 'Pratinjau & Ekspor Token',
              detail: 'Tab berpindah + area kode terang yang dapat digulir.',
            },
          ].map((spec) => (
            <div
              key={spec.size}
              className="rounded-[13px] bg-[#F7F9FD] border border-[#E2E8F2] p-4 space-y-1"
            >
              <p className="font-mono text-[11px] font-semibold text-[#5227CC]">{spec.size}</p>
              <p className="text-sm font-bold text-[#1A1429]">{spec.role}</p>
              <p className="text-xs text-[#545A6E] leading-relaxed">{spec.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CodeBlock */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            03. Spesifikasi Kode Modal Biasa
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Pilih kategori di dropdown untuk menyalin style bingkai, keyframe animasi, atau contoh komponen React.
          </p>
        </div>
        <CodeBlock tabs={MODAL_CODE_TABS} />
      </section>

      {/* Live Form Modal */}
      <OriasModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        size="md"
        testId="demo-form-modal"
        eyebrow="Dialog Formulir Orias"
        title="Daftarkan Proyek Ekosistem"
        subtitle="Proyek baru akan langsung memakai token desain Putih Perak, Biru Ice, Ungu Royal, dan Kuning Cerah."
        footer={
          <>
            <span className="text-xs text-[#545A6E]">Tekan Esc atau klik luar untuk menutup.</span>
            <div className="flex items-center gap-2.5 ml-auto">
              <OriasButton variant="outline" size="sm" onClick={() => setFormOpen(false)}>
                <span>Batal</span>
              </OriasButton>
              <OriasButton
                variant="primary"
                size="sm"
                iconId="check-bezel"
                data-testid="submit-form-modal"
                onClick={handleSaveForm}
              >
                <span>Simpan Proyek</span>
              </OriasButton>
            </div>
          </>
        }
      >
        <div className="space-y-4">
          <OriasInput
            id="orias-modal-project-name"
            label="Nama Aplikasi"
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Contoh: Orias CRM"
          />

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[#1A1429]">
              Jalur Produk Ekosistem
            </span>
            <OriasDropDown
              ariaLabel="Pilih jalur produk ekosistem"
              value={projectTier}
              onChange={setProjectTier}
              options={[...TIER_OPTIONS]}
            />
          </div>
        </div>
      </OriasModal>

      {/* Live Confirmation Modal */}
      <OriasModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        size="sm"
        testId="demo-confirm-modal"
        eyebrow="Konfirmasi Aksi"
        title="Terbitkan Versi Token v1.4?"
        footer={
          <div className="flex items-center justify-end gap-2.5 w-full">
            <OriasButton variant="outline" size="sm" onClick={() => setConfirmOpen(false)}>
              <span>Nanti Saja</span>
            </OriasButton>
            <OriasButton
              variant="primary"
              size="sm"
              iconId="spark-magic"
              data-testid="confirm-modal-action"
              onClick={handleConfirmAction}
            >
              <span>Ya, Terbitkan</span>
            </OriasButton>
          </div>
        }
      >
        <div className="rounded-[13px] bg-[#FFFBE3] border border-[#F2BE00]/65 p-3.5 text-xs text-[#545A6E] leading-relaxed">
          Perubahan token warna, radius modal, dan animasi transisi akan langsung tersedia di paket UI seluruh aplikasi Orias Anda.
        </div>
      </OriasModal>
    </div>
  );
}
