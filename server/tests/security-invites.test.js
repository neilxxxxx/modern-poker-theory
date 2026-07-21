import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { initDatabase } from '../db.js';
import { generateInviteCode, hashInviteCode, hashPassword, verifyPassword } from '../security.js';
import { createInvite, findUsableInvite, markInviteUsed } from '../repositories/invites.js';

const secret = 'x'.repeat(64);

test('generateInviteCode creates readable MPT code', () => {
  assert.match(generateInviteCode(), /^MPT-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
});

test('invite hashes are deterministic and not plaintext', () => {
  const code = 'MPT-8KQ4-X7ZD';
  const hash = hashInviteCode(code, secret);
  assert.equal(hash, hashInviteCode(code, secret));
  assert.notEqual(hash, code);
});

test('password hash verifies correct password only', async () => {
  const stored = await hashPassword('correct horse battery staple', secret);
  assert.equal(await verifyPassword('correct horse battery staple', stored, secret), true);
  assert.equal(await verifyPassword('wrong password', stored, secret), false);
});

test('invite can be used once and expires', () => {
  const db = new Database(':memory:');
  initDatabase(db);
  const codeHash = hashInviteCode('MPT-8KQ4-X7ZD', secret);
  createInvite(db, {
    codeHash,
    note: 'test batch',
    expiresAt: '2099-01-01T00:00:00.000Z',
    createdAt: '2026-01-01T00:00:00.000Z',
  });

  db.prepare(`
    INSERT INTO users (id, nickname, password_hash, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?)
  `).run('user-1', 'tester', 'hash', '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:00.000Z');

  assert.ok(findUsableInvite(db, codeHash, '2026-01-02T00:00:00.000Z'));
  markInviteUsed(db, codeHash, 'user-1', '2026-01-02T00:00:00.000Z');
  assert.equal(findUsableInvite(db, codeHash, '2026-01-03T00:00:00.000Z'), null);
});
