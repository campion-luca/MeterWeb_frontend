import { Table, Button, Tooltip, Space, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Contract } from '../api/contrattiApi';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

interface ContractTableProps {
  data: Contract[];
  onEdit?: (contract: Contract) => void;
  onDelete?: (contract: Contract) => void;
}

const ContractTable = ({ data, onEdit, onDelete }: ContractTableProps) => {
    const columns: ColumnsType<Contract> = [
        {
          title: 'Operatore',
          key: 'user',
          sorter: (a, b) =>
            `${a.user?.masterData?.first_name ?? ''} ${a.user?.masterData?.last_name ?? ''}`.localeCompare(
              `${b.user?.masterData?.first_name ?? ''} ${b.user?.masterData?.last_name ?? ''}`
            ),
          render: (_, record) =>
            record.user ? `${record.user.masterData?.first_name} ${record.user.masterData?.last_name}` : 'N/D',
        },
        {
          title: 'Data Assunzione',
          dataIndex: 'hire_date',
          key: 'hire_date',
          sorter: (a, b) => a.hire_date.localeCompare(b.hire_date),
        },
        {
          title: 'Data Fine',
          dataIndex: 'termination_date',
          key: 'termination_date',
          sorter: (a, b) => a.termination_date.localeCompare(b.termination_date),
        },
        {
          title: 'Attivo',
          dataIndex: 'is_active',
          key: 'is_active',
          sorter: (a, b) => Number(b.is_active) - Number(a.is_active),
          render: (value) => (
            <Tag color={value ? 'green' : 'red'}>
              {value ? 'Attivo' : 'Terminato'}
            </Tag>
          ),
        },
        {
          title: 'Azioni',
          key: 'actions',
          render: (_, record) => (
            <Space>
              {onEdit && (
                <Tooltip title="Modifica">
                  <Button type="primary" icon={<EditOutlined />} onClick={() => onEdit(record)} />
                </Tooltip>
              )}
              {onDelete && (
                <Tooltip title="Elimina">
                  <Button danger icon={<DeleteOutlined />} onClick={() => onDelete(record)} />
                </Tooltip>
              )}
            </Space>
          ),
        },
      ];

  return (
    <Table
      rowKey="employment_contract_id"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 8 }}
      scroll={{ x: 'max-content' }}
    />
  );
};

export default ContractTable;
