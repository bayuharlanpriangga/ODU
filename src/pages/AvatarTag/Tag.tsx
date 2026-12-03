import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasTabs,
  OriasTag,
  type OriasTagSize,
} from '@orias/ui';

const FILTER_CATEGORIES = [
  { id: 'ui', label: 'UI System', iconId: 'spark-prism' },
  { id: 'motion', label: 'Animasi 60fps', iconId: 'wand' },
  { id: 'charts', label: 'Visualisasi Data', iconId: 'chart-bar' },
  { id: 'astrology', label: 'Astrologi', iconId: 'compass' },
  { id: 'security', label: 'Keamanan', iconId: 'shield' },
] as const;

const INITIAL_REMOVABLE_TAGS = [
  'React 19',
  'TypeScript',
  'Tailwind v4',
  'Orias UI',
  'Design Tokens',
];

const TAG_CODE_TABS = [
  {
    id: 'basic',
    label: 'OriasTag',
    title: 'OriasTag.tsx — Filter Chip, Status & Tag yang Bisa Dihapus',
    code: `import { useState } from 'react';
import { OriasTag } from '@bayuharlanpriangga/orias-ui';

export function FilterTagsDemo() {
  const [selected, setSelected] = useState(true);

  return (
    <div className="flex flex-wrap gap-2">
      <OriasTag variant="prism" sparkle>
        Orias UI
      </OriasTag>
      <OriasTag
        selected={selected}
        iconId="spark-prism"
        onClick={() => setSelected((s) => !s)}
      >
        Filter Aktif
      </OriasTag>
      <OriasTag status="success" dot>
        Terverifikasi
      </OriasTag>
      <OriasTag variant="soft" removable onRemove={() => console.log('removed')}>
        TypeScript
      </OriasTag>
    </div>
  );
}`,
  },
] as const;

export function Tag() {
  const [size, setSize] = useState<OriasTagSize>('md');
  const [selectedFilters, setSelectedFilters] = useState<string[]>(['ui', 'motion']);
  const [removableTags, setRemovableTags] = useState<string[]>(INITIAL_REMOVABLE_TAGS);

  const toggleFilter = (id: string) => {
    setSelectedFilters((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-10" data-testid="avatar-tag-subpage-tag">
      {/* 01. Interactive Filter & Removable Tags */}
      <OriasPlaygroundCard
        title="01. Tag"
        padding="lg"
        testId="tag-main-playground"
        headerAction={
          <OriasTabs<OriasTagSize>
            ariaLabel="Pilih ukuran tag"
            value={size}
            onChange={setSize}
            size="xs"
            tabs={[
              { id: 'sm', label: 'SM' },
              { id: 'md', label: 'MD' },
              { id: 'lg', label: 'LG' },
            ]}
          />
        }
      >
        <div className="space-y-7">
          {/* Style Variants */}
          <div className="space-y-2.5">
            <p className="font-mono text-[10.5px] font-bold uppercase text-[#545A6E]">
              Gaya Utama
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <OriasTag size={size} variant="prism" sparkle>
                Prism
              </OriasTag>
              <OriasTag size={size} variant="soft" iconId="spark-magic">
                Soft Amethyst
              </OriasTag>
              <OriasTag size={size} variant="outline" dot>
                Outline
              </OriasTag>
              <OriasTag size={size} variant="solid" sparkle>
                Solid Utama
              </OriasTag>
            </div>
          </div>

          {/* Interactive Toggleable Filter Chips */}
          <div className="pt-5 border-t border-[#E8EEF7] space-y-2.5">
            <p className="font-mono text-[10.5px] font-bold uppercase text-[#545A6E]">
              Filter
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_CATEGORIES.map((cat) => (
                <OriasTag
                  key={cat.id}
                  size={size}
                  variant="outline"
                  iconId={cat.iconId}
                  selected={selectedFilters.includes(cat.id)}
                  onClick={() => toggleFilter(cat.id)}
                >
                  {cat.label}
                </OriasTag>
              ))}
            </div>
          </div>

          {/* Removable Chips */}
          <div className="pt-5 border-t border-[#E8EEF7] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[10.5px] font-bold uppercase text-[#545A6E]">
                Tag Hapus
              </p>
              {removableTags.length < INITIAL_REMOVABLE_TAGS.length && (
                <OriasButton
                  variant="outline"
                  size="sm"
                  onClick={() => setRemovableTags(INITIAL_REMOVABLE_TAGS)}
                  className="!h-7 !px-2.5 !text-[11px]"
                >
                  <span>Pulihkan</span>
                </OriasButton>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 min-h-[32px]">
              {removableTags.length > 0 ? (
                removableTags.map((label) => (
                  <OriasTag
                    key={label}
                    size={size}
                    variant="prism"
                    removable
                    onRemove={() =>
                      setRemovableTags((prev) => prev.filter((item) => item !== label))
                    }
                  >
                    {label}
                  </OriasTag>
                ))
              ) : (
                <span className="font-mono text-xs text-[#64748B]">Kosong</span>
              )}
            </div>
          </div>

          {/* Semantic Status Badges */}
          <div className="pt-5 border-t border-[#E8EEF7] space-y-2.5">
            <p className="font-mono text-[10.5px] font-bold uppercase text-[#545A6E]">
              Status Semantik
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <OriasTag size={size} status="info" dot>
                Diproses
              </OriasTag>
              <OriasTag size={size} status="success" dot>
                Terverifikasi
              </OriasTag>
              <OriasTag size={size} status="warning" dot>
                Menunggu
              </OriasTag>
              <OriasTag size={size} status="danger" dot>
                Dibatalkan
              </OriasTag>
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Tag
        </h2>
        <CodeBlock tabs={TAG_CODE_TABS} />
      </section>
    </div>
  );
}
