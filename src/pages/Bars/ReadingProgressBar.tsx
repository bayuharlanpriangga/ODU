import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasGrimoireProgress,
  OriasPlaygroundCard,
  OriasScrollArea,
  OriasSlider,
  OriasTabs,
  type OriasGrimoireProgressSize,
} from '@orias/ui';

const ARTICLE_PARAGRAPHS = [
  {
    heading: 'Bab I — Grimoire 3D Sebagai Penunjuk Progres Baca',
    body: 'Sebagai pengganti garis datar biasa di atas header, OriasGrimoireProgress menampilkan buku sihir 3D miring yang menampakkan ketebalan tumpukan halaman bagian bawah. Saat masih di awal halaman (0%), Grimoire tertutup rapi dengan segel bintang Sitrin.',
  },
  {
    heading: 'Bab II — Terbuka Simetris di Bagian Tengah',
    body: 'Semakin jauh pembaca menggulir halaman, kedua sisi Grimoire perlahan melebar simetris layaknya buku tebal yang dibuka di bagian tengah. Lembaran kertas melengkung organik sementara halaman aktif membalik lembut seiring progres baca.',
  },
  {
    heading: 'Bab III — Persentase Ringkas di OriasTooltip',
    body: 'Agar tampilan header tetap bersih dan fokus ke artefak 3D-nya, angka persentase tidak dipasang permanen di samping buku. Cukup arahkan kursor ke buku Grimoire untuk memunculkan OriasTooltip kristal yang menampilkan persentase secara ringkas.',
  },
  {
    heading: 'Bab IV — Pancaran Energi Saat Selesai (100%)',
    body: 'Begitu mencapai akhir artikel (100%), Grimoire terbuka lebar penuh dan memancarkan aura prisma 4 warna, cincin gelombang energi, serta percikan bintang 4-sudut dari balik punggung buku. Klik Grimoire kapan saja untuk kembali ke atas!',
  },
];

const CODE_TABS = [
  {
    id: 'grimoire-3d-progress',
    label: 'OriasGrimoireProgress (3D)',
    title: 'OriasGrimoireProgress — Buku Grimoire 3D Terbuka Perlahan + Energi 100%',
    code: `import { OriasGrimoireProgress } from '@bayuharlanpriangga/orias-ui';

export function HeaderGrimoireIndicator({ scrollProgress }: { scrollProgress: number }) {
  return (
    <OriasGrimoireProgress
      scrollProgress={scrollProgress}
      size="sm"                // 'sm' | 'md' | 'lg'
      tooltipPlacement="left"  // 'top' | 'bottom' | 'left' | 'right'
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    />
  );
}`,
  },
  {
    id: 'grimoire-with-scroll-area',
    label: 'Dengan OriasScrollArea',
    title: 'Integrasi OriasGrimoireProgress + OriasScrollArea',
    code: `import { useState } from 'react';
import {
  OriasGrimoireProgress,
  OriasScrollArea,
} from '@bayuharlanpriangga/orias-ui';

export function ArticleGrimoireReader() {
  const [progress, setProgress] = useState(0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-bold">Artikel Panduan Orias</span>
        <OriasGrimoireProgress scrollProgress={progress} size="sm" />
      </div>

      <OriasScrollArea maxHeight={260} onScrollProgressChange={setProgress}>
        {/* Konten artikel panjang */}
      </OriasScrollArea>
    </div>
  );
}`,
  },
] as const;

export function ReadingProgressBar() {
  const [size, setSize] = useState<OriasGrimoireProgressSize>('lg');
  const [articleProgress, setArticleProgress] = useState(0.5);

  return (
    <div className="space-y-10" data-testid="bars-subpage-reading-progress-bar">
      <OriasPlaygroundCard
        title="01. Reading Progress"
        testId="bars-grimoire-progress-playground"
        padding="lg"
        overflowVisible
        headerAction={
          <OriasTabs<OriasGrimoireProgressSize>
            ariaLabel="Ukuran buku Grimoire 3D"
            value={size}
            onChange={(next) => setSize(next)}
            size="xs"
            tabs={[
              { id: 'sm', label: 'SM' },
              { id: 'md', label: 'MD' },
              { id: 'lg', label: 'LG' },
            ]}
          />
        }
      >
        <div className="space-y-6">
          {/* Live 3D Grimoire Showcase */}
          <div className="flex flex-col items-center justify-center py-6">
            <OriasGrimoireProgress
              scrollProgress={articleProgress}
              size={size}
              tooltipPlacement="top"
              onClick={() => setArticleProgress(0)}
              testId="demo-grimoire-progress"
            />
          </div>

          {/* Interactive Scrubber + Presets */}
          <div className="max-w-lg mx-auto space-y-3">
            <OriasSlider
              label="Simulasi Progres Baca (atau scroll artikel di bawah)"
              value={Math.round(articleProgress * 100)}
              min={0}
              max={100}
              step={1}
              size="sm"
              tone="prism"
              formatValue={(v) => `${v}%`}
              onChange={(v) => setArticleProgress(v / 100)}
              testId="demo-grimoire-progress-slider"
            />
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[0, 25, 50, 75, 100].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setArticleProgress(preset / 100)}
                  className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold transition-all cursor-pointer ${
                    Math.round(articleProgress * 100) === preset
                      ? 'bg-[#5227CC] text-white shadow-xs'
                      : 'bg-white border border-[#D4DBE6] text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {preset}%
                </button>
              ))}
            </div>
          </div>

          {/* Live Scrollable Article Demo Connected to the 3D Grimoire */}
          <div className="relative rounded-[20px] border border-[#DCE6F7] bg-[#FBFBFF] overflow-hidden">
            <div className="bg-white/95 px-4 py-2.5 border-b border-[#E9ECF2] flex items-center justify-between gap-3">
              <span className="font-display text-xs font-bold text-[#1A1429]">
                Pratinjau Artikel (Scroll ke Bawah untuk Membuka Grimoire ↓)
              </span>
              <OriasGrimoireProgress
                scrollProgress={articleProgress}
                size="sm"
                tooltipPlacement="left"
                testId="demo-grimoire-progress-article"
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
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Reading Progress
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
