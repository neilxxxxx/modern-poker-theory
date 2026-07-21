import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadConfig } from '../config.js';

function stamp(now) {
  return now.toISOString().slice(0, 16).replace('T', '-').replace(':', '-');
}

export function backupDatabase({ databasePath, backupDir = 'backups', now = new Date() }) {
  if (!existsSync(databasePath)) throw new Error(`Database file not found: ${databasePath}`);
  mkdirSync(backupDir, { recursive: true });
  const backupPath = join(backupDir, `${stamp(now)}.sqlite`);
  if (existsSync(backupPath)) throw new Error(`Backup already exists: ${backupPath}`);
  copyFileSync(databasePath, backupPath);
  return backupPath;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const config = loadConfig();
  const backupPath = backupDatabase({ databasePath: config.databasePath });
  console.log(`Created backup: ${backupPath}`);
}
