import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth';
import apiClient from '../services/api';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
}

interface AuthUser {
  id: string;
  name: string;
  role: 'admin' | 'rider';
}

interface AuthContextValue extends AuthState {
  login: (credentials: { username: string; password: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'delivery-admin-auth';

function loadPersisted(): AuthState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { accessToken: null, refreshToken: null, user: null };
    }
    const parsed = JSON.parse(raw) as AuthState;
    if (parsed.accessToken) {
      apiClient.defaults.headers.common.Authorization = `Bearer ${parsed.accessToken}`;
    }
    return parsed;
  } catch (error) {
    console.error('Failed to load auth state', error);
    return { accessToken: null, refreshToken: null, user: null };
  }
}

function persist(state: AuthState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to persist auth state', error);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [state, setState] = useState<AuthState>(() => loadPersisted());

  useEffect(() => {
    const handler = () => {
      setState({ accessToken: null, refreshToken: null, user: null });
      navigate('/login', { replace: true });
    };
    window.addEventListener('auth:unauthorized', handler);
    return () => window.removeEventListener('auth:unauthorized', handler);
  }, [navigate]);

  useEffect(() => {
    persist(state);
    if (state.accessToken) {
      apiClient.defaults.headers.common.Authorization = `Bearer ${state.accessToken}`;
    } else {
      delete apiClient.defaults.headers.common.Authorization;
    }
  }, [state]);

  const login = useCallback(async ({ username, password }: { username: string; password: string }) => {
    const { user, accessToken, refreshToken } = await authService.login({ username, password });
    setState({ user: { id: user.id, name: user.name, role: user.role }, accessToken, refreshToken });
    navigate('/', { replace: true });
  }, [navigate]);

  const logout = useCallback(() => {
    setState({ accessToken: null, refreshToken: null, user: null });
    navigate('/login', { replace: true });
  }, [navigate]);

  const value = useMemo<AuthContextValue>(() => ({
    ...state,
    login,
    logout,
  }), [login, logout, state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }

  return ctx;
}
