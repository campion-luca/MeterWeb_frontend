import { useState } from 'react';
import { message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../providers/AuthProvider'; // IMPORTANTE
import LoginForm from '../components/LoginForm';

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth(); // IMPORTANTE

  const handleLogin = async (values: { username: string; password: string }) => {
    try {
      setLoading(true);
      await login(values.username, values.password); 
      message.success(`Benvenuto ${values.username}`);
      navigate('/home');
    } catch (error) {
      console.error('Errore di login:', error);
      message.error('Login fallito');
    } finally {
      setLoading(false);
    }
  };

  return <LoginForm onSubmit={handleLogin} loading={loading} />;
};

export default LoginPage;
