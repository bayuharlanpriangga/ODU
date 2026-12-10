import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasLightbox,
  OriasNumerologyArtwork,
  OriasPlaygroundCard,
  type OriasLightboxItem,
} from '@orias/ui';

const ARTWORK_SHOWCASE = [
  {
    id: 'num-1',
    number: '1' as const,
    title: 'Angka 1 · Perintis Surya',
    caption: 'Klik dua kali, scroll mouse, atau gunakan tombol +/- untuk memperbesar detail ilustrasi.',
    tag: 'Inti',
    bg: 'from-[#2A116B] via-[#5227CC] to-[#2563EB]',
  },
  {
    id: 'num-7',
    number: '7' as const,
    title: 'Angka 7 · Mistis Astral',
    caption: 'Geser kiri atau kanan di layar sentuh dan desktop untuk berpindah galeri secara mulus.',
    tag: 'Inti',
    bg: 'from-[#0D3B7A] via-[#2563EB] to-[#49A6F2]',
  },
  {
    id: 'num-11',
    number: '11' as const,
    title: 'Master 11 · Pencerah Astral',
    caption: 'Mendukung gambar URL biasa maupun komponen artwork React beresolusi vektor penuh.',
    tag: 'Master',
    bg: 'from-[#3B189F] via-[#6D28D9] to-[#D97706]',
  },
  {
    id: 'num-33',
    number: '33' as const,
    title: 'Master 33 · Mahaguru Penyihir',
    caption: 'Gunakan tombol panah keyboard, Escape untuk keluar, atau pilih langsung dari filmstrip bawah.',
    tag: 'Master',
    bg: 'from-[#065F46] via-[#0EA5E9] to-[#5227CC]',
  },
] as const;

const LIGHTBOX_ITEMS: readonly OriasLightboxItem[] = ARTWORK_SHOWCASE.map((item) => ({
  id: item.id,
  alt: item.title,
  title: item.title,
  caption: item.caption,
  tag: item.tag,
  content: (
    <div className={`w-[560px] max-w-full bg-gradient-to-br ${item.bg} p-10 flex items-center justify-center`}>
      <OriasNumerologyArtwork number={item.number} size={250} />
    </div>
  ),
  thumbnail: <OriasNumerologyArtwork number={item.number} size={34} />,
}));

const LIGHTBOX_CODE_TABS = [
  {
    id: 'lightbox',
    label: 'OriasLightbox',
    title: 'OriasLightbox.tsx — Penampil Galeri Zoom & Swipe Layar Penuh',
    code: `import { useState } from 'react';
import { OriasLightbox } from '@bayuharlanpriangga/orias-ui';

export function ProductGalleryViewer() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <OriasLightbox
      open={open}
      onClose={() => setOpen(false)}
      index={index}
      onIndexChange={setIndex}
      items={[
        { id: '1', src: '/photo-1.jpg', alt: 'Foto 1', title: 'Tampak Depan' },
        { id: '2', src: '/photo-2.jpg', alt: 'Foto 2', title: 'Detail Bahan' },
      ]}
    />
  );
}`,
  },
] as const;

export function Lightbox() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-10" data-testid="modals-subpage-lightbox">
      <OriasPlaygroundCard
        title="01. Lightbox"
        padding="lg"
        testId="modals-lightbox-playground"
      >
        <div className="w-full max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 py-2">
          {ARTWORK_SHOWCASE.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setOpen(true);
              }}
              className="group relative rounded-[18px] p-[1.5px] bg-gradient-to-br from-[#C4B5FD]/70 via-[#93D2FF]/65 to-[#FFD426]/70 text-left transition-all duration-200 hover:-translate-y-1 shadow-[0_4px_0_rgba(82,39,204,0.1)] cursor-pointer"
            >
              <div className="rounded-[16.5px] bg-white overflow-hidden">
                <div className="h-36 flex items-center justify-center bg-gradient-to-br from-[#FAF7FF] via-[#EFF7FF] to-[#FFFDF2] overflow-hidden p-3">
                  <div className="scale-90 group-hover:scale-105 transition-transform duration-300">
                    <OriasNumerologyArtwork number={item.number} size={102} />
                  </div>
                </div>
                <div className="px-3 py-2.5 border-t border-[#EDF1FA]">
                  <p className="font-display text-xs font-extrabold text-[#1A1429] truncate">
                    {item.title}
                  </p>
                  <p className="font-mono text-[10px] text-[#6D4AFF] mt-0.5">
                    Klik untuk zoom ✦
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </OriasPlaygroundCard>

      <OriasLightbox
        open={open}
        onClose={() => setOpen(false)}
        items={LIGHTBOX_ITEMS}
        index={activeIndex}
        onIndexChange={setActiveIndex}
      />

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Lightbox
        </h2>
        <CodeBlock tabs={[...LIGHTBOX_CODE_TABS]} />
      </section>
    </div>
  );
}
