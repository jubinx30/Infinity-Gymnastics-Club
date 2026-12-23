import { createContext, useState, useEffect } from 'react';
import { isAuthBackendConfigured, loginParent, signupParent } from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const backendConfigured = isAuthBackendConfigured();

  useEffect(() => {
    const stored = localStorage.getItem('igc_auth_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('igc_auth_user');
      }
    }
    setLoading(false);
  }, []);

  async function login(credentials) {
    const data = await loginParent(credentials);
    setUser(data.user);
    localStorage.setItem('igc_auth_user', JSON.stringify(data.user));
    return data;
  }

  async function signup(payload) {
    const data = await signupParent(payload);
    setUser(data.user);
    localStorage.setItem('igc_auth_user', JSON.stringify(data.user));
    return data;
  }

  function updateProfile(updates) {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem('igc_auth_user', JSON.stringify(updated));
      return updated;
    });
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('igc_auth_user');
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        backendConfigured,
        login,
        signup,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
