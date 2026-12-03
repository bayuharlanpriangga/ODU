import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_AVATAR_FRAMES,
  ORIAS_AVATAR_FRAME_CATEGORIES,
  OriasAvatar,
  OriasButton,
  OriasModal,
  OriasPlaygroundCard,
  OriasProfileBanner,
  OriasTabs,
  filterOriasAvatarFrames,
  getOriasAvatarFrame,
  type OriasAvatarFrameCategory,
  type OriasProfileSkinId,
} from '@orias/ui';
import { ORIAS_SAMPLE_PORTRAIT } from './samplePortrait';

type CategoryFilter = 'Semua' | OriasAvatarFrameCategory;

const BANNER_CODE_TABS = [
  {
    id: 'banner',
    label: 'OriasProfileBanner',
    title: 'OriasProfileBanner.tsx — 20 Skin Banner Profil Beranimasi',
    code: `import { OriasProfileBanner } from '@bayuharlanpriangga/orias-ui';

export function ProfileCover() {
  return (
    <OriasProfileBanner
      skin="sakura-bloom" // 20 skin serasi dengan Border Avatar
      animated
      heightClassName="h-52 rounded-2xl"
    />
  );
}`,
  },
] as const;

export function BannerProfil() {
  const [category, setCategory] = useState<CategoryFilter>('Semua');
  const [animated, setAnimated] = useState(true);
  const [previewId, setPreviewId] = useState<OriasProfileSkinId | null>(null);
  const [copied, setCopied] = useState(false);

  const visibleSkins = filterOriasAvatarFrames(category);
  const activeMeta = previewId ? getOriasAvatarFrame(previewId) : undefined;

  const handleCopy = () => {
    if (!activeMeta) return;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`skin="${activeMeta.id}"`).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-8" data-testid="skins-subpage-banner">
      <div className="space-y-5">
        <div className="overflow-x-auto pb-1">
          <OriasTabs<CategoryFilter>
            ariaLabel="Filter kategori banner profil"
            value={category}
            onChange={setCategory}
            size="sm"
            tabs={[
              { id: 'Semua', label: `Semua (${ORIAS_AVATAR_FRAMES.length})` },
              ...ORIAS_AVATAR_FRAME_CATEGORIES.map((cat) => ({ id: cat, label: cat })),
            ]}
          />
        </div>

        <OriasPlaygroundCard
          title="01. Banner Profil"
          padding="lg"
          testId="skins-banner-catalog"
          headerAction={
            <OriasButton
              variant={animated ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setAnimated((a) => !a)}
              className="!h-8 !px-3"
            >
              <span>Animasi: {animated ? 'Aktif' : 'Diam'}</span>
            </OriasButton>
          }
        >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleSkins.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCopied(false);
                setPreviewId(item.id);
              }}
              data-testid={`banner-skin-card-${item.id}`}
              className="group flex flex-col text-left rounded-[18px] overflow-hidden bg-white border border-[#E1E8F4] hover:border-[#5227CC] hover:shadow-[0_14px_28px_-14px_rgba(82,39,204,0.38)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]"
            >
              <OriasProfileBanner
                skin={item.id}
                animated={animated}
                heightClassName="h-28"
              />
              <div className="px-4 py-3 flex items-center justify-center">
                <p className="font-display text-sm font-extrabold text-[#1A1429]">
                  {item.name}
                </p>
              </div>
            </button>
          ))}
        </div>
        </OriasPlaygroundCard>
      </div>

      {/* Click-to-Preview Modal showing full banner + paired profile preview */}
      <OriasModal
        open={Boolean(activeMeta)}
        onClose={() => setPreviewId(null)}
        eyebrow="Banner Profil"
        title={activeMeta?.name ?? ''}
        size="lg"
        testId="banner-profil-preview-modal"
        footer={
          activeMeta && (
            <div className="flex flex-wrap items-center justify-between gap-2 w-full">
              <div className="flex items-center gap-2">
                <code className="px-2.5 py-1 rounded-[9px] bg-[#F4F6FB] border border-[#DCE6F7] font-mono text-[11px] font-bold text-[#5227CC]">
                  skin=&quot;{activeMeta.id}&quot;
                </code>
                <OriasButton
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  className="!h-7 !px-2.5 text-[11px]"
                >
                  <span>{copied ? 'Tersalin ✓' : 'Salin'}</span>
                </OriasButton>
              </div>
              <OriasButton variant="primary" size="sm" onClick={() => setPreviewId(null)}>
                <span>Tutup</span>
              </OriasButton>
            </div>
          )
        }
      >
        {activeMeta && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <OriasButton
                variant={animated ? 'ice' : 'outline'}
                size="sm"
                onClick={() => setAnimated((a) => !a)}
                className="!h-7 !px-2.5 text-[11px]"
              >
                <span>Animasi: {animated ? 'Aktif' : 'Diam'}</span>
              </OriasButton>
            </div>

            {/* Live mini-profile mockup wearing the full animated banner + matching border */}
            <div className="rounded-[20px] overflow-hidden border border-[#DCE5F5] bg-white shadow-xs">
              <OriasProfileBanner
                skin={activeMeta.id}
                animated={animated}
                heightClassName="h-44 sm:h-52"
              />
              <div className="px-5 pb-5 flex items-end justify-between gap-4 -mt-10">
                <div className="flex items-end gap-4">
                  <div className="pl-2 pt-2">
                    <OriasAvatar
                      name="Bayu Harlan"
                      src={ORIAS_SAMPLE_PORTRAIT}
                      size="xl"
                      frame={activeMeta.id}
                      frameAnimated={animated}
                      status="online"
                    />
                  </div>
                  <div className="pb-1">
                    <p className="font-display text-lg font-extrabold text-[#1A1429]">
                      Bayu Harlan
                    </p>
                    <p className="font-mono text-xs text-[#64748B]">@bayuharlan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </OriasModal>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Banner Profil
        </h2>
        <CodeBlock tabs={BANNER_CODE_TABS} />
      </section>
    </div>
  );
}
