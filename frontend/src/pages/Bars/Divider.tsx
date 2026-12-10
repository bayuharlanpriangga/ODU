import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasDivider,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasDividerAlign,
  type OriasDividerVariant,
} from '@orias/ui';

const DIVIDER_CODE_TABS = [
  {
    id: 'divider',
    label: 'OriasDivider',
    title: 'OriasDivider.tsx — Pemisah Konstelasi, Prisma & Rune',
    code: `import { OriasDivider } from '@bayuharlanpriangga/orias-ui';

export function AuthDivider() {
  return (
    <div className="space-y-5">
      <OriasDivider variant="constellation" label="Atau masuk dengan" />
      <OriasDivider variant="prism" label="Bab Berikutnya" iconId="spark-prism" />
      <OriasDivider variant="rune" label="Arsip Rahasia" />
      <OriasDivider variant="dashed" />
    </div>
  );
}`,
  },
] as const;

export function Divider() {
  const [variant, setVariant] = useState<OriasDividerVariant>('constellation');
  const [align, setAlign] = useState<OriasDividerAlign>('center');

  return (
    <div className="space-y-10" data-testid="bars-subpage-divider">
      <OriasPlaygroundCard
        title="01. Divider"
        padding="lg"
        testId="bars-divider-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<OriasDividerVariant>
              ariaLabel="Varian divider"
              value={variant}
              onChange={setVariant}
              size="xs"
              tabs={[
                { id: 'constellation', label: 'Konstelasi' },
                { id: 'prism', label: 'Prisma' },
                { id: 'rune', label: 'Rune' },
                { id: 'dashed', label: 'Jahitan' },
              ]}
            />
            <OriasTabs<OriasDividerAlign>
              ariaLabel="Posisi label divider"
              value={align}
              onChange={setAlign}
              size="xs"
              tabs={[
                { id: 'left', label: 'Kiri' },
                { id: 'center', label: 'Tengah' },
                { id: 'right', label: 'Kanan' },
              ]}
            />
          </div>
        }
      >
        <div className="w-full max-w-2xl mx-auto space-y-7 py-4">
          <div className="rounded-[18px] border border-[#E4ECF8] bg-white p-6 space-y-5">
            <OriasDivider variant={variant} align={align} label="Atau Lanjutkan Dengan" />
            <OriasDivider variant={variant} align={align} label="Bagian Utama" iconId="spark-prism" />
            <OriasDivider variant={variant} />
          </div>

          <div className="rounded-[18px] border border-[#E4ECF8] bg-[#FAFBFD] p-5 flex items-center justify-center gap-3 min-h-[76px]">
            <span className="font-display text-xs font-extrabold text-[#1A1429]">Ringkasan</span>
            <OriasDivider orientation="vertical" variant={variant} />
            <span className="font-display text-xs font-extrabold text-[#5227CC]">Statistik</span>
            <OriasDivider orientation="vertical" variant={variant} />
            <span className="font-display text-xs font-extrabold text-[#1A1429]">Riwayat</span>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Divider
        </h2>
        <CodeBlock tabs={[...DIVIDER_CODE_TABS]} />
      </section>
    </div>
  );
}
