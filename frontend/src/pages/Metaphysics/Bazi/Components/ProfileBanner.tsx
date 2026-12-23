import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasBaziProfileBanner,
  OriasButton,
  OriasPlaygroundCard,
} from '@orias/ui';

const PROFILE_BANNER_CODE = [
  {
    id: 'usage',
    label: 'OriasBaziProfileBanner',
    title: 'ProfileBanner.tsx — OriasBaziProfileBanner',
    code: `import {
  OriasBaziProfileBanner,
  OriasButton,
} from '@bayuharlanpriangga/orias-ui';

export function BaziHeader() {
  return (
    <OriasBaziProfileBanner
      title="BaZi (Four Pillars)"
      badgeLabel="Ren 壬 · Yang Water"
      name="Bayu Harlan Priangga"
      birthDate="2005-04-18"
      birthTime="10:21"
      location="Cirebon, Indonesia"
      solarTerm="Qing Ming · 清明"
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
    <div className="space-y-8 pb-12" data-testid="bazi-component-profile-banner">
      <OriasPlaygroundCard
        title="01. Profile Banner"
        padding="lg"
        testId="bazi-profile-banner-playground"
      >
        <OriasBaziProfileBanner
          title="BaZi (Four Pillars)"
          badgeLabel="Ren 壬 · Yang Water"
          name="Bayu Harlan Priangga"
          birthDate="2005-04-18"
          birthTime="10:21"
          location="Cirebon, Indonesia"
          solarTerm="Qing Ming · 清明"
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
