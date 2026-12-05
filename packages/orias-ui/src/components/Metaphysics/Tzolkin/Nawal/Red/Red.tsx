import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../../sharedTzolkinArt';
import { RedDragon } from './RedDragon';
import { RedEarth } from './RedEarth';
import { RedMoon } from './RedMoon';
import { RedSerpent } from './RedSerpent';
import { RedSkywalker } from './RedSkywalker';

export function renderRedNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs
) {
  switch (nawal.id) {
    case 'red-dragon':
      return <RedDragon p={p} g={g} />;
    case 'red-serpent':
      return <RedSerpent p={p} g={g} />;
    case 'red-moon':
      return <RedMoon p={p} g={g} />;
    case 'red-skywalker':
      return <RedSkywalker p={p} g={g} />;
    case 'red-earth':
    default:
      return <RedEarth p={p} g={g} />;
  }
}
