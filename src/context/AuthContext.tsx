import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

/**
 * Auth Context - Manages global authentication state (token, userId, phoneNumber)
 */
interface AuthContextType {
  token: string | null;
  userId: string | null;
  phoneNumber: string | null;
  setAuth: (auth: { token: string; userId: string; phoneNumber: string }) => void;
  clearAuth: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Initialize state from localStorage
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('authToken'));
  const [userId, setUserId] = useState<string | null>(() => localStorage.getItem('userId'));
  const [phoneNumber, setPhoneNumber] = useState<string | null>(() => localStorage.getItem('phoneNumber'));

  const setAuth = ({ token, userId, phoneNumber }: { token: string; userId: string; phoneNumber: string }) => {
    setToken(token);
    setUserId(userId);
    setPhoneNumber(phoneNumber);
    // Persist to localStorage
    localStorage.setItem('authToken', token);
    localStorage.setItem('userId', userId);
    localStorage.setItem('phoneNumber', phoneNumber);
  };

  const clearAuth = () => {
    setToken(null);
    setUserId(null);
    setPhoneNumber(null);
    // Clear from localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('phoneNumber');
  };

  return (
    <AuthContext.Provider value={{ token, userId, phoneNumber, setAuth, clearAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
