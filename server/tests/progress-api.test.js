import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createServer } from 'node:http';
import { initDatabase } from '../db.js';
import { createApp } from '../index.js';
import { createInvite } from '../repositories/invites.js';
import { hashInviteCode } from '../security.js';

const config = {
  sessionSecret: 'p'.repeat(64),
  databasePath: ':memory:',
  publicBaseUrl: 'http://localhost',
  port: 0,
  nodeEnv: 'test',
};

async function setup(extraUsers = []) {
  const db = new Database(':memory:');
  initDatabase(db);
  const users = [{ inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'learner', password: 'password123' }, ...extraUsers];
  for (const user of users) {
    createInvite(db, {
      codeHash: hashInviteCode(user.inviteCode, config.sessionSecret),
      note: 'test',
      expiresAt: '2099-01-01T00:00:00.000Z',
      createdAt: new Date().toISOString(),
    });
  }
  const server = createServer(createApp({ db, config }));
  await new Promise(resolve => server.listen(0, resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const cookies = [];
  for (const user of users) {
    const registered = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(user),
    });
    cookies.push(registered.headers.get('set-cookie').split(';')[0]);
  }
  return { db, baseUrl, cookie: cookies[0], cookies, close: () => new Promise(resolve => server.close(resolve)) };
}

test('progress API requires auth and stores lesson progress', async () => {
  const { baseUrl, cookie, close } = await setup();
  try {
    const denied = await fetch(`${baseUrl}/api/me/progress`);
    assert.equal(denied.status, 401);

    const update = await fetch(`${baseUrl}/api/me/progress`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json', cookie },
      body: JSON.stringify({ completedLessons: ['module1-lesson1'], quizAttempts: [] }),
    });
    assert.equal(update.status, 200);
    assert.equal((await update.json()).progress.completedLessons.includes('module1-lesson1'), true);

    const loaded = await fetch(`${baseUrl}/api/me/progress`, { headers: { cookie } });
    assert.deepEqual((await loaded.json()).progress.completedLessons, ['module1-lesson1']);
  } finally {
    await close();
  }
});

test('migration unions lessons, dedupes quiz attempts, and does not trust client xp', async () => {
  const { baseUrl, cookie, close } = await setup();
  try {
    const response = await fetch(`${baseUrl}/api/me/progress/migrate`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', cookie },
      body: JSON.stringify({
        completedLessons: ['module1-lesson1', 'module1-lesson1'],
        quizAttempts: [
          { id: 'attempt-1', moduleId: 'module1', startedAt: '2026-01-01T00:00:00.000Z', completedAt: '2026-01-01T00:01:00.000Z', answers: [], score: 100, xpEarned: 9999, passed: true },
          { id: 'attempt-1', moduleId: 'module1', startedAt: '2026-01-01T00:00:00.000Z', completedAt: '2026-01-01T00:02:00.000Z', answers: [], score: 100, xpEarned: 9999, passed: true },
        ],
        xp: 999999,
        unlockedBadges: [{ badgeId: 'first-hand', unlockedAt: '2026-01-01T00:00:00.000Z' }],
      }),
    });

    assert.equal(response.status, 200);
    const { progress } = await response.json();
    assert.deepEqual(progress.completedLessons, ['module1-lesson1']);
    assert.equal(progress.quizAttempts.length, 1);
    assert.notEqual(progress.xp, 999999);
  } finally {
    await close();
  }
});

test('progress discards fake lessons and forged quiz reward fields', async () => {
  const { baseUrl, cookie, close } = await setup();
  try {
    const response = await fetch(`${baseUrl}/api/me/progress/migrate`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', cookie },
      body: JSON.stringify({
        completedLessons: ['module1-lesson1', 'fake-lesson-999'],
        quizAttempts: [
          {
            id: 'forged-attempt',
            moduleId: 'module999',
            startedAt: '2026-01-01T00:00:00.000Z',
            completedAt: '2026-01-01T00:01:00.000Z',
            answers: Array.from({ length: 500 }, () => ({ correct: true })),
            score: 100,
            xpEarned: 9999,
            passed: true,
          },
        ],
        xp: 999999,
        unlockedBadges: [
          { badgeId: 'mathematician', unlockedAt: '2026-01-01T00:00:00.000Z' },
          { badgeId: 'perfect-score', unlockedAt: '2026-01-01T00:00:00.000Z' },
        ],
      }),
    });

    assert.equal(response.status, 200);
    const { progress } = await response.json();
    assert.deepEqual(progress.completedLessons, ['module1-lesson1']);
    assert.equal(progress.quizAttempts.length, 0);
    assert.equal(progress.xp, 10);
    assert.deepEqual(progress.unlockedBadges, []);
  } finally {
    await close();
  }
});

test('progress requires quiz pass flag to match score threshold before awarding quiz XP and badges', async () => {
  const { baseUrl, cookie, close } = await setup();
  try {
    const response = await fetch(`${baseUrl}/api/me/progress/migrate`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', cookie },
      body: JSON.stringify({
        completedLessons: [],
        quizAttempts: [
          { id: 'low-score-pass', moduleId: 'module1', startedAt: '2026-01-01T00:00:00.000Z', completedAt: '2026-01-01T00:01:00.000Z', answers: [{ correct: true }], score: 69, xpEarned: 9999, passed: true },
          { id: 'high-score-fail', moduleId: 'module2', startedAt: '2026-01-01T00:00:00.000Z', completedAt: '2026-01-01T00:02:00.000Z', answers: [{ correct: true }], score: 100, xpEarned: 9999, passed: false },
        ],
        unlockedBadges: [{ badgeId: 'perfect-score', unlockedAt: '2026-01-01T00:00:00.000Z' }],
      }),
    });

    assert.equal(response.status, 200);
    const { progress } = await response.json();
    assert.equal(progress.quizAttempts.length, 0);
    assert.equal(progress.xp, 0);
    assert.deepEqual(progress.unlockedBadges, []);
  } finally {
    await close();
  }
});

test('server progress preserves curriculum lesson and quiz rewards plus speed badge', async () => {
  const { baseUrl, cookie, close } = await setup();
  try {
    const response = await fetch(`${baseUrl}/api/me/progress`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json', cookie },
      body: JSON.stringify({
        completedLessons: ['module10-lesson1'],
        quizAttempts: [{
          id: 'module10-perfect-fast',
          moduleId: 'module10',
          startedAt: '2026-01-01T00:00:00.000Z',
          completedAt: '2026-01-01T00:01:00.000Z',
          answers: [
            { questionId: 'm10q1', correct: true },
            { questionId: 'm10q2', correct: true },
            { questionId: 'm10q3', correct: true },
            { questionId: 'm10q4', correct: true },
            { questionId: 'm10q5', correct: true },
            { questionId: 'm10q6', correct: true },
            { questionId: 'm10q7', correct: true },
            { questionId: 'm10q8', correct: true },
          ],
          score: 100,
          passed: true,
        }],
      }),
    });

    assert.equal(response.status, 200);
    const { progress } = await response.json();
    assert.equal(progress.xp, 295);
    assert.equal(progress.unlockedBadges.some(badge => badge.badgeId === 'mathematician'), true);
    assert.equal(progress.unlockedBadges.some(badge => badge.badgeId === 'perfect-score'), true);
    assert.equal(progress.unlockedBadges.some(badge => badge.badgeId === 'speed-demon'), true);
  } finally {
    await close();
  }
});

test('progress remains isolated per user', async () => {
  const { baseUrl, cookies, close } = await setup([
    { inviteCode: 'MPT-2ABC-DEFG', nickname: 'second', password: 'password123' },
  ]);
  try {
    const firstUpdate = await fetch(`${baseUrl}/api/me/progress`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json', cookie: cookies[0] },
      body: JSON.stringify({ completedLessons: ['module1-lesson1'], quizAttempts: [] }),
    });
    assert.equal(firstUpdate.status, 200);

    const secondUpdate = await fetch(`${baseUrl}/api/me/progress`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json', cookie: cookies[1] },
      body: JSON.stringify({ completedLessons: ['module2-lesson1'], quizAttempts: [] }),
    });
    assert.equal(secondUpdate.status, 200);

    const firstLoaded = await fetch(`${baseUrl}/api/me/progress`, { headers: { cookie: cookies[0] } });
    const secondLoaded = await fetch(`${baseUrl}/api/me/progress`, { headers: { cookie: cookies[1] } });

    assert.deepEqual((await firstLoaded.json()).progress.completedLessons, ['module1-lesson1']);
    assert.deepEqual((await secondLoaded.json()).progress.completedLessons, ['module2-lesson1']);
  } finally {
    await close();
  }
});

test('progress persistence prunes stored quiz attempts beyond the newest 100 per user', async () => {
  const { db, baseUrl, cookie, close } = await setup();
  try {
    const attempts = Array.from({ length: 100 }, (_, index) => ({
      id: `attempt-${String(index).padStart(3, '0')}`,
      moduleId: 'module1',
      startedAt: `2026-01-01T00:${String(index).padStart(2, '0')}:00.000Z`,
      completedAt: `2026-01-01T00:${String(index).padStart(2, '0')}:30.000Z`,
      answers: [],
      score: 70,
      passed: true,
    }));

    const firstResponse = await fetch(`${baseUrl}/api/me/progress/migrate`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', cookie },
      body: JSON.stringify({ completedLessons: [], quizAttempts: attempts }),
    });
    assert.equal(firstResponse.status, 200);

    const secondResponse = await fetch(`${baseUrl}/api/me/progress/migrate`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', cookie },
      body: JSON.stringify({
        completedLessons: [],
        quizAttempts: [{
          id: 'attempt-100',
          moduleId: 'module1',
          startedAt: '2026-01-01T01:40:00.000Z',
          completedAt: '2026-01-01T01:40:30.000Z',
          answers: [],
          score: 70,
          passed: true,
        }],
      }),
    });
    assert.equal(secondResponse.status, 200);

    const storedCount = db.prepare('SELECT COUNT(*) AS count FROM quiz_attempts').get().count;
    assert.equal(storedCount, 100);
    assert.equal(db.prepare("SELECT COUNT(*) AS count FROM quiz_attempts WHERE id = 'attempt-000'").get().count, 0);
  } finally {
    await close();
  }
});
