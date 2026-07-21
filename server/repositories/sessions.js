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
