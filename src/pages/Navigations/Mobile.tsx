import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasButton,
  OriasPlaygroundCard,
  useIconBursts,
} from '@orias/ui';

const MOBILE_PAGES = [
  { id: 'home', label: 'Home', iconId: 'grid', subtitle: 'Ringkasan sistem & panduan cepat' },
  { id: 'warna', label: 'Warna', iconId: 'palette-prism', subtitle: 'Palet 4 warna & kontras WCAG' },
  { id: 'ikon', label: 'Ikon', iconId: 'spark-prism', subtitle: '24 ikon Astral Crystal Offset' },
  { id: 'navigasi', label: 'Navigasi', iconId: 'sidebar', subtitle: 'Pola desktop & mobile responsif' },
  { id: 'dropdown', label: 'Dropdown', iconId: 'dropdown-prism', subtitle: 'Panel kristal melayang & kaskade' },
] as const;

const MOBILE_CODE_TABS = [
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
    id: 'komponen',
    label: 'OriasMobileDock',
    title: 'OriasMobileDock.tsx — Pemakaian React + TypeScript',
    code: `import { OriasMobileDock } from '@bayuharlanpriangga/orias-ui';

<OriasMobileDock
  currentTitle={activePage.label}
  canPrev={currentIdx > 0}
  canNext={currentIdx < pages.length - 1}
  onOpenMenu={() => setDrawerOpen(true)}
  onPrev={goPrevPage}
  onNext={goNextPage}
/>`,
  },
] as const;

function NavStar({ size = 10 }: { size?: number }) {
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

export function Mobile() {
  const [mobilePageIdx, setMobilePageIdx] = useState(3);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { bursts, triggerBurst } = useIconBursts();

  const currentMobilePage = MOBILE_PAGES[mobilePageIdx] ?? MOBILE_PAGES[0];

  return (
    <div className="space-y-10" data-testid="navigations-subpage-mobile">
      <OriasPlaygroundCard
        eyebrow="VERSI MOBILE · < 1024px"
        title="01. Navigasi Mobile — Dock Melayang & Laci Samping"
        description="Klik tombol Menu atau tombol ‹ / › langsung pada pratinjau ponsel untuk menguji dock ibu jari dan laci kristal."
        testId="nav-mobile-section"
        padding="md"
        headerAction={
          <OriasButton
            variant="ice"
            size="sm"
            iconId="menu"
            onClick={() => setMobileDrawerOpen((o) => !o)}
            className="!h-8 !px-3"
          >
            <span>{mobileDrawerOpen ? 'Tutup Laci Mobile' : 'Buka Laci Mobile'}</span>
          </OriasButton>
        }
        bodyClassName="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
      >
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

            {/* Mobile Floating Bottom Navigation Dock */}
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

        {/* Mobile Responsive Notes */}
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
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Navigasi Mobile
        </h2>
        <CodeBlock tabs={MOBILE_CODE_TABS} />
      </section>
    </div>
  );
}
