import { Table, Input, Space, Button, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined, DeleteOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import type { Company } from '@/features/configGenerale/api/companiesApi';
import { useState } from 'react';

interface CompanyTableProps {
  data: Company[];
  onEdit?: (company: Company) => void;
  onDelete?: (company: Company) => void;
}

const CompanyTable = ({ data, onEdit, onDelete }: CompanyTableProps) => {
  const [search, setSearch] = useState<string>('');

  const filteredData = data.filter((company) => {
    const fullText = JSON.stringify(company).toLowerCase();
    return fullText.includes(search.toLowerCase());
  });

  const columns: ColumnsType<Company> = [
    {
      title: 'Nome Azienda',
      dataIndex: 'company_name',
      key: 'company_name',
      sorter: (a, b) => a.company_name.localeCompare(b.company_name),
      showSorterTooltip: { title: 'Clicca per ordinare' },
      render: (text) => <strong>{text}</strong>,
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
      sorter: (a, b) => (a.email ?? '').localeCompare(b.email ?? ''),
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
      sorter: (a, b) => (a.phone ?? '').localeCompare(b.phone ?? ''),
      render: (phone) => (
        <Space>
          <PhoneOutlined />
          {phone || 'N/D'}
        </Space>
      ),
    },
    {
      title: 'Azioni',
      key: 'actions',
      fixed: 'right',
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
    <div>
      <Input.Search
        placeholder="Cerca per nome, email, telefono, P.IVA..."
        allowClear
        style={{ width: '100%', maxWidth: 400, marginBottom: 16 }}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Table
        rowKey={(record) => record.company_code}
        columns={columns}
        dataSource={filteredData}
        pagination={{ pageSize: 8 }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default CompanyTable;
