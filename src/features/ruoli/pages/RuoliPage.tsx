import { useEffect, useState } from 'react';
import { Table, Typography, Spin, message, Card, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import axios from 'axios';
import { UserOutlined } from '@ant-design/icons';
import ButtonBack from '../../../components/Button/ButtonBack';

interface Role {
  role_id: number;
  role_name: string;
}

const roleDescriptions: Record<string, string> = {
  SUPERADMIN: 'Gestione completa del sistema, inclusa configurazione avanzata.',
  ADMIN: 'Gestione amministrativa degli utenti e delle impostazioni.',
  SUPERVISOR: 'Supervisione e monitoraggio delle attività.',
  OPERATOR: 'Accesso operativo alle funzioni principali.',
  VISITOR: 'Accesso in sola lettura alle sezioni informative.',
};

const roleColors: Record<string, string> = {
  SUPERADMIN: 'volcano',
  ADMIN: 'geekblue',
  SUPERVISOR: 'green',
  OPERATOR: 'purple',
  VISITOR: 'blue',
};

const RuoliPage = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRoles = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/roles`);
        setRoles(res.data);
      } catch (err) {
        message.error('Errore durante il caricamento dei ruoli');
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, []);

  const columns: ColumnsType<Role> = [
    {
      title: 'Ruolo',
      dataIndex: 'role_name',
      key: 'role_name',
      render: (value: string) => (
        <Tag
          color={roleColors[value] || 'default'}
          icon={<UserOutlined />}
          style={{ fontSize: 14, padding: '4px 10px' }}
        >
          {value}
        </Tag>
      ),
    },
    {
      title: 'Descrizione',
      key: 'description',
      render: (_, record) => (
        <Typography.Text type="secondary">
          {roleDescriptions[record.role_name] ?? 'Descrizione del ruolo.'}
        </Typography.Text>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ alignSelf: 'flex-start', marginBottom: 16 }}>
        <ButtonBack danger/>
      </div>

      <Card style={{ width: '100%', maxWidth: 700 }}>
        <Typography.Title level={3} style={{ textAlign: 'center', marginBottom: 24 }}>
          👥 Lista dei Ruoli
        </Typography.Title>

        {loading ? (
          <Spin size="large" style={{ display: 'block', margin: '20px auto' }} />
        ) : (
          <Table
            rowKey="role_id"
            dataSource={roles}
            columns={columns}
            pagination={false}
            bordered
          />
        )}
      </Card>
    </div>
  );
};

export default RuoliPage;
