import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  fetchSession,
  getApiBaseUrl,
  loginWithCredentials,
  loginWithGoogleToken,
  logoutSession,
} from '../api/authClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(() => Boolean(getApiBaseUrl()));

  const refreshSession = useCallback(async () => {
    if (!getApiBaseUrl()) {
      setUser(null);
      setIsLoading(false);
      return null;
    }
    setIsLoading(true);
    try {
      const sessionUser = await fetchSession();
      setUser(sessionUser);
      return sessionUser;
    } catch {
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    if (!getApiBaseUrl()) {
      setUser(null);
      setIsLoading(false);
      return () => {
        active = false;
      };
    }

    fetchSession()
      .then((sessionUser) => {
        if (active) {
          setUser(sessionUser);
        }
      })
      .catch(() => {
        if (active) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const authenticatedUser = await loginWithCredentials(email, password);
    setUser(authenticatedUser);
    return authenticatedUser;
  }, []);

  const loginWithGoogle = useCallback(async (token) => {
    const authenticatedUser = await loginWithGoogleToken(token);
    setUser(authenticatedUser);
    return authenticatedUser;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutSession();
    } catch {
      // Always clear local session state even if network logout fails.
    } finally {
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      loginWithGoogle,
      logout,
      refreshSession,
    }),
    [user, isLoading, login, loginWithGoogle, logout, refreshSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
