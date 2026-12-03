import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAvatar,
  OriasButton,
  OriasPlaygroundCard,
  OriasSkeleton,
  OriasSkeletonCard,
  OriasTabs,
  OriasTag,
} from '@orias/ui';

const SKELETON_CODE_TABS = [
  {
    id: 'basic',
    label: 'OriasSkeleton',
    title: 'OriasSkeleton.tsx — Shimmer Placeholder Dasar',
    code: `import { OriasSkeleton } from '@bayuharlanpriangga/orias-ui';

export function ProfileLoading() {
  return (
    <div className="flex items-center gap-3">
      <OriasSkeleton variant="circle" width={48} height={48} sparkle />
      <div className="flex-1 space-y-2">
        <OriasSkeleton variant="text" width="45%" height={14} />
        <OriasSkeleton variant="text" lines={2} />
      </div>
    </div>
  );
}`,
  },
  {
    id: 'preset',
    label: 'OriasSkeletonCard',
    title: 'OriasSkeletonCard.tsx — Preset Siap Pakai',
    code: `import { OriasSkeletonCard } from '@bayuharlanpriangga/orias-ui';

export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <OriasSkeletonCard preset="metric" />
      <OriasSkeletonCard preset="product" />
      <OriasSkeletonCard preset="article" />
      <OriasSkeletonCard preset="profile" />
    </div>
  );
}`,
  },
] as const;

export function Skeleton() {
  const [loading, setLoading] = useState(true);
  const [animated, setAnimated] = useState(true);

  return (
    <div className="space-y-10 pb-12" data-testid="loading-subpage-skeleton">
      {/* 01. Live Toggle Skeleton vs Loaded State */}
      <OriasPlaygroundCard
        title="01. Skeleton"
        padding="lg"
        testId="loading-skeleton-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<'loading' | 'ready'>
              ariaLabel="Simulasi status muat skeleton"
              value={loading ? 'loading' : 'ready'}
              onChange={(next) => setLoading(next === 'loading')}
              size="xs"
              tabs={[
                { id: 'loading', label: 'Memuat' },
                { id: 'ready', label: 'Data Siap' },
              ]}
            />
            <OriasButton
              variant={animated ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setAnimated((a) => !a)}
              className="!h-8 !px-3"
            >
              <span>{animated ? 'Shimmer: Aktif' : 'Statis'}</span>
            </OriasButton>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Profile */}
          {loading ? (
            <OriasSkeletonCard preset="profile" animated={animated} />
          ) : (
            <div className="rounded-[20px] border border-[#DDE5F4] bg-white p-4 flex items-center gap-3.5 shadow-[0_8px_24px_-18px_rgba(82,39,204,0.2)]">
              <OriasAvatar name="Raka Pratama" size="lg" ring status="online" sparkle />
              <div className="flex-1 min-w-0">
                <p className="font-display text-sm font-bold text-[#1A1429] truncate">
                  Raka Pratama
                </p>
                <p className="text-xs text-[#545A6E] truncate">Lead Product Designer · Orias</p>
              </div>
              <OriasTag size="sm" status="success" dot>
                Aktif
              </OriasTag>
            </div>
          )}

          {/* Card 2: Metric */}
          {loading ? (
            <OriasSkeletonCard preset="metric" animated={animated} />
          ) : (
            <div className="rounded-[20px] border border-[#DDE5F4] bg-white p-4 space-y-2 shadow-[0_8px_24px_-18px_rgba(82,39,204,0.2)]">
              <div className="flex items-center justify-between gap-2">
                <OriasTag size="sm" variant="soft" sparkle>
                  Pengguna Aktif
                </OriasTag>
                <span className="font-mono text-xs font-bold text-[#10B981]">+18.4%</span>
              </div>
              <p className="font-display text-2xl font-extrabold text-[#1A1429] tabular-nums">
                24.890
              </p>
              <p className="text-xs text-[#545A6E]">Tersinkronisasi 2 detik yang lalu</p>
            </div>
          )}

          {/* Card 3: Article */}
          {loading ? (
            <OriasSkeletonCard preset="article" animated={animated} />
          ) : (
            <div className="rounded-[22px] border border-[#DDE5F4] bg-white p-5 space-y-3 shadow-[0_10px_28px_-18px_rgba(82,39,204,0.22)]">
              <div className="flex items-center gap-2">
                <OriasTag size="sm" variant="prism" sparkle>
                  Panduan
                </OriasTag>
                <span className="text-[11px] text-[#64748B]">Desember 2026</span>
              </div>
              <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                Membangun Antarmuka Modern dengan Orias UI
              </h3>
              <p className="text-xs text-[#545A6E] leading-relaxed">
                Pelajari cara menggabungkan animasi pegas, komponen interaktif, dan hierarki warna 60/30/7/3 agar produk terasa hidup.
              </p>
            </div>
          )}

          {/* Card 4: Product */}
          {loading ? (
            <OriasSkeletonCard preset="product" animated={animated} />
          ) : (
            <div className="rounded-[22px] border border-[#DDE5F4] bg-white p-4 space-y-3 shadow-[0_10px_28px_-18px_rgba(82,39,204,0.22)]">
              <div className="h-[152px] rounded-[16px] bg-gradient-to-br from-[#F3EEFF] via-[#E8F5FF] to-[#FFF9DC] border border-[#DCE5F5] flex items-center justify-center">
                <span className="font-display text-3xl text-[#5227CC]">✦</span>
              </div>
              <div className="space-y-1 px-1">
                <div className="flex items-center justify-between">
                  <OriasTag size="sm" variant="soft">
                    Edisi Terbatas
                  </OriasTag>
                  <span className="font-mono text-xs font-bold text-[#854D0E]">★ 4.9</span>
                </div>
                <p className="font-display text-sm font-bold text-[#1A1429]">
                  Kartu Tarot Orias Collector Set
                </p>
              </div>
              <div className="flex items-center justify-between px-1">
                <span className="font-mono text-sm font-extrabold text-[#5227CC]">Rp 190.000</span>
                <OriasButton variant="primary" size="sm">
                  <span>Beli</span>
                </OriasButton>
              </div>
            </div>
          )}
        </div>
      </OriasPlaygroundCard>

      {/* 02. Primitive Shapes */}
      <OriasPlaygroundCard
        title="02. Bentuk Dasar Skeleton"
        padding="lg"
        testId="loading-skeleton-primitives"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3">
            <p className="font-mono text-[10.5px] font-bold uppercase text-[#545A6E]">
              Teks &amp; Pil
            </p>
            <OriasSkeleton variant="text" lines={3} animated={animated} />
            <div className="flex items-center gap-2 pt-1">
              <OriasSkeleton variant="pill" width={86} height={26} animated={animated} />
              <OriasSkeleton variant="pill" width={112} height={26} animated={animated} />
              <OriasSkeleton variant="circle" width={36} height={36} animated={animated} sparkle />
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-[10.5px] font-bold uppercase text-[#545A6E]">
              Baris Tabel
            </p>
            <OriasSkeletonCard preset="table-row" animated={animated} />
            <OriasSkeletonCard preset="table-row" animated={animated} />
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Skeleton
        </h2>
        <CodeBlock tabs={SKELETON_CODE_TABS} />
      </section>
    </div>
  );
}
