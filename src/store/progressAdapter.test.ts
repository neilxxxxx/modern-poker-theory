import test from 'node:test';
import assert from 'node:assert/strict';
import { createProgressAdapter, PROGRESS_STORAGE_KEY, type ProgressSnapshot } from './progressAdapter.ts';

const snapshot: ProgressSnapshot = {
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

test('progress adapter uses localStorage for anonymous progress', async () => {
  const storage = new MemoryStorage();
  const fetcher: typeof fetch = async () => {
    throw new Error('anonymous progress should not call the server');
  };
  const adapter = createProgressAdapter({ storage, fetcher });

  await adapter.save({ authenticated: false }, snapshot);

  assert.deepEqual(await adapter.load({ authenticated: false }), snapshot);
  assert.equal(storage.getItem('mpt-poker-progress')?.includes('module1-lesson1'), true);
});

test('progress adapter uses backend API for authenticated progress', async () => {
  const storage = new MemoryStorage();
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  const adapter = createProgressAdapter({
    storage,
    fetcher: async (url, init) => {
      calls.push({ url: String(url), init });
      if (init?.method === 'PUT') {
        assert.deepEqual(JSON.parse(String(init.body)).completedLessons, ['module1-lesson1']);
        return jsonResponse(200, { progress: { ...snapshot, completedLessons: ['module1-lesson1', 'module1-lesson2'], xp: 20 } });
      }
      return jsonResponse(200, { progress: snapshot });
    },
  });

  assert.deepEqual(await adapter.load({ authenticated: true }), snapshot);
  assert.deepEqual(await adapter.save({ authenticated: true }, snapshot), { ...snapshot, completedLessons: ['module1-lesson1', 'module1-lesson2'], xp: 20 });
  assert.deepEqual(calls.map(call => [call.url, call.init?.method, call.init?.credentials]), [
    ['/api/me/progress', undefined, 'include'],
    ['/api/me/progress', 'PUT', 'include'],
  ]);
  assert.equal(storage.getItem('mpt-poker-progress'), null);
});

test('progress adapter migrates localStorage progress to the backend once', async () => {
  const storage = new MemoryStorage();
  storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({ state: snapshot, version: 1 }));
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  const adapter = createProgressAdapter({
    storage,
    fetcher: async (url, init) => {
      calls.push({ url: String(url), init });
      assert.deepEqual(JSON.parse(String(init?.body)).completedLessons, ['module1-lesson1']);
      return jsonResponse(200, { progress: { ...snapshot, completedLessons: ['module1-lesson1', 'module1-lesson2'], xp: 20 } });
    },
  });

  assert.deepEqual(await adapter.migrateAnonymousProgress(), { ...snapshot, completedLessons: ['module1-lesson1', 'module1-lesson2'], xp: 20 });
  assert.deepEqual(calls.map(call => [call.url, call.init?.method, call.init?.credentials]), [
    ['/api/me/progress/migrate', 'POST', 'include'],
  ]);
  assert.equal(storage.getItem(PROGRESS_STORAGE_KEY), null);
});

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
