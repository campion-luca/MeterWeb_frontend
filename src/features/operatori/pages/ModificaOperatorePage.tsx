import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getOperatorById, updateOperator } from '../api/operatorsApi';
import { Spin, message, Typography, Card, Alert } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';

interface OperatorPayload {
  username: string;
  is_active: boolean;
  user_number: string;
  role: { role_id: number };
  masterData: {
    first_name: string;
    last_name: string;
    email?: string;
    phone?: string;
    country?: string;
    province?: string;
    city?: string;
    address?: string;
    street_number?: string;
  };
}

const fields: DynamicFormField[] = [
  { name: 'username', label: 'Username', type: 'text', required: true }, // ora modificabile
  { name: 'user_number', label: 'Matricola', type: 'text', required: true },
  { name: 'first_name', label: 'Nome', type: 'text', required: true },
  { name: 'last_name', label: 'Cognome', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Telefono', type: 'text' },
  { name: 'country', label: 'Nazione', type: 'text' },
  { name: 'province', label: 'Provincia', type: 'text' },
  { name: 'city', label: 'Città', type: 'text' },
  { name: 'address', label: 'Via', type: 'text' },
  { name: 'street_number', label: 'Civico', type: 'text' },
  {
    name: 'role_id',
    label: 'Ruolo',
    type: 'select',
    required: true,
    disabled: true,
    options: [
      { label: 'Super Admin', value: 1 },
      { label: 'Amministratore', value: 2 },
      { label: 'Manager', value: 3 },
    ],
  },
];

const ModificaOperatorePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [operator, setOperator] = useState<Record<string, any> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOperator = async () => {
      try {
        const data = await getOperatorById(id!);
        console.log('Dati ricevuti:', data);

        if (!data || !data.role) {
          throw new Error('Dati operatore incompleti');
        }

        const md = data.masterData ?? {
          first_name: '',
          last_name: '',
          email: '',
          phone: '',
          country: '',
          province: '',
          city: '',
          address: '',
          street_number: '',
        };

        const initialValues = {
          username: data.username,
          user_number: data.user_number,
          first_name: md.first_name,
          last_name: md.last_name,
          email: md.email,
          phone: md.phone,
          country: md.country,
          province: md.province,
          city: md.city,
          address: md.address,
          street_number: md.street_number,
          role_id: data.role.role_id,
        };

        setOperator(initialValues);
      } catch (err: any) {
        console.error('Errore nel caricamento:', err);
        setError('Errore nel caricamento operatore. Riprova più tardi.');
      } finally {
        setLoading(false);
      }
    };

    if (id) loadOperator();
  }, [id]);

  const handleUpdate = async (values: Record<string, any>) => {
    const payload: OperatorPayload = {
      username: values.username,
      user_number: values.user_number,
      is_active: true,
      role: { role_id: values.role_id },
      masterData: {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        phone: values.phone,
        country: values.country,
        province: values.province,
        city: values.city,
        address: values.address,
        street_number: values.street_number,
      },
    };

    try {
      await updateOperator(id!, payload);
      message.success('Operatore aggiornato con successo');
      navigate('/dettagli/operatori/lista-operatori');
    } catch (err) {
      console.error('Errore aggiornamento:', err);
      message.error("Errore nell'aggiornamento operatore. Riprova più tardi.");
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        <Typography.Title level={3} style={{ fontWeight: 700, textAlign: 'center' }}>
          ✏️ Modifica Operatore
        </Typography.Title>

        {loading ? (
          <Spin size="large" />
        ) : error ? (
          <Alert message={error} type="error" showIcon />
        ) : (
          <DynamicForm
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
