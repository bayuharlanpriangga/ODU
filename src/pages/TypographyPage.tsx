import { useState } from 'react';
import { OriasButton, OriasTabs, TYPE_SCALE } from '@orias/ui';

const DEFAULT_SAMPLE =
  'Arsitektur Komponen Antarmuka SaaS yang Jernih & Konsisten';

export function TypographyPage() {
  const [customText, setCustomText] = useState(DEFAULT_SAMPLE);
  const [selectedScaleId, setSelectedScaleId] = useState<string>('display');
  const [trackingMode, setTrackingMode] = useState<'tight' | 'normal' | 'airy'>('tight');

  const activeToken =
    TYPE_SCALE.find((item) => item.id === selectedScaleId) ?? TYPE_SCALE[0];

  const trackingClass =
    trackingMode === 'tight'
      ? 'tracking-[-0.03em]'
      : trackingMode === 'normal'
      ? 'tracking-normal'
      : 'tracking-[0.02em]';

  return (
    <div className="space-y-10">

      {/* Interactive Specimen Playground */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-4 bg-white border border-[#D4DBE6] p-5 orias-bezel flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="type-tester-input"
                  className="text-xs font-semibold text-[#1A1429]"
                >
                  Teks Pengujian Langsung
                </label>
                <OriasButton
                  variant="outline"
                  size="sm"
                  iconId="reset"
                  onClick={() => {
                    setCustomText(DEFAULT_SAMPLE);
                    setSelectedScaleId('display');
                    setTrackingMode('tight');
                  }}
                  aria-label="Atur ulang teks uji tipografi"
                  className="!h-7 !px-2.5 text-[11px]"
                >
                  Reset
                </OriasButton>
              </div>
              <textarea
                id="type-tester-input"
                rows={3}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="w-full px-3 py-2 bg-[#F4F5F8] border border-[#D4DBE6] text-sm text-[#1A1429] focus:border-[#5227CC] focus:bg-white outline-none resize-none"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1A1429] mb-2">
                Pilih Tingkat Skala
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {TYPE_SCALE.map((token) => (
                  <button
                    key={token.id}
                    type="button"
                    onClick={() => setSelectedScaleId(token.id)}
                    className={`px-3 py-2 rounded-[10px] text-left text-xs font-semibold border transition-all duration-150 truncate cursor-pointer ${
                      token.id === selectedScaleId
                        ? 'bg-[#5227CC] text-white border-[#5227CC] shadow-[0_2px_0_#31128A]'
                        : 'bg-[#F4F5F8] text-[#1A1429] border-[#D4DBE6] hover:bg-[#E5F4FF] hover:border-[#93D2FF]'
                    }`}
                  >
                    {token.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1A1429] mb-2">
                Kerapatan Huruf
              </p>
              <OriasTabs
                ariaLabel="Kerapatan huruf"
                value={trackingMode}
                onChange={(next) => setTrackingMode(next)}
                fullWidth
                size="sm"
                tabs={[
                  { id: 'tight', label: 'Rapat' },
                  { id: 'normal', label: 'Normal' },
                  { id: 'airy', label: 'Lega' },
                ]}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#E9ECF2] grid grid-cols-2 gap-3 font-mono text-xs tabular-nums">
            <div>
              <span className="text-[#545A6E] block">Ukuran</span>
              <span className="text-[#1A1429] font-medium">{activeToken.sizeLabel}</span>
            </div>
            <div>
              <span className="text-[#545A6E] block">Line Height</span>
              <span className="text-[#1A1429] font-medium">{activeToken.lineHeight}</span>
            </div>
            <div>
              <span className="text-[#545A6E] block">Ketebalan</span>
              <span className="text-[#1A1429] font-medium">{activeToken.weight}</span>
            </div>
            <div>
              <span className="text-[#545A6E] block">Font</span>
              <span className="text-[#5227CC] font-medium truncate block">
                {activeToken.fontName}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 orias-card-prism orias-draft-grid p-6 sm:p-9 flex flex-col justify-between relative">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#545A6E] pb-4 border-b border-[#D4DBE6]">
            <span className="font-semibold text-[#1A1429]">Kanvas Spesimen</span>
            <span className="font-mono tabular-nums">
              {activeToken.fontName} · {activeToken.sizeLabel}
            </span>
          </div>

          <div className="my-auto py-8">
            <p
              className={`${activeToken.className} ${trackingClass} text-[#1A1429] [text-wrap:balance] break-words`}
              data-testid="live-type-specimen"
            >
              {customText.trim() || activeToken.sampleText}
            </p>
          </div>

          <div className="pt-4 border-t border-[#D4DBE6] flex flex-wrap items-center justify-between gap-3 text-xs text-[#545A6E]">
            <span>Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz</span>
            <span className="font-mono tabular-nums text-[#1A1429]">0123456789</span>
          </div>
        </div>
      </section>

      {/* Reference Scale Table */}
      <section>
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Skala Lengkap
        </h2>
        <div className="mt-4 bg-white border border-[#D4DBE6] divide-y divide-[#E9ECF2] orias-bezel">
          {TYPE_SCALE.map((item) => (
            <div
              key={item.id}
              className="px-5 py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline hover:bg-[#F4F5F8]/70 transition-colors"
            >
              <div className="md:col-span-3">
                <p className="text-sm font-semibold text-[#1A1429]">{item.label}</p>
                <p className="font-mono text-xs text-[#545A6E] tabular-nums mt-0.5">
                  {item.fontName} · {item.sizeLabel}
                </p>
              </div>
              <div className="md:col-span-7">
                <p className={`${item.className} text-[#1A1429]`}>{item.sampleText}</p>
              </div>
              <div className="md:col-span-2 md:text-right font-mono text-xs text-[#545A6E] tabular-nums">
                {item.weight}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
