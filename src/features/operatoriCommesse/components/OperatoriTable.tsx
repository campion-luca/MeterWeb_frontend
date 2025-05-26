import { Table, Tag, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';

export interface OperatoreDTO {
  user_id: number;
  user_number: string;
  masterData: {
    first_name: string;
    last_name: string;
    city: string;
    province: string;
  } | null;
}

interface OperatoriTableProps {
  data: OperatoreDTO[];
  selectedRowKeys: React.Key[];
  onSelectChange: (selectedRowKeys: React.Key[]) => void;
}

const OperatoriTable = ({ data, selectedRowKeys, onSelectChange }: OperatoriTableProps) => {
  const columns: ColumnsType<OperatoreDTO> = [
    {
      title: 'Nome',
      render: (_, record) => record.masterData?.first_name ?? 'N/D',
    },
    {
      title: 'Cognome',
      render: (_, record) => record.masterData?.last_name ?? 'N/D',
    },
    {
      title: 'Matricola',
      dataIndex: 'user_number',
    },
    {
      title: 'Città',
      render: (_, record) => record.masterData?.city ?? 'N/D',
    },
    {
      title: 'Provincia',
      render: (_, record) => record.masterData?.province ?? 'N/D',
    },
  ];

  return (
    <Table
      rowKey="user_id"
      columns={columns}
      dataSource={data}
      pagination={false}
      rowSelection={{
        selectedRowKeys,
        onChange: onSelectChange,
      }}
      bordered
      size="middle"
      style={{ marginBottom: 24 }}
    />
  );
};

export default OperatoriTable;
