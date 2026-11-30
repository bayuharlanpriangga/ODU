import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasScrollArea } from '@orias/ui';

const LIGHT_ITEMS = [
  { code: 'OR-01', name: 'Putih Perak Alabaster', desc: 'Permukaan dasar terang bersih dengan pantulan kristal lembut.' },
  { code: 'OR-02', name: 'Biru Ice Transparan', desc: 'Aksen interaksi sejuk untuk hover, fokus, dan gelombang cahaya.' },
  { code: 'OR-03', name: 'Ungu Royal Amethyst', desc: 'Identitas utama magis Orias pada CTA, tajuk, dan portal.' },
  { code: 'OR-04', name: 'Kuning Cerah Citrine', desc: 'Kilau bintang 4-sudut untuk selebrasi, fokus aktif, dan badge.' },
  { code: 'OR-05', name: 'Chromatic Slingshot', desc: 'Fisika pegas 3-kanal untuk perpindahan tab yang kenyal.' },
  { code: 'OR-06', name: 'Floating Prism Scrollbar', desc: 'Thumb melayang tanpa rel kaku yang membaur di semua kanvas.' },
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
    label: 'OriasScrollArea',
    title: 'OriasScrollArea — Wadah Scrollbar Prisma Melayang (Terang, Gelap & Horizontal)',
    code: `import { OriasScrollArea } from '@bayuharlanpriangga/orias-ui';

export function TokenLedgerScroll() {
  return (
    <OriasScrollArea
      surface="light" // 'light' | 'dark' | 'inset'
      orientation="vertical" // 'vertical' | 'horizontal' | 'both'
      maxHeight={240}
      showEdgeFade
      onScrollProgressChange={(p) => console.log(Math.round(p * 100) + '%')}
    >
      <div className="p-4 space-y-2">
        {/* Daftar konten panjang */}
      </div>
    </OriasScrollArea>
  );
}`,
  },
  {
    id: 'css-class',
    label: 'Kelas CSS Global',
    title: 'Penggunaan Otomatis & Kelas Dark Surface dari styles.css',
    code: `/* Aktif otomatis secara global begitu mengimpor styles.css */
import '@bayuharlanpriangga/orias-ui/styles.css';

/* Tambahkan kelas .orias-scrollbar-dark pada kontainer gelap */
<div className="orias-scrollbar-dark max-h-64 overflow-y-auto bg-[#161229]">
  ...
</div>`,
  },
] as const;

export function ScrollBar() {
  const [lightPct, setLightPct] = useState(0);

  return (
    <div className="space-y-10" data-testid="bars-subpage-scroll-bar">
      <OriasPlaygroundCard
        title="01. Orias Floating Prism Scrollbar & OriasScrollArea"
        description="Scrollbar melayang tanpa rel (trackless floating pill) bergradien 4 warna Orias. Otomatis aktif secara global saat mengimpor stylesheet, serta dibungkus komponen OriasScrollArea dengan efek edge-fade kristal."
        testId="bars-scroll-bar-playground"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Light Surface Vertical ScrollArea */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-[#1A1429]">
                Permukaan Terang (Vertikal)
              </h3>
              <span className="rounded-full bg-[#EFEAFE] border border-[#D4C5FC] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#5227CC] tabular-nums">
                Scroll: {Math.round(lightPct * 100)}%
              </span>
            </div>
            <OriasScrollArea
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
            </OriasScrollArea>
          </div>

          {/* Dark Surface Vertical ScrollArea */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-[#1A1429]">
                Permukaan Gelap (.orias-scrollbar-dark)
              </h3>
              <span className="rounded-full bg-[#1C1436] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#FFD426]">
                Astral Dark
              </span>
            </div>
            <OriasScrollArea
              surface="dark"
              maxHeight={240}
              testId="demo-scroll-area-dark"
            >
              <div className="p-4 font-mono text-xs space-y-2.5 text-[#DCE6FF]">
                <p className="text-[#FFD426] font-bold">✦ orias-tokens.css — Live Log</p>
                {LIGHT_ITEMS.map((item, idx) => (
                  <div
                    key={item.code}
                    className="rounded-[12px] border border-white/10 bg-white/5 px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <span className="text-[#93D2FF]">
                      [{String(idx + 1).padStart(2, '0')}] {item.name}
                    </span>
                    <span className="text-[10px] text-[#FFD426] shrink-0">ACTIVE</span>
                  </div>
                ))}
              </div>
            </OriasScrollArea>
          </div>
        </div>

        {/* Horizontal ScrollArea */}
        <div className="mt-6 space-y-2.5">
          <h3 className="font-display text-sm font-bold text-[#1A1429]">
            Scroll Horizontal (Gradien Prisma Mendatar)
          </h3>
          <OriasScrollArea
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
                    Geser ke kanan untuk mencoba scrollbar horizontal Orias.
                  </p>
                </div>
              ))}
            </div>
          </OriasScrollArea>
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
