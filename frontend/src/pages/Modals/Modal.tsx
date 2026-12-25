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
    title: 'OriasModal.css — Origin-Bloom Open, Return Exit & Elastic Recoil',
    code: `/* 1. Origin-Bloom: Mekar dari Arah Tombol yang Diklik */
@keyframes orias-modal-pop {
  0% {
    opacity: 0;
    transform: perspective(1200px) translate3d(var(--orias-modal-ox), var(--orias-modal-oy), 0) scale(0.84) rotateX(6deg);
    filter: blur(5px);
  }
  64% {
    opacity: 1;
    transform: perspective(1200px) translate3d(0, -2px, 0) scale(1.012);
    filter: blur(0);
  }
  100% { opacity: 1; transform: perspective(1200px) translate3d(0, 0, 0) scale(1); }
}

/* 2. Return Exit: Melipat Halus Kembali ke Titik Asal */
@keyframes orias-modal-bloom-out {
  0%   { opacity: 1; transform: perspective(1200px) translate3d(0, 0, 0) scale(1); }
  100% { opacity: 0; transform: perspective(1200px) translate3d(var(--orias-modal-ox), var(--orias-modal-oy), 0) scale(0.86) rotateX(5deg); filter: blur(4px); }
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Modal',
    title: 'ExampleModal.tsx — Spatial Living Crystal OriasModal',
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
        iconId="modal-prism"
        draggable
        expandable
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
          Header bisa digeser untuk membaca halaman di belakangnya (tanpa blur), dan klik-ganda header untuk kembali ke tengah.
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
        title="01. Modal"
        testId="modals-biasa-playground"
        padding="lg"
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

      {/* CodeBlock */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#1A1429]">
          Spesifikasi Kode Modal
        </h2>
        <CodeBlock tabs={MODAL_CODE_TABS} />
      </section>

      {/* Live Form Modal — Clean Spatial Draggable Crystal Showcase */}
      <OriasModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        size="md"
        iconId="modal-prism"
        draggable
        testId="demo-form-modal"
        title="Daftarkan Proyek Ekosistem"
        subtitle="Proyek baru akan langsung memakai token desain Putih Perak, Biru Ice, Ungu Royal, dan Kuning Cerah."
        footer={
          <div className="flex items-center justify-end gap-2.5 w-full">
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
        }
      >
        <div className="space-y-4">
          <OriasInput
            id="orias-modal-project-name"
            label="Nama Aplikasi"
            required
            clearable
            size="md"
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            onClear={() => setProjectName('')}
            placeholder="Contoh: Orias CRM"
          />

          <OriasDropDown
            label="Jalur Produk Ekosistem"
            ariaLabel="Pilih jalur produk ekosistem"
            size="md"
            value={projectTier}
            onChange={setProjectTier}
            options={[...TIER_OPTIONS]}
          />
        </div>
      </OriasModal>

      {/* Live Confirmation Modal — Demonstrates Elastic Backdrop Recoil */}
      <OriasModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        size="sm"
        iconId="alert-chamfer"
        dismissOnBackdrop={false}
        testId="demo-confirm-modal"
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
