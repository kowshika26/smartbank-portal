/**
 * FILE PURPOSE:
 * Manages login sessions across the entire SmartBank portal.
 * It remembers who is currently signed in (even if the user refreshes the page),
 * checks email and password credentials during sign-in, and provides a logout
 * function that any screen or button in the app can use.
 */

import { createContext, useContext, useState } from 'react';
import { api } from '../services/api';

// Create a shared "container" that holds the logged-in user's details for all pages to read
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Store the active user's profile; on initial load, check browser storage so refreshing doesn't log them out
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('smartbank_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Verify email and password against our mock database and start a session
  const login = async (email, password) => {
    // Look up matching user records by email address (ignoring extra spaces)
    const users = await api.getUserByEmail(email.trim());
    const found = users[0];

    // Stop and show an error if no matching email exists or the password is wrong
    if (!found || found.password !== password) {
      throw new Error('Invalid email or password');
    }

    // Save the signed-in user's profile to browser storage and update the active session state
    localStorage.setItem('smartbank_user', JSON.stringify(found));
    setUser(found);
    return found;
  };

  // Clear the saved session from browser storage and reset the active user to null
  const logout = () => {
    localStorage.removeItem('smartbank_user');
    setUser(null);
  };

  // Share the user object, login function, and logout function with every screen wrapped inside AuthProvider
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Shortcut hook so any component can simply call useAuth() to access user, login, or logout
export const useAuth = () => useContext(AuthContext);