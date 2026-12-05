import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARTICLE_SURFACE_THEMES,
  buildArticleCitation,
  clampFontScaleStep,
  computeArticleViewportProgress,
  computeReadingProgress,
  countArticleWords,
  estimateReadingMinutes,
  formatReadingTime,
  tokenizeParagraphWithGlossary,
} from '../../lib/utils/Cards/article';
import { calculateContrastRatio } from '../../lib/utils/Colors/contrast';

test('countArticleWords and estimateReadingMinutes compute accurate word counts and reading times', () => {
  const words = countArticleWords({
    title: 'Arsitektur Kognitif Modern',
    summary: 'Ringkasan singkat sepuluh kata untuk menguji penghitung panjang teks artikel.',
    lead: 'Paragraf pembuka menjelaskan fondasi teori kognitif.',
    sections: [
      {
        id: 'bab-1',
        title: 'Dasar Teori',
        paragraphs: [
          'Satu dua tiga empat lima enam tujuh delapan sembilan sepuluh.',
        ],
        quote: { text: 'Pengetahuan adalah cahaya.', author: 'Orias' },
      },
    ],
  });

  assert.equal(words, 35);
  assert.equal(estimateReadingMinutes(35, 200), 1);
  assert.equal(estimateReadingMinutes(420, 200), 3);
  assert.equal(formatReadingTime(3), '3 mnt baca');
});

test('clampFontScaleStep steps cleanly within sm -> md -> lg bounds', () => {
  assert.equal(clampFontScaleStep('md', 1), 'lg');
  assert.equal(clampFontScaleStep('lg', 1), 'lg');
  assert.equal(clampFontScaleStep('md', -1), 'sm');
  assert.equal(clampFontScaleStep('sm', -1), 'sm');
});

test('computeReadingProgress and computeArticleViewportProgress clamp cleanly to 0..100', () => {
  assert.equal(computeReadingProgress(0, 1000, 400), 0);
  assert.equal(computeReadingProgress(300, 1000, 400), 50);
  assert.equal(computeReadingProgress(900, 1000, 400), 100);
  assert.equal(computeArticleViewportProgress(600, 1200, 800), 0);
  assert.equal(computeArticleViewportProgress(-900, 1200, 800), 100);
});

test('tokenizeParagraphWithGlossary matches longest terms case-insensitively without breaking words', () => {
  const glossary = [
    { term: 'kognitif', shortDef: 'Proses berpikir dan pemahaman.' },
    { term: 'fungsi kognitif', shortDef: 'Delapan pola pemrosesan mental Jungian.' },
  ];

  const tokens = tokenizeParagraphWithGlossary(
    'Teori Fungsi Kognitif berbeda dari kajian kognitif umum dan tidak memotong kata kognitifitas.',
    glossary
  );

  const matchedTerms = tokens.filter((t) => t.type === 'term');
  assert.equal(matchedTerms.length, 2);
  assert.equal(matchedTerms[0].value, 'Fungsi Kognitif');
  assert.equal(matchedTerms[0].entry.term, 'fungsi kognitif');
  assert.equal(matchedTerms[1].value, 'kognitif');
  assert.ok(tokens.some((t) => t.type === 'text' && t.value.includes('kognitifitas')));
});

test('all 3 reading surface themes meet WCAG AA/AAA body text contrast', () => {
  for (const theme of Object.values(ARTICLE_SURFACE_THEMES)) {
    const bodyContrast = calculateContrastRatio(theme.body, theme.bg);
    const headingContrast = calculateContrastRatio(theme.heading, theme.bg);
    assert.ok(bodyContrast >= 7, `${theme.id} body contrast should be AAA (>=7), got ${bodyContrast}`);
    assert.ok(headingContrast >= 7, `${theme.id} heading contrast should be AAA (>=7), got ${headingContrast}`);
  }
});

test('buildArticleCitation formats clean Indonesian reference string', () => {
  const cite = buildArticleCitation({
    title: 'Tipologi Jungian',
    author: 'Tim Riset Orias',
    updatedAt: 'Desember 2026',
    category: 'Psikologi',
  });
  assert.equal(
    cite,
    'Tim Riset Orias. "Tipologi Jungian" (Desember 2026). Ensiklopedia Orias [Psikologi].'
  );
});
