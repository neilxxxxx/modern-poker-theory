# Self-Hosted Web MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a minimal self-hosted web MVP where external learners can access MPT Academy through Cloudflare Tunnel, register with one-time invite codes, log in with nickname/password, and keep per-user learning progress on the owner's computer.

**Architecture:** Keep the existing React/Vite app as the learning UI and add a local Node/Express API under `server/`. Store users, sessions, invites, and progress in a local SQLite file at `data/mpt-academy.sqlite`; anonymous users keep localStorage, while authenticated users sync through API endpoints. Cloudflare Tunnel points to the local Express app, which serves the built frontend and `/api/*` routes.

**Tech Stack:** React 19, Vite 8, TypeScript 6 frontend, Node.js ESM backend, Express, better-sqlite3, built-in `node:crypto` scrypt/HMAC/randomBytes, built-in `node:test`, SQLite, Cloudflare Tunnel.

## Global Constraints

- First version runs from the user's own computer and is exposed through Cloudflare Tunnel.
- Backend lives under `server/` and is the only component that reads secrets or writes SQLite.
- Database path defaults to `data/mpt-academy.sqlite`.
- Do not commit `.env`, SQLite database files, or backup files.
- Commit `.env.example` with placeholder values.
- Required environment variables are `SESSION_SECRET`, `DATABASE_PATH`, and `PUBLIC_BASE_URL`.
- Account model is one-time invite registration plus nickname/password login.
- Invite codes are dynamically generated, single-use, and expire after 30 days by default.
- Store invite hashes, not plaintext invite codes.
- Store password hashes, not plaintext passwords.
- Use httpOnly cookie sessions; session IDs are random high-entropy values and only session ID hashes are stored in the database.
- Cookie defaults: `HttpOnly`, `SameSite=Lax`, and `Secure` when accessed over HTTPS.
- All `/api/me/*` endpoints require a valid session.
- Anonymous users may continue using localStorage for trial usage.
- Authenticated users use server-backed progress.
- First login migrates existing localStorage progress through `POST /api/me/progress/migrate`.
- Progress merge strategy: completed lessons are unioned; quiz attempts are deduped by attempt ID and newest 100 kept; XP and badges are computed/validated by the backend, not trusted from localStorage.
- Streak values from localStorage are not trusted as reward source.
- No public HTTP invite-management endpoint in MVP; use CLI invite generation.
- Use parameterized SQL queries.
- Validate API request bodies at server boundary.
- Limit auth error detail; do not reveal whether nickname or password was specifically wrong.
- Keep future WeChat mini program path open by keying progress by `user_id` and keeping auth behind API endpoints.
- Do not implement payment, admin dashboard, email verification, password reset, OAuth login, WeChat login, cloud database, or cloud deployment in this MVP.

---

## File Structure

Create or modify these files:

- Modify: `package.json`
  - Add backend dependencies and scripts.
- Modify: `.gitignore`
  - Ignore `.env`, SQLite data files, and backups.
- Create: `.env.example`
  - Document required runtime configuration.
- Create: `server/config.js`
  - Load and validate backend runtime config.
- Create: `server/db.js`
  - Open SQLite database, enable foreign keys, apply schema, expose prepared helpers.
- Create: `server/schema.sql`
  - Define users, invites, sessions, user_progress, quiz_attempts, unlocked_badges tables.
- Create: `server/security.js`
  - Invite hashing, session hashing, password hashing/verification, random code/session generation.
- Create: `server/cookies.js`
  - Parse cookies and build secure session cookie headers.
- Create: `server/repositories/users.js`
  - User persistence helpers.
- Create: `server/repositories/invites.js`
  - Invite persistence helpers.
- Create: `server/repositories/sessions.js`
  - Session persistence helpers.
- Create: `server/repositories/progress.js`
  - Progress, quiz attempt, and badge persistence helpers.
- Create: `server/progressRules.js`
  - Canonical progress merge/recalculation rules.
- Create: `server/auth.js`
  - Express auth middleware and route handlers.
- Create: `server/progressRoutes.js`
  - Express progress route handlers.
- Create: `server/index.js`
  - Express app, API routes, static frontend serving.
- Create: `server/cli/createInvites.js`
  - CLI invite generation.
- Create: `server/cli/backupDb.js`
  - CLI SQLite backup.
- Create: `server/scripts/dev.js`
  - Local development runner for API + Vite frontend.
- Create: `server/tests/*.test.js`
  - Node test coverage for invite/auth/progress behavior.
- Create: `src/api/client.ts`
  - Fetch wrapper for `/api/*` calls.
- Create: `src/auth/AuthProvider.tsx`
  - Auth state provider and login/register/logout actions.
- Create: `src/auth/authCopy.ts`
  - English/Chinese auth UI copy.
- Create: `src/pages/Login.tsx`
  - Login form.
- Create: `src/pages/Register.tsx`
  - Invite registration form.
- Create: `src/store/progressSnapshot.ts`
  - Snapshot import/export and canonical conversion helpers for the existing Zustand store.
- Create: `src/store/ProgressSync.tsx`
  - Synchronize authenticated progress with backend.
- Modify: `src/store/progressStore.ts`
  - Add snapshot replace/export hooks and keep existing localStorage behavior.
- Modify: `src/App.tsx`
  - Add auth routes and progress sync component.
- Modify: `src/main.tsx`
  - Wrap app with `AuthProvider`.
- Modify: `src/components/layout/Navbar.tsx`
  - Show login/register or current nickname/logout.
- Modify: `src/pages/Landing.tsx`, `src/pages/Progress.tsx`, `src/pages/Lesson.tsx`, `src/components/quiz/QuizEngine.tsx`
  - Ensure progress changes flow through store APIs that can sync.
- Create: `docs/self-hosted-mvp.md`
  - Operator guide for setup, running, Cloudflare Tunnel, invites, backup.

---

### Task 1: Backend dependencies, config, schema, and database foundation

**Files:**
- Modify: `package.json`
- Modify: `.gitignore`
- Create: `.env.example`
- Create: `server/config.js`
- Create: `server/schema.sql`
- Create: `server/db.js`
- Create: `server/tests/db.test.js`

**Interfaces:**
- Produces: `loadConfig(overrides?: object): AppConfig`
- Produces: `openDatabase(config?: AppConfig): Database.Database`
- Produces: `initDatabase(db: Database.Database): void`
- Consumes: no earlier task interfaces.

- [ ] **Step 1: Install backend dependency**

Run:

```bash
npm install express better-sqlite3
```

Expected:
- `package.json` gains runtime dependencies `express` and `better-sqlite3`.
- `package-lock.json` updates.

- [ ] **Step 2: Add server scripts**

Modify `package.json` scripts to include:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "server:start": "node server/index.js",
    "app:dev": "node server/scripts/dev.js",
    "app:start": "npm run build && node server/index.js",
    "invite:create": "node server/cli/createInvites.js",
    "db:backup": "node server/cli/backupDb.js",
    "test:server": "node --test server/tests/*.test.js"
  }
}
```

Keep existing scripts intact.

- [ ] **Step 3: Ignore secrets and runtime data**

Add these lines to `.gitignore`:

```gitignore
.env
.env.local
data/*.sqlite
data/*.sqlite-*
backups/
```

- [ ] **Step 4: Add `.env.example`**

Create `.env.example`:

```text
SESSION_SECRET=replace-with-a-long-random-secret
DATABASE_PATH=data/mpt-academy.sqlite
PUBLIC_BASE_URL=http://localhost:3000
PORT=3000
NODE_ENV=development
```

- [ ] **Step 5: Create config loader**

Create `server/config.js`:

```js
import process from 'node:process';

export function loadConfig(overrides = {}) {
  const env = { ...process.env, ...overrides };
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error('SESSION_SECRET must be at least 32 characters');
  }

  return {
    sessionSecret,
    databasePath: env.DATABASE_PATH || 'data/mpt-academy.sqlite',
    publicBaseUrl: env.PUBLIC_BASE_URL || 'http://localhost:3000',
    port: Number(env.PORT || 3000),
    nodeEnv: env.NODE_ENV || 'development',
  };
}
```

- [ ] **Step 6: Create SQL schema**

Create `server/schema.sql`:

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  nickname TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS invite_codes (
  id TEXT PRIMARY KEY,
  code_hash TEXT NOT NULL UNIQUE,
  note TEXT,
  expires_at TEXT NOT NULL,
  used_by_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  used_at TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS user_progress (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  completed_lessons_json TEXT NOT NULL DEFAULT '[]',
  xp INTEGER NOT NULL DEFAULT 0,
  streak_days INTEGER NOT NULL DEFAULT 0,
  last_active_date TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_id TEXT NOT NULL,
  score INTEGER NOT NULL,
  passed INTEGER NOT NULL,
  xp_earned INTEGER NOT NULL,
  answers_json TEXT NOT NULL,
  started_at TEXT NOT NULL,
  completed_at TEXT,
  PRIMARY KEY (id, user_id)
);

CREATE TABLE IF NOT EXISTS unlocked_badges (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  badge_id TEXT NOT NULL,
  unlocked_at TEXT NOT NULL,
  PRIMARY KEY (user_id, badge_id)
);

CREATE INDEX IF NOT EXISTS idx_invite_codes_code_hash ON invite_codes(code_hash);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user_id ON quiz_attempts(user_id);
```

- [ ] **Step 7: Create DB opener**

Create `server/db.js`:

```js
import Database from 'better-sqlite3';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConfig } from './config.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const schemaPath = resolve(__dirname, 'schema.sql');

export function openDatabase(config = loadConfig()) {
  mkdirSync(dirname(config.databasePath), { recursive: true });
  const db = new Database(config.databasePath);
  initDatabase(db);
  return db;
}

export function initDatabase(db) {
  db.pragma('foreign_keys = ON');
  db.exec(readFileSync(schemaPath, 'utf8'));
}
```

- [ ] **Step 8: Write DB foundation tests**

Create `server/tests/db.test.js`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { initDatabase } from '../db.js';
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
```

- [ ] **Step 9: Run RED/GREEN verification**

Run before implementation if using strict TDD by temporarily creating tests first. After implementation, run:

```bash
npm run test:server
npm run build
```

Expected:
- `npm run test:server` passes.
- `npm run build` passes.

- [ ] **Step 10: Commit**

```bash
git add package.json package-lock.json .gitignore .env.example server/config.js server/schema.sql server/db.js server/tests/db.test.js
git commit -m "feat: add self-hosted backend foundation"
```

---

### Task 2: Security utilities, invite CLI, and backup CLI

**Files:**
- Create: `server/security.js`
- Create: `server/repositories/invites.js`
- Create: `server/cli/createInvites.js`
- Create: `server/cli/backupDb.js`
- Create: `server/tests/security-invites.test.js`
- Create: `server/tests/backup.test.js`

**Interfaces:**
- Consumes: `openDatabase(config)` from `server/db.js`.
- Produces: `hashPassword(password, secret): Promise<string>`
- Produces: `verifyPassword(password, stored, secret): Promise<boolean>`
- Produces: `hashInviteCode(code, secret): string`
- Produces: `hashSessionId(sessionId, secret): string`
- Produces: `generateInviteCode(): string`
- Produces: `createInvite(db, { codeHash, note, expiresAt, createdAt }): void`
- Produces: `findUsableInvite(db, codeHash, now): Invite | null`
- Produces: CLI `npm run invite:create -- --count 10`
- Produces: CLI `npm run db:backup`

- [ ] **Step 1: Write security tests first**

Create `server/tests/security-invites.test.js`:

```js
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

  assert.ok(findUsableInvite(db, codeHash, '2026-01-02T00:00:00.000Z'));
  markInviteUsed(db, codeHash, 'user-1', '2026-01-02T00:00:00.000Z');
  assert.equal(findUsableInvite(db, codeHash, '2026-01-03T00:00:00.000Z'), null);
});
```

- [ ] **Step 2: Run tests to verify RED**

Run:

```bash
npm run test:server
```

Expected: fails because `server/security.js` and invite repository functions do not exist.

- [ ] **Step 3: Implement security utilities**

Create `server/security.js`:

```js
import { createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);
const INVITE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateId(prefix) {
  return `${prefix}_${randomBytes(16).toString('hex')}`;
}

export function generateSessionId() {
  return randomBytes(32).toString('base64url');
}

export function generateInviteCode() {
  const chars = Array.from(randomBytes(8), byte => INVITE_ALPHABET[byte % INVITE_ALPHABET.length]);
  return `MPT-${chars.slice(0, 4).join('')}-${chars.slice(4, 8).join('')}`;
}

export function hashInviteCode(code, secret) {
  return createHmac('sha256', secret).update(code.trim().toUpperCase()).digest('hex');
}

export function hashSessionId(sessionId, secret) {
  return createHmac('sha256', secret).update(sessionId).digest('hex');
}

export async function hashPassword(password, secret) {
  const salt = randomBytes(16).toString('base64url');
  const derived = await scryptAsync(`${secret}:${password}`, salt, 64);
  return `scrypt$${salt}$${Buffer.from(derived).toString('base64url')}`;
}

export async function verifyPassword(password, stored, secret) {
  const [scheme, salt, expectedValue] = stored.split('$');
  if (scheme !== 'scrypt' || !salt || !expectedValue) return false;
  const actual = await scryptAsync(`${secret}:${password}`, salt, 64);
  const expected = Buffer.from(expectedValue, 'base64url');
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
```

- [ ] **Step 4: Implement invite repository**

Create `server/repositories/invites.js`:

```js
import { generateId } from '../security.js';

export function createInvite(db, { codeHash, note = null, expiresAt, createdAt }) {
  db.prepare(`
    INSERT INTO invite_codes (id, code_hash, note, expires_at, created_at)
    VALUES (@id, @codeHash, @note, @expiresAt, @createdAt)
  `).run({ id: generateId('inv'), codeHash, note, expiresAt, createdAt });
}

export function findUsableInvite(db, codeHash, now) {
  return db.prepare(`
    SELECT * FROM invite_codes
    WHERE code_hash = ? AND used_at IS NULL AND expires_at > ?
  `).get(codeHash, now) ?? null;
}

export function markInviteUsed(db, codeHash, userId, usedAt) {
  db.prepare(`
    UPDATE invite_codes
    SET used_by_user_id = ?, used_at = ?
    WHERE code_hash = ? AND used_at IS NULL
  `).run(userId, usedAt, codeHash);
}
```

- [ ] **Step 5: Implement invite CLI**

Create `server/cli/createInvites.js`:

```js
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
```

- [ ] **Step 6: Write and implement backup CLI test**

Create `server/tests/backup.test.js`:

```js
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
```

Create `server/cli/backupDb.js`:

```js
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
```

- [ ] **Step 7: Verify tests and build**

Run:

```bash
npm run test:server
npm run build
```

Expected: both pass.

- [ ] **Step 8: Commit**

```bash
git add server/security.js server/repositories/invites.js server/cli/createInvites.js server/cli/backupDb.js server/tests/security-invites.test.js server/tests/backup.test.js
git commit -m "feat: add invite and backup utilities"
```

---

### Task 3: User/session repositories and auth API

**Files:**
- Create: `server/cookies.js`
- Create: `server/repositories/users.js`
- Create: `server/repositories/sessions.js`
- Create: `server/auth.js`
- Create: `server/index.js`
- Create: `server/tests/auth-api.test.js`

**Interfaces:**
- Consumes: `hashPassword`, `verifyPassword`, `hashInviteCode`, `hashSessionId`, `generateSessionId`, `generateId` from `server/security.js`.
- Consumes: invite repository functions from Task 2.
- Produces: Express routes `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/me`.
- Produces: `requireAuth(req, res, next)` middleware.
- Produces: `createApp({ db, config }): Express.Application`.

- [ ] **Step 1: Write auth API tests**

Create `server/tests/auth-api.test.js`:

```js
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
```

- [ ] **Step 2: Run tests to verify RED**

Run:

```bash
npm run test:server
```

Expected: fails because `createApp` and auth modules do not exist.

- [ ] **Step 3: Implement repositories**

Create `server/repositories/users.js`:

```js
import { generateId } from '../security.js';

export function createUser(db, { nickname, passwordHash, now }) {
  const user = { id: generateId('usr'), nickname, passwordHash, now };
  db.prepare(`
    INSERT INTO users (id, nickname, password_hash, created_at, updated_at)
    VALUES (@id, @nickname, @passwordHash, @now, @now)
  `).run(user);
  return findUserById(db, user.id);
}

export function findUserByNickname(db, nickname) {
  return db.prepare('SELECT id, nickname, password_hash AS passwordHash, created_at AS createdAt, updated_at AS updatedAt FROM users WHERE nickname = ? COLLATE NOCASE').get(nickname) ?? null;
}

export function findUserById(db, id) {
  return db.prepare('SELECT id, nickname, created_at AS createdAt, updated_at AS updatedAt FROM users WHERE id = ?').get(id) ?? null;
}
```

Create `server/repositories/sessions.js`:

```js
export function createSession(db, { idHash, userId, expiresAt, createdAt }) {
  db.prepare(`
    INSERT INTO sessions (id_hash, user_id, expires_at, created_at)
    VALUES (?, ?, ?, ?)
  `).run(idHash, userId, expiresAt, createdAt);
}

export function findSessionUser(db, idHash, now) {
  return db.prepare(`
    SELECT users.id, users.nickname
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.id_hash = ? AND sessions.expires_at > ?
  `).get(idHash, now) ?? null;
}

export function deleteSession(db, idHash) {
  db.prepare('DELETE FROM sessions WHERE id_hash = ?').run(idHash);
}
```

- [ ] **Step 4: Implement cookie helpers**

Create `server/cookies.js`:

```js
export const SESSION_COOKIE = 'mpt_session';

export function parseCookies(header = '') {
  return Object.fromEntries(
    header.split(';')
      .map(part => part.trim())
      .filter(Boolean)
      .map(part => {
        const index = part.indexOf('=');
        return [decodeURIComponent(part.slice(0, index)), decodeURIComponent(part.slice(index + 1))];
      }),
  );
}

export function sessionCookie(sessionId, { secure, maxAgeSeconds }) {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(sessionId)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

export function clearSessionCookie({ secure }) {
  const parts = [`${SESSION_COOKIE}=`, 'Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=0'];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}
```

- [ ] **Step 5: Implement auth routes and middleware**

Create `server/auth.js`:

```js
import express from 'express';
import { clearSessionCookie, parseCookies, sessionCookie, SESSION_COOKIE } from './cookies.js';
import { findUsableInvite, markInviteUsed } from './repositories/invites.js';
import { createSession, deleteSession, findSessionUser } from './repositories/sessions.js';
import { createUser, findUserByNickname } from './repositories/users.js';
import { generateSessionId, hashInviteCode, hashPassword, hashSessionId, verifyPassword } from './security.js';

const SESSION_DAYS = 30;
const SESSION_SECONDS = SESSION_DAYS * 86400;

function isStrongEnoughPassword(password) {
  return typeof password === 'string' && password.length >= 8;
}

function isValidNickname(nickname) {
  return typeof nickname === 'string' && /^[\p{Letter}\p{Number}_-]{2,24}$/u.test(nickname);
}

function wantsSecureCookie(req, config) {
  return config.publicBaseUrl.startsWith('https://') || req.secure || req.headers['x-forwarded-proto'] === 'https';
}

function publicUser(user) {
  return { id: user.id, nickname: user.nickname };
}

export function authRouter({ db, config }) {
  const router = express.Router();

  router.post('/register', async (req, res) => {
    const { inviteCode, nickname, password } = req.body ?? {};
    if (typeof inviteCode !== 'string' || !isValidNickname(nickname) || !isStrongEnoughPassword(password)) {
      return res.status(400).json({ error: 'Invalid registration details' });
    }

    const now = new Date().toISOString();
    const codeHash = hashInviteCode(inviteCode, config.sessionSecret);
    const invite = findUsableInvite(db, codeHash, now);
    if (!invite) return res.status(400).json({ error: 'Invalid or expired invite code' });
    if (findUserByNickname(db, nickname)) return res.status(400).json({ error: 'Nickname is unavailable' });

    const passwordHash = await hashPassword(password, config.sessionSecret);
    const user = db.transaction(() => {
      const created = createUser(db, { nickname, passwordHash, now });
      markInviteUsed(db, codeHash, created.id, now);
      return created;
    })();

    setSessionCookie(req, res, { db, config, userId: user.id });
    return res.status(201).json({ user: publicUser(user) });
  });

  router.post('/login', async (req, res) => {
    const { nickname, password } = req.body ?? {};
    const userWithHash = typeof nickname === 'string' ? findUserByNickname(db, nickname) : null;
    const valid = userWithHash && typeof password === 'string' && await verifyPassword(password, userWithHash.passwordHash, config.sessionSecret);
    if (!valid) return res.status(401).json({ error: 'Invalid nickname or password' });

    setSessionCookie(req, res, { db, config, userId: userWithHash.id });
    return res.json({ user: { id: userWithHash.id, nickname: userWithHash.nickname } });
  });

  router.post('/logout', (req, res) => {
    const cookies = parseCookies(req.headers.cookie);
    const sessionId = cookies[SESSION_COOKIE];
    if (sessionId) deleteSession(db, hashSessionId(sessionId, config.sessionSecret));
    res.setHeader('set-cookie', clearSessionCookie({ secure: wantsSecureCookie(req, config) }));
    return res.status(204).end();
  });

  return router;
}

export function requireAuth({ db, config }) {
  return (req, res, next) => {
    const cookies = parseCookies(req.headers.cookie);
    const sessionId = cookies[SESSION_COOKIE];
    if (!sessionId) return res.status(401).json({ error: 'Authentication required' });

    const user = findSessionUser(db, hashSessionId(sessionId, config.sessionSecret), new Date().toISOString());
    if (!user) return res.status(401).json({ error: 'Authentication required' });
    req.user = user;
    return next();
  };
}

export function meRoute(req, res) {
  return res.json({ user: publicUser(req.user) });
}

function setSessionCookie(req, res, { db, config, userId }) {
  const sessionId = generateSessionId();
  const createdAt = new Date().toISOString();
  const expiresAt = new Date(Date.now() + SESSION_SECONDS * 1000).toISOString();
  createSession(db, {
    idHash: hashSessionId(sessionId, config.sessionSecret),
    userId,
    expiresAt,
    createdAt,
  });
  res.setHeader('set-cookie', sessionCookie(sessionId, {
    secure: wantsSecureCookie(req, config),
    maxAgeSeconds: SESSION_SECONDS,
  }));
}
```

- [ ] **Step 6: Implement app factory**

Create `server/index.js`:

```js
import express from 'express';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { authRouter, meRoute, requireAuth } from './auth.js';
import { loadConfig } from './config.js';
import { openDatabase } from './db.js';

export function createApp({ db, config }) {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  const auth = requireAuth({ db, config });
  app.use('/api/auth', authRouter({ db, config }));
  app.get('/api/me', auth, meRoute);

  const distPath = resolve('dist');
  if (existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      return res.sendFile(resolve(distPath, 'index.html'));
    });
  }

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const config = loadConfig();
  const db = openDatabase(config);
  const app = createApp({ db, config });
  app.listen(config.port, () => {
    console.log(`MPT Academy listening on http://127.0.0.1:${config.port}`);
  });
}
```

- [ ] **Step 7: Verify tests and build**

Run:

```bash
npm run test:server
npm run build
```

Expected: both pass.

- [ ] **Step 8: Commit**

```bash
git add server/cookies.js server/repositories/users.js server/repositories/sessions.js server/auth.js server/index.js server/tests/auth-api.test.js
git commit -m "feat: add invite-only auth API"
```

---

### Task 4: Server-backed progress API and canonical merge rules

**Files:**
- Create: `server/progressRules.js`
- Create: `server/repositories/progress.js`
- Create: `server/progressRoutes.js`
- Modify: `server/index.js`
- Create: `server/tests/progress-api.test.js`

**Interfaces:**
- Consumes: `requireAuth({ db, config })` middleware from Task 3.
- Produces: `mergeProgress(serverSnapshot, clientSnapshot): ProgressSnapshot`
- Produces: `calculateXp(snapshot): number`
- Produces: Express routes `GET /api/me/progress`, `PUT /api/me/progress`, `POST /api/me/progress/migrate`.

- [ ] **Step 1: Create progress API tests first**

Create `server/tests/progress-api.test.js`:

```js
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
```

- [ ] **Step 2: Run tests to verify RED**

Run:

```bash
npm run test:server
```

Expected: fails because progress routes do not exist.

- [ ] **Step 3: Implement canonical progress rules**

Create `server/progressRules.js`:

```js
const COMPLETED_LESSON_XP = 10;
const QUIZ_COMPLETION_BONUS = 50;
const PERFECT_SCORE_BONUS = 100;

export function normalizeProgress(input = {}) {
  return {
    completedLessons: Array.isArray(input.completedLessons) ? input.completedLessons.filter(value => typeof value === 'string') : [],
    quizAttempts: Array.isArray(input.quizAttempts) ? input.quizAttempts.filter(isQuizAttempt) : [],
    streakDays: Number.isInteger(input.streakDays) && input.streakDays > 0 ? input.streakDays : 0,
    lastActiveDate: typeof input.lastActiveDate === 'string' ? input.lastActiveDate : null,
  };
}

export function mergeProgress(serverSnapshot, clientSnapshot) {
  const server = normalizeProgress(serverSnapshot);
  const client = normalizeProgress(clientSnapshot);
  const completedLessons = [...new Set([...server.completedLessons, ...client.completedLessons])].sort();
  const attemptsById = new Map();
  for (const attempt of [...server.quizAttempts, ...client.quizAttempts]) {
    const existing = attemptsById.get(attempt.id);
    if (!existing || (attempt.completedAt || '') > (existing.completedAt || '')) attemptsById.set(attempt.id, attempt);
  }
  const quizAttempts = [...attemptsById.values()]
    .sort((a, b) => (b.completedAt || '').localeCompare(a.completedAt || ''))
    .slice(0, 100);

  const merged = {
    completedLessons,
    quizAttempts,
    streakDays: server.streakDays,
    lastActiveDate: server.lastActiveDate,
    unlockedBadges: calculateBadges({ completedLessons, quizAttempts }),
  };
  return { ...merged, xp: calculateXp(merged) };
}

export function calculateXp(snapshot) {
  const lessonXp = new Set(snapshot.completedLessons ?? []).size * COMPLETED_LESSON_XP;
  const quizXp = (snapshot.quizAttempts ?? []).reduce((total, attempt) => {
    const safeQuestionXp = Array.isArray(attempt.answers) ? attempt.answers.filter(answer => answer.correct).length * 5 : 0;
    return total + safeQuestionXp + (attempt.passed ? QUIZ_COMPLETION_BONUS : 0) + (attempt.score === 100 ? PERFECT_SCORE_BONUS : 0);
  }, 0);
  return lessonXp + quizXp;
}

export function calculateBadges(snapshot) {
  const badges = new Set();
  const passedModules = new Set((snapshot.quizAttempts ?? []).filter(a => a.passed).map(a => a.moduleId));
  const moduleBadges = {
    module1: 'first-hand', module2: 'range-ranger', module3: 'math-wizard', module4: 'position-pro', module5: 'board-reader',
    module6: 'bet-sizer', module7: 'river-shark', module8: 'exploit-master', module9: 'study-master', module10: 'mathematician',
  };
  for (const [moduleId, badgeId] of Object.entries(moduleBadges)) {
    if (passedModules.has(moduleId)) badges.add(badgeId);
  }
  if ((snapshot.quizAttempts ?? []).some(a => a.score === 100)) badges.add('perfect-score');
  return [...badges].sort().map(badgeId => ({ badgeId, unlockedAt: new Date().toISOString() }));
}

function isQuizAttempt(value) {
  return value && typeof value.id === 'string' && typeof value.moduleId === 'string' && typeof value.score === 'number' && typeof value.passed === 'boolean';
}
```

- [ ] **Step 4: Implement progress repository**

Create `server/repositories/progress.js`:

```js
export function getProgress(db, userId) {
  const row = db.prepare('SELECT * FROM user_progress WHERE user_id = ?').get(userId);
  const attempts = db.prepare('SELECT * FROM quiz_attempts WHERE user_id = ? ORDER BY completed_at DESC LIMIT 100').all(userId);
  const badges = db.prepare('SELECT badge_id AS badgeId, unlocked_at AS unlockedAt FROM unlocked_badges WHERE user_id = ?').all(userId);
  return {
    completedLessons: row ? JSON.parse(row.completed_lessons_json) : [],
    quizAttempts: attempts.map(rowToAttempt),
    xp: row?.xp ?? 0,
    streakDays: row?.streak_days ?? 0,
    lastActiveDate: row?.last_active_date ?? null,
    unlockedBadges: badges,
  };
}

export function saveProgress(db, userId, snapshot) {
  const now = new Date().toISOString();
  db.transaction(() => {
    db.prepare(`
      INSERT INTO user_progress (user_id, completed_lessons_json, xp, streak_days, last_active_date, updated_at)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET
        completed_lessons_json = excluded.completed_lessons_json,
        xp = excluded.xp,
        streak_days = excluded.streak_days,
        last_active_date = excluded.last_active_date,
        updated_at = excluded.updated_at
    `).run(userId, JSON.stringify(snapshot.completedLessons), snapshot.xp, snapshot.streakDays ?? 0, snapshot.lastActiveDate ?? null, now);

    for (const attempt of snapshot.quizAttempts ?? []) {
      db.prepare(`
        INSERT OR REPLACE INTO quiz_attempts (id, user_id, module_id, score, passed, xp_earned, answers_json, started_at, completed_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(attempt.id, userId, attempt.moduleId, attempt.score, attempt.passed ? 1 : 0, attempt.xpEarned ?? 0, JSON.stringify(attempt.answers ?? []), attempt.startedAt, attempt.completedAt ?? null);
    }

    db.prepare('DELETE FROM unlocked_badges WHERE user_id = ?').run(userId);
    for (const badge of snapshot.unlockedBadges ?? []) {
      db.prepare('INSERT INTO unlocked_badges (user_id, badge_id, unlocked_at) VALUES (?, ?, ?)').run(userId, badge.badgeId, badge.unlockedAt);
    }
  })();
}

function rowToAttempt(row) {
  return {
    id: row.id,
    moduleId: row.module_id,
    score: row.score,
    passed: Boolean(row.passed),
    xpEarned: row.xp_earned,
    answers: JSON.parse(row.answers_json),
    startedAt: row.started_at,
    completedAt: row.completed_at,
  };
}
```

- [ ] **Step 5: Implement progress routes**

Create `server/progressRoutes.js`:

```js
import express from 'express';
import { getProgress, saveProgress } from './repositories/progress.js';
import { mergeProgress, normalizeProgress } from './progressRules.js';

export function progressRouter({ db }) {
  const router = express.Router();

  router.get('/', (req, res) => {
    return res.json({ progress: getProgress(db, req.user.id) });
  });

  router.put('/', (req, res) => {
    const server = getProgress(db, req.user.id);
    const merged = mergeProgress(server, normalizeProgress(req.body));
    saveProgress(db, req.user.id, merged);
    return res.json({ progress: getProgress(db, req.user.id) });
  });

  router.post('/migrate', (req, res) => {
    const server = getProgress(db, req.user.id);
    const merged = mergeProgress(server, normalizeProgress(req.body));
    saveProgress(db, req.user.id, merged);
    return res.json({ progress: getProgress(db, req.user.id) });
  });

  return router;
}
```

- [ ] **Step 6: Mount progress routes**

Modify `server/index.js`:

```js
import { progressRouter } from './progressRoutes.js';
```

Inside `createApp`, after `const auth = requireAuth({ db, config });` add:

```js
app.use('/api/me/progress', auth, progressRouter({ db, config }));
```

- [ ] **Step 7: Verify tests and build**

Run:

```bash
npm run test:server
npm run build
```

Expected: both pass.

- [ ] **Step 8: Commit**

```bash
git add server/progressRules.js server/repositories/progress.js server/progressRoutes.js server/index.js server/tests/progress-api.test.js
git commit -m "feat: add server progress API"
```

---

### Task 5: Frontend auth provider, API client, and auth pages

**Files:**
- Create: `src/api/client.ts`
- Create: `src/auth/AuthProvider.tsx`
- Create: `src/auth/authCopy.ts`
- Create: `src/pages/Login.tsx`
- Create: `src/pages/Register.tsx`
- Modify: `src/main.tsx`
- Modify: `src/App.tsx`
- Modify: `src/components/layout/Navbar.tsx`

**Interfaces:**
- Consumes: backend auth API from Task 3.
- Produces: `apiRequest<T>(path: string, options?: RequestInit): Promise<T>`.
- Produces: `useAuth(): { user, loading, login, register, logout, refreshMe }`.
- Produces: routes `/login` and `/register`.

- [ ] **Step 1: Create API client**

Create `src/api/client.ts`:

```ts
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    credentials: 'include',
    ...options,
    headers: {
      ...(options.body ? { 'content-type': 'application/json' } : {}),
      ...options.headers,
    },
  });

  if (response.status === 204) return undefined as T;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(response.status, data.error ?? 'Request failed');
  return data as T;
}
```

- [ ] **Step 2: Create auth provider**

Create `src/auth/AuthProvider.tsx`:

```tsx
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { apiRequest } from '../api/client';

type User = { id: string; nickname: string };

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (nickname: string, password: string) => Promise<void>;
  register: (inviteCode: string, nickname: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  async function refreshMe() {
    try {
      const data = await apiRequest<{ user: User }>('/api/me');
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void refreshMe(); }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    refreshMe,
    login: async (nickname, password) => {
      const data = await apiRequest<{ user: User }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ nickname, password }),
      });
      setUser(data.user);
    },
    register: async (inviteCode, nickname, password) => {
      const data = await apiRequest<{ user: User }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ inviteCode, nickname, password }),
      });
      setUser(data.user);
    },
    logout: async () => {
      await apiRequest<void>('/api/auth/logout', { method: 'POST' });
      setUser(null);
    },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
```

- [ ] **Step 3: Add auth copy**

Create `src/auth/authCopy.ts`:

```ts
import type { Locale } from '../i18n/locale';

export const AUTH_COPY = {
  en: {
    login: 'Log in', register: 'Register', logout: 'Log out', nickname: 'Nickname', password: 'Password', inviteCode: 'Invite code',
    loginTitle: 'Log in to save your progress', registerTitle: 'Create your learner account', submitLogin: 'Log in', submitRegister: 'Create account',
    needAccount: 'Need an invite?', haveAccount: 'Already have an account?', error: 'Something went wrong. Please try again.',
  },
  zh: {
    login: '登录', register: '注册', logout: '退出', nickname: '昵称', password: '密码', inviteCode: '邀请码',
    loginTitle: '登录后保存学习进度', registerTitle: '创建学习账号', submitLogin: '登录', submitRegister: '创建账号',
    needAccount: '还没有邀请码？', haveAccount: '已有账号？', error: '操作失败，请重试。',
  },
} satisfies Record<Locale, Record<string, string>>;
```

- [ ] **Step 4: Create login/register forms**

Create `src/pages/Login.tsx` and `src/pages/Register.tsx` with shared form style. `Login.tsx`:

```tsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { AUTH_COPY } from '../auth/authCopy';
import { useLocale } from '../i18n/LocaleProvider';

export function Login() {
  const { locale } = useLocale();
  const copy = AUTH_COPY[locale];
  const { login } = useAuth();
  const navigate = useNavigate();
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError('');
    try {
      await login(nickname, password);
      navigate('/progress');
    } catch (err) {
      setError(err instanceof Error ? err.message : copy.error);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={submit} className="bg-[#162b1a] border border-[#2a4a30] rounded-xl p-6 space-y-4">
        <h1 className="text-[#f0ebe0] text-2xl font-bold">{copy.loginTitle}</h1>
        <input className="w-full bg-[#0d1f13] border border-[#2a4a30] rounded-lg px-4 py-3 text-[#f0ebe0]" placeholder={copy.nickname} value={nickname} onChange={e => setNickname(e.target.value)} />
        <input className="w-full bg-[#0d1f13] border border-[#2a4a30] rounded-lg px-4 py-3 text-[#f0ebe0]" placeholder={copy.password} type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <div className="text-[#f87171] text-sm">{error}</div>}
        <button className="w-full py-3 bg-[#c9a227] text-black font-bold rounded-lg">{copy.submitLogin}</button>
        <Link to="/register" className="block text-center text-[#c9a227] text-sm hover:underline">{copy.needAccount}</Link>
      </form>
    </div>
  );
}
```

`Register.tsx` mirrors `Login.tsx` but calls `register(inviteCode, nickname, password)` and includes an invite code input.

- [ ] **Step 5: Wire provider and routes**

Modify `src/main.tsx` to wrap `App` with `AuthProvider` inside `LocaleProvider`:

```tsx
<LocaleProvider>
  <AuthProvider>
    <App />
  </AuthProvider>
</LocaleProvider>
```

Modify `src/App.tsx` to add:

```tsx
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
```

- [ ] **Step 6: Update Navbar auth links**

Modify `src/components/layout/Navbar.tsx`:

```tsx
import { useAuth } from '../../auth/AuthProvider';
import { AUTH_COPY } from '../../auth/authCopy';
```

Inside component:

```tsx
const { user, logout } = useAuth();
const authCopy = AUTH_COPY[locale];
```

Render logged-out links to `/login` and `/register`; render logged-in nickname and logout button.

- [ ] **Step 7: Verify build and API flow**

Run:

```bash
npm run build
npm run test:server
```

Then run locally:

```bash
SESSION_SECRET=abcdefghijklmnopqrstuvwxyz1234567890 DATABASE_PATH=data/dev.sqlite npm run app:start
```

Manual HTTP check:

```bash
curl -i http://127.0.0.1:3000/api/me
```

Expected: `401 Authentication required`.

- [ ] **Step 8: Commit**

```bash
git add src/api/client.ts src/auth/AuthProvider.tsx src/auth/authCopy.ts src/pages/Login.tsx src/pages/Register.tsx src/main.tsx src/App.tsx src/components/layout/Navbar.tsx
git commit -m "feat: add frontend authentication UI"
```

---

### Task 6: Frontend progress adapter and localStorage migration

**Files:**
- Create: `src/store/progressSnapshot.ts`
- Create: `src/store/ProgressSync.tsx`
- Modify: `src/store/progressStore.ts`
- Modify: `src/App.tsx`
- Modify: `src/pages/Progress.tsx`
- Modify: `src/pages/Lesson.tsx`
- Modify: `src/components/quiz/QuizEngine.tsx`

**Interfaces:**
- Consumes: `useAuth()` from Task 5.
- Consumes: progress API from Task 4.
- Produces: `exportProgressSnapshot(state): ProgressSnapshot`.
- Produces: `applyProgressSnapshot(snapshot): void` store action.
- Produces: `<ProgressSync />` component.

- [ ] **Step 1: Create progress snapshot helpers**

Create `src/store/progressSnapshot.ts`:

```ts
import type { QuizAttempt, UnlockedBadge, XPEvent } from '../types';

export type ProgressSnapshot = {
  completedLessons: string[];
  quizAttempts: QuizAttempt[];
  xp: number;
  xpHistory: XPEvent[];
  unlockedBadges: UnlockedBadge[];
  streakDays: number;
  lastActiveDate: string;
  correctAnswerCount: number;
};

export function normalizeProgressSnapshot(input: Partial<ProgressSnapshot>): ProgressSnapshot {
  return {
    completedLessons: Array.isArray(input.completedLessons) ? input.completedLessons : [],
    quizAttempts: Array.isArray(input.quizAttempts) ? input.quizAttempts : [],
    xp: typeof input.xp === 'number' ? input.xp : 0,
    xpHistory: Array.isArray(input.xpHistory) ? input.xpHistory : [],
    unlockedBadges: Array.isArray(input.unlockedBadges) ? input.unlockedBadges : [],
    streakDays: typeof input.streakDays === 'number' ? input.streakDays : 0,
    lastActiveDate: typeof input.lastActiveDate === 'string' ? input.lastActiveDate : '',
    correctAnswerCount: typeof input.correctAnswerCount === 'number' ? input.correctAnswerCount : 0,
  };
}
```

- [ ] **Step 2: Add store snapshot actions**

Modify `src/store/progressStore.ts` state interface:

```ts
exportProgressSnapshot: () => ProgressSnapshot;
applyProgressSnapshot: (snapshot: ProgressSnapshot) => void;
```

Add implementations:

```ts
exportProgressSnapshot: () => {
  const state = get();
  return normalizeProgressSnapshot({
    completedLessons: state.completedLessons,
    quizAttempts: state.quizAttempts,
    xp: state.xp,
    xpHistory: state.xpHistory,
    unlockedBadges: state.unlockedBadges,
    streakDays: state.streakDays,
    lastActiveDate: state.lastActiveDate,
    correctAnswerCount: state.correctAnswerCount,
  });
},

applyProgressSnapshot: snapshot => {
  const normalized = normalizeProgressSnapshot(snapshot);
  set({
    completedLessons: normalized.completedLessons,
    quizAttempts: normalized.quizAttempts,
    xp: normalized.xp,
    xpHistory: normalized.xpHistory,
    unlockedBadges: normalized.unlockedBadges,
    streakDays: normalized.streakDays,
    lastActiveDate: normalized.lastActiveDate,
    correctAnswerCount: normalized.correctAnswerCount,
  });
},
```

- [ ] **Step 3: Create ProgressSync**

Create `src/store/ProgressSync.tsx`:

```tsx
import { useEffect, useRef } from 'react';
import { apiRequest } from '../api/client';
import { useAuth } from '../auth/AuthProvider';
import { useProgressStore } from './progressStore';
import type { ProgressSnapshot } from './progressSnapshot';

const MIGRATED_USERS_KEY = 'mpt-progress-migrated-users';

function migratedUsers(): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(MIGRATED_USERS_KEY) ?? '[]')); }
  catch { return new Set(); }
}

function markMigrated(userId: string) {
  const next = migratedUsers();
  next.add(userId);
  localStorage.setItem(MIGRATED_USERS_KEY, JSON.stringify([...next]));
}

export function ProgressSync() {
  const { user } = useAuth();
  const exportProgressSnapshot = useProgressStore(s => s.exportProgressSnapshot);
  const applyProgressSnapshot = useProgressStore(s => s.applyProgressSnapshot);
  const hydratedUser = useRef<string | null>(null);

  useEffect(() => {
    if (!user || hydratedUser.current === user.id) return;
    hydratedUser.current = user.id;

    void (async () => {
      const localSnapshot = exportProgressSnapshot();
      const alreadyMigrated = migratedUsers().has(user.id);
      const endpoint = alreadyMigrated ? '/api/me/progress' : '/api/me/progress/migrate';
      const options = alreadyMigrated ? undefined : { method: 'POST', body: JSON.stringify(localSnapshot) };
      const data = await apiRequest<{ progress: ProgressSnapshot }>(endpoint, options);
      applyProgressSnapshot(data.progress);
      markMigrated(user.id);
    })();
  }, [user, exportProgressSnapshot, applyProgressSnapshot]);

  useEffect(() => {
    if (!user) return;
    let timeout: number | undefined;
    const unsubscribe = useProgressStore.subscribe(state => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        const snapshot = state.exportProgressSnapshot();
        void apiRequest<{ progress: ProgressSnapshot }>('/api/me/progress', {
          method: 'PUT',
          body: JSON.stringify(snapshot),
        }).then(data => useProgressStore.getState().applyProgressSnapshot(data.progress));
      }, 500);
    });
    return () => {
      window.clearTimeout(timeout);
      unsubscribe();
    };
  }, [user]);

  return null;
}
```

- [ ] **Step 4: Mount ProgressSync**

Modify `src/App.tsx` inside the router shell:

```tsx
<ProgressSync />
```

- [ ] **Step 5: Verify build and migration behavior**

Run:

```bash
npm run build
npm run test:server
```

Runtime check:
1. Start app with `SESSION_SECRET=abcdefghijklmnopqrstuvwxyz1234567890 DATABASE_PATH=data/dev.sqlite npm run app:start`.
2. Create invite with `SESSION_SECRET=abcdefghijklmnopqrstuvwxyz1234567890 DATABASE_PATH=data/dev.sqlite npm run invite:create -- --count 1`.
3. Open app, complete one lesson anonymously.
4. Register with invite.
5. Confirm Progress page still shows completed lesson after refresh.

- [ ] **Step 6: Commit**

```bash
git add src/store/progressSnapshot.ts src/store/ProgressSync.tsx src/store/progressStore.ts src/App.tsx src/pages/Progress.tsx src/pages/Lesson.tsx src/components/quiz/QuizEngine.tsx
git commit -m "feat: sync authenticated progress"
```

---

### Task 7: Local run command and Cloudflare Tunnel documentation

**Files:**
- Create: `server/scripts/dev.js`
- Create: `docs/self-hosted-mvp.md`
- Modify: `README.md`

**Interfaces:**
- Consumes: `npm run app:start`, `npm run invite:create`, `npm run db:backup` scripts.
- Produces: local operator run guide and Cloudflare Tunnel setup steps.

- [ ] **Step 1: Create dev runner**

Create `server/scripts/dev.js`:

```js
import { spawn } from 'node:child_process';

const env = {
  ...process.env,
  SESSION_SECRET: process.env.SESSION_SECRET || 'development-secret-change-me-1234567890',
  DATABASE_PATH: process.env.DATABASE_PATH || 'data/dev.sqlite',
  PUBLIC_BASE_URL: process.env.PUBLIC_BASE_URL || 'http://localhost:3000',
  PORT: process.env.PORT || '3000',
};

function run(name, command, args) {
  const child = spawn(command, args, { stdio: 'inherit', env });
  child.on('exit', code => {
    if (code) process.exitCode = code;
  });
  return child;
}

const api = run('api', 'node', ['server/index.js']);
console.log('API/static server: http://127.0.0.1:3000');
console.log('For Cloudflare Tunnel, run: cloudflared tunnel --url http://127.0.0.1:3000');

process.on('SIGINT', () => {
  api.kill('SIGINT');
});
```

- [ ] **Step 2: Add operator documentation**

Create `docs/self-hosted-mvp.md`:

```md
# Self-Hosted MVP Runbook

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```
3. Set a long `SESSION_SECRET` in `.env`.

## Start locally

```bash
npm run build
npm run server:start
```

Open `http://127.0.0.1:3000`.

## Create invite codes

```bash
npm run invite:create -- --count 10
```

Copy the printed codes and send one code per learner. Codes are single-use and expire after 30 days by default.

## Expose with Cloudflare Tunnel

After the local app is running:

```bash
cloudflared tunnel --url http://127.0.0.1:3000
```

Share the HTTPS URL printed by Cloudflare with learners.

## Backup

```bash
npm run db:backup
```

Backups are written to `backups/YYYY-MM-DD-HH-mm.sqlite`.

## Operational notes

- If this computer sleeps, shuts down, loses network, or stops `cloudflared`, external users cannot access the app.
- Do not commit `.env`, `data/*.sqlite`, or `backups/`.
- Keep periodic backups of `data/mpt-academy.sqlite`.
```

- [ ] **Step 3: Link README**

Add to `README.md` after Running Locally:

```md
## Self-Hosted MVP

This project can run as a local self-hosted web app with invite-only accounts, SQLite-backed progress, and Cloudflare Tunnel access. See [docs/self-hosted-mvp.md](docs/self-hosted-mvp.md).
```

- [ ] **Step 4: Verify build and docs commands**

Run:

```bash
npm run build
SESSION_SECRET=abcdefghijklmnopqrstuvwxyz1234567890 DATABASE_PATH=data/dev.sqlite npm run invite:create -- --count 1
SESSION_SECRET=abcdefghijklmnopqrstuvwxyz1234567890 DATABASE_PATH=data/dev.sqlite npm run db:backup
```

Expected:
- Build passes.
- Invite command prints one `MPT-XXXX-XXXX` code.
- Backup command creates a file under `backups/`.

- [ ] **Step 5: Commit**

```bash
git add server/scripts/dev.js docs/self-hosted-mvp.md README.md
git commit -m "docs: add self-hosted MVP runbook"
```

---

### Task 8: End-to-end runtime verification and hardening

**Files:**
- Modify only files needed to fix verification failures.

**Interfaces:**
- Consumes: all prior task outputs.
- Produces: verified self-hosted MVP flow.

- [ ] **Step 1: Run full automated checks**

Run:

```bash
npm run test:server
npm run build
```

Expected: both pass.

- [ ] **Step 2: Run local app**

Run:

```bash
SESSION_SECRET=abcdefghijklmnopqrstuvwxyz1234567890 DATABASE_PATH=data/e2e.sqlite npm run app:start
```

Expected:
- App serves at `http://127.0.0.1:3000`.
- API and frontend are served by the same Express process.

- [ ] **Step 3: Drive API flow with curl**

In another terminal:

```bash
SESSION_SECRET=abcdefghijklmnopqrstuvwxyz1234567890 DATABASE_PATH=data/e2e.sqlite npm run invite:create -- --count 1
```

Use the printed code:

```bash
curl -i -c /tmp/mpt-cookies.txt -H 'content-type: application/json' \
  -d '{"inviteCode":"PASTE_CODE_HERE","nickname":"learner","password":"password123"}' \
  http://127.0.0.1:3000/api/auth/register

curl -i -b /tmp/mpt-cookies.txt http://127.0.0.1:3000/api/me

curl -i -b /tmp/mpt-cookies.txt -H 'content-type: application/json' \
  -X POST \
  -d '{"completedLessons":["module1-lesson1"],"quizAttempts":[],"xp":999999}' \
  http://127.0.0.1:3000/api/me/progress/migrate

curl -i -b /tmp/mpt-cookies.txt http://127.0.0.1:3000/api/me/progress
```

Expected:
- Register returns 201 and sets cookie.
- `/api/me` returns nickname.
- Migration returns completed lesson.
- Returned XP is not `999999`.

- [ ] **Step 4: Drive browser flow**

Use the existing browser verification pattern from this repo if available, or drive manually:

1. Open `http://127.0.0.1:3000`.
2. Complete one anonymous lesson.
3. Register with invite code.
4. Confirm progress remains after registration and refresh.
5. Log out.
6. Log back in.
7. Confirm same progress appears.
8. Open a second browser/private profile and log in.
9. Confirm server progress appears.

Expected: all steps pass.

- [ ] **Step 5: Verify Cloudflare Tunnel command**

Run:

```bash
cloudflared tunnel --url http://127.0.0.1:3000
```

If `cloudflared` is installed, open the printed HTTPS URL and repeat register/login/progress smoke checks.

If `cloudflared` is not installed, document the exact install blocker in the task report and verify the local app fully.

- [ ] **Step 6: Commit any fixes**

If Step 1-5 required fixes:

```bash
git add <fixed-files>
git commit -m "fix: stabilize self-hosted MVP runtime"
```

If no fixes were needed, do not create an empty commit.

---

## Self-Review

### Spec Coverage

- Local self-hosted architecture: covered by Tasks 1, 3, 7, and 8.
- Cloudflare Tunnel first public access: covered by Tasks 7 and 8.
- Invite-only nickname/password auth: covered by Tasks 2, 3, and 5.
- Dynamic single-use invites with hashes and default expiry: covered by Task 2 and Task 3 tests.
- SQLite schema and local database: covered by Task 1.
- Secret handling via `.env` and `.env.example`: covered by Task 1.
- Server sessions and httpOnly cookies: covered by Task 3.
- Server-backed per-user progress: covered by Task 4 and Task 6.
- localStorage migration after login: covered by Task 6 and Task 8.
- XP/badge trust boundary: covered by Task 4 progress rules.
- Backup command: covered by Task 2 and Task 7 docs.
- WeChat future path: protected by user_id keyed API model in Tasks 1, 4, and docs.
- Out-of-scope items remain excluded: no admin panel, email, OAuth, WeChat login, payment, cloud DB, or cloud deployment.

### Placeholder Scan

No placeholder tokens such as TBD/TODO/fill-in remain. The only `PASTE_CODE_HERE` appears inside a verification command where the operator must paste the generated runtime invite code.

### Type and Interface Consistency

The backend APIs are introduced in this order: config/db → security/invites → auth/session → progress. Frontend tasks consume only already-defined endpoints. The progress snapshot boundary is explicitly named and used by store and sync components.
