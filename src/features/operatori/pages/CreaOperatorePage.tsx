import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { createOperator } from '../api/operatorsApi';
import { Spin, message, Typography, Card, Alert } from 'antd';
import FormOperatore from '../components/FormOperatore';
import axios from 'axios';
// ✅ Crea la tipizzazione corretta
export interface OperatorPayload {
  operator_id: string;
  first_name: string;
  last_name: string;
  username: string;
  password: string;
  email: string;
  phone: string;
  role_id: string;
}

const CreaOperatorePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (values: OperatorPayload) => {
    setLoading(true);
    setError(null);
    try {
      await createOperator(values);
      message.success('Operatore creato con successo');
      navigate('/dettagli/operatori/lista-operatori');
    } catch (error: unknown) {
      console.error('Errore creazione:', error);
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
            'Errore durante la creazione operatore. Verifica i dati e riprova.'
        );
      } else {
        setError('Errore imprevisto. Riprova.');
      }
      message.error('Errore nella creazione operatore');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        <Typography.Title level={3} style={{ fontWeight: 700, textAlign: 'center' }}>
          ➕ Crea Nuovo Operatore
        </Typography.Title>

        {error && (
          <Alert
            message="Errore"
            description={error}
            type="error"
            showIcon
            style={{ marginBottom: 16 }}
          />
        )}

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
            <Spin size="large" />
          </div>
        ) : (
          <FormOperatore onSubmit={handleCreate} />
        )}
      </Card>
    </div>
  );
};

export default CreaOperatorePage;
