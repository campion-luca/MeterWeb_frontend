import { Table, Input, Space, Tag, Avatar } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { UserOutlined, MailOutlined, PhoneOutlined, IdcardOutlined } from '@ant-design/icons';
import { useState } from 'react';

interface Operator {
  operator_id: string;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  phone: string;
  role: {
    role_id: string;
    role_name: string;
  };
}

const roleColorMap: Record<string, string> = {
  ADM: 'volcano',
  MGR: 'geekblue',
  OP: 'green',
};

const OperatorTable = ({ data }: { data: Operator[] }) => {
  const [search, setSearch] = useState<string>('');

  const filteredData = data.filter((operator) => {
    const fullName = `${operator.first_name} ${operator.last_name}`.toLowerCase();
    return (
      fullName.includes(search.toLowerCase()) ||
      operator.username.toLowerCase().includes(search.toLowerCase()) ||
      operator.email.toLowerCase().includes(search.toLowerCase()) ||
      operator.phone.toLowerCase().includes(search.toLowerCase()) ||
      operator.role.role_name.toLowerCase().includes(search.toLowerCase())
    );
  });

  const columns: ColumnsType<Operator> = [
    {
      title: 'Operatore',
      key: 'fullName',
      sorter: (a, b) => `${a.first_name} ${a.last_name}`.localeCompare(`${b.first_name} ${b.last_name}`),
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
      sorter: (a, b) => a.email.localeCompare(b.email),
      render: (email) => (
        <Space>
          <MailOutlined />
          {email}
        </Space>
      ),
    },
    {
      title: 'Telefono',
      dataIndex: 'phone',
      key: 'phone',
      sorter: (a, b) => a.phone.localeCompare(b.phone),
      render: (phone) => (
        <Space>
          <PhoneOutlined />
          {phone}
        </Space>
      ),
    },
    {
      title: 'Ruolo',
      key: 'role',
      sorter: (a, b) => a.role.role_name.localeCompare(b.role.role_name),
      render: (_, record) => (
        <Tag color={roleColorMap[record.role.role_id] || 'default'}>
          {record.role.role_name}
        </Tag>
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
        columns={columns}
        dataSource={filteredData.map((op) => ({ ...op, key: op.operator_id }))}
        pagination={{ pageSize: 8 }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default OperatorTable;
