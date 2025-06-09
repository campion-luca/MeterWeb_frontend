import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { createContract, getUsersForContract } from '../api/contrattiApi';
import { message, Spin, Card, Typography, Alert } from 'antd';
import ContractForm, { type ContractFormField } from '../components/ContractForm';
import dayjs from 'dayjs';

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

  const fields: ContractFormField[] = [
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
      required: true
    },
    {
      name: 'termination_date',
      label: 'Data Fine',
      type: 'date',
      required: true
    }
  ];

  const formatDate = (date: Date): string => {
    return dayjs(date).format('YYYY-MM-DD'); // senza UTC
  };

  const handleCreate = async (values: any) => {
    setLoading(true);
    setError(null);

    try {
      const today = formatDate(new Date());
      const termination = formatDate(new Date(values.termination_date));
      const isActive = termination >= today;

      const payload: ContractPayload = {
        user_id: values.user_id,
        hire_date: formatDate(new Date(values.hire_date)),
        termination_date: termination,
        is_active: isActive,
      };

      await createContract(payload);
      message.success("Contratto creato con successo");
      navigate('/dettagli/operatori/contratti');
    } catch {
      setError("Errore durante la creazione del contratto.");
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
          <ContractForm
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
