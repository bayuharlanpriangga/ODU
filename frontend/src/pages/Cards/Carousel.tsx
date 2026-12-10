import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBadge,
  OriasCarousel,
  OriasLightbox,
  OriasNumerologyArtwork,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasCarouselSlide,
  type OriasLightboxItem,
} from '@orias/ui';

type CarouselSpeedId = '2500' | '4500' | '7000' | 'manual';

const SLIDE_DECK = [
  {
    id: 'prism-suite',
    tag: 'Koleksi Utama',
    title: 'Ekosistem Kristal 4 Warna',
    desc: 'Geser langsung kartu ini ke kiri atau kanan, atau biarkan cincin bintang konstelasi memutar slide secara otomatis.',
    gradient: 'from-[#2A116B] via-[#5227CC] to-[#2563EB]',
    number: '1' as const,
  },
  {
    id: 'celestial-motion',
    tag: 'Fisika 60fps',
    title: 'Swipe Bebas Tanpa Tombol Mengganggu',
    desc: 'Tahan kursor di atas kartu untuk menjeda hitung mundur bintang, lalu geser manual kapan saja dengan jari atau mouse.',
    gradient: 'from-[#0D3B7A] via-[#2563EB] to-[#49A6F2]',
    number: '7' as const,
  },
  {
    id: 'master-craft',
    tag: 'Edisi Archmage',
    title: 'Durasi Slide Bisa Dikustom Bebas',
    desc: 'Atur kecepatan putar otomatis di pojok kanan atas untuk melihat cincin mantra bintang menyesuaikan ritmenya secara live.',
    gradient: 'from-[#3B189F] via-[#6D28D9] to-[#D97706]',
    number: '11' as const,
  },
  {
    id: 'aurora-atelier',
    tag: 'Atelier Sihir',
    title: 'Sinkron Sempurna dengan Lightbox',
    desc: 'Klik kartu mana saja untuk langsung membuka pratinjau penuh di cermin scrying OriasLightbox.',
    gradient: 'from-[#065F46] via-[#0EA5E9] to-[#5227CC]',
    number: '33' as const,
  },
] as const;

const CAROUSEL_CODE_TABS = [
  {
    id: 'carousel',
    label: 'OriasCarousel',
    title: 'OriasCarousel.tsx — Auto-Slide Timer Kustom + Geser Manual',
    code: `import { OriasCarousel } from '@bayuharlanpriangga/orias-ui';

export function PromoBannerSlider() {
  return (
    <OriasCarousel
      autoPlay
      intervalMs={4500}
      pauseOnHover
      slides={[
        { id: 's1', content: <img src="/banner-1.jpg" alt="Promo 1" className="w-full" /> },
        { id: 's2', content: <img src="/banner-2.jpg" alt="Promo 2" className="w-full" /> },
      ]}
    />
  );
}`,
  },
] as const;

export function Carousel() {
  const [speed, setSpeed] = useState<CarouselSpeedId>('4500');
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const autoPlay = speed !== 'manual';
  const intervalMs = speed === 'manual' ? 4500 : Number(speed);

  const slides: OriasCarouselSlide[] = SLIDE_DECK.map((item) => ({
    id: item.id,
    ariaLabel: item.title,
    content: (
      <div
        className={`relative bg-gradient-to-br ${item.gradient} px-7 sm:px-11 py-9 sm:py-11 text-white flex flex-col sm:flex-row items-center justify-between gap-6 min-h-[244px] overflow-hidden`}
      >
        <svg
          width="320"
          height="320"
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -bottom-16 opacity-35"
        >
          <circle cx="160" cy="160" r="126" stroke="#93D2FF" strokeWidth="1.4" strokeDasharray="6 8" />
          <circle cx="160" cy="160" r="88" stroke="#FFD426" strokeWidth="1.2" strokeOpacity="0.8" />
          <path d="M56 76 L59.5 85.5 L69 89 L59.5 92.5 L56 102 L52.5 92.5 L43 89 L52.5 85.5 Z" fill="#FFD426" />
        </svg>

        <div className="relative z-10 space-y-3 max-w-md text-center sm:text-left">
          <OriasBadge shape="cloud" tone="glass" size="sm" sparkle>
            {item.tag}
          </OriasBadge>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            {item.desc}
          </p>
        </div>

        <div className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 shrink-0 rounded-[24px] bg-white/14 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-[0_16px_36px_rgba(0,0,0,0.28)]">
          <OriasNumerologyArtwork number={item.number} size={132} />
        </div>
      </div>
    ),
  }));

  const lightboxItems: OriasLightboxItem[] = SLIDE_DECK.map((item) => ({
    id: item.id,
    alt: item.title,
    title: item.title,
    caption: item.desc,
    tag: item.tag,
    content: (
      <div className={`w-[580px] max-w-full bg-gradient-to-br ${item.gradient} p-10 flex items-center justify-center`}>
        <OriasNumerologyArtwork number={item.number} size={240} />
      </div>
    ),
    thumbnail: <OriasNumerologyArtwork number={item.number} size={34} />,
  }));

  return (
    <div className="space-y-10" data-testid="cards-subpage-carousel">
      <OriasPlaygroundCard
        title="01. Carousel"
        padding="lg"
        testId="cards-carousel-playground"
        headerAction={
          <OriasTabs<CarouselSpeedId>
            ariaLabel="Atur interval otomatis carousel"
            value={speed}
            onChange={setSpeed}
            size="xs"
            tabs={[
              { id: '2500', label: '2.5s' },
              { id: '4500', label: '4.5s' },
              { id: '7000', label: '7s' },
              { id: 'manual', label: 'Manual' },
            ]}
          />
        }
      >
        <div className="w-full max-w-3xl mx-auto py-2">
          <OriasCarousel
            slides={slides}
            index={activeIdx}
            onIndexChange={setActiveIdx}
            autoPlay={autoPlay}
            intervalMs={intervalMs}
            onSlideClick={(idx) => {
              setActiveIdx(idx);
              setLightboxOpen(true);
            }}
            testId="demo-carousel"
          />
        </div>
      </OriasPlaygroundCard>

      <OriasLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={lightboxItems}
        index={activeIdx}
        onIndexChange={setActiveIdx}
      />

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Carousel
        </h2>
        <CodeBlock tabs={[...CAROUSEL_CODE_TABS]} />
      </section>
    </div>
  );
}
