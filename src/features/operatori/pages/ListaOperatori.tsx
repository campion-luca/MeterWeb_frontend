import { useEffect, useState } from 'react';
import { Typography, Spin, Divider } from 'antd';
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
      {/* Titolo elegante, centrato, extra bold */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Typography.Title
          level={2}
          style={{
            marginBottom: 8,
            fontWeight: 800,
            fontSize: '2.2rem',
            color: '#1f1f1f',
          }}
        >
          👥 Lista Operatori
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Gestisci, visualizza e ricerca gli operatori della piattaforma
        </Typography.Paragraph>
        <Divider />
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <OperatorTable data={operators} />
      )}
    </div>
  );
};

export default ListaOperatoriPage;
