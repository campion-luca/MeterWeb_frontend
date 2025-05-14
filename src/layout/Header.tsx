import { Layout, Typography, Avatar, Space, Tooltip, Button } from 'antd';
import { useAuth } from '../providers/AuthProvider';
import logoFimm from '../assets/logoFimm/logo.svg';
import { CloseCircleTwoTone } from '@ant-design/icons';
import avatarDefault from '../assets/avatar.jpg';
import { useNavigate } from 'react-router-dom';
import GlobalSearchBar from '../components/SearchBar/GlobalSearchBar';

const { Header } = Layout;

const AppHeader = () => {
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Header
      style={{
        backgroundColor: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        height: 80,
        boxShadow: '0 1px 4px rgba(0, 21, 41, 0.08)',
        zIndex: 1000,
      }}
    >
      {/* Logo a sinistra */}
      <Typography.Link href="/home">
        <img src={logoFimm} alt="Logo FIMM" style={{ height: 40 }} />
      </Typography.Link>

      {/* SearchBar centrata con flex */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        <GlobalSearchBar />
      </div>

      {/* User info e logout a destra */}
      <Space size="middle">
        <Typography.Text strong>{username || 'Utente'}</Typography.Text>
        <Avatar src={avatarDefault} />
        <Tooltip title="Esci">
          <Button
            type="text"
            icon={<CloseCircleTwoTone twoToneColor="#ff4d4f" style={{ fontSize: 20 }} />}
            onClick={handleLogout}
          />
        </Tooltip>
      </Space>
    </Header>
  );
};

export default AppHeader;
