import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAstrologyIcon,
  OriasBaziArtwork,
  OriasMetaphysicsLibraryCard,
  OriasNumerologyArtwork,
  OriasPlaygroundCard,
  OriasZiWeiArtwork,
} from '@orias/ui';

const METAPHYSICS_LIBRARY_CODE = [
  {
    id: 'usage',
    label: 'OriasMetaphysicsLibraryCard',
    title: 'Metaphysics.tsx — OriasMetaphysicsLibraryCard',
    code: `import {
  OriasAstrologyIcon,
  OriasMetaphysicsLibraryCard,
} from '@bayuharlanpriangga/orias-ui';

export function MetaphysicsGuidesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <OriasMetaphysicsLibraryCard
        category="Astrology · Guides"
        readingTime="7 min read"
        title="Anatomi Natal Chart"
        excerpt="Panduan lengkap memahami empat pilar utama natal chart (Planet, Zodiak, House, dan Aspek)."
        icon={<OriasAstrologyIcon id="sun" size={20} />}
        seal="☉"
        tags={['Planet', 'Zodiak', 'House']}
      />
    </div>
  );
}`,
  },
] as const;

export function Metaphysics() {
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-8 pb-12" data-testid="cards-library-metaphysics">
      <OriasPlaygroundCard
        title="01. Metaphysics"
        padding="lg"
        testId="cards-library-metaphysics-playground"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <OriasMetaphysicsLibraryCard
            category="Astrology · Guides"
            readingTime="7 min read"
            title="Anatomi Natal Chart"
            excerpt="Panduan lengkap memahami cara kerja empat pilar utama natal chart (Planet, Zodiak, House, dan Aspek) agar kamu bisa membaca peta langitmu sendiri."
            icon={<OriasAstrologyIcon id="sun" size={20} />}
            seal="☉"
            tags={['Planet', 'Zodiak', 'House']}
            bookmarked={Boolean(saved.astro)}
            onBookmarkToggle={(v) => setSaved((s) => ({ ...s, astro: v }))}
          />

          <OriasMetaphysicsLibraryCard
            category="BaZi · Empat Pilar"
            readingTime="6 min read"
            title="Anatomi Day Master & Hidden Stems"
            excerpt="Memahami posisi Day Master sebagai poros diri serta peran batang tersembunyi (藏干) di balik 12 Earthly Branches."
            icon={<OriasBaziArtwork symbol="ren" size={22} showAura={false} showSparkles={false} animated={false} />}
            seal="八字"
            tags={['Day Master', '藏干']}
            bookmarked={Boolean(saved.bazi)}
            onBookmarkToggle={(v) => setSaved((s) => ({ ...s, bazi: v }))}
          />

          <OriasMetaphysicsLibraryCard
            category="Zi Wei · Ming Pan"
            readingTime="8 min read"
            title="Membaca San Fang Si Zheng di 12 Istana"
            excerpt="Kunci utama membaca peta Zi Wei Dou Shu lewat hubungan segitiga Triad (三合) dan istana seberang (对宫) yang saling menguatkan."
            icon={<OriasZiWeiArtwork id="zi-wei" size={22} showAura={false} showSparkles={false} />}
            seal="紫微"
            tags={['12 Istana', '三方四正']}
            bookmarked={Boolean(saved.ziwei)}
            onBookmarkToggle={(v) => setSaved((s) => ({ ...s, ziwei: v }))}
          />

          <OriasMetaphysicsLibraryCard
            category="Numerology · Pythagoras"
            readingTime="5 min read"
            title="Reduksi Angka Inti & Master Numbers"
            excerpt="Mengenal proses reduksi tanggal lahir dan nama dalam sistem Pythagoras serta keistimewaan getaran tinggi Master 11, 22, dan 33."
            icon={<OriasNumerologyArtwork number="2" size={24} showAura={false} showSparkles={false} animated={false} />}
            seal="Φ"
            tags={['Life Path', 'Master']}
            bookmarked={Boolean(saved.num)}
            onBookmarkToggle={(v) => setSaved((s) => ({ ...s, num: v }))}
          />
        </div>
      </OriasPlaygroundCard>

      <CodeBlock tabs={METAPHYSICS_LIBRARY_CODE} />
    </div>
  );
}
