import { useLayoutEffect, useRef, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasActionMenu,
  OriasAiProviderLogo,
  OriasAnimatedIcon,
  OriasButton,
  OriasDropDown,
  OriasEnvelopeFlap3D,
  OriasEnvelopePocketSvg,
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
    label: 'Style Amplop 3D',
    title: 'OriasDropDown.css — Trigger Amplop 3D & Kertas Surat Merosot',
    code: `/* Trigger berbentuk Amplop 3D dengan Tutup Segitiga Engsel 3D & Segel Lilin */
.orias-envelope-flap-stage {
  perspective: 720px;
}

.orias-envelope-flap-3d {
  transform-origin: 50% 2px;
  transform-style: preserve-3d;
  transition: transform 340ms cubic-bezier(0.28, 1.32, 0.44, 1);
}

.orias-envelope-flap-open {
  transform: rotateX(160deg); /* Membuka tutup segitiga ke atas */
}

/* Kertas Surat Orias yang Merosot Keluar dari Dalam Amplop */
.orias-envelope-paper {
  border-radius: 4px 4px 16px 16px;
  animation: orias-letter-slide-out 340ms cubic-bezier(0.22, 1.06, 0.36, 1) 45ms both;
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Amplop',
    title: 'OriasDropDown.css — Buka Tutup 3D & Kertas Merosot',
    code: `/* 1. Kertas Surat Merosot Keluar dari Mulut Amplop */
@keyframes orias-letter-slide-out {
  0%   { opacity: 0.2; transform: translateY(-94%) scaleX(0.985); }
  72%  { opacity: 1; transform: translateY(3px) scaleX(1); }
  100% { opacity: 1; transform: translateY(0) scaleX(1); }
}

/* 2. Kertas Masuk Kembali Saat Ditutup */
@keyframes orias-letter-slide-in {
  0%   { opacity: 1; transform: translateY(0) scaleX(1); }
  100% { opacity: 0; transform: translateY(-96%) scaleX(0.98); }
}

/* 3. Animasi Kaskade Opsi Bertahap di Atas Kertas Surat */
.orias-dropdown-item-cascade {
  opacity: 0;
  animation: orias-dropdown-item-cascade 240ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}`,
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
  const [stageHovered, setStageHovered] = useState(false);
  const [stageReplayTick, setStageReplayTick] = useState(1);
  const [stageSelected, setStageSelected] = useState<string>('spring-opt-1');
  const stageTriggerRef = useRef<HTMLButtonElement>(null);
  const [stageBox, setStageBox] = useState<{ w: number; h: number }>({ w: 384, h: 54 });

  useLayoutEffect(() => {
    const el = stageTriggerRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const w = Math.round(r.width);
      const h = Math.round(r.height);
      if (w <= 0 || h <= 0) return;
      setStageBox((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    return undefined;
  }, []);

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
                { id: 'spring', label: 'Amplop & Kertas' },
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
        {/* Live Full-HD 1:1 Envelope + Upward Sliding Letter Stage Preview */}
        <div className="w-full flex flex-col items-center justify-end pt-4 pb-6 min-h-[300px]">
          <div className="w-full max-w-sm">
            {stageOpen && (
              <div className="orias-envelope-chute overflow-hidden px-[6px] -mb-[5px] pt-5 relative z-30">
                <div
                  key={`stage-${animMode}-${stageReplayTick}-${speedMultiplier}`}
                  data-testid="dropdown-stage-panel"
                  data-placement="top"
                  className="orias-envelope-paper relative p-2 pt-1.5 pb-2.5 space-y-1"
                  style={{
                    animationDuration: `${420 * speedMultiplier}ms`,
                    animationDelay: `${70 * speedMultiplier}ms`,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[5px] rounded-[11px_11px_3px_3px] border border-[#D8CEFA]/45"
                  />
                  <div aria-hidden="true" className="flex items-center justify-center px-4 pt-1 pb-1">
                    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#CBBDF7]/80 to-[#8AC8FA]/85" />
                    <span className="mx-2 inline-flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#B9A4F8]" />
                      <StarIcon size={10} />
                      <span className="w-1 h-1 rounded-full bg-[#8AC8FA]" />
                    </span>
                    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#F6D76F]/85 to-[#8AC8FA]/85" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="orias-envelope-paper-crease pointer-events-none absolute inset-x-2 top-[52%] h-[2px]"
                  />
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
                                animationDelay: `${(100 + idx * 55) * speedMultiplier}ms`,
                                animationDuration: `${260 * speedMultiplier}ms`,
                              }
                            : undefined
                        }
                        className={`relative z-10 w-full px-3 py-2.5 rounded-[11px] text-left text-xs font-semibold flex items-center justify-between gap-2.5 cursor-pointer transition-all duration-150 ${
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
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    className="pointer-events-none absolute right-0 top-0 -scale-y-100"
                  >
                    <path d="M18 0 L18 18 L0 18 Z" fill="#EAE4FA" />
                    <path d="M1.5 18 Q 5 11.5 18 1.5 L 18 4.5 Q 8 13 4.5 18 Z" fill="rgba(72, 34, 184, 0.14)" />
                    <path
                      d="M0 18 Q 4 12.5 18 0 Q 13 13 0 18 Z"
                      fill="#F3EEFF"
                      stroke="rgba(138, 102, 245, 0.3)"
                      strokeWidth="0.8"
                    />
                  </svg>
                </div>
              </div>
            )}

            <div
              data-open={stageOpen ? 'true' : 'false'}
              onMouseEnter={() => setStageHovered(true)}
              onMouseLeave={() => setStageHovered(false)}
              className={`orias-input-wrap orias-envelope-wrap relative ${stageOpen ? 'orias-input-wrap-open z-20' : ''}`}
            >
              <button
                ref={stageTriggerRef}
                type="button"
                data-testid="dropdown-stage-toggle"
                onClick={() => {
                  if (!stageOpen) {
                    setStageReplayTick((n) => n + 1);
                  }
                  setStageOpen((prev) => !prev);
                }}
                aria-expanded={stageOpen}
                className="orias-envelope-trigger relative w-full h-[54px] pl-4 pr-10 pt-[19px] pb-[6px] text-left text-sm font-semibold text-[#1A1429] flex items-center justify-between gap-2 bg-transparent border-0 outline-none cursor-pointer"
              >
                <OriasEnvelopePocketSvg
                  width={stageBox.w}
                  height={stageBox.h}
                  flapH={23}
                  open={stageOpen}
                  hovered={stageHovered}
                  uid="stage-env"
                />

                <span className="relative z-10 inline-flex items-center gap-2">
                  <OriasAnimatedIcon
                    iconId="dropdown-prism"
                    size={16}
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
                  className={`orias-dropdown-chevron-gem pointer-events-none absolute right-2.5 top-[64%] -translate-y-1/2 z-10 w-5.5 h-5.5 rounded-full inline-flex items-center justify-center ${
                    stageOpen ? 'rotate-180' : ''
                  }`}
                  style={{ transitionDuration: `${300 * speedMultiplier}ms` }}
                >
                  <OriasAnimatedIcon iconId="chevron-down" size={12} variant="duotone-purple" compact />
                </span>

                <OriasEnvelopeFlap3D
                  width={stageBox.w}
                  flapH={23}
                  sealSize={17}
                  open={stageOpen}
                  hovered={stageHovered}
                  uid="stage-env"
                  durationMs={360 * speedMultiplier}
                  delayMs={stageOpen ? 0 : 75 * speedMultiplier}
                />
              </button>
            </div>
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
