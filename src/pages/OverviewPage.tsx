import { useState } from 'react';
import {
  OriasAnimatedIcon,
  OriasBentoGrid,
  OriasBentoTile,
  OriasButton,
  OriasChaosCard,
  OriasHomeStage,
  OriasProgress,
  OriasProgressRing,
  OriasSparkline,
  OriasStickerWord,
  useIconBursts,
} from '@orias/ui';
import {
  DOC_PAGES,
  DOC_PAGE_ICON_MAP,
  type DocPageId,
} from '../data/docPages';

interface OverviewPageProps {
  onSelectPage: (id: DocPageId) => void;
  onOpenExport: () => void;
}

const STICKY_NOTES = [
  'Seret atau klik tongkat sihir di pojok kanan atas untuk mengikis teks & kartu dengan energi prisma!',
  'Seret kartu mana saja biar acak-acakan & klik stiker di judul untuk ganti mantra.',
  'Scroll ke bawah: langit berubah jadi pulau melayang & taman konstelasi ✨',
] as const;

const SPARK_DATA = [38, 52, 48, 66, 74, 82, 91, 98];

export function OverviewPage({ onSelectPage, onOpenExport }: OverviewPageProps) {
  const [topZ, setTopZ] = useState(10);
  const [cardZ, setCardZ] = useState<Record<string, number>>({
    sticky: 2,
    metric: 3,
    relic: 4,
    palette: 2,
  });
  const [potionBoost, setPotionBoost] = useState(0);
  const { bursts, triggerBurst } = useIconBursts();

  const foundationPages = DOC_PAGES.filter((p) => p.group === 'Fondasi');
  const componentPages = DOC_PAGES.filter((p) => p.group === 'Komponen');

  const bringToFront = (id: string) => {
    setTopZ((prev) => {
      const next = prev + 1;
      setCardZ((map) => ({ ...map, [id]: next }));
      return next;
    });
  };

  const effectiveProgress = Math.min(100, 88 + potionBoost);

  return (
    <OriasHomeStage
      surface="page"
      accent="orias"
      showMagicWand
      testId="home-fantasy-stage"
      contentClassName="space-y-9 pb-14"
    >
      {/* 1. PLAYFUL STICKER-STUDDED STATEMENT */}
      <div className="relative space-y-5">
        <div className="inline-flex items-center gap-2 -rotate-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[10px] bg-white/95 border-[1.5px] border-[#93D2FF] shadow-[0_3px_0_rgba(147,210,255,0.55)] font-mono text-[11px] font-bold tracking-wider text-[#5227CC]">
            <span>✦</span>
            <span>MEJA SIHIR ORIAS · #01</span>
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#1A1429] tracking-[-0.03em] leading-[1.22] max-w-4xl">
          Bangun dunia
          <OriasStickerWord
            label={['UI Magis', 'Anti Kaku', 'Penuh Sihir']}
            tone="amethyst"
            rotateDeg={-3}
            icon="star"
          />
          yang
          <OriasStickerWord
            label={['Lucu & Hidup', 'Kenyal 3D', 'Nggak Generik']}
            tone="citrine"
            rotateDeg={2.8}
            icon="bolt"
          />
          untuk ekosistem
          <OriasStickerWord
            label={['Orias', 'Fantasi', 'Kreatif']}
            tone="ice"
            rotateDeg={-2}
            icon="moon"
          />
        </h1>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <OriasButton
            variant="primary"
            size="md"
            iconId="spark-prism"
            onClick={() => onSelectPage('modal')}
          >
            <span>Coba Buku Grimoire</span>
          </OriasButton>
          <OriasButton
            variant="ice"
            size="md"
            iconId="download"
            onClick={onOpenExport}
          >
            <span>Ekspor Token</span>
          </OriasButton>

          {/* Hand-Drawn Curved Doodle Arrow Hinting to Drag the Cards */}
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#5227CC]/85 ml-2">
            <svg width="46" height="24" viewBox="0 0 46 24" fill="none" aria-hidden="true">
              <path
                d="M2 6C16 2 28 6 40 19M40 19L32 18M40 19L39 11"
                stroke="#5227CC"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="orias-fantasy-doodle"
              />
            </svg>
            <span className="font-mono text-[11px] font-semibold">
              Seret kartu di bawah atau ayunkan tongkat sihir!
            </span>
          </span>
        </div>
      </div>

      {/* 2. PLAYFUL ORGANIZED CHAOS WORKBENCH (4 Draggable Tilted Collage Cards) */}
      <div
        data-testid="home-chaos-workbench"
        className="relative grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-7 items-start py-2"
      >
        {/* Card 1: Citrine Sticky Note */}
        <OriasChaosCard
          pinStyle="sticky"
          tiltDeg={-3.2}
          chaosOffset={{ x: -4, y: 6 }}
          chaotic
          zIndex={cardZ.sticky}
          onBringToFront={() => bringToFront('sticky')}
          testId="chaos-card-sticky"
          className="md:col-span-5"
        >
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8F6E00]">
            STICKY NOTE · TEMPEL
          </p>
          <h2 className="mt-1 font-display text-base font-bold text-[#1A1429]">
            Catatan Penyihir UI
          </h2>
          <ul className="mt-3 space-y-2 text-xs text-[#4A3B00]">
            {STICKY_NOTES.map((line, i) => (
              <li key={line} className="flex items-start gap-2">
                <span className="font-mono font-bold text-[#8F6E00] shrink-0">
                  {i + 1}.
                </span>
                <span className="leading-relaxed">{line}</span>
              </li>
            ))}
          </ul>
        </OriasChaosCard>

        {/* Card 2: Washi-Taped Polaroid Metric Toy */}
        <OriasChaosCard
          pinStyle="washi"
          tiltDeg={2.8}
          chaosOffset={{ x: 6, y: -8 }}
          chaotic
          zIndex={cardZ.metric}
          onBringToFront={() => bringToFront('metric')}
          testId="chaos-card-metric"
          className="md:col-span-7 md:mt-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A549E]">
              KARTU WASHI TAPE · LIVE
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#E5F4FF] border border-[#93D2FF] font-mono text-[10px] font-semibold text-[#0A549E]">
              Siap pakai
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#545A6E]">Energi Paket @orias/ui</p>
              <p className="mt-0.5 font-display text-2xl sm:text-3xl font-bold text-[#1A1429] tabular-nums">
                28+ Komponen
              </p>
            </div>
            <OriasProgressRing
              value={effectiveProgress}
              size={78}
              strokeWidth={6}
              tone="prism"
            />
          </div>

          <div className="mt-4 rounded-[12px] bg-[#F7FAFF] border border-[#DCE8F8] px-3.5 py-2.5 flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold text-[#545A6E]">Gelombang Energi</span>
            <OriasSparkline
              data={SPARK_DATA}
              tone="amethyst"
              ariaLabel="Gelombang energi proyek"
            />
          </div>
        </OriasChaosCard>

        {/* Card 3: Interactive Crystal Potion Progress Relic */}
        <OriasChaosCard
          pinStyle="crystal"
          tiltDeg={-2.1}
          chaosOffset={{ x: -6, y: -4 }}
          chaotic
          zIndex={cardZ.relic}
          onBringToFront={() => bringToFront('relic')}
          testId="chaos-card-relic"
          className="md:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                RAMUAN KOMET PRISMA
              </p>
              <p className="text-sm font-bold text-[#1A1429] mt-0.5">
                Isi Energi Sihir Halaman
              </p>
            </div>
            <OriasButton
              variant="ice"
              size="sm"
              iconId="plus-chamfer"
              onClick={() => setPotionBoost((b) => (effectiveProgress >= 100 ? 0 : b + 6))}
            >
              <span>{effectiveProgress >= 100 ? 'Ulangi' : '+ Energi'}</span>
            </OriasButton>
          </div>
          <OriasProgress
            value={effectiveProgress}
            size="md"
            tone="prism"
          />
        </OriasChaosCard>

        {/* Card 4: Star-Pinned Palette Gems & Foundation Shortcuts */}
        <OriasChaosCard
          pinStyle="star-pin"
          tiltDeg={3.4}
          chaosOffset={{ x: 4, y: 8 }}
          chaotic
          zIndex={cardZ.palette}
          onBringToFront={() => bringToFront('palette')}
          testId="chaos-card-palette"
          className="md:col-span-5 md:-mt-3"
        >
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
            PERMATA 4 WARNA
          </p>
          <p className="text-xs font-bold text-[#1A1429] mt-0.5">
            Fondasi Cepat Orias
          </p>

          <div className="mt-3 flex items-center gap-2.5">
            {[
              { name: 'Putih Perak', hex: '#F4F5F8' },
              { name: 'Biru Ice', hex: '#93D2FF' },
              { name: 'Ungu Royal', hex: '#5227CC' },
              { name: 'Kuning Cerah', hex: '#FFD426' },
            ].map((gem) => (
              <button
                key={gem.name}
                type="button"
                title={gem.name}
                onClick={() => onSelectPage('colors')}
                className="w-8 h-8 rounded-full border-2 border-white shadow-[0_3px_10px_rgba(26,20,41,0.16)] hover:scale-115 transition-transform cursor-pointer"
                style={{ backgroundColor: gem.hex }}
                aria-label={`Buka halaman warna (${gem.name})`}
              />
            ))}
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {foundationPages.map((pg) => (
              <button
                key={pg.id}
                type="button"
                onClick={() => onSelectPage(pg.id)}
                className="px-2.5 py-1 rounded-[9px] bg-[#F4F7FF] hover:bg-[#EFEAFE] border border-[#D4E3FA] text-[11px] font-semibold text-[#1A1429] hover:text-[#5227CC] transition-colors cursor-pointer"
              >
                {pg.shortTitle} →
              </button>
            ))}
          </div>
        </OriasChaosCard>
      </div>

      {/* Flowing Horizon Divider into Floating Archipelago Section */}
      <div aria-hidden="true" className="orias-home-horizon-beam">
        <span className="orias-home-horizon-pulse" />
      </div>

      {/* 3. ASYMMETRIC FLOATING ARCHIPELAGO BENTO */}
      <OriasBentoGrid testId="home-bento-grid">
        <OriasBentoTile
          span="wide"
          featured
          tilt="left"
          eyebrow="KEPULAUAN KOMPONEN"
          title="Jelajahi Seluruh Pustaka Orias"
          description="Setiap pulau komponen punya ruang uji interaktif dan tab magis tersendiri."
          iconId="layers"
        >
          <div className="flex flex-wrap gap-2">
            {componentPages.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => {
                  triggerBurst(`home-comp-${page.id}`);
                  onSelectPage(page.id);
                }}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-[11px] bg-white/95 border border-[#D4DBE6] hover:border-[#93D2FF] hover:bg-[#F5F2FF] text-xs font-semibold text-[#1A1429] hover:text-[#5227CC] shadow-[0_2px_0_rgba(212,219,230,0.6)] transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <OriasAnimatedIcon
                  iconId={DOC_PAGE_ICON_MAP[page.id]}
                  size={15}
                  variant="duotone-purple"
                  burstKey={bursts[`home-comp-${page.id}`] ?? 0}
                  compact
                />
                <span>{page.shortTitle}</span>
              </button>
            ))}
          </div>
        </OriasBentoTile>

        <OriasBentoTile
          span="narrow"
          tilt="right"
          eyebrow="PARALLAX DUNIA FANTASI"
          title="3 Lapisan Langit Saat Di-Scroll"
          description="Perhatikan lencana di pojok kiri atas dan latar belakang yang ikut bergerak saat halaman digulir."
          iconId="compass"
        >
          <div className="space-y-2 text-xs">
            <div className="rounded-[11px] bg-[#EEF8FF]/90 border border-[#C7E3FF] px-3 py-2">
              <p className="font-mono text-[10px] font-bold text-[#0A549E]">01 · LANGIT AWAN KRISTAL</p>
              <p className="text-[11px] text-[#545A6E]">Awan melayang &amp; astrolabe raksasa berputar pelan.</p>
            </div>
            <div className="rounded-[11px] bg-[#F4F0FF]/90 border border-[#DDD4FA] px-3 py-2">
              <p className="font-mono text-[10px] font-bold text-[#5227CC]">02 · KEPULAUAN MELAYANG</p>
              <p className="text-[11px] text-[#545A6E]">Pulau kristal mini, pecahan prisma, &amp; bulan sabit.</p>
            </div>
            <div className="rounded-[11px] bg-[#FFFBE3]/90 border border-[#F2D572] px-3 py-2">
              <p className="font-mono text-[10px] font-bold text-[#8F6E00]">03 · TAMAN KONSTELASI</p>
              <p className="text-[11px] text-[#545A6E]">Jaring bintang menyala makin terang di dasar halaman.</p>
            </div>
          </div>
        </OriasBentoTile>
      </OriasBentoGrid>
    </OriasHomeStage>
  );
}
