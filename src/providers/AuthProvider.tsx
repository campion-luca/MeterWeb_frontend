import { createContext, useContext, useEffect, useState } from 'react';
import { login as apiLogin } from '../features/auth/api/auth';

// Tipo del contesto corretto con token + username
type AuthContextType = {
  token: string | null;
  username: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('AuthContext non trovato');
  return context;
};

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);

  // Recupero token e username dal localStorage al primo caricamento
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUsername = localStorage.getItem('username');
    if (savedToken) setToken(savedToken);
    if (savedUsername) setUsername(savedUsername);
  }, []);

  const login = async (usernameInput: string, password: string) => {
    const data = await apiLogin(usernameInput, password);
    setToken(data.token);
    setUsername(usernameInput);
    localStorage.setItem('token', data.token);
    localStorage.setItem('username', usernameInput);
  };

  const logout = () => {
    setToken(null);
    setUsername(null);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  };

  return (
    <AuthContext.Provider value={{ token, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
