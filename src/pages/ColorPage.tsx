import { useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import {
  ALL_COLOR_TOKENS,
  COLOR_FAMILIES,
  OriasAnimatedIcon,
  OriasButton,
  OriasDropDown,
  getWcagRating,
  useIconBursts,
  type ColorToken,
} from '@orias/ui';
import { SCROLLBAR_CSS_SNIPPET } from '../data/docShowcase';

const SEMANTIC_ROLES = [
  {
    role: 'Kanvas Aplikasi',
    token: '--color-silver-canvas',
    hex: '#F4F5F8',
    usage: 'Latar utama workspace SaaS dan area luar panel',
  },
  {
    role: 'Permukaan Kontainer',
    token: '--color-silver-surface',
    hex: '#FFFFFF',
    usage: 'Kartu data, sidebar navigasi, tabel, modal',
  },
  {
    role: 'Aksi Utama (CTA)',
    token: '--color-amethyst-core',
    hex: '#5227CC',
    usage: 'Tombol simpan/kirim utama, tab terpilih, fokus keyboard',
  },
  {
    role: 'Struktur & Fokus Sekunder',
    token: '--color-ice-frost',
    hex: '#E5F4FF',
    usage: 'Menu sidebar aktif, tombol sekunder, ring fokus input (#93D2FF)',
  },
  {
    role: 'Penanda Presisi & Sorotan',
    token: '--color-citrine-bright',
    hex: '#FFD426',
    usage: 'Takik chamfer primer, sorotan status aktif, tombol highlight',
  },
];

export function ColorPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [fgTokenId, setFgTokenId] = useState<string>('amethyst-ink');
  const [bgTokenId, setBgTokenId] = useState<string>('silver-canvas');
  const { bursts, triggerBurst } = useIconBursts();

  const fgToken =
    ALL_COLOR_TOKENS.find((t) => t.id === fgTokenId) ?? ALL_COLOR_TOKENS[0];
  const bgToken =
    ALL_COLOR_TOKENS.find((t) => t.id === bgTokenId) ?? ALL_COLOR_TOKENS[1];

  const contrast = getWcagRating(fgToken.hex, bgToken.hex);

  const handleCopyColor = async (token: ColorToken) => {
    try {
      await navigator.clipboard.writeText(token.hex);
    } catch {
      // Visual fallback
    }
    triggerBurst(`swatch-${token.id}`);
    setCopiedId(token.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === token.id ? null : current));
    }, 1800);
  };

  const handleSwapColors = () => {
    triggerBurst('swap-colors');
    setFgTokenId(bgTokenId);
    setBgTokenId(fgTokenId);
  };

  return (
    <div className="space-y-10">

      {/* Proportion Bar */}
      <section className="bg-white border border-[#D4DBE6] p-5 orias-bezel">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#545A6E] mb-3">
          <span className="font-semibold text-[#1A1429]">
            Alokasi Proporsi Warna di Antarmuka SaaS
          </span>
          <span className="font-mono tabular-nums">
            60% Putih Perak · 30% Biru Ice · 7% Ungu Royal · 3% Kuning Cerah
          </span>
        </div>
        <div className="h-4 w-full flex overflow-hidden border border-[#D4DBE6]">
          <div className="w-[60%] bg-[#F4F5F8] border-r border-[#D4DBE6]" title="Putih Perak 60%" />
          <div className="w-[30%] bg-[#93D2FF] border-r border-[#49A6F2]" title="Biru Ice 30%" />
          <div className="w-[7%] bg-[#5227CC]" title="Ungu Royal 7%" />
          <div className="w-[3%] bg-[#FFD426]" title="Kuning Cerah 3%" />
        </div>
      </section>

      {/* 4x4 Color Families */}
      <section className="space-y-9">
        {COLOR_FAMILIES.map((family) => (
          <div key={family.id} className="space-y-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-display text-xl font-bold text-[#1A1429]">
                  {family.title}
                </h2>
                <span className="text-xs font-medium text-[#545A6E]">
                  · {family.allocation}
                </span>
              </div>
              <p className="text-xs text-[#545A6E] max-w-xl">{family.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {family.tokens.map((token) => {
                const isCopied = copiedId === token.id;
                const isLightSwatch = [
                  '#F4F5F8',
                  '#FFFFFF',
                  '#E9ECF2',
                  '#D4DBE6',
                  '#E5F4FF',
                  '#93D2FF',
                  '#EFEAFE',
                  '#FFD426',
                  '#E5B800',
                  '#FFE678',
                  '#FFF8D4',
                ].includes(token.hex);

                return (
                  <button
                    key={token.id}
                    type="button"
                    onClick={() => handleCopyColor(token)}
                    aria-label={`Salin warna ${token.name} ${token.hex}`}
                    className="group text-left bg-white border border-[#D4DBE6] hover:border-[#5227CC] transition-colors orias-bezel flex flex-col cursor-pointer"
                  >
                    <div
                      className="h-20 w-full p-3 flex items-start justify-between border-b border-[#E9ECF2]"
                      style={{ backgroundColor: token.hex }}
                    >
                      <span
                        className={`font-mono text-[11px] font-medium tabular-nums ${
                          isLightSwatch ? 'text-[#1A1429]' : 'text-white'
                        }`}
                      >
                        {token.hex}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
                          isLightSwatch ? 'text-[#1A1429]' : 'text-white'
                        }`}
                      >
                        <OriasAnimatedIcon
                          iconId={isCopied ? 'check-bezel' : 'copy'}
                          size={14}
                          variant={isLightSwatch ? 'mono' : 'inverse'}
                          burstKey={bursts[`swatch-${token.id}`] ?? 0}
                          compact
                        />
                        {isCopied && <span>Tersalin</span>}
                      </span>
                    </div>
                    <div className="p-3.5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-sm font-semibold text-[#1A1429]">{token.name}</p>
                        <p className="text-xs text-[#5227CC] font-medium mt-0.5">{token.role}</p>
                      </div>
                      <p className="mt-2 font-mono text-[11px] text-[#545A6E] truncate">
                        {token.cssVar}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Semantic Mapping Reference Table */}
      <section>
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Pemetaan Peran Semantik UI
        </h2>
        <div className="mt-4 bg-white border border-[#D4DBE6] overflow-x-auto orias-bezel">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F4F5F8] border-b border-[#D4DBE6] text-xs font-semibold text-[#545A6E]">
                <th className="py-3 px-4">Peran Antarmuka</th>
                <th className="py-3 px-4">Token CSS</th>
                <th className="py-3 px-4">Contoh</th>
                <th className="py-3 px-4">Penggunaan Standar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9ECF2]">
              {SEMANTIC_ROLES.map((row) => (
                <tr key={row.role} className="hover:bg-[#F4F5F8]/60">
                  <td className="py-3 px-4 font-semibold text-[#1A1429] whitespace-nowrap">
                    {row.role}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-[#5227CC] whitespace-nowrap">
                    {row.token}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#1A1429]">
                      <span
                        className="w-4 h-4 border border-[#D4DBE6] inline-block"
                        style={{ backgroundColor: row.hex }}
                      />
                      {row.hex}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#545A6E]">{row.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Live WCAG Contrast Checker */}
      <section className="orias-card-prism p-6 sm:p-7 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 min-w-0">
            <p className="text-xs font-semibold text-[#5227CC]">
              Alat Uji Kontras WCAG 2.1
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#1A1429]">
              Simulasi Pasangan Teks &amp; Latar
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-3 items-end">
              <div className="min-w-0">
                <label
                  htmlFor="contrast-fg"
                  className="block text-xs font-semibold text-[#1A1429] mb-1.5"
                >
                  Warna Teks
                </label>
                <OriasDropDown
                  id="contrast-fg"
                  value={fgTokenId}
                  onChange={setFgTokenId}
                  ariaLabel="Warna Teks"
                  size="sm"
                  options={ALL_COLOR_TOKENS.map((token) => ({
                    value: token.id,
                    label: `${token.name} (${token.hex})`,
                    swatch: token.hex,
                  }))}
                />
              </div>

              <div className="flex justify-start sm:justify-center lg:justify-start xl:justify-center">
                <OriasButton
                  variant="ice"
                  size="md"
                  iconId="swap"
                  onClick={handleSwapColors}
                  aria-label="Tukar warna teks dan latar"
                  className="!px-4 shrink-0"
                >
                  Tukar
                </OriasButton>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="contrast-bg"
                  className="block text-xs font-semibold text-[#1A1429] mb-1.5"
                >
                  Warna Latar
                </label>
                <OriasDropDown
                  id="contrast-bg"
                  value={bgTokenId}
                  onChange={setBgTokenId}
                  ariaLabel="Warna Latar"
                  size="sm"
                  options={ALL_COLOR_TOKENS.map((token) => ({
                    value: token.id,
                    label: `${token.name} (${token.hex})`,
                    swatch: token.hex,
                  }))}
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#545A6E]">Preset cepat:</span>
              <OriasButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setFgTokenId('amethyst-core');
                  setBgTokenId('silver-surface');
                }}
                className="!h-8 !px-3 text-xs"
              >
                Ungu di Porselen
              </OriasButton>
              <OriasButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setFgTokenId('amethyst-ink');
                  setBgTokenId('citrine-bright');
                }}
                className="!h-8 !px-3 text-xs"
              >
                Tinta di Kuning Sitrin
              </OriasButton>
              <OriasButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setFgTokenId('ice-cobalt');
                  setBgTokenId('ice-frost');
                }}
                className="!h-8 !px-3 text-xs"
              >
                Kobalt di Embun Ice
              </OriasButton>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <div
              className="border border-[#D4DBE6] p-5"
              style={{ backgroundColor: bgToken.hex, color: fgToken.hex }}
              data-testid="contrast-preview-box"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-xs opacity-85">
                  {fgToken.hex} / {bgToken.hex}
                </span>
                <span
                  className="font-display text-2xl font-bold tabular-nums"
                  data-testid="contrast-ratio-value"
                >
                  {contrast.ratio.toFixed(2)} : 1
                </span>
              </div>
              <p className="mt-3 font-display text-lg font-bold">
                Pratinjau Keterbacaan UI
              </p>
              <p className="mt-1.5 text-xs leading-relaxed opacity-90">
                Memastikan label, tombol, dan angka tabel mudah dipindai pada layar terang.
              </p>
            </div>
            <div
              className={`mt-2.5 px-3.5 py-2.5 border flex items-center justify-between gap-2 text-xs font-semibold ${
                contrast.passesNormalText
                  ? 'bg-[#E5F4FF] border-[#93D2FF] text-[#0A549E]'
                  : contrast.passesLargeText
                  ? 'bg-[#FFF8D4] border-[#E5B800] text-[#1A1429]'
                  : 'bg-[#FDECEF] border-[#F0A8B6] text-[#8E1932]'
              }`}
              data-testid="contrast-status-banner"
            >
              <span className="inline-flex items-center gap-2">
                <OriasAnimatedIcon
                  iconId={contrast.passesNormalText ? 'check-bezel' : 'alert-chamfer'}
                  size={16}
                  variant={contrast.passesNormalText ? 'duotone-ice' : 'citrine-accent'}
                  compact
                />
                <span>{contrast.label}</span>
              </span>
              <span className="font-mono">{contrast.level}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Gradient Scrollbar Specimen */}
      <section className="bg-white border border-[#D4DBE6] p-6 sm:p-7 orias-bezel space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#5227CC]">
              Aksen Navigasi Gulir
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#1A1429]">
              Gaya Scrollbar Gradien Palet
            </h2>
          </div>
          <span className="font-mono text-xs text-[#545A6E]">
            #5227CC → #49A6F2 → #93D2FF → #FFD426 · Rel #E9ECF2
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <p className="text-xs font-semibold text-[#1A1429] mb-2">
              Pratinjau Langsung (Gulir vertikal di bawah)
            </p>
            <div
              tabIndex={0}
              aria-label="Area pratinjau scrollbar gradien Orias"
              data-testid="scrollbar-preview-box"
              className="h-[304px] overflow-y-scroll bg-[#F4F5F8] border border-[#D4DBE6] p-4 space-y-2.5"
            >
              {ALL_COLOR_TOKENS.map((token, idx) => (
                <div
                  key={token.id}
                  className="bg-white border border-[#D4DBE6] px-3 py-2 flex items-center justify-between gap-3"
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-[11px] text-[#545A6E] tabular-nums w-5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="w-3.5 h-3.5 border border-[#D4DBE6] shrink-0"
                      style={{ backgroundColor: token.hex }}
                    />
                    <span className="text-xs font-semibold text-[#1A1429] truncate">
                      {token.name}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-[#5227CC] shrink-0">
                    {token.hex}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <p className="text-xs font-semibold text-[#1A1429] mb-2">
              Implementasi CSS Global
            </p>
            <CodeBlock title="CSS Scrollbar Gradien Orias" code={SCROLLBAR_CSS_SNIPPET} />
          </div>
        </div>
      </section>
    </div>
  );
}
