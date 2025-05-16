import { Table, Button, Space, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { Company } from '@/features/configGenerale/api/companiesApi';

interface CompanyTableProps {
  data: Company[];
  onEdit?: (company: Company) => void;
  onDelete?: (company: Company) => void;
}

const CompanyTable = ({ data, onEdit, onDelete }: CompanyTableProps) => {
  const columns: ColumnsType<Company> = [
    {
      title: 'Codice Azienda',
      dataIndex: 'company_code',
      key: 'company_code',
      sorter: (a, b) => a.company_code.localeCompare(b.company_code),
      showSorterTooltip: { title: 'Clicca per ordinare' },
    },
    {
      title: 'Nome Azienda',
      dataIndex: 'company_name',
      key: 'company_name',
      sorter: (a, b) => a.company_name.localeCompare(b.company_name),
      showSorterTooltip: { title: 'Clicca per ordinare' },
    },
    {
        title: 'Partita IVA',
        dataIndex: 'tax_code',
        key: 'tax_code',
        sorter: (a, b) => a.tax_code.localeCompare(b.tax_code),
        showSorterTooltip: { title: 'Clicca per ordinare' },
      },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      sorter: (a, b) => (a.email || '').localeCompare(b.email || ''),
      showSorterTooltip: { title: 'Clicca per ordinare' },
    },
    {
      title: 'Telefono',
      dataIndex: 'phone',
      key: 'phone',
      sorter: (a, b) => (a.phone || '').localeCompare(b.phone || ''),
      showSorterTooltip: { title: 'Clicca per ordinare' },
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
      rowKey="company_code"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 8 }}
      scroll={{ x: 'max-content' }}
    />
  );
};

export default CompanyTable;
