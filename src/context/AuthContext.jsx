import { createContext, useContext, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('smartbank_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email, password) => {
    const users = await api.getUserByEmail(email.trim());
    const found = users[0];

    if (!found || found.password !== password) {
      throw new Error('Invalid email or password');
    }

    localStorage.setItem('smartbank_user', JSON.stringify(found));
    setUser(found);
    return found;
  };

  const logout = () => {
    localStorage.removeItem('smartbank_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);