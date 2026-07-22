import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useProgressStore } from '../store/progressStore';
import { createAuthClient, type AuthUser } from './authClient';
import { AuthContext, type AuthContextValue } from './AuthContext';

const authClient = createAuthClient();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [progressMigrated, setProgressMigrated] = useState(false);
  const loadAnonymousProgress = useProgressStore(state => state.loadAnonymousProgress);
  const migrateAnonymousProgressToServer = useProgressStore(state => state.migrateAnonymousProgressToServer);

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
        const migrated = await migrateAnonymousProgressToServer();
        if (active) setProgressMigrated(migrated);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadSession();
    return () => { active = false; };
  }, [loadAnonymousProgress, migrateAnonymousProgressToServer]);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    progressMigrated,
    clearProgressMigrated: () => setProgressMigrated(false),
    login: async (request) => {
      const loggedInUser = await authClient.login(request);
      const migrated = await migrateAnonymousProgressToServer();
      setProgressMigrated(migrated);
      setUser(loggedInUser);
    },
    register: async (request) => {
      const registeredUser = await authClient.register(request);
      const migrated = await migrateAnonymousProgressToServer();
      setProgressMigrated(migrated);
      setUser(registeredUser);
    },
    logout: async () => {
      await authClient.logout();
      setProgressMigrated(false);
      setUser(null);
      await loadAnonymousProgress();
    },
  }), [loading, user, progressMigrated, loadAnonymousProgress, migrateAnonymousProgressToServer]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
