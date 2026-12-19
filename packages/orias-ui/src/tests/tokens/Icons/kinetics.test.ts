import test from 'node:test';
import assert from 'node:assert/strict';
import { ICON_CATALOG } from '../../../lib/catalogs/Icons/uiIcons';
import { getIconKineticProfile } from '../../../lib/tokens/Icons/kinetics';

test('getIconKineticProfile maps every catalog icon to a valid click animation profile', () => {
  const seenTypes = new Set<string>();
  for (const icon of ICON_CATALOG) {
    const profile = getIconKineticProfile(icon.id);
    assert.ok(profile.keyframe.startsWith('orias-icon-'));
    assert.ok(profile.durationMs >= 300);
    seenTypes.add(profile.type);
  }
  assert.equal(seenTypes.size, 5, 'Expected all 5 distinct kinetic profiles in use');
});
