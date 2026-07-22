import test from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_PROGRESS, PROGRESS_STORAGE_KEY, type ProgressSnapshot } from './progressAdapter.ts';
import { useProgressStore } from './progressStore.ts';

const localSnapshot: ProgressSnapshot = {
  completedLessons: ['module1-lesson1'],
  quizAttempts: [],
  xp: 10,
  xpHistory: [],
  unlockedBadges: [],
  lastActiveDate: '2026-07-21',
  streakDays: 1,
  correctAnswerCount: 0,
  currentStreak: 0,
};

test('progress store migrates anonymous progress and applies canonical server progress', async () => {
  const storage = new MemoryStorage();
  storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({ state: localSnapshot, version: 1 }));
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  installWindow({
    storage,
    fetcher: async (url, init) => {
      calls.push({ url: String(url), init });
      assert.deepEqual(JSON.parse(String(init?.body)).completedLessons, ['module1-lesson1']);
      return jsonResponse(200, {
        progress: { ...localSnapshot, completedLessons: ['module1-lesson1', 'module1-lesson2'], xp: 20 },
      });
    },
  });
  useProgressStore.setState({ ...EMPTY_PROGRESS, schemaVersion: 1, isServerBacked: false, isHydrating: false });

  assert.equal(await useProgressStore.getState().migrateAnonymousProgressToServer(), true);

  const state = useProgressStore.getState();
  assert.deepEqual(state.completedLessons, ['module1-lesson1', 'module1-lesson2']);
  assert.equal(state.xp, 20);
  assert.equal(state.isServerBacked, true);
  assert.equal(state.isHydrating, false);
  assert.equal(storage.getItem(PROGRESS_STORAGE_KEY), null);
  assert.deepEqual(calls.map(call => [call.url, call.init?.method, call.init?.credentials]), [
    ['/api/me/progress/migrate', 'POST', 'include'],
  ]);
});

function installWindow({ storage, fetcher }: { storage: Storage; fetcher: typeof fetch }) {
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { localStorage: storage, fetch: fetcher },
  });
}

class MemoryStorage implements Storage {
  private values = new Map<string, string>();
  get length() { return this.values.size; }
  clear() { this.values.clear(); }
  getItem(key: string) { return this.values.get(key) ?? null; }
  key(index: number) { return [...this.values.keys()][index] ?? null; }
  removeItem(key: string) { this.values.delete(key); }
  setItem(key: string, value: string) { this.values.set(key, value); }
}

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}
