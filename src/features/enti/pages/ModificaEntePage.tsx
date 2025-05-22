import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Card, Spin, Typography, message, Alert } from 'antd';
import EntityForm, { type EntityFormValues } from '../components/EntityForm';
import { getEntityById, updateEntity } from '../api/entitiesApi';
import { getCompanies, type Company } from '../../configGenerale/api/companiesAPi';

const ModificaEntePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState<EntityFormValues | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [ente, aziende] = await Promise.all([
          getEntityById(Number(id)),
          getCompanies()
        ]);

        setInitialValues({
          contracting_authority_name: ente.contracting_authority_name,
          company_id: ente.company_id,
          email: ente.email,
          phone: ente.phone,
        });

        setCompanies(aziende);
      } catch {
        setError('Errore nel caricamento dei dati.');
      } finally {
        setLoading(false);
      }
    };

    if (id) load();
  }, [id]);

  const handleSubmit = async (values: EntityFormValues) => {
    try {
      await updateEntity(Number(id), values);
      message.success('Ente aggiornato con successo');
      navigate('/dettagli/configurazione-generale/enti');
    } catch {
      message.error('Errore durante l’aggiornamento dell’ente');
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        {error ? (
          <Alert message={error} type="error" showIcon />
        ) : loading || !initialValues ? (
          <Spin size="large" />
        ) : (
          <EntityForm
            title="✏️ Modifica Ente"
            initialValues={initialValues}
            companies={companies}
            onSubmit={handleSubmit}
            onCancel={() => navigate(-1)}
            submitLabel="Aggiorna Ente"
          />
        )}
      </Card>
    </div>
  );
};

export default ModificaEntePage;
