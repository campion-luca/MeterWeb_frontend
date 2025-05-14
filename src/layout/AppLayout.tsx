import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import AppHeader from './Header';
const { Content } = Layout;

const AppLayout = () => (
  <Layout style={{ minHeight: '100vh', flexDirection: 'column' }}>
    <AppHeader />
    {/* Contenuto dinamico */}
    <Content style={{ padding: 24, background: '#f5f5f5', flexGrow: 1 }}>
      <Outlet />
    </Content>
  </Layout>
);

export default AppLayout;
