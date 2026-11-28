import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { loginUser, registerUser } from '../api/auth';
import { SESSION_EXPIRED_EVENT } from '../api/client';
import { clearSession, readSession, saveSession } from '../utils/sessionStorage';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readSession()?.user ?? null);

  const startSession = useCallback((session) => {
    saveSession(session);
    setUser(session.user);
    return session.user;
  }, []);

  const login = useCallback(
    async (credentials) => startSession(await loginUser(credentials)),
    [startSession],
  );

  const register = useCallback(
    async (details) => startSession(await registerUser(details)),
    [startSession],
  );

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  // The API client fires this when the server rejects a stored token (expired or revoked).
  useEffect(() => {
    window.addEventListener(SESSION_EXPIRED_EVENT, logout);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, logout);
  }, [logout]);

  const value = useMemo(
    () => ({ user, isAdmin: user?.role === 'admin', login, register, logout }),
    [user, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
