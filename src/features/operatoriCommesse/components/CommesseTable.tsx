import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';

export interface CommessaDTO {
  procurement_id: number;
  procurement_name: string;
  description: string;
}

interface CommesseTableProps {
  data: CommessaDTO[];
  selectedRowKeys: React.Key[];
  onSelectChange: (selectedRowKeys: React.Key[]) => void;
}

const CommesseTable = ({ data, selectedRowKeys, onSelectChange }: CommesseTableProps) => {
  const columns: ColumnsType<CommessaDTO> = [
    {
      title: 'Nome Commessa',
      dataIndex: 'procurement_name',
    },
    {
      title: 'Descrizione',
      dataIndex: 'description',
    },
  ];

  return (
    <Table
      rowKey="procurement_id"
      columns={columns}
      dataSource={data}
      pagination={false}
      rowSelection={{
        selectedRowKeys,
        onChange: onSelectChange,
      }}
      bordered
      size="middle"
    />
  );
};

export default CommesseTable;
