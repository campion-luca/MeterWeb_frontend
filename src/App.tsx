import AppRoutes from './routes/AppRoutes';
import AuthProvider from './providers/AuthProvider';
import './App.css';
import { App as AntdApp } from 'antd'; 

function App() {
  return (
    <AntdApp>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </AntdApp>
  );
}

export default App;
