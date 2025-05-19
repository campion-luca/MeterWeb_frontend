import {
  Layout,
  Typography,
  Avatar,
  Space,
  Tooltip,
  Button,
  Select,
} from 'antd';
import { useAuth } from '../providers/AuthProvider';
import logoFimm from '../assets/logoFimm/logo.svg';
import { CloseCircleTwoTone, BulbOutlined, BulbFilled } from '@ant-design/icons';
import avatarDefault from '../assets/avatar.jpg';
import { useNavigate } from 'react-router-dom';
import GlobalSearchBar from '../components/SearchBar/GlobalSearchBar';
import { useTheme } from '../providers/ThemeProvider';
import { useTranslation } from 'react-i18next';

const { Header } = Layout;

const AppHeader = () => {
  const { username, logout } = useAuth();
  const navigate = useNavigate();
  const { mode, toggleTheme } = useTheme();
  const { i18n, t } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('lang', lang);
  };

  return (
    <Header
      style={{
        backgroundColor: mode === 'dark' ? '#1f1f1f' : '#ffffff',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        height: 80,
        boxShadow: '0 1px 4px rgba(0, 21, 41, 0.08)',
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <Typography.Link href="/home">
        <img src={logoFimm} alt="Logo FIMM" style={{ height: 40 }} />
      </Typography.Link>

      {/* SearchBar centrata */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        <GlobalSearchBar />
      </div>

      {/* Lingua + Tema + User Info */}
      <Space size="middle">
        {/* 🔤 Language Switcher */}
        <Select
          value={i18n.language}
          onChange={handleLanguageChange}
          options={[
            { value: 'it', label: '🇮🇹 Italiano' },
            { value: 'en', label: '🇬🇧 English' },
            { value: 'es', label: '🇪🇸 Español' },
            { value: 'pt', label: '🇵🇹 Português'},
          ]}
          style={{ width: 120 }}
          size="small"
        />

        {/* 💡 Tema scuro/chiaro */}
        <Tooltip title={`Tema ${mode === 'dark' ? 'chiaro' : 'scuro'}`}>
          <Button
            type="text"
            icon={mode === 'dark' ? <BulbFilled /> : <BulbOutlined />}
            onClick={toggleTheme}
          />
        </Tooltip>

        <Typography.Text strong>{username || 'Utente'}</Typography.Text>
        <Avatar src={avatarDefault} />
        <Tooltip title={t('logout') || 'Esci'}>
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
