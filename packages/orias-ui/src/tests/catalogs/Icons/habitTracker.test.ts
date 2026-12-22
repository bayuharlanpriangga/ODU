import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ORIAS_HABIT_CATEGORIES,
  ORIAS_HABIT_ICONS,
  filterHabitIcons,
  getHabitIconById,
} from '../../../lib/catalogs/Icons/habitTracker';

describe('habitTrackerIcons catalog', () => {
  it('defines 72 unique Habit Tracker icons evenly across 12 English 1-word categories', () => {
    assert.equal(ORIAS_HABIT_CATEGORIES.length, 12);
    assert.deepEqual(
      ORIAS_HABIT_CATEGORIES.map((cat) => cat.label),
      [
        'Nutrition',
        'Fitness',
        'Health',
        'Sleep',
        'Mental',
        'Learning',
        'Focus',
        'Creative',
        'Finance',
        'Home',
        'Social',
        'Spiritual',
      ]
    );
    assert.equal(ORIAS_HABIT_ICONS.length, 72);

    const uniqueIds = new Set(ORIAS_HABIT_ICONS.map((item) => item.id));
    assert.equal(uniqueIds.size, 72);

    for (const cat of ORIAS_HABIT_CATEGORIES) {
      assert.equal(cat.label.includes(' '), false, `Category ${cat.label} must be 1 word`);
      assert.equal(cat.label.includes('&'), false, `Category ${cat.label} must not combine with &`);
      assert.equal(filterHabitIcons(cat.id).length, 6, `Category ${cat.id} should have 6 icons`);
    }
  });

  it('resolves icons by ID and filters accurately by category and keyword', () => {
    const water = getHabitIconById('minum-air');
    assert.equal(water?.category, 'nutrisi');
    assert.equal(getHabitIconById('unknown-id'), undefined);

    const gymMatches = filterHabitIcons('olahraga', 'dumbbell');
    assert.equal(gymMatches.length, 1);
    assert.equal(gymMatches[0].id, 'gym');
  });
});
