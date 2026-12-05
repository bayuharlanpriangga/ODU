import { TheFool } from './TheFool';
import { TheMagician } from './TheMagician';
import { TheHighPriestess } from './TheHighPriestess';
import { TheEmpress } from './TheEmpress';
import { TheEmperor } from './TheEmperor';
import { TheHierophant } from './TheHierophant';
import { TheLovers } from './TheLovers';
import { TheChariot } from './TheChariot';
import { Strength } from './Strength';
import { TheHermit } from './TheHermit';
import { WheelOfFortune } from './WheelOfFortune';
import { Justice } from './Justice';
import { TheHangedMan } from './TheHangedMan';
import { Death } from './Death';
import { Temperance } from './Temperance';
import { TheDevil } from './TheDevil';
import { TheTower } from './TheTower';
import { TheStar } from './TheStar';
import { TheMoon } from './TheMoon';
import { TheSun } from './TheSun';
import { Judgement } from './Judgement';
import { TheWorld } from './TheWorld';

export function renderMajorArtwork(num: number) {
  switch (num) {
    case 0:
      return <TheFool />;
    case 1:
      return <TheMagician />;
    case 2:
      return <TheHighPriestess />;
    case 3:
      return <TheEmpress />;
    case 4:
      return <TheEmperor />;
    case 5:
      return <TheHierophant />;
    case 6:
      return <TheLovers />;
    case 7:
      return <TheChariot />;
    case 8:
      return <Strength />;
    case 9:
      return <TheHermit />;
    case 10:
      return <WheelOfFortune />;
    case 11:
      return <Justice />;
    case 12:
      return <TheHangedMan />;
    case 13:
      return <Death />;
    case 14:
      return <Temperance />;
    case 15:
      return <TheDevil />;
    case 16:
      return <TheTower />;
    case 17:
      return <TheStar />;
    case 18:
      return <TheMoon />;
    case 19:
      return <TheSun />;
    case 20:
      return <Judgement />;
    case 21:
    default:
      return <TheWorld />;
  }
}
