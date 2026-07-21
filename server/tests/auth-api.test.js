import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createServer } from 'node:http';
import { initDatabase } from '../db.js';
import { createApp } from '../index.js';
import { createInvite } from '../repositories/invites.js';
import { hashInviteCode } from '../security.js';

const config = {
  sessionSecret: 's'.repeat(64),
  databasePath: ':memory:',
  publicBaseUrl: 'http://localhost',
  port: 0,
  nodeEnv: 'test',
};

async function withServer(fn) {
  const db = new Database(':memory:');
  initDatabase(db);
  createInvite(db, {
    codeHash: hashInviteCode('MPT-8KQ4-X7ZD', config.sessionSecret),
    note: 'test',
    expiresAt: '2099-01-01T00:00:00.000Z',
    createdAt: new Date().toISOString(),
  });
  const app = createApp({ db, config });
  const server = createServer(app);
  await new Promise(resolve => server.listen(0, resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  try {
    await fn({ baseUrl, db });
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

test('register creates a session and prevents invite reuse', async () => {
  await withServer(async ({ baseUrl }) => {
    const response = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'learner', password: 'password123' }),
    });
    assert.equal(response.status, 201);
    assert.match(response.headers.get('set-cookie'), /mpt_session=/);

    const reused = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'other', password: 'password123' }),
    });
    assert.equal(reused.status, 400);
  });
});

test('concurrent register requests can only claim an invite once', async () => {
  await withServer(async ({ baseUrl, db }) => {
    const registrations = await Promise.all([
      fetch(`${baseUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'learner_one', password: 'password123' }),
      }),
      fetch(`${baseUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'learner_two', password: 'password123' }),
      }),
    ]);

    const statuses = registrations.map(response => response.status).sort();
    assert.deepEqual(statuses, [201, 400]);
    assert.equal(db.prepare('SELECT COUNT(*) AS count FROM users').get().count, 1);
  });
});

test('concurrent register requests with different invites reject duplicate nickname as JSON', async () => {
  await withServer(async ({ baseUrl, db }) => {
    createInvite(db, {
      codeHash: hashInviteCode('MPT-2NDV-ALID', config.sessionSecret),
      note: 'second test invite',
      expiresAt: '2099-01-01T00:00:00.000Z',
      createdAt: new Date().toISOString(),
    });

    const registrations = await Promise.all([
      fetch(`${baseUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'learner', password: 'password123' }),
      }),
      fetch(`${baseUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ inviteCode: 'MPT-2NDV-ALID', nickname: 'learner', password: 'password123' }),
      }),
    ]);

    const statuses = registrations.map(response => response.status).sort();
    assert.deepEqual(statuses, [201, 400]);

    const rejected = registrations.find(response => response.status === 400);
    assert.equal(rejected.headers.get('content-type').startsWith('application/json'), true);
    assert.deepEqual(await rejected.json(), { error: 'Nickname is unavailable' });
    assert.equal(db.prepare('SELECT COUNT(*) AS count FROM users WHERE nickname = ?').get('learner').count, 1);
  });
});

test('malformed session cookie returns controlled unauthenticated JSON', async () => {
  await withServer(async ({ baseUrl }) => {
    const response = await fetch(`${baseUrl}/api/me`, { headers: { cookie: 'mpt_session=%' } });
    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), { error: 'Authentication required' });
  });
});

test('login returns generic failure for wrong password and /api/me requires session', async () => {
  await withServer(async ({ baseUrl }) => {
    const unauthenticated = await fetch(`${baseUrl}/api/me`);
    assert.equal(unauthenticated.status, 401);

    const registered = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'learner', password: 'password123' }),
    });
    const cookie = registered.headers.get('set-cookie').split(';')[0];

    const me = await fetch(`${baseUrl}/api/me`, { headers: { cookie } });
    assert.equal(me.status, 200);
    assert.equal((await me.json()).user.nickname, 'learner');

    const badLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ nickname: 'learner', password: 'wrong' }),
    });
    assert.equal(badLogin.status, 401);
    assert.deepEqual(await badLogin.json(), { error: 'Invalid nickname or password' });
  });
});
