import { useEffect, useState } from 'react';
import { Typography, Spin } from 'antd';
import OperatorTable from '../components/OperatorTable';
import { getOperators } from '../api/operatorsApi';

const ListaOperatoriPage = () => {
  const [operators, setOperators] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOperators = async () => {
      try {
        const data = await getOperators();
        setOperators(data);
      } catch (error) {
        console.error('Errore caricamento operatori:', error);
      } finally {
        setLoading(false);
      }
    };

    loadOperators();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <Typography.Title level={3}>Lista Operatori</Typography.Title>
      {loading ? <Spin /> : <OperatorTable data={operators} />}
    </div>
  );
};

export default ListaOperatoriPage;
