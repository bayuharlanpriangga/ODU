import { RatingStyleShowcase } from './RatingStyleShowcase';

export function Crystal() {
  return (
    <RatingStyleShowcase
      styleId="crystal"
      title="01. Crystal"
      interactiveLabel="Resonansi Gugus Kristal Prisma"
      summaryLabel="Skor Kualitas Mantra"
      reviewCount={426}
      captions={['Redup', 'Berkilau', 'Cerah', 'Memancar', 'Archmage']}
      codeTitle="Crystal.tsx — OriasCrystalRating (Gugus Kristal Mana Prisma)"
      codeSnippet={`import { useState } from 'react';
import { OriasCrystalRating } from '@bayuharlanpriangga/orias-ui';

export function CrystalQualityReview() {
  const [score, setScore] = useState(4.5);

  return (
    <OriasCrystalRating
      label="Resonansi Kristal"
      value={score}
      onChange={setScore}
      allowHalf
      showValue
      captions={['Redup', 'Berkilau', 'Cerah', 'Memancar', 'Archmage']}
    />
  );
}`}
    />
  );
}
