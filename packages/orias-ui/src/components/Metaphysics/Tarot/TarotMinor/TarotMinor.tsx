import type { ReactNode } from 'react';
import type { OriasTarotCardData, OriasTarotMinorSuit, OriasTarotRank } from '../../../../lib/catalogs/Metaphysics/tarot';

import { AceOfPentacles } from './Pentacles/AceOfPentacles';
import { TwoOfPentacles } from './Pentacles/TwoOfPentacles';
import { ThreeOfPentacles } from './Pentacles/ThreeOfPentacles';
import { FourOfPentacles } from './Pentacles/FourOfPentacles';
import { FiveOfPentacles } from './Pentacles/FiveOfPentacles';
import { SixOfPentacles } from './Pentacles/SixOfPentacles';
import { SevenOfPentacles } from './Pentacles/SevenOfPentacles';
import { EightOfPentacles } from './Pentacles/EightOfPentacles';
import { NineOfPentacles } from './Pentacles/NineOfPentacles';
import { TenOfPentacles } from './Pentacles/TenOfPentacles';
import { PageOfPentacles } from './Pentacles/PageOfPentacles';
import { KnightOfPentacles } from './Pentacles/KnightOfPentacles';
import { QueenOfPentacles } from './Pentacles/QueenOfPentacles';
import { KingOfPentacles } from './Pentacles/KingOfPentacles';

import { AceOfSwords } from './Swords/AceOfSwords';
import { TwoOfSwords } from './Swords/TwoOfSwords';
import { ThreeOfSwords } from './Swords/ThreeOfSwords';
import { FourOfSwords } from './Swords/FourOfSwords';
import { FiveOfSwords } from './Swords/FiveOfSwords';
import { SixOfSwords } from './Swords/SixOfSwords';
import { SevenOfSwords } from './Swords/SevenOfSwords';
import { EightOfSwords } from './Swords/EightOfSwords';
import { NineOfSwords } from './Swords/NineOfSwords';
import { TenOfSwords } from './Swords/TenOfSwords';
import { PageOfSwords } from './Swords/PageOfSwords';
import { KnightOfSwords } from './Swords/KnightOfSwords';
import { QueenOfSwords } from './Swords/QueenOfSwords';
import { KingOfSwords } from './Swords/KingOfSwords';

import { AceOfCups } from './Cups/AceOfCups';
import { TwoOfCups } from './Cups/TwoOfCups';
import { ThreeOfCups } from './Cups/ThreeOfCups';
import { FourOfCups } from './Cups/FourOfCups';
import { FiveOfCups } from './Cups/FiveOfCups';
import { SixOfCups } from './Cups/SixOfCups';
import { SevenOfCups } from './Cups/SevenOfCups';
import { EightOfCups } from './Cups/EightOfCups';
import { NineOfCups } from './Cups/NineOfCups';
import { TenOfCups } from './Cups/TenOfCups';
import { PageOfCups } from './Cups/PageOfCups';
import { KnightOfCups } from './Cups/KnightOfCups';
import { QueenOfCups } from './Cups/QueenOfCups';
import { KingOfCups } from './Cups/KingOfCups';

import { AceOfWands } from './Wands/AceOfWands';
import { TwoOfWands } from './Wands/TwoOfWands';
import { ThreeOfWands } from './Wands/ThreeOfWands';
import { FourOfWands } from './Wands/FourOfWands';
import { FiveOfWands } from './Wands/FiveOfWands';
import { SixOfWands } from './Wands/SixOfWands';
import { SevenOfWands } from './Wands/SevenOfWands';
import { EightOfWands } from './Wands/EightOfWands';
import { NineOfWands } from './Wands/NineOfWands';
import { TenOfWands } from './Wands/TenOfWands';
import { PageOfWands } from './Wands/PageOfWands';
import { KnightOfWands } from './Wands/KnightOfWands';
import { QueenOfWands } from './Wands/QueenOfWands';
import { KingOfWands } from './Wands/KingOfWands';

export { SuitEmblem } from './shared';

type MinorRankKey = Exclude<OriasTarotRank, 'major'>;

const MINOR_CARD_COMPONENTS: Record<
  OriasTarotMinorSuit,
  Record<MinorRankKey, () => ReactNode>
> = {
  pentacles: {
    ace: AceOfPentacles,
    '2': TwoOfPentacles,
    '3': ThreeOfPentacles,
    '4': FourOfPentacles,
    '5': FiveOfPentacles,
    '6': SixOfPentacles,
    '7': SevenOfPentacles,
    '8': EightOfPentacles,
    '9': NineOfPentacles,
    '10': TenOfPentacles,
    page: PageOfPentacles,
    knight: KnightOfPentacles,
    queen: QueenOfPentacles,
    king: KingOfPentacles,
  },
  swords: {
    ace: AceOfSwords,
    '2': TwoOfSwords,
    '3': ThreeOfSwords,
    '4': FourOfSwords,
    '5': FiveOfSwords,
    '6': SixOfSwords,
    '7': SevenOfSwords,
    '8': EightOfSwords,
    '9': NineOfSwords,
    '10': TenOfSwords,
    page: PageOfSwords,
    knight: KnightOfSwords,
    queen: QueenOfSwords,
    king: KingOfSwords,
  },
  cups: {
    ace: AceOfCups,
    '2': TwoOfCups,
    '3': ThreeOfCups,
    '4': FourOfCups,
    '5': FiveOfCups,
    '6': SixOfCups,
    '7': SevenOfCups,
    '8': EightOfCups,
    '9': NineOfCups,
    '10': TenOfCups,
    page: PageOfCups,
    knight: KnightOfCups,
    queen: QueenOfCups,
    king: KingOfCups,
  },
  wands: {
    ace: AceOfWands,
    '2': TwoOfWands,
    '3': ThreeOfWands,
    '4': FourOfWands,
    '5': FiveOfWands,
    '6': SixOfWands,
    '7': SevenOfWands,
    '8': EightOfWands,
    '9': NineOfWands,
    '10': TenOfWands,
    page: PageOfWands,
    knight: KnightOfWands,
    queen: QueenOfWands,
    king: KingOfWands,
  },
};

export function renderMinorArtwork(card: OriasTarotCardData) {
  const suit = card.suit as OriasTarotMinorSuit;
  const rank = (card.rank === 'major' ? 'ace' : card.rank) as MinorRankKey;
  const CardComponent = MINOR_CARD_COMPONENTS[suit]?.[rank] ?? AceOfPentacles;
  return <CardComponent />;
}
