import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ORIAS_MAJOR_ARCANA,
  ORIAS_MINOR_ARCANA,
  ORIAS_TAROT_DECK,
  TAROT_MINOR_SUIT_ORDER,
  drawRandomTarotCards,
  filterTarotDeck,
  getMinorArcanaBySuit,
  getTarotCardById,
} from '../../../lib/catalogs/Metaphysics/tarot.ts';

test('ORIAS_TAROT_DECK contains complete 78 unique Tarot cards (22 Major + 56 Minor)', () => {
  assert.equal(ORIAS_MAJOR_ARCANA.length, 22);
  assert.equal(ORIAS_MINOR_ARCANA.length, 56);
  assert.equal(ORIAS_TAROT_DECK.length, 78);

  const uniqueIds = new Set(ORIAS_TAROT_DECK.map((c) => c.id));
  assert.equal(uniqueIds.size, 78);
});

test('Each Minor Arcana suit contains exactly 14 cards (Ace, 2-10, Page, Knight, Queen, King)', () => {
  for (const suit of TAROT_MINOR_SUIT_ORDER) {
    const cards = getMinorArcanaBySuit(suit);
    assert.equal(cards.length, 14);
    assert.equal(cards[0].rank, 'ace');
    assert.equal(cards[0].pipCount, 1);
    assert.equal(cards[9].rank, '10');
    assert.equal(cards[9].pipCount, 10);
    assert.equal(cards[10].rank, 'page');
    assert.equal(cards[13].rank, 'king');
  }
});

test('getTarotCardById and filterTarotDeck resolve cards accurately across suits and queries', () => {
  const star = getTarotCardById('major-17');
  assert.ok(star);
  assert.equal(star.name, 'The Star');

  const acePentacles = getTarotCardById('pentacles-ace');
  assert.ok(acePentacles);
  assert.equal(acePentacles.element, 'Bumi');

  const swords = filterTarotDeck({ arcana: 'minor', suit: 'swords' });
  assert.equal(swords.length, 14);

  const searchSun = filterTarotDeck({ query: 'Mentari' });
  assert.equal(searchSun.length, 1);
  assert.equal(searchSun[0].id, 'major-19');
});

test('drawRandomTarotCards returns unique cards bounded by pool length and respects reversed flag', () => {
  let seed = 42;
  const deterministicRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const spread = drawRandomTarotCards(3, {
    pool: ORIAS_MAJOR_ARCANA,
    allowReversed: false,
    rng: deterministicRng,
  });

  assert.equal(spread.length, 3);
  assert.equal(new Set(spread.map((d) => d.card.id)).size, 3);
  assert.ok(spread.every((d) => d.reversed === false));

  const clamped = drawRandomTarotCards(100, {
    pool: getMinorArcanaBySuit('cups'),
    allowReversed: true,
    reversedChance: 1,
    rng: deterministicRng,
  });
  assert.equal(clamped.length, 14);
  assert.ok(clamped.every((d) => d.reversed === true));
});
