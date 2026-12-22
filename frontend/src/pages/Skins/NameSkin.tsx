import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_AVATAR_FRAMES,
  ORIAS_AVATAR_FRAME_CATEGORIES,
  OriasAvatar,
  OriasButton,
  OriasInput,
  OriasModal,
  OriasNameSkin,
  OriasPlaygroundCard,
  OriasTabs,
  filterOriasAvatarFrames,
  getOriasAvatarFrame,
  type OriasAvatarFrameCategory,
  type OriasAvatarFrameId,
} from '@orias/ui';
import { ORIAS_SAMPLE_PORTRAIT } from './samplePortrait';

type CategoryFilter = 'Semua' | OriasAvatarFrameCategory;

const NAME_SKIN_CODE_TABS = [
  {
    id: 'basic',
    label: 'OriasNameSkin',
    title: 'OriasNameSkin.tsx — 20 Skin Nama Animasi Mengikuti Tema Border & Banner',
    code: `import { OriasNameSkin } from '@bayuharlanpriangga/orias-ui';

export function StyledUserName() {
  return (
    <OriasNameSkin skin="inferno-blaze" size="lg" animated>
      Bayu Harlan
    </OriasNameSkin>
  );
}`,
  },
  {
    id: 'profile',
    label: 'Di OriasProfileLayout',
    title: 'OriasProfileLayout.tsx — Slot Independen nameSkin',
    code: `import { OriasProfileLayout } from '@bayuharlanpriangga/orias-ui';

export function ProfilePage() {
  return (
    <OriasProfileLayout
      name="Bayu Harlan"
      bannerSkin="prism-orbit"
      avatarFrame="prism-orbit"
      nameSkin="prism-orbit"
      entranceEffect="prism-orbit"
    />
  );
}`,
  },
] as const;

export function SkinNama() {
  const [category, setCategory] = useState<CategoryFilter>('Semua');
  const [animated, setAnimated] = useState(true);
  const [previewId, setPreviewId] = useState<OriasAvatarFrameId | null>(null);
  const [sampleName, setSampleName] = useState('Bayu Harlan');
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
    <div className="space-y-8" data-testid="skins-subpage-nama">
      <div className="space-y-5">
        <div className="overflow-x-auto orias-scroll-hidden pb-1">
          <OriasTabs<CategoryFilter>
            ariaLabel="Filter kategori skin nama"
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
          title="01. Skin Nama"
          padding="lg"
          testId="skins-nama-catalog"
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSkins.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCopied(false);
                setPreviewId(item.id);
              }}
              data-testid={`skin-nama-card-${item.id}`}
              className="group relative flex flex-col items-center justify-between rounded-[22px] bg-white border border-[#DCE5F5] hover:border-[#5227CC] px-6 pt-8 pb-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(82,39,204,0.45)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]"
            >
              <div className="min-h-[60px] flex items-center justify-center">
                <OriasNameSkin
                  skin={item.id}
                  size="md"
                  animated={animated}
                >
                  {sampleName || 'Bayu Harlan'}
                </OriasNameSkin>
              </div>
              <span className="mt-5 font-display text-xs font-extrabold text-[#545A6E] group-hover:text-[#5227CC] transition-colors">
                {item.name}
              </span>
            </button>
          ))}
        </div>
        </OriasPlaygroundCard>
      </div>

      <OriasModal
        open={Boolean(activeMeta)}
        onClose={() => setPreviewId(null)}
        title={activeMeta?.name ?? 'Pratinjau Skin Nama'}
        size="md"
        footer={
          <div className="flex items-center justify-end gap-2">
            <OriasButton variant="outline" size="sm" onClick={handleCopy}>
              <span>{copied ? 'Prop Tersalin ✓' : 'Salin Prop'}</span>
            </OriasButton>
            <OriasButton variant="primary" size="sm" onClick={() => setPreviewId(null)}>
              <span>Tutup</span>
            </OriasButton>
          </div>
        }
      >
        {activeMeta && (
          <div className="space-y-5">
            <div className="rounded-[22px] bg-[#FAFBFD] border border-[#E2EAF7] px-6 py-8 flex flex-col items-center justify-center gap-5">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <OriasAvatar
                  name={sampleName || 'Bayu Harlan'}
                  src={ORIAS_SAMPLE_PORTRAIT}
                  size="lg"
                  frame={activeMeta.id}
                  frameAnimated={animated}
                  status="online"
                />
                <div className="flex flex-col items-center sm:items-start gap-2">
                  <OriasNameSkin
                    skin={activeMeta.id}
                    size="xl"
                    animated={animated}
                  >
                    {sampleName || 'Bayu Harlan'}
                  </OriasNameSkin>
                  <p className="font-mono text-xs font-semibold text-[#64748B]">
                    @bayuharlan
                  </p>
                </div>
              </div>
            </div>

            <OriasInput
              label="Coba Nama Sendiri"
              value={sampleName}
              onChange={(e) => setSampleName(e.target.value)}
              placeholder="Ketik nama untuk pratinjau..."
            />
          </div>
        )}
      </OriasModal>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Skin Nama
        </h2>
        <CodeBlock tabs={NAME_SKIN_CODE_TABS} />
      </section>
    </div>
  );
}
