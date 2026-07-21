import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { initDatabase, openDatabase } from '../db.js';
import { loadConfig } from '../config.js';

test('loadConfig requires a strong session secret', () => {
  assert.throws(() => loadConfig({ SESSION_SECRET: 'short' }), /SESSION_SECRET/);
});

test('initDatabase creates required tables', () => {
  const db = new Database(':memory:');
  initDatabase(db);

  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map(row => row.name);
  assert.deepEqual(
    ['invite_codes', 'quiz_attempts', 'sessions', 'unlocked_badges', 'user_progress', 'users'].every(name => tables.includes(name)),
    true,
  );
});

test('openDatabase creates parent directories and initializes schema', () => {
  const directory = mkdtempSync(join(tmpdir(), 'mpt-db-'));
  const databasePath = join(directory, 'nested', 'academy.sqlite');

  try {
    const db = openDatabase({ databasePath });
    const userTable = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'users'").get();

    assert.equal(userTable.name, 'users');
    db.close();
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
