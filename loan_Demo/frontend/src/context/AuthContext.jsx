import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { authApi } from '../api/endpoints';
import { registerUnauthorizedHandler } from '../api/axiosClient';

const AuthContext = createContext(null);

const decodeRole = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1]))?.role || 'CUSTOMER';
  } catch {
    return 'CUSTOMER';
  }
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(localStorage.getItem('role') || 'CUSTOMER');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      logout();
      toast.error('Session expired. Please login again.');
      navigate('/login');
    });
  }, [navigate]);

  const login = async (payload, remember = false) => {
    setLoading(true);
    try {
      const { data } = await authApi.login(payload);
      const nextRole = decodeRole(data.token);
      setToken(data.token);
      setRole(nextRole);
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', nextRole);
      if (remember && data.refreshToken) {
        localStorage.setItem('refreshToken', data.refreshToken);
      }
      toast.success('Welcome back!');
      navigate(nextRole === 'ADMIN' ? '/admin' : '/app/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      await authApi.register(payload);
      toast.success('Registration successful, please login.');
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setRole('CUSTOMER');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('refreshToken');
  };

  const value = useMemo(
    () => ({ token, role, loading, login, register, logout, isAuthenticated: Boolean(token) }),
    [token, role, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
