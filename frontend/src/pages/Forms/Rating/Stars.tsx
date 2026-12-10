import { RatingStyleShowcase } from './RatingStyleShowcase';

export function Stars() {
  return (
    <RatingStyleShowcase
      styleId="stars"
      title="01. Stars"
      interactiveLabel="Ulasan Interaktif Setengah Bintang"
      summaryLabel="Ringkasan Ulasan Produk"
      reviewCount={1284}
      captions={['Cukup', 'Lumayan', 'Bagus', 'Memukau', 'Legendaris']}
      codeTitle="Stars.tsx — OriasStarsRating (Bintang Harapan Citrine)"
      codeSnippet={`import { useState } from 'react';
import { OriasStarsRating } from '@bayuharlanpriangga/orias-ui';

export function ProductStarReview() {
  const [score, setScore] = useState(4.5);

  return (
    <OriasStarsRating
      label="Nilai Pengalaman Produk"
      value={score}
      onChange={setScore}
      allowHalf
      showValue
      captions={['Cukup', 'Lumayan', 'Bagus', 'Memukau', 'Legendaris']}
    />
  );
}`}
    />
  );
}
