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
  OriasProfileEffect,
  OriasTabs,
  filterOriasAvatarFrames,
  getOriasAvatarFrame,
  type OriasAvatarFrameCategory,
  type OriasProfileSkinId,
} from '@orias/ui';
import { ORIAS_SAMPLE_PORTRAIT } from './samplePortrait';

type CategoryFilter = 'Semua' | OriasAvatarFrameCategory;

const EFFECT_CODE_TABS = [
  {
    id: 'effect',
    label: 'OriasProfileEffect',
    title: 'OriasProfileEffect.tsx — Animasi Transisi Masuk Profil',
    code: `import { OriasProfileEffect } from '@bayuharlanpriangga/orias-ui';

export function ProfileCardWithEntrance({ playKey }: { playKey: number }) {
  return (
    <div className="relative overflow-hidden rounded-3xl">
      <OriasProfileEffect
        effect="inferno-blaze" // 20 efek transisi serasi Border & Banner
        playKey={playKey}      // ubah angka ini untuk putar ulang
      />
      {/* Konten profil */}
    </div>
  );
}`,
  },
] as const;

export function TransisiProfil() {
  const [category, setCategory] = useState<CategoryFilter>('Semua');
  const [previewId, setPreviewId] = useState<OriasProfileSkinId | null>(null);
  const [playKey, setPlayKey] = useState(1);
  const [copied, setCopied] = useState(false);

  const visibleSkins = filterOriasAvatarFrames(category);
  const activeMeta = previewId ? getOriasAvatarFrame(previewId) : undefined;

  const handleCopy = () => {
    if (!activeMeta) return;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`effect="${activeMeta.id}"`).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-8" data-testid="skins-subpage-transisi">
      <div className="space-y-5">
        <div className="overflow-x-auto pb-1">
          <OriasTabs<CategoryFilter>
            ariaLabel="Filter kategori transisi profil"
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
          title="01. Transisi Profil"
          padding="lg"
          testId="skins-transisi-catalog"
        >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleSkins.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCopied(false);
                setPreviewId(item.id);
                setPlayKey((k) => k + 1);
              }}
              data-testid={`transisi-skin-card-${item.id}`}
              className="group relative flex flex-col text-left rounded-[18px] overflow-hidden bg-white border border-[#E1E8F4] hover:border-[#5227CC] hover:shadow-[0_14px_28px_-14px_rgba(82,39,204,0.38)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]"
            >
              <div className="relative h-32 overflow-hidden">
                <OriasProfileBanner
                  skin={item.id}
                  animated={false}
                  heightClassName="h-32"
                />
                <OriasProfileEffect effect={item.id} loop />
              </div>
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

      {/* Click-to-Preview Modal with Live Entrance Replay */}
      <OriasModal
        open={Boolean(activeMeta)}
        onClose={() => setPreviewId(null)}
        eyebrow="Transisi Profil"
        title={activeMeta?.name ?? ''}
        size="lg"
        testId="transisi-profil-preview-modal"
        footer={
          activeMeta && (
            <div className="flex flex-wrap items-center justify-between gap-2 w-full">
              <div className="flex items-center gap-2">
                <code className="px-2.5 py-1 rounded-[9px] bg-[#F4F6FB] border border-[#DCE6F7] font-mono text-[11px] font-bold text-[#5227CC]">
                  effect=&quot;{activeMeta.id}&quot;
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
              <div className="flex items-center gap-2">
                <OriasButton
                  variant="ice"
                  size="sm"
                  onClick={() => setPlayKey((k) => k + 1)}
                >
                  <span>✦ Putar Ulang</span>
                </OriasButton>
                <OriasButton variant="primary" size="sm" onClick={() => setPreviewId(null)}>
                  <span>Tutup</span>
                </OriasButton>
              </div>
            </div>
          )
        }
      >
        {activeMeta && (
          <div className="relative rounded-[22px] overflow-hidden border border-[#DCE5F5] bg-white shadow-xs">
            {/* Live Entrance Transition Overlay */}
            <OriasProfileEffect effect={activeMeta.id} playKey={playKey} />

            <OriasProfileBanner
              skin={activeMeta.id}
              animated
              heightClassName="h-40 sm:h-48"
            />
            <div className="px-6 pb-6">
              <div className="flex items-end justify-between gap-4 -mt-10">
                <div className="flex items-end gap-4">
                  <div className="pl-2 pt-2">
                    <OriasAvatar
                      name="Bayu Harlan"
                      src={ORIAS_SAMPLE_PORTRAIT}
                      size="xl"
                      frame={activeMeta.id}
                      frameAnimated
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
                <OriasButton variant="primary" size="sm">
                  <span>Ikuti</span>
                </OriasButton>
              </div>
              <p className="mt-3 text-xs text-[#475569]">
                Merancang antarmuka interaktif, sistem desain, dan ilustrasi vektor bernuansa magis-playful.
              </p>
            </div>
          </div>
        )}
      </OriasModal>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Transisi Profil
        </h2>
        <CodeBlock tabs={EFFECT_CODE_TABS} />
      </section>
    </div>
  );
}
