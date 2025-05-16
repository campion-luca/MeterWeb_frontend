import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Spin, message, Typography, Card, Alert } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';
import { createCompany } from '../api/companiesAPi';
import type { CompanyPayload } from '../api/companiesAPi';

const fields: DynamicFormField[] = [
  { name: 'company_code', label: 'Codice Azienda', type: 'text', required: true },
  { name: 'company_name', label: 'Nome Azienda', type: 'text', required: true },
  { name: 'tax_code', label: 'Partita IVA', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Telefono', type: 'text', rules: [
    { pattern: /^\d{8,15}$/, message: 'Inserisci un numero valido (8-15 cifre)' },
  ], }, 
];

const CreaAziendaPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (values: CompanyPayload) => {
    setLoading(true);
    setError(null);

    
    try {
      await createCompany(values);
      message.success('Azienda creata con successo');
      navigate('/dettagli/configurazione-generale/aziende');
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      setError(err.response?.data?.message || 'Errore durante la creazione azienda.');
      message.error('Errore nella creazione azienda');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        <Typography.Title level={3} style={{ fontWeight: 700, textAlign: 'center' }}>
          ➕ Crea Nuova Azienda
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
          <Spin size="large" />
        ) : (
          <DynamicForm<CompanyPayload>
            fields={fields}
            onSubmit={handleCreate}
            onCancel={() => navigate(-1)}
            submitLabel="Crea Azienda"
          />
        )}
      </Card>
    </div>
  );
};

export default CreaAziendaPage;
