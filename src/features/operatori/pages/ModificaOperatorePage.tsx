import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getOperatorById, updateOperator } from '../api/operatorsApi';
import { Spin, message, Typography, Card, Alert } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';
import type { OperatorPayload } from '../../../types/operators';

const fields: DynamicFormField[] = [
  { name: 'operator_id', label: 'ID Operatore', type: 'text', required: true, disabled: true },
  { name: 'first_name', label: 'Nome', type: 'text', required: true },
  { name: 'last_name', label: 'Cognome', type: 'text', required: true },
  { name: 'username', label: 'Username', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Telefono', type: 'text' },
  { name: 'role_id', label: 'Ruolo', type: 'select', required: true, disabled: true, options: [
    { label: 'Amministratore', value: 'ADM' },
    { label: 'Manager', value: 'MGR' },
    { label: 'Operatore', value: 'OP' },
  ] },
];

const ModificaOperatorePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [operator, setOperator] = useState<OperatorPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOperator = async () => {
      try {
        const data = await getOperatorById(id!);
        setOperator({
          operator_id: data.operator_id,
          first_name: data.first_name,
          last_name: data.last_name,
          username: data.username,
          email: data.email,
          phone: data.phone,
          role_id: data.role.role_id,
        });
      } catch {
        setError('Errore nel caricamento operatore. Riprova più tardi.');
      } finally {
        setLoading(false);
      }
    };

    if (id) loadOperator();
  }, [id]);

  const handleUpdate = async (values: OperatorPayload) => {
    try {
      await updateOperator(id!, values);
      message.success('Operatore aggiornato con successo');
      navigate('/dettagli/operatori/lista-operatori');
    } catch {
      message.error('Errore nell\'aggiornamento operatore. Riprova più tardi.');
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        <Typography.Title level={3} style={{ fontWeight: 700, textAlign: 'center' }}>
          ✏️ Modifica Operatore
        </Typography.Title>

        {loading ? <Spin size="large" /> : error ? <Alert message={error} type="error" showIcon /> : (
          <DynamicForm<OperatorPayload>
            fields={fields}
            initialValues={operator!}
            onSubmit={handleUpdate}
            onCancel={() => navigate(-1)}
            submitLabel="Aggiorna Operatore"
          />
        )}
      </Card>
    </div>
  );
};

export default ModificaOperatorePage;
