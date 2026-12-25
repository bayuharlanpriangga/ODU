import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasActionMenu,
  OriasAiProviderLogo,
  OriasAnimatedIcon,
  OriasButton,
  OriasDropDown,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasDropDownOption,
} from '@orias/ui';

const ENV_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'prod', label: 'Produksi · Jakarta (ID-JKT)', iconId: 'globe', badge: 'Live' },
  { value: 'staging', label: 'Staging · Singapura (SG-01)', iconId: 'spark-prism' },
  { value: 'preview', label: 'Pratinjau · Tokyo (JP-02)', iconId: 'wand' },
  { value: 'local', label: 'Pengembangan Lokal', iconId: 'shield' },
];

const LOGO_PROVIDER_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'gemini', label: 'Google Gemini', icon: <OriasAiProviderLogo providerId="gemini" size={16} /> },
  { value: 'openai', label: 'OpenAI', icon: <OriasAiProviderLogo providerId="openai" size={16} /> },
  { value: 'anthropic', label: 'Anthropic Claude', icon: <OriasAiProviderLogo providerId="anthropic" size={16} /> },
  { value: 'groq', label: 'Groq LPU', icon: <OriasAiProviderLogo providerId="groq" size={16} /> },
];

const SWATCH_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'ungu', label: 'Ungu Royal (#5227CC)', swatch: '#5227CC' },
  { value: 'ice', label: 'Biru Ice (#49A6F2)', swatch: '#49A6F2' },
  { value: 'kuning', label: 'Kuning Cerah (#FFD426)', swatch: '#FFD426' },
  { value: 'perak', label: 'Putih Perak (#F4F5F8)', swatch: '#F4F5F8' },
];

const CASCADING_FILTER_OPTIONS: readonly OriasDropDownOption[] = [
  {
    value: 'group-metafisika',
    label: 'Metafisika',
    iconId: 'magic-orb',
    children: [
      { value: 'astrology', label: 'Astrologi', iconId: 'astrology' },
      { value: 'human-design', label: 'Human Design', iconId: 'human-design' },
      { value: 'bazi', label: 'BaZi', iconId: 'bazi' },
      { value: 'numerology', label: 'Numerologi', iconId: 'numerology' },
      { value: 'tzolkin', label: 'Tzolkin', iconId: 'tzolkin' },
    ],
  },
  {
    value: 'group-ekosistem',
    label: 'Ekosistem',
    iconId: 'spark-prism',
    children: [
      { value: 'habit-tracker', label: 'Habit Tracker', iconId: 'clock' },
      { value: 'programming', label: 'Programming', iconId: 'terminal' },
      { value: 'accounting', label: 'Akuntansi', iconId: 'table-grid' },
    ],
  },
  {
    value: 'group-atelier',
    label: 'Atelier & Skin',
    iconId: 'wand',
    children: [
      { value: 'atelier-cursor', label: 'Kursor & Trail', iconId: 'cursor-click' },
      { value: 'atelier-bg', label: 'Background', iconId: 'wallpaper' },
      { value: 'atelier-skin', label: 'Skin Profil', iconId: 'crown' },
    ],
  },
];

const ACTION_MENU_ITEMS = [
  {
    id: 'salin',
    label: 'Salin Tautan Komponen',
    description: 'Bagikan alamat pratinjau langsung',
    iconId: 'copy',
  },
  {
    id: 'ekspor',
    label: 'Unduh Token CSS',
    description: 'Ekspor variabel warna & animasi',
    iconId: 'download',
  },
  {
    id: 'gaya',
    label: 'Terapkan Tema Kristal',
    description: 'Sinkronkan 4 warna utama Orias',
    iconId: 'spark-prism',
  },
  {
    id: 'keamanan',
    label: 'Audit Aksesibilitas',
    description: 'Periksa navigasi keyboard & fokus',
    iconId: 'shield',
  },
] as const;

type DropdownAnimMode = 'spring' | 'cascade';

const DROPDOWN_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Dropdown',
    title: 'OriasDropDown.css — Desain Trigger & Panel Kristal',
    code: `/* Trigger Dropdown dengan Tepi Gradien 4 Warna saat Fokus / Terbuka */
.orias-input-prism {
  border-radius: 13px;
  border: 1.5px solid #D4DBE6;
  background: linear-gradient(180deg, #FFFFFF 0%, #F9FBFF 100%);
  box-shadow: 0 2px 0 rgba(212, 219, 230, 0.7);
}

.orias-input-prism-open {
  border: 1.5px solid transparent;
  background:
    linear-gradient(180deg, #FFFFFF 0%, #FCFDFF 100%) padding-box,
    linear-gradient(110deg, #5227CC 0%, #49A6F2 48%, #93D2FF 72%, #FFD426 100%) border-box;
  box-shadow: 0 0 0 3.5px rgba(147, 210, 255, 0.36);
}

/* Panel Popover Kristal Melayang */
.orias-dropdown-prism {
  border-radius: 16px;
  border: 1.5px solid transparent;
  background:
    linear-gradient(160deg, #FFFFFF 0%, #F9FBFF 62%, #FFFDF2 100%) padding-box,
    linear-gradient(135deg, rgba(82,39,204,0.45), rgba(73,166,242,0.52), rgba(255,212,38,0.68)) border-box;
  box-shadow: 0 18px 34px -14px rgba(82, 39, 204, 0.28);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Dropdown',
    title: 'OriasDropDown.css — Prism Spring Pop & Kaskade Pilihan',
    code: `/* 1. Animasi Panel Muncul (Prism Spring Pop) */
@keyframes orias-dropdown-pop {
  0%   { opacity: 0; transform: translateY(-8px) scale(0.95); }
  65%  { opacity: 1; transform: translateY(2px) scale(1.015); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

.orias-dropdown-prism {
  animation: orias-dropdown-pop 260ms cubic-bezier(0.34, 1.36, 0.64, 1) forwards;
}

/* 2. Animasi Kaskade Opsi Bertahap (stagger 35ms–55ms per item) */
@keyframes orias-dropdown-item-cascade {
  0%   { opacity: 0; transform: translateY(-6px) scale(0.96); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

.orias-dropdown-item-cascade {
  opacity: 0;
  animation: orias-dropdown-item-cascade 240ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

/* 3. Rotasi Chevron 180° + Bintang Sitrin Aktif */
.chevron-open { transform: rotate(180deg); transition: transform 220ms ease; }`,
  },
  {
    id: 'komponen',
    label: 'Komponen Dropdown',
    title: 'ExampleDropdown.tsx — Pemakaian React + Tailwind',
    code: `import { useState } from 'react';
import { OriasDropDown } from '@orias/ui';

export function ExampleDropdown() {
  const [region, setRegion] = useState('prod');

  return (
    <OriasDropDown
      id="env-select"
      ariaLabel="Pilih lingkungan deploy"
      value={region}
      onChange={setRegion}
      options={[
        // Bisa pakai iconId bawaan, icon JSX/logo kustom, logoSrc URL, swatch warna, atau polos!
        { value: 'prod', label: 'Produksi · Jakarta (ID-JKT)', iconId: 'globe', badge: 'Live' },
        { value: 'gemini', label: 'Google Gemini', icon: <MyCustomLogo /> },
        { value: 'img', label: 'Logo Gambar', logoSrc: '/brand-logo.png' },
        { value: 'ungu', label: 'Ungu Royal', swatch: '#5227CC' },
      ]}
    />
  );
}`,
  },
  {
    id: 'bertingkat',
    label: 'Filter Bertingkat',
    title: 'CascadingFilterDropdown.tsx — Drill-Down Grup & Subkategori Opsional',
    code: `import { useState } from 'react';
import { OriasDropDown } from '@bayuharlanpriangga/orias-ui';

export function EcosystemFilter() {
  const [selected, setSelected] = useState('astrology');

  return (
    <OriasDropDown
      ariaLabel="Filter kategori bertingkat"
      value={selected}
      onChange={setSelected}
      displayPath // Menampilkan "Metafisika › Astrologi" pada tombol trigger
      options={[
        {
          value: 'group-metafisika',
          label: 'Metafisika',
          iconId: 'magic-orb',
          children: [
            { value: 'astrology', label: 'Astrologi', iconId: 'astrology' },
            { value: 'human-design', label: 'Human Design', iconId: 'human-design' },
            { value: 'bazi', label: 'BaZi', iconId: 'bazi' },
          ],
        },
        {
          value: 'group-ekosistem',
          label: 'Ekosistem',
          iconId: 'spark-prism',
          children: [
            { value: 'habit-tracker', label: 'Habit Tracker', iconId: 'clock' },
            { value: 'programming', label: 'Programming', iconId: 'terminal' },
          ],
        },
      ]}
    />
  );
}`,
  },
] as const;

function StarIcon({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#E5B800"
        strokeWidth="0.7"
      />
    </svg>
  );
}

export function Dropdown() {
  const [envValue, setEnvValue] = useState('prod');
  const [logoValue, setLogoValue] = useState('gemini');
  const [swatchValue, setSwatchValue] = useState('ungu');
  const [cascadingValue, setCascadingValue] = useState('astrology');
  const [selectedAction, setSelectedAction] = useState<string>('gaya');

  const [animMode, setAnimMode] = useState<DropdownAnimMode>('spring');
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1);
  const [stageOpen, setStageOpen] = useState(true);
  const [stageReplayTick, setStageReplayTick] = useState(1);
  const [stageSelected, setStageSelected] = useState<string>('spring-opt-1');

  const replayStage = (nextMode?: DropdownAnimMode) => {
    if (nextMode) setAnimMode(nextMode);
    setStageOpen(true);
    setStageReplayTick((n) => n + 1);
  };

  return (
    <div className="space-y-10">
      {/* 1. Core OriasDropDown Styles */}
      <OriasPlaygroundCard
        title="01. Dropdown"
        overflowVisible
        bodyClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        testId="dropdown-styles-playground"
      >
        {/* Dropdown with Orias Icons (iconId) */}
        <div className="space-y-2">
          <label
            htmlFor="dropdown-demo-env"
            className="block text-xs font-semibold text-[#1A1429]"
          >
            Dropdown Ikon (iconId)
          </label>
          <OriasDropDown
            id="dropdown-demo-env"
            ariaLabel="Dropdown dengan ikon lingkungan deploy"
            value={envValue}
            onChange={setEnvValue}
            options={ENV_OPTIONS}
            searchable
            size="sm"
          />
          <p className="text-[11px] text-[#545A6E]">
            Aktif: <span className="font-mono text-[#5227CC]">{envValue}</span>
          </p>
        </div>

        {/* Dropdown with Custom SVG Logos (icon) */}
        <div className="space-y-2">
          <label
            htmlFor="dropdown-demo-logo"
            className="block text-xs font-semibold text-[#1A1429]"
          >
            Dropdown Logo Kustom (icon / logoSrc)
          </label>
          <OriasDropDown
            id="dropdown-demo-logo"
            ariaLabel="Dropdown dengan logo provider"
            value={logoValue}
            onChange={setLogoValue}
            options={LOGO_PROVIDER_OPTIONS}
            size="sm"
          />
        </div>

        {/* Compact sm dropdown with optional color swatch dots */}
        <div className="space-y-2">
          <label
            htmlFor="dropdown-demo-swatch"
            className="block text-xs font-semibold text-[#1A1429]"
          >
            Dropdown Swatch Warna (Opsional)
          </label>
          <OriasDropDown
            id="dropdown-demo-swatch"
            ariaLabel="Dropdown aksen warna Orias"
            value={swatchValue}
            onChange={setSwatchValue}
            options={SWATCH_OPTIONS}
            size="sm"
          />
        </div>

        {/* Action / Context Menu Dropdown */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-[#1A1429]">
            Menu Aksi Konteks (Popover Ikon)
          </span>
          <OriasActionMenu
            items={ACTION_MENU_ITEMS}
            activeId={selectedAction}
            onSelect={setSelectedAction}
            triggerAriaLabel="Menu aksi konteks komponen"
          />
        </div>
      </OriasPlaygroundCard>

      {/* 2. Optional Cascading / Drill-Down Filter Group Dropdown */}
      <OriasPlaygroundCard
        title="02. Filter Grup Bertingkat (Drill-Down)"
        overflowVisible
        testId="dropdown-cascading-playground"
      >
        <div className="w-full max-w-md space-y-2.5">
          <label
            htmlFor="dropdown-demo-cascading"
            className="block text-xs font-semibold text-[#1A1429]"
          >
            Pilih Kategori Induk → Subkategori
          </label>
          <OriasDropDown
            id="dropdown-demo-cascading"
            ariaLabel="Filter grup bertingkat"
            value={cascadingValue}
            onChange={setCascadingValue}
            options={CASCADING_FILTER_OPTIONS}
            size="sm"
          />
          <p className="text-[11px] text-[#545A6E]">
            Nilai terpilih: <span className="font-mono text-[#5227CC]">{cascadingValue}</span> — klik grup untuk masuk ke subkategori, atau tekan <span className="font-mono">←</span> / tombol kembali di atas menu.
          </p>
        </div>
      </OriasPlaygroundCard>

      {/* 3. Interactive Dropdown Animation Playground */}
      <OriasPlaygroundCard
        title="03. Animasi Dropdown"
        testId="dropdown-anim-playground"
        headerAction={
          <>
            <OriasTabs
              ariaLabel="Mode animasi dropdown"
              value={animMode}
              onChange={(next) => replayStage(next)}
              size="xs"
              tabs={[
                { id: 'spring', label: 'Prism Spring Pop' },
                { id: 'cascade', label: 'Kaskade Bertahap' },
              ]}
            />
            <OriasTabs
              ariaLabel="Kecepatan animasi dropdown"
              value={speedMultiplier === 1 ? '1x' : '0.5x'}
              onChange={(next) => {
                setSpeedMultiplier(next === '1x' ? 1 : 2);
                setStageOpen(true);
                setStageReplayTick((n) => n + 1);
              }}
              size="xs"
              tabs={[
                { id: '1x', label: '1x' },
                { id: '0.5x', label: '0.5x' },
              ]}
            />
            <OriasButton
              variant="primary"
              size="sm"
              iconId="play"
              onClick={() => replayStage()}
            >
              Putar Ulang
            </OriasButton>
          </>
        }
        bodyClassName="flex justify-center"
      >
        {/* Live Stage Preview */}
        <div className="w-full flex flex-col items-center justify-start py-4 min-h-[260px]">
          <div className="w-full max-w-sm">
            <div className={`orias-input-wrap relative ${stageOpen ? 'orias-input-wrap-open' : ''}`}>
              <button
                type="button"
                data-testid="dropdown-stage-toggle"
                onClick={() => {
                  if (!stageOpen) {
                    setStageReplayTick((n) => n + 1);
                  }
                  setStageOpen((prev) => !prev);
                }}
                aria-expanded={stageOpen}
                className={`orias-input-prism w-full h-11 px-4 text-left text-sm font-semibold text-[#1A1429] flex items-center justify-between gap-2 cursor-pointer ${
                  stageOpen ? 'orias-input-prism-open' : ''
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <OriasAnimatedIcon
                    iconId="dropdown-prism"
                    size={17}
                    variant="duotone-purple"
                    burstKey={stageReplayTick}
                    compact
                  />
                  <span>
                    {stageSelected === 'spring-opt-1'
                      ? 'Orias Prism · Utama'
                      : stageSelected === 'spring-opt-2'
                      ? 'Biru Ice · Kristal'
                      : 'Kuning Cerah · Bintang'}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`orias-dropdown-chevron-gem w-6 h-6 rounded-full inline-flex items-center justify-center ${
                    stageOpen ? 'rotate-180' : ''
                  }`}
                  style={{ transitionDuration: `${260 * speedMultiplier}ms` }}
                >
                  <OriasAnimatedIcon iconId="chevron-down" size={13} variant="duotone-purple" compact />
                </span>
              </button>

              <span
                aria-hidden="true"
                className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex"
              >
                <StarIcon size={12} />
              </span>
            </div>

            {stageOpen && (
              <div
                key={`stage-${animMode}-${stageReplayTick}-${speedMultiplier}`}
                data-testid="dropdown-stage-panel"
                className="orias-dropdown-prism mt-2.5 p-2 space-y-1"
                style={{
                  animationDuration: `${280 * speedMultiplier}ms`,
                }}
              >
                {[
                  { id: 'spring-opt-1', label: 'Orias Prism · Utama', swatch: '#5227CC' },
                  { id: 'spring-opt-2', label: 'Biru Ice · Kristal', swatch: '#49A6F2' },
                  { id: 'spring-opt-3', label: 'Kuning Cerah · Bintang', swatch: '#FFD426' },
                ].map((opt, idx) => {
                  const isSelected = opt.id === stageSelected;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStageSelected(opt.id)}
                      style={
                        animMode === 'cascade'
                          ? {
                              animationDelay: `${idx * 55 * speedMultiplier}ms`,
                              animationDuration: `${260 * speedMultiplier}ms`,
                            }
                          : undefined
                      }
                      className={`w-full px-3 py-2.5 rounded-[12px] text-left text-xs font-semibold flex items-center justify-between gap-2.5 cursor-pointer transition-all duration-150 ${
                        animMode === 'cascade' ? 'orias-dropdown-item-cascade' : ''
                      } ${
                        isSelected
                          ? 'orias-dropdown-item-selected text-[#1A1429]'
                          : 'border border-transparent text-[#1A1429] hover:bg-[#EFEAFE]/60'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#1A1429]/20"
                          style={{ backgroundColor: opt.swatch }}
                        />
                        <span>{opt.label}</span>
                      </span>
                      {isSelected && (
                        <span className="orias-nav-star-land inline-flex shrink-0">
                          <StarIcon size={12} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 3. Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Cuplikan Kode Dropdown
        </h2>
        <CodeBlock tabs={DROPDOWN_CODE_TABS} />
      </section>
    </div>
  );
}
