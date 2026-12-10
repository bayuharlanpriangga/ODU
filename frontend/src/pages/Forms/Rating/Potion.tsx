import { RatingStyleShowcase } from './RatingStyleShowcase';

export function Potion() {
  return (
    <RatingStyleShowcase
      styleId="potion"
      title="01. Potion"
      interactiveLabel="Takaran Ramuan Elixir Penyihir"
      summaryLabel="Skor Racikan Ramuan"
      reviewCount={318}
      captions={['Ringan', 'Hangat', 'Kuat', 'Murni', 'Elixir Agung']}
      codeTitle="Potion.tsx — OriasPotionRating (Botol Ramuan Elixir Berbuih)"
      codeSnippet={`import { useState } from 'react';
import { OriasPotionRating } from '@bayuharlanpriangga/orias-ui';

export function PotionPotencyReview() {
  const [score, setScore] = useState(4.5);

  return (
    <OriasPotionRating
      label="Daya Ramuan Elixir"
      value={score}
      onChange={setScore}
      allowHalf
      showValue
      captions={['Ringan', 'Hangat', 'Kuat', 'Murni', 'Elixir Agung']}
    />
  );
}`}
    />
  );
}
