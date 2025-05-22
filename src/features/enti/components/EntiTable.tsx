import { Table, Button, Tooltip, Space } from 'antd';
import { EditOutlined, DeleteOutlined, FileTextOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { Entity } from '../../../types/entity.d';

interface EntiTableProps {
  data: Entity[];
  onEdit: (ente: Entity) => void;
  onDelete: (ente: Entity) => void;
  onViewCommesse: (ente: Entity) => void;
}

const EntiTable = ({ data, onEdit, onDelete, onViewCommesse }: EntiTableProps) => {
  const columns: ColumnsType<Entity> = [
    {
      title: 'Ente',
      dataIndex: 'contracting_authority_name',
      sorter: (a, b) => a.contracting_authority_name.localeCompare(b.contracting_authority_name),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      sorter: (a, b) => a.email.localeCompare(b.email),
    },
    {
      title: 'Telefono',
      dataIndex: 'phone',
      sorter: (a, b) => a.phone.localeCompare(b.phone),
    },
    {
      title: 'Azienda',
      dataIndex: 'company_name',
      sorter: (a, b) => a.company_name.localeCompare(b.company_name),
    },
    {
      title: 'Azioni',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Tooltip title="Commesse">
            <Button
              icon={<FileTextOutlined />}
              style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
              onClick={() => onViewCommesse(record)}
            />
          </Tooltip>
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
    <Table
      rowKey="contracting_authority_id"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 10 }}
      scroll={{ x: 'max-content' }}
    />
  );
};

export default EntiTable;
