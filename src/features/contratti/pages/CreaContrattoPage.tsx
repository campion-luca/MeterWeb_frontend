import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { createContract } from '../api/contrattiApi';
import { getUsersForContract } from '../api/contrattiApi';
import { message, Spin, Card, Typography, Alert } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';

interface ContractPayload {
  user_id: number;
  hire_date: string;
  termination_date: string;
  is_active: boolean;
}

const CreaContrattoPage = () => {
  const [loading, setLoading] = useState(false);
  const [usersOptions, setUsersOptions] = useState<{ label: string; value: number }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const users = await getUsersForContract();
        setUsersOptions(users.map(u => ({
          label: `${u.first_name} ${u.last_name}`,
          value: u.user_id
        })));
      } catch {
        message.error("Errore nel caricamento degli utenti");
      }
    };

    loadUsers();
  }, []);

  const fields: DynamicFormField[] = [
    {
      name: 'user_id',
      label: 'Operatore',
      type: 'select',
      required: true,
      options: usersOptions
    },
    {
      name: 'hire_date',
      label: 'Data Assunzione',
      type: 'date',
      required: true,
    },
    {
      name: 'termination_date',
      label: 'Data Fine',
      type: 'date',
      required: true,
    },
  ];

  const handleCreate = async (values: any) => {
    setLoading(true);
    setError(null);

    const today = new Date().toISOString().split('T')[0];
    const isActive = values.termination_date >= today;

    try {
      const payload: ContractPayload = {
        user_id: values.user_id,
        hire_date: values.hire_date,
        termination_date: values.termination_date,
        is_active: isActive,
      };

      await createContract(payload);
      message.success("Contratto creato con successo");
      navigate('/contratti');
    } catch (err) {
      setError('Errore durante la creazione del contratto.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        <Typography.Title level={3} style={{ textAlign: 'center' }}>
          ➕ Crea Nuovo Contratto
        </Typography.Title>

        {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 16 }} />}

        {loading ? (
          <Spin size="large" />
        ) : (
          <DynamicForm
            fields={fields}
            onSubmit={handleCreate}
            onCancel={() => navigate(-1)}
            submitLabel="Crea Contratto"
          />
        )}
      </Card>
    </div>
  );
};

export default CreaContrattoPage;
