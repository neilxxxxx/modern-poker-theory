import type { AuthUser } from './authClient';

export function getAuthNavState(user: AuthUser | null) {
  return {
    nickname: user?.nickname ?? null,
    showLogin: !user,
    showRegister: !user,
    showLogout: Boolean(user),
  };
}
