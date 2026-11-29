import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import { OriasButton, OriasPlaygroundCard, OriasTabs } from '@orias/ui';

type SurfaceBackdrop = 'silver' | 'ice' | 'ink';

const BUTTON_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Tombol',
    title: 'OriasButton.css — Tombol Kristal Kenyal 3D',
    code: `/* Tombol Kristal Kenyal 3D — Varian Utama Orias */
.orias-btn-primary {
  border-radius: 14px;
  font-weight: 700;
  color: #FFFFFF;
  background: linear-gradient(135deg, #6237DC 0%, #5227CC 60%, #421BA8 100%);
  box-shadow:
    0 4px 0 0 #31128A,
    0 12px 22px -10px rgba(82, 39, 204, 0.55),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.3);
  transition: transform 150ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 180ms ease;
}

.orias-btn-primary:not(:disabled):hover {
  transform: translateY(-2px);
}

.orias-btn-primary:not(:disabled):active {
  transform: translateY(3px) scale(0.98);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Tombol',
    title: 'OriasButton.css — Jelly Bounce & Percikan Bintang',
    code: `/* Animasi Membal Kenyal + Percikan 4 Bintang saat Diklik */
@keyframes orias-btn-jelly {
  0%   { transform: scale(1); }
  25%  { transform: scale(0.94, 1.05) translateY(2px); }
  55%  { transform: scale(1.04, 0.96) translateY(-2px); }
  80%  { transform: scale(0.99, 1.01) translateY(0); }
  100% { transform: scale(1); }
}

@keyframes orias-spark-fly {
  0%   { opacity: 0; transform: translate(0, 0) scale(0.25) rotate(0deg); }
  25%  { opacity: 1; transform: translate(calc(var(--sx) * 0.45), calc(var(--sy) * 0.45)) scale(1.15); }
  100% { opacity: 0; transform: translate(var(--sx), var(--sy)) scale(0.2) rotate(95deg); }
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Tombol',
    title: 'OriasButton.tsx — Pemakaian React + Tailwind',
    code: `import { OriasButton } from '@bayuharlanpriangga/orias-ui';

<div className="flex flex-wrap items-center gap-3">
  <OriasButton variant="primary" iconId="spark-prism">
    Simpan Perubahan
  </OriasButton>
  <OriasButton variant="ice" iconId="download">
    Ekspor Data
  </OriasButton>
  <OriasButton variant="citrine" iconId="plus-chamfer">
    Tingkatkan Paket
  </OriasButton>
  <OriasButton variant="outline">
    Batalkan
  </OriasButton>
  <OriasButton variant="primary" size="icon" iconId="arrow-chamfer" aria-label="Buka tautan" />
</div>`,
  },
] as const;

export function Tombol() {
  const [backdrop, setBackdrop] = useState<SurfaceBackdrop>('silver');
  const [clickCount, setClickCount] = useState(0);

  const registerClick = () => setClickCount((c) => c + 1);

  const labelToneClass = backdrop === 'ink' ? 'text-[#D4DBE6]' : 'text-[#545A6E]';
  const dividerToneClass = backdrop === 'ink' ? 'border-white/15' : 'border-[#D4DBE6]/80';

  return (
    <div className="space-y-10" data-testid="buttons-subpage-tombol">
      <OriasPlaygroundCard
        title="01. Ruang Uji Tombol Kristal Kenyal"
        description="Klik langsung setiap tombol di bawah untuk menguji pantulan kenyal 3D, kilau kristal saat hover, dan percikan bintang."
        stageTone={backdrop}
        padding="lg"
        testId="buttons-tombol-playground"
        headerAction={
          <OriasTabs
            ariaLabel="Uji latar permukaan tombol"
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
              Arahkan kursor untuk kilau kristal · Klik untuk merasakan pantulan kenyal &amp; percikan bintang.
            </span>
            <span
              data-testid="tombol-click-counter"
              className="font-mono font-semibold text-[#5227CC] tabular-nums"
            >
              Klik teruji: {clickCount}
            </span>
          </div>
        }
      >
        <div className="space-y-7">
          {/* Varian Utama */}
          <div className="space-y-3">
            <p className={`text-xs font-semibold ${labelToneClass}`}>Varian Warna Utama</p>
            <div className="flex flex-wrap items-center gap-3.5">
              <OriasButton
                variant="primary"
                iconId="spark-prism"
                data-testid="playground-arcane-btn"
                onClick={registerClick}
              >
                <span>Primer Ungu</span>
              </OriasButton>
              <OriasButton variant="ice" iconId="download" onClick={registerClick}>
                <span>Sekunder Biru Ice</span>
              </OriasButton>
              <OriasButton variant="citrine" iconId="plus-chamfer" onClick={registerClick}>
                <span>Sorotan Kuning Cerah</span>
              </OriasButton>
              <OriasButton variant="outline" onClick={registerClick}>
                <span>Kaca Perak</span>
              </OriasButton>
            </div>
          </div>

          {/* Skala Ukuran */}
          <div className={`pt-6 border-t ${dividerToneClass} space-y-3`}>
            <p className={`text-xs font-semibold ${labelToneClass}`}>Ukuran Tombol (sm · md · lg)</p>
            <div className="flex flex-wrap items-center gap-3.5">
              <OriasButton variant="primary" size="sm" iconId="plus-chamfer" onClick={registerClick}>
                <span>Kecil (sm)</span>
              </OriasButton>
              <OriasButton variant="primary" size="md" iconId="plus-chamfer" onClick={registerClick}>
                <span>Sedang (md)</span>
              </OriasButton>
              <OriasButton variant="primary" size="lg" iconId="plus-chamfer" onClick={registerClick}>
                <span>Besar (lg)</span>
              </OriasButton>
            </div>
          </div>

          {/* Tombol Ikon & Status */}
          <div className={`pt-6 border-t ${dividerToneClass} grid grid-cols-1 md:grid-cols-2 gap-6`}>
            <div className="space-y-3">
              <p className={`text-xs font-semibold ${labelToneClass}`}>
                Tombol Ikon Kristal (40×40px)
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <OriasButton
                  variant="outline"
                  size="icon"
                  iconId="sliders"
                  aria-label="Pengaturan modul"
                  onClick={registerClick}
                />
                <OriasButton
                  variant="ice"
                  size="icon"
                  iconId="download"
                  aria-label="Unduh laporan"
                  onClick={registerClick}
                />
                <OriasButton
                  variant="primary"
                  size="icon"
                  iconId="arrow-chamfer"
                  aria-label="Buka tautan luar"
                  onClick={registerClick}
                />
                <OriasButton
                  variant="citrine"
                  size="icon"
                  iconId="spark-prism"
                  aria-label="Aksi sorotan cepat"
                  onClick={registerClick}
                />
              </div>
            </div>

            <div className="space-y-3">
              <p className={`text-xs font-semibold ${labelToneClass}`}>Status Memuat &amp; Nonaktif</p>
              <div className="flex flex-wrap items-center gap-3">
                <OriasButton variant="primary" loading>
                  <span>Memproses...</span>
                </OriasButton>
                <OriasButton variant="outline" disabled>
                  <span>Nonaktif</span>
                </OriasButton>
              </div>
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Tombol
        </h2>
        <CodeBlock tabs={BUTTON_CODE_TABS} />
      </section>
    </div>
  );
}
