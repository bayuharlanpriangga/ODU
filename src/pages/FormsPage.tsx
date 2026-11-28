import { useState, type FormEvent } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasButton,
  OriasDropDown,
  OriasToggle,
  useIconBursts,
  validateDemoForm,
  type DemoFormErrors,
} from '@orias/ui';

const FORM_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Formulir',
    title: 'OriasForms.css — Input Prisma 4 Warna, Radio & Toggle',
    code: `/* Input Prisma: Border Gradien 4 Warna saat Fokus */
.orias-input-prism {
  border-radius: 13px;
  border: 1.5px solid #D4DBE6;
  background: linear-gradient(180deg, #FFFFFF 0%, #F9FBFF 100%);
}

.orias-input-prism:focus {
  outline: none;
  border: 1.5px solid transparent;
  background:
    linear-gradient(180deg, #FFFFFF 0%, #FCFDFF 100%) padding-box,
    linear-gradient(110deg, #5227CC 0%, #49A6F2 48%, #93D2FF 72%, #FFD426 100%) border-box;
  box-shadow: 0 0 0 3.5px rgba(147, 210, 255, 0.36);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Formulir',
    title: 'OriasForms.css — Animasi Fokus Bintang & Toggle On/Off',
    code: `/* Bintang Sudut Muncul Membal saat Kolom Input Aktif */
.orias-input-wrap:focus-within .orias-input-focus-star {
  opacity: 1;
  transform: scale(1) rotate(0deg);
  transition: transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 180ms ease;
}

/* Sakelar OriasToggle: Knob Kenyal + Transisi Bintang On / Bulan Off */
@keyframes orias-toggle-knob-pop {
  0%   { transform: scale(1); }
  45%  { transform: scale(1.18, 0.88); }
  100% { transform: scale(1); }
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Formulir',
    title: 'OriasInput.tsx — Pemakaian React + Tailwind',
    code: `<label className="block text-xs font-semibold text-[#1A1429]">
  Nama Ruang Kerja
  <div className="orias-input-wrap relative mt-1.5">
    <input
      type="text"
      placeholder="Contoh: Analitik Produksi"
      className="orias-input-prism w-full h-11 px-3.5 text-sm text-[#1A1429]"
    />
  </div>
</label>`,
  },
] as const;

function CitrineStar({ size = 10 }: { size?: number }) {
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

export function FormsPage() {
  const [projectName, setProjectName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Aplikasi SaaS');
  const [searchFilter, setSearchFilter] = useState('');
  const [autoSync, setAutoSync] = useState(true);
  const [strictAudit, setStrictAudit] = useState(false);
  const [region, setRegion] = useState<'id' | 'sg' | 'eu'>('id');
  const [regionTick, setRegionTick] = useState(0);
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const { bursts, triggerBurst } = useIconBursts();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateDemoForm({ projectName, email, scope });
    if (!res.isValid) {
      setErrors(res.errors);
      setSavedNotice(null);
      return;
    }
    setErrors({});
    triggerBurst('form-saved');
    setSavedNotice(
      `Konfigurasi "${projectName.trim()}" (${scope}, wilayah ${region.toUpperCase()}) tersimpan.`
    );
  };

  return (
    <div className="space-y-10">
      {/* Complete Interactive Form Playground */}
      <section className="orias-card-prism">
        <div className="px-6 py-4 border-b border-[#E5EAF5] flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            Formulir Konfigurasi Interaktif (Uji Validasi Kosong &amp; Isi)
          </h2>
          <span aria-hidden="true" className="inline-flex shrink-0">
            <CitrineStar size={12} />
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="form-workspace-name"
                className="block text-xs font-semibold text-[#1A1429]"
              >
                Nama Ruang Kerja *
              </label>
              <div className="orias-input-wrap relative mt-1.5">
                <input
                  id="form-workspace-name"
                  type="text"
                  value={projectName}
                  onChange={(e) => {
                    setProjectName(e.target.value);
                    if (errors.projectName) setErrors((p) => ({ ...p, projectName: undefined }));
                  }}
                  placeholder="Contoh: Inti Layanan SaaS"
                  aria-invalid={Boolean(errors.projectName)}
                  className={`orias-input-prism w-full h-11 px-3.5 text-sm text-[#1A1429] placeholder:text-[#8A91A6] ${
                    errors.projectName ? 'orias-input-prism-error' : ''
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.5)]"
                >
                  <CitrineStar size={12} />
                </span>
              </div>
              {errors.projectName && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#8E1932]">
                  {errors.projectName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="form-admin-email"
                className="block text-xs font-semibold text-[#1A1429]"
              >
                Email Administrator *
              </label>
              <div className="orias-input-wrap relative mt-1.5">
                <input
                  id="form-admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="admin@perusahaan.id"
                  aria-invalid={Boolean(errors.email)}
                  className={`orias-input-prism w-full h-11 px-3.5 text-sm text-[#1A1429] placeholder:text-[#8A91A6] ${
                    errors.email ? 'orias-input-prism-error' : ''
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.5)]"
                >
                  <CitrineStar size={12} />
                </span>
              </div>
              {errors.email && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#8E1932]">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="form-scope-select"
                className="block text-xs font-semibold text-[#1A1429]"
              >
                Jenis Produk
              </label>
              <div className="mt-1.5">
                <OriasDropDown
                  id="form-scope-select"
                  value={scope}
                  onChange={setScope}
                  ariaLabel="Jenis Produk"
                  options={[
                    { value: 'Aplikasi SaaS', label: 'Aplikasi SaaS' },
                    { value: 'Dasbor Analitik', label: 'Dasbor Analitik' },
                    { value: 'Portal Dokumentasi', label: 'Portal Dokumentasi' },
                  ]}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="form-search-sample"
                className="block text-xs font-semibold text-[#1A1429]"
              >
                Kolom Pencarian Cepat
              </label>
              <div className="orias-input-wrap relative mt-1.5">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none inline-flex z-10">
                  <OriasAnimatedIcon iconId="search" size={16} variant="duotone-ice" compact />
                </span>
                <input
                  id="form-search-sample"
                  type="search"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Cari kunci atau layanan..."
                  className="orias-input-prism w-full h-11 pl-10 pr-3.5 text-sm text-[#1A1429] placeholder:text-[#8A91A6]"
                />
                <span
                  aria-hidden="true"
                  className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.5)]"
                >
                  <CitrineStar size={12} />
                </span>
              </div>
            </div>
          </div>

          {/* Radio Group + Switches */}
          <div className="pt-5 border-t border-[#E5EAF5] grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <fieldset>
              <legend className="text-xs font-semibold text-[#1A1429] mb-3">
                Wilayah Server Utama (Radio)
              </legend>
              <div className="grid grid-cols-3 gap-2.5">
                {(
                  [
                    { id: 'id', label: 'Jakarta' },
                    { id: 'sg', label: 'Singapura' },
                    { id: 'eu', label: 'Frankfurt' },
                  ] as const
                ).map((opt) => {
                  const isSelected = region === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`orias-radio-card px-3 py-3 text-xs font-semibold flex items-center gap-2.5 cursor-pointer select-none ${
                        isSelected
                          ? 'orias-radio-card-active text-[#1A1429]'
                          : 'text-[#545A6E] hover:text-[#1A1429]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="server-region"
                        value={opt.id}
                        checked={isSelected}
                        onChange={() => {
                          setRegion(opt.id);
                          setRegionTick((t) => t + 1);
                        }}
                        className="sr-only"
                      />

                      {/* Custom Magical Crystal Radio Orb */}
                      <span
                        aria-hidden="true"
                        className={`relative inline-flex w-5 h-5 items-center justify-center rounded-full shrink-0 transition-all duration-200 ${
                          isSelected
                            ? 'border border-white/60 shadow-[0_2px_8px_rgba(82,39,204,0.42)]'
                            : 'border-[1.75px] border-[#C4CEE0] bg-white shadow-[inset_0_1.5px_3px_rgba(26,20,41,0.08)]'
                        }`}
                        style={
                          isSelected
                            ? {
                                background:
                                  'linear-gradient(135deg, #5227CC 0%, #49A6F2 100%)',
                              }
                            : undefined
                        }
                      >
                        {isSelected && regionTick > 0 && (
                          <span
                            key={`halo-${opt.id}-${regionTick}`}
                            className="orias-radio-halo pointer-events-none absolute inset-0 rounded-full border-2 border-[#49A6F2] bg-[#E5F4FF]/45"
                          />
                        )}
                        {isSelected ? (
                          <span
                            key={`orb-${opt.id}-${regionTick}`}
                            className="orias-radio-orb-pop inline-flex items-center justify-center"
                          >
                            <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                              <path
                                d="M8 0.8L9.9 6.1L15.2 8L9.9 9.9L8 15.2L6.1 9.9L0.8 8L6.1 6.1L8 0.8Z"
                                fill="#FFD426"
                              />
                            </svg>
                          </span>
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4DBE6] transition-transform duration-200 group-hover:scale-110" />
                        )}
                      </span>

                      <span className="truncate">{opt.label}</span>

                      {/* Twinkling Corner Citrine Star on Selected Radio */}
                      {isSelected && (
                        <span
                          key={`rstar-${opt.id}-${regionTick}`}
                          aria-hidden="true"
                          className="orias-nav-star-land pointer-events-none absolute -top-1 -right-1 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.45)]"
                        >
                          <CitrineStar size={10} />
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#1A1429]">
                Sakelar Pengaturan (Sakelar Bintang Prisma)
              </p>

              <div className="flex items-center justify-between gap-4 rounded-[13px] px-3.5 py-2.5 bg-[#F8FAFF] border border-[#E4EAF5]">
                <span className="text-xs font-medium text-[#1A1429]">
                  Sinkronisasi Token Otomatis
                </span>
                <OriasToggle
                  checked={autoSync}
                  onChange={setAutoSync}
                  ariaLabel="Sinkronisasi Token Otomatis"
                />
              </div>

              <div className="flex items-center justify-between gap-4 rounded-[13px] px-3.5 py-2.5 bg-[#F8FAFF] border border-[#E4EAF5]">
                <span className="text-xs font-medium text-[#1A1429]">
                  Aktifkan Audit Akses Ketat
                </span>
                <OriasToggle
                  checked={strictAudit}
                  onChange={setStrictAudit}
                  ariaLabel="Aktifkan Audit Akses Ketat"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E5EAF5] flex flex-wrap items-center justify-between gap-4">
            <OriasButton
              type="submit"
              variant="primary"
              size="md"
              iconId="check-bezel"
            >
              Simpan Konfigurasi
            </OriasButton>

            {savedNotice && (
              <p
                role="status"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A549E]"
              >
                <OriasAnimatedIcon
                  iconId="check-bezel"
                  size={16}
                  variant="duotone-ice"
                  burstKey={bursts['form-saved'] ?? 0}
                  compact
                />
                <span>{savedNotice}</span>
              </p>
            )}
          </div>
        </form>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Cuplikan Kode Input
        </h2>
        <CodeBlock tabs={FORM_CODE_TABS} />
      </section>
    </div>
  );
}
