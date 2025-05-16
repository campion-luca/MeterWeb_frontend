import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { createOperator } from '../api/operatorsApi';
import { Spin, message, Typography, Card, Alert } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';
import type { OperatorPayload } from '../../../types/operators';

const fields: DynamicFormField[] = [
  { name: 'operator_id', label: 'ID Operatore', type: 'text', required: true },
  { name: 'first_name', label: 'Nome', type: 'text', required: true },
  { name: 'last_name', label: 'Cognome', type: 'text', required: true },
  { name: 'username', label: 'Username', type: 'text', required: true },
  { name: 'password', label: 'Password', type: 'password', required: true },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Telefono', type: 'text',  rules: [
    { pattern: /^\d{8,15}$/, message: 'Inserisci un numero valido (8-15 cifre)' },
  ], },
  { name: 'role_id', label: 'Ruolo', type: 'select', required: true, options: [
    { label: 'Amministratore', value: 'ADM' },
    { label: 'Manager', value: 'MGR' },
    { label: 'Operatore', value: 'OP' },
  ] },
];

const CreaOperatorePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (values: OperatorPayload) => {
    setLoading(true);
    setError(null);
    try {
      await createOperator(values);
      message.success('Operatore creato con successo');
      navigate('/dettagli/operatori/lista-operatori');
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      setError(err.response?.data?.message || 'Errore durante la creazione operatore.');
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

        {error && <Alert message="Errore" description={error} type="error" showIcon style={{ marginBottom: 16 }} />}

        {loading ? <Spin size="large" /> : (
          <DynamicForm<OperatorPayload>
            fields={fields}
            onSubmit={handleCreate}
            onCancel={() => navigate(-1)}
            submitLabel="Crea Operatore"
          />
        )}
      </Card>
    </div>
  );
};

export default CreaOperatorePage;
