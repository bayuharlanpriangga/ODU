import { BadgeStyleShowcase } from './BadgeStyleShowcase';

const BOLT_CODE = `import { OriasBadge, OriasBoltBadge } from '@bayuharlanpriangga/orias-ui';

export function BoltBadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasBadge shape="bolt" tone="rose" live>
        Kritis
      </OriasBadge>
      <OriasBoltBadge tone="citrine">
        Waspada
      </OriasBoltBadge>
    </div>
  );
}`;

export function Bolt() {
  return (
    <BadgeStyleShowcase
      shape="bolt"
      title="01. Bolt"
      samples={{
        prism: 'Boost 2x',
        amethyst: 'Instan',
        ice: 'Cepat',
        citrine: 'Waspada',
        emerald: 'Aktif Cepat',
        rose: 'Kritis',
        glass: 'Beban Puncak',
      }}
      codeLabel="OriasBoltBadge"
      codeTitle="Bolt.tsx — Badge Sayap Petir dengan Percikan Listrik"
      code={BOLT_CODE}
      testIdPrefix="bolt"
    />
  );
}
