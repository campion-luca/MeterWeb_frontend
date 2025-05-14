import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getOperatorById, updateOperator } from '../api/operatorsApi';
import { Spin, message, Typography, Card, Alert } from 'antd';
import FormOperatore from '../components/FormOperatore';

const ModificaOperatorePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [operator, setOperator] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOperator = async () => {
      try {
        const data = await getOperatorById(id!);
        setOperator(data);
      } catch (err) {
        console.error('Errore nel caricamento:', err);
        setError('Errore nel caricamento operatore. Riprova più tardi.');
      } finally {
        setLoading(false);
      }
    };

    if (id) loadOperator();
  }, [id]);

  const handleUpdate = async (values: any) => {
    try {
      await updateOperator(id!, values);
      message.success('Operatore aggiornato con successo');
      navigate('/dettagli/operatori/lista-operatori');
    } catch (error) {
      console.error('Errore aggiornamento:', error);
      message.error('Errore nell\'aggiornamento operatore. Riprova più tardi.');
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        <Typography.Title level={3} style={{ fontWeight: 700, textAlign: 'center' }}>
          ✏️ Modifica Operatore
        </Typography.Title>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
            <Spin size="large" />
          </div>
        ) : error ? (
          <Alert message={error} type="error" showIcon />
        ) : (
          <FormOperatore initialValues={operator} onSubmit={handleUpdate} />
        )}
      </Card>
    </div>
  );
};

export default ModificaOperatorePage;
