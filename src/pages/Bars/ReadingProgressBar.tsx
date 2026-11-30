import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasReadingProgressBar,
  OriasScrollArea,
  OriasSlider,
  type OriasReadingProgressSize,
  type OriasReadingProgressVariant,
} from '@orias/ui';

const ARTICLE_PARAGRAPHS = [
  {
    heading: 'Bab I — Cahaya Pertama di Astral Atelier',
    body: 'Sistem desain Orias dibangun agar antarmuka web modern tidak terasa kaku seperti formulir lama, namun tetap jernih dan cepat dibaca. Setiap garis progres baca berfungsi seperti penunjuk bintang yang menemani perjalanan pembaca dari paragraf pertama hingga penutup.',
  },
  {
    heading: 'Bab II — Mengapa Bukan Garis Datar Biasa?',
    body: 'Reading progress bar datar sering kali tertukar dengan garis pemisah atau scrollbar tipis. Dengan menambahkan gelombang shimmer prisma 4 warna dan bintang komet Citrine yang meluncur tepat di ujung progres, mata pembaca langsung menangkap seberapa jauh mereka melangkah tanpa mengganggu konsentrasi.',
  },
  {
    heading: 'Bab III — Pos Konstelasi 25% · 50% · 75% · 100%',
    body: 'Pada varian Constellation, empat titik bintang kecil menyala satu per satu setiap kali pembaca melampaui seperempat artikel. Efek micro-reward ini sangat cocok untuk blog panjang, dokumentasi interaktif, artikel edukasi, maupun cerita bersambung.',
  },
  {
    heading: 'Bab IV — Selebrasi 100% Selesai Membaca',
    body: 'Begitu mencapai akhir halaman (100%), bintang komet di ujung bar berputar ceria memancarkan aura emas Citrine sementara lencana progres berubah menjadi "✦ Selesai 100%". Coba scroll sampai dasar kotak ini atau geser slider simulasi di atas!',
  },
];

const CODE_TABS = [
  {
    id: 'reading-progress-inline',
    label: 'OriasReadingProgressBar',
    title: 'OriasReadingProgressBar — Komet Bintang & Pos Konstelasi',
    code: `import { useState } from 'react';
import {
  OriasReadingProgressBar,
  OriasScrollArea,
} from '@bayuharlanpriangga/orias-ui';

export function ArticleReaderCard() {
  const [progress, setProgress] = useState(0);

  return (
    <div className="space-y-3">
      <OriasReadingProgressBar
        scrollProgress={progress}
        variant="constellation" // 'comet' | 'constellation'
        placement="inline"      // 'bottom' | 'top' | 'inline'
        size="md"               // 'sm' | 'md' | 'lg'
        showBadge
        label="Artikel Panduan Orias"
      />

      <OriasScrollArea maxHeight={260} onScrollProgressChange={setProgress}>
        {/* Konten artikel panjang */}
      </OriasScrollArea>
    </div>
  );
}`,
  },
] as const;

export function ReadingProgressBar() {
  const [variant, setVariant] = useState<OriasReadingProgressVariant>('comet');
  const [size, setSize] = useState<OriasReadingProgressSize>('md');
  const [showBadge, setShowBadge] = useState(true);
  const [articleProgress, setArticleProgress] = useState(0.32);

  return (
    <div className="space-y-10" data-testid="bars-subpage-reading-progress-bar">
      <OriasPlaygroundCard
        title="01. OriasReadingProgressBar (Rel Komet Bintang & Konstelasi)"
        description="Dirancang ulang agar tidak flat seperti scrollbar biasa: pita prisma 4 warna dengan shimmer cahaya mengalir, bintang komet Citrine yang meluncur di ujung progres, mode pos bintang Konstelasi, dan selebrasi saat mencapai 100%!"
        testId="bars-reading-progress-playground"
      >
        <div className="space-y-6">
          {/* Interactive Controls */}
          <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-[#E9ECF2]">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E]">
                Varian:
              </span>
              {(['comet', 'constellation'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVariant(v)}
                  className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                    variant === v
                      ? 'bg-[#5227CC] text-white shadow-xs'
                      : 'bg-[#F4F6FB] text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {v === 'comet' ? 'Komet Bintang' : 'Konstelasi'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E]">
                Tebal:
              </span>
              {(['sm', 'md', 'lg'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase transition-all cursor-pointer ${
                    size === s
                      ? 'bg-[#49A6F2] text-white shadow-xs'
                      : 'bg-[#F4F6FB] text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowBadge((b) => !b)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                showBadge
                  ? 'bg-[#FFD426] text-[#1A1429] shadow-xs'
                  : 'bg-[#F4F6FB] text-[#545A6E]'
              }`}
            >
              Lencana Persen: {showBadge ? 'Aktif' : 'Nonaktif'}
            </button>
          </div>

          {/* Live Inline Preview + Quick Scrubber */}
          <div className="rounded-[22px] border border-[#DCE6F7] bg-white/95 p-5 space-y-5">
            <OriasReadingProgressBar
              scrollProgress={articleProgress}
              variant={variant}
              placement="inline"
              size={size}
              showBadge={showBadge}
              label="Kisah Astral Atelier — Orias UI"
              testId="demo-reading-progress-inline"
            />

            <OriasSlider
              label="Simulasi Cepat Progres Baca (atau scroll artikel di bawah)"
              value={Math.round(articleProgress * 100)}
              min={0}
              max={100}
              step={1}
              size="sm"
              tone="prism"
              formatValue={(v) => `${v}%`}
              onChange={(v) => setArticleProgress(v / 100)}
              testId="demo-reading-progress-scrubber"
            />

            {/* Simulated Sticky Article Header + Scrollable Article Body */}
            <div className="relative rounded-[20px] border border-[#DCE6F7] bg-[#FBFBFF] overflow-hidden">
              <div className="relative bg-white/95 px-4 py-3 border-b border-[#E9ECF2] flex items-center justify-between">
                <span className="font-display text-xs font-bold text-[#1A1429]">
                  Pratinjau Sticky Header Artikel (Scroll ke Bawah ↓)
                </span>
                <span className="font-mono text-[10px] font-bold text-[#5227CC]">
                  {Math.round(articleProgress * 100)}%
                </span>
                <OriasReadingProgressBar
                  scrollProgress={articleProgress}
                  variant={variant}
                  placement="bottom"
                  size={size}
                  testId="demo-reading-progress-sticky"
                />
              </div>

              <OriasScrollArea
                surface="light"
                maxHeight={210}
                onScrollProgressChange={setArticleProgress}
                className="rounded-none border-0"
                testId="demo-reading-article-scroll"
              >
                <div className="p-5 space-y-5">
                  {ARTICLE_PARAGRAPHS.map((sec) => (
                    <article key={sec.heading} className="space-y-1.5">
                      <h4 className="font-display text-sm font-extrabold text-[#1A1429]">
                        {sec.heading}
                      </h4>
                      <p className="text-xs leading-relaxed text-[#4A5168]">
                        {sec.body}
                      </p>
                    </article>
                  ))}
                </div>
              </OriasScrollArea>
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Reading Progress Bar
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
