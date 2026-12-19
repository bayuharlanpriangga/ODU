import assert from 'node:assert/strict';
import test from 'node:test';
import {
  abandonQuest,
  acceptQuest,
  advanceQuestProgress,
  claimQuestReward,
  computeActiveQuestAverageProgress,
  filterQuestsByCadence,
  getQuestCounts,
  recordQuestActivity,
  resolveQuestScrollTriggerState,
  type OriasQuestItem,
} from '../../../lib/utils/Modals/questScroll';

const SAMPLE: OriasQuestItem[] = [
  {
    id: 'q-1',
    eventKey: 'habit.complete',
    cadence: 'daily',
    title: 'Target Harian',
    description: 'Selesaikan 2 target.',
    difficulty: 1,
    currentSteps: 0,
    targetSteps: 2,
    stepUnit: 'target',
    rewardExp: 120,
    rewardBloop: 40,
    status: 'available',
  },
  {
    id: 'q-2',
    eventKey: 'focus.session',
    cadence: 'weekly',
    title: 'Misi Mingguan',
    description: 'Selesaikan 4 langkah.',
    difficulty: 2,
    currentSteps: 0,
    targetSteps: 4,
    stepUnit: 'langkah',
    rewardExp: 300,
    rewardBloop: 100,
    status: 'available',
  },
];

test('unaccepted quests never advance progress until explicitly accepted', () => {
  const blocked = advanceQuestProgress(SAMPLE, 'q-1', 2);
  assert.equal(blocked[0].currentSteps, 0);
  assert.equal(resolveQuestScrollTriggerState(blocked), 'sealed');

  const { quests: accepted, accepted: ok } = acceptQuest(SAMPLE, 'q-1');
  assert.equal(ok, true);
  assert.equal(resolveQuestScrollTriggerState(accepted), 'active');

  const halfway = advanceQuestProgress(accepted, 'q-1', 1);
  assert.equal(halfway[0].currentSteps, 1);
  assert.equal(computeActiveQuestAverageProgress(halfway), 50);
  assert.equal(resolveQuestScrollTriggerState(halfway), 'active');
});

test('trigger transitions sealed -> active -> ready -> sealed when all quests are claimed', () => {
  const { quests: accepted } = acceptQuest(SAMPLE, 'q-1');
  const completed = advanceQuestProgress(accepted, 'q-1', 3);
  assert.equal(completed[0].currentSteps, 2);
  assert.equal(resolveQuestScrollTriggerState(completed), 'ready');

  const { quests: afterClaim, claimed } = claimQuestReward(completed, 'q-1');
  assert.ok(claimed);
  assert.equal(claimed.rewardExp, 120);
  assert.equal(resolveQuestScrollTriggerState(afterClaim), 'sealed');
  assert.deepEqual(getQuestCounts(afterClaim), {
    active: 0,
    readyToClaim: 0,
    available: 1,
    claimed: 1,
  });
});

test('acceptQuest enforces maxActive cap and abandonQuest resets progress cleanly', () => {
  const { quests: oneActive } = acceptQuest(SAMPLE, 'q-1', 1);
  const blocked = acceptQuest(oneActive, 'q-2', 1);
  assert.equal(blocked.accepted, false);
  assert.equal(blocked.reason, 'limit-reached');

  const progressed = advanceQuestProgress(oneActive, 'q-1', 1);
  const released = abandonQuest(progressed, 'q-1');
  assert.equal(released[0].status, 'available');
  assert.equal(released[0].currentSteps, 0);
  assert.equal(resolveQuestScrollTriggerState(released), 'sealed');
});

test('filterQuestsByCadence filters cleanly', () => {
  assert.equal(filterQuestsByCadence(SAMPLE, 'all').length, 2);
  assert.equal(filterQuestsByCadence(SAMPLE, 'daily').length, 1);
  assert.equal(filterQuestsByCadence(SAMPLE, 'epic').length, 0);
});

test('recordQuestActivity tracks real-time events ONLY on accepted active quests matching eventKey', () => {
  // Event emitted BEFORE quest is accepted -> ignored completely!
  const beforeAccept = recordQuestActivity(SAMPLE, 'habit.complete', 1);
  assert.equal(beforeAccept.updatedIds.length, 0);
  assert.equal(beforeAccept.quests[0].currentSteps, 0);

  // Accept q-1 ('habit.complete'), keep q-2 ('focus.session') unaccepted
  const { quests: accepted } = acceptQuest(SAMPLE, 'q-1');

  // Unrelated event -> ignored
  const unrelated = recordQuestActivity(accepted, 'focus.session', 1);
  assert.equal(unrelated.updatedIds.length, 0);

  // Matching event 1st time -> 1/2
  const firstHit = recordQuestActivity(accepted, 'habit.complete', 1);
  assert.deepEqual(firstHit.updatedIds, ['q-1']);
  assert.equal(firstHit.newlyCompleted.length, 0);
  assert.equal(firstHit.quests[0].currentSteps, 1);

  // Matching event 2nd time -> 2/2 and newlyCompleted!
  const secondHit = recordQuestActivity(firstHit.quests, 'habit.complete', 1);
  assert.deepEqual(secondHit.updatedIds, ['q-1']);
  assert.equal(secondHit.newlyCompleted.length, 1);
  assert.equal(secondHit.newlyCompleted[0].id, 'q-1');
  assert.equal(resolveQuestScrollTriggerState(secondHit.quests), 'ready');
});
