import test from 'node:test';
import assert from 'node:assert/strict';
import { createAuthClient } from './authClient.ts';

test('auth client logs in, registers, reads current user, and logs out with credentials', async () => {
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  const fetcher: typeof fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    if (String(url) === '/api/auth/login') {
      assert.deepEqual(JSON.parse(String(init?.body)), { nickname: 'learner', password: 'password123' });
      return jsonResponse(200, { user: { id: 1, nickname: 'learner' } });
    }
    if (String(url) === '/api/auth/register') {
      assert.deepEqual(JSON.parse(String(init?.body)), { inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'learner', password: 'password123' });
      return jsonResponse(201, { user: { id: 1, nickname: 'learner' } });
    }
    if (String(url) === '/api/me') {
      return jsonResponse(200, { user: { id: 1, nickname: 'learner' } });
    }
    if (String(url) === '/api/auth/logout') {
      return jsonResponse(200, { ok: true });
    }
    throw new Error(`Unexpected URL ${String(url)}`);
  };

  const client = createAuthClient(fetcher);

  assert.deepEqual(await client.login({ nickname: 'learner', password: 'password123' }), { id: 1, nickname: 'learner' });
  assert.deepEqual(await client.register({ inviteCode: 'MPT-8KQ4-X7ZD', nickname: 'learner', password: 'password123' }), { id: 1, nickname: 'learner' });
  assert.deepEqual(await client.me(), { id: 1, nickname: 'learner' });
  await client.logout();

  assert.deepEqual(calls.map(call => [call.url, call.init?.method, call.init?.credentials]), [
    ['/api/auth/login', 'POST', 'include'],
    ['/api/auth/register', 'POST', 'include'],
    ['/api/me', undefined, 'include'],
    ['/api/auth/logout', 'POST', 'include'],
  ]);
});

test('auth client returns null for unauthenticated current user and surfaces API errors', async () => {
  const client = createAuthClient(async (url) => {
    if (String(url) === '/api/me') return jsonResponse(401, { error: 'Authentication required' });
    return jsonResponse(401, { error: 'Invalid nickname or password' });
  });

  assert.equal(await client.me(), null);
  await assert.rejects(
    client.login({ nickname: 'learner', password: 'wrong' }),
    /Invalid nickname or password/,
  );
});

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}
