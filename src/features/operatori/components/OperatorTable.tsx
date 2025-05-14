import { Table, Input, Space, Tag, Avatar, Button, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { MailOutlined, PhoneOutlined, IdcardOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useState } from 'react';

export interface Operator {
  operator_id: string;
  first_name: string;
  last_name: string;
  username: string;
  email?: string;
  phone?: string;
  role: {
    role_id: string;
    role_name: string;
  };
}

const roleColorMap: Record<string, string> = {
  ADM: 'volcano',
  MGR: 'geekblue',
  OP: 'green',
  SUP: 'purple',
  INT: 'cyan',
};

interface OperatorTableProps {
  data: Operator[];
  onEdit: (operator: Operator) => void;
  onDelete: (operator: Operator) => void;
}

const OperatorTable = ({ data, onEdit, onDelete }: OperatorTableProps) => {
  const [search, setSearch] = useState<string>('');

  const filteredData = data.filter((operator) => {
    const fullName = `${operator.first_name} ${operator.last_name}`.toLowerCase();
    return (
      fullName.includes(search.toLowerCase()) ||
      operator.username.toLowerCase().includes(search.toLowerCase()) ||
      (operator.email || '').toLowerCase().includes(search.toLowerCase()) ||
      (operator.phone || '').toLowerCase().includes(search.toLowerCase()) ||
      operator.role.role_name.toLowerCase().includes(search.toLowerCase())
    );
  });

  const columns: ColumnsType<Operator> = [
    {
      title: 'Operatore',
      key: 'fullName',
      sorter: (a, b) => `${a.first_name} ${a.last_name}`.localeCompare(`${b.first_name} ${b.last_name}`),
      showSorterTooltip: { title: 'Clicca per ordinare' },
      render: (_, record) => (
        <Space>
          <Avatar style={{ backgroundColor: '#1890ff' }}>
            {record.first_name.charAt(0)}
            {record.last_name.charAt(0)}
          </Avatar>
          <div>
            <strong>{record.first_name} {record.last_name}</strong>
            <br />
            <small>ID: {record.operator_id}</small>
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
      dataIndex: 'email',
      key: 'email',
      sorter: (a, b) => (a.email || '').localeCompare(b.email || ''),
      showSorterTooltip: { title: 'Clicca per ordinare' },
      render: (email) => (
        <Space>
          <MailOutlined />
          {email || 'N/D'}
        </Space>
      ),
    },
    {
      title: 'Telefono',
      dataIndex: 'phone',
      key: 'phone',
      sorter: (a, b) => (a.phone || '').localeCompare(b.phone || ''),
      showSorterTooltip: { title: 'Clicca per ordinare' },
      render: (phone) => (
        <Space>
          <PhoneOutlined />
          {phone || 'N/D'}
        </Space>
      ),
    },
    {
      title: 'Ruolo',
      key: 'role',
      sorter: (a, b) => a.role.role_name.localeCompare(b.role.role_name),
      showSorterTooltip: { title: 'Clicca per ordinare' },
      render: (_, record) => (
        <Tag color={roleColorMap[record.role.role_id] || 'default'}>
          {record.role.role_name}
        </Tag>
      ),
    },
    {
      title: 'Azioni',
      key: 'actions',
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
        rowKey="operator_id"
        columns={columns}
        dataSource={filteredData}
        pagination={{ pageSize: 8 }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default OperatorTable;
