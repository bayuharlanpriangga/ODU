import { BadgeStyleShowcase } from './BadgeStyleShowcase';

const SEAL_CODE = `import { OriasBadge, OriasSealBadge } from '@bayuharlanpriangga/orias-ui';

export function SealBadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasBadge shape="seal" tone="emerald" sparkle>
        Lunas
      </OriasBadge>
      <OriasSealBadge tone="prism">
        2/4 Selesai
      </OriasSealBadge>
    </div>
  );
}`;

export function Seal() {
  return (
    <BadgeStyleShowcase
      shape="seal"
      title="01. Seal"
      defaultSparkle
      samples={{
        prism: '2/4 Selesai',
        amethyst: 'Disetujui',
        ice: 'Tercatat',
        citrine: 'Tuntas',
        emerald: 'Lunas',
        rose: 'Menunggu',
        glass: 'Tersegel',
      }}
      codeLabel="OriasSealBadge"
      codeTitle="Seal.tsx — Badge Stempel Bunga Bergelombang untuk Tugas & Transaksi"
      code={SEAL_CODE}
      testIdPrefix="seal"
    />
  );
}
