// src/features/autoletture/components/TelelettureTable.tsx
import { Table } from 'antd';

interface Autolettura {
  id: number;
  matricola: string;
  lettura: string;
  costruttore: string;
  datavisita: string;
}

interface Props {
  data: Autolettura[];
}

const AutolettureTable = ({ data }: Props) => {
  const columns = [
    {
      title: 'Matricola',
      dataIndex: 'matricola',
      key: 'matricola',
    },
    {
      title: 'Lettura',
      dataIndex: 'lettura',
      key: 'lettura',
    },
    {
      title: 'Costruttore',
      dataIndex: 'costruttore',
      key: 'costruttore',
    },
    {
      title: 'Data Visita',
      dataIndex: 'datavisita',
      key: 'datavisita',
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 10 }}
    />
  );
};

export default AutolettureTable;
