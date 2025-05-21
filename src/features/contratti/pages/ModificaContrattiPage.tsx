import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import {
  getContractById,
  updateContract,
  type UpdateContractPayload,
} from '../api/contrattiApi';
import { message, Spin, Card, Typography, Alert } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';

const ModificaContrattiPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [contract, setContract] = useState<Record<string, any> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const contractData = await getContractById(id!);

        // ✅ Converti stringhe in oggetti dayjs per il DatePicker
        setContract({
          hire_date: dayjs(contractData.hire_date),
          termination_date: dayjs(contractData.termination_date),
        });
      } catch {
        setError('Errore nel caricamento del contratto.');
      } finally {
        setLoading(false);
      }
    };

    if (id) loadData();
  }, [id]);

  const fields: DynamicFormField[] = [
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

  const handleUpdate = async (values: any) => {
    try {
      const today = dayjs().format('YYYY-MM-DD');
      const hireDate = dayjs(values.hire_date).format('YYYY-MM-DD');
      const termination = dayjs(values.termination_date).format('YYYY-MM-DD');
      const isActive = termination >= today;

      const payload: UpdateContractPayload = {
        hire_date: hireDate,
        termination_date: termination,
        is_active: isActive,
      };

      await updateContract(id!, payload);
      message.success('Contratto aggiornato con successo');
      navigate('/dettagli/operatori/contratti');
    } catch (err) {
      message.error("Errore nell'aggiornamento del contratto.");
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        <Typography.Title level={3} style={{ textAlign: 'center' }}>
          ✏️ Modifica Contratto
        </Typography.Title>

        {loading ? (
          <Spin size="large" />
        ) : error ? (
          <Alert message={error} type="error" showIcon />
        ) : (
          <DynamicForm
            fields={fields}
            initialValues={contract!}
            onSubmit={handleUpdate}
            onCancel={() => navigate(-1)}
            submitLabel="Aggiorna Contratto"
          />
        )}
      </Card>
    </div>
  );
};

export default ModificaContrattiPage;
