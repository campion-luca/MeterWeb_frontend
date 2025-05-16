import { Space, Tag, Avatar, Button, Tooltip } from 'antd';
import { MailOutlined, PhoneOutlined, IdcardOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import GenericTable from '../../../components/Table/GenericTable';
import type { ColumnsType } from 'antd/es/table';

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
  onEdit?: (operator: Operator) => void;
  onDelete?: (operator: Operator) => void;
  showActions?: boolean;
}

const OperatorTable = ({ data, onEdit, onDelete, showActions = true }: OperatorTableProps) => {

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
      sorter: (a, b) => (a.email || '').localeCompare(b.email || ''),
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
      render: (_, record) => (
        <Tag color={roleColorMap[record.role.role_id] || 'default'}>
          {record.role.role_name}
        </Tag>
      ),
    },
  ];

  if (showActions) {
    columns.push({
      title: 'Azioni',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="Modifica">
            <Button type="primary" icon={<EditOutlined />} onClick={() => onEdit?.(record)} />
          </Tooltip>
          <Tooltip title="Elimina">
            <Button danger icon={<DeleteOutlined />} onClick={() => onDelete?.(record)} />
          </Tooltip>
        </Space>
      ),
    });
  }

  return (
    <GenericTable
      columns={columns}
      dataSource={data}
      rowKey="operator_id"
      searchable
      searchPlaceholder="Cerca per nome, email, username, telefono, ruolo..."
      pageSize={8}
    />
  );
};

export default OperatorTable;
