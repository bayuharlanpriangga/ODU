import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasZiWeiProfileBanner,
} from '@orias/ui';

const PROFILE_BANNER_CODE = [
  {
    id: 'usage',
    label: 'OriasZiWeiProfileBanner',
    title: 'ProfileBanner.tsx — OriasZiWeiProfileBanner',
    code: `import {
  OriasButton,
  OriasZiWeiProfileBanner,
} from '@bayuharlanpriangga/orias-ui';

export function ZiWeiHeader() {
  return (
    <OriasZiWeiProfileBanner
      title="Zi Wei Dou Shu"
      badgeLabel="Earth 5th Bureau"
      name="Bayu Harlan Priangga"
      birthDate="2005-04-18"
      birthTime="10:21"
      location="Cirebon, Indonesia"
      polarityNote="Yin Male · 阴男"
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
    <div className="space-y-8 pb-12" data-testid="ziwei-component-profile-banner">
      <OriasPlaygroundCard
        title="01. Profile Banner"
        padding="lg"
        testId="ziwei-profile-banner-playground"
      >
        <OriasZiWeiProfileBanner
          title="Zi Wei Dou Shu"
          badgeLabel="Earth 5th Bureau"
          name="Bayu Harlan Priangga"
          birthDate="2005-04-18"
          birthTime="10:21"
          location="Cirebon, Indonesia"
          polarityNote="Yin Male · 阴男"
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
