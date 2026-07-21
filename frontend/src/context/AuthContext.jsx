import { createContext, useContext, useMemo, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('smartDispatchUser') || 'null'));

  const persist = (data) => {
    localStorage.setItem('smartDispatchUser', JSON.stringify(data));
    setUser(data);
  };

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    persist(data);
    return data;
  };

  const adminLogin = async (email, password) => {
    const { data } = await api.post('/admin/login', { email, password });
    persist(data);
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    persist(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('smartDispatchUser');
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, adminLogin, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
