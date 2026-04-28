import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('portfolio-admin-token')));

  useEffect(() => {
    const token = localStorage.getItem('portfolio-admin-token');
    if (!token) {
      setLoading(false);
      return;
    }

    let active = true;

    async function loadMe() {
      try {
        const response = await api.get('/auth/me');
        if (active) {
          setUser(response.data.admin);
        }
      } catch (error) {
        console.error(error);
        localStorage.removeItem('portfolio-admin-token');
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadMe();

    return () => {
      active = false;
    };
  }, []);

  async function login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    localStorage.setItem('portfolio-admin-token', response.data.token);
    setUser(response.data.admin);
    return response.data;
  }

  function logout() {
    localStorage.removeItem('portfolio-admin-token');
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, logout, setUser }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}