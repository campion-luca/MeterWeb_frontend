import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, message, Spin, Alert } from 'antd';
import { creaEntity } from '../api/entitiesApi';
import EntityForm from '../components/EntityForm';
import { getCompanies, type Company } from '../../configGenerale/api/companiesAPi';

const CreaEntePage = () => {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCompanies = async () => {
      try {
        const data = await getCompanies();
        setCompanies(data);
      } catch {
        setError('Errore nel caricamento delle aziende');
      } finally {
        setLoading(false);
      }
    };

    loadCompanies();
  }, []);

  const handleSubmit = async (values: any) => {
    console.log("Payload che invio:", values);
    try {
      await creaEntity(values);
      message.success('Ente creato con successo');
      navigate('/dettagli/configurazione-generale/enti');
    } catch (err) {
      console.error("Errore POST /entities:", err);
      message.error('Errore durante la creazione dell’ente');
    }
  };
  
  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>
        {error && (
          <Alert message="Errore" description={error} type="error" showIcon style={{ marginBottom: 16 }} />
        )}
        {loading ? (
          <Spin size="large" />
        ) : (
          <EntityForm
            onSubmit={handleSubmit}
            onCancel={() => navigate('/dettagli/configurazione-generale/enti')}
            companies={companies}
            submitLabel="Crea Ente"
            title="🏛 Crea Nuovo Ente"
          />
        )}
      </Card>
    </div>
  );
};

export default CreaEntePage;
