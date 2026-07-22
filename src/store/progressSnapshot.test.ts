import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeServerSnapshot, type ProgressSnapshot } from './progressAdapter.ts';

const current: ProgressSnapshot = {
  completedLessons: [],
  quizAttempts: [],
  xp: 0,
  xpHistory: [{ amount: 5, reason: 'Quiz: module1', timestamp: '2026-01-01T00:00:00.000Z' }],
  unlockedBadges: [],
  lastActiveDate: '2026-01-01',
  streakDays: 1,
  correctAnswerCount: 12,
  currentStreak: 3,
};

test('server snapshot merge preserves client-only progress fields', () => {
  const merged = mergeServerSnapshot(current, {
    completedLessons: ['module1-lesson1'],
    quizAttempts: [],
    xp: 10,
    streakDays: 2,
    lastActiveDate: '2026-01-02',
    unlockedBadges: [{ badgeId: 'first-hand', unlockedAt: '2026-01-02T00:00:00.000Z' }],
  });

  assert.equal(merged.xp, 10);
  assert.deepEqual(merged.completedLessons, ['module1-lesson1']);
  assert.deepEqual(merged.xpHistory, current.xpHistory);
  assert.equal(merged.correctAnswerCount, 12);
  assert.equal(merged.currentStreak, 3);
});
