import { loadConfig } from '../config.js';
import { openDatabase } from '../db.js';
import { createInvite } from '../repositories/invites.js';
import { generateInviteCode, hashInviteCode } from '../security.js';

function argValue(name, fallback) {
  const index = process.argv.indexOf(name);
  return index === -1 ? fallback : process.argv[index + 1];
}

const count = Number(argValue('--count', '1'));
const expiresDays = Number(argValue('--expires-days', '30'));
const note = argValue('--note', null);

if (!Number.isInteger(count) || count < 1 || count > 100) {
  throw new Error('--count must be an integer between 1 and 100');
}

const config = loadConfig();
const db = openDatabase(config);
const createdAt = new Date().toISOString();
const expiresAt = new Date(Date.now() + expiresDays * 86400000).toISOString();
const codes = [];

for (let i = 0; i < count; i += 1) {
  const code = generateInviteCode();
  createInvite(db, {
    codeHash: hashInviteCode(code, config.sessionSecret),
    note,
    expiresAt,
    createdAt,
  });
  codes.push(code);
}

console.log(`Generated ${codes.length} invite code${codes.length === 1 ? '' : 's'}:`);
for (const code of codes) console.log(code);
console.log(`Expires at: ${expiresAt}`);
