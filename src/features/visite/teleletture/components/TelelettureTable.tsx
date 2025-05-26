import { Table } from 'antd';
import type { Telelettura } from '../../../../types/telelettura'; // usa il tipo corretto

interface Props {
  data: Telelettura[];
}

const TelelettureTable = ({ data }: Props) => {
  const columns = [
    {
      title: 'Matricola',
      dataIndex: 'matricola',
      key: 'matricola',
      sorter: (a: Telelettura, b: Telelettura) => a.matricola.localeCompare(b.matricola),
    },
    {
      title: 'Lettura',
      dataIndex: 'lettura',
      key: 'lettura',
      sorter: (a: Telelettura, b: Telelettura) => a.lettura - b.lettura,
    },
    {
      title: 'Costruttore',
      dataIndex: 'costruttore',
      key: 'costruttore',
      sorter: (a: Telelettura, b: Telelettura) => a.costruttore.localeCompare(b.costruttore),
    },
    {
      title: 'Data Visita',
      dataIndex: 'datavisita',
      key: 'datavisita',
      sorter: (a: Telelettura, b: Telelettura) => a.datavisita.localeCompare(b.datavisita),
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
