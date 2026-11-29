import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasButton,
  OriasPlaygroundCard,
  useIconBursts,
} from '@orias/ui';

const DESKTOP_ITEMS = [
  { id: 'home', label: 'Home', iconId: 'grid' },
  { id: 'warna', label: 'Warna', iconId: 'palette-prism' },
  { id: 'ikon', label: 'Ikon', iconId: 'spark-prism' },
  { id: 'navigasi', label: 'Navigasi', iconId: 'sidebar' },
  { id: 'dropdown', label: 'Dropdown', iconId: 'dropdown-prism' },
] as const;

const DESKTOP_CODE_TABS = [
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

export function Desktop() {
  const [miniCollapsed, setMiniCollapsed] = useState(false);
  const [activeDesktop, setActiveDesktop] = useState<string>('navigasi');
  const { bursts, triggerBurst } = useIconBursts();

  const activeDesktopMeta =
    DESKTOP_ITEMS.find((item) => item.id === activeDesktop) ?? DESKTOP_ITEMS[0];

  return (
    <div className="space-y-10" data-testid="navigations-subpage-desktop">
      <OriasPlaygroundCard
        eyebrow="VERSI DESKTOP · ≥ 1024px"
        title="01. Navigasi Desktop — Sidebar Komet & Bilah Konteks"
        description="Klik menu sidebar atau ringkas sidebar menjadi rel ikon 72px untuk menguji tata letak navigasi desktop."
        testId="nav-desktop-section"
        padding="md"
        headerAction={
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
        }
      >
        <div className="rounded-[16px] bg-white border border-[#D4DBE6] overflow-x-auto shadow-[0_12px_28px_-16px_rgba(82,39,204,0.2)]">
          <div className="flex min-w-[540px] min-h-[296px]">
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
                  Mode:{' '}
                  <strong className="text-[#1A1429]">
                    {miniCollapsed ? 'Ringkas (72px)' : 'Penuh (256px)'}
                  </strong>
                </span>
                <span className="px-2.5 py-1 rounded-[9px] bg-white border border-[#D4DBE6]">
                  Highlight: <strong className="text-[#5227CC]">Komet Vertikal + Bintang</strong>
                </span>
              </div>
            </div>
          </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Navigasi Desktop
        </h2>
        <CodeBlock tabs={DESKTOP_CODE_TABS} />
      </section>
    </div>
  );
}
