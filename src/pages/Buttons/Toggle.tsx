import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasTabs, OriasToggle } from '@orias/ui';

type SurfaceBackdrop = 'silver' | 'ice' | 'ink';

const TOGGLE_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Toggle',
    title: 'OriasToggle.tsx — Kapsul Sakelar Bintang Prisma',
    code: `/* Trek Kapsul Aktif: Gradien Ungu Royal -> Biru Ice + Alas 3D */
.orias-toggle-on {
  width: 54px;
  height: 30px;
  border-radius: 9999px;
  border: 1px solid rgba(124, 90, 240, 0.7);
  background: linear-gradient(112deg, #5227CC 0%, #4E6BE8 56%, #49A6F2 100%);
  box-shadow:
    0 3px 0 0 #31128A,
    0 8px 18px -6px rgba(82, 39, 204, 0.52),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.32);
}

/* Trek Kapsul Nonaktif: Permukaan Putih Perak Cekung */
.orias-toggle-off {
  border: 1px solid #CBD5E6;
  background: linear-gradient(180deg, #E5EAF3 0%, #F1F5FB 100%);
  box-shadow:
    inset 0 2px 4px rgba(26, 20, 41, 0.09),
    0 2px 0 0 rgba(212, 219, 230, 0.75);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Toggle',
    title: 'OriasToggle.css — Luncur Kenyal & Kelip Bintang Trek',
    code: `/* Animasi Knob Kenyal (Squish-Stretch) saat Menuju ON / OFF */
@keyframes orias-switch-thumb-on {
  0%   { transform: translateX(0px) scale(1, 1); }
  32%  { transform: translateX(13px) scale(1.28, 0.82); }
  68%  { transform: translateX(26px) scale(0.92, 1.1); }
  86%  { transform: translateX(23px) scale(1.04, 0.97); }
  100% { transform: translateX(24px) scale(1, 1); }
}

@keyframes orias-switch-thumb-off {
  0%   { transform: translateX(24px) scale(1, 1); }
  32%  { transform: translateX(11px) scale(1.28, 0.82); }
  68%  { transform: translateX(-2px) scale(0.92, 1.1); }
  86%  { transform: translateX(1px) scale(1.04, 0.97); }
  100% { transform: translateX(0px) scale(1, 1); }
}

@keyframes orias-switch-star-twinkle {
  0%, 100% { transform: scale(0.88) rotate(0deg); opacity: 0.78; }
  50%      { transform: scale(1.18) rotate(22deg); opacity: 1; }
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Toggle',
    title: 'OriasToggle.tsx — Pemakaian React + TypeScript',
    code: `import { useState } from 'react';
import { OriasToggle } from '@bayuharlanpriangga/orias-ui';

export function ExampleToggle() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-xs font-medium text-[#1A1429]">
        Sinkronisasi Otomatis
      </span>
      <OriasToggle
        checked={enabled}
        onChange={setEnabled}
        ariaLabel="Sinkronisasi Otomatis"
      />
    </div>
  );
}`,
  },
] as const;

export function Toggle() {
  const [backdrop, setBackdrop] = useState<SurfaceBackdrop>('silver');
  const [togglePrimary, setTogglePrimary] = useState(true);
  const [toggleSecondary, setToggleSecondary] = useState(false);
  const [toggleAccent, setToggleAccent] = useState(true);
  const [toggleCount, setToggleCount] = useState(0);

  const handleToggle = (setter: (next: boolean) => void) => (next: boolean) => {
    setter(next);
    setToggleCount((c) => c + 1);
  };

  const activeTotal = [togglePrimary, toggleSecondary, toggleAccent].filter(Boolean).length;
  const labelToneClass = backdrop === 'ink' ? 'text-[#D4DBE6]' : 'text-[#545A6E]';
  const dividerToneClass = backdrop === 'ink' ? 'border-white/15' : 'border-[#D4DBE6]/80';

  return (
    <div className="space-y-10" data-testid="buttons-subpage-toggle">
      <OriasPlaygroundCard
        title="01. Ruang Uji Sakelar Bintang Prisma (Toggle)"
        description="Klik langsung sakelar di bawah untuk menguji animasi luncur kenyal, orb bintang Sitrin, kelip cahaya di dalam trek, serta cincin halo."
        stageTone={backdrop}
        padding="lg"
        testId="buttons-toggle-playground"
        headerAction={
          <OriasTabs
            ariaLabel="Uji latar permukaan sakelar toggle"
            value={backdrop}
            onChange={(next) => setBackdrop(next)}
            size="xs"
            tabs={[
              { id: 'silver', label: 'Kanvas Perak' },
              { id: 'ice', label: 'Embun Biru Ice' },
              { id: 'ink', label: 'Tinta Ungu' },
            ]}
          />
        }
        footer={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              Klik berulang untuk melihat transisi squish-stretch knob dan percikan cincin halo.
            </span>
            <span
              data-testid="toggle-click-counter"
              className="font-mono font-semibold text-[#5227CC] tabular-nums"
            >
              Aktif: {activeTotal}/3 · Klik teruji: {toggleCount}
            </span>
          </div>
        }
      >
        <div className="space-y-6">
          {/* Interactive Toggle Click Stage */}
          <div className="space-y-3">
            <p className={`text-xs font-semibold ${labelToneClass}`}>Uji Klik Interaktif</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between gap-4 rounded-[14px] px-4 py-3.5 bg-white/95 border border-[#D4DBE6] shadow-[0_2px_0_0_rgba(212,219,230,0.65)]">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1A1429] truncate">
                    Sakelar Aktif
                  </p>
                  <p className="font-mono text-[11px] text-[#545A6E] mt-0.5">
                    {togglePrimary ? 'ON' : 'OFF'}
                  </p>
                </div>
                <OriasToggle
                  checked={togglePrimary}
                  onChange={handleToggle(setTogglePrimary)}
                  ariaLabel="Uji Sakelar Aktif"
                />
              </div>

              <div className="flex items-center justify-between gap-4 rounded-[14px] px-4 py-3.5 bg-white/95 border border-[#D4DBE6] shadow-[0_2px_0_0_rgba(212,219,230,0.65)]">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1A1429] truncate">
                    Sakelar Nonaktif Awal
                  </p>
                  <p className="font-mono text-[11px] text-[#545A6E] mt-0.5">
                    {toggleSecondary ? 'ON' : 'OFF'}
                  </p>
                </div>
                <OriasToggle
                  checked={toggleSecondary}
                  onChange={handleToggle(setToggleSecondary)}
                  ariaLabel="Uji Sakelar Nonaktif Awal"
                />
              </div>

              <div className="flex items-center justify-between gap-4 rounded-[14px] px-4 py-3.5 bg-white/95 border border-[#D4DBE6] shadow-[0_2px_0_0_rgba(212,219,230,0.65)]">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1A1429] truncate">
                    Kilau Bintang Prisma
                  </p>
                  <p className="font-mono text-[11px] text-[#545A6E] mt-0.5">
                    {toggleAccent ? 'ON' : 'OFF'}
                  </p>
                </div>
                <OriasToggle
                  checked={toggleAccent}
                  onChange={handleToggle(setToggleAccent)}
                  ariaLabel="Uji Kilau Bintang Prisma"
                />
              </div>
            </div>
          </div>

          {/* Disabled State Reference */}
          <div className={`pt-6 border-t ${dividerToneClass} space-y-3`}>
            <p className={`text-xs font-semibold ${labelToneClass}`}>Status Nonaktif (Disabled)</p>
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-3 rounded-[14px] px-4 py-3 bg-white/85 border border-[#D4DBE6]">
                <span className="text-xs font-medium text-[#545A6E]">Nonaktif (OFF)</span>
                <OriasToggle
                  checked={false}
                  onChange={() => {}}
                  disabled
                  ariaLabel="Sakelar nonaktif kondisi mati"
                />
              </div>
              <div className="inline-flex items-center gap-3 rounded-[14px] px-4 py-3 bg-white/85 border border-[#D4DBE6]">
                <span className="text-xs font-medium text-[#545A6E]">Nonaktif (ON)</span>
                <OriasToggle
                  checked={true}
                  onChange={() => {}}
                  disabled
                  ariaLabel="Sakelar nonaktif kondisi menyala"
                />
              </div>
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Toggle
        </h2>
        <CodeBlock tabs={TOGGLE_CODE_TABS} />
      </section>
    </div>
  );
}
