import { useState, useEffect, createContext } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // Sync token to localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  // Load User
  const loadUser = async () => {
    try {
      if (localStorage.token) {
        const res = await api.get('/auth/me');
        setUser(res.data);
      }
    } catch (err) {
      setUser(null);
      setToken(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadUser();
  }, []);

  const register = async (formData) => {
    const res = await api.post('/auth/register', formData);
    setToken(res.data.token);
    await loadUser();
  };

  const login = async (formData) => {
    const res = await api.post('/auth/login', formData);
    setToken(res.data.token);
    await loadUser();
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, register, login, logout, loadUser }}>
      {children}
    </AuthContext.Provider>
  );
};
