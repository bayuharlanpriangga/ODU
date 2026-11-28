import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasProductCard,
  OriasTabs,
  type OriasProductSwatch,
} from '@orias/ui';

type SurfaceBackdrop = 'silver' | 'ice' | 'ink';

interface PlaygroundProductSlot {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  ctaLabel: string;
  swatches: readonly OriasProductSwatch[];
}

const PRODUCT_SHOWCASE_SLOTS: readonly PlaygroundProductSlot[] = [
  {
    id: 'standar',
    category: 'Produk Standar',
    title: 'Koleksi Harian Kristal',
    subtitle: 'Unggah foto produk Anda sendiri untuk menguji tampilan kartu reguler.',
    price: 249000,
    rating: 4.9,
    reviewCount: 128,
    ctaLabel: 'Tambah',
    swatches: [
      { id: 'perak', label: 'Putih Perak', color: '#E9ECF2' },
      { id: 'ice', label: 'Biru Ice', color: '#49A6F2' },
      { id: 'ungu', label: 'Ungu Royal', color: '#5227CC' },
    ],
  },
  {
    id: 'promo',
    category: 'Promo Pilihan',
    title: 'Produk Diskon Spesial',
    subtitle: 'Menampilkan lencana potongan harga otomatis dan harga coret rapi.',
    price: 360000,
    originalPrice: 480000,
    rating: 4.8,
    reviewCount: 94,
    ctaLabel: 'Tambah',
    swatches: [
      { id: 'kuning', label: 'Kuning Cerah', color: '#FFD426' },
      { id: 'ice', label: 'Biru Ice', color: '#93D2FF' },
      { id: 'ink', label: 'Tinta Ungu', color: '#1A1429' },
    ],
  },
  {
    id: 'unggulan',
    category: 'Edisi Terbatas',
    title: 'Kartu Produk Unggulan',
    subtitle: 'Tepi prisma 4 warna penuh dan kilau sitrin untuk sorotan produk utama.',
    price: 590000,
    badge: 'Terlaris',
    rating: 5.0,
    reviewCount: 216,
    featured: true,
    ctaLabel: 'Beli Cepat',
    swatches: [
      { id: 'ungu', label: 'Ungu Royal', color: '#5227CC' },
      { id: 'kuning', label: 'Kuning Cerah', color: '#FFD426' },
      { id: 'perak', label: 'Putih Perak', color: '#FFFFFF' },
    ],
  },
];

const PRODUCT_CARD_CODE_TABS = [
  {
    id: 'komponen',
    label: 'Komponen Produk',
    title: 'OriasProductCard.tsx — Kartu Produk E-Commerce Orias',
    code: `import { OriasProductCard } from '@bayuharlanpriangga/orias-ui';

<OriasProductCard
  category="Edisi Terbatas"
  title="Koleksi Harian Kristal"
  price={360000}
  originalPrice={480000}
  rating={4.9}
  reviewCount={128}
  featured
  imageUrl="/foto-produk-anda.jpg"
  swatches={[
    { id: 'ungu', label: 'Ungu Royal', color: '#5227CC' },
    { id: 'ice', label: 'Biru Ice', color: '#49A6F2' },
    { id: 'kuning', label: 'Kuning Cerah', color: '#FFD426' },
  ]}
  onAddToCart={() => console.log('Masuk keranjang')}
/>`,
  },
  {
    id: 'upload',
    label: 'Mode Kanvas Upload',
    title: 'OriasProductCard.tsx — Kanvas Uji Foto Produk Interaktif',
    code: `import { useState } from 'react';
import { OriasProductCard } from '@bayuharlanpriangga/orias-ui';

export function ProductCanvasPreview() {
  const [photo, setPhoto] = useState<string | null>(null);

  return (
    <OriasProductCard
      category="Produk Standar"
      title="Koleksi Harian Kristal"
      price={249000}
      imageUrl={photo}
      allowImageUpload
      onImageUpload={(dataUrl) => setPhoto(dataUrl)}
      onImageRemove={() => setPhoto(null)}
    />
  );
}`,
  },
  {
    id: 'style',
    label: 'Style Kartu Produk',
    title: 'OriasProductCard.css — Permukaan Kristal & Hover Levitasi',
    code: `/* Kartu Produk Magis & Playful dengan Tepi Gradien 4 Warna */
.orias-product-card {
  border-radius: 20px;
  border: 1.5px solid transparent;
  background-image:
    linear-gradient(166deg, #FFFFFF 0%, #FBFCFF 62%, #F4F9FF 100%),
    linear-gradient(138deg, rgba(82,39,204,0.3), rgba(73,166,242,0.48), rgba(255,212,38,0.6));
  background-origin: border-box;
  background-clip: padding-box, border-box;
  transition: transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.orias-product-card:hover {
  transform: translateY(-6px) scale(1.008);
}`,
  },
] as const;

export function Product() {
  const [backdrop, setBackdrop] = useState<SurfaceBackdrop>('silver');
  const [uploadedPhotos, setUploadedPhotos] = useState<Record<string, string | null>>({});
  const [cartCount, setCartCount] = useState<number>(0);

  const uploadedCount = Object.values(uploadedPhotos).filter(Boolean).length;

  const handleUploadPhoto = (slotId: string, dataUrl: string) => {
    setUploadedPhotos((prev) => ({ ...prev, [slotId]: dataUrl }));
  };

  const handleRemovePhoto = (slotId: string) => {
    setUploadedPhotos((prev) => ({ ...prev, [slotId]: null }));
  };

  const handleClearAllPhotos = () => {
    setUploadedPhotos({});
  };

  return (
    <div className="space-y-10" data-testid="cards-subpage-product">
      <OriasPlaygroundCard
        title="01. Kartu Produk E-Commerce — Kanvas Uji Foto"
        description="Desain kartu produk magis & playful untuk web e-commerce. Klik atau seret foto produk Anda sendiri langsung ke kanvas kosong pada tiap kartu."
        stageTone={backdrop}
        padding="lg"
        testId="cards-product-playground"
        headerAction={
          <OriasTabs
            ariaLabel="Uji latar permukaan kartu produk"
            value={backdrop}
            onChange={(next) => setBackdrop(next)}
            size="xs"
            tabs={[
              { id: 'silver', label: 'Kanvas Perak' },
              { id: 'ice', label: 'Embun Biru Ice' },
              { id: 'ink', label: 'Tinta Ungu' },
            ]}
          />
        }
        footer={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              Tip: Setelah mengunggah foto, arahkan kursor ke gambar untuk mengganti mode{' '}
              <strong>Penuh / Utuh</strong>, menukar, atau menghapus foto.
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                data-testid="product-cart-counter"
                className="font-mono font-semibold text-[#5227CC] tabular-nums"
              >
                Keranjang · {cartCount}
              </span>
              {uploadedCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllPhotos}
                  data-testid="product-reset-photos"
                  className="px-2.5 py-1 rounded-[9px] text-xs font-semibold text-[#545A6E] hover:text-[#1A1429] bg-[#F4F5F8] hover:bg-[#E9ECF2] border border-[#D4DBE6] transition-colors cursor-pointer"
                >
                  Kosongkan Foto ({uploadedCount})
                </button>
              )}
            </div>
          </div>
        }
      >
        <div
          data-testid="product-cards-grid"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch"
        >
          {PRODUCT_SHOWCASE_SLOTS.map((slot) => (
            <OriasProductCard
              key={slot.id}
              testId={`product-card-${slot.id}`}
              category={slot.category}
              title={slot.title}
              subtitle={slot.subtitle}
              price={slot.price}
              originalPrice={slot.originalPrice}
              badge={slot.badge}
              rating={slot.rating}
              reviewCount={slot.reviewCount}
              featured={slot.featured}
              ctaLabel={slot.ctaLabel}
              swatches={slot.swatches}
              imageUrl={uploadedPhotos[slot.id] ?? null}
              allowImageUpload
              onImageUpload={(dataUrl) => handleUploadPhoto(slot.id, dataUrl)}
              onImageRemove={() => handleRemovePhoto(slot.id)}
              onAddToCart={() => setCartCount((c) => c + 1)}
            />
          ))}
        </div>
      </OriasPlaygroundCard>

      {/* Code Reference for E-Commerce Product Cards */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Kartu Produk
        </h2>
        <CodeBlock tabs={PRODUCT_CARD_CODE_TABS} />
      </section>
    </div>
  );
}
