import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasConfirmDialog,
  OriasPlaygroundCard,
  type OriasConfirmTone,
} from '@orias/ui';

const CONFIRM_CODE_TABS = [
  {
    id: 'basic',
    label: 'Confirm Dialog',
    title: 'OriasConfirmDialog.tsx — Segel Konfirmasi 1 Baris',
    code: `import { useState } from 'react';
import { OriasButton, OriasConfirmDialog } from '@bayuharlanpriangga/orias-ui';

export function DeleteProjectAction() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OriasButton variant="outline" onClick={() => setOpen(true)}>
        <span>Hapus Proyek</span>
      </OriasButton>

      <OriasConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        tone="danger"
        title="Hapus Proyek Secara Permanen?"
        description="Seluruh artefak, catatan, dan berkas di dalam proyek ini akan terhapus."
        requireConfirmText="HAPUS"
        confirmLabel="Ya, Hapus Permanen"
        onConfirm={async () => {
          await deleteProject();
          setOpen(false);
        }}
      />
    </>
  );
}`,
  },
] as const;

export function ConfirmDialog() {
  const [activeTone, setActiveTone] = useState<OriasConfirmTone | null>(null);
  const [requirePhrase, setRequirePhrase] = useState(false);
  const [lastResult, setLastResult] = useState<string | null>(null);

  const openTone = (tone: OriasConfirmTone, withPhrase = false) => {
    setRequirePhrase(withPhrase);
    setActiveTone(tone);
  };

  const dialogCopy: Record<
    OriasConfirmTone,
    { title: string; desc: string; cta: string }
  > = {
    danger: {
      title: requirePhrase
        ? 'Hapus Ruang Kerja Secara Permanen?'
        : 'Hapus Item dari Koleksi?',
      desc: requirePhrase
        ? 'Tindakan ini tidak dapat dibatalkan. Buka segel dengan mengetik frasa konfirmasi di bawah.'
        : 'Item akan dipindahkan ke ruang arsip dan tautan berbagi akan langsung nonaktif.',
      cta: 'Ya, Hapus Sekarang',
    },
    warning: {
      title: 'Keluar Tanpa Menyimpan Perubahan?',
      desc: 'Kamu masih memiliki 3 perubahan mantra yang belum disimpan ke server.',
      cta: 'Tetap Keluar',
    },
    magic: {
      title: 'Terbitkan Rilis ke Seluruh Ekosistem?',
      desc: 'Tema kristal dan pembaruan aset akan langsung aktif untuk semua pengguna.',
      cta: 'Terbitkan Sekarang',
    },
    success: {
      title: 'Selesaikan Misi & Klaim Hadiah?',
      desc: 'Semua syarat telah terpenuhi — hadiah 250 EXP dan lencana penyihir siap diklaim.',
      cta: 'Klaim Hadiah',
    },
  };

  return (
    <div className="space-y-10" data-testid="modals-subpage-confirm-dialog">
      <OriasPlaygroundCard
        title="01. Confirm Dialog"
        padding="lg"
        testId="modals-confirm-dialog-playground"
      >
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-5 py-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <OriasButton
              variant="outline"
              size="sm"
              onClick={() => openTone('danger', false)}
            >
              <span>Segel Bahaya</span>
            </OriasButton>
            <OriasButton
              variant="outline"
              size="sm"
              onClick={() => openTone('danger', true)}
            >
              <span>Hapus dengan Frasa</span>
            </OriasButton>
            <OriasButton
              variant="outline"
              size="sm"
              onClick={() => openTone('warning')}
            >
              <span>Peringatan</span>
            </OriasButton>
            <OriasButton
              variant="primary"
              size="sm"
              onClick={() => openTone('magic')}
            >
              <span>Mantra</span>
            </OriasButton>
            <OriasButton
              variant="ice"
              size="sm"
              onClick={() => openTone('success')}
            >
              <span>Restu</span>
            </OriasButton>
          </div>

          {lastResult && (
            <p className="font-mono text-xs font-bold text-[#5227CC]">
              {lastResult}
            </p>
          )}
        </div>
      </OriasPlaygroundCard>

      {activeTone && (
        <OriasConfirmDialog
          open={Boolean(activeTone)}
          onClose={() => setActiveTone(null)}
          tone={activeTone}
          title={dialogCopy[activeTone].title}
          description={dialogCopy[activeTone].desc}
          confirmLabel={dialogCopy[activeTone].cta}
          requireConfirmText={requirePhrase ? 'HAPUS' : undefined}
          onConfirm={async () => {
            await new Promise((r) => window.setTimeout(r, 450));
            setLastResult(`✦ Aksi "${dialogCopy[activeTone].cta}" dikonfirmasi`);
            setActiveTone(null);
          }}
        />
      )}

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Confirm Dialog
        </h2>
        <CodeBlock tabs={[...CONFIRM_CODE_TABS]} />
      </section>
    </div>
  );
}
