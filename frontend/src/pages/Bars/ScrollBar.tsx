import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasScrollBar } from '@orias/ui';

const LIGHT_ITEMS = [
  { code: 'OR-01', name: 'Putih Perak Alabaster', desc: 'Permukaan dasar terang bersih dengan pantulan kristal lembut.' },
  { code: 'OR-02', name: 'Biru Ice Transparan', desc: 'Aksen interaksi sejuk untuk hover, fokus, dan gelombang cahaya.' },
  { code: 'OR-03', name: 'Ungu Royal Amethyst', desc: 'Identitas utama magis Orias pada CTA, tajuk, dan portal.' },
  { code: 'OR-04', name: 'Kuning Cerah Citrine', desc: 'Kilau bintang 4-sudut untuk selebrasi, fokus aktif, dan badge.' },
  { code: 'OR-05', name: 'Chromatic Slingshot', desc: 'Fisika pegas 3-kanal untuk perpindahan tab yang kenyal.' },
  { code: 'OR-06', name: 'Edge Energy Stream Scrollbar', desc: 'Aliran cahaya energi tanpa batang yang menyatu di tepi dengan 0px pergeseran konten.' },
  { code: 'OR-07', name: 'Starlight Comet Rail', desc: 'Bar progres baca dengan bintang komet bercahaya di ujungnya.' },
  { code: 'OR-08', name: 'Crystal Vortex Physics', desc: 'Pusaran nebula logaritmik 60fps untuk undian dan gacha.' },
];

const HORIZONTAL_CARDS = [
  { title: 'Aurora Prism', color: 'from-[#5227CC] to-[#49A6F2]' },
  { title: 'Crystal Caustics', color: 'from-[#49A6F2] to-[#93D2FF]' },
  { title: 'Arcane Rune Snow', color: 'from-[#6D44EA] to-[#93D2FF]' },
  { title: 'Firefly Cloudscape', color: 'from-[#7C5AF0] to-[#FFD426]' },
  { title: 'Prism Mandala', color: 'from-[#5227CC] to-[#FFD426]' },
  { title: 'Gravity Star Web', color: 'from-[#0A549E] to-[#7C5AF0]' },
];

const CODE_TABS = [
  {
    id: 'scroll-area',
    label: 'OriasScrollBar',
    title: 'OriasScrollBar — Scrollbar Vertikal & Horizontal',
    code: `import { OriasScrollBar } from '@bayuharlanpriangga/orias-ui';

export function TokenLedgerScroll() {
  return (
    <OriasScrollBar
      surface="light" // 'light' | 'inset'
      orientation="vertical" // 'vertical' | 'horizontal' | 'both'
      maxHeight={240}
      showEdgeFade
      onScrollProgressChange={(p) => console.log(Math.round(p * 100) + '%')}
    >
      <div className="p-4 space-y-2">
        {/* Daftar konten panjang */}
      </div>
    </OriasScrollBar>
  );
}`,
  },
  {
    id: 'css-class',
    label: 'Custom Viewport Overlay',
    title: 'OriasEdgeEnergyOverlay — Untuk Viewport / Panel Kustom',
    code: `import { useRef } from 'react';
import { OriasEdgeEnergyOverlay } from '@bayuharlanpriangga/orias-ui';

export function CustomScrollPanel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative h-72 overflow-hidden rounded-[20px]">
      <div ref={scrollRef} className="h-full orias-scroll-hidden overflow-y-auto p-4">
        {/* Konten panjang tanpa tergeser 1px pun */}
      </div>
      <OriasEdgeEnergyOverlay scrollRef={scrollRef} />
    </div>
  );
}`,
  },
] as const;

export function ScrollBar() {
  const [lightPct, setLightPct] = useState(0);

  return (
    <div className="space-y-10" data-testid="bars-subpage-scroll-bar">
      <OriasPlaygroundCard
        title="01. Scroll Bar"
        testId="bars-scroll-bar-playground"
      >
        <div className="space-y-6">
          {/* Vertical ScrollArea */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-[#1A1429]">
                Scroll Vertikal
              </h3>
              <span className="rounded-full bg-[#EFEAFE] border border-[#D4C5FC] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#5227CC] tabular-nums">
                Scroll: {Math.round(lightPct * 100)}%
              </span>
            </div>
            <OriasScrollBar
              surface="light"
              maxHeight={240}
              onScrollProgressChange={setLightPct}
              testId="demo-scroll-area-light"
            >
              <div className="p-3.5 space-y-2">
                {LIGHT_ITEMS.map((item) => (
                  <div
                    key={item.code}
                    className="rounded-[14px] border border-[#E6ECF7] bg-[#F9FBFF] px-3.5 py-2.5 flex items-start gap-3"
                  >
                    <span className="shrink-0 rounded-md bg-[#EFEAFE] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-[#5227CC]">
                      {item.code}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-xs font-bold text-[#1A1429]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#545A6E] mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </OriasScrollBar>
          </div>

          {/* Horizontal ScrollArea */}
          <div className="space-y-2.5">
            <h3 className="font-display text-sm font-bold text-[#1A1429]">
              Scroll Horizontal
            </h3>
            <OriasScrollBar
              surface="light"
              orientation="horizontal"
              showEdgeFade={false}
              testId="demo-scroll-area-horizontal"
            >
              <div className="flex items-stretch gap-3 p-4 w-max">
                {HORIZONTAL_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className={`w-[200px] rounded-[16px] bg-gradient-to-br ${card.color} p-4 text-white shadow-sm`}
                  >
                    <span className="text-lg">✦</span>
                    <p className="font-display text-sm font-extrabold mt-2">
                      {card.title}
                    </p>
                    <p className="text-[11px] text-white/85 mt-0.5">
                      Geser ke kanan untuk mencoba scrollbar horizontal.
                    </p>
                  </div>
                ))}
              </div>
            </OriasScrollBar>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Scroll Bar
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
