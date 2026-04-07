import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  role: string;
  badgeNumber: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, userData: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(sessionStorage.getItem('kavach_token'));
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = sessionStorage.getItem('kavach_user');
      return saved ? (JSON.parse(saved) as User) : null;
    } catch {
      return null;
    }
  });

  // ✅ Defensive load
  useEffect(() => {
    try {
      const savedUser = sessionStorage.getItem('kavach_user');
      const savedToken = sessionStorage.getItem('kavach_token');

      if (savedUser && savedToken) {
        setUser(JSON.parse(savedUser));
        setToken(savedToken);
      }
    } catch {
      // corrupted storage protection
      sessionStorage.removeItem('kavach_user');
      sessionStorage.removeItem('kavach_token');
      setUser(null);
      setToken(null);
    }
  }, []);

  const login = (newToken: string, userData: User) => {
    sessionStorage.setItem('kavach_token', newToken);
    sessionStorage.setItem('kavach_user', JSON.stringify(userData));

    setToken(newToken);
    setUser(userData);
  };

  const logout = () => {
    sessionStorage.removeItem('kavach_token');
    sessionStorage.removeItem('kavach_user');

    setToken(null);
    setUser(null);

    // ✅ Hard reload to fully clear memory state
    window.location.href = '/#/admin/login';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token || !!sessionStorage.getItem('kavach_token')
      }}
    >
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
};
