import { createContext, useContext, useMemo, useState } from 'react';
import api from '../utils/api.js';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

const AuthContext = createContext(null);

const resolveToken = (payload) =>
  payload?.access_token ||
  payload?.token ||
  payload?.jwt ||
  payload?.auth_token ||
  payload?.data?.access_token ||
  null;

const resolveUser = (payload) => payload?.user || payload?.data || null;

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(USER_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  });
  const [authError, setAuthError] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  const persist = (nextToken, nextUser) => {
    if (nextToken) {
      localStorage.setItem(TOKEN_KEY, nextToken);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }

    if (nextUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  };

  const login = async (credentials) => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      const { data } = await api.post('/auth/login', credentials);
      const nextToken = resolveToken(data);
      const nextUser = resolveUser(data) || data;

      if (!nextToken) {
        throw new Error('Login response did not include an access token.');
      }

      persist(nextToken, nextUser);
      setToken(nextToken);
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      const message =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        'Unable to sign in. Please try again.';
      setAuthError(message);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  };

  const signup = async (payload) => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      const { data } = await api.post('/auth/signup', payload);
      return data;
    } catch (error) {
      const message =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        'Unable to sign up. Please try again.';
      setAuthError(message);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    persist(null, null);
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      authError,
      authLoading,
      login,
      signup,
      logout,
      setAuthError,
    }),
    [user, token, authError, authLoading],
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
