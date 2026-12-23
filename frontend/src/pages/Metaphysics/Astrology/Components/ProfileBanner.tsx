import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasAstrologyProfileBanner,
  OriasButton,
  OriasPlaygroundCard,
} from '@orias/ui';

const PROFILE_BANNER_CODE = [
  {
    id: 'usage',
    label: 'OriasAstrologyProfileBanner',
    title: 'ProfileBanner.tsx — OriasAstrologyProfileBanner',
    code: `import { OriasAstrologyProfileBanner, OriasButton } from '@bayuharlanpriangga/orias-ui';

export function AstrologyHeader() {
  return (
    <OriasAstrologyProfileBanner
      title="Astrology"
      badgeLabel="Natal Chart"
      name="Bayu Harlan Priangga"
      birthDate="2005-04-18"
      birthTime="10:21"
      location="Cirebon, Indonesia"
      chartSystem="Placidus · Tropical"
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
    <div className="space-y-8 pb-12" data-testid="astrology-component-profile-banner">
      <OriasPlaygroundCard
        title="01. Profile Banner"
        padding="lg"
        testId="astrology-profile-banner-card"
      >
        <OriasAstrologyProfileBanner
          title="Astrology"
          badgeLabel="Natal Chart"
          name="Bayu Harlan Priangga"
          birthDate="2005-04-18"
          birthTime="10:21"
          location="Cirebon, Indonesia"
          chartSystem="Placidus · Tropical"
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
