import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasRating,
  OriasTabs,
  type OriasRatingStyle,
  type OriasScaleSize,
} from '@orias/ui';

export interface RatingStyleShowcaseProps {
  styleId: OriasRatingStyle;
  title: string;
  interactiveLabel: string;
  summaryLabel: string;
  reviewCount: number;
  captions: readonly string[];
  codeTitle: string;
  codeSnippet: string;
}

export function RatingStyleShowcase({
  styleId,
  title,
  interactiveLabel,
  summaryLabel,
  reviewCount,
  captions,
  codeTitle,
  codeSnippet,
}: RatingStyleShowcaseProps) {
  const [size, setSize] = useState<OriasScaleSize>('md');
  const [score, setScore] = useState(4.5);

  return (
    <div className="space-y-10" data-testid={`forms-rating-style-${styleId}`}>
      <OriasPlaygroundCard
        title={title}
        padding="lg"
        testId={`forms-rating-${styleId}-playground`}
        headerAction={
          <OriasTabs<OriasScaleSize>
            ariaLabel={`Ukuran Rating ${title}`}
            value={size}
            onChange={setSize}
            size="xs"
            tabs={[
              { id: 'sm', label: 'SM' },
              { id: 'md', label: 'MD' },
              { id: 'lg', label: 'LG' },
            ]}
          />
        }
      >
        <div className="w-full max-w-2xl mx-auto space-y-5 py-2">
          <div className="rounded-[18px] border border-[#E2E8F5] bg-[#FAFBFD] p-5 flex flex-col items-center text-center">
            <OriasRating
              glyph={styleId}
              size={size}
              label={interactiveLabel}
              value={score}
              onChange={setScore}
              allowHalf
              showValue
              captions={captions}
              testId={`demo-rating-${styleId}-interactive`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-[16px] border border-[#E6ECF8] bg-white p-4 flex flex-col items-center sm:items-start">
              <OriasRating
                glyph={styleId}
                size="sm"
                label={summaryLabel}
                value={4.8}
                allowHalf
                readOnly
                showValue
                reviewCount={reviewCount}
              />
            </div>

            <div className="rounded-[16px] border border-[#E6ECF8] bg-white p-4 flex flex-col items-center sm:items-start">
              <OriasRating
                glyph={styleId}
                size="sm"
                label="Mode Nonaktif"
                value={3}
                disabled
                showValue
              />
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode {title.replace(/^\d+\.\s*/, '')}
        </h2>
        <CodeBlock
          tabs={[
            {
              id: styleId,
              label: title.replace(/^\d+\.\s*/, ''),
              title: codeTitle,
              code: codeSnippet,
            },
          ]}
        />
      </section>
    </div>
  );
}
