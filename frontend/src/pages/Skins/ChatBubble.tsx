import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_AVATAR_FRAMES,
  ORIAS_AVATAR_FRAME_CATEGORIES,
  OriasAvatar,
  OriasButton,
  OriasChatBubbleSkin,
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

const BUBBLE_SKIN_CODE_TABS = [
  {
    id: 'basic',
    label: 'OriasChatBubbleSkin',
    title: 'OriasChatBubbleSkin.tsx — 20 Skin Bubble Chat Mengikuti Tema Border & Banner',
    code: `import { OriasChatBubbleSkin } from '@bayuharlanpriangga/orias-ui';

export function StyledChatMessage() {
  return (
    <OriasChatBubbleSkin
      skin="neko-crystal"
      align="right"
      sender="Bayu Harlan"
      timestamp="18:40"
      animated
    >
      Skin lintas ekosistemnya langsung aktif otomatis di chat!
    </OriasChatBubbleSkin>
  );
}`,
  },
] as const;

export function BubbleChat() {
  const [category, setCategory] = useState<CategoryFilter>('Semua');
  const [animated, setAnimated] = useState(true);
  const [previewId, setPreviewId] = useState<OriasAvatarFrameId | null>(null);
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
    <div className="space-y-8" data-testid="skins-subpage-bubble">
      <div className="space-y-5">
        <div className="overflow-x-auto orias-scroll-hidden pb-1">
          <OriasTabs<CategoryFilter>
            ariaLabel="Filter kategori skin bubble chat"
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
          title="01. Skin Bubble Chat"
          padding="lg"
          testId="skins-bubble-catalog"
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
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {visibleSkins.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCopied(false);
                setPreviewId(item.id);
              }}
              data-testid={`skin-bubble-card-${item.id}`}
              className="group relative flex flex-col items-center justify-between rounded-[22px] bg-white border border-[#DCE5F5] hover:border-[#5227CC] px-6 pt-9 pb-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(82,39,204,0.45)] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]"
            >
              <div className="w-full flex justify-center py-2">
                <OriasChatBubbleSkin
                  skin={item.id}
                  align="left"
                  animated={animated}
                >
                  Halo! Quest harian sudah selesai.
                </OriasChatBubbleSkin>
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
        title={activeMeta?.name ?? 'Pratinjau Bubble Chat'}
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
          <div className="rounded-[22px] bg-[#FAFBFD] border border-[#E2EAF7] p-6 sm:p-7 space-y-6">
            {/* Incoming message */}
            <div className="flex items-end gap-3">
              <OriasAvatar
                name="Nadia Kusuma"
                size="sm"
                frame={activeMeta.id}
                frameAnimated={animated}
              />
              <OriasChatBubbleSkin
                skin={activeMeta.id}
                align="left"
                sender="Nadia Kusuma"
                timestamp="18:38"
                animated={animated}
              >
                Keren banget tema {activeMeta.name}-nya, langsung nyambung sama border dan banner!
              </OriasChatBubbleSkin>
            </div>

            {/* Outgoing message */}
            <div className="flex items-end justify-end gap-3">
              <OriasChatBubbleSkin
                skin={activeMeta.id}
                align="right"
                sender="Bayu Harlan"
                timestamp="18:39"
                animated={animated}
              >
                Iya! Satu tema langsung sinkron ke profil, nama, dan bubble chat di semua ekosistem.
              </OriasChatBubbleSkin>
              <OriasAvatar
                name="Bayu Harlan"
                src={ORIAS_SAMPLE_PORTRAIT}
                size="sm"
                frame={activeMeta.id}
                frameAnimated={animated}
              />
            </div>
          </div>
        )}
      </OriasModal>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Skin Bubble Chat
        </h2>
        <CodeBlock tabs={BUBBLE_SKIN_CODE_TABS} />
      </section>
    </div>
  );
}
