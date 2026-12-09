import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAiProviderLogo,
  OriasCombobox,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasComboboxOption,
  type OriasScaleSize,
} from '@orias/ui';

const SPELL_ICON_OPTIONS: readonly OriasComboboxOption[] = [
  {
    value: 'archmage',
    label: 'Archmage Prism',
    description: 'Mantra inti & fokus mendalam',
    iconId: 'wand',
    badge: 'Utama',
  },
  {
    value: 'crystal',
    label: 'Crystal Shield',
    description: 'Perlindungan & audit akses',
    iconId: 'shield',
    badge: 'Aman',
  },
  {
    value: 'starlight',
    label: 'Starlight Spark',
    description: 'Kilau interaksi & animasi 60fps',
    iconId: 'spark-prism',
    badge: 'Cahaya',
  },
  {
    value: 'atlas',
    label: 'Celestial Atlas',
    description: 'Peta navigasi & struktur global',
    iconId: 'globe',
    badge: 'Peta',
  },
  {
    value: 'swatch-only',
    label: 'Aksen Warna',
    description: 'Tetap mendukung swatch warna bila perlu',
    swatch: '#FFD426',
  },
  {
    value: 'plain',
    label: 'Teks Polos Tanpa Ikon',
    description: 'Tanpa titik warna atau ikon',
  },
];

const PROVIDER_LOGO_OPTIONS: readonly OriasComboboxOption[] = [
  {
    value: 'gemini',
    label: 'Google Gemini',
    icon: <OriasAiProviderLogo providerId="gemini" size={16} />,
  },
  {
    value: 'openai',
    label: 'OpenAI',
    icon: <OriasAiProviderLogo providerId="openai" size={16} />,
  },
  {
    value: 'anthropic',
    label: 'Anthropic Claude',
    icon: <OriasAiProviderLogo providerId="anthropic" size={16} />,
  },
  {
    value: 'groq',
    label: 'Groq LPU',
    icon: <OriasAiProviderLogo providerId="groq" size={16} />,
  },
  {
    value: 'deepseek',
    label: 'DeepSeek',
    icon: <OriasAiProviderLogo providerId="deepseek" size={16} />,
  },
  {
    value: 'openrouter',
    label: 'OpenRouter',
    icon: <OriasAiProviderLogo providerId="openrouter" size={16} />,
  },
];

const COMBOBOX_CODE_TABS = [
  {
    id: 'single',
    label: 'Ikon, Logo, Swatch, atau Polos',
    title: 'OriasCombobox — Fleksibel dengan icon, iconId, logoSrc, swatch, atau polos',
    code: `import { useState } from 'react';
import { OriasCombobox } from '@bayuharlanpriangga/orias-ui';

export function FlexibleCombobox() {
  const [selected, setSelected] = useState('archmage');

  return (
    <OriasCombobox
      label="Pilih Gaya & Visual Bebas"
      value={selected}
      onChange={(next) => setSelected(String(next))}
      options={[
        // 1. Ikon bawaan Orias (iconId)
        { value: 'archmage', label: 'Archmage Prism', iconId: 'wand', badge: 'Utama' },
        // 2. Logo/JSX kustom (icon)
        { value: 'custom', label: 'Logo Kustom', icon: <MyBrandLogo /> },
        // 3. URL gambar/logo (logoSrc)
        { value: 'img', label: 'Gambar Logo', logoSrc: '/logo.png' },
        // 4. Titik warna opsional (swatch) atau polos tanpa keduanya
        { value: 'plain', label: 'Teks Polos Tanpa Ikon' },
      ]}
    />
  );
}`,
  },
  {
    id: 'multi',
    label: 'Multi-Select Logo + Creatable',
    title: 'OriasCombobox — Pilih Banyak dengan Logo di dalam Chip',
    code: `import { useState } from 'react';
import { OriasAiProviderLogo, OriasCombobox } from '@bayuharlanpriangga/orias-ui';

export function ProviderMultiSelect() {
  const [picked, setPicked] = useState<string[]>(['gemini', 'openai']);

  return (
    <OriasCombobox
      multiple
      creatable
      maxSelected={4}
      label="Integrasi Provider AI"
      value={picked}
      onChange={(next) => setPicked(Array.isArray(next) ? next : [])}
      options={[
        { value: 'gemini', label: 'Google Gemini', icon: <OriasAiProviderLogo providerId="gemini" size={16} /> },
        { value: 'openai', label: 'OpenAI', icon: <OriasAiProviderLogo providerId="openai" size={16} /> },
        { value: 'anthropic', label: 'Claude', icon: <OriasAiProviderLogo providerId="anthropic" size={16} /> },
      ]}
    />
  );
}`,
  },
] as const;

export function Combobox() {
  const [size, setSize] = useState<OriasScaleSize>('sm');
  const [singleVal, setSingleVal] = useState('archmage');
  const [multiVals, setMultiVals] = useState<string[]>(['gemini', 'openai', 'anthropic']);

  return (
    <div className="space-y-10" data-testid="forms-subpage-combobox">
      <OriasPlaygroundCard
        title="01. Combobox & Multi-Select"
        padding="lg"
        testId="forms-combobox-playground"
        headerAction={
          <OriasTabs<OriasScaleSize>
            ariaLabel="Ukuran Combobox"
            value={size}
            onChange={setSize}
            size="xs"
            tabs={[
              { id: 'sm', label: 'SM' },
              { id: 'md', label: 'MD' },
              { id: 'lg', label: 'LG' },
            ]}
          />
        }
      >
        <div className="w-full max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <OriasCombobox
            size={size}
            label="Single Search"
            helperText="Mendukung iconId, icon JSX, logoSrc, swatch, atau teks polos."
            options={SPELL_ICON_OPTIONS}
            value={singleVal}
            onChange={(next) => setSingleVal(typeof next === 'string' ? next : next[0] ?? '')}
            testId="demo-combobox-single"
          />

          <OriasCombobox
            size={size}
            multiple
            creatable
            maxSelected={5}
            label="Multi-Select dengan Logo"
            helperText="Logo tampil di opsi & chip; ketik opsi baru lalu tekan Enter."
            options={PROVIDER_LOGO_OPTIONS}
            value={multiVals}
            onChange={(next) => setMultiVals(Array.isArray(next) ? next : [])}
            testId="demo-combobox-multi"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Combobox
        </h2>
        <CodeBlock tabs={[...COMBOBOX_CODE_TABS]} />
      </section>
    </div>
  );
}
