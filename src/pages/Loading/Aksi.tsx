import { useEffect, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasProgress,
  OriasProgressRing,
  OriasTabs,
  type OriasProgressMilestone,
} from '@orias/ui';

type ProgressMode = 'determinate' | 'indeterminate';

const ACTION_MILESTONES: readonly OriasProgressMilestone[] = [
  { value: 25, label: 'Validasi' },
  { value: 55, label: 'Enkripsi' },
  { value: 85, label: 'Unggah' },
  { value: 100, label: 'Selesai' },
];

function getActionStatusText(progress: number, isIndeterminate: boolean): string {
  if (isIndeterminate) return 'Menunggu respons server dan menyelaraskan antrean...';
  if (progress <= 0) return 'Siap memulai simulasi aksi unggah & kompilasi paket.';
  if (progress < 25) return 'Memeriksa integritas berkas dan skema token...';
  if (progress < 55) return 'Mengompresi aset kristal dan menyegel enkripsi...';
  if (progress < 85) return 'Mengunggah bundel ke penyimpanan cloud Orias...';
  if (progress < 100) return 'Menyelesaikan verifikasi akhir & membersihkan cache...';
  return 'Seluruh tahapan selesai — paket siap digunakan!';
}

const AKSI_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Progress',
    title: 'OriasProgress.css — Trek Kristal & Cairan Prisma 4 Warna',
    code: `/* Trek Kapsul Perak Cekung + Kilau Tepi Dalam */
.orias-progress-track {
  border-radius: 9999px;
  border: 1.5px solid #D4DBE6;
  background: linear-gradient(180deg, #E8EEF7 0%, #F4F7FC 100%);
  box-shadow:
    inset 0 2px 5px rgba(26, 20, 41, 0.08),
    0 2px 0 0 rgba(255, 255, 255, 0.9);
}

/* Sapuan Kilau Diagonal Mengalir di Dalam Cairan Prisma */
.orias-progress-fill-shimmer {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.55) 48%,
    rgba(255, 248, 200, 0.72) 60%,
    transparent 100%
  );
  animation: orias-progress-shimmer 1.65s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Progress',
    title: 'OriasProgress.css — Komet Bintang, Debu Cahaya & Burst 100%',
    code: `/* Bintang Sitrin Berdenyut di Ujung Progress Bar */
@keyframes orias-progress-comet-spin {
  0%, 100% { transform: scale(1) rotate(0deg); }
  50%      { transform: scale(1.18) rotate(24deg); }
}

/* Partikel Debu Bintang Tertinggal di Belakang Komet */
@keyframes orias-progress-spark-drift {
  0%   { opacity: 0; transform: translate(0px, 0px) scale(0.35); }
  30%  { opacity: 1; transform: translate(-10px, var(--py, -6px)) scale(1); }
  100% { opacity: 0; transform: translate(-26px, calc(var(--py, -6px) * 1.9)) scale(0.2); }
}

/* Cincin Ledakan Cahaya Sitrin saat Mencapai 100% */
@keyframes orias-progress-complete-burst {
  0%   { transform: scale(0.45); opacity: 0.95; }
  65%  { transform: scale(1.65); opacity: 0.55; }
  100% { transform: scale(2.1); opacity: 0; }
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Progress',
    title: 'OriasProgress.tsx — Pemakaian Bar Komet & Cincin Progress',
    code: `import { OriasProgress, OriasProgressRing } from '@bayuharlanpriangga/orias-ui';

export function UploadActionCard({ progress }: { progress: number }) {
  return (
    <div className="flex items-center gap-6">
      <OriasProgressRing value={progress} label="Unggah" />

      <OriasProgress
        value={progress}
        label="Menerbitkan Paket Orias UI"
        statusText="Mengunggah bundel ke penyimpanan cloud..."
        tone="prism"
        size="lg"
        milestones={[
          { value: 25, label: 'Validasi' },
          { value: 55, label: 'Enkripsi' },
          { value: 85, label: 'Unggah' },
          { value: 100, label: 'Selesai' },
        ]}
      />
    </div>
  );
}`,
  },
] as const;

export function Aksi() {
  const [mode, setMode] = useState<ProgressMode>('determinate');
  const [progress, setProgress] = useState<number>(64);
  const [running, setRunning] = useState<boolean>(false);

  const isIndeterminate = mode === 'indeterminate';

  useEffect(() => {
    if (!running || isIndeterminate) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setRunning(false);
          return 100;
        }
        const step = prev < 40 ? 4 : prev < 80 ? 3 : 2;
        const next = Math.min(100, prev + step);
        if (next >= 100) {
          setRunning(false);
        }
        return next;
      });
    }, 120);

    return () => window.clearInterval(timer);
  }, [running, isIndeterminate]);

  const handleStart = () => {
    setMode('determinate');
    setProgress((prev) => (prev >= 100 ? 0 : prev));
    setRunning(true);
  };

  const handleReset = () => {
    setRunning(false);
    setProgress(0);
  };

  const handlePreset = (val: number) => {
    setMode('determinate');
    setRunning(false);
    setProgress(val);
  };

  return (
    <div className="space-y-10 pb-12" data-testid="loading-subpage-aksi">
      {/* 01. Interactive Action Progress Playground */}
      <OriasPlaygroundCard
        title="01. Ruang Uji Loading Progress Aksi (Komet Prisma)"
        description="Simulasikan aksi berjalan dari 0% hingga 100% untuk melihat bintang komet Sitrin meluncur dengan ekor percikan cahaya, titik tahap menyala, dan ledakan halo saat selesai."
        testId="loading-aksi-playground"
        padding="lg"
        headerAction={
          <OriasTabs<ProgressMode>
            ariaLabel="Mode loading progress aksi"
            value={mode}
            onChange={(next) => {
              setMode(next);
              if (next === 'indeterminate') setRunning(false);
            }}
            size="xs"
            tabs={[
              { id: 'determinate', label: '0–100% Aksi' },
              { id: 'indeterminate', label: 'Menunggu Server' },
            ]}
          />
        }
        footer={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <OriasButton
                variant="primary"
                size="sm"
                iconId={running ? 'sliders' : 'play'}
                data-testid="progress-sim-toggle"
                onClick={() => (running ? setRunning(false) : handleStart())}
              >
                <span>
                  {running
                    ? 'Jeda Aksi'
                    : progress >= 100
                    ? 'Ulangi Aksi'
                    : 'Mulai Aksi'}
                </span>
              </OriasButton>
              <OriasButton
                variant="outline"
                size="sm"
                data-testid="progress-sim-reset"
                onClick={handleReset}
              >
                <span>Reset</span>
              </OriasButton>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-[#545A6E] mr-1">Loncat cepat:</span>
              {[0, 35, 72, 100].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePreset(preset)}
                  className={`px-2.5 py-1 rounded-[8px] font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
                    !isIndeterminate && progress === preset
                      ? 'bg-[#5227CC] text-white border-[#5227CC]'
                      : 'bg-[#F4F5F8] text-[#1A1429] border-[#D4DBE6] hover:border-[#93D2FF]'
                  }`}
                >
                  {preset}%
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="rounded-[16px] bg-white/95 border border-[#D4DBE6] p-6 shadow-[0_8px_24px_-16px_rgba(82,39,204,0.2)] flex flex-col md:flex-row items-center gap-6">
          <OriasProgressRing
            value={progress}
            indeterminate={isIndeterminate}
            size={108}
            strokeWidth={8}
            label="Aksi"
            tone="prism"
            testId="demo-progress-ring"
          />

          <div className="flex-1 w-full min-w-0">
            <OriasProgress
              value={progress}
              indeterminate={isIndeterminate}
              label="Menerbitkan Bundel Desain Orias"
              statusText={getActionStatusText(progress, isIndeterminate)}
              tone="prism"
              size="lg"
              milestones={ACTION_MILESTONES}
              testId="demo-progress-bar"
            />
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Color Tones & Size Scales */}
      <OriasPlaygroundCard
        title="02. Varian Warna & Ukuran Progress Aksi"
        description="Empat palet kristal Orias (Prisma 4 Warna, Ungu Royal, Biru Ice, Kuning Cerah) serta tiga ketebalan lintasan untuk kartu aksi maupun baris tabel."
        testId="loading-aksi-variants"
        padding="lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 4 Color Tones */}
          <div className="lg:col-span-7 rounded-[16px] bg-white/95 border border-[#D4DBE6] p-5 space-y-5">
            <p className="text-xs font-bold text-[#1A1429]">Varian Palet Warna</p>
            <OriasProgress
              value={82}
              label="Prisma 4 Warna (Default)"
              tone="prism"
              size="md"
              testId="progress-tone-prism"
            />
            <OriasProgress
              value={66}
              label="Ungu Royal (Aksi Utama)"
              tone="royal"
              size="md"
              testId="progress-tone-royal"
            />
            <OriasProgress
              value={48}
              label="Biru Ice (Sinkronisasi Data)"
              tone="ice"
              size="md"
              testId="progress-tone-ice"
            />
            <OriasProgress
              value={100}
              label="Kuning Cerah (Tuntas 100%)"
              tone="citrine"
              size="md"
              testId="progress-tone-citrine"
            />
          </div>

          {/* Sizes & Ring Showcase */}
          <div className="lg:col-span-5 rounded-[16px] bg-white/95 border border-[#D4DBE6] p-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-bold text-[#1A1429]">Ukuran Lintasan (sm · md · lg)</p>
              <OriasProgress value={42} label="Kecil (sm)" size="sm" tone="ice" />
              <OriasProgress value={68} label="Sedang (md)" size="md" tone="prism" />
              <OriasProgress value={90} label="Besar (lg)" size="lg" tone="prism" />
            </div>

            <div className="pt-4 border-t border-[#E9ECF2] flex items-center justify-around gap-3">
              <OriasProgressRing value={38} size={78} strokeWidth={6} tone="ice" label="Unduh" />
              <OriasProgressRing value={76} size={78} strokeWidth={6} tone="prism" label="Ekspor" />
              <OriasProgressRing value={100} size={78} strokeWidth={6} tone="citrine" label="Siap" />
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 03. CodeBlock */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            03. Spesifikasi Kode Loading Aksi
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Gunakan <span className="font-mono text-[#5227CC]">OriasProgress</span> dan{' '}
            <span className="font-mono text-[#5227CC]">OriasProgressRing</span> untuk menampilkan progres aksi secara interaktif.
          </p>
        </div>
        <CodeBlock tabs={AKSI_CODE_TABS} />
      </section>
    </div>
  );
}
