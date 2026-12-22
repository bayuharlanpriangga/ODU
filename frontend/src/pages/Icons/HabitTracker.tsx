import { useEffect, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_HABIT_CATEGORIES,
  ORIAS_HABIT_ICONS,
  OriasButton,
  OriasHabitIcon,
  OriasPlaygroundCard,
  OriasTabPanel,
  OriasTabs,
  filterHabitIcons,
  type OriasHabitCategory,
  type OriasHabitIconId,
  type OriasHabitIconMeta,
} from '@orias/ui';

type HabitCategoryTab = 'all' | OriasHabitCategory;

const PREVIEW_SIZES: readonly number[] = [32, 44, 56];

const TILE_BASE =
  'group relative overflow-hidden p-4 rounded-[16px] text-left transition-all duration-200 flex flex-col items-center justify-center gap-2.5 cursor-pointer';
const TILE_ACTIVE = 'orias-card-prism orias-card-prism-active -translate-y-0.5';
const TILE_IDLE =
  'bg-white border border-[#DCE5F5] shadow-[0_2.5px_0_rgba(212,219,230,0.68)] hover:-translate-y-0.5 hover:border-[#93D2FF] hover:shadow-[0_4px_0_rgba(147,210,255,0.6),0_12px_20px_-12px_rgba(82,39,204,0.2)] active:translate-y-0';

const HABIT_CATEGORY_TABS: readonly { id: HabitCategoryTab; label: string }[] = [
  { id: 'all', label: `All (${ORIAS_HABIT_ICONS.length})` },
  ...ORIAS_HABIT_CATEGORIES.map((cat) => ({
    id: cat.id as HabitCategoryTab,
    label: `${cat.label} (${filterHabitIcons(cat.id).length})`,
  })),
];

function buildHabitSnippet(
  icon: OriasHabitIconMeta,
  size: number,
  animated: boolean
): string {
  return `import { OriasHabitIcon } from '@bayuharlanpriangga/orias-ui';

// ${icon.label} — ${icon.usage}
export function ${icon.name}HabitBadge() {
  return (
    <OriasHabitIcon
      id="${icon.id}"
      size={${size}}
      animated={${animated ? 'true' : 'false'}}
    />
  );
}`;
}

export interface HabitTrackerIconsProps {
  searchQuery?: string;
  onResetSearch?: () => void;
}

export function HabitTracker({
  searchQuery = '',
  onResetSearch,
}: HabitTrackerIconsProps) {
  const [category, setCategory] = useState<HabitCategoryTab>('all');
  const [catDir, setCatDir] = useState<1 | -1>(1);
  const [size, setSize] = useState<number>(44);
  const [animated, setAnimated] = useState(true);
  const [selectedId, setSelectedId] = useState<OriasHabitIconId>(
    ORIAS_HABIT_ICONS[0].id
  );
  const [playKeys, setPlayKeys] = useState<Record<string, number>>({});

  const items = filterHabitIcons(category, searchQuery);
  const selected =
    items.find((i) => i.id === selectedId) ?? items[0] ?? ORIAS_HABIT_ICONS[0];

  useEffect(() => {
    if (items.length > 0 && !items.some((i) => i.id === selectedId)) {
      setSelectedId(items[0].id);
    }
  }, [items, selectedId]);

  const handleSelect = (item: OriasHabitIconMeta) => {
    setSelectedId(item.id);
    setPlayKeys((prev) => ({ ...prev, [item.id]: (prev[item.id] ?? 0) + 1 }));
  };

  return (
    <div className="space-y-5" data-testid="habit-tracker-icons-panel">
      {/* Sub-Tabs per 1-word Habit Category */}
      <div className="overflow-x-auto orias-scroll-hidden pb-1">
        <OriasTabs<HabitCategoryTab>
          ariaLabel="Sub-tab kategori ikon habit tracker"
          value={category}
          onChange={(next, dir) => {
            setCatDir(dir);
            setCategory(next);
          }}
          size="sm"
          tabs={HABIT_CATEGORY_TABS}
        />
      </div>

      <OriasTabPanel panelKey={category} direction={catDir}>
        <div className="space-y-8" data-testid={`habit-subpage-${category}`}>
          <OriasPlaygroundCard
            title={
              category === 'all'
                ? '01. All Habit Icons'
                : `01. ${ORIAS_HABIT_CATEGORIES.find((c) => c.id === category)?.label ?? category}`
            }
            padding="lg"
            testId="habit-tracker-card"
            headerAction={
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE5F5] px-1 py-0.5">
                  {PREVIEW_SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSize(sz)}
                      className={`h-6 px-2 rounded-full font-mono text-[10.5px] font-bold transition-all cursor-pointer ${
                        size === sz
                          ? 'bg-[#5227CC] text-white'
                          : 'text-[#545A6E] hover:text-[#1A1429]'
                      }`}
                    >
                      {sz}px
                    </button>
                  ))}
                </div>

                <OriasButton
                  variant={animated ? 'ice' : 'outline'}
                  size="sm"
                  onClick={() => setAnimated((v) => !v)}
                  className="!h-8 !px-3"
                >
                  <span>{animated ? 'Animation: On' : 'Animation: Off'}</span>
                </OriasButton>
              </div>
            }
          >
            {items.length === 0 ? (
              <div className="p-8 bg-white border border-[#DCE5F5] rounded-[16px] text-center space-y-3">
                <p className="text-sm font-semibold text-[#1A1429]">
                  Tidak ditemukan ikon habit untuk &quot;{searchQuery}&quot;
                </p>
                {onResetSearch && (
                  <OriasButton variant="primary" size="sm" onClick={onResetSearch}>
                    <span>Reset Pencarian</span>
                  </OriasButton>
                )}
              </div>
            ) : (
              <div className="space-y-5">
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
                  data-testid="habit-tracker-grid"
                >
                  {items.map((item) => {
                    const isSelected = item.id === selected.id;
                    const playKey = playKeys[item.id] ?? 0;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item)}
                        data-testid={`habit-icon-tile-${item.id}`}
                        aria-pressed={isSelected}
                        className={`${TILE_BASE} ${isSelected ? TILE_ACTIVE : TILE_IDLE}`}
                      >
                        <div className="h-16 flex items-center justify-center">
                          <OriasHabitIcon
                            id={item.id}
                            size={size}
                            animated={animated}
                            active={isSelected}
                            playKey={playKey}
                          />
                        </div>
                        <p className="text-xs font-bold text-[#1A1429] truncate w-full text-center">
                          {item.label}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Live Detail Inspector Strip */}
                <div className="rounded-[18px] bg-white border border-[#DCE5F5] p-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-[16px] orias-draft-grid bg-[#FAFBFD] border border-[#DCE5F5] flex items-center justify-center shrink-0">
                      <OriasHabitIcon
                        id={selected.id}
                        size={52}
                        animated={animated}
                        active
                        playKey={playKeys[selected.id] ?? 0}
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                        {selected.label}
                      </h3>
                      <p className="text-xs text-[#545A6E] mt-0.5">{selected.usage}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </OriasPlaygroundCard>

          <section className="space-y-3" data-testid="habit-tracker-code">
            <h2 className="font-display text-xl font-bold text-[#1A1429]">
              Spesifikasi Kode {selected.label}
            </h2>
            <CodeBlock
              tabs={[
                {
                  id: 'habit-icon',
                  label: selected.label,
                  title: `OriasHabitIcon — ${selected.label} (${selected.id})`,
                  code: buildHabitSnippet(selected, size, animated),
                },
              ]}
            />
          </section>
        </div>
      </OriasTabPanel>
    </div>
  );
}
