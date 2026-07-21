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
