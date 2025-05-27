import { Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Lavorazione } from '../../../types/lavorazione';

interface Props {
  data: Lavorazione[];
}

const LavorazioniTable = ({ data }: Props) => {
  const columns: ColumnsType<Lavorazione> = [
    {
      title: 'Nome Lavorazione',
      dataIndex: 'work_name',
      key: 'work_name',
    },
    {
      title: 'Data Inizio',
      dataIndex: 'start_date',
      key: 'start_date',
    },
    {
      title: 'Data Fine',
      dataIndex: 'end_date',
      key: 'end_date',
    },
    {
      title: 'Frequenza',
      dataIndex: 'frequency',
      key: 'frequency',
    },
    {
      title: 'Attiva',
      dataIndex: 'is_active',
      key: 'is_active',
      render: (val: boolean) => (
        <Tag color={val ? 'green' : 'red'}>
          {val ? 'Attiva' : 'Inattiva'}
        </Tag>
      ),
    },
  ];

  return (
    <Table
      rowKey="work_name"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 10 }}
      scroll={{ x: 'max-content' }}
    />
  );
};

export default LavorazioniTable;
