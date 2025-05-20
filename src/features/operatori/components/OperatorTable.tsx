import { Table, Input, Space, Tag, Avatar, Button, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  MailOutlined,
  PhoneOutlined,
  IdcardOutlined,
  EditOutlined,
  DeleteOutlined,
  EnvironmentOutlined
} from '@ant-design/icons';
import { useState } from 'react';

export interface Operator {
  last_name: ReactI18NextChildren | Iterable<ReactI18NextChildren>;
  first_name: ReactI18NextChildren | Iterable<ReactI18NextChildren>;
  user_id(user_id: any): unknown;
  user_number: string;
  username: string;
  password: string;
  is_active: boolean;
  role: {
    role_id: number;
    role_name: string;
  };
  masterData: {
    user_id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    country: string;
    province: string;
    city: string;
    address: string;
    street_number: string;
  } | null; // importante: potrebbe essere null!
}

const roleColorMap: Record<string, string> = {
  SUPERADMIN: 'volcano',
  ADMIN: 'geekblue',
  MANAGER: 'green',
  USER: 'purple',
};

interface OperatorTableProps {
  data: Operator[];
  onEdit: (operator: Operator) => void;
  onDelete: (operator: Operator) => void;
}

const OperatorTable = ({ data, onEdit, onDelete }: OperatorTableProps) => {
  const [search, setSearch] = useState<string>('');

  const filteredData = data.filter((operator) => {
    const fullName = `${operator.masterData?.first_name ?? ''} ${operator.masterData?.last_name ?? ''}`.toLowerCase();
    return (
      fullName.includes(search.toLowerCase()) ||
      operator.username.toLowerCase().includes(search.toLowerCase()) ||
      (operator.masterData?.email || '').toLowerCase().includes(search.toLowerCase()) ||
      (operator.masterData?.phone || '').toLowerCase().includes(search.toLowerCase()) ||
      (operator.role?.role_name || '').toLowerCase().includes(search.toLowerCase())
    );
  });

  const columns: ColumnsType<Operator> = [
    {
      title: 'Operatore',
      key: 'fullName',
      sorter: (a, b) => {
        const nameA = `${a.masterData?.first_name ?? ''} ${a.masterData?.last_name ?? ''}`;
        const nameB = `${b.masterData?.first_name ?? ''} ${b.masterData?.last_name ?? ''}`;
        return nameA.localeCompare(nameB);
      },
      showSorterTooltip: { title: 'Clicca per ordinare' },
      render: (_, record) => (
        <Space>
          <Avatar style={{ backgroundColor: '#1890ff' }}>
            {record.masterData?.first_name?.charAt(0) ?? '?'}
            {record.masterData?.last_name?.charAt(0) ?? ''}
          </Avatar>
          <div>
            <strong>
              {record.masterData?.first_name ?? 'N/D'} {record.masterData?.last_name ?? ''}
            </strong>
            <br />
            <small>Matricola: {record.user_number}</small>
          </div>
        </Space>
      ),
    },
    {
      title: 'Username',
      dataIndex: 'username',
      key: 'username',
      sorter: (a, b) => a.username.localeCompare(b.username),
      showSorterTooltip: { title: 'Clicca per ordinare' },
      render: (username) => (
        <Space>
          <IdcardOutlined />
          {username}
        </Space>
      ),
    },
    {
      title: 'Email',
      key: 'email',
      sorter: (a, b) => (a.masterData?.email ?? '').localeCompare(b.masterData?.email ?? ''),
      showSorterTooltip: { title: 'Clicca per ordinare' },
      render: (_, record) => (
        <Space>
          <MailOutlined />
          {record.masterData?.email || 'N/D'}
        </Space>
      ),
    },
    {
      title: 'Telefono',
      key: 'phone',
      sorter: (a, b) => (a.masterData?.phone ?? '').localeCompare(b.masterData?.phone ?? ''),
      showSorterTooltip: { title: 'Clicca per ordinare' },
      render: (_, record) => (
        <Space>
          <PhoneOutlined />
          {record.masterData?.phone || 'N/D'}
        </Space>
      ),
    },
    {
      title: 'Indirizzo',
      key: 'address',
      sorter: (a, b) =>
        `${a.masterData?.address ?? ''} ${a.masterData?.street_number ?? ''}`.localeCompare(
          `${b.masterData?.address ?? ''} ${b.masterData?.street_number ?? ''}`
        ),
      render: (_, record) => (
        <Space>
          <EnvironmentOutlined />
          {record.masterData?.address ?? 'N/D'} {record.masterData?.street_number ?? ''}
        </Space>
      ),
    },
    {
      title: 'Città',
      key: 'city',
      sorter: (a, b) => (a.masterData?.city ?? '').localeCompare(b.masterData?.city ?? ''),
      render: (_, record) => record.masterData?.city ?? 'N/D',
    },
    {
      title: 'Provincia',
      key: 'province',
      sorter: (a, b) => (a.masterData?.province ?? '').localeCompare(b.masterData?.province ?? ''),
      render: (_, record) => record.masterData?.province ?? 'N/D',
    },
    {
      title: 'Nazione',
      key: 'country',
      sorter: (a, b) => (a.masterData?.country ?? '').localeCompare(b.masterData?.country ?? ''),
      render: (_, record) => record.masterData?.country ?? 'N/D',
    },
    {
      title: 'Ruolo',
      key: 'role',
      sorter: (a, b) => (a.role?.role_name ?? '').localeCompare(b.role?.role_name ?? ''),
      render: (_, record) => (
        <Tag color={roleColorMap[record.role?.role_name] || 'default'}>
          {record.role?.role_name ?? 'N/D'}
        </Tag>
      ),
    },
    {
      title: 'Azioni',
      key: 'actions',
      fixed: 'right',
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="Modifica">
            <Button type="primary" icon={<EditOutlined />} onClick={() => onEdit(record)} />
          </Tooltip>
          <Tooltip title="Elimina">
            <Button danger icon={<DeleteOutlined />} onClick={() => onDelete(record)} />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Input.Search
        placeholder="Cerca per nome, email, username, telefono, ruolo..."
        allowClear
        style={{ width: '100%', maxWidth: 400, marginBottom: 16 }}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Table
        rowKey={(record) => record.user_number ?? record.username ?? record.masterData?.user_id ?? ''}
        columns={columns}
        dataSource={filteredData}
        pagination={{ pageSize: 8 }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default OperatorTable;
