import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiUrl } from '../utils/api';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { showToast } = useToast();
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('verilens_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('verilens_token') || null);
  const [refreshToken, setRefreshToken] = useState(() => localStorage.getItem('verilens_refresh_token') || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('verilens_token', token);
    } else {
      localStorage.removeItem('verilens_token');
      localStorage.removeItem('verilens_refresh_token');
      localStorage.removeItem('verilens_user');
    }
  }, [token]);

  const login = (userData, authToken, newRefreshToken = null) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('verilens_user', JSON.stringify(userData));
    localStorage.setItem('verilens_token', authToken);
    if (newRefreshToken) {
      setRefreshToken(newRefreshToken);
      localStorage.setItem('verilens_refresh_token', newRefreshToken);
    }
    const displayName = userData?.name || userData?.email?.split('@')[0] || 'User';
    showToast({
      title: 'Welcome Back',
      message: `Welcome, ${displayName}!`,
      type: 'success',
    });
  };

  const logout = useCallback(() => {
    const currentRefresh = localStorage.getItem('verilens_refresh_token');
    if (currentRefresh) {
      fetch(apiUrl('/api/auth/logout'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: currentRefresh }),
      }).catch(() => {});
    }
    setUser(null);
    setToken(null);
    setRefreshToken(null);
    localStorage.removeItem('verilens_user');
    localStorage.removeItem('verilens_token');
    localStorage.removeItem('verilens_refresh_token');
    showToast({
      title: 'Logged Out',
      message: 'You have logged out.',
      type: 'info',
    });
  }, [showToast]);

  const refreshAccessToken = useCallback(async () => {
    const storedRefresh = refreshToken || localStorage.getItem('verilens_refresh_token');
    if (!storedRefresh) return null;

    try {
      const res = await fetch(apiUrl('/api/auth/refresh'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: storedRefresh }),
      });
      if (!res.ok) {
        logout();
        return null;
      }
      const data = await res.json();
      if (data.token) {
        setToken(data.token);
        localStorage.setItem('verilens_token', data.token);
      }
      if (data.refreshToken) {
        setRefreshToken(data.refreshToken);
        localStorage.setItem('verilens_refresh_token', data.refreshToken);
      }
      return data.token || null;
    } catch {
      return null;
    }
  }, [refreshToken, logout]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        refreshToken,
        isAuthenticated: !!token,
        login,
        logout,
        refreshAccessToken,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
