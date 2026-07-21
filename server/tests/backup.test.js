import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { backupDatabase } from '../cli/backupDb.js';

test('backupDatabase copies sqlite file into timestamped backup path', () => {
  const dir = mkdtempSync(join(tmpdir(), 'mpt-backup-'));
  try {
    const dbPath = join(dir, 'mpt.sqlite');
    const backupDir = join(dir, 'backups');
    writeFileSync(dbPath, 'sqlite-data');
    const backupPath = backupDatabase({ databasePath: dbPath, backupDir, now: new Date('2026-07-21T12:34:00.000Z') });

    assert.equal(existsSync(backupPath), true);
    assert.equal(readdirSync(backupDir).length, 1);
    assert.match(backupPath, /2026-07-21-12-34\.sqlite$/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
