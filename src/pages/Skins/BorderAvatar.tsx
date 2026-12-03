import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_AVATAR_FRAMES,
  ORIAS_AVATAR_FRAME_CATEGORIES,
  OriasAvatar,
  OriasAvatarFrame,
  OriasButton,
  OriasModal,
  OriasPlaygroundCard,
  OriasTabs,
  filterOriasAvatarFrames,
  getOriasAvatarFrame,
  type OriasAvatarFrameCategory,
  type OriasAvatarFrameId,
} from '@orias/ui';
import { ORIAS_SAMPLE_PORTRAIT } from './samplePortrait';

type CategoryFilter = 'Semua' | OriasAvatarFrameCategory;
type SampleAvatarMode = 'portrait' | 'initials';

const BORDER_CODE_TABS = [
  {
    id: 'avatar-prop',
    label: 'OriasAvatar + frame',
    title: 'OriasAvatar.tsx — Prop frame',
    code: `import { OriasAvatar } from '@bayuharlanpriangga/orias-ui';

export function ProfileWithBorder() {
  return (
    <OriasAvatar
      name="Bayu Harlan"
      src="/avatar.png"
      size="xl"
      frame="inferno-blaze" // 20 aset border resmi Orias
      frameAnimated
      status="online"
    />
  );
}`,
  },
  {
    id: 'standalone',
    label: 'OriasAvatarFrame',
    title: 'OriasAvatarFrame.tsx — Wrapper & SVG Standalone',
    code: `import { OriasAvatarFrame } from '@bayuharlanpriangga/orias-ui';

export function CustomPhotoWithFrame() {
  return (
    <OriasAvatarFrame frame="neko-crystal" animated>
      <img
        src="/avatar.png"
        alt="Profil"
        className="w-20 h-20 rounded-full object-cover"
      />
    </OriasAvatarFrame>
  );
}`,
  },
] as const;

export function BorderAvatar() {
  const [category, setCategory] = useState<CategoryFilter>('Semua');
  const [animated, setAnimated] = useState(true);
  const [previewId, setPreviewId] = useState<OriasAvatarFrameId | null>(null);
  const [sampleMode, setSampleMode] = useState<SampleAvatarMode>('portrait');
  const [copied, setCopied] = useState(false);

  const visibleFrames = filterOriasAvatarFrames(category);
  const activeMeta = previewId ? getOriasAvatarFrame(previewId) : undefined;
  const sampleSrc = sampleMode === 'portrait' ? ORIAS_SAMPLE_PORTRAIT : undefined;

  const handleCopy = () => {
    if (!activeMeta) return;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`frame="${activeMeta.id}"`).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-8" data-testid="skins-subpage-border">
      <div className="space-y-5">
        <div className="overflow-x-auto pb-1">
          <OriasTabs<CategoryFilter>
            ariaLabel="Filter kategori border avatar"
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
          title="01. Border Avatar"
          padding="lg"
          testId="skins-border-catalog"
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
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {visibleFrames.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCopied(false);
                setPreviewId(item.id);
              }}
              data-testid={`avatar-frame-card-${item.id}`}
              className="group flex flex-col items-center justify-center text-center rounded-[18px] px-4 py-6 bg-white border border-[#E1E8F4] hover:border-[#5227CC] hover:bg-gradient-to-b hover:from-[#F6F2FF] hover:to-white hover:shadow-[0_12px_26px_-14px_rgba(82,39,204,0.36)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]"
            >
              <div className="p-4">
                <OriasAvatar
                  name={item.name}
                  src={ORIAS_SAMPLE_PORTRAIT}
                  size="xl"
                  frame={item.id}
                  frameAnimated={animated}
                />
              </div>
              <p className="mt-2 font-display text-sm font-extrabold text-[#1A1429]">
                {item.name}
              </p>
            </button>
          ))}
        </div>
        </OriasPlaygroundCard>
      </div>

      {/* Interactive Click-to-Preview Modal */}
      <OriasModal
        open={Boolean(activeMeta)}
        onClose={() => setPreviewId(null)}
        eyebrow="Border Avatar"
        title={activeMeta?.name ?? ''}
        size="lg"
        testId="border-avatar-preview-modal"
        footer={
          activeMeta && (
            <div className="flex flex-wrap items-center justify-between gap-2 w-full">
              <div className="flex items-center gap-2">
                <code className="px-2.5 py-1 rounded-[9px] bg-[#F4F6FB] border border-[#DCE6F7] font-mono text-[11px] font-bold text-[#5227CC]">
                  frame=&quot;{activeMeta.id}&quot;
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
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <OriasTabs<SampleAvatarMode>
                ariaLabel="Pilih isi avatar"
                value={sampleMode}
                onChange={setSampleMode}
                size="xs"
                tabs={[
                  { id: 'portrait', label: 'Ilustrasi' },
                  { id: 'initials', label: 'Inisial' },
                ]}
              />
              <OriasButton
                variant={animated ? 'ice' : 'outline'}
                size="sm"
                onClick={() => setAnimated((a) => !a)}
                className="!h-7 !px-2.5 text-[11px]"
              >
                <span>Animasi: {animated ? 'Aktif' : 'Diam'}</span>
              </OriasButton>
            </div>

            <div className="flex flex-wrap items-end justify-around gap-6 rounded-[18px] bg-gradient-to-br from-[#F7F9FF] via-white to-[#F5F0FF] border border-[#DCE6F7] px-5 py-9">
              {(['md', 'lg', 'xl', '2xl'] as const).map((sz) => (
                <div key={sz} className="flex flex-col items-center gap-3">
                  <div className="p-3">
                    <OriasAvatar
                      name="Bayu Harlan"
                      src={sampleSrc}
                      size={sz}
                      frame={activeMeta.id}
                      frameAnimated={animated}
                      status="online"
                    />
                  </div>
                  <span className="font-mono text-[10px] font-bold uppercase text-[#64748B]">
                    {sz}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 rounded-[14px] bg-white border border-[#E6EDF7] px-4 py-3">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase text-[#5227CC]">
                  SVG Standalone
                </p>
                <code className="font-mono text-xs font-semibold text-[#545A6E]">
                  OriasAvatarFrame
                </code>
              </div>
              <div className="shrink-0 rounded-[12px] bg-[radial-gradient(#DCE6F7_1px,transparent_1px)] [background-size:8px_8px] border border-[#E6EDF7] p-2">
                <OriasAvatarFrame frame={activeMeta.id} animated={animated} size={74} />
              </div>
            </div>
          </div>
        )}
      </OriasModal>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Border Avatar
        </h2>
        <CodeBlock tabs={BORDER_CODE_TABS} />
      </section>
    </div>
  );
}
