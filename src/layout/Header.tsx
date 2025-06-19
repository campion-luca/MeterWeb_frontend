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
import Logout from '../assets/images.jpg';
import { BulbOutlined, BulbFilled } from '@ant-design/icons';
import avatarDefault from '../assets/avatar.jpg';
import { useNavigate } from 'react-router-dom';
import GlobalSearchBar from '../components/SearchBar/GlobalSearchBar';
import { useTheme } from '../providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import {
  getOperatorProcurements,
  setSelectedProcurement,
} from '../features/operatori/api/procurementApi';

const { Header } = Layout;

interface ProcurementResponse {
  procurement: {
    procurement_id: number;
    procurement_name: string;
  };
}

const AppHeader = () => {
  const { username, logout, token } = useAuth();
  const navigate = useNavigate();
  const { mode, toggleTheme } = useTheme();
  const { i18n, t } = useTranslation();

  const [tenantOptions, setTenantOptions] = useState<{ value: string; label: string }[]>([]);
  const [selected, setSelected] = useState<string | undefined>(sessionStorage.getItem('tenant_id') ?? undefined);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('lang', lang);
  };

  const handleSelectChange = async (value: string) => {
    try {
      await setSelectedProcurement(Number(value), token!);
      sessionStorage.setItem('tenant_id', value);
      setSelected(value);
    } catch (err) {
      console.error('Errore cambio commessa:', err);
    }
  };

  useEffect(() => {
    if (!token) return;
  
    const loadTenantOptions = async () => {
      try {
        const res: ProcurementResponse[] = await getOperatorProcurements(token);
        console.log("🔍 getOperatorProcurements response:", res);
  
        const uniqueOptions = Array.from(
          new Map(
            res.map((item) => [
              item.procurement.procurement_id,
              {
                value: String(item.procurement.procurement_id),
                label: item.procurement.procurement_name,
              },
            ])
          ).values()
        );
  
        setTenantOptions(uniqueOptions);
  
        const savedTenant = sessionStorage.getItem('tenant_id');
        if (savedTenant && uniqueOptions.some((opt) => opt.value === savedTenant)) {
          setSelected(savedTenant);
        } else {
          setSelected(undefined);
          sessionStorage.removeItem('tenant_id');
        }
  
      } catch (err) {
        console.error('Errore caricamento procurements:', err);
      }
    };
  
    loadTenantOptions();
  }, [token]);
  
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
      <Typography.Link href="/">
        <img src={logoFimm} alt="Logo FIMM" style={{ height: 40 }} />
      </Typography.Link>

      <div style={{ marginLeft: 32 }}>
        <Select
          placeholder="Seleziona commessa"
          value={selected}
          onChange={handleSelectChange}
          options={tenantOptions}
          style={{ width: 200 }}
          size="small"
        />
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        <GlobalSearchBar />
      </div>

      <Space size="middle">
        <Select
          value={i18n.language}
          onChange={handleLanguageChange}
          options={[
            { value: 'it', label: '🇮🇹 Italiano' },
            { value: 'en', label: '🇬🇧 English' },
            { value: 'es', label: '🇪🇸 Español' },
            { value: 'pt', label: '🇵🇹 Português' },
          ]}
          style={{ width: 120 }}
          size="small"
        />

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
            icon={
              <img
                src={Logout}
                alt="logout"
                style={{ width: 30, height: 30, verticalAlign: 'middle' }}
              />
            }
            onClick={handleLogout}
          />
        </Tooltip>
      </Space>
    </Header>
  );
};

export default AppHeader;
