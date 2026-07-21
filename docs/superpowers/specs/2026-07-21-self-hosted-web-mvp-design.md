# Self-Hosted Web MVP Design

## Goal

Turn MPT Academy from a local-only React app into a minimal self-hosted web app that non-technical learners can access through a browser, while adding accounts, one-time invite registration, secure session handling, and per-user learning progress.

The first version runs from the user's own computer and is exposed through Cloudflare Tunnel. The design keeps the backend API and progress model portable so the app can later move to cloud hosting or a WeChat mini program backend.

## Current State

The app is currently a static Vite/React application. Learning progress is stored entirely in browser `localStorage` through the Zustand progress store. That works for a single local user, but it creates three problems for external learners:

- Users need local setup knowledge to run the app.
- Progress is tied to one browser/device.
- There is no account boundary, access control, invite control, or server-side progress storage.

## MVP Architecture

Use a local-first web architecture:

- Frontend: existing React/Vite app.
- Backend: new local Node/Express API under `server/`.
- Database: local SQLite file at `data/mpt-academy.sqlite`.
- Public access: Cloudflare Tunnel exposes the local web app over HTTPS.
- Runtime: a single local command should start frontend serving, backend API, and the tunnel instructions/checks needed for public access.

The backend is the only component that reads secrets or writes the SQLite database. The frontend calls backend APIs and never receives database credentials, session secrets, or invite hashes.

## Hosting Model

First version hosting uses Cloudflare Tunnel.

Expected operator flow:

1. The owner configures Cloudflare Tunnel once.
2. The owner runs the local app command.
3. The app serves locally and is exposed through a Cloudflare HTTPS URL.
4. External learners open the HTTPS URL and register/login through the web UI.

This avoids router port forwarding and avoids exposing the home IP directly. If the owner's computer is off, asleep, offline, or the tunnel is stopped, the app is unavailable. That limitation is acceptable for the MVP.

## Account Model

The MVP uses one-time invite registration plus nickname/password login.

### Invite generation

Invites are dynamically generated and single-use. They are not static shared passwords.

Operator command:

```bash
npm run invite:create -- --count 10
```

Example generated invite codes:

```text
MPT-8KQ4-X7ZD
MPT-P92A-LM6R
```

Only the generated command output shows the plaintext codes. The database stores invite hashes, not plaintext codes.

### Invite table

`invite_codes` fields:

- `id`
- `code_hash`
- `note`
- `expires_at`
- `used_by_user_id`
- `used_at`
- `created_at`

Default invite expiry is 30 days. The command may accept optional `--expires-days` and `--note` arguments, but the MVP only needs count and a sensible default.

### Registration flow

1. User enters invite code, nickname, and password.
2. Backend hashes the submitted invite code.
3. Backend checks that the invite exists, is not used, and is not expired.
4. Backend creates the user with a password hash.
5. Backend marks the invite as used by the new user.
6. Backend creates a session and sets an httpOnly cookie.

### Login flow

Users log in with nickname and password. Nicknames are unique for the MVP. Passwords are never stored in plaintext.

## Session and Secret Handling

Use server-managed sessions with httpOnly cookies.

- Session IDs are random high-entropy values.
- The browser receives only the plaintext session cookie.
- The database stores only a hash of the session ID.
- Cookies use `HttpOnly`, `SameSite=Lax`, and `Secure` when accessed over HTTPS.
- Session expiry defaults to 30 days.

Secrets live in `.env` and are never committed.

Required environment variables:

```text
SESSION_SECRET=
DATABASE_PATH=data/mpt-academy.sqlite
PUBLIC_BASE_URL=
```

Commit `.env.example` with placeholder values. Do not commit `.env` or the SQLite database.

## Progress Model

Unauthenticated users may continue using localStorage for trial usage. Authenticated users use server-backed progress.

### First-login migration

After a user logs in for the first time, the frontend reads existing `localStorage` progress and calls:

```text
POST /api/me/progress/migrate
```

The backend merges local progress into the account and returns the canonical server progress. After migration, the frontend switches to server-backed progress for that logged-in user.

### Merge strategy

- `completedLessons`: union of server and local lesson IDs.
- `quizAttempts`: dedupe by attempt ID, keep newest 100 attempts.
- `xp`: calculated by the backend from trusted lesson completion and quiz attempt data, not blindly trusted from localStorage.
- `unlockedBadges`: recalculated or validated by backend rules.
- `streakDays`: do not trust localStorage as a reward source; keep server value unless the backend can verify activity dates.

The client can suggest progress, but the backend owns the canonical state.

## Database Schema

### `users`

- `id`
- `nickname`
- `password_hash`
- `created_at`
- `updated_at`

### `invite_codes`

- `id`
- `code_hash`
- `note`
- `expires_at`
- `used_by_user_id`
- `used_at`
- `created_at`

### `sessions`

- `id_hash`
- `user_id`
- `expires_at`
- `created_at`

### `user_progress`

- `user_id`
- `completed_lessons_json`
- `xp`
- `streak_days`
- `last_active_date`
- `updated_at`

### `quiz_attempts`

- `id`
- `user_id`
- `module_id`
- `score`
- `passed`
- `xp_earned`
- `answers_json`
- `started_at`
- `completed_at`

### `unlocked_badges`

- `user_id`
- `badge_id`
- `unlocked_at`

## API Surface

### Auth

- `POST /api/auth/register`
  - Body: invite code, nickname, password.
  - Creates user and session if invite is valid.
- `POST /api/auth/login`
  - Body: nickname, password.
  - Creates session.
- `POST /api/auth/logout`
  - Deletes current session and clears cookie.
- `GET /api/me`
  - Returns current user or 401.

### Progress

- `GET /api/me/progress`
  - Returns canonical server progress for the logged-in user.
- `PUT /api/me/progress`
  - Updates progress after lesson completion or quiz completion.
  - Requires session.
- `POST /api/me/progress/migrate`
  - Accepts localStorage progress payload.
  - Merges local progress into server account progress.
  - Returns canonical progress.

### Invites

First version uses command-line invite generation instead of an HTTP admin panel.

- `npm run invite:create -- --count 10`
- Optional later flags: `--expires-days`, `--note`.

No public HTTP invite-management endpoint is required for the MVP.

## Frontend Behavior

Add authentication UI with minimal disruption:

- Navbar shows login/register when logged out.
- Navbar shows current nickname and logout when logged in.
- Registration page asks for invite code, nickname, and password.
- Login page asks for nickname and password.
- After login/register, the app loads server progress.
- If localStorage progress exists, show a one-time migration action or perform migration automatically with a clear success message.
- Existing lesson, quiz, badge, and progress UI should keep the same user-facing behavior, but read/write through a progress adapter that chooses localStorage or server storage based on auth state.

## Progress Adapter

Introduce a small boundary between UI and persistence:

- Anonymous mode: use existing localStorage behavior.
- Authenticated mode: load from backend and persist changes through API.
- Migration mode: read localStorage once, send to backend, then refresh from server.

This keeps the learning UI independent from whether progress is local-only, self-hosted, cloud-hosted, or later backed by WeChat login.

## Backup

SQLite is a single local file and must be backed up.

Add:

```bash
npm run db:backup
```

Behavior:

- Copies the SQLite file to `backups/YYYY-MM-DD-HH-mm.sqlite`.
- Creates `backups/` if needed.
- Does not overwrite existing backup files.

The MVP should also document that the owner is responsible for keeping the computer awake and backing up `data/mpt-academy.sqlite`.

## Security Requirements

- Do not store plaintext passwords.
- Do not store plaintext invite codes.
- Do not expose `SESSION_SECRET` or database path to frontend code.
- All `/api/me/*` endpoints require a valid session.
- Invite codes are single-use and expire by default.
- Use parameterized SQL queries.
- Validate API request bodies at the server boundary.
- Limit auth error detail: do not reveal whether nickname or password was specifically wrong.
- Set secure cookie flags appropriate to local/HTTPS tunnel environments.
- Do not commit `.env`, SQLite database files, or backup files.

## WeChat Mini Program Compatibility

This MVP should not implement WeChat login, but it should avoid blocking it.

Keep these future paths open:

- Progress data is keyed by `user_id`, not browser-local identifiers.
- Auth logic is behind API endpoints, not embedded in UI components.
- A future `wechat_openid` column or linked identity table can map WeChat users to existing users.
- Mini program can reuse the same progress endpoints after replacing cookie session auth with a mini-program-compatible session/token flow.

## Out of Scope for MVP

- Payment or subscriptions.
- Admin dashboard.
- Email verification or password reset.
- OAuth login.
- WeChat login implementation.
- Cloud database or cloud deployment.
- Multi-device conflict resolution beyond simple merge rules.
- Public invite management API.
- Advanced analytics.

## Testing and Verification

### Backend/API checks

- Create invite codes from CLI.
- Registration succeeds with valid unused invite.
- Registration fails with invalid, used, or expired invite.
- Password login succeeds with correct password.
- Password login fails with wrong password.
- Logged-out requests to `/api/me/progress` return 401.
- Logged-in user can read and update progress.
- Progress data is isolated per user.
- Invite codes cannot be reused.

### Migration checks

- Existing localStorage completed lessons migrate to server.
- Quiz attempts dedupe by ID.
- Server returns canonical progress after migration.
- XP and badges are not blindly trusted from localStorage.
- Refresh after login keeps server progress.
- Logging in from another browser shows the same server progress.

### Runtime checks

- App starts locally with backend and frontend.
- Cloudflare Tunnel URL loads the app over HTTPS.
- External user can register, log in, complete a lesson, take a quiz, refresh, and keep progress.
- Owner can stop and restart the app without losing SQLite data.
- Backup command creates a timestamped SQLite copy.

## Implementation Phasing

1. Backend skeleton and SQLite schema.
2. Invite CLI and auth/session API.
3. Server-backed progress API.
4. Frontend auth UI and progress adapter.
5. localStorage migration.
6. Backup command and run documentation.
7. Cloudflare Tunnel run guide and end-to-end verification.
