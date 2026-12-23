import { BadgeStyleShowcase } from './BadgeStyleShowcase';

const RADAR_CODE = `import { OriasBadge, OriasRadarBadge } from '@bayuharlanpriangga/orias-ui';

export function RadarBadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasBadge shape="radar" tone="emerald" live>
        Live
      </OriasBadge>
      <OriasRadarBadge tone="ice">
        200 OK
      </OriasRadarBadge>
    </div>
  );
}`;

export function Radar() {
  return (
    <BadgeStyleShowcase
      shape="radar"
      title="01. Radar"
      defaultLive
      samples={{
        prism: 'Produksi',
        amethyst: 'Webhook',
        ice: '200 OK',
        citrine: '30 Hari',
        emerald: 'Live',
        rose: 'Alert Stream',
        glass: 'Telemetry On',
      }}
      codeLabel="OriasRadarBadge"
      codeTitle="Radar.tsx — Badge Antena Sinyal Berdenyut untuk Event Real-Time"
      code={RADAR_CODE}
      testIdPrefix="radar"
    />
  );
}
