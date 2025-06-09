import { createContext, useContext, useEffect, useState } from 'react';
import { login as apiLogin } from '../features/auth/api/auth';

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
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const savedToken = sessionStorage.getItem('token');
    const savedUsername = sessionStorage.getItem('username');
    if (savedToken) setToken(savedToken);
    if (savedUsername) setUsername(savedUsername);
    setIsInitialized(true);
  }, []);

  const login = async (usernameInput: string, password: string) => {
    const data = await apiLogin(usernameInput, password); // token + username + selectedProcurement
    setToken(data.access_token);
    setUsername(data.username);

    sessionStorage.setItem('token', data.access_token);
    sessionStorage.setItem('username', data.username);
    sessionStorage.setItem('tenant_id', String(data.selectedProcurement));
  };

  const logout = () => {
    setToken(null);
    setUsername(null);
    sessionStorage.clear();
  };

  if (!isInitialized) return null;

  return (
    <AuthContext.Provider value={{ token, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
