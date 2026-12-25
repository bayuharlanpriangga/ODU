import { useState, type FormEvent } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasButton,
  OriasDropDown,
  OriasInput,
  useIconBursts,
} from '@orias/ui';
import { validateDemoForm, type DemoFormErrors } from '../../data/docShowcase';

const FORM_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Formulir',
    title: 'OriasForms.css — 3D Carved Crystal Well & Focus Prism',
    code: `/* Idle: Carved Crystal Well (Cekungan Kaca Optik Ungu-Perak) */
.orias-input-prism {
  border-radius: 14px;
  border: 1.5px solid transparent;
  caret-color: #6A3EE6;
  background-image:
    linear-gradient(180deg, #F6F4FF 0%, #FFFFFF 36%, #FAFBFD 100%),
    linear-gradient(135deg, #D8CEFA 0%, #CEDFF6 52%, #E5DEF8 100%);
  background-origin: padding-box, border-box;
  background-clip: padding-box, border-box;
  box-shadow:
    inset 0 2px 4px -1px rgba(82, 39, 204, 0.085),
    inset 0 -1.5px 0 rgba(255, 255, 255, 0.98),
    0 2.5px 0 0 rgba(203, 194, 240, 0.56);
}

/* Focus: Elevated 3D Prism Bevel */
.orias-input-prism:focus {
  outline: none;
  transform: translateY(-1.5px);
  background-image:
    linear-gradient(180deg, #FFFFFF 0%, #FDFCFF 54%, #F8FBFF 100%),
    linear-gradient(108deg, #6A3EE6 0%, #49A6F2 48%, #93D2FF 72%, #FFD426 100%);
  box-shadow:
    0 4px 0 -0.5px rgba(147, 198, 252, 0.72),
    0 0 0 4px rgba(147, 210, 255, 0.24),
    0 14px 26px -12px rgba(82, 39, 204, 0.3);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Formulir',
    title: 'OriasForms.css — Optical Sheen, Typing Twinkle & Error Shake',
    code: `/* Kilau Kaca Optik Sekali Sapu saat Fokus */
.orias-input-wrap:focus-within .orias-input-sheen::after {
  animation: orias-input-sheen-glide 680ms cubic-bezier(0.22, 1, 0.36, 1) 1;
}

/* Bintang Sudut Berdenyut Halus Tiap Karakter Diketik */
.orias-star-typing-twinkle {
  animation: orias-star-typing-twinkle 260ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

/* Getaran Pegas Ringan saat Validasi Error */
.orias-input-shake {
  animation: orias-input-error-shake 340ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Formulir',
    title: 'OriasInput.tsx — Pemakaian React + Tailwind',
    code: `import { OriasInput, OriasDropDown } from '@orias/ui';

<OriasInput
  label="Nama Ruang Kerja"
  required
  size="md"
  clearable
  value={projectName}
  onChange={(e) => setProjectName(e.target.value)}
  onClear={() => setProjectName('')}
  status={projectName.trim().length >= 3 ? 'success' : 'default'}
  placeholder="Contoh: Inti Layanan SaaS"
/>

<OriasInput
  label="Kolom Pencarian Cepat"
  type="search"
  size="md"
  iconId="search"
  clearable
  placeholder="Cari kunci atau layanan..."
/>`,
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Input() {
  const [projectName, setProjectName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Aplikasi SaaS');
  const [searchFilter, setSearchFilter] = useState('');
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const { bursts, triggerBurst } = useIconBursts();

  const isNameValid = projectName.trim().length >= 3 && !errors.projectName;
  const isEmailValid = EMAIL_PATTERN.test(email.trim()) && !errors.email;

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
      `Konfigurasi "${projectName.trim()}" (${scope}) tersimpan.`
    );
  };

  return (
    <div className="space-y-10">
      {/* Complete Interactive Form Playground */}
      <section className="orias-card-prism">
        <div className="px-6 py-4 border-b border-[#E5EAF5] flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            Formulir &amp; Validasi
          </h2>
          <span aria-hidden="true" className="inline-flex shrink-0">
            <CitrineStar size={12} />
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <OriasInput
              id="form-workspace-name"
              label="Nama Ruang Kerja"
              required
              size="md"
              clearable
              value={projectName}
              onChange={(e) => {
                setProjectName(e.target.value);
                if (errors.projectName) setErrors((p) => ({ ...p, projectName: undefined }));
              }}
              onClear={() => {
                setProjectName('');
                if (errors.projectName) setErrors((p) => ({ ...p, projectName: undefined }));
              }}
              status={isNameValid ? 'success' : 'default'}
              error={errors.projectName}
              placeholder="Contoh: Inti Layanan SaaS"
            />

            <OriasInput
              id="form-admin-email"
              type="email"
              label="Email Administrator"
              required
              size="md"
              clearable
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
              }}
              onClear={() => {
                setEmail('');
                if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
              }}
              status={isEmailValid ? 'success' : 'default'}
              error={errors.email}
              placeholder="admin@perusahaan.id"
            />

            <OriasDropDown
              id="form-scope-select"
              label="Jenis Produk"
              size="md"
              value={scope}
              onChange={setScope}
              ariaLabel="Jenis Produk"
              options={[
                { value: 'Aplikasi SaaS', label: 'Aplikasi SaaS' },
                { value: 'Dasbor Analitik', label: 'Dasbor Analitik' },
                { value: 'Portal Dokumentasi', label: 'Portal Dokumentasi' },
              ]}
            />

            <OriasInput
              id="form-search-sample"
              type="search"
              label="Kolom Pencarian Cepat"
              size="md"
              iconId="search"
              clearable
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              onClear={() => setSearchFilter('')}
              placeholder="Cari kunci atau layanan..."
            />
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
