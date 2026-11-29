import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasGuideBookModal,
  OriasPlaygroundCard,
  type OriasGuideBookPage,
} from '@orias/ui';

const DEMO_GUIDE_PAGES: readonly OriasGuideBookPage[] = [
  {
    id: 'mulai',
    chapter: 'Bab 01 · Pengenalan',
    title: 'Selamat Datang di Grimoire Orias',
    subtitle: 'Buku panduan interaktif bergaya magis & playful untuk onboarding dan dokumentasi aplikasi.',
    badge: 'Pengantar',
    tip: 'Coba geser (slide) halaman ke kiri/kanan, klik sudut lipatan kanan bawah, atau tekan tombol panah ← / → di keyboard!',
    content: (
      <>
        <p className="text-[#545A6E]">
          Modal <strong>Buku Panduan Grimoire</strong> dirancang khusus untuk bacaan bertahap seperti tur fitur, panduan instalasi, atau catatan rilis — bukan sekadar dialog konfirmasi singkat.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-[12px] bg-[#F7F5FF] border border-[#E0D6FB] p-3">
            <p className="font-mono text-[10px] font-bold text-[#5227CC]">MEKAR 3D</p>
            <p className="text-xs font-semibold text-[#1A1429] mt-0.5">Animasi Buku Terbuka</p>
            <p className="text-[11px] text-[#545A6E] mt-0.5">
              Terbuka lembut dengan perspektif 3D dan pendar aura 4 warna di belakang sampul.
            </p>
          </div>
          <div className="rounded-[12px] bg-[#EEF8FF] border border-[#C7E3FF] p-3">
            <p className="font-mono text-[10px] font-bold text-[#0A549E]">PARTIKEL IDLE</p>
            <p className="text-xs font-semibold text-[#1A1429] mt-0.5">Bintang Mengapung</p>
            <p className="text-[11px] text-[#545A6E] mt-0.5">
              Bintang kristal berkedip perlahan di sekeliling tepi buku tanpa mengganggu teks bacaan.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'balik-halaman',
    chapter: 'Bab 02 · Interaksi Kertas',
    title: 'Membalik Halaman Seperti Buku Asli',
    subtitle: 'Mendukung klik tombol, gestur geser (slide/swipe), klik lipatan sudut, dan navigasi keyboard.',
    badge: '3D Page Flip',
    tip: 'Setiap kali kertas dibalik, percikan partikel bintang kristal akan ikut meluncur mengikuti arah lembaran.',
    content: (
      <>
        <p className="text-[#545A6E]">
          Pada layar desktop, lembaran kertas kanan berputar 3D dari punggung buku (<em>spine</em>) dengan bayangan lipatan realistis. Pada layar mobile, transisi otomatis beradaptasi menjadi satu lembar fokus yang ringan digeser dengan ibu jari.
        </p>
        <ul className="space-y-2 text-xs text-[#1A1429]">
          <li className="flex items-start gap-2">
            <span className="font-mono font-bold text-[#5227CC]">01.</span>
            <span>Seret / geser horizontal (<code>≥ 44px</code>) langsung di atas lembar bacaan untuk membalik maju atau mundur.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-mono font-bold text-[#5227CC]">02.</span>
            <span>Klik sudut lipatan kertas di kanan bawah untuk melompat ke halaman berikutnya.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-mono font-bold text-[#5227CC]">03.</span>
            <span>Klik bab mana saja di halaman kiri untuk melompat langsung ke topik tertentu.</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'palet-sihir',
    chapter: 'Bab 03 · Harmoni Warna',
    title: 'Aturan 4 Warna Kristal Orias',
    subtitle: 'Menjaga tampilan tetap magis sekaligus lega dan mudah dibaca berlama-lama.',
    badge: 'Desain',
    tip: 'Pita pembatas Kuning Cerah di punggung buku menjadi jangkar visual khas Grimoire Orias.',
    content: (
      <>
        <p className="text-[#545A6E]">
          Permukaan kertas memakai gradasi lembut Putih Perak–Porselen agar teks <code>#1A1429</code> selalu kontras tinggi, sementara sampul luar membawa gradien penuh Ungu Royal, Biru Ice, dan Kuning Cerah.
        </p>
        <div className="space-y-2">
          {[
            { label: '60% Putih Perak', desc: 'Kertas bacaan jernih bebas lelah mata', color: '#E9ECF2' },
            { label: '30% Biru Ice', desc: 'Sorotan bab terbaca & bingkai tips', color: '#93D2FF' },
            { label: '7% Ungu Royal', desc: 'Sampul keras, penomoran bab, aksi utama', color: '#5227CC' },
            { label: '3% Kuning Cerah', desc: 'Pita pembatas buku & partikel bintang', color: '#FFD426' },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center gap-3 rounded-[10px] bg-white border border-[#E3E9F4] px-3 py-2"
            >
              <span
                className="w-3.5 h-3.5 rounded-full shrink-0 border border-[#1A1429]/15"
                style={{ backgroundColor: row.color }}
              />
              <span className="text-xs font-bold text-[#1A1429] shrink-0">{row.label}</span>
              <span className="text-[11px] text-[#545A6E] truncate">{row.desc}</span>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'selesai',
    chapter: 'Bab 04 · Siap Pakai',
    title: 'Integrasi Satu Komponen di Proyek Anda',
    subtitle: 'Cukup kirim array pages ke OriasGuideBookModal dan seluruh animasi grimoire langsung aktif.',
    badge: 'Penutup',
    tip: 'Klik tombol "Siap Mulai" di kanan bawah untuk menutup buku panduan dan menyelesaikan tur.',
    content: (
      <>
        <p className="text-[#545A6E]">
          Semua kontrol aksesibilitas (<code>role=&quot;dialog&quot;</code>, tombol <code>Esc</code>, navigasi panah keyboard, dan dukungan <code>prefers-reduced-motion</code>) sudah terpasang otomatis di dalam <code>OriasGuideBookModal</code>.
        </p>
        <div className="rounded-[12px] bg-[#F5F7FC] border border-[#D4DBE6] p-3.5 font-mono text-[11px] text-[#1A1429] space-y-1">
          <p className="text-[#5227CC] font-bold">import &#123; OriasGuideBookModal &#125; from &apos;@bayuharlanpriangga/orias-ui&apos;;</p>
          <p className="text-[#545A6E]">// Kirim prop open, onClose, bookTitle, dan pages[]</p>
        </div>
      </>
    ),
  },
];

const GUIDEBOOK_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Grimoire',
    title: 'OriasGuideBookModal.css — Sampul Buku Kristal & Kertas 2 Halaman',
    code: `/* Sampul Hardcover Grimoire Bertepi Gradien 4 Warna Orias */
.orias-grimoire-shell {
  border-radius: 26px;
  padding: 7px;
  background: linear-gradient(128deg, #3B1899 0%, #5227CC 34%, #49A6F2 68%, #93D2FF 84%, #FFD426 100%);
  box-shadow:
    0 8px 0 0 rgba(59, 24, 153, 0.42),
    0 32px 72px -18px rgba(26, 20, 41, 0.56);
  animation: orias-grimoire-bloom 520ms cubic-bezier(0.22, 1.28, 0.36, 1) both;
}

/* Efek Lengkungan Kertas Menuju Punggung Buku (Spine) */
.orias-grimoire-paper-right {
  background: linear-gradient(90deg, #EEF2FA 0%, #FFFFFF 10%, #FFFDF8 90%, #F5F7FC 100%);
  box-shadow: inset 14px 0 22px -14px rgba(59, 24, 153, 0.16);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Balik Kertas & Idle',
    title: 'OriasGuideBookModal.css — Mekar 3D, Flip Kertas & Partikel Bintang Idle',
    code: `/* Buku Mekar 3D saat Dibuka */
@keyframes orias-grimoire-bloom {
  0%   { opacity: 0; transform: perspective(1500px) translateY(28px) rotateX(18deg) scale(0.84); }
  62%  { opacity: 1; transform: perspective(1500px) translateY(-3px) rotateX(-1.5deg) scale(1.015); }
  100% { opacity: 1; transform: perspective(1500px) translateY(0) rotateX(0deg) scale(1); }
}

/* Lembar Kertas Berbalik 180° dari Punggung Buku */
@keyframes orias-grimoire-flip-next {
  0%   { transform: rotateY(0deg); }
  100% { transform: rotateY(-180deg); }
}

/* Partikel Bintang Mengapung Lembut saat Buku Terbuka Idle */
@keyframes orias-grimoire-idle-star {
  0%, 100% { opacity: 0.35; transform: translate3d(0, 0, 0) scale(0.75) rotate(0deg); }
  45%      { opacity: 1; transform: translate3d(var(--ix), var(--iy), 0) scale(1.18) rotate(26deg); }
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Buku Panduan',
    title: 'OriasGuideBookModal.tsx — Pemakaian React + TypeScript',
    code: `import { useState } from 'react';
import { OriasButton, OriasGuideBookModal } from '@bayuharlanpriangga/orias-ui';

export function OnboardingGrimoire() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OriasButton variant="primary" iconId="spark-magic" onClick={() => setOpen(true)}>
        Buka Buku Panduan
      </OriasButton>

      <OriasGuideBookModal
        open={open}
        onClose={() => setOpen(false)}
        bookTitle="Buku Panduan Orias"
        bookSubtitle="Panduan singkat sistem desain & alur kerja."
        finishLabel="Siap Mulai"
        pages={[
          {
            id: 'bab-1',
            chapter: 'Bab 01 · Pengenalan',
            title: 'Selamat Datang',
            tip: 'Geser halaman atau tekan panah ← / → untuk membalik kertas.',
            content: <p>Isi panduan langkah pertama di sini.</p>,
          },
          {
            id: 'bab-2',
            chapter: 'Bab 02 · Selesai',
            title: 'Siap Menggunakan Aplikasi',
            content: <p>Anda sudah siap menjelajahi ruang kerja.</p>,
          },
        ]}
      />
    </>
  );
}`,
  },
] as const;

export function BukuPanduan() {
  const [bookOpen, setBookOpen] = useState(false);
  const [startPage, setStartPage] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  const openAtPage = (idx: number) => {
    setStartPage(idx);
    setBookOpen(true);
  };

  return (
    <div className="space-y-10 pb-12" data-testid="modals-subpage-guidebook">
      <OriasPlaygroundCard
        eyebrow="GRIMOIRE MODAL · 3D PAGE FLIP"
        title="01. Modal Buku Panduan Magis (Grimoire)"
        description="Modal buku terbuka 2 halaman yang mekar 3D dengan aura & partikel bintang idle. Saat terbuka, halaman bisa digeser (slide/swipe) atau diklik untuk membalik kertas layaknya buku asli."
        testId="modals-guidebook-playground"
        padding="lg"
        headerAction={
          <OriasButton
            variant="primary"
            size="sm"
            iconId="spark-magic"
            data-testid="open-guidebook-modal"
            onClick={() => openAtPage(0)}
          >
            <span>Buka Buku Panduan</span>
          </OriasButton>
        }
        footer={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              Di dalam buku: seret/geser halaman kanan, klik sudut lipatan bawah, atau tekan tombol panah ← / →.
            </span>
            {completedCount > 0 && (
              <span className="font-mono font-semibold text-[#5227CC]">
                ✦ Panduan diselesaikan {completedCount}×
              </span>
            )}
          </div>
        }
      >
        {/* Interactive Grimoire Launch Deck */}
        <div className="rounded-[18px] bg-white/95 border border-[#D4DBE6] p-6 shadow-[0_14px_30px_-18px_rgba(82,39,204,0.24)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Miniature Decorative Grimoire Cover */}
          <div className="lg:col-span-5 flex justify-center">
            <button
              type="button"
              onClick={() => openAtPage(0)}
              className="group relative w-full max-w-[230px] rounded-[20px] p-[5px] bg-gradient-to-br from-[#3B1899] via-[#5227CC] via-55% to-[#FFD426] shadow-[0_8px_0_0_rgba(59,24,153,0.36),0_20px_38px_-14px_rgba(82,39,204,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:rotate-[-1deg] cursor-pointer text-left"
            >
              <div className="relative rounded-[16px] bg-gradient-to-br from-[#2B126E] via-[#4620B3] to-[#1A1429] px-5 py-6 overflow-hidden space-y-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-[#49A6F2]/25 blur-xl"
                />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#93D2FF]">
                    Orias Grimoire
                  </span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M8 0.5L9.95 6.05L15.5 8L9.95 9.95L8 15.5L6.05 9.95L0.5 8L6.05 6.05L8 0.5Z"
                      fill="#FFD426"
                    />
                  </svg>
                </div>

                <div>
                  <p className="font-display text-lg font-bold text-white leading-snug">
                    Buku Panduan Kristal
                  </p>
                  <p className="text-[11px] text-[#C8D7F2] mt-1">
                    4 Bab Interaktif · 3D Flip
                  </p>
                </div>

                <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[11px] font-semibold text-[#FFD426]">
                  <span>Klik untuk membuka</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </button>
          </div>

          {/* Direct Chapter Jump Cards */}
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-bold text-[#1A1429]">
              Atau langsung buka ke bab tertentu:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DEMO_GUIDE_PAGES.map((pg, idx) => (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() => openAtPage(idx)}
                  className="text-left rounded-[13px] px-3.5 py-3 bg-[#F8FAFF] hover:bg-[#EFEAFE]/65 border border-[#DCE4F2] hover:border-[#93D2FF] transition-all cursor-pointer space-y-0.5"
                >
                  <p className="font-mono text-[10px] font-bold text-[#5227CC]">{pg.chapter}</p>
                  <p className="text-xs font-bold text-[#1A1429] truncate">{pg.title}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Modal Buku Panduan
        </h2>
        <CodeBlock tabs={GUIDEBOOK_CODE_TABS} />
      </section>

      {/* Live Grimoire Guide Book Modal */}
      <OriasGuideBookModal
        open={bookOpen}
        onClose={() => setBookOpen(false)}
        bookTitle="Buku Panduan Kristal Orias"
        bookSubtitle="Panduan interaktif desain, gestur balik kertas, dan integrasi komponen."
        pages={DEMO_GUIDE_PAGES}
        initialPageIndex={startPage}
        finishLabel="Siap Mulai"
        onFinish={() => setCompletedCount((c) => c + 1)}
        testId="demo-guidebook-modal"
      />
    </div>
  );
}
