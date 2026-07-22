import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useProgressStore } from '../store/progressStore';
import { createAuthClient, type AuthUser } from './authClient';
import { AuthContext, type AuthContextValue } from './AuthContext';

const authClient = createAuthClient();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const loadAnonymousProgress = useProgressStore(state => state.loadAnonymousProgress);
  const loadServerProgress = useProgressStore(state => state.loadServerProgress);

  useEffect(() => {
    let active = true;

    async function loadSession() {
      let currentUser: AuthUser | null;
      try {
        currentUser = await authClient.me();
      } catch {
        currentUser = null;
      }

      if (!active) return;
      if (!currentUser) {
        setUser(null);
        await loadAnonymousProgress();
        if (active) setLoading(false);
        return;
      }

      setUser(currentUser);
      try {
        await loadServerProgress();
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadSession();
    return () => { active = false; };
  }, [loadAnonymousProgress, loadServerProgress]);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    login: async (request) => {
      const loggedInUser = await authClient.login(request);
      await loadServerProgress();
      setUser(loggedInUser);
    },
    register: async (request) => {
      const registeredUser = await authClient.register(request);
      await loadServerProgress();
      setUser(registeredUser);
    },
    logout: async () => {
      await authClient.logout();
      setUser(null);
      await loadAnonymousProgress();
    },
  }), [loading, user, loadAnonymousProgress, loadServerProgress]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
