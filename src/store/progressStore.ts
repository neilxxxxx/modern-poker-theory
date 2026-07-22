import { create } from 'zustand';
import type { XPEvent, QuizAttempt } from '../types';
import { createProgressAdapter, EMPTY_PROGRESS, mergeServerSnapshot, normalizeSnapshot, type ProgressSnapshot } from './progressAdapter.ts';
import { createProgressSaveQueue } from './progressSaveQueue.ts';

const SCHEMA_VERSION = 1;
const progressSaveQueue = createProgressSaveQueue<ProgressSnapshot>();
let progressLoadRevision = 0;

interface ProgressState extends ProgressSnapshot {
  schemaVersion: number;
  isServerBacked: boolean;
  isHydrating: boolean;

  completeLesson: (lessonId: string, xp: number) => void;
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  unlockBadge: (badgeId: string) => void;
  addXP: (amount: number, reason: string) => void;
  updateStreak: () => void;
  incrementCorrectAnswers: (count: number) => void;
  resetSessionStreak: () => void;
  bumpSessionStreak: () => void;
  isLessonComplete: (lessonId: string) => boolean;
  isModuleComplete: (moduleId: string) => boolean;
  getBestQuizScore: (moduleId: string) => number;
  hasPassedQuiz: (moduleId: string) => boolean;
  loadAnonymousProgress: () => Promise<void>;
  loadServerProgress: () => Promise<void>;
  migrateAnonymousProgressToServer: () => Promise<boolean>;
}

export const useProgressStore = create<ProgressState>()((set, get) => ({
  schemaVersion: SCHEMA_VERSION,
  ...EMPTY_PROGRESS,
  isServerBacked: false,
  isHydrating: true,

  completeLesson: (lessonId, xp) => {
    const state = get();
    if (state.completedLessons.includes(lessonId)) return;
    const event: XPEvent = {
      amount: xp,
      reason: 'Completed lesson',
      timestamp: new Date().toISOString(),
    };
    set(s => ({
      completedLessons: [...s.completedLessons, lessonId],
      xp: s.xp + xp,
      xpHistory: [event, ...s.xpHistory].slice(0, 50),
    }));
    get().updateStreak();
  },

  recordQuizAttempt: (attempt) => {
    set(s => ({
      quizAttempts: [attempt, ...s.quizAttempts].slice(0, 100),
      xp: s.xp + attempt.xpEarned,
      xpHistory: [{
        amount: attempt.xpEarned,
        reason: `Quiz: ${attempt.moduleId}`,
        timestamp: new Date().toISOString(),
      }, ...s.xpHistory].slice(0, 50),
      correctAnswerCount: s.correctAnswerCount + attempt.answers.filter(a => a.correct).length,
    }));
    get().updateStreak();
  },

  unlockBadge: (badgeId) => {
    const state = get();
    if (state.unlockedBadges.some(b => b.badgeId === badgeId)) return;
    set(s => ({
      unlockedBadges: [...s.unlockedBadges, {
        badgeId,
        unlockedAt: new Date().toISOString(),
      }],
    }));
    void saveCurrentProgress(get, set);
  },

  addXP: (amount, reason) => {
    const event: XPEvent = { amount, reason, timestamp: new Date().toISOString() };
    set(s => ({
      xp: s.xp + amount,
      xpHistory: [event, ...s.xpHistory].slice(0, 50),
    }));
    void saveCurrentProgress(get, set);
  },

  updateStreak: () => {
    const today = new Date().toISOString().split('T')[0];
    const state = get();
    if (state.lastActiveDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      const newStreak = state.lastActiveDate === yesterday ? state.streakDays + 1 : 1;
      set({ lastActiveDate: today, streakDays: newStreak });
    }
    void saveCurrentProgress(get, set);
  },

  incrementCorrectAnswers: (count) => {
    set(s => ({ correctAnswerCount: s.correctAnswerCount + count }));
    void saveCurrentProgress(get, set);
  },

  resetSessionStreak: () => set({ currentStreak: 0 }),

  bumpSessionStreak: () => set(s => ({ currentStreak: s.currentStreak + 1 })),

  isLessonComplete: (lessonId) => get().completedLessons.includes(lessonId),

  isModuleComplete: (moduleId) => get().hasPassedQuiz(moduleId),

  getBestQuizScore: (moduleId) => {
    const attempts = get().quizAttempts.filter(a => a.moduleId === moduleId);
    if (attempts.length === 0) return 0;
    return Math.max(...attempts.map(a => a.score));
  },

  hasPassedQuiz: (moduleId) => get().quizAttempts.some(a => a.moduleId === moduleId && a.passed),

  loadAnonymousProgress: async () => {
    const revision = ++progressLoadRevision;
    set({ isServerBacked: false, isHydrating: true });
    try {
      const snapshot = await getAdapter().load({ authenticated: false });
      if (revision === progressLoadRevision) {
        set({ ...normalizeSnapshot(snapshot), isServerBacked: false, isHydrating: false });
      }
    } finally {
      if (revision === progressLoadRevision) set({ isHydrating: false });
    }
  },

  loadServerProgress: async () => {
    const revision = ++progressLoadRevision;
    set({ isServerBacked: true, isHydrating: true });
    try {
      const snapshot = await getAdapter().load({ authenticated: true });
      if (revision === progressLoadRevision) {
        set({ ...mergeServerSnapshot(snapshotFromState(get()), snapshot), isServerBacked: true, isHydrating: false });
      }
    } finally {
      if (revision === progressLoadRevision) set({ isHydrating: false });
    }
  },

  migrateAnonymousProgressToServer: async () => {
    const revision = ++progressLoadRevision;
    set({ isServerBacked: true, isHydrating: true });
    try {
      const migratedSnapshot = await getAdapter().migrateAnonymousProgress();
      const snapshot = migratedSnapshot ?? await getAdapter().load({ authenticated: true });
      if (revision === progressLoadRevision) {
        set({ ...mergeServerSnapshot(snapshotFromState(get()), snapshot), isServerBacked: true, isHydrating: false });
      }
      return Boolean(migratedSnapshot);
    } finally {
      if (revision === progressLoadRevision) set({ isHydrating: false });
    }
  },
}));

function snapshotFromState(state: ProgressState): ProgressSnapshot {
  return {
    completedLessons: state.completedLessons,
    quizAttempts: state.quizAttempts,
    xp: state.xp,
    xpHistory: state.xpHistory,
    unlockedBadges: state.unlockedBadges,
    lastActiveDate: state.lastActiveDate,
    streakDays: state.streakDays,
    correctAnswerCount: state.correctAnswerCount,
    currentStreak: state.currentStreak,
  };
}

async function saveCurrentProgress(get: () => ProgressState, set: (state: Partial<ProgressState>) => void) {
  const state = get();
  if (state.isHydrating) return;
  const snapshot = snapshotFromState(state);
  await progressSaveQueue.enqueue(
    snapshot,
    value => getAdapter().save({ authenticated: state.isServerBacked }, value),
    saved => {
      if (get().isServerBacked) {
        set({ ...mergeServerSnapshot(snapshotFromState(get()), saved), isServerBacked: true });
      }
    },
  );
}

function getAdapter() {
  return createProgressAdapter({
    storage: window.localStorage,
    fetcher: window.fetch.bind(window),
  });
}
