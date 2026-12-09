import { TagStyleShowcase } from './TagStyleShowcase';

const STAMP_CODE = `import { useState } from 'react';
import { OriasStampTag, OriasTag } from '@bayuharlanpriangga/orias-ui';

export function StampTagDemo() {
  const [selected, setSelected] = useState(true);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasTag shape="stamp" variant="prism" sparkle>
        Prism
      </OriasTag>

      <OriasStampTag
        selected={selected}
        iconId="spark-prism"
        onClick={() => setSelected((s) => !s)}
      >
        UI System
      </OriasStampTag>

      <OriasStampTag status="success" dot>
        Terverifikasi
      </OriasStampTag>

      <OriasStampTag variant="prism" removable onRemove={() => console.log('removed')}>
        TypeScript
      </OriasStampTag>
    </div>
  );
}`;

export function Stamp() {
  return (
    <TagStyleShowcase
      shape="stamp"
      title="03. Stamp Tag"
      codeLabel="OriasStampTag"
      codeTitle="StampTag.tsx — Perangko Ajaib dengan Bingkai Jahitan & Perforasi"
      code={STAMP_CODE}
      testIdPrefix="stamp"
    />
  );
}
