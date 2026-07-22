import test from 'node:test';
import assert from 'node:assert/strict';
import { createProgressSaveQueue } from './progressSaveQueue.ts';

test('progress save queue serializes writes and only applies the newest saved snapshot', async () => {
  const queue = createProgressSaveQueue<{ version: number }>();
  const applied: Array<{ version: number }> = [];
  const saves: Array<(value: { version: number }) => void> = [];

  queue.enqueue({ version: 1 }, snapshot => new Promise(resolve => saves.push(() => resolve(snapshot))), snapshot => applied.push(snapshot));
  queue.enqueue({ version: 2 }, snapshot => new Promise(resolve => saves.push(() => resolve(snapshot))), snapshot => applied.push(snapshot));

  await waitForMicrotasks();
  assert.equal(saves.length, 1);

  saves[0]({ version: 1 });
  await waitForMicrotasks();
  assert.equal(saves.length, 2);
  assert.deepEqual(applied, []);

  saves[1]({ version: 2 });
  await waitForMicrotasks();
  assert.deepEqual(applied, [{ version: 2 }]);
});

async function waitForMicrotasks() {
  await Promise.resolve();
  await Promise.resolve();
  await Promise.resolve();
}
