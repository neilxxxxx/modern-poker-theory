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
  const result = db.prepare(`
    UPDATE invite_codes
    SET used_by_user_id = ?, used_at = ?
    WHERE code_hash = ? AND used_at IS NULL AND expires_at > ?
  `).run(userId, usedAt, codeHash, usedAt);
  return result.changes === 1;
}
