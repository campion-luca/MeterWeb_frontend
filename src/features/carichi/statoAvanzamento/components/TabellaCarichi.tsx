import { Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';

interface Carico {
  load_id: number;
  load_name: string;
  load_date: string;
  quantity: number;
  is_active: boolean;
}

interface Props {
  carichi: Carico[];
}

const TabellaCarichi = ({ carichi }: Props) => {
  const columns: ColumnsType<Carico> = [
    { title: 'Nome Carico', dataIndex: 'load_name', key: 'load_name'},
    { title: 'Data Carico', dataIndex: 'load_date', key: 'load_date' },
    { title: 'Quantità', dataIndex: 'quantity', key: 'quantity' },
    {
      title: 'Attivo',
      dataIndex: 'is_active',
      key: 'is_active',
      render: (active: boolean) => (
        <Tag color={active ? 'green' : 'red'}>
          {active ? 'Attivo' : 'Non attivo'}
        </Tag>
      ),
    },
  ];

  return <Table columns={columns} dataSource={carichi} rowKey="load_id" pagination={false} />;
};

export default TabellaCarichi;
