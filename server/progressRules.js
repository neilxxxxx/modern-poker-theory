const COMPLETED_LESSON_XP = 10;
const QUIZ_COMPLETION_BONUS = 50;
const PERFECT_SCORE_BONUS = 100;
const PASSING_SCORE = 70;
const MAX_STORED_QUIZ_ATTEMPTS = 100;

// Server-side canonical registry for the MVP. Backend JS intentionally does not
// import TS curriculum files at runtime, so reward decisions are constrained to
// stable IDs and quiz counts mirrored from src/data/*.en.ts. Client-provided
// xp, xpEarned, unlockedBadges, fake lesson IDs, fake module IDs, per-answer
// correctness, and mismatched pass flags are ignored.
const CANONICAL_LESSON_IDS = new Set([
  'module1-lesson1', 'module1-lesson2', 'module1-lesson3', 'module1-lesson4',
  'module2-lesson1', 'module2-lesson2', 'module2-lesson3', 'module2-lesson4',
  'module3-lesson1', 'module3-lesson2', 'module3-lesson3', 'module3-lesson4', 'module3-lesson5', 'module3-lesson6',
  'module4-lesson1', 'module4-lesson2', 'module4-lesson3', 'module4-lesson4', 'module4-lesson5', 'module4-lesson6',
  'module5-lesson1', 'module5-lesson2', 'module5-lesson3', 'module5-lesson4',
  'module6-lesson1', 'module6-lesson2', 'module6-lesson3', 'module6-lesson4', 'module6-lesson5',
  'module7-lesson1', 'module7-lesson2', 'module7-lesson3', 'module7-lesson4', 'module7-lesson5', 'module7-lesson6',
  'module8-lesson1', 'module8-lesson2', 'module8-lesson3', 'module8-lesson4', 'module8-lesson5', 'module8-lesson6',
  'module9-lesson1', 'module9-lesson2', 'module9-lesson3', 'module9-lesson4', 'module9-lesson5',
  'module10-lesson1', 'module10-lesson2', 'module10-lesson3', 'module10-lesson4', 'module10-lesson5', 'module10-lesson6', 'module10-lesson7',
]);

const CANONICAL_QUIZ_QUESTION_COUNTS = new Map([
  ['module1', 8], ['module2', 8], ['module3', 8], ['module4', 8], ['module5', 8],
  ['module6', 8], ['module7', 8], ['module8', 8], ['module9', 8], ['module10', 8],
]);

export function normalizeProgress(input = {}) {
  return {
    completedLessons: Array.isArray(input.completedLessons) ? input.completedLessons.filter(isCanonicalLessonId) : [],
    quizAttempts: Array.isArray(input.quizAttempts) ? input.quizAttempts.filter(isQuizAttempt).map(sanitizeQuizAttempt) : [],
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
    .slice(0, MAX_STORED_QUIZ_ATTEMPTS);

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
  const lessonXp = new Set((snapshot.completedLessons ?? []).filter(isCanonicalLessonId)).size * COMPLETED_LESSON_XP;
  const quizXp = (snapshot.quizAttempts ?? []).filter(isQuizAttempt).reduce((total, attempt) => {
    return total + (attempt.passed ? QUIZ_COMPLETION_BONUS : 0) + (attempt.score === 100 ? PERFECT_SCORE_BONUS : 0);
  }, 0);
  return lessonXp + quizXp;
}

export function calculateBadges(snapshot) {
  const badges = new Set();
  const passedModules = new Set((snapshot.quizAttempts ?? []).filter(isQuizAttempt).filter(a => a.passed).map(a => a.moduleId));
  const moduleBadges = {
    module1: 'first-hand', module2: 'range-ranger', module3: 'math-wizard', module4: 'position-pro', module5: 'board-reader',
    module6: 'bet-sizer', module7: 'river-shark', module8: 'exploit-master', module9: 'study-master', module10: 'mathematician',
  };
  for (const [moduleId, badgeId] of Object.entries(moduleBadges)) {
    if (passedModules.has(moduleId)) badges.add(badgeId);
  }
  if ((snapshot.quizAttempts ?? []).filter(isQuizAttempt).some(a => a.score === 100)) badges.add('perfect-score');
  return [...badges].sort().map(badgeId => ({ badgeId, unlockedAt: new Date().toISOString() }));
}

function isCanonicalLessonId(value) {
  return typeof value === 'string' && CANONICAL_LESSON_IDS.has(value);
}

function isQuizAttempt(value) {
  if (!value || typeof value.id !== 'string' || typeof value.moduleId !== 'string' || typeof value.passed !== 'boolean' || typeof value.startedAt !== 'string') return false;
  if (!Number.isInteger(value.score) || value.score < 0 || value.score > 100) return false;
  const questionCount = CANONICAL_QUIZ_QUESTION_COUNTS.get(value.moduleId);
  if (!questionCount) return false;
  if (value.passed !== (value.score >= PASSING_SCORE)) return false;
  if (value.answers !== undefined && (!Array.isArray(value.answers) || value.answers.length > questionCount)) return false;
  return true;
}

function sanitizeQuizAttempt(attempt) {
  return {
    id: attempt.id,
    moduleId: attempt.moduleId,
    score: attempt.score,
    passed: attempt.passed,
    answers: Array.isArray(attempt.answers) ? attempt.answers : [],
    startedAt: typeof attempt.startedAt === 'string' ? attempt.startedAt : null,
    completedAt: typeof attempt.completedAt === 'string' ? attempt.completedAt : null,
  };
}
