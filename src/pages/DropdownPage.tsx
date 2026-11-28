import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { CodeBlock } from '../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasButton,
  OriasDropDown,
  OriasTabs,
  useIconBursts,
} from '@orias/ui';

const ENV_OPTIONS = [
  { value: 'prod', label: 'Produksi · Jakarta (ID-JKT)' },
  { value: 'staging', label: 'Staging · Singapura (SG-01)' },
  { value: 'preview', label: 'Pratinjau · Tokyo (JP-02)' },
  { value: 'local', label: 'Pengembangan Lokal' },
] as const;

const SWATCH_OPTIONS = [
  { value: 'ungu', label: 'Ungu Royal (#5227CC)', swatch: '#5227CC' },
  { value: 'ice', label: 'Biru Ice (#49A6F2)', swatch: '#49A6F2' },
  { value: 'kuning', label: 'Kuning Cerah (#FFD426)', swatch: '#FFD426' },
  { value: 'perak', label: 'Putih Perak (#F4F5F8)', swatch: '#F4F5F8' },
] as const;

const ACTION_MENU_ITEMS = [
  {
    id: 'salin',
    label: 'Salin Tautan Komponen',
    desc: 'Bagikan alamat pratinjau langsung',
    iconId: 'copy',
  },
  {
    id: 'ekspor',
    label: 'Unduh Token CSS',
    desc: 'Ekspor variabel warna & animasi',
    iconId: 'download',
  },
  {
    id: 'gaya',
    label: 'Terapkan Tema Kristal',
    desc: 'Sinkronkan 4 warna utama Orias',
    iconId: 'spark-prism',
  },
  {
    id: 'keamanan',
    label: 'Audit Aksesibilitas',
    desc: 'Periksa navigasi keyboard & fokus',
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
        { value: 'prod', label: 'Produksi · Jakarta (ID-JKT)', swatch: '#5227CC' },
        { value: 'staging', label: 'Staging · Singapura (SG-01)', swatch: '#49A6F2' },
        { value: 'preview', label: 'Pratinjau · Tokyo (JP-02)', swatch: '#FFD426' },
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

export function DropdownPage() {
  const [envValue, setEnvValue] = useState('prod');
  const [swatchValue, setSwatchValue] = useState('ungu');
  const [actionMenuOpen, setActionMenuOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string>('gaya');

  const [animMode, setAnimMode] = useState<DropdownAnimMode>('spring');
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1);
  const [stageOpen, setStageOpen] = useState(true);
  const [stageReplayTick, setStageReplayTick] = useState(1);
  const [stageSelected, setStageSelected] = useState<string>('spring-opt-1');

  const actionMenuRef = useRef<HTMLDivElement>(null);
  const actionPopoverRef = useRef<HTMLDivElement>(null);
  const [actionPopoverStyle, setActionPopoverStyle] = useState<CSSProperties | null>(null);
  const { bursts, triggerBurst } = useIconBursts();

  const updateActionPopoverPosition = useCallback(() => {
    const triggerWrap = actionMenuRef.current;
    if (!triggerWrap) return;
    const rect = triggerWrap.getBoundingClientRect();
    const gap = 10;
    const viewportH = window.innerHeight;
    const spaceBelow = viewportH - rect.bottom - gap;
    const spaceAbove = rect.top - gap;
    const openUpward = spaceBelow < 240 && spaceAbove > spaceBelow;

    if (openUpward) {
      setActionPopoverStyle({
        position: 'fixed',
        left: rect.left,
        width: rect.width,
        bottom: viewportH - rect.top + gap,
      });
    } else {
      setActionPopoverStyle({
        position: 'fixed',
        left: rect.left,
        width: rect.width,
        top: rect.bottom + gap,
      });
    }
  }, []);

  useLayoutEffect(() => {
    if (!actionMenuOpen) {
      setActionPopoverStyle(null);
      return;
    }
    updateActionPopoverPosition();
  }, [actionMenuOpen, updateActionPopoverPosition]);

  useEffect(() => {
    if (!actionMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !actionMenuRef.current?.contains(target) &&
        !actionPopoverRef.current?.contains(target)
      ) {
        setActionMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActionMenuOpen(false);
    };
    const onViewportChange = () => updateActionPopoverPosition();
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onViewportChange, { passive: true });
    window.addEventListener('scroll', onViewportChange, { capture: true, passive: true });
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('scroll', onViewportChange, true);
    };
  }, [actionMenuOpen, updateActionPopoverPosition]);

  const replayStage = (nextMode?: DropdownAnimMode) => {
    if (nextMode) setAnimMode(nextMode);
    setStageOpen(true);
    setStageReplayTick((n) => n + 1);
  };

  const activeActionMeta =
    ACTION_MENU_ITEMS.find((item) => item.id === selectedAction) ?? ACTION_MENU_ITEMS[0];

  return (
    <div className="space-y-10">
      {/* 1. Core OriasDropDown Styles */}
      <section className="orias-card-prism overflow-visible">
        <div className="px-6 py-4 border-b border-[#E9ECF2]">
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            01. Gaya Dropdown Kristal
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Menggantikan dropdown bawaan sistem dengan panel kristal melayang bertepi gradien 4 warna, bintang sitrin aktif, dan putaran panah halus.
          </p>
        </div>

        <div className="p-6 bg-[#F4F5F8] grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Standard md dropdown */}
          <div className="space-y-2">
            <label
              htmlFor="dropdown-demo-env"
              className="block text-xs font-semibold text-[#1A1429]"
            >
              Dropdown Standar (md)
            </label>
            <OriasDropDown
              id="dropdown-demo-env"
              ariaLabel="Dropdown standar lingkungan deploy"
              value={envValue}
              onChange={setEnvValue}
              options={ENV_OPTIONS}
              size="md"
            />
            <p className="text-[11px] text-[#545A6E]">
              Aktif: <span className="font-mono text-[#5227CC]">{envValue}</span>
            </p>
          </div>

          {/* Compact sm dropdown with color swatch dots */}
          <div className="space-y-2">
            <label
              htmlFor="dropdown-demo-swatch"
              className="block text-xs font-semibold text-[#1A1429]"
            >
              Dropdown Swatch Warna (sm)
            </label>
            <OriasDropDown
              id="dropdown-demo-swatch"
              ariaLabel="Dropdown aksen warna Orias"
              value={swatchValue}
              onChange={setSwatchValue}
              options={SWATCH_OPTIONS}
              size="sm"
            />
            <p className="text-[11px] text-[#545A6E]">
              Cocok untuk pemilih tema, status, atau kategori berwarna.
            </p>
          </div>

          {/* Action / Context Menu Dropdown */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#1A1429]">
              Menu Aksi Konteks (Popover Ikon)
            </span>
            <div ref={actionMenuRef} className="relative">
              <button
                type="button"
                data-testid="dropdown-action-trigger"
                aria-haspopup="menu"
                aria-expanded={actionMenuOpen}
                onClick={() => {
                  triggerBurst('action-menu-trigger');
                  setActionMenuOpen((o) => !o);
                }}
                className={`w-full h-11 px-3.5 rounded-[13px] text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer transition-all duration-200 ${
                  actionMenuOpen ? 'orias-tab-active text-[#1A1429]' : 'orias-dropdown-trigger text-[#1A1429]'
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <OriasAnimatedIcon
                    iconId={activeActionMeta.iconId}
                    size={16}
                    variant="duotone-purple"
                    burstKey={bursts['action-menu-trigger'] ?? 0}
                    compact
                  />
                  <span className="truncate">{activeActionMeta.label}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex transition-transform duration-200 ${
                    actionMenuOpen ? 'rotate-180' : ''
                  }`}
                >
                  <OriasAnimatedIcon iconId="chevron-down" size={15} variant="duotone-purple" compact />
                </span>
              </button>

              {actionMenuOpen &&
                actionPopoverStyle &&
                typeof document !== 'undefined' &&
                createPortal(
                  <div
                    ref={actionPopoverRef}
                    role="menu"
                    data-testid="dropdown-action-menu"
                    style={actionPopoverStyle}
                    className="orias-dropdown-prism z-[90] p-2 space-y-1"
                  >
                    {ACTION_MENU_ITEMS.map((item, idx) => {
                      const isSelected = item.id === selectedAction;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setSelectedAction(item.id);
                            setActionMenuOpen(false);
                          }}
                          style={{ animationDelay: `${idx * 35}ms` }}
                          className={`orias-dropdown-item-cascade w-full px-3 py-2.5 rounded-[12px] text-left flex items-center justify-between gap-2.5 cursor-pointer transition-all duration-150 ${
                            isSelected
                              ? 'orias-nav-active text-[#1A1429]'
                              : 'border border-transparent text-[#1A1429] hover:bg-[#EFEAFE]/55'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <OriasAnimatedIcon
                              iconId={item.iconId}
                              size={16}
                              variant={isSelected ? 'duotone-purple' : 'duotone-ice'}
                              compact
                            />
                            <span className="min-w-0">
                              <span className="block text-xs font-semibold truncate">
                                {item.label}
                              </span>
                              <span className="block text-[10px] text-[#545A6E] truncate">
                                {item.desc}
                              </span>
                            </span>
                          </span>
                          {isSelected && (
                            <span className="orias-nav-star-land inline-flex shrink-0">
                              <StarIcon size={11} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>,
                  document.body
                )}
            </div>
            <p className="text-[11px] text-[#545A6E]">
              Klik untuk melihat daftar ikon berurutan dalam panel kristal.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive Dropdown Animation Playground */}
      <section className="orias-card-prism overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E9ECF2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1429]">
              02. Ruang Uji Animasi Dropdown
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Bandingkan gerakan masuk panel kristal (Spring Pop &amp; Kaskade Bertahap) dengan mode normal maupun lambat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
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
          </div>
        </div>

        <div className="p-6 bg-[#F4F5F8] orias-draft-grid grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Live Stage Preview */}
          <div className="lg:col-span-7 flex flex-col items-center justify-start py-4 min-h-[300px]">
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
                    className={`inline-flex transition-transform ${
                      stageOpen ? 'rotate-180' : ''
                    }`}
                    style={{ transitionDuration: `${220 * speedMultiplier}ms` }}
                  >
                    <OriasAnimatedIcon iconId="chevron-down" size={16} variant="duotone-purple" compact />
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
                            ? 'orias-nav-active text-[#1A1429]'
                            : 'border border-transparent text-[#1A1429] hover:bg-[#EFEAFE]/55'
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

          {/* Animation Specs */}
          <div className="lg:col-span-5 space-y-3">
            <div className="bg-white border border-[#D4DBE6] rounded-[14px] p-4 space-y-2">
              <p className="font-mono text-[11px] font-semibold text-[#5227CC]">
                KURVA &amp; DURASI
              </p>
              <h3 className="font-display text-sm font-bold text-[#1A1429]">
                {animMode === 'spring'
                  ? 'Prism Spring Pop (260ms)'
                  : 'Kaskade Pilihan Bertahap (55ms / item)'}
              </h3>
              <p className="text-xs text-[#545A6E] leading-relaxed">
                {animMode === 'spring'
                  ? 'Panel melayang muncul dari titik trigger dengan kurva pegas lembut cubic-bezier(0.34, 1.36, 0.64, 1), disertai putaran ikon chevron 180° dan kilau bintang sitrin.'
                  : 'Panel membuka lembut lalu setiap opsi meluncur naik secara berurutan dengan jeda 55ms, memberi kesan ringan dan hidup tanpa memperlambat pemilihan.'}
              </p>
            </div>

            <div className="bg-white border border-[#D4DBE6] rounded-[14px] p-4 space-y-1.5">
              <p className="font-mono text-[11px] font-semibold text-[#0A549E]">
                AKSESIBILITAS &amp; KEYBOARD
              </p>
              <ul className="text-xs text-[#545A6E] space-y-1">
                <li>
                  <code className="font-mono text-[11px] bg-[#E9ECF2] px-1.5 py-0.5 rounded text-[#1A1429]">
                    ↑ / ↓
                  </code>{' '}
                  Berpindah pilihan dengan cepat
                </li>
                <li>
                  <code className="font-mono text-[11px] bg-[#E9ECF2] px-1.5 py-0.5 rounded text-[#1A1429]">
                    Enter / Spasi
                  </code>{' '}
                  Membuka atau memilih item aktif
                </li>
                <li>
                  <code className="font-mono text-[11px] bg-[#E9ECF2] px-1.5 py-0.5 rounded text-[#1A1429]">
                    Esc
                  </code>{' '}
                  Menutup panel &amp; mengembalikan fokus ke tombol
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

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
