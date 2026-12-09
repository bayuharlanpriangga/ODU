import { TagStyleShowcase } from './TagStyleShowcase';

const CHARM_CODE = `import { useState } from 'react';
import { OriasCharmTag, OriasTag } from '@bayuharlanpriangga/orias-ui';

export function CharmTagDemo() {
  const [selected, setSelected] = useState(true);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Default OriasTag menggunakan siluet Charm Jimat */}
      <OriasTag variant="prism" sparkle>
        Prism
      </OriasTag>

      {/* Atau import langsung komponen OriasCharmTag */}
      <OriasCharmTag
        selected={selected}
        iconId="spark-prism"
        onClick={() => setSelected((s) => !s)}
      >
        UI System
      </OriasCharmTag>

      <OriasCharmTag status="success" dot>
        Terverifikasi
      </OriasCharmTag>

      <OriasCharmTag variant="prism" removable onRemove={() => console.log('removed')}>
        TypeScript
      </OriasCharmTag>
    </div>
  );
}`;

export function Charm() {
  return (
    <TagStyleShowcase
      shape="charm"
      title="01. Charm Tag"
      codeLabel="OriasCharmTag"
      codeTitle="CharmTag.tsx — Tag Jimat Runcing dengan Lubang Eyelet & Plinth 3D"
      code={CHARM_CODE}
      testIdPrefix="charm"
    />
  );
}
