import { BadgeStyleShowcase } from './BadgeStyleShowcase';

const CROWN_CODE = `import { OriasBadge, OriasCrownBadge } from '@bayuharlanpriangga/orias-ui';

export function CrownBadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasBadge shape="crown" tone="citrine">
        Top 4
      </OriasBadge>
      <OriasCrownBadge tone="prism" sparkle>
        #1 Juara
      </OriasCrownBadge>
    </div>
  );
}`;

export function Crown() {
  return (
    <BadgeStyleShowcase
      shape="crown"
      title="01. Crown"
      samples={{
        prism: '#1 Juara',
        amethyst: 'VIP Member',
        ice: 'Unggulan',
        citrine: 'Top 4',
        emerald: 'Terlaris',
        rose: 'Edisi Langka',
        glass: 'Royal Tier',
      }}
      codeLabel="OriasCrownBadge"
      codeTitle="Crown.tsx — Badge Mahkota 3 Puncak dengan Mutiara Berkedip"
      code={CROWN_CODE}
      testIdPrefix="crown"
    />
  );
}
