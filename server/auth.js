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

function isNicknameUniqueConstraintError(error) {
  return error?.code === 'SQLITE_CONSTRAINT_UNIQUE' && error.message?.includes('users.nickname');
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
    let user;
    try {
      user = db.transaction(() => {
        const created = createUser(db, { nickname, passwordHash, now });
        if (!markInviteUsed(db, codeHash, created.id, now)) throw new Error('Invite claim failed');
        return created;
      })();
    } catch (error) {
      if (isNicknameUniqueConstraintError(error)) return res.status(400).json({ error: 'Nickname is unavailable' });
      if (error.message !== 'Invite claim failed') throw error;
      return res.status(400).json({ error: 'Invalid or expired invite code' });
    }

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
