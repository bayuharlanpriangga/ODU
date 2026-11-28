import { useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import { OriasAnimatedIcon, OriasButton, useIconBursts } from '@orias/ui';

const DESKTOP_ITEMS = [
  { id: 'home', label: 'Home', iconId: 'grid' },
  { id: 'warna', label: 'Warna', iconId: 'palette-prism' },
  { id: 'ikon', label: 'Ikon', iconId: 'spark-prism' },
  { id: 'navigasi', label: 'Navigasi', iconId: 'sidebar' },
  { id: 'dropdown', label: 'Dropdown', iconId: 'dropdown-prism' },
] as const;

const MOBILE_PAGES = [
  { id: 'home', label: 'Home', iconId: 'grid', subtitle: 'Ringkasan sistem & panduan cepat' },
  { id: 'warna', label: 'Warna', iconId: 'palette-prism', subtitle: 'Palet 4 warna & kontras WCAG' },
  { id: 'ikon', label: 'Ikon', iconId: 'spark-prism', subtitle: '24 ikon Astral Crystal Offset' },
  { id: 'navigasi', label: 'Navigasi', iconId: 'sidebar', subtitle: 'Pola desktop & mobile responsif' },
  { id: 'dropdown', label: 'Dropdown', iconId: 'dropdown-prism', subtitle: 'Panel kristal melayang & kaskade' },
] as const;

const NAV_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Navigasi',
    title: 'SideNavigation.css — Sorotan Aktif & Rel Kristal Desktop',
    code: `/* Pil Sorotan Aktif Sidebar Gradien 4 Warna Orias */
.orias-nav-active {
  border-radius: 13px;
  border: 1.5px solid transparent;
  background:
    linear-gradient(120deg, #F5F0FF 0%, #EAF6FF 54%, #FFFBE3 100%) padding-box,
    linear-gradient(100deg, #5227CC 0%, #49A6F2 48%, #93D2FF 72%, #FFD426 100%) border-box;
  box-shadow:
    0 2.5px 0 0 rgba(147, 210, 255, 0.72),
    0 10px 20px -12px rgba(82, 39, 204, 0.3);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Navigasi',
    title: 'SideNavigation.ts — Vertical Comet Glide & Bintang Mendarat',
    code: `/* Animasi Komet Vertikal Meluncur Elastis Antar Menu Sidebar */
const glide = calculateVerticalCometGlide(prevRect, nextRect);

// Fase 1: Indikator memanjang seperti ekor komet cair menuju item baru
// Fase 2: Mendarat membal di tujuan + sapuan kilau + bintang sitrin berkilau
@keyframes orias-nav-star-land {
  0%   { opacity: 0; transform: scale(0.2) rotate(-45deg); }
  55%  { opacity: 1; transform: scale(1.28) rotate(12deg); }
  100% { opacity: 1; transform: scale(1) rotate(0deg); }
}`,
  },
  {
    id: 'mobile',
    label: 'Navigasi Mobile',
    title: 'MobileNavigationButtons.tsx — Dock Melayang & Laci Mobile',
    code: `/* Dock Navigasi Bawah Melayang Khusus Mobile (< 1024px) */
<nav aria-label="Navigasi cepat mobile" className="lg:hidden fixed bottom-3 inset-x-3 z-40">
  <div className="orias-dropdown-prism rounded-[18px] px-2.5 py-2 flex items-center justify-between gap-2">
    <button onClick={onOpenMobileMenu} className="orias-tab-active w-9 h-9 inline-flex items-center justify-center">
      <OriasAnimatedIcon iconId="menu" size={16} variant="duotone-purple" compact />
    </button>
    <span className="flex-1 text-center text-xs font-semibold text-[#1A1429] truncate">
      {currentMeta.shortTitle}
    </span>
    <div className="inline-flex items-center gap-1.5">
      <button onClick={onPrev} className="orias-dropdown-trigger w-9 h-9">‹</button>
      <button onClick={onNext} className="orias-dropdown-trigger w-9 h-9">›</button>
    </div>
  </div>
</nav>`,
  },
  {
    id: 'desktop',
    label: 'Navigasi Desktop',
    title: 'DocsShell.tsx — Adaptive Context Bar + Progres Gradien',
    code: `<header className="sticky top-0 h-16 bg-[#F4F5F8]/95 border-b border-[#D4DBE6] relative flex items-center justify-between px-6">
  <nav aria-label="Switch Navigation" className="flex items-center gap-2">
    <button className="orias-dropdown-trigger px-3 py-1.5 text-xs font-bold">
      Navigasi ▾
    </button>
    <button className="orias-dropdown-trigger px-3 py-1.5 text-xs font-semibold">
      01. Navigasi Desktop ▾
    </button>
  </nav>
  <div
    className="absolute inset-x-0 bottom-0 h-[2.5px] origin-left"
    style={{ background: "var(--orias-scrollbar-gradient-x)", transform: "scaleX(0.64)" }}
  />
</header>`,
  },
] as const;

function NavStar({ size = 11 }: { size?: number }) {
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

export function NavigationPage() {
  // Desktop preview state
  const [miniCollapsed, setMiniCollapsed] = useState(false);
  const [activeDesktop, setActiveDesktop] = useState<string>('navigasi');

  // Mobile preview state
  const [mobilePageIdx, setMobilePageIdx] = useState(3);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Additional navigation patterns
  const [activeStep, setActiveStep] = useState(2);
  const [pageNumber, setPageNumber] = useState(2);
  const { bursts, triggerBurst } = useIconBursts();

  const currentMobilePage = MOBILE_PAGES[mobilePageIdx] ?? MOBILE_PAGES[0];
  const activeDesktopMeta =
    DESKTOP_ITEMS.find((item) => item.id === activeDesktop) ?? DESKTOP_ITEMS[0];

  return (
    <div className="space-y-10">
      {/* 1. VERSI DESKTOP — Sidebar Komet + Bilah Konteks Atas */}
      <section className="orias-card-prism overflow-hidden" data-testid="nav-desktop-section">
        <div className="px-6 py-4 border-b border-[#E9ECF2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold text-[#5227CC]">
              VERSI DESKTOP · ≥ 1024px
            </p>
            <h2 className="font-display text-lg font-bold text-[#1A1429] mt-0.5">
              01. Navigasi Desktop — Sidebar Komet &amp; Bilah Konteks
            </h2>
          </div>
          <OriasButton
            variant="outline"
            size="sm"
            iconId="sidebar"
            onClick={() => setMiniCollapsed((c) => !c)}
            aria-label={miniCollapsed ? 'Bentangkan sidebar desktop' : 'Ringkas sidebar desktop'}
            className="!h-8 !px-3"
          >
            <span>{miniCollapsed ? 'Bentangkan Sidebar' : 'Ringkas Sidebar'}</span>
          </OriasButton>
        </div>

        <div className="p-6 bg-[#F4F5F8] orias-draft-grid">
          <div className="rounded-[16px] bg-white border border-[#D4DBE6] overflow-hidden shadow-[0_12px_28px_-16px_rgba(82,39,204,0.2)] flex min-h-[296px]">
            {/* Desktop Sidebar Frame */}
            <aside
              className={`border-r border-[#E2E8F2] bg-gradient-to-b from-[#FAFBFD] via-[#F7FAFF] to-[#FFFDF5] p-3 transition-all duration-200 flex flex-col gap-1.5 shrink-0 ${
                miniCollapsed ? 'w-[72px] items-center' : 'w-56'
              }`}
            >
              <div
                className={`h-9 flex items-center ${
                  miniCollapsed ? 'justify-center' : 'justify-between px-2'
                } mb-1`}
              >
                <span className="inline-flex items-center gap-2">
                  <span className="w-6 h-6 rounded-[8px] bg-[#5227CC] inline-flex items-center justify-center shrink-0">
                    <NavStar size={11} />
                  </span>
                  {!miniCollapsed && (
                    <span className="font-display text-sm font-bold text-[#1A1429]">Orias</span>
                  )}
                </span>
              </div>

              {DESKTOP_ITEMS.map(({ id, label, iconId }) => {
                const active = activeDesktop === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      triggerBurst(`desk-${id}`);
                      setActiveDesktop(id);
                    }}
                    title={label}
                    className={`h-9 px-2.5 rounded-[12px] text-xs font-semibold flex items-center transition-all duration-150 cursor-pointer ${
                      miniCollapsed ? 'w-10 justify-center' : 'w-full justify-between'
                    } ${
                      active
                        ? 'orias-nav-active text-[#1A1429]'
                        : 'text-[#545A6E] border border-transparent hover:bg-white/80 hover:text-[#1A1429]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <OriasAnimatedIcon
                        iconId={iconId}
                        size={16}
                        variant={active ? 'duotone-purple' : 'duotone-ice'}
                        burstKey={bursts[`desk-${id}`] ?? 0}
                        compact
                      />
                      {!miniCollapsed && <span className="truncate">{label}</span>}
                    </span>
                    {!miniCollapsed && active && (
                      <span className="orias-nav-star-land inline-flex shrink-0">
                        <NavStar size={11} />
                      </span>
                    )}
                  </button>
                );
              })}
            </aside>

            {/* Desktop Header + Content Area */}
            <div className="flex-1 min-w-0 flex flex-col bg-[#F4F5F8]/60">
              <div className="relative h-14 px-5 bg-white/95 border-b border-[#E2E8F2] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="orias-dropdown-trigger px-3 py-1.5 rounded-[11px] text-xs font-bold text-[#1A1429] inline-flex items-center gap-1.5 truncate">
                    <OriasAnimatedIcon
                      iconId={activeDesktopMeta.iconId}
                      size={14}
                      variant="duotone-purple"
                      compact
                    />
                    <span className="truncate">{activeDesktopMeta.label}</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[11px] bg-[#F4F7FF] border border-[#D4E3FA] text-[11px] font-semibold text-[#0A549E]">
                    <span>Bagian Aktif</span>
                    <span className="font-mono text-[10px]">64%</span>
                  </span>
                </div>

                <span className="px-3 py-1.5 rounded-[10px] bg-[#5227CC] text-white text-[11px] font-semibold shadow-[0_2px_0_#31128A] shrink-0">
                  Ekspor Token
                </span>

                {/* Gradient reading progress line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#E9ECF2]"
                >
                  <div
                    className="h-full w-[64%]"
                    style={{ background: 'var(--orias-scrollbar-gradient-x)' }}
                  />
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="rounded-[14px] bg-white border border-[#D4DBE6] p-4 space-y-1.5">
                  <p className="font-mono text-[10px] font-semibold text-[#5227CC]">
                    HALAMAN AKTIF DESKTOP
                  </p>
                  <p className="font-display text-base font-bold text-[#1A1429]">
                    {activeDesktopMeta.label}
                  </p>
                  <p className="text-xs text-[#545A6E] leading-relaxed">
                    Sidebar desktop tetap menempel di kiri, bisa diringkas menjadi rel ikon 72px, dan tersinkronisasi dengan bilah konteks serta progres baca di atas.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#545A6E]">
                  <span className="px-2.5 py-1 rounded-[9px] bg-white border border-[#D4DBE6]">
                    Mode: <strong className="text-[#1A1429]">{miniCollapsed ? 'Ringkas (72px)' : 'Penuh (256px)'}</strong>
                  </span>
                  <span className="px-2.5 py-1 rounded-[9px] bg-white border border-[#D4DBE6]">
                    Highlight: <strong className="text-[#5227CC]">Komet Vertikal + Bintang</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERSI MOBILE — Dock Bawah Melayang + Laci Navigasi Kristal */}
      <section className="orias-card-prism overflow-hidden" data-testid="nav-mobile-section">
        <div className="px-6 py-4 border-b border-[#E9ECF2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold text-[#0A549E]">
              VERSI MOBILE · &lt; 1024px
            </p>
            <h2 className="font-display text-lg font-bold text-[#1A1429] mt-0.5">
              02. Navigasi Mobile — Dock Melayang &amp; Laci Samping
            </h2>
          </div>
          <OriasButton
            variant="ice"
            size="sm"
            iconId="menu"
            onClick={() => setMobileDrawerOpen((o) => !o)}
            className="!h-8 !px-3"
          >
            <span>{mobileDrawerOpen ? 'Tutup Laci Mobile' : 'Buka Laci Mobile'}</span>
          </OriasButton>
        </div>

        <div className="p-6 bg-[#F4F5F8] orias-draft-grid grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Interactive Mobile Device Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div
              data-testid="mobile-nav-mockup"
              className="relative w-full max-w-[332px] h-[440px] rounded-[28px] bg-[#F4F5F8] border-[3px] border-[#CBD4E6] shadow-[0_18px_36px_-18px_rgba(82,39,204,0.3)] overflow-hidden flex flex-col"
            >
              {/* Mobile Top Context Bar */}
              <div className="relative h-12 px-3.5 bg-white/95 border-b border-[#E2E8F2] flex items-center justify-between gap-2 shrink-0">
                <span className="inline-flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-[8px] bg-[#5227CC] inline-flex items-center justify-center shrink-0">
                    <NavStar size={10} />
                  </span>
                  <span className="font-display text-xs font-bold text-[#1A1429] truncate">
                    {currentMobilePage.label}
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-[9px] bg-[#5227CC] text-white text-[10px] font-semibold shrink-0">
                  Ekspor
                </span>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px]"
                  style={{ background: 'var(--orias-scrollbar-gradient-x)' }}
                />
              </div>

              {/* Mobile Page Body */}
              <div className="p-4 flex-1 space-y-3 overflow-hidden">
                <div className="rounded-[14px] bg-white border border-[#D4DBE6] p-4 space-y-2">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-8 h-8 rounded-[10px] bg-[#F2F6FF] border border-[#C7E3FF] inline-flex items-center justify-center">
                      <OriasAnimatedIcon
                        iconId={currentMobilePage.iconId}
                        size={16}
                        variant="duotone-purple"
                        compact
                      />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#1A1429]">
                        {currentMobilePage.label}
                      </p>
                      <p className="text-[11px] text-[#545A6E]">
                        Halaman {mobilePageIdx + 1} dari {MOBILE_PAGES.length}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#545A6E] leading-relaxed">
                    {currentMobilePage.subtitle}
                  </p>
                </div>

                <div className="rounded-[14px] bg-white/80 border border-[#E2E8F2] p-3.5 space-y-2">
                  <div className="h-2.5 w-2/3 rounded-full bg-[#E9ECF2]" />
                  <div className="h-2 w-full rounded-full bg-[#EFF3F9]" />
                  <div className="h-2 w-4/5 rounded-full bg-[#EFF3F9]" />
                </div>
              </div>

              {/* Mobile Floating Bottom Navigation Dock (Matches MobileNavigationButtons.tsx) */}
              <div className="px-3 pb-3 shrink-0">
                <div className="orias-dropdown-prism rounded-[18px] px-2.5 py-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    data-testid="mockup-mobile-menu-btn"
                    onClick={() => {
                      triggerBurst('mockup-mobile-menu');
                      setMobileDrawerOpen(true);
                    }}
                    aria-label="Buka laci navigasi mobile pratinjau"
                    className="orias-tab-active w-9 h-9 rounded-[11px] inline-flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <OriasAnimatedIcon
                      iconId="menu"
                      size={16}
                      variant="duotone-purple"
                      burstKey={bursts['mockup-mobile-menu'] ?? 0}
                      compact
                    />
                  </button>

                  <span className="flex-1 min-w-0 text-center text-xs font-semibold text-[#1A1429] truncate px-1">
                    {currentMobilePage.label}
                  </span>

                  <div className="inline-flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      data-testid="mockup-mobile-prev"
                      disabled={mobilePageIdx <= 0}
                      onClick={() => setMobilePageIdx((i) => Math.max(0, i - 1))}
                      aria-label="Halaman mobile sebelumnya"
                      className="orias-dropdown-trigger w-9 h-9 rounded-[11px] inline-flex items-center justify-center disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                    >
                      <OriasAnimatedIcon iconId="chevron-left" size={14} variant="duotone-purple" compact />
                    </button>
                    <button
                      type="button"
                      data-testid="mockup-mobile-next"
                      disabled={mobilePageIdx >= MOBILE_PAGES.length - 1}
                      onClick={() =>
                        setMobilePageIdx((i) => Math.min(MOBILE_PAGES.length - 1, i + 1))
                      }
                      aria-label="Halaman mobile berikutnya"
                      className="orias-dropdown-trigger w-9 h-9 rounded-[11px] inline-flex items-center justify-center disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                    >
                      <OriasAnimatedIcon iconId="chevron-right" size={14} variant="duotone-purple" compact />
                    </button>
                  </div>
                </div>
              </div>

              {/* Interactive Slide-Over Mobile Crystal Drawer */}
              {mobileDrawerOpen && (
                <div
                  data-testid="mockup-mobile-drawer"
                  className="absolute inset-0 z-30 flex"
                >
                  <button
                    type="button"
                    aria-label="Tutup latar laci mobile"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="absolute inset-0 bg-[#1A1429]/30 backdrop-blur-[2px] cursor-pointer"
                  />
                  <div className="orias-dropdown-prism relative z-10 w-[238px] h-full rounded-r-[22px] rounded-l-none p-3.5 flex flex-col gap-2">
                    <div className="flex items-center pb-2.5 border-b border-[#E2E8F2]">
                      <span className="inline-flex items-center gap-2">
                        <span className="w-6 h-6 rounded-[8px] bg-[#5227CC] inline-flex items-center justify-center">
                          <NavStar size={10} />
                        </span>
                        <span className="font-display text-sm font-bold text-[#1A1429]">
                          Orias
                        </span>
                      </span>
                    </div>

                    <div className="space-y-1 flex-1 overflow-y-auto">
                      {MOBILE_PAGES.map((pg, idx) => {
                        const active = idx === mobilePageIdx;
                        return (
                          <button
                            key={pg.id}
                            type="button"
                            onClick={() => {
                              setMobilePageIdx(idx);
                              setMobileDrawerOpen(false);
                            }}
                            className={`w-full h-9 px-2.5 rounded-[12px] text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-all ${
                              active
                                ? 'orias-nav-active text-[#1A1429]'
                                : 'text-[#545A6E] border border-transparent hover:bg-[#EFEAFE]/55'
                            }`}
                          >
                            <span className="inline-flex items-center gap-2.5">
                              <OriasAnimatedIcon
                                iconId={pg.iconId}
                                size={15}
                                variant={active ? 'duotone-purple' : 'duotone-ice'}
                                compact
                              />
                              <span>{pg.label}</span>
                            </span>
                            {active && <NavStar size={10} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile vs Desktop Responsive Notes */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="bg-white border border-[#D4DBE6] rounded-[14px] p-4 space-y-1.5">
              <p className="font-mono text-[11px] font-semibold text-[#5227CC]">
                DOCK BAWAH MELAYANG (IBU JARI)
              </p>
              <h3 className="font-display text-sm font-bold text-[#1A1429]">
                Jangkauan Satu Tangan di Layar Kecil
              </h3>
              <p className="text-xs text-[#545A6E] leading-relaxed">
                Pada layar &lt; 1024px, sidebar disembunyikan dan diganti dock melayang di bawah layar: tombol menu kristal di kiri, judul halaman aktif di tengah, dan tombol mundur/maju di kanan.
              </p>
            </div>

            <div className="bg-white border border-[#D4DBE6] rounded-[14px] p-4 space-y-1.5">
              <p className="font-mono text-[11px] font-semibold text-[#0A549E]">
                LACI SAMPING KRISTAL (SLIDE-OVER DRAWER)
              </p>
              <h3 className="font-display text-sm font-bold text-[#1A1429]">
                Daftar Menu Tanpa Pemisah Kaku
              </h3>
              <p className="text-xs text-[#545A6E] leading-relaxed">
                Menekan tombol menu membuka laci melayang bertepi gradien 4 warna dengan sorotan aktif identik versi desktop. Cukup klik area luar laci untuk kembali ke konten.
              </p>
            </div>

            <div className="bg-white border border-[#D4DBE6] rounded-[14px] p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#545A6E]">
                Coba langsung klik tombol <strong>Menu</strong> atau <strong>‹ / ›</strong> di pratinjau ponsel sebelah kiri.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Tahapan Alur Kerja & Paginasi */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Workflow Stepper */}
        <div className="lg:col-span-7 bg-white border border-[#D4DBE6] rounded-[16px] overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-[#E9ECF2]">
            <h2 className="font-display text-base font-bold text-[#1A1429]">
              03. Tahapan Alur Kerja (Stepper)
            </h2>
          </div>
          <div className="p-5 bg-[#F4F5F8] flex-1 flex items-center">
            <div className="w-full grid grid-cols-3 gap-2.5">
              {[
                { step: 1, title: '01. Skema' },
                { step: 2, title: '02. Integrasi' },
                { step: 3, title: '03. Publikasi' },
              ].map((item) => {
                const current = item.step === activeStep;
                const done = item.step < activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(item.step)}
                    className={`p-3.5 rounded-[12px] text-left border transition-all cursor-pointer ${
                      current
                        ? 'orias-tab-active text-[#1A1429]'
                        : done
                        ? 'bg-[#E5F4FF] border-[#93D2FF] text-[#0A549E]'
                        : 'bg-white border-[#D4DBE6] text-[#545A6E] hover:border-[#93D2FF]'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{item.title}</span>
                    <span className="mt-2.5 block h-1.5 rounded-full bg-[#E9ECF2] overflow-hidden">
                      <span
                        className={`block h-full rounded-full ${
                          current
                            ? 'w-full'
                            : done
                            ? 'w-full bg-[#49A6F2]'
                            : 'w-0'
                        }`}
                        style={
                          current
                            ? { background: 'var(--orias-scrollbar-gradient-x)' }
                            : undefined
                        }
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pagination */}
        <div className="lg:col-span-5 bg-white border border-[#D4DBE6] rounded-[16px] overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-[#E9ECF2] flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-[#1A1429]">
              04. Paginasi Kristal
            </h2>
            <span className="font-mono text-xs text-[#545A6E] tabular-nums">
              Hal {pageNumber} / 5
            </span>
          </div>
          <div className="p-5 bg-[#F4F5F8] flex-1 flex items-center justify-center">
            <div className="inline-flex items-center gap-1.5">
              <OriasButton
                variant="outline"
                size="icon"
                iconId="chevron-left"
                iconVariant="mono"
                disabled={pageNumber <= 1}
                onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                aria-label="Halaman sebelumnya"
                className="!w-9 !h-9"
              />
              {[1, 2, 3, 4, 5].map((num) => (
                <OriasButton
                  key={num}
                  variant={pageNumber === num ? 'primary' : 'outline'}
                  size="icon"
                  onClick={() => setPageNumber(num)}
                  aria-label={`Halaman ${num}`}
                  aria-current={pageNumber === num ? 'page' : undefined}
                  className="!w-9 !h-9 font-mono text-xs tabular-nums"
                >
                  {num}
                </OriasButton>
              ))}
              <OriasButton
                variant="outline"
                size="icon"
                iconId="chevron-right"
                iconVariant="mono"
                disabled={pageNumber >= 5}
                onClick={() => setPageNumber((p) => Math.min(5, p + 1))}
                aria-label="Halaman berikutnya"
                className="!w-9 !h-9"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Cuplikan Kode Navigasi
        </h2>
        <CodeBlock tabs={NAV_CODE_TABS} />
      </section>
    </div>
  );
}
