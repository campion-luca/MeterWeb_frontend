import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { createOperator, getRoles } from '../api/operatorsApi';
import { Spin, message, Typography, Card, Alert } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';

export interface OperatorPayload {
  username: string;
  password: string;
  role_id: number;
  user_number: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  country: string;
  province: string;
  city: string;
  address: string;
  street_number: string;
}

const CreaOperatorePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [roleOptions, setRoleOptions] = useState<{ label: string; value: number }[]>([]);
  const [rolesLoading, setRolesLoading] = useState(true);

  useEffect(() => {
    const loadRoles = async () => {
      try {
        const data = await getRoles();
        const options = data.map((role: any) => ({
          label: role.role_name.charAt(0) + role.role_name.slice(1).toLowerCase(),
          value: role.role_id,
        }));
        setRoleOptions(options);
      } catch (err) {
        message.error('Errore nel caricamento dei ruoli');
      } finally {
        setRolesLoading(false);
      }
    };

    loadRoles();
  }, []);

  const handleCreate = async (values: OperatorPayload) => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        ...values,
        is_active: true,
      };
      await createOperator(payload);
      message.success('Operatore creato con successo');
      navigate('/dettagli/operatori/lista-operatori');
    } catch (err: unknown) {
      const errorMessage =
        (err as any)?.response?.data?.message || 'Errore durante la creazione operatore.';
      setError(errorMessage);
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const fields: DynamicFormField[] = [
    { name: 'user_number', label: 'Matricola', type: 'text', required: true },
    { name: 'username', label: 'Username', type: 'text', required: true },
    { name: 'password', label: 'Password', type: 'password', required: true },
    {
      name: 'role_id',
      label: 'Ruolo',
      type: 'select',
      required: true,
      options: roleOptions,
    },
    { name: 'first_name', label: 'Nome', type: 'text', required: true },
    { name: 'last_name', label: 'Cognome', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'phone', label: 'Telefono', type: 'text', required: true },
    { name: 'country', label: 'Nazione', type: 'text', required: true },
    { name: 'province', label: 'Provincia', type: 'text', required: true },
    { name: 'city', label: 'Città', type: 'text', required: true },
    { name: 'address', label: 'Via', type: 'text', required: true },
    { name: 'street_number', label: 'Civico', type: 'text', required: true },
  ];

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

        {loading || rolesLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
            <Spin size="large" />
          </div>
        ) : (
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
