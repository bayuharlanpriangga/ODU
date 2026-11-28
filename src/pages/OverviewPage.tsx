import { CodeBlock } from '../components/CodeBlock';
import {
  DOC_PAGES,
  DOC_PAGE_ICON_MAP,
  OriasAnimatedIcon,
  OriasButton,
  OriasCard,
  useIconBursts,
  type DocPageId,
} from '@orias/ui';

interface OverviewPageProps {
  onSelectPage: (id: DocPageId) => void;
  onOpenExport: () => void;
}

const QUICK_START_CSS = `@import "tailwindcss";

@theme {
  --font-display: "Bricolage Grotesque", sans-serif;
  --font-sans: "Plus Jakarta Sans", sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  --color-silver-canvas: #F4F5F8;
  --color-ice-frost: #E5F4FF;
  --color-amethyst-core: #5227CC;
  --color-citrine-bright: #FFD426;
}`;

const PILLARS = [
  {
    index: '01',
    iconId: 'spark-prism',
    title: 'Kartu Prisma Melayang',
    body: 'Permukaan kristal putih perak dengan tepi gradien halus, bayangan berdimensi warna Biru Ice & Ungu, serta kilau bintang sudut yang bereaksi saat disentuh.',
  },
  {
    index: '02',
    iconId: 'cursor-click',
    title: 'Tombol Kristal Kenyal',
    body: 'Tombol bertingkat 3D yang membal empuk saat ditekan, lengkap dengan sapuan kilau pelangi dan percikan bintang kecil Kuning Cerah & Biru Ice.',
  },
  {
    index: '03',
    iconId: 'palette-prism',
    title: 'Palet Magis & Playful',
    body: 'Putih Perak menjaga keterbacaan kanvas, Biru Ice memberi nuansa kristal, Ungu Royal memimpin aksi utama, dan Kuning Cerah memercikkan energi ceria.',
  },
];

export function OverviewPage({ onSelectPage, onOpenExport }: OverviewPageProps) {
  const foundationPages = DOC_PAGES.filter((p) => p.group === 'Fondasi');
  const componentPages = DOC_PAGES.filter((p) => p.group === 'Komponen');
  const { bursts, triggerBurst } = useIconBursts();

  return (
    <div className="space-y-10">
      {/* Design Pillars */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-[#1A1429]">
            Prinsip Arsitektur Gaya
          </h2>
          <OriasButton
            variant="ice"
            size="sm"
            iconId="download"
            onClick={onOpenExport}
          >
            <span>Unduh Token CSS / Tailwind</span>
          </OriasButton>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {PILLARS.map((pillar) => (
            <OriasCard
              key={pillar.index}
              as="button"
              onClick={() => triggerBurst(`pillar-${pillar.index}`)}
              className="p-6"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-[10px] inline-flex items-center justify-center bg-[#F2F6FF] border border-[#C7E3FF]">
                  <OriasAnimatedIcon
                    iconId={pillar.iconId}
                    size={19}
                    variant="duotone-purple"
                    burstKey={bursts[`pillar-${pillar.index}`] ?? 0}
                    compact
                  />
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#1A1429]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#545A6E]">
                {pillar.body}
              </p>
            </OriasCard>
          ))}
        </div>
      </section>

      {/* Directory: Fondasi */}
      <section>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-[#1A1429]">
            Fondasi Sistem
          </h2>
          <span className="text-xs font-mono text-[#545A6E] tabular-nums">
            {foundationPages.length} Halaman Dokumentasi
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {foundationPages.map((page) => (
            <OriasCard
              key={page.id}
              as="button"
              onClick={() => {
                triggerBurst(`dir-${page.id}`);
                onSelectPage(page.id);
              }}
              className="group p-5"
            >
              <div className="flex items-start justify-between gap-3 pr-5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-[10px] inline-flex items-center justify-center bg-[#F4F7FF] border border-[#D4E3FA] group-hover:border-[#93D2FF] group-hover:bg-[#E5F4FF] transition-colors shrink-0">
                    <OriasAnimatedIcon
                      iconId={DOC_PAGE_ICON_MAP[page.id]}
                      size={18}
                      variant="duotone-ice"
                      burstKey={bursts[`dir-${page.id}`] ?? 0}
                      compact
                    />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors truncate">
                    {page.title}
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#545A6E]">
                {page.description}
              </p>
            </OriasCard>
          ))}
        </div>
      </section>

      {/* Directory: Komponen */}
      <section>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-[#1A1429]">
            Pustaka Komponen UI
          </h2>
          <span className="text-xs font-mono text-[#545A6E] tabular-nums">
            {componentPages.length} Kategori Komponen
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {componentPages.map((page) => (
            <OriasCard
              key={page.id}
              as="button"
              onClick={() => {
                triggerBurst(`comp-${page.id}`);
                onSelectPage(page.id);
              }}
              className="group p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 pr-5 min-w-0">
                  <span className="w-8 h-8 rounded-[9px] inline-flex items-center justify-center bg-[#F4F1FF] border border-[#DDD4FA] group-hover:bg-[#EFEAFE] transition-colors shrink-0">
                    <OriasAnimatedIcon
                      iconId={DOC_PAGE_ICON_MAP[page.id]}
                      size={17}
                      variant="duotone-purple"
                      burstKey={bursts[`comp-${page.id}`] ?? 0}
                      compact
                    />
                  </span>
                  <h3 className="font-display text-base font-bold text-[#1A1429] group-hover:text-[#5227CC] transition-colors truncate">
                    {page.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#545A6E]">
                  {page.description}
                </p>
              </div>
            </OriasCard>
          ))}
        </div>
      </section>

      {/* Quick Start Installation */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#1A1429]">
            Pemasangan Cepat Token Dasar
          </h2>
          <p className="mt-1 text-sm text-[#545A6E]">
            Salin blok konfigurasi Tailwind CSS v4 berikut ke berkas{' '}
            <code className="font-mono text-xs bg-[#E9ECF2] px-1.5 py-0.5 text-[#1A1429]">
              src/index.css
            </code>{' '}
            pada proyek SaaS baru Anda.
          </p>
        </div>
        <CodeBlock title="src/index.css — Tailwind v4 @theme" code={QUICK_START_CSS} />
      </section>
    </div>
  );
}
