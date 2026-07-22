import { LESSON_XP_REWARDS, QUIZ_QUESTION_COUNTS, QUIZ_QUESTION_REWARDS } from './progressCatalog.js';

const QUIZ_COMPLETION_BONUS = 50;
const PERFECT_SCORE_BONUS = 100;
const PASSING_SCORE = 70;
const MAX_STORED_QUIZ_ATTEMPTS = 100;
const SPEED_DEMON_THRESHOLD_MS = 90000;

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
  const lessonXp = [...new Set((snapshot.completedLessons ?? []).filter(isCanonicalLessonId))]
    .reduce((total, lessonId) => total + LESSON_XP_REWARDS.get(lessonId), 0);
  const quizXp = (snapshot.quizAttempts ?? []).filter(isQuizAttempt).reduce((total, attempt) => {
    return total + calculateQuizAnswerXp(attempt) + (attempt.passed ? QUIZ_COMPLETION_BONUS : 0) + (attempt.score === 100 ? PERFECT_SCORE_BONUS : 0);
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
  const validAttempts = (snapshot.quizAttempts ?? []).filter(isQuizAttempt);
  if (validAttempts.some(a => a.score === 100)) badges.add('perfect-score');
  if (validAttempts.some(isSpeedDemonAttempt)) badges.add('speed-demon');
  return [...badges].sort().map(badgeId => ({ badgeId, unlockedAt: new Date().toISOString() }));
}

function calculateQuizAnswerXp(attempt) {
  return (attempt.answers ?? []).reduce((total, answer) => {
    if (!answer?.correct || typeof answer.questionId !== 'string') return total;
    const reward = QUIZ_QUESTION_REWARDS.get(answer.questionId);
    if (!reward || reward.moduleId !== attempt.moduleId) return total;
    return total + reward.xpReward;
  }, 0);
}

function isSpeedDemonAttempt(attempt) {
  if (!attempt.startedAt || !attempt.completedAt) return false;
  return new Date(attempt.completedAt).getTime() - new Date(attempt.startedAt).getTime() < SPEED_DEMON_THRESHOLD_MS;
}

function isCanonicalLessonId(value) {
  return typeof value === 'string' && LESSON_XP_REWARDS.has(value);
}

function isQuizAttempt(value) {
  if (!value || typeof value.id !== 'string' || typeof value.moduleId !== 'string' || typeof value.passed !== 'boolean' || typeof value.startedAt !== 'string') return false;
  if (!Number.isInteger(value.score) || value.score < 0 || value.score > 100) return false;
  const questionCount = QUIZ_QUESTION_COUNTS.get(value.moduleId);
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
