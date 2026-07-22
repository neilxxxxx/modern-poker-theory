import { createContext } from 'react';
import type { AuthUser, LoginRequest, RegisterRequest } from './authClient';

export interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  progressMigrated: boolean;
  clearProgressMigrated: () => void;
  login: (request: LoginRequest) => Promise<void>;
  register: (request: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
