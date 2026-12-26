import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api, getErrorMessage } from '../lib/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('gb_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authLoading, setAuthLoading] = useState(true);

  const persistSession = (token, nextUser) => {
    if (token) localStorage.setItem('gb_token', token);
    if (nextUser) {
      localStorage.setItem('gb_user', JSON.stringify(nextUser));
      setUser(nextUser);
    }
  };

  const clearSession = () => {
    localStorage.removeItem('gb_token');
    localStorage.removeItem('gb_user');
    setUser(null);
  };

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('gb_token');
    if (!token) {
      clearSession();
      setAuthLoading(false);
      return null;
    }
    try {
      const { data } = await api.get('/auth/me');
      if (data?.user) {
        persistSession(null, data.user);
        setAuthLoading(false);
        return data.user;
      }
      clearSession();
      setAuthLoading(false);
      return null;
    } catch (err) {
      if (err?.response?.status === 401 || err?.response?.status === 403) {
        clearSession();
      }
      setAuthLoading(false);
      return null;
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    persistSession(data.token, data.user);
    toast.success(data.message || 'Welcome back!');
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    toast.success(data.message || 'Registration successful! Please log in.');
    return data.user;
  };

  const googleLogin = async (googlePayload) => {
    const { data } = await api.post('/auth/google', googlePayload);
    persistSession(data.token, data.user);
    toast.success(data.message || 'Signed in with Google!');
    return data.user;
  };

  const updateProfile = async (updates) => {
    const { data } = await api.patch('/auth/profile', updates);
    persistSession(null, data.user);
    toast.success(data.message || 'Profile updated!');
    return data.user;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Ignore logout network error and still clear client session
    }
    clearSession();
    toast.success('You have been logged out.');
  };

  const value = {
    user,
    authLoading,
    isAuthenticated: Boolean(user),
    login,
    register,
    googleLogin,
    updateProfile,
    refreshUser,
    logout,
    getErrorMessage,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
