import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../../sharedTzolkinArt';
import { YellowHuman } from './YellowHuman';
import { YellowSeed } from './YellowSeed';
import { YellowStar } from './YellowStar';
import { YellowSun } from './YellowSun';
import { YellowWarrior } from './YellowWarrior';

export function renderYellowNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs
) {
  switch (nawal.id) {
    case 'yellow-seed':
      return <YellowSeed p={p} g={g} />;
    case 'yellow-star':
      return <YellowStar p={p} g={g} />;
    case 'yellow-human':
      return <YellowHuman p={p} g={g} />;
    case 'yellow-warrior':
      return <YellowWarrior p={p} g={g} />;
    case 'yellow-sun':
    default:
      return <YellowSun p={p} g={g} />;
  }
}
