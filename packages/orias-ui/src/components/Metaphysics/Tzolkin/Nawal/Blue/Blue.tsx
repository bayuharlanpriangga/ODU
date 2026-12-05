import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../../sharedTzolkinArt';
import { BlueEagle } from './BlueEagle';
import { BlueHand } from './BlueHand';
import { BlueMonkey } from './BlueMonkey';
import { BlueNight } from './BlueNight';
import { BlueStorm } from './BlueStorm';

export function renderBlueNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs
) {
  switch (nawal.id) {
    case 'blue-night':
      return <BlueNight p={p} g={g} />;
    case 'blue-hand':
      return <BlueHand p={p} g={g} />;
    case 'blue-monkey':
      return <BlueMonkey p={p} g={g} />;
    case 'blue-eagle':
      return <BlueEagle p={p} g={g} />;
    case 'blue-storm':
    default:
      return <BlueStorm p={p} g={g} />;
  }
}
