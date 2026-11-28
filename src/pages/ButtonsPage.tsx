import { useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import {
  OriasButton,
  OriasCard,
  OriasTabs,
  OriasToggle,
  type OriasButtonSize,
  type OriasButtonVariant,
} from '@orias/ui';

type PlaygroundSize = Exclude<OriasButtonSize, 'icon'>;

const VARIANT_META: Record<
  OriasButtonVariant,
  { label: string; desc: string }
> = {
  primary: {
    label: 'Primer Ungu',
    desc: 'Kristal Ungu Royal dengan alas 3D & kilau bintang Kuning Cerah',
  },
  ice: {
    label: 'Sekunder Biru Ice',
    desc: 'Kristal Biru Ice lembut dengan pantulan cahaya perak',
  },
  citrine: {
    label: 'Sorotan Kuning Cerah',
    desc: 'Tombol energi bintang Kuning Cerah dengan alas emas padat',
  },
  outline: {
    label: 'Kaca Perak',
    desc: 'Permukaan Putih Perak timbul dengan pinggiran ungu saat hover',
  },
};

export function ButtonsPage() {
  const [variant, setVariant] = useState<OriasButtonVariant>('primary');
  const [size, setSize] = useState<PlaygroundSize>('md');
  const [withIcon, setWithIcon] = useState(true);
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const selectedMeta = VARIANT_META[variant];

  const buttonStyleSnippet = `/* Tombol Kristal Kenyal 3D — Varian "${selectedMeta.label}" */
.orias-btn-${variant} {
  border-radius: 14px;
  font-weight: 700;
  transition: transform 150ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 180ms ease;
  /* Alas 3D warna pekat + kilau tepi dalam */
  box-shadow: 0 4px 0 0 var(--btn-depth), 0 12px 20px -10px var(--btn-glow);
}

.orias-btn-${variant}:hover {
  transform: translateY(-2px);
}

.orias-btn-${variant}:active {
  transform: translateY(3px) scale(0.98);
}`;

  const buttonAnimSnippet = `/* Animasi Membal Kenyal + Percikan 4 Bintang saat Diklik */
@keyframes orias-btn-jelly {
  0%   { transform: scale(1); }
  25%  { transform: scale(0.94, 1.05) translateY(2px); }
  55%  { transform: scale(1.04, 0.96) translateY(-2px); }
  80%  { transform: scale(0.99, 1.01) translateY(0); }
  100% { transform: scale(1); }
}

@keyframes orias-spark-fly {
  0%   { opacity: 0; transform: translate(0, 0) scale(0.25) rotate(0deg); }
  25%  { opacity: 1; transform: translate(calc(var(--sx)*0.45), calc(var(--sy)*0.45)) scale(1.15); }
  100% { opacity: 0; transform: translate(var(--sx), var(--sy)) scale(0.2) rotate(95deg); }
}`;

  const dynamicSnippet = `import { OriasButton } from '@orias/ui';

<OriasButton
  variant="${variant}"
  size="${size}"${withIcon ? '\n  iconId="plus-chamfer"' : ''}${loading ? '\n  loading' : ''}${disabled ? '\n  disabled' : ''}
  onClick={() => handleCreateWorkspace()}
>
  ${loading ? 'Memproses...' : 'Buat Ruang Kerja'}
</OriasButton>`;

  return (
    <div className="space-y-10">
      {/* Interactive Playground */}
      <OriasCard as="div" interactive={false} className="overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E9ECF2] flex flex-wrap items-center justify-between gap-4 pr-12">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1429]">
              Konfigurator Tombol Kristal Kenyal
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">{selectedMeta.desc}</p>
          </div>
          <span className="font-mono text-xs text-[#5227CC] font-semibold tabular-nums">
            Klik teruji: {clickCount}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Preview Canvas */}
          <div className="lg:col-span-7 p-10 bg-[#F4F5F8] orias-draft-grid border-b lg:border-b-0 lg:border-r border-[#D4DBE6] flex flex-col items-center justify-center gap-6 min-h-[250px]">
            <OriasButton
              variant={variant}
              size={size}
              iconId={withIcon ? 'plus-chamfer' : undefined}
              loading={loading}
              disabled={disabled}
              data-testid="playground-arcane-btn"
              onClick={() => setClickCount((c) => c + 1)}
            >
              <span>{loading ? 'Memproses...' : 'Buat Ruang Kerja'}</span>
            </OriasButton>

            <p className="text-xs text-[#545A6E] text-center">
              Arahkan kursor untuk kilau kristal · Klik untuk merasakan pantulan kenyal &amp; percikan bintang
            </p>
          </div>

          {/* Controls */}
          <div className="lg:col-span-5 p-6 space-y-5 bg-white/80">
            <div>
              <p className="text-xs font-semibold text-[#1A1429] mb-2">Varian Warna</p>
              <div className="grid grid-cols-2 gap-1.5">
                {(Object.keys(VARIANT_META) as OriasButtonVariant[]).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`px-3 py-2 text-xs font-semibold border rounded-[9px] text-left transition-colors cursor-pointer ${
                      variant === v
                        ? 'bg-[#5227CC] text-white border-[#5227CC]'
                        : 'bg-[#F4F5F8] text-[#1A1429] border-[#D4DBE6] hover:border-[#93D2FF]'
                    }`}
                  >
                    {VARIANT_META[v].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1A1429] mb-2">Ukuran</p>
              <OriasTabs
                ariaLabel="Ukuran tombol"
                value={size}
                onChange={(next) => setSize(next)}
                fullWidth
                mono
                uppercase
                size="sm"
                tabs={[
                  { id: 'sm', label: 'sm' },
                  { id: 'md', label: 'md' },
                  { id: 'lg', label: 'lg' },
                ]}
              />
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#E9ECF2]">
              {[
                { label: 'Tampilkan Ikon', checked: withIcon, onChange: setWithIcon },
                { label: 'Status Memuat (Loading)', checked: loading, onChange: setLoading },
                { label: 'Nonaktif (Disabled)', checked: disabled, onChange: setDisabled },
              ].map((ctrl) => (
                <div
                  key={ctrl.label}
                  className="flex items-center justify-between gap-3 text-xs font-medium text-[#1A1429]"
                >
                  <span>{ctrl.label}</span>
                  <OriasToggle
                    checked={ctrl.checked}
                    onChange={ctrl.onChange}
                    ariaLabel={ctrl.label}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </OriasCard>

      {/* Complete Matrix + Icon Buttons */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Matriks Varian &amp; Tombol Ikon
        </h2>
        <OriasCard as="div" interactive={false} className="p-6 space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <OriasButton
              variant="primary"
              iconId="spark-prism"
              onClick={() => setClickCount((c) => c + 1)}
            >
              <span>Simpan Perubahan</span>
            </OriasButton>
            <OriasButton
              variant="ice"
              iconId="download"
              onClick={() => setClickCount((c) => c + 1)}
            >
              <span>Ekspor Data</span>
            </OriasButton>
            <OriasButton
              variant="citrine"
              iconId="plus-chamfer"
              onClick={() => setClickCount((c) => c + 1)}
            >
              <span>Tingkatkan Paket</span>
            </OriasButton>
            <OriasButton
              variant="outline"
              onClick={() => setClickCount((c) => c + 1)}
            >
              <span>Batalkan</span>
            </OriasButton>
          </div>

          <div className="pt-5 border-t border-[#E9ECF2] flex flex-wrap items-center gap-4">
            <span className="text-xs font-semibold text-[#545A6E] mr-1">
              Tombol Ikon Kristal (40×40px):
            </span>
            <OriasButton
              variant="outline"
              size="icon"
              iconId="sliders"
              aria-label="Pengaturan modul"
              onClick={() => setClickCount((c) => c + 1)}
            />
            <OriasButton
              variant="ice"
              size="icon"
              iconId="download"
              aria-label="Unduh laporan"
              onClick={() => setClickCount((c) => c + 1)}
            />
            <OriasButton
              variant="primary"
              size="icon"
              iconId="arrow-chamfer"
              aria-label="Buka tautan luar"
              onClick={() => setClickCount((c) => c + 1)}
            />
            <OriasButton
              variant="citrine"
              size="icon"
              iconId="spark-prism"
              aria-label="Aksi sorotan cepat"
              onClick={() => setClickCount((c) => c + 1)}
            />
          </div>
        </OriasCard>
      </section>

      {/* Dynamic Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Kode Komponen Aktif
        </h2>
        <CodeBlock
          tabs={[
            {
              id: 'style',
              label: 'Style Tombol',
              title: `OriasButton.css — Desain ${selectedMeta.label}`,
              code: buttonStyleSnippet,
            },
            {
              id: 'animasi',
              label: 'Animasi Tombol',
              title: 'OriasButton.css — Jelly Bounce & Percikan Bintang',
              code: buttonAnimSnippet,
            },
            {
              id: 'komponen',
              label: 'Komponen Tombol',
              title: 'OriasButton.tsx — Pemakaian Aktif',
              code: dynamicSnippet,
            },
          ]}
        />
      </section>
    </div>
  );
}
