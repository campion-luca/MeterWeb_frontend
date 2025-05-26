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

const TelelettureTable = ({ data }: Props) => {
  const columns = [
    {
      title: 'Matricola',
      dataIndex: 'matricola',
      key: 'matricola',
      sorter: (a: Autolettura, b: Autolettura) => a.matricola.localeCompare(b.matricola),
    },
    {
      title: 'Lettura',
      dataIndex: 'lettura',
      key: 'lettura',
      sorter: (a: Autolettura, b: Autolettura) => parseFloat(a.lettura) - parseFloat(b.lettura),
    },
    {
      title: 'Costruttore',
      dataIndex: 'costruttore',
      key: 'costruttore',
      sorter: (a: Autolettura, b: Autolettura) => a.costruttore.localeCompare(b.costruttore),
    },
    {
      title: 'Data Visita',
      dataIndex: 'datavisita',
      key: 'datavisita',
      sorter: (a: Autolettura, b: Autolettura) => a.datavisita.localeCompare(b.datavisita),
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

export default TelelettureTable;
