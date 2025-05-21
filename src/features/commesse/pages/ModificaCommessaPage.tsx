import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getCommesseByEnte, aggiornaCommessa } from '../api/commesseApi';
import { Card, Typography, Spin, message, Alert } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';

const fields: DynamicFormField[] = [
  { name: 'procurement_name', label: 'Nome Commessa', type: 'text', required: true },
  { name: 'description', label: 'Descrizione', type: 'textarea' },
  { name: 'start_date', label: 'Data Inizio', type: 'date', required: true },
  { name: 'end_date', label: 'Data Fine', type: 'date', required: true },
];

const ModificaCommessaPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [commessa, setCommessa] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCommessa = async () => {
      try {
        const all = await getCommesseByEnte(0); // 0 = placeholder, carica tutte
        const found = all.find((c) => String(c.procurement_id) === id);
        if (!found) throw new Error('Commessa non trovata');
        setCommessa(found);
      } catch (err) {
        setError('Errore nel caricamento commessa');
      } finally {
        setLoading(false);
      }
    };

    if (id) loadCommessa();
  }, [id]);

  const handleSubmit = async (values: any) => {
    try {
      await aggiornaCommessa(Number(id), values);
      message.success('Commessa aggiornata con successo');
      navigate(-1);
    } catch {
      message.error('Errore aggiornamento commessa');
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        <Typography.Title level={3} style={{ textAlign: 'center' }}>✏️ Modifica Commessa</Typography.Title>
        {loading ? (
          <Spin />
        ) : error ? (
          <Alert message={error} type="error" showIcon />
        ) : (
          <DynamicForm
            fields={fields}
            initialValues={commessa!}
            onSubmit={handleSubmit}
            onCancel={() => navigate(-1)}
            submitLabel="Aggiorna Commessa"
          />
        )}
      </Card>
    </div>
  );
};

export default ModificaCommessaPage;
