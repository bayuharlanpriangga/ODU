import { BadgeStyleShowcase } from './BadgeStyleShowcase';

const SPROUT_CODE = `import { OriasBadge, OriasSproutBadge } from '@bayuharlanpriangga/orias-ui';

export function SproutBadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasBadge shape="sprout" tone="emerald">
        ↗ +26,8%
      </OriasBadge>
      <OriasSproutBadge tone="prism">
        Surplus
      </OriasSproutBadge>
    </div>
  );
}`;

export function Sprout() {
  return (
    <BadgeStyleShowcase
      shape="sprout"
      title="01. Sprout"
      samples={{
        prism: 'Surplus',
        amethyst: 'Mekar +18%',
        ice: 'Stabil +4%',
        citrine: 'Tumbuh',
        emerald: '↗ +26,8%',
        rose: 'Perlu Siram',
        glass: 'Growth +32%',
      }}
      codeLabel="OriasSproutBadge"
      codeTitle="Sprout.tsx — Badge Tunas Daun Bergoyang untuk Pertumbuhan"
      code={SPROUT_CODE}
      testIdPrefix="sprout"
    />
  );
}
