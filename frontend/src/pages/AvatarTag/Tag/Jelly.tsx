import { TagStyleShowcase } from './TagStyleShowcase';

const JELLY_CODE = `import { useState } from 'react';
import { OriasJellyTag, OriasTag } from '@bayuharlanpriangga/orias-ui';

export function JellyTagDemo() {
  const [selected, setSelected] = useState(true);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasTag shape="jelly" variant="prism" sparkle>
        Prism
      </OriasTag>

      <OriasJellyTag
        selected={selected}
        iconId="spark-prism"
        onClick={() => setSelected((s) => !s)}
      >
        UI System
      </OriasJellyTag>

      <OriasJellyTag status="success" dot>
        Terverifikasi
      </OriasJellyTag>

      <OriasJellyTag variant="prism" removable onRemove={() => console.log('removed')}>
        TypeScript
      </OriasJellyTag>
    </div>
  );
}`;

export function Jelly() {
  return (
    <TagStyleShowcase
      shape="jelly"
      title="04. Jelly 3D Tag"
      codeLabel="OriasJellyTag"
      codeTitle="JellyTag.tsx — Kapsul Jelly Kristal 3D dengan Kilau Glossy & Plinth Tebal"
      code={JELLY_CODE}
      testIdPrefix="jelly"
    />
  );
}
