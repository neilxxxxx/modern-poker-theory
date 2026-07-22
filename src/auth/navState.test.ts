import test from 'node:test';
import assert from 'node:assert/strict';
import { getAuthNavState } from './navState.ts';

test('auth nav state shows login and register when logged out', () => {
  assert.deepEqual(getAuthNavState(null), {
    nickname: null,
    showLogin: true,
    showRegister: true,
    showLogout: false,
  });
});

test('auth nav state shows nickname and logout when logged in', () => {
  assert.deepEqual(getAuthNavState({ id: 1, nickname: 'learner' }), {
    nickname: 'learner',
    showLogin: false,
    showRegister: false,
    showLogout: true,
  });
});
