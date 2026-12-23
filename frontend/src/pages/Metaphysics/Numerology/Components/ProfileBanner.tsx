import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasButton,
  OriasNumerologyProfileBanner,
  OriasPlaygroundCard,
} from '@orias/ui';

const PROFILE_BANNER_CODE = [
  {
    id: 'usage',
    label: 'OriasNumerologyProfileBanner',
    title: 'ProfileBanner.tsx — OriasNumerologyProfileBanner',
    code: `import {
  OriasButton,
  OriasNumerologyProfileBanner,
} from '@bayuharlanpriangga/orias-ui';

export function NumerologyHeader() {
  return (
    <OriasNumerologyProfileBanner
      title="Numerology"
      badgeLabel="Life Path 20/2"
      name="Bayu Harlan Priangga"
      birthDate="2005-04-18"
      birthTime="10:21"
      location="Cirebon, Indonesia"
      systemNote="Pythagorean · Year 5"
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
    <div className="space-y-8 pb-12" data-testid="numerology-component-profile-banner">
      <OriasPlaygroundCard
        title="01. Profile Banner"
        padding="lg"
        testId="numerology-profile-banner-playground"
      >
        <OriasNumerologyProfileBanner
          title="Numerology"
          badgeLabel="Life Path 20/2"
          name="Bayu Harlan Priangga"
          birthDate="2005-04-18"
          birthTime="10:21"
          location="Cirebon, Indonesia"
          systemNote="Pythagorean · Year 5"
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
