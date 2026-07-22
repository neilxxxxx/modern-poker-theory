export interface AuthUser {
  id: number;
  nickname: string;
}

export interface LoginRequest {
  nickname: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  inviteCode: string;
}

export function createAuthClient(fetcher: typeof fetch = fetch) {
  return {
    async login(request: LoginRequest): Promise<AuthUser> {
      return authRequest(fetcher, '/api/auth/login', request);
    },
    async register(request: RegisterRequest): Promise<AuthUser> {
      return authRequest(fetcher, '/api/auth/register', request);
    },
    async me(): Promise<AuthUser | null> {
      const response = await fetcher('/api/me', { credentials: 'include' });
      if (response.status === 401) return null;
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? 'Unable to load current user');
      return body.user;
    },
    async logout(): Promise<void> {
      const response = await fetcher('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.error ?? 'Unable to log out');
      }
    },
  };
}

async function authRequest(fetcher: typeof fetch, url: string, request: LoginRequest | RegisterRequest): Promise<AuthUser> {
  const response = await fetcher(url, {
    method: 'POST',
    credentials: 'include',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(request),
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.error ?? 'Authentication failed');
  return body.user;
}
