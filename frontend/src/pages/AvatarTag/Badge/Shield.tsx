import { BadgeStyleShowcase } from './BadgeStyleShowcase';

const SHIELD_CODE = `import { OriasBadge, OriasShieldBadge } from '@bayuharlanpriangga/orias-ui';

export function ShieldBadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasBadge shape="shield" tone="emerald">
        Aman
      </OriasBadge>
      <OriasShieldBadge tone="prism" sparkle>
        Terverifikasi
      </OriasShieldBadge>
    </div>
  );
}`;

export function Shield() {
  return (
    <BadgeStyleShowcase
      shape="shield"
      title="01. Shield"
      samples={{
        prism: 'Terverifikasi',
        amethyst: 'SSO Aktif',
        ice: 'Enkripsi',
        citrine: 'Audit',
        emerald: 'Aman',
        rose: 'Terkunci',
        glass: 'Proteksi Penuh',
      }}
      codeLabel="OriasShieldBadge"
      codeTitle="Shield.tsx — Badge Perisai Royal untuk Keamanan & Status Aman"
      code={SHIELD_CODE}
      testIdPrefix="shield"
    />
  );
}
