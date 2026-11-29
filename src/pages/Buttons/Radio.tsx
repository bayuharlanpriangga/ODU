import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasRadioGroup, OriasTabs } from '@orias/ui';

type SurfaceBackdrop = 'silver' | 'ice' | 'ink';
type RegionChoice = 'id' | 'sg' | 'eu';
type SpeedChoice = 'standar' | 'cepat' | 'hemat' | 'arsip';

const RADIO_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Radio',
    title: 'OriasRadio.css — Kartu Radio Kristal & Status Aktif',
    code: `/* Kartu Pilihan Radio Kristal Orias */
.orias-radio-card {
  position: relative;
  border-radius: 14px;
  border: 1.5px solid #D4DBE6;
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F8FD 100%);
  box-shadow:
    0 2.5px 0 0 rgba(212, 219, 230, 0.78),
    0 6px 14px -10px rgba(82, 39, 204, 0.14);
  transition: transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 220ms ease;
}

.orias-radio-card-active {
  border-color: transparent;
  background-image:
    linear-gradient(112deg, rgba(239,234,254,0.95) 0%, rgba(229,244,255,0.96) 54%, rgba(255,248,212,0.94) 100%),
    var(--orias-scrollbar-gradient-x);
  background-origin: border-box;
  background-clip: padding-box, border-box;
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Radio',
    title: 'OriasRadio.css — Pop Orb Bintang Sitrin & Cincin Halo',
    code: `/* Bintang Sitrin Muncul Membal di Tengah Orb Radio */
@keyframes orias-radio-orb-pop {
  0%   { transform: scale(0.35) rotate(-45deg); opacity: 0; }
  58%  { transform: scale(1.26) rotate(14deg); opacity: 1; }
  82%  { transform: scale(0.92) rotate(-5deg); }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}

/* Cincin Halo Biru Ice Mengembang saat Opsi Dipilih */
@keyframes orias-radio-halo {
  0%   { transform: scale(0.75); opacity: 0.85; }
  100% { transform: scale(1.95); opacity: 0; }
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Radio',
    title: 'OriasRadio.tsx — Pemakaian OriasRadioGroup',
    code: `import { useState } from 'react';
import { OriasRadioGroup } from '@bayuharlanpriangga/orias-ui';

export function ExampleRadio() {
  const [region, setRegion] = useState<'id' | 'sg' | 'eu'>('id');

  return (
    <OriasRadioGroup
      name="server-region"
      legend="Wilayah Server Utama"
      value={region}
      onChange={setRegion}
      variant="card"
      columns={3}
      options={[
        { value: 'id', label: 'Jakarta', description: 'Latensi 12 ms' },
        { value: 'sg', label: 'Singapura', description: 'Latensi 24 ms' },
        { value: 'eu', label: 'Frankfurt', description: 'Latensi 148 ms' },
      ]}
    />
  );
}`,
  },
] as const;

export function Radio() {
  const [backdrop, setBackdrop] = useState<SurfaceBackdrop>('silver');
  const [region, setRegion] = useState<RegionChoice>('id');
  const [speed, setSpeed] = useState<SpeedChoice>('standar');
  const [clickCount, setClickCount] = useState(0);

  const labelToneClass = backdrop === 'ink' ? 'text-[#D4DBE6]' : 'text-[#545A6E]';
  const dividerToneClass = backdrop === 'ink' ? 'border-white/15' : 'border-[#D4DBE6]/80';

  return (
    <div className="space-y-10" data-testid="buttons-subpage-radio">
      <OriasPlaygroundCard
        title="01. Ruang Uji Tombol Radio Kristal"
        description="Klik tiap opsi radio di bawah untuk menguji animasi orb bintang Sitrin, cincin halo Biru Ice, dan kartu pilihan gradien."
        stageTone={backdrop}
        padding="lg"
        testId="buttons-radio-playground"
        headerAction={
          <OriasTabs
            ariaLabel="Uji latar permukaan tombol radio"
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
              Berpindah antar opsi akan memicu pantulan bintang Sitrin di tengah orb dan cincin halo Biru Ice.
            </span>
            <span
              data-testid="radio-click-counter"
              className="font-mono font-semibold text-[#5227CC] tabular-nums"
            >
              Terpilih: {region.toUpperCase()} · {speed} · Klik teruji: {clickCount}
            </span>
          </div>
        }
      >
        <div className="space-y-7">
          {/* Card Variant Radio Group */}
          <div className="space-y-3">
            <p className={`text-xs font-semibold ${labelToneClass}`}>
              Varian Kartu Kristal (variant=&quot;card&quot;)
            </p>
            <OriasRadioGroup
              name="playground-radio-card"
              value={region}
              onChange={(next) => {
                setRegion(next);
                setClickCount((c) => c + 1);
              }}
              variant="card"
              columns={3}
              options={[
                { value: 'id', label: 'Jakarta', description: 'Wilayah utama · 12 ms' },
                { value: 'sg', label: 'Singapura', description: 'Cadangan regional · 24 ms' },
                { value: 'eu', label: 'Frankfurt', description: 'Wilayah Eropa · 148 ms' },
              ]}
            />
          </div>

          {/* Inline Variant Radio Group */}
          <div className={`pt-6 border-t ${dividerToneClass} space-y-3`}>
            <p className={`text-xs font-semibold ${labelToneClass}`}>
              Varian Sebaris &amp; Opsi Nonaktif (variant=&quot;inline&quot;)
            </p>
            <div className="rounded-[14px] px-5 py-4 bg-white/95 border border-[#D4DBE6] shadow-[0_2px_0_0_rgba(212,219,230,0.65)]">
              <OriasRadioGroup
                name="playground-radio-inline"
                value={speed}
                onChange={(next) => {
                  setSpeed(next);
                  setClickCount((c) => c + 1);
                }}
                variant="inline"
                options={[
                  { value: 'standar', label: 'Mode Standar' },
                  { value: 'cepat', label: 'Mode Cepat' },
                  { value: 'hemat', label: 'Hemat Daya' },
                  { value: 'arsip', label: 'Nonaktif', disabled: true },
                ]}
              />
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Radio
        </h2>
        <CodeBlock tabs={RADIO_CODE_TABS} />
      </section>
    </div>
  );
}
