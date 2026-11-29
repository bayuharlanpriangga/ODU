import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasLoadingOverlay,
  OriasSpinner,
  OriasTabs,
} from '@orias/ui';

type OverlayMode = 'timed' | 'manual';

const HALAMAN_LOADING_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Loading',
    title: 'OriasLoadingOverlay.css — Aurora 4 Sisi Layar (Tanpa Kartu Tengah)',
    code: `/* Pendar Aurora Halus di Keempat Sisi Layar */
.orias-loading-edge-aurora {
  background:
    radial-gradient(ellipse 68% 16% at 50% 0%,   rgba(82, 39, 204, 0.24), transparent 72%),
    radial-gradient(ellipse 68% 16% at 50% 100%, rgba(73, 166, 242, 0.28), transparent 72%),
    radial-gradient(ellipse 16% 68% at 0% 50%,   rgba(147, 210, 255, 0.30), transparent 72%),
    radial-gradient(ellipse 16% 68% at 100% 50%, rgba(255, 212, 38, 0.24), transparent 72%);
  box-shadow:
    inset 0 0 42px rgba(82, 39, 204, 0.14),
    inset 0 0 92px rgba(147, 210, 255, 0.22);
}

/* Berkas Cahaya Prisma Mengalir di Tepi Atas/Bawah/Kiri/Kanan */
.orias-edge-beam-top {
  background: linear-gradient(90deg, transparent, #5227CC, #49A6F2, #FFD426, transparent);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Loading',
    title: 'OriasLoadingOverlay.css — Orbit Astrolabe & Aliran Tepi Layar',
    code: `/* Cincin Prisma Luar Searah Jarum Jam + Orbit Bintang Berlawanan */
@keyframes orias-orbit-cw  { to { transform: rotate(360deg);  } }
@keyframes orias-orbit-ccw { to { transform: rotate(-360deg); } }

@keyframes orias-core-star-pulse {
  0%, 100% { transform: scale(0.86) rotate(0deg); opacity: 0.9; }
  50%      { transform: scale(1.12) rotate(12deg); opacity: 1; }
}

.orias-orbit-cw  { transform-origin: 40px 40px; animation: orias-orbit-cw 1.55s cubic-bezier(0.45, 0.12, 0.55, 0.88) infinite; }
.orias-orbit-ccw { transform-origin: 40px 40px; animation: orias-orbit-ccw 2.4s linear infinite; }
.orias-core-star-pulse { transform-origin: 40px 40px; animation: orias-core-star-pulse 1.8s ease-in-out infinite; }`,
  },
  {
    id: 'komponen',
    label: 'Komponen Loading',
    title: 'ExampleLoading.tsx — Satu Paket Spinner Tanpa Kartu + Aurora Tepi',
    code: `import { useState } from 'react';
import { OriasButton, OriasLoadingOverlay } from '@bayuharlanpriangga/orias-ui';

export function ExampleLoading() {
  const [loading, setLoading] = useState(false);

  return (
    <>
      <OriasButton variant="primary" onClick={() => setLoading(true)}>
        Muat Halaman
      </OriasButton>

      <OriasLoadingOverlay
        open={loading}
        label="Menyelaraskan ruang kerja Orias..."
        onDismiss={() => setLoading(false)}
      />
    </>
  );
}`,
  },
] as const;

export function Halaman() {
  const [overlayMode, setOverlayMode] = useState<OverlayMode>('timed');
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const closeFullscreen = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setFullscreenOpen(false);
  };

  const launchFullscreen = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setFullscreenOpen(true);

    if (overlayMode === 'timed') {
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setFullscreenOpen(false);
      }, 3500);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="space-y-10 pb-12" data-testid="loading-subpage-halaman">
      {/* 01. Live Fullscreen Launcher + Contained Mini-Viewport Preview */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1429]">
              01. Paket Loading Layar Penuh (Tanpa Kartu)
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Uji langsung pada layar penuh atau amati pratinjau langsung di jendela simulasi bawah ini.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <OriasTabs<OverlayMode>
              ariaLabel="Mode pratinjau loading layar penuh"
              size="xs"
              value={overlayMode}
              onChange={(next) => setOverlayMode(next)}
              tabs={[
                { id: 'timed', label: '3,5 Detik' },
                { id: 'manual', label: 'Manual · Klik Tutup' },
              ]}
            />
            <OriasButton
              variant="primary"
              size="sm"
              iconId="spark-magic"
              data-testid="launch-fullscreen-loading"
              onClick={launchFullscreen}
            >
              <span>Tampilkan Loading Layar Penuh</span>
            </OriasButton>
          </div>
        </div>

        {/* Live Contained Mini-Viewport Preview */}
        <div className="relative h-[300px] sm:h-[340px] rounded-[18px] border border-[#D4DBE6] overflow-hidden bg-[#F4F5F8] shadow-[0_3px_0_rgba(212,219,230,0.65)]">
          {/* Simulated SaaS Content Underneath Frosted Overlay */}
          <div aria-hidden="true" className="p-6 grid grid-cols-12 gap-4 opacity-70 select-none">
            <div className="col-span-3 space-y-3">
              <div className="h-8 rounded-[10px] bg-white border border-[#D4DBE6]" />
              <div className="h-5 w-4/5 rounded-[8px] bg-[#E5F4FF]" />
              <div className="h-5 w-3/4 rounded-[8px] bg-white border border-[#E2E8F2]" />
              <div className="h-5 w-2/3 rounded-[8px] bg-white border border-[#E2E8F2]" />
            </div>
            <div className="col-span-9 space-y-4">
              <div className="h-10 w-2/5 rounded-[12px] bg-white border border-[#D4DBE6]" />
              <div className="grid grid-cols-3 gap-3">
                <div className="h-24 rounded-[14px] bg-white border border-[#D4DBE6]" />
                <div className="h-24 rounded-[14px] bg-white border border-[#D4DBE6]" />
                <div className="h-24 rounded-[14px] bg-white border border-[#D4DBE6]" />
              </div>
              <div className="h-28 rounded-[14px] bg-white border border-[#D4DBE6]" />
            </div>
          </div>

          {/* Contained OriasLoadingOverlay (Cardless Spinner + 4-Edge Aurora + Corner Stars) */}
          <OriasLoadingOverlay
            open={!fullscreenOpen}
            contained
            label="Menyelaraskan ruang kerja Orias..."
            testId="loading-mini-preview"
          />
        </div>
      </section>

      {/* 02. Cardless Spinner Scale & Iconic Package Breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-[16px] border border-[#D4DBE6] bg-gradient-to-br from-[#F7F8FC] via-[#F2F8FF] to-[#FFFDF4] p-6 flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-display text-base font-bold text-[#1A1429]">
              02. Skala Spinner Astral Prism Orbit
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Spinner melayang bebas langsung di atas kanvas tanpa dibungkus kotak/kartu.
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-around gap-8 py-4">
            <div className="flex flex-col items-center gap-3">
              <OriasSpinner size="sm" />
              <span className="font-mono text-[11px] font-semibold text-[#545A6E]">sm · 36px</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <OriasSpinner size="md" />
              <span className="font-mono text-[11px] font-semibold text-[#0A549E]">md · 56px</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <OriasSpinner size="lg" />
              <span className="font-mono text-[11px] font-semibold text-[#5227CC]">lg · 78px</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#D4DBE6] rounded-[16px] p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#1A1429]">
            Anatomi Satu Paket Visual
          </h2>
          <div className="space-y-3">
            {[
              {
                tag: 'TENGAH LAYAR · TANPA KARTU',
                color: 'text-[#5227CC]',
                title: 'Astrolabe 3 Lapis (Astral Prism Orbit)',
                desc: 'Busur luar gradien 4 warna berputar searah jarum jam, orbit bintang putus-putus berputar berlawanan membawa dua bola energi, dan bintang 4 sudut Kuning Cerah berdenyut lembut di pusat.',
              },
              {
                tag: '4 SISI LAYAR · AURORA VEIL',
                color: 'text-[#0A549E]',
                title: 'Pendar Aurora + Berkas Prisma Tepi',
                desc: 'Keempat sisi viewport bernapas dengan pendar Ungu Royal, Biru Ice, dan Kuning Cerah, dilengkapi 4 berkas energi tipis yang meluncur menyusuri tepi layar.',
              },
              {
                tag: '4 SUDUT LAYAR · JANGKAR BINTANG',
                color: 'text-[#8F6E00]',
                title: 'Bintang Sudut Berkedip Bergantian',
                desc: 'Empat bintang kecil di setiap sudut layar mengikat komposisi tepi sehingga spinner tengah dan bingkai layar terasa menyatu utuh.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[12px] bg-[#F7F9FD] border border-[#E2E8F2] p-3.5 space-y-1"
              >
                <p className={`font-mono text-[10px] font-bold tracking-wider ${item.color}`}>
                  {item.tag}
                </p>
                <p className="text-xs font-bold text-[#1A1429]">{item.title}</p>
                <p className="text-xs text-[#545A6E] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. CodeBlock */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            03. Spesifikasi Kode Loading Halaman
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Gunakan satu komponen <span className="font-mono text-[#5227CC]">OriasLoadingOverlay</span> untuk seluruh transisi pemuatan halaman.
          </p>
        </div>
        <CodeBlock tabs={HALAMAN_LOADING_CODE_TABS} />
      </section>

      {/* Live Fullscreen Loading Overlay */}
      <OriasLoadingOverlay
        open={fullscreenOpen}
        label={
          overlayMode === 'manual'
            ? 'Menyelaraskan ruang kerja Orias... (Klik layar atau Esc untuk menutup)'
            : 'Menyelaraskan ruang kerja Orias...'
        }
        onDismiss={closeFullscreen}
        testId="fullscreen-loading-overlay"
      />
    </div>
  );
}
