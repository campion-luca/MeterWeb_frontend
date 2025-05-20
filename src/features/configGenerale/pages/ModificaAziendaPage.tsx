import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getCompanyByCode, updateCompany, type CompanyPayload } from '../api/companiesAPi';
import { Spin, message, Typography, Card, Alert } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';

const fields: DynamicFormField[] = [
  { name: 'company_name', label: 'Nome Azienda', type: 'text', required: true },
  { name: 'tax_code', label: 'Partita IVA', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Telefono', type: 'text' },
];

const ModificaAziendaPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [company, setCompany] = useState<CompanyPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCompany = async () => {
      if (!id) {
        setError("ID azienda mancante nell'URL");
        setLoading(false);
        return;
      }

      try {
        const data = await getCompanyByCode(id); // ora usa company_id
        setCompany(data);
      } catch (err) {
        console.error('Errore caricamento azienda:', err);
        setError('Errore nel caricamento dell’azienda.');
      } finally {
        setLoading(false);
      }
    };

    loadCompany();
  }, [id]);

  const handleUpdate = async (values: CompanyPayload) => {
    try {
      await updateCompany(id!, values); // usa company_id per update
      message.success('Azienda aggiornata con successo');
      navigate('/dettagli/configurazione-generale/aziende');
    } catch (err) {
      message.error('Errore durante l’aggiornamento.');
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        <Typography.Title level={3} style={{ fontWeight: 700, textAlign: 'center' }}>
          ✏️ Modifica Azienda
        </Typography.Title>

        {loading ? (
          <Spin size="large" />
        ) : error ? (
          <Alert message={error} type="error" showIcon />
        ) : (
          <DynamicForm<CompanyPayload>
            fields={fields}
            initialValues={company!}
            onSubmit={handleUpdate}
            onCancel={() => navigate(-1)}
            submitLabel="Salva Modifiche"
          />
        )}
      </Card>
    </div>
  );
};

export default ModificaAziendaPage;
