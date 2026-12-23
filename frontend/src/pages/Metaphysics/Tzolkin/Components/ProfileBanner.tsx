import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasTzolkinProfileBanner,
} from '@orias/ui';

const PROFILE_BANNER_CODE = [
  {
    id: 'usage',
    label: 'OriasTzolkinProfileBanner',
    title: 'ProfileBanner.tsx — OriasTzolkinProfileBanner',
    code: `import {
  OriasButton,
  OriasTzolkinProfileBanner,
} from '@bayuharlanpriangga/orias-ui';

export function TzolkinHeader() {
  return (
    <OriasTzolkinProfileBanner
      title="Tzolkin (Mayan Calendar)"
      badgeLabel="Kin 5 · Overtone"
      name="Bayu Harlan Priangga"
      birthDate="2005-04-18"
      birthTime="10:21"
      location="Cirebon, Indonesia"
      calendarNote="Red Castle · Timur"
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
    <div className="space-y-8 pb-12" data-testid="tzolkin-component-profile-banner">
      <OriasPlaygroundCard
        title="01. Profile Banner"
        padding="lg"
        testId="tzolkin-profile-banner-playground"
      >
        <OriasTzolkinProfileBanner
          title="Tzolkin (Mayan Calendar)"
          badgeLabel="Kin 5 · Overtone"
          name="Bayu Harlan Priangga"
          birthDate="2005-04-18"
          birthTime="10:21"
          location="Cirebon, Indonesia"
          calendarNote="Red Castle · Timur"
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
