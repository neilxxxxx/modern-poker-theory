import type { QuizAttempt, UnlockedBadge, XPEvent } from '../types';

export interface ProgressSnapshot {
  completedLessons: string[];
  quizAttempts: QuizAttempt[];
  xp: number;
  xpHistory: XPEvent[];
  unlockedBadges: UnlockedBadge[];
  lastActiveDate: string;
  streakDays: number;
  correctAnswerCount: number;
  currentStreak: number;
}

export interface ProgressMode {
  authenticated: boolean;
}

export interface ProgressAdapterDependencies {
  storage: Storage;
  fetcher: typeof fetch;
}

export const PROGRESS_STORAGE_KEY = 'mpt-poker-progress';

export const EMPTY_PROGRESS: ProgressSnapshot = {
  completedLessons: [],
  quizAttempts: [],
  xp: 0,
  xpHistory: [],
  unlockedBadges: [],
  lastActiveDate: '',
  streakDays: 0,
  correctAnswerCount: 0,
  currentStreak: 0,
};

export function createProgressAdapter({ storage, fetcher }: ProgressAdapterDependencies) {
  return {
    async load(mode: ProgressMode): Promise<ProgressSnapshot | null> {
      if (!mode.authenticated) return loadAnonymousProgress(storage);

      const response = await fetcher('/api/me/progress', { credentials: 'include' });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? 'Unable to load progress');
      return normalizeSnapshot(body.progress);
    },
    async save(mode: ProgressMode, snapshot: ProgressSnapshot): Promise<ProgressSnapshot> {
      if (!mode.authenticated) {
        storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({ state: snapshot, version: 1 }));
        return snapshot;
      }

      const response = await fetcher('/api/me/progress', {
        method: 'PUT',
        credentials: 'include',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(snapshot),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? 'Unable to save progress');
      return normalizeSnapshot(body.progress);
    },
    async migrateAnonymousProgress(): Promise<ProgressSnapshot | null> {
      if (!storage.getItem(PROGRESS_STORAGE_KEY)) return null;
      const response = await fetcher('/api/me/progress/migrate', {
        method: 'POST',
        credentials: 'include',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(loadAnonymousProgress(storage)),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? 'Unable to migrate progress');
      storage.removeItem(PROGRESS_STORAGE_KEY);
      return normalizeSnapshot(body.progress);
    },
  };
}

function loadAnonymousProgress(storage: Storage): ProgressSnapshot {
  const stored = storage.getItem(PROGRESS_STORAGE_KEY);
  if (!stored) return { ...EMPTY_PROGRESS };
  const parsed = JSON.parse(stored);
  return normalizeSnapshot(parsed.state ?? parsed);
}

export function normalizeSnapshot(progress: Partial<ProgressSnapshot> | null | undefined): ProgressSnapshot {
  return {
    ...EMPTY_PROGRESS,
    ...progress,
    completedLessons: progress?.completedLessons ?? [],
    quizAttempts: progress?.quizAttempts ?? [],
    xpHistory: progress?.xpHistory ?? [],
    unlockedBadges: progress?.unlockedBadges ?? [],
    lastActiveDate: progress?.lastActiveDate ?? '',
    streakDays: progress?.streakDays ?? 0,
    correctAnswerCount: progress?.correctAnswerCount ?? 0,
    currentStreak: progress?.currentStreak ?? 0,
  };
}

export function mergeServerSnapshot(current: ProgressSnapshot, serverProgress: Partial<ProgressSnapshot> | null | undefined): ProgressSnapshot {
  return normalizeSnapshot({
    ...serverProgress,
    xpHistory: current.xpHistory,
    correctAnswerCount: current.correctAnswerCount,
    currentStreak: current.currentStreak,
  });
}
