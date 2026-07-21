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

async function setup() {
  const db = new Database(':memory:');
  initDatabase(db);
  createInvite(db, {
    codeHash: hashInviteCode('MPT-8KQ4-X7ZD', config.sessionSecret),
    note: 'test',
    expiresAt: '2099-01-01T00:00:00.000Z',
    createdAt: new Date().toISOString(),
  });
  const server = createServer(createApp({ db, config }));
  await new Promise(resolve => server.listen(0, resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const registered = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'learner', password: 'password123' }),
  });
  const cookie = registered.headers.get('set-cookie').split(';')[0];
  return { baseUrl, cookie, close: () => new Promise(resolve => server.close(resolve)) };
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
