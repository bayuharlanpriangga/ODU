import { TagStyleShowcase } from './TagStyleShowcase';

const BOOKMARK_CODE = `import { useState } from 'react';
import { OriasBookmarkTag, OriasTag } from '@bayuharlanpriangga/orias-ui';

export function BookmarkTagDemo() {
  const [selected, setSelected] = useState(true);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasTag shape="bookmark" variant="prism" sparkle>
        Prism
      </OriasTag>

      <OriasBookmarkTag
        selected={selected}
        iconId="spark-prism"
        onClick={() => setSelected((s) => !s)}
      >
        UI System
      </OriasBookmarkTag>

      <OriasBookmarkTag status="success" dot>
        Terverifikasi
      </OriasBookmarkTag>

      <OriasBookmarkTag variant="prism" removable onRemove={() => console.log('removed')}>
        TypeScript
      </OriasBookmarkTag>
    </div>
  );
}`;

export function Bookmark() {
  return (
    <TagStyleShowcase
      shape="bookmark"
      title="02. Bookmark Tag"
      codeLabel="OriasBookmarkTag"
      codeTitle="BookmarkTag.tsx — Pita Pembatas Grimoire dengan Ekor Swallowtail"
      code={BOOKMARK_CODE}
      testIdPrefix="bookmark"
    />
  );
}
