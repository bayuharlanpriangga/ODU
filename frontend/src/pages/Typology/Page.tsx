import { useMemo, useState } from 'react';
import {
  MBTI_GROUP_META,
  MBTI_GROUP_ORDER,
  OriasMagicTabs,
  OriasSearchBar,
  OriasTabPanel,
  OriasTabs,
  filterMbtiCharacters,
  type OriasMbtiCode,
  type OriasMbtiGroupId,
  type OriasTypologyCategory,
} from '@orias/ui';
import { CodeBlock } from '../../components/CodeBlock';
import { MbtiSpotlightModal } from './MbtiCharacterSpotlight';
import { MBTI_COMPONENT_REGISTRY } from './Mbti';

type MbtiGroupFilter = 'all' | OriasMbtiGroupId;

const TIPOLOGI_CATEGORY_TABS: readonly {
  id: OriasTypologyCategory;
  label: string;
}[] = [{ id: 'mbti', label: 'MBTI' }];

const MBTI_GROUP_FILTER_TABS: readonly { id: MbtiGroupFilter; label: string }[] = [
  { id: 'all', label: 'All (16)' },
  ...MBTI_GROUP_ORDER.map((groupId) => ({
    id: groupId as MbtiGroupFilter,
    label: `${MBTI_GROUP_META[groupId].nameId} (4)`,
  })),
];

const TIPOLOGI_CODE_TABS = [
  {
    id: 'stage',
    label: 'Interactive Stage',
    title: 'MbtiProfileStage.tsx — OriasMbtiStage dengan Animasi Skeletal 60fps',
    code: `import { OriasMbtiStage } from '@bayuharlanpriangga/orias-ui';

export function MbtiProfileStage() {
  return (
    <OriasMbtiStage
      type="ESTP"
      surface="light"
      interactive
      height={410}
    />
  );
}`,
  },
  {
    id: 'artwork',
    label: 'Pure Vector SVG',
    title: 'MbtiAvatar.tsx — Render Ilustrasi 16 Tipe MBTI Tanpa Bingkai',
    code: `import { OriasMbtiArtwork } from '@bayuharlanpriangga/orias-ui';

export function MbtiAvatar() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <OriasMbtiArtwork type="INTP" className="w-full h-auto" />
      <OriasMbtiArtwork type="ENFP" className="w-full h-auto" />
      <OriasMbtiArtwork type="ISFJ" className="w-full h-auto" />
      <OriasMbtiArtwork type="ESFP" className="w-full h-auto" />
    </div>
  );
}`,
  },
  {
    id: 'catalog',
    label: 'Color Group Data',
    title: 'mbtiCatalog.ts — Mengakses Data 16 Karakter & Kelompok Warna',
    code: `import {
  MBTI_GROUP_META,
  ORIAS_MBTI_VECTOR_CODES,
  getMbtiCharacter,
} from '@bayuharlanpriangga/orias-ui';

const estp = getMbtiCharacter('ESTP');
console.log(estp?.titleId);                      // Sang Pengusaha
console.log(MBTI_GROUP_META.diplomat.primaryHex); // #10B981
console.log(ORIAS_MBTI_VECTOR_CODES.length);      // 16`,
  },
] as const;

export function TypologyPage() {
  const [activeCategory, setActiveCategory] =
    useState<OriasTypologyCategory>('mbti');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [selectedCode, setSelectedCode] = useState<OriasMbtiCode | null>(null);
  const [activeGroup, setActiveGroup] = useState<MbtiGroupFilter>('all');
  const [groupDirection, setGroupDirection] = useState<1 | -1>(1);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCharacters = useMemo(
    () =>
      filterMbtiCharacters({
        group: activeGroup,
        query: searchQuery,
      }),
    [activeGroup, searchQuery]
  );

  const handleSelectCharacter = (code: OriasMbtiCode) => {
    setSelectedCode(code);
  };

  return (
    <div className="space-y-6 pb-12" data-testid="tipologi-page">
      {/* Category Tabs (OriasMagicTabs) */}
      <div
        data-testid="tipologi-category-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={TIPOLOGI_CATEGORY_TABS}
          value={activeCategory}
          defaultTabId="mbti"
          defaultOpen
          ariaLabel="Tab kategori aset karakter Tipologi Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori Tipologi"
          wandAriaLabelClosed="Tampilkan tab kategori Tipologi"
          wandTestId="tipologi-magic-wand"
          tabsTestId="tipologi-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveCategory(next);
          }}
        />
      </div>

      <OriasTabPanel panelKey={activeCategory} direction={direction}>
        <div className="space-y-8" data-testid="tipologi-category-mbti">
          {/* Section 1: Full 16-Character Gallery using Official OriasTabs */}
          <section
            id="tipologi-mbti-galeri"
            data-section-label="Galeri 16 Tipe MBTI"
            className="space-y-5"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="min-w-0 max-w-full overflow-x-auto orias-scroll-hidden" data-testid="mbti-group-tabs">
                <OriasTabs<MbtiGroupFilter>
                  ariaLabel="Filter kelompok warna MBTI"
                  tabs={MBTI_GROUP_FILTER_TABS}
                  value={activeGroup}
                  size="sm"
                  onChange={(next, dir) => {
                    setGroupDirection(dir);
                    setActiveGroup(next);
                  }}
                />
              </div>

              <div className="w-full lg:w-72 shrink-0">
                <OriasSearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Cari 16 tipe MBTI..."
                  ariaLabel="Cari karakter MBTI berdasarkan kode atau kostum"
                  testId="tipologi-mbti-search"
                />
              </div>
            </div>

            <OriasTabPanel panelKey={activeGroup} direction={groupDirection}>
              {filteredCharacters.length > 0 ? (
                <div
                  data-testid="mbti-gallery-grid"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                >
                  {filteredCharacters.map((char) => {
                    const TypeComponent = MBTI_COMPONENT_REGISTRY[char.code];
                    return (
                      <TypeComponent
                        key={char.code}
                        view="card"
                        selected={selectedCode === char.code}
                        onSelect={handleSelectCharacter}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-[20px] border border-dashed border-[#CBD5E1] bg-white p-10 text-center space-y-2">
                  <p className="font-['Bricolage_Grotesque'] text-base font-bold text-[#1A1429]">
                    Karakter MBTI tidak ditemukan
                  </p>
                  <p className="text-xs text-[#545A6E]">
                    Coba kata kunci seperti INTP, ENFP, ISFJ, atau ESFP.
                  </p>
                </div>
              )}
            </OriasTabPanel>
          </section>

          {/* Section 2: Library Code Usage */}
          <section
            id="tipologi-mbti-kode"
            data-section-label="Cara Penggunaan"
            className="space-y-3"
          >
            <h2 className="font-['Bricolage_Grotesque'] text-lg font-bold text-[#1A1429]">
              Cara Menggunakan OriasMbtiStage & OriasMbtiArtwork
            </h2>
            <CodeBlock tabs={TIPOLOGI_CODE_TABS} />
          </section>
        </div>
      </OriasTabPanel>

      <MbtiSpotlightModal
        code={selectedCode}
        onClose={() => setSelectedCode(null)}
      />
    </div>
  );
}

export default TypologyPage;
