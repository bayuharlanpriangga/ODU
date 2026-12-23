import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasButton,
  OriasHumanDesignProfileBanner,
  OriasPlaygroundCard,
} from '@orias/ui';

const PROFILE_BANNER_CODE = [
  {
    id: 'usage',
    label: 'OriasHumanDesignProfileBanner',
    title: 'ProfileBanner.tsx — OriasHumanDesignProfileBanner',
    code: `import {
  OriasButton,
  OriasHumanDesignProfileBanner,
} from '@bayuharlanpriangga/orias-ui';

export function HumanDesignHeader() {
  return (
    <OriasHumanDesignProfileBanner
      title="Human Design"
      badgeLabel="Manifesting Generator"
      name="Bayu Harlan Priangga"
      birthDate="2005-04-18"
      birthTime="10:21"
      location="Cirebon, Indonesia"
      blueprintNote="2/5 · Sacral Authority"
      action={
        <OriasButton variant="primary" size="sm" iconId="sparkles">
          Tanya AI
        </OriasButton>
      }
    />
  );
}`,
  },
] as const;

export function ProfileBanner() {
  return (
    <div className="space-y-8 pb-12" data-testid="hd-component-profile-banner">
      <OriasPlaygroundCard
        title="01. Profile Banner"
        padding="lg"
        testId="hd-profile-banner-playground"
      >
        <OriasHumanDesignProfileBanner
          title="Human Design"
          badgeLabel="Manifesting Generator"
          name="Bayu Harlan Priangga"
          birthDate="2005-04-18"
          birthTime="10:21"
          location="Cirebon, Indonesia"
          blueprintNote="2/5 · Sacral Authority"
          action={
            <OriasButton variant="primary" size="sm" iconId="sparkles">
              <span>Tanya AI</span>
            </OriasButton>
          }
        />
      </OriasPlaygroundCard>

      <CodeBlock tabs={PROFILE_BANNER_CODE} />
    </div>
  );
}
