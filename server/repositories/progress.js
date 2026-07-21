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

    const retainedAttemptIds = [];
    for (const attempt of snapshot.quizAttempts ?? []) {
      retainedAttemptIds.push(attempt.id);
      db.prepare(`
        INSERT OR REPLACE INTO quiz_attempts (id, user_id, module_id, score, passed, xp_earned, answers_json, started_at, completed_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(attempt.id, userId, attempt.moduleId, attempt.score, attempt.passed ? 1 : 0, attempt.xpEarned ?? 0, JSON.stringify(attempt.answers ?? []), attempt.startedAt, attempt.completedAt ?? null);
    }

    if (retainedAttemptIds.length === 0) {
      db.prepare('DELETE FROM quiz_attempts WHERE user_id = ?').run(userId);
    } else {
      const placeholders = retainedAttemptIds.map(() => '?').join(', ');
      db.prepare(`DELETE FROM quiz_attempts WHERE user_id = ? AND id NOT IN (${placeholders})`).run(userId, ...retainedAttemptIds);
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
