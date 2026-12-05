import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../../sharedTzolkinArt';
import { WhiteDog } from './WhiteDog';
import { WhiteMirror } from './WhiteMirror';
import { WhiteWind } from './WhiteWind';
import { WhiteWizard } from './WhiteWizard';
import { WhiteWorldbridger } from './WhiteWorldbridger';

export function renderWhiteNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs
) {
  switch (nawal.id) {
    case 'white-wind':
      return <WhiteWind p={p} g={g} />;
    case 'white-worldbridger':
      return <WhiteWorldbridger p={p} g={g} />;
    case 'white-dog':
      return <WhiteDog p={p} g={g} />;
    case 'white-wizard':
      return <WhiteWizard p={p} g={g} />;
    case 'white-mirror':
    default:
      return <WhiteMirror p={p} g={g} />;
  }
}
