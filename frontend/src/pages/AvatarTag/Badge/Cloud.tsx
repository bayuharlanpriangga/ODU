import { BadgeStyleShowcase } from './BadgeStyleShowcase';

const CLOUD_CODE = `import { OriasBadge, OriasCloudBadge } from '@bayuharlanpriangga/orias-ui';

export function CloudBadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasBadge shape="cloud" tone="emerald" live>
        Terhubung
      </OriasBadge>
      <OriasCloudBadge tone="ice">
        Sinkron Awan
      </OriasCloudBadge>
    </div>
  );
}`;

export function Cloud() {
  return (
    <BadgeStyleShowcase
      shape="cloud"
      title="01. Cloud"
      defaultLive
      samples={{
        prism: 'Sinkron Live',
        amethyst: 'Ruang Awan',
        ice: 'Nonaktif',
        citrine: 'Siaga',
        emerald: 'Terhubung',
        rose: 'Terputus',
        glass: 'Cloud Live',
      }}
      codeLabel="OriasCloudBadge"
      codeTitle="Cloud.tsx — Badge Awan Gembul Mengambang"
      code={CLOUD_CODE}
      testIdPrefix="cloud"
    />
  );
}
