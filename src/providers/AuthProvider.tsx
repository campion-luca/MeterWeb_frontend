import { createContext, useContext, useEffect, useState } from 'react';
import { login as apiLogin } from '../features/auth/api/auth';

type AuthContextType = {
  token: string | null;
  username: string | null;
  userId: number | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

// Hook per usare il contesto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('AuthContext non trovato');
  return context;
};

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [userId, setUserId] = useState<number | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Al primo render, recupera i dati dal localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUsername = localStorage.getItem('username');
    const savedUserId = localStorage.getItem('user_id');
    if (savedToken) setToken(savedToken);
    if (savedUsername) setUsername(savedUsername);
    if (savedUserId) setUserId(Number(savedUserId));
    setIsInitialized(true);
  }, []);

  // Funzione di login
  const login = async (usernameInput: string, password: string) => {
    const data = await apiLogin(usernameInput, password); // deve restituire anche user_id
    setToken(data.token);
    setUsername(usernameInput);
    setUserId(data.user_id);

    localStorage.setItem('token', data.token);
    localStorage.setItem('username', usernameInput);
    localStorage.setItem('user_id', String(data.user_id));
  };

  // Funzione di logout
  const logout = () => {
    setToken(null);
    setUsername(null);
    setUserId(null);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('user_id');
    localStorage.removeItem('tenant_id'); // Rimuove anche tenant
  };

  if (!isInitialized) return null; // oppure uno Spinner globale

  return (
    <AuthContext.Provider value={{ token, username, userId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
