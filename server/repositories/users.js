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
